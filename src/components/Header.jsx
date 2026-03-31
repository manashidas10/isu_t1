function Header() {
  return (
    <nav className="header-nav">
      <ul>
        <li>
          <a href="/" className="nav-brand">
            <span>⚡ PracticeApp</span>
          </a>
        </li>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Header;
