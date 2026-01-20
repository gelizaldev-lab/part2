import { useState, useEffect } from "react";
import { PersonForm } from "../phoneBook/PersonForm";
import { Persons } from "./Persons";
import { Filter } from "./Filter";
import phoneService from "../../services/phoneBook";
import { Notification } from "../messages/Notification";

export const PhoneBook = () => {
  // const [persons, setPersons] = useState([
  //     { name: 'Arto Hellas', number: '040-123456', id: 1 },
  //     { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
  //     { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
  //     { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  // ])
  const [persons, setPersons] = useState();
  const [newName, setNewName] = useState("");
  const [number, setNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState<string>(null);
  const [style, setStyle] = useState<string>("error");

  useEffect(() => {
    phoneService.getAll().then((response) => {
      console.log({ response });
      setPersons(response);
    });
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();

    const savedPerson = persons.find((per) => per.name === newName);
    console.log({ savedPerson });

    // if (exist) {
    // alert(`${newName} is already added in the phonebook`);
    // } else {
    if (savedPerson) {
      const isConfirmed = window.confirm(
        `${savedPerson.name} is already added to phonebook, replace the old number with a new one?`
      );
      if (!isConfirmed) return;

      const updateObject = { ...savedPerson, number: number };
      phoneService
        .update(savedPerson.id, updateObject)
        .then((response) => {
          setPersons(
            persons.map((person) =>
              person.id === response.id ? response : person
            )
          );
          setNewName("");
          setNumber("");
        })
        .catch((error) => {
          console.log({ error });
          setStyle("error");
          setMessage(
            `Information of ${savedPerson.name} has already removed from server`
          );
        });
    } else {
      const objectPerson = {
        number: number,
        name: newName,
      };

      phoneService.create(objectPerson).then((response) => {
        setPersons(persons.concat(response));
        // console.log({persons});
        setNewName("");
        setNumber("");
        setStyle("success");
        setMessage(`Added ${objectPerson.name}`);
        console.log({ style }, { message });
      });
    }
  };

  const handlerName = (event) => {
    // console.log(event.target.value)
    setNewName(event.target.value);
    // console.log({newName});
  };
  const handlerNumber = (event) => {
    setNumber(event.target.value);
  };

  const handlerFind = (event) => {
    // findings = persons.filter(per => per.name.includes(event.target.value));
    // console.log({findings});
    setFilter(event.target.value);
    // console.log({filter});
  };
  const handleDelete = (person) => {
    // console.log({id})
    const isConfirmed = window.confirm(`Delete ${person.name} ?`);
    if (!isConfirmed) return;
    phoneService
      .deleteNumber(person.id)
      .then((response) => {
        console.log({ response });
        setStyle("success");
        setMessage(`Deleted ${person.name}`);
      })
      .catch((error) => {
        console.log({ error });
        setStyle("error");
        setMessage(
          `Information of ${person.name} has already removed from server`
        );
      });
    setPersons(persons.filter((per) => per.id !== person.id));
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter handlerFind={handlerFind} />

      <PersonForm
        onSubmit={onSubmit}
        newName={newName}
        number={number}
        handlerName={handlerName}
        handlerNumber={handlerNumber}
      />

      <h2>Numbers</h2>
      <Notification message={message} style={style} />
      <Persons persons={persons} filter={filter} handleDelete={handleDelete} />
    </div>
  );
};
