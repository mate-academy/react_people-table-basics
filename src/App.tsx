import { Link, Navigate, Routes, Route, useLocation } from 'react-router-dom';

import './App.scss';
import classNames from 'classnames';
import { PeoplePage } from './components/PeoplePage';

const HomePage = () => {
  return <h1 className="title">Home Page</h1>;
};

const NotFoundPage = () => {
  return <h1 className="title">Page not found</h1>;
};

export const App = () => {
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isPeoplePage =
    location.pathname.startsWith('/people/') || location.pathname === '/people';

  return (
    <div data-cy="app">
      <nav
        data-cy="nav"
        className="navbar is-fixed-top has-shadow"
        role="navigation"
        aria-label="main navigation"
      >
        <div className="container">
          <div className="navbar-brand">
            <Link
              className={classNames('navbar-item', {
                'has-background-grey-lighter': isHome,
              })}
              to="/"
            >
              Home
            </Link>

            <Link
              className={classNames('navbar-item', {
                'has-background-grey-lighter': isPeoplePage,
              })}
              to="/people"
            >
              People
            </Link>
          </div>
        </div>
      </nav>

      <main className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/people/:slug" element={<PeoplePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};
