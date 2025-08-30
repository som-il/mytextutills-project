import React from 'react'


export default function Alert(props) {
if(props.alert!==null){

  return(
    <div class={`alert alert-${props.alert.typ} alert-dismissible fade show`} role="alert">
  <strong>{props.alert.typ}</strong>:{props.alert.msg}
</div>
  )
}

  
}


