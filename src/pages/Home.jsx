import StudentCard from '../components/StudentCard/StudentCard';

function Home({ students }) {
  return (
    <div>
      <h1 className="text-center mb-4 text-primary">📚 Student Dashboard</h1>
      <p className="text-center mb-5">University of Central Punjab - Web Development Assignment</p>
      
      <div className="row">
        {students.map(student => (
          <div key={student.id} className="col-md-4 mb-4">
            <StudentCard student={student} />
          </div>
        ))}
      </div>
      
      <div className="card mt-5 shadow">
        <div className="card-header bg-info text-white">
          <h3 className="mb-0">📊 Class Summary</h3>
        </div>
        <div className="card-body">
          <div className="row text-center">
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-success">3</h4>
                <p className="mb-0">Total Students</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-warning">A-</h4>
                <p className="mb-0">Average Grade</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-primary">8</h4>
                <p className="mb-0">Total Courses</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded">
                <h4 className="text-danger">100%</h4>
                <p className="mb-0">Attendance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;