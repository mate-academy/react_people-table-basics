import { Person } from '../../types';
import React from 'react';
import { PersonLink } from './PersonLink';

type Props = {
  people: Person[];
  isLoading: true | false;
};

export const PeopleTable: React.FC<Props> = ({ people, isLoading }) => {
  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      {!isLoading && (
        <thead>
          <tr>
            <th>Name</th>
            <th>Sex</th>
            <th>Born</th>
            <th>Died</th>
            <th>Mother</th>
            <th>Father</th>
          </tr>
        </thead>
      )}

      <tbody>
        {people.map((person, index) => {
          return <PersonLink key={index} people={people} person={person} />;
        })}
      </tbody>
    </table>
  );
};
