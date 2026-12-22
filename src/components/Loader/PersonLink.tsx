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
        'has-text-danger': person.sex === 'f',
      })}
      to={`/people/${person.slug}`}
      relative="path"
    >
      {person.name}
    </Link>
  );
};
