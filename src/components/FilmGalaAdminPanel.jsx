import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { eventService, categoryService, adminService, registrationService } from '../services/mockBackend';
import { initialClubEvents } from '../pages/EventsPage';

/* Built-in categories always available in event form */
const DEFAULT_CATEGORIES = [
  { id: 'film',        emoji: '🎬', name: '🎬 Film & Editing Events'       },
  { id: 'dance',       emoji: '💃', name: '💃 Dance Events'                 },
  { id: 'performance', emoji: '🎤', name: '🎤 Performance Events'           },
  { id: 'creative',    emoji: '✍️', name: '✍️ Creative & Literary Events'   },
  { id: 'fun',         emoji: '🎭', name: '🎭 Fun & Engagement Events'      },
];

const EMPTY_EVENT = {
  name: '', subtitle: '', description: '', category: '',
  date: '', venue: '', image: '', registrationLink: '',
  status: 'active', tags: []
};

const EMPTY_CAT = { emoji: '', name: '', description: '' };

const SUB_TABS = [
  { id: 'overview',   label: '◈ Overview'    },
  { id: 'events',     label: '🎟 Events'      },
  { id: 'categories', label: '📂 Categories'  },
  { id: 'users',      label: '👥 Users'       },
];

/* ── Tiny helper components ── */
const Spinner = () => <div className="fga-admin-loading"><span className="fgd-spin" /><p>Loading…</p></div>;

const StatusBadge = ({ status, onClick }) => (
  <button
    type="button"
    className={`fga-status-badge${status === 'inactive' ? ' inactive' : ' active'}${onClick ? ' clickable' : ''}`}
    onClick={onClick}
    title={onClick ? 'Click to toggle' : undefined}
  >
    {status === 'inactive' ? 'Inactive' : 'Active'}
  </button>
);

/* ══════════════════════════════════════════════
   FilmGala Admin Panel — main component
══════════════════════════════════════════════ */
const FilmGalaAdminPanel = () => {
  const [subTab, setSubTab] = useState('overview');

  /* ── State: Overview ── */
  const [overviewStats, setOverviewStats] = useState(null);
  const [overviewLoading, setOverviewLoading] = useState(false);

  /* ── State: Events ── */
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null); // null=closed, {}=new, {id}=edit
  const [eventForm, setEventForm] = useState(EMPTY_EVENT);
  const [searchQ, setSearchQ] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  /* ── State: Categories ── */
  const [categories, setCategories] = useState([]);
  const [catLoading, setCatLoading] = useState(false);
  const [editingCat, setEditingCat] = useState(null);
  const [catForm, setCatForm] = useState(EMPTY_CAT);

  /* ── State: Users ── */
  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(false);

  /* ── State: Sync ── */
  const [syncing, setSyncing] = useState(false);

  /* ── Loaders ── */
  const loadOverview = useCallback(async () => {
    setOverviewLoading(true);
    try {
      const [allEvents, allUsers, regCount] = await Promise.all([
        eventService.getAllEvents(),
        adminService.getAllUsers(),
        registrationService.getTotalCount(),
      ]);
      setOverviewStats({
        totalEvents: allEvents.length,
        activeEvents: allEvents.filter(e => e.status !== 'inactive').length,
        totalUsers: allUsers.length,
        totalRegs: regCount,
        recentEvents: allEvents.slice(0, 6),
      });
    } catch (e) { toast.error('Failed to load overview'); }
    finally { setOverviewLoading(false); }
  }, []);

  const loadEvents = useCallback(async () => {
    setEventsLoading(true);
    try { setEvents(await eventService.getAllEvents()); }
    catch (e) { toast.error('Failed to load events'); }
    finally { setEventsLoading(false); }
  }, []);

  const loadCategories = useCallback(async () => {
    setCatLoading(true);
    try { setCategories(await categoryService.getAll()); }
    catch (e) {}
    finally { setCatLoading(false); }
  }, []);

  const loadUsers = useCallback(async () => {
    setUsersLoading(true);
    try { setUsers(await adminService.getAllUsers()); }
    catch (e) { toast.error('Failed to load users'); }
    finally { setUsersLoading(false); }
  }, []);

  useEffect(() => {
    if (subTab === 'overview') loadOverview();
    else if (subTab === 'events') { loadEvents(); loadCategories(); }
    else if (subTab === 'categories') loadCategories();
    else if (subTab === 'users') loadUsers();
  }, [subTab]);

  /* ── All category names for event form dropdown ── */
  const allCategoryNames = [
    ...DEFAULT_CATEGORIES.map(c => c.name),
    ...categories.map(c => `${c.emoji} ${c.name}`),
  ];

  /* ── Event CRUD ── */
  const handleSaveEvent = async (e) => {
    e.preventDefault();
    const isEdit = !!editingEvent?.id;
    const toastId = toast.loading(isEdit ? 'Updating event…' : 'Creating event…');
    try {
      if (isEdit) {
        await eventService.updateEvent(editingEvent.id, eventForm);
      } else {
        await eventService.createEvent(eventForm);
      }
      toast.success(isEdit ? 'Event updated!' : 'Event created!', { id: toastId });
      setEditingEvent(null);
      setEventForm(EMPTY_EVENT);
      loadEvents();
    } catch (err) { toast.error(err.message, { id: toastId }); }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Permanently delete this event?')) return;
    try {
      await eventService.deleteEvent(id);
      toast.success('Event deleted.');
      loadEvents();
    } catch (err) { toast.error(err.message); }
  };

  const handleToggleEventStatus = async (evt) => {
    const newStatus = evt.status === 'inactive' ? 'active' : 'inactive';
    try {
      await eventService.updateEvent(evt.id, { ...evt, status: newStatus });
      toast.success(`Event set to ${newStatus}.`);
      loadEvents();
    } catch (err) { toast.error(err.message); }
  };

  const openEditEvent = (evt) => {
    setEditingEvent(evt);
    setEventForm({ ...EMPTY_EVENT, ...evt, tags: Array.isArray(evt.tags) ? evt.tags : [] });
    window.setTimeout(() => document.querySelector('.fga-admin-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  /* ── Sync initialClubEvents → Firestore (smart upsert by name) ── */
  const handleSyncEvents = async () => {
    setSyncing(true);
    const toastId = toast.loading(`Syncing ${initialClubEvents.length} FilmGala events…`);
    try {
      // Get existing events to detect duplicates by name
      const existing = await eventService.getAllEvents();
      const existingNames = new Set(existing.map(e => e.name?.toLowerCase().trim()));

      let created = 0;
      let skipped = 0;
      for (const ev of initialClubEvents) {
        const nameKey = ev.name?.toLowerCase().trim();
        if (existingNames.has(nameKey)) {
          skipped++;
        } else {
          const { id: _staticId, ...payload } = ev; // Drop hardcoded static id
          await eventService.createEvent({
            ...payload,
            status: 'active',
            tags: [],
            registrationLink: '',
            source: 'filmgala_seed',
          });
          created++;
        }
      }

      toast.success(
        created > 0
          ? `✅ ${created} events added, ${skipped} already existed.`
          : `All ${skipped} events were already in the database.`,
        { id: toastId, duration: 5000 }
      );
      await loadEvents();
      if (subTab === 'overview') await loadOverview();
    } catch (err) {
      toast.error('Sync failed: ' + err.message, { id: toastId });
    } finally {
      setSyncing(false);
    }
  };

  /* ── Category CRUD ── */
  const handleSaveCat = async (e) => {
    e.preventDefault();
    const isEdit = !!editingCat?.id;
    const toastId = toast.loading(isEdit ? 'Updating category…' : 'Creating category…');
    try {
      if (isEdit) {
        await categoryService.update(editingCat.id, catForm);
      } else {
        await categoryService.create(catForm);
      }
      toast.success(isEdit ? 'Category updated!' : 'Category created!', { id: toastId });
      setEditingCat(null);
      setCatForm(EMPTY_CAT);
      loadCategories();
    } catch (err) { toast.error(err.message, { id: toastId }); }
  };

  const handleDeleteCat = async (id) => {
    if (!window.confirm('Delete this category?')) return;
    try {
      await categoryService.delete(id);
      toast.success('Category deleted.');
      loadCategories();
    } catch (err) { toast.error(err.message); }
  };

  /* ── User management ── */
  const handleToggleUser = async (userId, isActive, role) => {
    if (role === 'admin') return toast.error('Cannot deactivate an admin.');
    try {
      await adminService.toggleUserStatus(userId);
      toast.success('User status updated.');
      loadUsers();
    } catch (err) { toast.error(err.message); }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Permanently delete this user account?')) return;
    try {
      await adminService.deleteUser(userId);
      toast.success('User deleted.');
      loadUsers();
    } catch (err) { toast.error(err.message); }
  };

  /* ── Filtered events ── */
  const filteredEvents = events.filter(evt => {
    const q = searchQ.toLowerCase();
    const matchSearch = !q || evt.name?.toLowerCase().includes(q) || evt.subtitle?.toLowerCase().includes(q);
    const matchCat = catFilter === 'all' || evt.category === catFilter;
    const matchStatus = statusFilter === 'all' || (evt.status || 'active') === statusFilter;
    return matchSearch && matchCat && matchStatus;
  });

  /* ════════════════════════════════════════════
     RENDER
  ════════════════════════════════════════════ */
  return (
    <div className="fga-admin">

      {/* Sub-tab nav */}
      <div className="fga-admin-subnav">
        {SUB_TABS.map(t => (
          <button
            key={t.id}
            className={`fga-admin-subtab${subTab === t.id ? ' active' : ''}`}
            onClick={() => setSubTab(t.id)}
          >{t.label}</button>
        ))}
      </div>

      {/* ── OVERVIEW ── */}
      {subTab === 'overview' && (
        overviewLoading ? <Spinner /> : !overviewStats ? null : (
          <div className="fga-admin-body">
            <div className="fga-admin-stats-grid">
              {[
                { val: overviewStats.totalEvents,  lbl: 'Total Events',   color: '#f9921c' },
                { val: overviewStats.activeEvents, lbl: 'Active Events',  color: '#2ed573' },
                { val: overviewStats.totalUsers,   lbl: 'Total Users',    color: '#38bdf8' },
                { val: overviewStats.totalRegs,    lbl: 'Registrations',  color: '#f49e9e' },
              ].map(s => (
                <div key={s.lbl} className="fga-admin-stat-card">
                  <span className="fga-admin-stat-val" style={{ color: s.color }}>{s.val}</span>
                  <span className="fga-admin-stat-lbl">{s.lbl}</span>
                </div>
              ))}
            </div>

            <h4 className="fga-admin-section-title">Recent Events</h4>
            <div className="fga-recent-list">
              {overviewStats.recentEvents.length === 0
                ? (
                  <div className="fga-sync-callout">
                    <div className="fga-sync-callout-icon">🎬</div>
                    <div className="fga-sync-callout-body">
                      <p className="fga-sync-callout-title">No events in database yet</p>
                      <p className="fga-sync-callout-desc">Sync all 17 FilmGala events from the events page into Firestore to get started.</p>
                      <button
                        className="fga-admin-save-btn"
                        onClick={handleSyncEvents}
                        disabled={syncing}
                      >
                        {syncing ? <><span className="fgd-spin" style={{ width: 14, height: 14, display: 'inline-block', marginRight: 6 }} />Syncing…</> : '🔄 Sync FilmGala Events Now'}
                      </button>
                    </div>
                  </div>
                )
                : overviewStats.recentEvents.map(evt => (
                    <div key={evt.id} className="fga-recent-item">
                      {evt.image && <img src={evt.image} alt={evt.name} className="fga-recent-thumb" />}
                      <div className="fga-recent-info">
                        <span className="fga-recent-name">{evt.name}</span>
                        <span className="fga-recent-meta">{evt.category} · {evt.date}</span>
                      </div>
                      <StatusBadge status={evt.status || 'active'} />
                    </div>
                  ))
              }
            </div>
          </div>
        )
      )}

      {/* ── EVENTS ── */}
      {subTab === 'events' && (
        <div className="fga-admin-body">

          {/* Create / Edit form */}
          {editingEvent !== null && (
            <form className="fga-admin-form" onSubmit={handleSaveEvent}>
              <div className="fga-admin-form-header">
                <h4 className="fga-admin-form-title">
                  {editingEvent.id ? '✏️ Edit Event' : '＋ Create New Event'}
                </h4>
                <button
                  type="button"
                  className="fga-admin-cancel-btn"
                  onClick={() => { setEditingEvent(null); setEventForm(EMPTY_EVENT); }}
                >✕ Cancel</button>
              </div>

              <div className="fga-admin-form-grid">
                <div className="fga-admin-field">
                  <label>Event Name *</label>
                  <input required value={eventForm.name} onChange={e => setEventForm({ ...eventForm, name: e.target.value })} placeholder="Director's Showdown" />
                </div>
                <div className="fga-admin-field">
                  <label>Subtitle</label>
                  <input value={eventForm.subtitle} onChange={e => setEventForm({ ...eventForm, subtitle: e.target.value })} placeholder="Short Film Competition" />
                </div>
                <div className="fga-admin-field fga-field-full">
                  <label>Description</label>
                  <textarea rows={3} value={eventForm.description} onChange={e => setEventForm({ ...eventForm, description: e.target.value })} placeholder="Describe the event in detail…" />
                </div>
                <div className="fga-admin-field">
                  <label>Category</label>
                  <select value={eventForm.category} onChange={e => setEventForm({ ...eventForm, category: e.target.value })}>
                    <option value="">Select category</option>
                    {allCategoryNames.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="fga-admin-field">
                  <label>Date</label>
                  <input value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} placeholder="April 29, 2026" />
                </div>
                <div className="fga-admin-field">
                  <label>Venue</label>
                  <input value={eventForm.venue} onChange={e => setEventForm({ ...eventForm, venue: e.target.value })} placeholder="Main Campus" />
                </div>
                <div className="fga-admin-field">
                  <label>Image URL</label>
                  <input value={eventForm.image} onChange={e => setEventForm({ ...eventForm, image: e.target.value })} placeholder="https://images.unsplash.com/…" />
                </div>
                <div className="fga-admin-field">
                  <label>Registration Link (Google Form)</label>
                  <input value={eventForm.registrationLink} onChange={e => setEventForm({ ...eventForm, registrationLink: e.target.value })} placeholder="https://forms.google.com/…" />
                </div>
                <div className="fga-admin-field">
                  <label>Status</label>
                  <select value={eventForm.status} onChange={e => setEventForm({ ...eventForm, status: e.target.value })}>
                    <option value="active">Active (Published)</option>
                    <option value="inactive">Inactive (Draft)</option>
                  </select>
                </div>
                <div className="fga-admin-field">
                  <label>Tags <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>(comma separated)</span></label>
                  <input
                    value={Array.isArray(eventForm.tags) ? eventForm.tags.join(', ') : (eventForm.tags || '')}
                    onChange={e => setEventForm({ ...eventForm, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                    placeholder="Featured, New, Trending"
                  />
                </div>
                {eventForm.image && (
                  <div className="fga-admin-field fga-field-full">
                    <label>Image Preview</label>
                    <img src={eventForm.image} alt="preview" className="fga-img-preview" />
                  </div>
                )}
              </div>

              <div className="fga-admin-form-actions">
                <button type="submit" className="fga-admin-save-btn">
                  {editingEvent.id ? '💾 Update Event' : '✅ Create Event'}
                </button>
              </div>
            </form>
          )}

          {/* Toolbar */}
          <div className="fga-admin-toolbar">
            <input
              className="fga-admin-search"
              placeholder="🔍 Search events…"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
            />
            <select className="fga-admin-filter" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
              <option value="all">All Categories</option>
              {allCategoryNames.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="fga-admin-filter" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button
              className="fga-sync-btn"
              onClick={handleSyncEvents}
              disabled={syncing}
              title="Sync all FilmGala events from EventsPage into Firestore (skips duplicates)"
            >
              {syncing ? '⏳ Syncing…' : '🔄 Sync Events'}
            </button>
            <button className="fga-admin-create-btn" onClick={() => { setEditingEvent({}); setEventForm(EMPTY_EVENT); }}>
              ＋ Create Event
            </button>
          </div>

          {/* Missing events alert */}
          {!eventsLoading && events.length < initialClubEvents.length && (
            <div className="fga-sync-banner">
              <span>⚠️ {initialClubEvents.length - events.length} FilmGala event(s) not yet in the database.</span>
              <button
                className="fga-sync-banner-btn"
                onClick={handleSyncEvents}
                disabled={syncing}
              >
                {syncing ? 'Syncing…' : 'Sync Now'}
              </button>
            </div>
          )}

          {/* Events table */}
          {eventsLoading ? <Spinner /> : (
            <div className="fga-admin-table-wrap">
              <table className="fga-admin-table">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Tags</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEvents.length === 0 ? (
                    <tr><td colSpan={6} className="fga-table-empty">No events match your filters</td></tr>
                  ) : filteredEvents.map(evt => (
                    <tr key={evt.id}>
                      <td>
                        <div className="fga-table-event-cell">
                          {evt.image && <img src={evt.image} alt={evt.name} className="fga-table-thumb" />}
                          <div>
                            <div className="fga-table-name">{evt.name}</div>
                            {evt.subtitle && <div className="fga-table-sub">{evt.subtitle}</div>}
                          </div>
                        </div>
                      </td>
                      <td><span className="fga-cat-chip">{evt.category}</span></td>
                      <td><span className="fga-table-date">{evt.date || '—'}</span></td>
                      <td>
                        <StatusBadge
                          status={evt.status || 'active'}
                          onClick={() => handleToggleEventStatus(evt)}
                        />
                      </td>
                      <td>
                        <div className="fga-tags-row">
                          {(Array.isArray(evt.tags) ? evt.tags : []).map(tag => (
                            <span key={tag} className="fga-tag">{tag}</span>
                          ))}
                        </div>
                      </td>
                      <td>
                        <div className="fga-table-actions">
                          <button className="fga-tbl-btn edit" onClick={() => openEditEvent(evt)} title="Edit">✏️</button>
                          <button className="fga-tbl-btn delete" onClick={() => handleDeleteEvent(evt.id)} title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── CATEGORIES ── */}
      {subTab === 'categories' && (
        <div className="fga-admin-body">
          <form className="fga-admin-form" onSubmit={handleSaveCat}>
            <div className="fga-admin-form-header">
              <h4 className="fga-admin-form-title">
                {editingCat?.id ? '✏️ Edit Category' : '＋ Create Custom Category'}
              </h4>
              {editingCat && (
                <button type="button" className="fga-admin-cancel-btn" onClick={() => { setEditingCat(null); setCatForm(EMPTY_CAT); }}>
                  ✕ Cancel
                </button>
              )}
            </div>
            <div className="fga-admin-form-grid">
              <div className="fga-admin-field" style={{ maxWidth: '120px' }}>
                <label>Emoji</label>
                <input value={catForm.emoji} onChange={e => setCatForm({ ...catForm, emoji: e.target.value })} placeholder="🎬" maxLength={4} />
              </div>
              <div className="fga-admin-field">
                <label>Category Name *</label>
                <input required value={catForm.name} onChange={e => setCatForm({ ...catForm, name: e.target.value })} placeholder="Film & Editing Events" />
              </div>
              <div className="fga-admin-field fga-field-full">
                <label>Description <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem' }}>(optional)</span></label>
                <input value={catForm.description} onChange={e => setCatForm({ ...catForm, description: e.target.value })} placeholder="Brief description of this category…" />
              </div>
            </div>
            <div className="fga-admin-form-actions">
              <button type="submit" className="fga-admin-save-btn">
                {editingCat?.id ? '💾 Update Category' : '✅ Create Category'}
              </button>
            </div>
          </form>

          {/* Custom categories */}
          <h4 className="fga-admin-section-title">Custom Categories</h4>
          {catLoading ? <Spinner /> : categories.length === 0 ? (
            <p className="fga-admin-empty-note">No custom categories yet. Add one above.</p>
          ) : (
            <div className="fga-cat-list">
              {categories.map(cat => (
                <div key={cat.id} className="fga-cat-item">
                  <span className="fga-cat-emoji">{cat.emoji || '📂'}</span>
                  <div className="fga-cat-info">
                    <span className="fga-cat-name">{cat.name}</span>
                    {cat.description && <span className="fga-cat-desc">{cat.description}</span>}
                    <span className="fga-cat-meta">{new Date(cat.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="fga-table-actions">
                    <button className="fga-tbl-btn edit" onClick={() => { setEditingCat(cat); setCatForm({ emoji: cat.emoji || '', name: cat.name, description: cat.description || '' }); }}>✏️</button>
                    <button className="fga-tbl-btn delete" onClick={() => handleDeleteCat(cat.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Default built-in categories */}
          <h4 className="fga-admin-section-title" style={{ marginTop: '2rem' }}>Default Categories <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 400 }}>(built-in · read only)</span></h4>
          <div className="fga-cat-list">
            {DEFAULT_CATEGORIES.map(cat => (
              <div key={cat.id} className="fga-cat-item fga-cat-readonly">
                <span className="fga-cat-emoji">{cat.emoji}</span>
                <div className="fga-cat-info">
                  <span className="fga-cat-name">{cat.name}</span>
                  <span className="fga-cat-desc">Built-in · always available</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── USERS ── */}
      {subTab === 'users' && (
        <div className="fga-admin-body">
          <div className="fga-admin-toolbar" style={{ justifyContent: 'flex-end' }}>
            <button className="fga-admin-create-btn" onClick={loadUsers}>↻ Refresh</button>
          </div>

          {usersLoading ? <Spinner /> : (
            <div className="fga-admin-table-wrap">
              <table className="fga-admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="fga-table-name">{u.name}</td>
                      <td className="fga-table-sub">{u.email}</td>
                      <td>
                        <span className={`fga-role-badge${u.role === 'admin' ? ' admin' : ''}`}>
                          {u.role?.toUpperCase() || 'USER'}
                        </span>
                      </td>
                      <td>
                        <span className={`fga-status-badge${u.isActive ? ' active' : ' inactive'}`}>
                          {u.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="fga-table-date">
                        {u.created_at ? new Date(u.created_at).toLocaleDateString() : '—'}
                      </td>
                      <td>
                        <div className="fga-table-actions">
                          <button
                            className={`fga-tbl-btn ${u.isActive ? 'delete' : 'edit'}`}
                            onClick={() => handleToggleUser(u.id, u.isActive, u.role)}
                            disabled={u.role === 'admin'}
                            title={u.isActive ? 'Deactivate' : 'Activate'}
                          >{u.isActive ? '🔒' : '🔓'}</button>
                          {!u.isActive && u.role !== 'admin' && (
                            <button className="fga-tbl-btn delete" onClick={() => handleDeleteUser(u.id)} title="Delete permanently">🗑️</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilmGalaAdminPanel;
