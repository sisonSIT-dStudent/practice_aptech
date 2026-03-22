import { useState, useRef } from "react";
const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [formData, setFormData] = useState({ 
    name: "", id: "", title: "", author: "", reason: "" 
  });
  const [submittedRequests, setSubmittedRequests] = useState([]);
  const nameRef = useRef();
  const emailRef = useRef();
  const feedbackRef = useRef();
  const handleBookSubmit = (e) => {
    e.preventDefault();
    setSubmittedRequests([...submittedRequests, formData]);
    setFormData({ name: "", id: "", title: "", author: "", reason: "" });
  };
  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    const feedbackData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      feedback: feedbackRef.current.value,
    };
    alert(`Feedback received from ${feedbackData.name}!`);
    e.target.reset();
  };
  return (
    <div className="min-vh-100 bg-white">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">Student Portal</span>
          <div className="navbar-nav flex-row gap-3">
            <button className={`nav-link btn btn-link ${currentPage === 'home' && 'active text-white'}`} onClick={() => setCurrentPage("home")}>Home</button>
            <button className={`nav-link btn btn-link ${currentPage === 'about' && 'active text-white'}`} onClick={() => setCurrentPage("about")}>About</button>
            <button className={`nav-link btn btn-link ${currentPage === 'services' && 'active text-white'}`} onClick={() => setCurrentPage("services")}>Services</button>
            <button className={`nav-link btn btn-link ${currentPage === 'book' && 'active text-white'}`} onClick={() => setCurrentPage("book")}>Book Request</button>
            <button className={`nav-link btn btn-link ${currentPage === 'feedback' && 'active text-white'}`} onClick={() => setCurrentPage("feedback")}>Event Feedback</button>
          </div>
        </div>
      </nav>
      <div className="container mt-5 px-4">
        {currentPage === "home" && (
          <div className="text-center py-5">
            <h1 className="display-4 fw-bold">Welcome</h1>
            <p className="lead text-muted">A modern React application for university services.</p>
          </div>
        )}
        {currentPage === "about" && (
          <div style={{ maxWidth: "800px" }}>
            <h1 className="display-4 mb-4">About the Portal</h1>
            <p className="fs-5 text-muted">The Student Portal is designed to provide an easy-to-use interface for students to access university services. This portal demonstrates the use of React, Bootstrap, and modern JavaScript techniques.</p>
          </div>
        )}
        {currentPage === "services" && (
          <div style={{ maxWidth: "600px" }}>
            <h1 className="display-4 mb-4">Our Services</h1>
            <ul className="list-group list-group-flush fs-5">
              <li className="list-group-item">✔️ Book Request Submission</li>
              <li className="list-group-item">✔️ Event Feedback Submission</li>
              <li className="list-group-item">✔️ Access University Event Information</li>
              <li className="list-group-item">✔️ Explore Academic Resources</li>
            </ul>
          </div>
        )}
        {currentPage === "book" && (
          <div style={{ maxWidth: "700px" }}>
            <h1 className="display-5 mb-4">Book Request Form (Controlled)</h1>
            <form onSubmit={handleBookSubmit} className="shadow-sm p-4 border rounded">
              <input className="form-control mb-3" placeholder="Student Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
              <input className="form-control mb-3" placeholder="Student ID" value={formData.id} onChange={(e) => setFormData({...formData, id: e.target.value})} required />
              <input className="form-control mb-3" placeholder="Book Title" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              <input className="form-control mb-3" placeholder="Author" value={formData.author} onChange={(e) => setFormData({...formData, author: e.target.value})} required />
              <textarea className="form-control mb-3" placeholder="Reason for Request" rows="3" value={formData.reason} onChange={(e) => setFormData({...formData, reason: e.target.value})} required />
              <button type="submit" className="btn btn-primary w-100">Submit Request</button>
            </form>
            <h3 className="mt-5">Submitted Requests:</h3>
            <hr />
            {submittedRequests.length === 0 ? <p className="text-muted">No requests yet.</p> : (
              submittedRequests.map((req, index) => (
                <div key={index} className="card mb-3 p-3 bg-light border-0 shadow-sm">
                  <h5 className="mb-1 text-primary">{req.title}</h5>
                  <p className="mb-0 text-dark">By: {req.author} | Requested by: {req.name} ({req.id})</p>
                  <small className="text-muted mt-2">Reason: {req.reason}</small>
                </div>
              ))
            )}
          </div>
        )}
        {currentPage === "feedback" && (
          <div style={{ maxWidth: "700px" }}>
            <h1 className="display-5 mb-1">Event Feedback Form (Uncontrolled)</h1>
            <p className="text-muted mb-4">Submit your feedback about university events.</p>
            <form onSubmit={handleFeedbackSubmit} className="p-4 border rounded shadow-sm">
              <input ref={nameRef} className="form-control mb-3" placeholder="Name" required />
              <input ref={emailRef} className="form-control mb-3" type="email" placeholder="Email" required />
              <textarea ref={feedbackRef} className="form-control mb-3" placeholder="Your Feedback" rows="3" required />
              <button type="submit" className="btn btn-success px-5">Submit Feedback</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
export default App;