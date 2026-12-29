import { Loader } from '../Loader';
import { PeopleTable } from '../PeopleTable/PeopleTable';
import { useParams } from 'react-router-dom';
import { usePeople } from '../../hooks/usePeople';

export const PeoplePage = () => {
  const { slug } = useParams();
  const { people, isLoading, hasError } = usePeople();

  return (
    <>
      <h1 className="title">People Page</h1>

      {isLoading && <Loader />}

      {hasError && (
        <p data-cy="peopleLoadingError" className="has-text-danger">
          Something went wrong
        </p>
      )}

      {!isLoading && !hasError && people.length === 0 && (
        <p data-cy="noPeopleMessage">There are no people on the server</p>
      )}

      {!isLoading && !hasError && people.length > 0 && (
        <PeopleTable people={people} selectedSlug={slug} />
      )}
    </>
  );
};
