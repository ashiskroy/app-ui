const MENU_ITEMS = ['Alarms Count', 'AI Insights', 'Custom AI Insights'];

export default function NavBar({ activeMenu, onSelect, onHome }) {
  return (
    <header className="nav-bar">
      <div className="nav-bar-inner">
        <button className="nav-brand" onClick={onHome}>
          <span className="nav-brand-mark">ABC</span>
          <span className="nav-brand-text">Monitoring</span>
        </button>
        <nav className="nav-menu">
          {MENU_ITEMS.map((item) => (
            <button
              key={item}
              className={`nav-menu-item ${activeMenu === item ? 'nav-menu-item-active' : ''}`}
              onClick={() => onSelect(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
