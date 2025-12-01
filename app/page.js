'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';

const USERS_API_URL = '/api/users';

export default function UserDashboard() {
const [userList, setUserList] = useState([]);
const [userName, setUserName] = useState('');
const [userEmail, setUserEmail] = useState('');
const [selectedUser, setSelectedUser] = useState(null);
const [statusMsg, setStatusMsg] = useState('');

const loadUsers = async () => {
try {
const res = await axios.get(USERS_API_URL);
setUserList(res.data);
} catch (err) {
setStatusMsg(err.response?.data?.message || err.message);
}
};

useEffect(() => {
loadUsers();
}, []);

const addUser = async (e) => {
e.preventDefault();
setStatusMsg('');
try {
const res = await axios.post(USERS_API_URL, { name: userName, email: userEmail });
setUserList([...userList, res.data]);
setUserName('');
setUserEmail('');
setStatusMsg('User added successfully');
} catch (err) {
setStatusMsg(err.response?.data?.message || err.message);
}
};

const editUser = (user) => {
setSelectedUser(user);
setUserName(user.name);
setUserEmail(user.email);
};

const updateUser = async (e) => {
e.preventDefault();
if (!selectedUser) return;
setStatusMsg('');
try {
const res = await axios.put(`${USERS_API_URL}/${selectedUser.id}`, { name: userName, email: userEmail });
setUserList(userList.map(u => u.id === selectedUser.id ? res.data : u));
setUserName('');
setUserEmail('');
setSelectedUser(null);
setStatusMsg('User updated successfully');
} catch (err) {
setStatusMsg(err.response?.data?.message || err.message);
}
};

const deleteUser = async (id) => {
setStatusMsg('');
try {
await axios.delete(`${USERS_API_URL}/${id}`);
setUserList(userList.filter(u => u.id !== id));
setStatusMsg('User deleted successfully');
} catch (err) {
setStatusMsg(err.response?.data?.message || err.message);
}
};

const handleSubmit = selectedUser ? updateUser : addUser;

const containerStyle = { padding: '20px', maxWidth: '600px', margin: '0 auto', fontFamily: 'sans-serif' };
const formStyle = { marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '6px' };
const inputStyle = { padding: '8px', width: '100%', marginBottom: '10px', boxSizing: 'border-box' };
const buttonStyle = { padding: '8px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' };
const textStyle = { color: 'black' };

return ( <div style={containerStyle}> <h1>User Management</h1>
{statusMsg && <p style={{ color: statusMsg.includes('Error') ? 'red' : 'green' }}>{statusMsg}</p>}

  <form onSubmit={handleSubmit} style={formStyle}>  
    <h2>{selectedUser ? 'Edit User' : 'Add User'}</h2>  
    <input  
      type="text"  
      placeholder="Name"  
      value={userName}  
      onChange={(e) => setUserName(e.target.value)}  
      required  
      style={inputStyle}  
    />  
    <input  
      type="email"  
      placeholder="Email"  
      value={userEmail}  
      onChange={(e) => setUserEmail(e.target.value)}  
      required  
      style={inputStyle}  
    />  
    <div>  
      <button type="submit" style={{ ...buttonStyle, background: selectedUser ? '#f0ad4e' : '#28a745', color: 'white' }}>  
        {selectedUser ? 'Update' : 'Add'}  
      </button>  
      {selectedUser && (  
        <button type="button" onClick={() => { setSelectedUser(null); setUserName(''); setUserEmail(''); setStatusMsg(''); }} style={{ ...buttonStyle, background: '#6c757d', color: 'white' }}>Cancel</button>  
      )}  
    </div>  
  </form>  

  <table style={{ width: '100%', borderCollapse: 'collapse' }}>  
    <thead style={{ background: '#007bff', color: 'white' }}>  
      <tr>  
        <th style={{ border: '1px solid #ddd', padding: '10px' }}>ID</th>  
        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Name</th>  
        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Email</th>  
        <th style={{ border: '1px solid #ddd', padding: '10px' }}>Actions</th>  
      </tr>  
    </thead>  
    <tbody>  
      {userList.map(user => (  
        <tr key={user.id} style={{ background: user.id === selectedUser?.id ? '#f8f9fa' : 'white' }}>  
          <td style={{ border: '1px solid #ddd', padding: '10px', ...textStyle }}>{user.id}</td>  
          <td style={{ border: '1px solid #ddd', padding: '10px', ...textStyle }}>{user.name}</td>  
          <td style={{ border: '1px solid #ddd', padding: '10px', ...textStyle }}>{user.email}</td>  
          <td style={{ border: '1px solid #ddd', padding: '10px' }}>  
            <button onClick={() => editUser(user)} style={{ ...buttonStyle, background: '#17a2b8', color: 'white' }}>Edit</button>  
            <button onClick={() => deleteUser(user.id)} style={{ ...buttonStyle, background: '#dc3545', color: 'white' }}>Delete</button>  
          </td>  
        </tr>  
      ))}  
    </tbody>  
  </table>  
</div>  

);
}
