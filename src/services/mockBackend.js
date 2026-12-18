import { auth, db } from '../firebase.js';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  addDoc, 
  query, 
  where, 
  orderBy,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';

export const authService = {
  // Authentication is handled standardly by Firebase Auth in `LoginPage`.
  async login(email, password) {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // Fetch profile from Firestore
    const userSnap = await getDoc(doc(db, 'users', firebaseUser.uid));
    if (!userSnap.exists()) throw new Error("User record not found in database.");
    
    const dbUser = userSnap.data();
    if (!dbUser.is_active) throw new Error("Account has been deactivated by an administrator.");
    
    return { token: await firebaseUser.getIdToken(), user: { id: firebaseUser.uid, ...dbUser } };
  },

  async register(name, email, password) {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;
    
    // Determine if first user (make admin) or regular
    const allUsersSnap = await getDocs(collection(db, 'users'));
    const isFirstUser = allUsersSnap.empty;
    
    const dbUser = {
      name: name,
      email: firebaseUser.email,
      profile_picture: '',
      role: isFirstUser ? 'admin' : 'user', // first user gets admin
      is_active: true,
      created_at: new Date().toISOString()
    };
    
    await setDoc(doc(db, 'users', firebaseUser.uid), dbUser);
    return { token: await firebaseUser.getIdToken(), user: { id: firebaseUser.uid, ...dbUser } };
  },

  async googleAuthSync(firebaseUser) {
    // When a user logs in via Google (or registers), ensure they exist in our Firestore users collection
    const userRef = doc(db, 'users', firebaseUser.uid);
    const userSnap = await getDoc(userRef);
    
    let dbUser = null;
    if (!userSnap.exists()) {
      dbUser = {
        name: firebaseUser.displayName || 'Google User',
        email: firebaseUser.email,
        profile_picture: firebaseUser.photoURL || '',
        role: 'user',
        is_active: true,
        created_at: new Date().toISOString()
      };
      await setDoc(userRef, dbUser);
    } else {
      dbUser = userSnap.data();
      if (!dbUser.is_active) throw new Error("Account has been deactivated by an administrator.");
    }
    
    return { token: await firebaseUser.getIdToken(), user: { id: firebaseUser.uid, ...dbUser } };
  },
  
  async updateProfile(userId, updates) {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, updates, { merge: true });
    return updates; 
  },

  async changePassword(userId, oldPassword, newPassword) {
    console.warn("Password changes are handled directly by Firebase Auth via `updatePassword`.");
    return true;
  }
};

export const adminService = {
  async getAllUsers() {
    try {
      const q = query(collection(db, 'users'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return { 
          id: doc.id, 
          isActive: data.is_active, 
          ...data 
        };
      });
    } catch (e) {
      console.error(e);
      return [];
    }
  },
  
  async toggleUserStatus(userId) {
    // Requires a fetch then flip logic
    const userRef = doc(db, 'users', userId);
    const snap = await getDoc(userRef);
    if(snap.exists()) {
      const active = snap.data().is_active;
      await setDoc(userRef, { is_active: !active }, { merge: true });
      return !active;
    }
    return true;
  },

  async deleteUser(userId) {
    const userRef = doc(db, 'users', userId);
    await deleteDoc(userRef);
    return true;
  }
};

export const eventService = {
  async getAllEvents() {
    try {
      const snap = await getDocs(collection(db, 'events'));
      const events = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      return events.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
    } catch(e) { console.error(e); return []; }
  },
  async createEvent(eventData) {
    const docRef = await addDoc(collection(db, 'events'), { ...eventData, created_at: new Date().toISOString() });
    return { id: docRef.id, ...eventData };
  },
  async updateEvent(eventId, eventData) {
    const eventRef = doc(db, 'events', eventId);
    const { id, ...data } = eventData; // strip client-side id before writing
    await updateDoc(eventRef, data);
    return { id: eventId, ...data };
  },
  async deleteEvent(eventId) {
    await deleteDoc(doc(db, 'events', eventId));
    return true;
  }
};

export const registrationService = {
  async registerForEvent(userId, eventId) {
    const q = query(collection(db, 'registrations'), where('userId', '==', userId), where('eventId', '==', eventId));
    const snap = await getDocs(q);
    if (!snap.empty) throw new Error("Already registered");
    
    const docRef = await addDoc(collection(db, 'registrations'), { userId, eventId, registered_at: new Date().toISOString() });
    return { id: docRef.id, userId, eventId };
  },
  async getUserRegistrations(userId) {
    const q = query(collection(db, 'registrations'), where('userId', '==', userId));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },
  async cancelRegistration(registrationId) {
    await deleteDoc(doc(db, 'registrations', registrationId));
    return true;
  },
  async getTotalCount() {
    try {
      const snap = await getDocs(collection(db, 'registrations'));
      return snap.size;
    } catch(e) { return 0; }
  }
};

export const categoryService = {
  async getAll() {
    try {
      const snap = await getDocs(collection(db, 'categories'));
      return snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .sort((a, b) => new Date(a.created_at || 0) - new Date(b.created_at || 0));
    } catch(e) { console.error(e); return []; }
  },
  async create(data) {
    const docRef = await addDoc(collection(db, 'categories'), {
      ...data,
      created_at: new Date().toISOString()
    });
    return { id: docRef.id, ...data };
  },
  async update(id, data) {
    const { id: _id, ...payload } = data;
    await updateDoc(doc(db, 'categories', id), payload);
    return { id, ...payload };
  },
  async delete(id) {
    await deleteDoc(doc(db, 'categories', id));
    return true;
  }
};



