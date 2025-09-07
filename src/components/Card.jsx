
//props = {users: [], color}

const Card = (props) => {
     
   

  return (
    <div style={{backgroundColor: `${props.color}`}}>
       {props.users.map((e, i)=>(
        <div key={i}>
           <p>{e.name}</p>
           <p>{e.age}</p>
        </div>
       ))}
    </div>
  )
}

export default Card
