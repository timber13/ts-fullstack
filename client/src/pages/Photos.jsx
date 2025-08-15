
import React, { useEffect, useState, useRef } from 'react';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function Photos(){
  const [photos, setPhotos] = useState([]);
  const fileInputRef = useRef(null);

  const loadPhotos = async () => {
    const res = await fetch(`${API_URL}/api/photos`);
    const json = await res.json();
    setPhotos(json);
  }

  useEffect(()=>{ loadPhotos(); }, []);

  const handleUpload = async (e)=>{
    const files = Array.from(e.target.files);
    if(!files.length) return;
    const form = new FormData();
    files.forEach(f=> form.append('files', f));
    await fetch(`${API_URL}/api/photos`, { method:'POST', body: form });
    await loadPhotos();
  }

  return (
    <div className="container card">
      <h2 style={{color:'#c00'}}>Galerie Photos</h2>
      <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleUpload} style={{display:'none'}}/>
      <button className="btn" onClick={()=> fileInputRef.current?.click()}>+ Ajouter des photos</button>
      {photos.length===0 ? <p style={{marginTop:12}}>Aucune photo.</p> : (
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(150px, 1fr))', gap:16, marginTop:16}}>
          {photos.map(p=> (<img key={p.id} src={p.url} alt="photo" style={{width:'100%', border:'2px solid #c00', borderRadius:8}}/>))}
        </div>
      )}
    </div>
  )
}
