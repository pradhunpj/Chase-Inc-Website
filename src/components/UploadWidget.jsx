import React, { useState } from 'react';
import { db, storage } from '../firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';

export default function UploadWidget() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);

    try {
      const storageRef = ref(storage, `gallery/${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      await addDoc(collection(db, "gallery"), {
        src: url,
        createdAt: new Date()
      });

      alert("Uploaded successfully!");
      setFile(null);
    } catch (error) {
      console.error("Error uploading:", error);
      alert("Error uploading image: " + error.message);
    }
    setUploading(false);
  };

  return (
    <div className="p-8 bg-white border rounded-xl shadow-lg max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Add Photo to Gallery</h2>
      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])}
        className="block w-full text-sm text-slate-500 mb-6"
      />
      <button 
        onClick={handleUpload} 
        disabled={uploading}
        className={`w-full py-3 rounded-lg font-bold text-white transition-all ${
          uploading ? 'bg-gray-400' : 'bg-teal-600 hover:bg-teal-700'
        }`}
      >
        {uploading ? "Uploading..." : "Upload Photo"}
      </button>
    </div>
  );
}