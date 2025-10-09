import React, { useState, useEffect } from 'react';
import './Hierarchy.css';

const Hierarchy = () => {
  const [hierarchyData, setHierarchyData] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    // Mock hierarchy data - in real app, this would come from API
    const mockData = [
      {
        id: 1,
        name: 'John Smith',
        position: 'CEO',
        department: 'Executive',
        level: 1,
        manager: null,
        directReports: [2, 3],
        avatar: '👨‍💼',
        status: 'active'
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        position: 'CTO',
        department: 'Technology',
        level: 2,
        manager: 1,
        directReports: [4, 5, 6],
        avatar: '👩‍💻',
        status: 'active'
      },
      {
        id: 3,
        name: 'Mike Davis',
        position: 'CFO',
        department: 'Finance',
        level: 2,
        manager: 1,
        directReports: [7, 8],
        avatar: '👨‍💼',
        status: 'active'
      },
      {
        id: 4,
        name: 'Emily Chen',
        position: 'Senior Developer',
        department: 'Technology',
        level: 3,
        manager: 2,
        directReports: [9, 10],
        avatar: '👩‍💻',
        status: 'active'
      },
      {
        id: 5,
        name: 'David Wilson',
        position: 'Product Manager',
        department: 'Technology',
        level: 3,
        manager: 2,
        directReports: [11],
        avatar: '👨‍💼',
        status: 'active'
      },
      {
        id: 6,
        name: 'Lisa Brown',
        position: 'DevOps Engineer',
        department: 'Technology',
        level: 3,
        manager: 2,
        directReports: [],
        avatar: '👩‍💻',
        status: 'active'
      },
      {
        id: 7,
        name: 'Robert Taylor',
        position: 'Senior Accountant',
        department: 'Finance',
        level: 3,
        manager: 3,
        directReports: [12],
        avatar: '👨‍💼',
        status: 'active'
      },
      {
        id: 8,
        name: 'Jennifer Lee',
        position: 'Financial Analyst',
        department: 'Finance',
        level: 3,
        manager: 3,
        directReports: [],
        avatar: '👩‍💼',
        status: 'active'
      },
      {
        id: 9,
        name: 'Alex Rodriguez',
        position: 'Frontend Developer',
        department: 'Technology',
        level: 4,
        manager: 4,
        directReports: [],
        avatar: '👨‍💻',
        status: 'active'
      },
      {
        id: 10,
        name: 'Maria Garcia',
        position: 'Backend Developer',
        department: 'Technology',
        level: 4,
        manager: 4,
        directReports: [],
        avatar: '👩‍💻',
        status: 'active'
      },
      {
        id: 11,
        name: 'Tom Anderson',
        position: 'UX Designer',
        department: 'Technology',
        level: 4,
        manager: 5,
        directReports: [],
        avatar: '👨‍🎨',
        status: 'active'
      },
      {
        id: 12,
        name: 'Anna White',
        position: 'Junior Accountant',
        department: 'Finance',
        level: 4,
        manager: 7,
        directReports: [],
        avatar: '👩‍💼',
        status: 'active'
      }
    ];
    setHierarchyData(mockData);
  }, []);

  const getEmployeeById = (id) => {
    return hierarchyData.find(emp => emp.id === id);
  };

  const getDirectReports = (employeeId) => {
    return hierarchyData.filter(emp => emp.manager === employeeId);
  };

  const getManagerChain = (employeeId) => {
    const chain = [];
    let current = getEmployeeById(employeeId);
    
    while (current && current.manager) {
      current = getEmployeeById(current.manager);
      if (current) {
        chain.unshift(current);
      }
    }
    
    return chain;
  };

  const renderEmployeeCard = (employee) => {
    return (
      <div 
        key={employee.id}
        className={`employee-card ${selectedEmployee?.id === employee.id ? 'selected' : ''}`}
        onClick={() => setSelectedEmployee(employee)}
      >
        <div className="employee-avatar">{employee.avatar}</div>
        <div className="employee-info">
          <h3 className="employee-name">{employee.name}</h3>
          <p className="employee-position">{employee.position}</p>
          <p className="employee-department">{employee.department}</p>
        </div>
        <div className="employee-status">
          <span className={`status-badge ${employee.status}`}>
            {employee.status}
          </span>
        </div>
      </div>
    );
  };

  const renderHierarchyLevel = (employees, level = 0) => {
    if (employees.length === 0) return null;

    return (
      <div className={`hierarchy-level level-${level}`} key={level}>
        <div className="level-header">
          <h3>Level {level + 1}</h3>
        </div>
        <div className="employees-grid">
          {employees.map(employee => (
            <div key={employee.id} className="employee-container">
              {renderEmployeeCard(employee)}
              {getDirectReports(employee.id).length > 0 && (
                <div className="reports-container">
                  {renderHierarchyLevel(getDirectReports(employee.id), level + 1)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const getTopLevelEmployees = () => {
    return hierarchyData.filter(emp => emp.manager === null);
  };

  return (
    <div className="hierarchy-page">
      <div className="hierarchy-header">
        <h1>Organizational Hierarchy</h1>
        <p>View the company organizational structure and reporting relationships</p>
      </div>

      <div className="hierarchy-content">
        <div className="hierarchy-tree">
          {renderHierarchyLevel(getTopLevelEmployees())}
        </div>

        {selectedEmployee && (
          <div className="employee-details">
            <div className="details-header">
              <h2>Employee Details</h2>
              <button 
                className="close-btn"
                onClick={() => setSelectedEmployee(null)}
              >
                ✕
              </button>
            </div>
            
            <div className="details-content">
              <div className="employee-profile">
                <div className="profile-avatar">{selectedEmployee.avatar}</div>
                <div className="profile-info">
                  <h3>{selectedEmployee.name}</h3>
                  <p>{selectedEmployee.position}</p>
                  <p>{selectedEmployee.department}</p>
                </div>
              </div>

              <div className="reporting-structure">
                <h4>Reporting Structure</h4>
                
                {getManagerChain(selectedEmployee.id).length > 0 && (
                  <div className="managers">
                    <h5>Reports to:</h5>
                    {getManagerChain(selectedEmployee.id).map(manager => (
                      <div key={manager.id} className="manager-item">
                        <span className="manager-avatar">{manager.avatar}</span>
                        <span className="manager-name">{manager.name}</span>
                        <span className="manager-position">{manager.position}</span>
                      </div>
                    ))}
                  </div>
                )}

                {getDirectReports(selectedEmployee.id).length > 0 && (
                  <div className="direct-reports">
                    <h5>Direct Reports ({getDirectReports(selectedEmployee.id).length}):</h5>
                    {getDirectReports(selectedEmployee.id).map(report => (
                      <div key={report.id} className="report-item">
                        <span className="report-avatar">{report.avatar}</span>
                        <span className="report-name">{report.name}</span>
                        <span className="report-position">{report.position}</span>
                      </div>
                    ))}
                  </div>
                )}

                {getDirectReports(selectedEmployee.id).length === 0 && (
                  <div className="no-reports">
                    <p>No direct reports</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hierarchy;
