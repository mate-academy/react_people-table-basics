import React from 'react';
import { Person } from '../../types';

interface Props {
  people: Person;
}

export const PersonLink: React.FC<Props> = ({ people }) => (
  <a
    className={people.sex === 'f' ? 'has-text-danger' : ''}
    href={`#/people/${people.slug}`}
  >
    {people.name}
  </a>
);
