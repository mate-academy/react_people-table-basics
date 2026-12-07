import React from 'react';
import { Loader } from './Loader';
import { Person } from '../types';
import { ErrorMessage } from '../types/ErrorMessage';
import { PersonLink } from './PersonLink';
import { useParams } from 'react-router-dom';
import classNames from 'classnames';

type Props = {
  people: Person[];
  loading: boolean;
  errorMessage: string;
};

export const PeoplePage: React.FC<Props> = ({
  people,
  loading,
  errorMessage,
}) => {
  const { slug } = useParams<{ slug: string }>();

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
                {people.map(person => {
                  const mother = people.find(p => p.name === person.motherName);
                  const father = people.find(p => p.name === person.fatherName);

                  return (
                    <tr
                      key={person.slug}
                      data-cy="person"
                      className={classNames({
                        'has-background-warning': person.slug === slug,
                      })}
                    >
                      <td>
                        <PersonLink person={person} allPeople={people} />
                      </td>

                      <td>{person.sex}</td>
                      <td>{person.born}</td>
                      <td>{person.died}</td>

                      <td>
                        {person.motherName ? (
                          mother ? (
                            <PersonLink person={mother} allPeople={people} />
                          ) : (
                            person.motherName
                          )
                        ) : (
                          '-'
                        )}
                      </td>

                      <td>
                        {person.fatherName ? (
                          father ? (
                            <PersonLink person={father} allPeople={people} />
                          ) : (
                            person.fatherName
                          )
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
