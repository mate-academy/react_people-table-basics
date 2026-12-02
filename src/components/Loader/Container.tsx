import { Loader } from "./Loader"
import { NavLink, Routes, Route } from 'react-router-dom';

import { Table } from "./Table";

export function Container() {
  
  return (
    
    <div className="container">
      <Routes>
      <Route
        path="/"
        element={<h1>Home Page</h1>}
      />

      <Route
        path="/people"
        element={<Table />}
        />

      <Route
        path="*"
        element={<h1>Page not found</h1>}
        />
      </Routes>
      </div>
  )
}