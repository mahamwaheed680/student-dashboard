import './StudentCard.css';

function StudentCard({ student }) {
  return (
    <div className="student-card">
      <div className="card shadow h-100">
        <div className="card-body">
          <div className="text-center mb-3">
            <div className="student-avatar">
              {student.name.charAt(0)}
            </div>
          </div>
          
          <h3 className="card-title student-name">{student.name}</h3>
          <p className="text-muted mb-2">Roll No: {student.rollNo}</p>
          
          <div className="grade-badge">
            Grade: <span className="grade-value">{student.grade}</span>
          </div>
          
          <div className="student-email">
            ✉️ {student.email}
          </div>
          
          <h6 className="mt-4 mb-3">📚 Enrolled Courses:</h6>
          <ul className="courses-list">
            {student.courses.map((course, index) => (
              <li key={index} className="course-item">
                {course}
              </li>
            ))}
          </ul>
          
          <div className="mt-4">
            <button className="btn btn-primary w-100 mb-2">
              View Full Profile
            </button>
            <button className="btn btn-outline-secondary w-100">
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;