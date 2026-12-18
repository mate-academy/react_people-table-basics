import { Person } from '../types';
import { Loader } from './Loader';
import PeopleTable from './PeopleTable';

type Props = {
  isLoading: boolean;
  hasError: boolean;
  people: Person[];
  slug: string | undefined;
};

export default function PeopleTableContent({
  isLoading,
  hasError,
  people,
  slug,
}: Props) {
  return (
    <div className="block">
      <div className="box table-container">
        {isLoading ? (
          <Loader />
        ) : hasError ? (
          <p data-cy="peopleLoadingError" className="has-text-danger">
            Something went wrong
          </p>
        ) : people.length === 0 ? (
          <p data-cy="noPeopleMessage">There are no people on the server</p>
        ) : (
          <PeopleTable people={people} slug={slug} />
        )}
      </div>
    </div>
  );
}
