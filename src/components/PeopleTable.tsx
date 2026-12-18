import { Person } from '../types';
import PersonLink from './PersonLink';

type Props = {
  people: Person[];
  slug?: string;
};

export default function PeopleTable({ people, slug }: Props) {
  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable
                  is-narrow is-fullwidth"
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
        {people.map(person => {
          const mother = people.find(name => person.motherName === name.name);
          const father = people.find(name => person.fatherName === name.name);

          return (
            <tr
              key={person.slug}
              className={slug === person.slug ? 'has-background-warning' : ''}
              data-cy="person"
            >
              <td>
                <PersonLink person={person} />
              </td>
              <td>{person.sex}</td>
              <td>{person.born}</td>
              <td>{person.died}</td>
              <td>
                {mother ? (
                  <PersonLink person={mother} />
                ) : person.motherName ? (
                  person.motherName
                ) : (
                  '-'
                )}
              </td>
              <td>
                {father ? (
                  <PersonLink person={father} />
                ) : person.fatherName ? (
                  person.fatherName
                ) : (
                  '-'
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
