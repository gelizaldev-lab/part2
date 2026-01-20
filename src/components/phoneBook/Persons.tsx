import { Person } from "./Person";

export const Persons = ({ persons, filter, handleDelete }) => {
  console.log({ persons });

  return (
    <>
      {persons
        ? persons
            .filter((p) => p.name.toLowerCase().includes(filter.toLowerCase()))
            .map((person) => (
              <Person
                key={person.id}
                person={person}
                handleDelete={handleDelete}
              />
            ))
        : ""}
    </>
  );
};
