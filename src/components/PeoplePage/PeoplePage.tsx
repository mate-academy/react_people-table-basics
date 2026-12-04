import React, { useEffect, useState } from 'react';
import { Person } from '../../types/Person';
import { Loader } from '../Loader';
import { useParams } from 'react-router-dom';
import { getPeople } from '../../api';
import { PeopleObj } from '../PeopleObj/PeopleObj';

export const PeoplePage: React.FC = () => {
  const [peoples, setPeoples] = useState<Person[]>([]);
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const { slug } = useParams();
  const findParent = (parentName: string): Person | undefined => {
    return peoples.find(person => person.name === parentName);
  };

  const loadPeoples = () => {
    setLoading(true);
    getPeople()
      .then(setPeoples)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const classChecker = (peopleSlug: string) => {
    if (peopleSlug === slug) {
      return 'has-background-warning';
    } else {
      return '';
    }
  };

  useEffect(() => {
    loadPeoples();
  }, []);

  return (
    <>
      <h1 className="title">People Page</h1>
      <div className="block">
        <div className="box table-container">
          {loading ? (
            <Loader />
          ) : error ? (
            <p data-cy="peopleLoadingError" className="has-text-danger">
              Something went wrong
            </p>
          ) : peoples.length > 0 ? (
            <table
              data-cy="peopleTable"
              className="table is-striped is-hoverable is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Sex</th>
                  <th>Born</th>
                  <th>Died</th>
                  <th>Mother</th>
                  <th>Father</th>
                </tr>
              </thead>

              <tbody>
                {peoples.map(people => (
                  <PeopleObj
                    key={peoples.indexOf(people)}
                    people={people}
                    classChecker={classChecker}
                    findParent={findParent}
                  />
                ))}
              </tbody>
            </table>
          ) : (
            <p data-cy="noPeopleMessage">There are no people on the server</p>
          )}
        </div>
      </div>
    </>
  );
};
