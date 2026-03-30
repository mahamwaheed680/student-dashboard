function Grades() {
  const gradeData = [
    { id: 1, student: "Ali Ahmed", course: "Web Development", grade: "A", marks: 92 },
    { id: 2, student: "Ali Ahmed", course: "Database Systems", grade: "A-", marks: 88 },
    { id: 3, student: "Sara Khan", course: "Web Development", grade: "A+", marks: 98 },
    { id: 4, student: "Sara Khan", course: "Mobile Apps", grade: "A", marks: 90 },
    { id: 5, student: "Usman Malik", course: "Software Engineering", grade: "B+", marks: 85 },
    { id: 6, student: "Usman Malik", course: "Cloud Computing", grade: "B", marks: 82 }
  ];

  return (
    <div>
      <h1 className="text-center mb-4 text-primary">📊 Grade Management</h1>
      
      <div className="card shadow mb-5">
        <div className="card-header bg-warning text-white">
          <h3 className="mb-0">Grade Distribution</h3>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-8">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Student</th>
                      <th>Course</th>
                      <th>Grade</th>
                      <th>Marks</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gradeData.map(item => (
                      <tr key={item.id}>
                        <td>{item.student}</td>
                        <td>{item.course}</td>
                        <td>
                          <span className={`badge ${item.grade === 'A+' ? 'bg-success' : item.grade === 'A' ? 'bg-primary' : 'bg-warning'}`}>
                            {item.grade}
                          </span>
                        </td>
                        <td>{item.marks}/100</td>
                        <td>
                          <span className={`badge ${item.marks >= 90 ? 'bg-success' : item.marks >= 80 ? 'bg-warning' : 'bg-danger'}`}>
                            {item.marks >= 90 ? 'Excellent' : item.marks >= 80 ? 'Good' : 'Needs Improvement'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card">
                <div className="card-header bg-info text-white">
                  <h5 className="mb-0">📈 Grade Summary</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <h6>Grade Distribution:</h6>
                    <div className="mb-2">
                      <span className="badge bg-success me-2">A+</span>
                      <span>1 student</span>
                    </div>
                    <div className="mb-2">
                      <span className="badge bg-primary me-2">A</span>
                      <span>2 students</span>
                    </div>
                    <div className="mb-2">
                      <span className="badge bg-warning me-2">B+</span>
                      <span>2 students</span>
                    </div>
                    <div className="mb-2">
                      <span className="badge bg-danger me-2">B</span>
                      <span>1 student</span>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h6>Class Average:</h6>
                    <div className="progress" style={{ height: '25px' }}>
                      <div 
                        className="progress-bar bg-success" 
                        role="progressbar" 
                        style={{ width: '87%' }}
                      >
                        87%
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">📝 Add/Update Grades</h3>
        </div>
        <div className="card-body">
          <form>
            <div className="row">
              <div className="col-md-4 mb-3">
                <select className="form-select">
                  <option>Select Student</option>
                  <option>Ali Ahmed</option>
                  <option>Sara Khan</option>
                  <option>Usman Malik</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <select className="form-select">
                  <option>Select Course</option>
                  <option>Web Development</option>
                  <option>Database Systems</option>
                  <option>Mobile Apps</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <input type="number" className="form-control" placeholder="Marks (0-100)" min="0" max="100" />
              </div>
            </div>
            <button type="submit" className="btn btn-success w-100">Submit Grade</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Grades;