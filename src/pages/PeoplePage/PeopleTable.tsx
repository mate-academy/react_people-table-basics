import { Person } from '../../types';
import { PeopleRow } from './PeopleRow';

type Props = {
  people: Person[];
};

export function PeopleTable({ people }: Props) {
  const peopleWithParents = people.map(person => ({
    ...person,
    mother: people.find(el => el.name === person.motherName),
    father: people.find(el => el.name === person.fatherName),
  }));

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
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

      <tbody>
        {peopleWithParents.map(person => (
          <PeopleRow person={person} key={person.slug} />
        ))}
      </tbody>
    </table>
  );
}
