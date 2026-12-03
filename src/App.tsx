import React from 'react';
import { PeoplePage } from './components/PeoplePage/PeoplePage';

import './App.scss';
import { Navigate, NavLink, Route, Routes } from 'react-router-dom';

export const App = () => {
  const activeClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? 'navbar-item has-background-grey-lighter is-active'
      : 'navbar-item';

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
            <NavLink className={activeClass} to="/">
              Home
            </NavLink>

            <NavLink className={activeClass} to="/people">
              People
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<h1 className="title">Home Page</h1>} />
            <Route path="/home" element={<Navigate to="/" replace={true} />} />
            <Route path="/people/:slug?" element={<PeoplePage />} />
            <Route
              path="*"
              element={<h1 className="title">Page not found</h1>}
            />
          </Routes>
        </div>
      </main>
    </div>
  );
};
