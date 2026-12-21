import cn from 'classnames';
import React from 'react';
import { Person } from '../../types';
import { Link, useParams } from 'react-router-dom';

type Props = {
  people: Person[];
  person: Person;
};

export const PersonLink: React.FC<Props> = ({ people, person }) => {
  const personMother = people.find(
    personFind => personFind.name === person.motherName,
  );

  const personFather = people.find(
    personFind => personFind.name === person.fatherName,
  );

  const { slug } = useParams();

  return (
    <tr
      data-cy="person"
      className={cn({
        'has-background-warning': slug === person.slug,
      })}
    >
      <td>
        <Link
          className={cn({
            'has-text-danger':
              (!person.motherName && !person.fatherName) || person.sex === 'f',
          })}
          to={`./${person.slug}`}
        >
          {person.name}
        </Link>
      </td>

      <td>{person.sex}</td>
      <td>{person.born}</td>
      <td>{person.died}</td>
      <td>
        {personMother ? (
          <Link className="has-text-danger" to={`./${personMother.slug}`}>
            {personMother.name}
          </Link>
        ) : person.motherName ? (
          person.motherName
        ) : (
          '-'
        )}
      </td>
      <td>
        {personFather ? (
          <Link to={`./${personFather.slug}`}>{personFather.name}</Link>
        ) : person.fatherName ? (
          person.fatherName
        ) : (
          '-'
        )}
      </td>
    </tr>
  );
};
