import './App.scss';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PeoplePage } from './pages/PeoplePage/PeoplePage';
import { HomePage } from './pages/HomePage/HomePage';

export const App = () => {
  const { pathname } = useLocation();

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
              className={`navbar-item ${pathname === '/' ? ' has-background-grey-lighter' : ''}`}
              to={'/'}
            >
              Home
            </Link>

            <Link
              className={`navbar-item ${pathname.startsWith('/people') ? ' has-background-grey-lighter' : ''}`}
              to={'/people'}
            >
              People
            </Link>
          </div>
        </div>
      </nav>
      <div className="content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />

          <Route path="/people">
            <Route index element={<PeoplePage />} />
            <Route path=":id" element={<PeoplePage />} />
          </Route>

          <Route
            path="*"
            element={
              <>
                <div className="section">
                  <div className="container">
                    <h1 className="title">Page not found</h1>
                  </div>
                </div>
              </>
            }
          />
        </Routes>
      </div>
    </div>
  );
};
