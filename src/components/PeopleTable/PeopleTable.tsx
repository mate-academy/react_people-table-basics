import React from 'react';
import { Loader } from '../Loader';
import { PeopleObj } from '../PeopleObj/PeopleObj';
import { useParams } from 'react-router-dom';
import { Person } from '../../types';

interface Props {
  peoples: Person[];
  loading: boolean;
  error: boolean;
}

export const PeopleTable: React.FC<Props> = ({ peoples, loading, error }) => {
  const { slug } = useParams();

  const findParent = (parentName: string): Person | undefined => {
    return peoples.find(person => person.name === parentName);
  };

  const classChecker = (peopleSlug: string) => {
    if (peopleSlug === slug) {
      return 'has-background-warning';
    } else {
      return '';
    }
  };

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
