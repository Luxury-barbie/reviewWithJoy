import React from 'react'

const CardList = (props) => {
  return (
    <div>
      {props.users.map((data)=>(
        <p key={data.id}>{data.name}</p>
      ))}
    </div>
  )
}

export default CardList
