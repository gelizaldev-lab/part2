import { useState, useEffect } from "react";
import { Note } from "./Note";
import noteService from "../../services/notes";
import { Notification } from "../messages/Notification";

const url_base = "http://localhost:3001";
interface Note {
  id: number;
  content: string;
  important: boolean;
}
const notesInitial: Note = [
  // {
  //     id: 1,
  //     content: 'HTML is easy',
  //     important: true
  // },
  // {
  //     id: 2,
  //     content: 'Browser can execute only JavaScript',
  //     important: false
  // },
  // {
  //     id: 3,
  //     content: 'GET and POST are the most important methods of HTTP protocol',
  //     important: true
  // }
];

export const Notes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState("New note...");
  const [showAll, setShowAll] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    // console.log('useEffect');
    noteService.getAll().then((response) => {
      setNotes(response);
    });
  }, []);

  const notesToShow = showAll ? notes : notes.filter((note) => note.important); // notes.filter(note => note.important === true);

  const onSubmit = (event) => {
    event.preventDefault();
    // console.log(event.target);
    const objectNote = {
      id: notes.length + 1,
      content: newNote,
      important: Math.random() > 0.5,
    };
    // save note in server
    noteService.create(objectNote).then((response) => {
      setNotes(notes.concat(response));
      setNewNote("");
    });
  };

  const handleNoteChange = (event) => {
    // console.log(event.target);
    setNewNote(event.target.value);
  };

  const toggleImportance = (id: number) => {
    const note = notes.find((note) => note.id === id);
    // console.log({note});
    const changedNote = { ...note, important: !note.important };
    noteService
      .update(id, changedNote)
      .then((response) => {
        setNotes(notes.map((note) => (note.id === id ? response : note)));
      })
      .catch((error) => {
        setErrorMessage(
          `Note '${note.content}' was already removed from server`
        );
        setTimeout(() => {
          setErrorMessage(null);
        }, 5000);
        setNotes(notes.filter((n) => n.id !== id));
      });
  };

  return (
    <div>
      <h2>Notes</h2>
      <Notification message={errorMessage} style={"error"} />
      <ul>
        {notesToShow.map((note) => (
          <Note key={note.id} note={note} toggleImportance={toggleImportance} />
        ))}
      </ul>
      <button onClick={() => setShowAll(!showAll)}>
        Show {showAll ? "Important" : "All"}
      </button>
      <form onSubmit={onSubmit}>
        <input type="text" onChange={handleNoteChange} value={newNote} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
};
