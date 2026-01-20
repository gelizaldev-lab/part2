export const Filter = ({handlerFind}) => {
    return (
        <div>
        Filter shown with 
        <input 
            type="text"
            onChange={handlerFind}
                              />
      </div>
    )
}