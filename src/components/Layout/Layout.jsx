import { Link, Outlet } from 'react-router-dom';
import s from './Layouy.module.css';

const Layout = () => {
  return (
    <div className="app-container">
      <header className={s.header}>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/">Главная</Link>
          <Link to="/users">Пользователи</Link>
          <Link to="/groups">Группы</Link>
        </nav>
      </header>

      <main style={{ padding: '20px' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;