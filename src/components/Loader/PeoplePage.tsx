import { useEffect, useState } from 'react';
import { getPeople } from '../../api';

import type { Person } from '../../types';
import { PeopleTable } from './PeopleTable';
import { Loader } from './Loader';

export function PeoplePage() {
  const [people, setPeople] = useState<Person[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    setError(false);
    setIsLoading(true);

    getPeople()
      .then(response => {
        setPeople(response);
      })
      .catch(() => setError(true))
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    // console.log(people);
  }, [people]);

  return (
    <>
      <h1 className="title">People Page</h1>

      {isLoading && <Loader />}

      {error && (
        <p data-cy="peopleLoadingError" className="has-text-danger">
          Something went wrong
        </p>
      )}

      {people && people.length === 0 && (
        <p data-cy="noPeopleMessage">There are no people on the server</p>
      )}

      {people && people.length > 0 && <PeopleTable people={people} />}
    </>
  );
}
