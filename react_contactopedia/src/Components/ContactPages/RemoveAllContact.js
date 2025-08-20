import React from 'react'


function RemoveAllContact(props) {
  return (
    <div>
      <button className="btn btn-danger from-control" 
      onClick={()=>props.handleRemoveAllContact()}>Remove All Contact</button>
    </div>
  )
}

export default RemoveAllContact
