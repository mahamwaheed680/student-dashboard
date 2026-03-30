function Courses() {
  const courses = [
    { id: 1, code: "CS-101", name: "Web Development", instructor: "Dr. Ali Khan", credits: 3, students: 45 },
    { id: 2, code: "CS-102", name: "Database Systems", instructor: "Prof. Sara Ahmed", credits: 3, students: 38 },
    { id: 3, code: "CS-103", name: "Data Structures", instructor: "Dr. Usman Malik", credits: 4, students: 42 },
    { id: 4, code: "SE-201", name: "Software Engineering", instructor: "Prof. Fatima Noor", credits: 3, students: 35 },
    { id: 5, code: "IT-301", name: "Networking", instructor: "Dr. Ahmed Raza", credits: 3, students: 40 },
    { id: 6, code: "CS-104", name: "Mobile App Development", instructor: "Prof. Zainab Ali", credits: 3, students: 30 }
  ];

  return (
    <div>
      <h1 className="text-center mb-4 text-primary">📚 Course Catalog</h1>
      
      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-md-4 mb-4">
            <div className="card shadow h-100">
              <div className="card-header bg-info text-white">
                <h5 className="mb-0">{course.code}</h5>
              </div>
              <div className="card-body">
                <h4 className="card-title">{course.name}</h4>
                <p className="card-text">
                  <strong>Instructor:</strong> {course.instructor}<br/>
                  <strong>Credits:</strong> {course.credits}<br/>
                  <strong>Enrolled Students:</strong> {course.students}
                </p>
              </div>
              <div className="card-footer bg-transparent">
                <button className="btn btn-sm btn-outline-primary me-2">View Details</button>
                <button className="btn btn-sm btn-outline-success">Enroll</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="card mt-5 shadow">
        <div className="card-header bg-success text-white">
          <h3 className="mb-0">📊 Course Statistics</h3>
        </div>
        <div className="card-body">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-primary">6</h4>
                <p className="mb-0">Total Courses</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-success">230</h4>
                <p className="mb-0">Total Students</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-warning">19</h4>
                <p className="mb-0">Total Credits</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-danger">6</h4>
                <p className="mb-0">Instructors</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Courses;