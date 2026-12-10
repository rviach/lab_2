function Header({ name, role, theme, onToggleTheme }) {
  return (
    <header className="bg-teal-800 p-6 text-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{name}</h1>
          <p className="text-teal-200">{role}</p>
        </div>
        <button
          type="button"
          onClick={onToggleTheme}
          className="rounded-md border border-teal-300 px-3 py-1 text-sm hover:bg-teal-700"
        >
          {theme === 'dark' ? 'Денна тема' : 'Нічна тема'}
        </button>
      </div>
      <nav className="mt-3 flex gap-4 text-sm">
        <a href="#experience" className="text-teal-200 hover:text-white hover:underline">Досвід</a>
        <a href="#education" className="text-teal-200 hover:text-white hover:underline">Освіта</a>
        <a href="#reviews" className="text-teal-200 hover:text-white hover:underline">Відгуки</a>
        <a href="#contacts" className="text-teal-200 hover:text-white hover:underline">Контакти</a>
      </nav>
    </header>
  );
}

export default Header;
