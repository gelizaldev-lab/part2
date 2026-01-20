import { Part } from "./Part";

export const Content = ({parts}) => {
    // console.log({parts});
    // let total = 0;
  return (
    <>
    {
        parts.map((part) => (
            <Part key={part.id} name={part.name} exercises={part.exercises} />
        ))
    }
    </>
  )
}
