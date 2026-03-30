function Contact() {
  return (
    <div>
      <h1 className="text-center mb-4 text-primary">📞 Contact Us</h1>
      
      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow h-100">
            <div className="card-header bg-info text-white">
              <h3 className="mb-0">🏫 University Information</h3>
            </div>
            <div className="card-body">
              <h5>University of Central Punjab</h5>
              <p className="mb-3">
                <strong>Address:</strong><br/>
                Khayaban-e-Jinnah Road, Johar Town,<br/>
                Lahore, Pakistan
              </p>
              
              <div className="contact-details">
                <p><strong>📞 Phone:</strong> +92 42 35880007</p>
                <p><strong>📧 Email:</strong> info@ucp.edu.pk</p>
                <p><strong>🌐 Website:</strong> www.ucp.edu.pk</p>
              </div>
              
              <div className="mt-4">
                <h6>Office Hours:</h6>
                <p className="mb-1">Monday - Friday: 9:00 AM - 5:00 PM</p>
                <p>Saturday: 9:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-6 mb-4">
          <div className="card shadow h-100">
            <div className="card-header bg-success text-white">
              <h3 className="mb-0">📧 Send Message</h3>
            </div>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <input type="text" className="form-control" placeholder="Your Name" required />
                </div>
                <div className="mb-3">
                  <input type="email" className="form-control" placeholder="Your Email" required />
                </div>
                <div className="mb-3">
                  <select className="form-select" required>
                    <option value="">Select Department</option>
                    <option>Admissions</option>
                    <option>Student Affairs</option>
                    <option>Academic Department</option>
                    <option>Technical Support</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="mb-3">
                  <textarea 
                    className="form-control" 
                    rows="4" 
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </div>
      
      <div className="card mt-4 shadow">
        <div className="card-header bg-warning text-white">
          <h3 className="mb-0">👥 Department Contacts</h3>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded text-center">
                <h5>Admissions</h5>
                <p className="mb-1">📞 042-111-000-123</p>
                <p>📧 admissions@ucp.edu.pk</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded text-center">
                <h5>Computer Science</h5>
                <p className="mb-1">📞 042-111-000-124</p>
                <p>📧 cs@ucp.edu.pk</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded text-center">
                <h5>Student Affairs</h5>
                <p className="mb-1">📞 042-111-000-125</p>
                <p>📧 studentaffairs@ucp.edu.pk</p>
              </div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="p-3 bg-light rounded text-center">
                <h5>Examination</h5>
                <p className="mb-1">📞 042-111-000-126</p>
                <p>📧 exams@ucp.edu.pk</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;