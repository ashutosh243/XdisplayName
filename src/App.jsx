import React from 'react'
import { useState } from 'react';

const App = () => {

  const [formData, setFormData] = useState({ firstname: "", lastname: "" });
  const [finalData,setFinalData]=useState({firstname:'',lastname:''});
  const changeHandler = (e) => {
    setFormData((prev) => { return { ...prev, [e.target.name]: e.target.value } });
  }
  const handleSubmit=(e)=>{
       e.preventDefault();
       setFinalData(formData);

  }
  return (<>
    <div onSubmit={handleSubmit}>
      <form action="">
        <input type="text" name='firstname' value={formData.firstname} onChange={changeHandler} />
        <input type="text" name='lastname' value={formData.lastname} onChange={changeHandler} />
        <button type='submit'>submit</button>
      </form>
      <div className="container">
            {
            (finalData.firstname!=''&&finalData.lastname!=='')&&
            (`Full Name: ${finalData.firstname} ${finalData.lastname}`)
          }
      </div>
    </div>
  </>);
}

export default App