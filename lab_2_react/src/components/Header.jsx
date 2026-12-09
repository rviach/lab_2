function Header({ name, role }) {
  return (
    <header className="bg-blue-900 text-white p-6">
      <h1 className="text-3xl font-bold">{name}</h1>
      <p className="text-blue-200">{role}</p>
      <nav className="mt-3 flex gap-4 text-sm">
        <a href="#experience" className="text-blue-200 hover:text-white hover:underline">Досвід</a>
        <a href="#education" className="text-blue-200 hover:text-white hover:underline">Освіта</a>
        <a href="#contacts" className="text-blue-200 hover:text-white hover:underline">Контакти</a>
      </nav>
    </header>
  );
}

export default Header;
