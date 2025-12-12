import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import FadeIn from '../components/FadeIn';
import {Download, Trash2} from 'lucide-react';
import * as XLSX from 'xlsx';


export default function AdminApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState([]);
  
  // --- AUTH STATES ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // --- HARDCODED PASSWORD (Change this!) ---
  const SECRET_CODE = "chasehr2025"; 

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === SECRET_CODE) {
      setIsAuthenticated(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Incorrect Password');
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.length === apps.length) {
      setSelectedIds([]); 
    } else {
      setSelectedIds(apps.map(app => app.id)); 
    }
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(selectedId => selectedId !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} application(s)? This cannot be undone.`)) {
      return;
    }

    try {
      const deletePromises = selectedIds.map(id => deleteDoc(doc(db, "applications", id)));
      await Promise.all(deletePromises);

      setApps(prevApps => prevApps.filter(app => !selectedIds.includes(app.id)));
      setSelectedIds([]); 
      alert("Deleted successfully.");
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Error deleting applications.");
    }
  };

    const downloadExcel = () => {
    // [LOCAL SETUP]: Uncomment the block below to enable download
    const dataToExport = apps.map(app => ({
      Date: app.date ? new Date(app.date).toLocaleDateString('en-GB') : 'N/A',
      Name: app.name,
      Role: app.role,
      Phone: app.phone,
      Email: app.email,
      Resume_Link: app.resumeLink
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Applications");
    XLSX.writeFile(workbook, "Chase_Applications.xlsx");
    
  };

  useEffect(() => {
    // Only fetch data if logged in
    if (!isAuthenticated) return;

    const fetchApps = async () => {
      try {
        const q = collection(db, "applications"); 
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        // 1. SORTING: Newest date (b) minus Oldest date (a) puts newest at top
        const sortedData = data.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        setApps(sortedData);
      } catch (error) {
        console.error("Error fetching apps:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApps();
  }, [isAuthenticated]); 

  // --- 1. SHOW LOGIN SCREEN IF NOT AUTHENTICATED ---
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-slate-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">HR Portal Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Enter Passcode</label>
              <input 
                type="password" 
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none"
                placeholder="******"
              />
            </div>
            {errorMsg && <p className="text-red-500 text-sm text-center">{errorMsg}</p>}
            <button 
              type="submit"
              className="w-full py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-slate-800 transition-all"
            >
              Access Data
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- 2. SHOW DATA TABLE IF AUTHENTICATED ---
  return (
    <div className="pt-24 pb-20 bg-slate-100 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Job Applications</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Total: {apps.length}</span>
            {selectedIds.length > 0 && (
              <button 
                onClick={handleDelete}
                className="flex items-center gap-2  text-red-600  rounded-lg px-1 py-1 hover:bg-red-100  transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                ({selectedIds.length})
              </button>
            )}
            <button onClick={downloadExcel} className="flex items-center gap-2  text-emerald-700 px-4 py-2 rounded-lg  hover:bg-emerald-100  transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setIsAuthenticated(false)} 
              className="text-sm text-red-600 hover:underline font-semibold"
            >
              Logout
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">Loading data...</div>
        ) : (
          <FadeIn>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-bold">
                      <tr>
                        <th className="p-4 border-b w-10">
                        <input 
                          type="checkbox" 
                          checked={apps.length > 0 && selectedIds.length === apps.length}
                          onChange={handleSelectAll}
                          className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                        />
                      </th>
                      <th className="p-4 border-b">Date applied</th>
                      <th className="p-4 border-b">Name</th>
                      <th className="p-4 border-b">Role</th>
                      <th className="p-4 border-b">Phone</th>
                      <th className="p-4 border-b">Resume</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm text-slate-600">
                    {apps.length === 0 ? (
                      <tr><td colSpan="5" className="p-8 text-center">No applications yet.</td></tr>
                    ) : (
                      apps.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50 border-b last:border-b-0">
                          {/* 2. DATE FORMAT: 'en-GB' forces DD/MM/YYYY */}
                          <td className="p-4">
                            <input 
                              type="checkbox" 
                              checked={selectedIds.includes(app.id)}
                              onChange={() => handleSelectOne(app.id)}
                              className="w-4 h-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
                            />
                          </td>
                          <td className="p-4 whitespace-nowrap text-slate-500">
                            {app.date ? new Date(app.date).toLocaleDateString('en-GB') : 'N/A'}
                          </td>
                          <td className="p-4 font-bold text-slate-900">{app.name}</td>
                          <td className="p-4"><span className="bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs font-bold">{app.role}</span></td>
                          <td className="p-4 font-mono text-xs">{app.phone}</td>
                          <td className="p-4">
                            <a href={app.resumeLink} target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold text-xs border border-blue-200 px-3 py-1 rounded hover:bg-blue-50 transition-colors">
                              View Resume
                            </a>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}