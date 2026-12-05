import React from 'react';
import { Person } from '../../types';
import { PersonLink } from '../PersonLink/PersonLink';

interface Props {
  people: Person;
  classChecker: (slug: string) => string;
  findParent: (parentName: string) => Person | undefined;
}

export const PeopleObj: React.FC<Props> = ({
  people,
  classChecker,
  findParent,
}) => {
  const mother = people.motherName ? findParent(people.motherName) : undefined;
  const father = people.fatherName ? findParent(people.fatherName) : undefined;

  return (
    <tr data-cy="person" className={classChecker(people.slug)}>
      <td>
        <PersonLink person={people} />
      </td>

      <td>{people.sex}</td>
      <td>{people.born}</td>
      <td>{people.died}</td>
      <td>
        {mother ? <PersonLink person={mother} /> : people.motherName || '-'}
      </td>
      <td>
        {father ? <PersonLink person={father} /> : people.fatherName || '-'}
      </td>
    </tr>
  );
};
