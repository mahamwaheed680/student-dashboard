import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer mt-auto">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">University Portal</h5>
            <p className="footer-text">
              A comprehensive dashboard for managing student information, 
              academic records, and course enrollments.
            </p>
            <p className="footer-text">
              This project demonstrates React styling techniques for 
              Web Application Development assignment.
            </p>
          </div>
          
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Student Portal</a></li>
              <li><a href="#">Academic Calendar</a></li>
              <li><a href="#">Course Catalog</a></li>
              <li><a href="#">Contact Administration</a></li>
            </ul>
          </div>
          
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Contact Information</h5>
            <div className="contact-info">
              <p>📧 info@ucp.edu.pk</p>
              <p>📞 +92 42 35880007</p>
              <p>📍 University of Central Punjab</p>
              <p>Lahore, Pakistan</p>
            </div>
            
            <div className="social-icons mt-3">
              <button className="btn btn-outline-light btn-sm me-2">Facebook</button>
              <button className="btn btn-outline-light btn-sm me-2">Twitter</button>
              <button className="btn btn-outline-light btn-sm">LinkedIn</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom text-center pt-3 mt-3 border-top">
          <p className="footer-text mb-0">
            &copy; {currentYear} University Portal - Web Development Assignment. All rights reserved.
          </p>
          <p className="footer-subtext">
            React Styling Application | CSS | CSS Modules | Bootstrap
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;