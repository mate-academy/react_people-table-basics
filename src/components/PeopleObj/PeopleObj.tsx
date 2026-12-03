import React from 'react';
import { Person } from '../../types';

interface Props {
  people: Person;
  classChecker: (slug: string) => string;
  findParent: (parentName: string) => Person | undefined;
}

export const PeopleObj: React.FC<Props> = ({
  people,
  classChecker,
  findParent,
}) => (
  <tr data-cy="person" className={classChecker(people.slug)}>
    <td>
      <a
        href={`#/people/${people.slug}`}
        className={people.sex === 'f' ? 'has-text-danger' : ''}
      >
        {people.name}
      </a>
    </td>

    <td>{people.sex}</td>
    <td>{people.born}</td>
    <td>{people.died}</td>
    <td>
      {people.motherName ? (
        findParent(people.motherName) ? (
          <a
            className="has-text-danger"
            href={`#/people/${findParent(people.motherName)?.slug}`}
          >
            {people.motherName}
          </a>
        ) : (
          people.motherName
        )
      ) : (
        '-'
      )}
    </td>
    <td>
      {people.fatherName ? (
        findParent(people.fatherName) ? (
          <a href={`#/people/${findParent(people.fatherName)?.slug}`}>
            {people.fatherName}
          </a>
        ) : (
          people.fatherName
        )
      ) : (
        '-'
      )}
    </td>
  </tr>
);
