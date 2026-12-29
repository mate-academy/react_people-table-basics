import { Person } from '../../types/Person';
import { PersonLink } from '../PersonLink/PersonLink';
import classNames from 'classnames';

type Props = {
  people: Person[];
  selectedSlug: string | undefined;
};

export const PeopleTable: React.FC<Props> = ({ people, selectedSlug }) => {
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
        {people.map(person => {
          const mother = people.find(p => p.name === person.motherName);
          const father = people.find(p => p.name === person.fatherName);

          return (
            <tr
              data-cy="person"
              key={person.slug}
              className={classNames({
                'has-background-warning': person.slug === selectedSlug,
              })}
            >
              <td>
                <PersonLink person={person} />
              </td>
              <td>{person.sex}</td>
              <td>{person.born}</td>
              <td>{person.died}</td>

              <td>
                {!person.motherName && '-'}
                {person.motherName && mother && <PersonLink person={mother} />}
                {person.motherName && !mother && person.motherName}
              </td>
              <td>
                {!person.fatherName && '-'}
                {person.fatherName && father && <PersonLink person={father} />}
                {person.fatherName && !father && person.fatherName}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
