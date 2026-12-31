import { Link } from 'react-router-dom';
import { Person } from '../../types';
import classNames from 'classnames';

interface Props {
  people: Person;
}

export const PeopleLink: React.FC<Props> = ({ people }) => {
  const { name, sex, slug } = people;

  return (
    <Link
      to={`/people/${slug}`}
      className={classNames({
        'has-text-danger': sex === 'f',
      })}
    >
      {name}
    </Link>
  );
};
