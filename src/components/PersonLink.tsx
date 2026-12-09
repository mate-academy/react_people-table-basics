import { Link } from 'react-router-dom';
import { Person } from '../types/Person';

type Props = {
  person?: Person;
  name: string | null;
};

export const PersonLink = ({ person, name }: Props) => {
  if (!name) {
    return <>-</>;
  }

  if (!person) {
    return <>{name}</>;
  }

  return (
    <Link
      to={`/people/${person.slug}`}
      className={person.sex === 'f' ? 'has-text-danger' : ''}
    >
      {person.name}
    </Link>
  );
};
