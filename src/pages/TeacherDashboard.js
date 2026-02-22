import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Card from '../components/Card';
import Calendar from '../components/Calendar';

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [assignments] = useState([
    {
      id: 1,
      title: 'React Fundamentals Assignment',
      description: 'Build a simple React application',
      dueDate: '2025-01-15',
      submissions: 25,
      status: 'Pending'
    },
    {
      id: 2,
      title: 'JavaScript ES6 Features',
      description: 'Demonstrate ES6 features',
      dueDate: '2025-01-20',
      submissions: 18,
      status: 'Pending'
    },
    {
      id: 3,
      title: 'CSS Grid Layout Project',
      description: 'Create responsive layout',
      dueDate: '2025-01-10',
      submissions: 30,
      status: 'Graded'
    },
    {
      id: 4,
      title: 'Database Design Assignment',
      description: 'Design a relational database',
      dueDate: '2025-01-28',
      submissions: 15,
      status: 'Pending'
    }
  ]);

  return (
    <div className="dashboard-layout">
      <Sidebar role="teacher" userName={user.name} />
      <div className="main-content">
        <Header title="Teacher Dashboard" />
        <div className="content">
          <div className="summary-cards">
            <div className="summary-card">
              <h3>Total Assignments</h3>
              <div className="number">12</div>
            </div>
            <div className="summary-card">
              <h3>Pending Reviews</h3>
              <div className="number">8</div>
            </div>
            <div className="summary-card">
              <h3>Total Students</h3>
              <div className="number">45</div>
            </div>
            <div className="summary-card">
              <h3>Graded This Week</h3>
              <div className="number">23</div>
            </div>
          </div>

          <h2 className="mb-20">Active Assignments</h2>
          <div className="cards-grid">
            {assignments.map((assignment) => (
              <Card
                key={assignment.id}
                title={assignment.title}
                description={assignment.description}
                dueDate={assignment.dueDate}
                actions={
                  <>
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate('/teacher/grade', { state: { assignment } })}
                    >
                      Grade ({assignment.submissions})
                    </button>
                  </>
                }
              />
            ))}
          </div>
          <Calendar assignments={assignments} />
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
