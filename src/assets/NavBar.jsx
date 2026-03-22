const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <a className="navbar-brand fw-bold" href="#">Student Portal</a>
        
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-secondary" href="#">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-secondary" href="#">Services</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-secondary" href="#">Contact</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-secondary" href="#">Book Request</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-secondary" href="#">Event Feedback</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;