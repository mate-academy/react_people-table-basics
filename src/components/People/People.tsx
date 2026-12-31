import { useEffect, useState } from 'react';
import { getPeople } from '../../api';
import { Loader } from '../Loader';
import { Person } from '../../types';
import { PeopleLink } from '../PeopleLink';
import { useParams } from 'react-router-dom';
import classNames from 'classnames';

export const People = () => {
  const [peoples, setPeoples] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState('');
  const { slug: slugFromLink } = useParams();

  useEffect(() => {
    setIsLoading(true);

    getPeople()
      .then(data => setPeoples(data))
      .catch(() => setHasError('Something went wrong'))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <>
      <div className="block">
        <div className="box table-container">
          <h1 className="title">People Page</h1>
          {isLoading && <Loader />}

          {hasError && (
            <p data-cy="peopleLoadingError" className="has-text-danger">
              Something went wrong
            </p>
          )}

          {!peoples.length && !hasError && !isLoading && (
            <p data-cy="noPeopleMessage">There are no people on the server</p>
          )}

          {!isLoading && !hasError && peoples.length > 0 && (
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
                {peoples.map(people => {
                  const { sex, born, died, fatherName, motherName, slug } =
                    people;

                  const mother = peoples.find(p => p.name === motherName);
                  const father = peoples.find(p => p.name === fatherName);

                  return (
                    <tr
                      data-cy="person"
                      key={slug}
                      className={classNames({
                        'has-background-warning': slugFromLink === slug,
                      })}
                    >
                      <td>
                        <PeopleLink people={people} />
                      </td>

                      <td>{sex}</td>
                      <td>{born}</td>
                      <td>{died}</td>
                      <td>
                        {mother ? (
                          <PeopleLink people={mother} />
                        ) : (
                          motherName || '-'
                        )}
                      </td>
                      <td>
                        {father ? (
                          <PeopleLink people={father} />
                        ) : (
                          fatherName || '-'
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
    </>
  );
};
