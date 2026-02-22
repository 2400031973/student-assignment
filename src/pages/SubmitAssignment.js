import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const SubmitAssignment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const assignment = location.state?.assignment;

  const [file, setFile] = useState(null);
  const [comments, setComments] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Assignment submitted successfully!');
    navigate('/student/dashboard');
  };

  return (
    <div className="dashboard-layout">
      <Sidebar role="student" userName={user.name} />
      <div className="main-content">
        <Header title="Submit Assignment" />
        <div className="content">
          <div className="form-container">
            <h2>{assignment?.title || 'Submit Assignment'}</h2>
            {assignment && (
              <div className="mb-20">
                <p><strong>Description:</strong> {assignment.description}</p>
                <p><strong>Due Date:</strong> {assignment.dueDate}</p>
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Upload File</label>
                <div className="file-upload" onClick={() => document.getElementById('file-input').click()}>
                  <input
                    type="file"
                    id="file-input"
                    onChange={handleFileChange}
                    required
                  />
                  <label htmlFor="file-input" className="file-upload-label">
                    {file ? file.name : 'Click to upload file'}
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label>Comments (Optional)</label>
                <textarea
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Add any comments for your teacher"
                  rows="4"
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Submit Assignment
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitAssignment;
