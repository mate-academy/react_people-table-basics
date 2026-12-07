import classNames from 'classnames';
import { Link } from 'react-router-dom';
import { Person } from '../types';

type Props = {
  person: Person;
  allPeople: Person[];
};

export const PersonLink: React.FC<Props> = ({ person, allPeople }) => {
  const isPersonInList = allPeople.some(p => p.slug === person.slug);
  const className = classNames({ 'has-text-danger': person.sex === 'f' });

  return isPersonInList ? (
    <Link
      to={`/people/${person.slug}`}
      className={className}
      data-cy="personLink"
    >
      {person.name}
    </Link>
  ) : (
    <span className={className}>{person.name}</span>
  );
};
