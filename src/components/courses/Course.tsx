import { Content } from "./Content";
import { Header } from "./Header";
import { Total } from "./Total";

export const Course = ({course:{ name, parts}}) => {
    // console.log({course});
    // const {id, name, parts} = course;
    // console.log({id});
    
    return (
        <>
            <Header name = {name}/>
            <Content parts={parts} />
            <Total parts={parts}/>
      </>
    )
}