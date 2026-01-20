export const Person = ({person, handleDelete}) => {
  return (
    <p>{person.name} {person.number} <button onClick = {() => handleDelete(person)}>delete</button></p>
  )
}
