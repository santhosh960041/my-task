import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: ''
  });

  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});


  useEffect(() => {
    const savedData = localStorage.getItem('studentData');
    if (savedData) {
      setStudents(JSON.parse(savedData));
    }
  }, []);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };


  const handleEditChange = (e, field) => {
    const { value } = e.target;
    setEditData({
      ...editData,
      [field]: value
    });
  };


  const startEdit = (student) => {
    setEditingId(student.id);
    setEditData(student);
  };

  
  const saveEdit = (id) => {
    if (!editData.name || !editData.email || !editData.phone || !editData.address || !editData.city) {
      alert('Please fill in all fields!');
      return;
    }

    const updatedStudents = students.map(student =>
      student.id === id ? editData : student
    );
    setStudents(updatedStudents);
    localStorage.setItem('studentData', JSON.stringify(updatedStudents));
    setEditingId(null);
    setEditData({});
  };

  
  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  
  const handleSave = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.address || !formData.city) {
      alert('Please fill in all fields!');
      return;
    }

    const newStudent = {
      id: Date.now(),
      ...formData,
      bgColor: ''
    };

    const updatedStudents = [...students, newStudent];
    setStudents(updatedStudents);
    localStorage.setItem('studentData', JSON.stringify(updatedStudents));

    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      city: ''
    });
  };

  
  const handleDelete = (id) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem('studentData', JSON.stringify(updatedStudents));
  };


  const handleColorChange = (e, id) => {
    const color = e.target.value;
    const updatedStudents = students.map(s =>
      s.id === id ? { ...s, bgColor: color } : s
    );
    setStudents(updatedStudents);
    localStorage.setItem('studentData', JSON.stringify(updatedStudents));
  };

  
  const hexToRgb = (hex) => {
    if (!hex) return null;
    const clean = hex.replace('#', '');
    const h = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const int = parseInt(h, 16);
    if (Number.isNaN(int)) return null;
    return {
      r: (int >> 16) & 255,
      g: (int >> 8) & 255,
      b: int & 255
    };
  };


  const getContrastingText = (hex) => {
    if (!hex) return '#333';
    const rgb = hexToRgb(hex);
    if (!rgb) return '#333';
    const yiq = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return yiq >= 128 ? '#000' : '#fff';
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Student Form</h1>

        <div className="form-section">
          <h2>Enter Student Details</h2>

          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone"
            />
          </div>

          <div className="form-group">
            <label>Address:</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter address"
            />
          </div>

          <div className="form-group">
            <label>City:</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
            />
          </div>

          <button className="save-btn" onClick={handleSave}>Save</button>
        </div>

        <div className="table-section">
          <h2>Student Records</h2>
          {students.length === 0 ? (
            <p className="no-data">No student records yet</p>
          ) : (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>City</th>
                  <th>Color</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr
                    key={student.id}
                    style={{
                      backgroundColor: student.bgColor || 'transparent',
                      color: getContrastingText(student.bgColor)
                    }}
                  >
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) => handleEditChange(e, 'name')}
                          className="edit-input"
                        />
                      ) : (
                        student.name
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="email"
                          value={editData.email}
                          onChange={(e) => handleEditChange(e, 'email')}
                          className="edit-input"
                        />
                      ) : (
                        student.email
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="tel"
                          value={editData.phone}
                          onChange={(e) => handleEditChange(e, 'phone')}
                          className="edit-input"
                        />
                      ) : (
                        student.phone
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editData.address}
                          onChange={(e) => handleEditChange(e, 'address')}
                          className="edit-input"
                        />
                      ) : (
                        student.address
                      )}
                    </td>
                    <td>
                      {editingId === student.id ? (
                        <input
                          type="text"
                          value={editData.city}
                          onChange={(e) => handleEditChange(e, 'city')}
                          className="edit-input"
                        />
                      ) : (
                        student.city
                      )}
                    </td>

                    {/* 5 color options */}
                    <td>
                      <div className="color-options">
                        {['#ff4d4d', '#4da6ff', '#4dff4d', '#ffff66', '#cc66ff'].map((color) => (
                          <button
                            key={color}
                            onClick={() => handleColorChange({ target: { value: color } }, student.id)}
                            className="color-option"
                            style={{
                              backgroundColor: color,
                              width: '25px',
                              height: '25px',
                              borderRadius: '50%',
                              border: 'none',
                              cursor: 'pointer',
                              margin: '2px'
                            }}
                            title={color}
                          ></button>
                        ))}
                      </div>
                    </td>

                    <td className="action-buttons">
                      {editingId === student.id ? (
                        <>
                          <button className="save-edit-btn" onClick={() => saveEdit(student.id)}>Save</button>
                          <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                        </>
                      ) : (
                        <>
                          <button className="edit-btn" onClick={() => startEdit(student)}>Edit</button>
                          <button className="delete-btn" onClick={() => handleDelete(student.id)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
