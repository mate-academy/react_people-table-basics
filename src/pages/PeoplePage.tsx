import { useEffect, useState } from 'react';

import { getPeople } from '../api';
import { Loader } from '../components/Loader';
import { PeopleTable } from '../components/PeopleTable';
import { Person } from '../types';

const addParents = (people: Person[]) =>
  people.map(person => ({
    ...person,
    mother: people.find(({ name }) => name === person.motherName),
    father: people.find(({ name }) => name === person.fatherName),
  }));

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    getPeople()
      .then(data => setPeople(addParents(data)))
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);

  const isLoaded = !isLoading && !hasError;

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="box table-container">
          {isLoading && <Loader />}

          {hasError && (
            <p data-cy="peopleLoadingError" className="has-text-danger">
              Something went wrong
            </p>
          )}

          {isLoaded && !people.length && (
            <p data-cy="noPeopleMessage">There are no people on the server</p>
          )}

          {isLoaded && people.length > 0 && <PeopleTable people={people} />}
        </div>
      </div>
    </>
  );
};
