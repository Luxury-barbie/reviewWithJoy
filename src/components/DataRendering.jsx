

const DataRendering = () => {
  
    const fruits = ['🍎 Apple', '🍌 Banana', '🍇 Grape'];
    const users = [
            { id: 1, name: 'Ada Lovelace' },
            { id: 2, name: 'Alan Turing' },
            { id: 3, name: 'Grace Hopper' }
         ];


  return (
    <div>
      <ul>
        {fruits.map((e,index)=>(
            <li key={index}>{e}</li>
        ))}
      </ul>
      <div>
        {users.map((e)=>(
          e.name.startsWith('A') ? <h3 key={e.id}>{e.name}</h3> : null
        ))}
      </div>
    </div>
  )
}

export default DataRendering
