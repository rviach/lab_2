function Header({ name, role }) {
  return (
    <header>
      <h1>{name}</h1>
      <p>{role}</p>
      <nav>
        <a href="#experience">Досвід</a> | <a href="#education">Освіта</a> | <a href="#contacts">Контакти</a>
      </nav>
    </header>
  );
}

export default Header;
