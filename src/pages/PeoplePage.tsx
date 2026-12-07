import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { getPeople } from '../api';
import { Loader } from '../components/Loader';
import { PeopleTable } from '../components/PeopleTable';
import { Person } from '../types';

type LoadState = 'loading' | 'loaded' | 'error';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loadState, setLoadState] = useState<LoadState>('loading');
  const { slug } = useParams();

  useEffect(() => {
    let isMounted = true;

    getPeople()
      .then(loadedPeople => {
        if (isMounted) {
          setPeople(loadedPeople);
          setLoadState('loaded');
        }
      })
      .catch(() => {
        if (isMounted) {
          setLoadState('error');
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="box table-container">
          {loadState === 'loading' && <Loader />}

          {loadState === 'error' && (
            <p data-cy="peopleLoadingError" className="has-text-danger">
              Something went wrong
            </p>
          )}

          {loadState === 'loaded' && people.length === 0 && (
            <p data-cy="noPeopleMessage">There are no people on the server</p>
          )}

          {loadState === 'loaded' && people.length > 0 && (
            <PeopleTable people={people} selectedSlug={slug} />
          )}
        </div>
      </div>
    </>
  );
};
