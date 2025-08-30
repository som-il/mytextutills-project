import React from 'react'
import { useState } from 'react'


export default function About(props) {


const [btnstyle, setbtnstyle] = useState('Enable Dark Mode')

const [mystyle,setstyle]= useState(
  {
    color:'black',
    backgroundColor:'white'
  }
)

function changestyle(){
  if(mystyle.color==='white'){
    setstyle({color:'black',backgroundColor:'white'})

    props.showAlert('Light mode has been enabled','success')

    setbtnstyle('Enable Light Mode')
  }
  
  else{
    setstyle({color:'white',backgroundColor:'black'}) 
    props.showAlert('Dark mode has been enabled','success')
  }
}



  return (


    <div className='container my-4' style={mystyle}>
<div classname="accordion accordion-flush" id="accordionFlushExample">
  <div classname="accordion-item">
    <h2 classname="accordion-header">
      <button classname="accordion-button collapsed" style={mystyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
        Accordion Item #1
      </button>
    </h2>
    <div id="flush-collapseOne" classname="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div classname="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the first items accordion body.</div>
    </div>
  </div>
  <div classname="accordion-item">
    <h2 classname="accordion-header">
      <button classname="accordion-button collapsed" style={mystyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        Accordion Item #2
      </button>
    </h2>
    <div id="flush-collapseTwo" classname="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div classname="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the second items accordion body. Lets imagine this being filled with some actual content.</div>
    </div>
  </div>
  <div classname="accordion-item">
    <h2 classname="accordion-header">
      <button classname="accordion-button collapsed" style={mystyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
        Accordion Item #3
      </button>
    </h2>
    <div id="flush-collapseThree" classname="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div classname="accordion-body">Placeholder content for this accordion, which is intended to demonstrate the <code>.accordion-flush</code> class. This is the third items accordion body. Nothing more exciting happening here in terms of content, but just filling up the space to make it look, at least at first glance, a bit more representative of how this would look in a real-world application.</div>
    </div>
  </div>
</div>

<button className='btn btn-primary my-4' onClick={changestyle}>{btnstyle}</button>
  </div>

  )

}
