function Students() {
  const students = [
    { id: 1, name: "Ali Ahmed", rollNo: "2023-CS-101", grade: "A", department: "Computer Science" },
    { id: 2, name: "Sara Khan", rollNo: "2023-CS-102", grade: "A+", department: "Computer Science" },
    { id: 3, name: "Usman Malik", rollNo: "2023-CS-103", grade: "B+", department: "Computer Science" },
    { id: 4, name: "Fatima Noor", rollNo: "2023-SE-104", grade: "A", department: "Software Engineering" },
    { id: 5, name: "Ahmed Raza", rollNo: "2023-IT-105", grade: "B", department: "Information Technology" },
    { id: 6, name: "Zainab Ali", rollNo: "2023-CS-106", grade: "A-", department: "Computer Science" }
  ];

  return (
    <div>
      <h1 className="text-center mb-4 text-primary">👨‍🎓 Student Directory</h1>
      
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          <h3 className="mb-0">Total Students: {students.length}</h3>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Grade</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map(student => (
                  <tr key={student.id}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>{student.department}</td>
                    <td>
                      <span className={`badge ${student.grade === 'A+' ? 'bg-success' : student.grade === 'A' ? 'bg-primary' : 'bg-warning'}`}>
                        {student.grade}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2">View</button>
                      <button className="btn btn-sm btn-outline-secondary">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div className="row mt-5">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">📈 Department Statistics</h5>
            </div>
            <div className="card-body">
              <ul className="list-group">
                <li className="list-group-item d-flex justify-content-between">
                  <span>Computer Science</span>
                  <span className="badge bg-primary">4 students</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Software Engineering</span>
                  <span className="badge bg-success">1 student</span>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span>Information Technology</span>
                  <span className="badge bg-info">1 student</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-warning text-white">
              <h5 className="mb-0">🎓 Add New Student</h5>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Full Name" />
                </div>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Roll Number" />
                </div>
                <div className="mb-3">
                  <select className="form-select">
                    <option>Select Department</option>
                    <option>Computer Science</option>
                    <option>Software Engineering</option>
                    <option>Information Technology</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary w-100">Add Student</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Students;