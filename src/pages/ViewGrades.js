import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const ViewGrades = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [grades] = useState([
    {
      id: 1,
      assignmentTitle: 'React Fundamentals Assignment',
      submittedDate: '2024-02-08',
      marks: 85,
      maxMarks: 100,
      feedback: 'Excellent work! Good understanding of React concepts.',
      status: 'Graded'
    },
    {
      id: 2,
      assignmentTitle: 'CSS Grid Layout Project',
      submittedDate: '2024-02-10',
      marks: 92,
      maxMarks: 100,
      feedback: 'Outstanding! Very creative layout design.',
      status: 'Graded'
    },
    {
      id: 3,
      assignmentTitle: 'JavaScript ES6 Features',
      submittedDate: '2024-02-14',
      marks: 78,
      maxMarks: 100,
      feedback: 'Good effort. Need to improve arrow functions usage.',
      status: 'Graded'
    }
  ]);

  return (
    <div className="dashboard-layout">
      <Sidebar role="student" userName={user.name} />
      <div className="main-content">
        <Header title="My Grades" />
        <div className="content">
          <div className="summary-cards">
            <div className="summary-card">
              <h3>Total Graded</h3>
              <div className="number">{grades.length}</div>
            </div>
            <div className="summary-card">
              <h3>Average Score</h3>
              <div className="number">
                {Math.round(grades.reduce((acc, g) => acc + g.marks, 0) / grades.length)}%
              </div>
            </div>
            <div className="summary-card">
              <h3>Highest Score</h3>
              <div className="number">{Math.max(...grades.map(g => g.marks))}%</div>
            </div>
          </div>

          <h2 className="mb-20">Grade Details</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Assignment</th>
                  <th>Submitted</th>
                  <th>Marks</th>
                  <th>Feedback</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((grade) => (
                  <tr key={grade.id}>
                    <td>{grade.assignmentTitle}</td>
                    <td>{grade.submittedDate}</td>
                    <td>
                      <strong>{grade.marks}/{grade.maxMarks}</strong>
                    </td>
                    <td>{grade.feedback}</td>
                    <td>
                      <span className="badge badge-graded">{grade.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewGrades;
