export const Note = ({ note, toggleImportance }) => {
  const label = note.important ? "Make not important" : "make important";
  return (
    <li className="note">
      {note.content}
      <button onClick={() => toggleImportance(note.id)}>{label}</button>
    </li>
  );
};
