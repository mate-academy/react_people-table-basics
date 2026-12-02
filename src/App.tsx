import { Nav } from './components/Loader/NavBar';
import { Container } from './components/Loader/Container';

// import { NavLink, Routes, Route } from 'react-router-dom';
// import { useState, useEffect, useMemo, useCallback } from 'react';
// import cn from 'classnames';
import './App.scss';

export const App = () => {
  return (
    <div data-cy="app">
      <Nav />

      <main className="section">
        <Container />
      </main>
    </div>
  );
};
