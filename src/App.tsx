import './App.scss';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PeoplePage } from './components/PeoplePage';
import { PageNotFound } from './components/PageNotFound';
import { usePeople } from './hooks/usePeople';

export const App = () => {
  const { people, loading, errorMessage } = usePeople();

  return (
    <div data-cy="app">
      <Navbar />

      <main className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route
              path="people"
              element={
                <PeoplePage
                  people={people}
                  loading={loading}
                  errorMessage={errorMessage}
                />
              }
            >
              <Route
                path=":slug"
                element={
                  <PeoplePage
                    people={people}
                    loading={loading}
                    errorMessage={errorMessage}
                  />
                }
              />
            </Route>

            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};
