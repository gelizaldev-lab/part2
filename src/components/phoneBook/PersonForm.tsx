export const PersonForm = ({onSubmit,newName,number, handlerName, handlerNumber}) => {
  return (
    <form onSubmit={onSubmit}>
        <div>
          name: <input 
                    type='text'
                    value={newName}
                    onChange={handlerName} />
        </div>
        <div>
            number: <input 
                    type='text'
                    value={number}
                    onChange={handlerNumber} />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
  )
}
