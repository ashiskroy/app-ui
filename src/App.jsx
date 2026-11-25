import { useState } from 'react';
import './App.css';
import NavBar from './components/NavBar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import AlarmsCount from './pages/AlarmsCount.jsx';
import AiInsights from './pages/AiInsights.jsx';
import CustomAiInsights from './pages/CustomAiInsights.jsx';

function renderPage(activeMenu) {
  switch (activeMenu) {
    case 'Alarms Count':
      return <AlarmsCount />;
    case 'AI Insights':
      return <AiInsights />;
    case 'Custom AI Insights':
      return <CustomAiInsights />;
    default:
      return <Home />;
  }
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <div className="app-shell">
      <NavBar
        activeMenu={activeMenu}
        onSelect={setActiveMenu}
        onHome={() => setActiveMenu(null)}
      />
      <main className="app-content">{renderPage(activeMenu)}</main>
      <Footer />
    </div>
  );
}
