import React from 'react';
import { Loader } from './Loader';
import { ErrorMessage } from '../types/ErrorMessage';
import { PeopleTable } from './PeopleTable';
import { usePeople } from '../hooks/usePeople';

export const PeoplePage: React.FC = () => {
  const { people, loading, errorMessage } = usePeople();

  return (
    <div data-cy="peoplePage">
      <h1 className="title">People Page</h1>
      <div className="block">
        <div className="box table-container">
          {loading && <Loader />}

          {errorMessage && !loading && (
            <p data-cy="peopleLoadingError" className="has-text-danger">
              {errorMessage}
            </p>
          )}

          {people.length === 0 ? (
            !loading && (
              <p data-cy="noPeopleMessage">
                {ErrorMessage.NO_PEOPLE_ON_SERVER}
              </p>
            )
          ) : (
            <PeopleTable people={people} />
          )}
        </div>
      </div>
    </div>
  );
};
