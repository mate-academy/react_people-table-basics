import React from 'react';
import { Person } from '../../types';

interface Props {
  person: Person;
}

export const PersonLink: React.FC<Props> = ({ person }) => (
  <a
    className={person.sex === 'f' ? 'has-text-danger' : ''}
    href={`#/people/${person.slug}`}
  >
    {person.name}
  </a>
);
