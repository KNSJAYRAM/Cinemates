import './GalleryPage.css';

function GalleryPage() {
  // Placeholder images
  const images = [
    'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
    'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XLDykFvLTj4xTf0o.jpg',
    'https://image.tmdb.org/t/p/w500/74xTEgt7R36FVoHo1KZbWfX8iFq.jpg',
    'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg',
    'https://image.tmdb.org/t/p/w500/6oom5QYQ2yQTMJIhq9d1IAGMX2W.jpg',
    'https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'
  ];

  return (
    <div className="gallery-page intro-fade">
      <div className="section-header">
        <h1 className="neon-text">GALLERY</h1>
        <p>Memories from our past events</p>
      </div>
      
      <div className="gallery-grid">
        {images.map((url, idx) => (
          <div key={idx} className="gallery-item glass-card">
            <img src={url} alt={`Gallery item ${idx + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

    </div>
  );
}

export default GalleryPage;
