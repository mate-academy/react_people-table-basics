import React from 'react';
import { Person } from '../../types';
import cn from 'classnames';
import { Link } from 'react-router-dom';

type Props = {
  person: Person;
};

export const PersonLink: React.FC<Props> = ({ person }) => {
  return (
    <Link
      className={cn({
        'has-text-danger':
          (!person.motherName && !person.fatherName) || person.sex === 'f',
      })}
      to={`./${person.slug}`}
    >
      {person.name}
    </Link>
  );
};
