import React from 'react'
import { useState } from 'react'


export default function Textform(props) {

  function handleClick(){
    setText(text.toUpperCase())
    props.showAlert('Your word has been capitalized','success')
  }

  function change(event){
    console.log('change')
    setText(event.target.value)
  }

  const [text, setText] = useState('enter the text')
  let New = text.split(' ').filter(function myfunction(val){
    return val.trim()!==""
  })

  
  return (
    
    <>
    <div className='contianer' style={{color:props.mode==='dark'?'white':'black'}}>
    <h1>{props.heading}</h1>
    <div className="form-group">
    <textarea className="form-control" id="exampleFormControlTextarea1"  style={{backgroundColor:props.mode==='dark'?'grey':'white',color:props.mode==='dark'?'white':'black'}} rows="8" value={text} onChange={change}></textarea>

    <button className='btn btn-primary my-4' onClick={handleClick}>Convert to Uppercase</button>
  </div>

  </div>

  <div className='container my-2' style={{color:props.mode==='dark'?'white':'black'}}>
    <h1>Your Text Summary </h1>
    <p>{New.length} words and {text.length} characters</p>
    <p> {0.008*text.split(' ').length} Minutes Read</p>

    <h2>Preview</h2>
    <p>{text}</p>
  </div>
    </>
  )
}
