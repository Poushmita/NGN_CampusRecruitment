import React from 'react';

const DebugAuth = () => {
  if (!(import.meta && import.meta.env && import.meta.env.DEV)) return null;

  const userToken = localStorage.getItem('token');
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch (e) {
      return `JSON parse error: ${e.message}`;
    }
  })();
  const adminToken = localStorage.getItem('adminToken');
  const adminUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('adminUser') || 'null');
    } catch (e) {
      return `JSON parse error: ${e.message}`;
    }
  })();

  return (
    <div style={{position: 'fixed', right: 12, bottom: 12, zIndex: 9999, background: 'rgba(0,0,0,0.7)', color: '#fff', padding: 12, borderRadius: 8, fontSize: 12, maxWidth: 420}}>
      <strong>Auth Debug</strong>
      <div style={{marginTop:6}}>
        <div><b>userToken:</b> {userToken ? 'present' : 'missing'}</div>
        <div><b>user:</b> {user ? (typeof user === 'string' ? user : user.email || JSON.stringify(user)) : 'missing'}</div>
        <div style={{marginTop:6}}><b>adminToken:</b> {adminToken ? 'present' : 'missing'}</div>
        <div><b>adminUser:</b> {adminUser ? (typeof adminUser === 'string' ? adminUser : adminUser.email || JSON.stringify(adminUser)) : 'missing'}</div>
      </div>
      <div style={{marginTop:8}}>
        <button onClick={() => { navigator.clipboard?.writeText(JSON.stringify({ userToken, user, adminToken, adminUser })); }} style={{padding:'6px 8px', borderRadius:6, border:'none', cursor:'pointer'}}>Copy JSON</button>
      </div>
    </div>
  );
};

export default DebugAuth;
