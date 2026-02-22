import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import Card from '../components/Card';
import RecentlyAccessed from '../components/RecentlyAccessed';
import AssignmentTimeline from '../components/AssignmentTimeline';
import Calendar from '../components/Calendar';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [assignments] = useState([
    {
      id: 1,
      title: 'React Fundamentals Assignment',
      description: 'Build a simple React application with components',
      dueDate: '2025-01-15',
      status: 'Pending'
    },
    {
      id: 2,
      title: 'JavaScript ES6 Features',
      description: 'Demonstrate understanding of ES6 features',
      dueDate: '2025-01-20',
      status: 'Submitted'
    },
    {
      id: 3,
      title: 'CSS Grid Layout Project',
      description: 'Create a responsive layout using CSS Grid',
      dueDate: '2025-01-10',
      status: 'Graded'
    },
    {
      id: 4,
      title: 'Node.js REST API',
      description: 'Build a RESTful API with Express',
      dueDate: '2025-01-25',
      status: 'Pending'
    }
  ]);

  return (
    <div className="dashboard-layout">
      <Sidebar role="student" userName={user.name} />
      <div className="main-content">
        <Header title="Student Dashboard" />
        <div className="content">
          <h2 className="mb-20">My Assignments</h2>
          <div className="cards-grid">
            {assignments.map((assignment) => (
              <Card
                key={assignment.id}
                title={assignment.title}
                description={assignment.description}
                dueDate={assignment.dueDate}
                status={assignment.status}
                actions={
                  <>
                    {assignment.status === 'Pending' && (
                      <button
                        className="btn btn-primary"
                        onClick={() => navigate('/student/submit', { state: { assignment } })}
                      >
                        Submit
                      </button>
                    )}
                    {assignment.status === 'Graded' && (
                      <button
                        className="btn btn-secondary"
                        onClick={() => navigate('/student/grades')}
                      >
                        View Grade
                      </button>
                    )}
                  </>
                }
              />
            ))}
          </div>
          <RecentlyAccessed assignments={assignments} />
          <AssignmentTimeline assignments={assignments} />
          <Calendar assignments={assignments} />
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
