import { useEffect, useState } from 'react';
import { Loader } from '../../components/Loader';
import { Person } from '../../types';
import { PeopleTable } from './PeopleTable';
import { getPeople } from '../../api';

export function PeoplePage() {
  const [peoples, setPeoples] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingError, setLoadingError] = useState(false);

  useEffect(() => {
    getPeople()
      .then(res => setPeoples(res))
      .catch(() => setLoadingError(true))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="section">
      <div className="container">
        <div className="block">
          <h1 className="title">People Page</h1>
          <div className="box table-container">
            {loadingError && (
              <p data-cy="peopleLoadingError" className="has-text-danger">
                Something went wrong
              </p>
            )}

            {!loading && !loadingError && peoples.length === 0 && (
              <p data-cy="noPeopleMessage">There are no people on the server</p>
            )}

            {loading && <Loader />}

            {peoples.length > 0 && <PeopleTable people={peoples} />}
          </div>
        </div>
      </div>
    </main>
  );
}
