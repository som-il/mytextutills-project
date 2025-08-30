
import './App.css';
/*import About from './Components/About';*/
/*import About from './Components/About';*/
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';
/*import Textform from './Components/Textform';*/

import React from 'react';
/*import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";*/

import Alert from './Components/Alert';

import { useState } from 'react';


function App() {

  const [mode,setmode] = useState('light')

  function toggleMode(){
    if(mode==='light'){
      setmode('dark')
      document.title='Textutils-DarkMode'

      showAlert('Dark mode has been enabled','success')

      changetextcolor('light')
      document.body.style.backgroundColor='grey'
    }
    else{
      setmode('light')
      document.title='Textutils-LightMode'

      showAlert('Light mode has been enabled','success')
      changetextcolor('dark')
        document.body.style.backgroundColor='white'
    }
  }


  const [textcolor,changetextcolor] = useState('dark')


const [alert,setAlert] = useState(null);

function showAlert(message,type){
  setAlert({
    msg:message,
    typ:type
  })
  setTimeout(() => {
    setAlert(null)
    
  }, 4000);

}






  return (
  <>
  {/*<Router></Router>*/}

<Navbar Name='somil' mode={mode} togglemode={toggleMode}  changecolor={textcolor} ></Navbar>

<Alert alert={alert}></Alert>




<div className='container my-3'>

 <Textform heading='Enter your text to anaylyze' mode={mode}  showAlert={showAlert} ></Textform>
    { /*<Routes>
          <Route exact path="/about" element={<About showAlert={showAlert}></About>}>
           
          </Route>
          <Route exact path="/" element={ <Textform heading='Enter your text to anaylyze' mode={mode}  showAlert={showAlert} ></Textform>}>
        

          </Route>
        </Routes>*/}

  {/*<About></About>*/}
</div>





 


  </>
  );
}

export default App;
