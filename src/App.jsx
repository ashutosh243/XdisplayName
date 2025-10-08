import React from 'react'
import { useState } from 'react';

const App = () => {

  const [formData, setFormData] = useState({ firstname: "", lastname: "" });
  const changeHandler = (e) => {
    setFormData((prev) => { return { ...prev, [e.target.name]: e.target.value } });
  }
  const handleSubmit=()=>{

  }
  return (<>
    <div onSubmit={handleSubmit}>
      <form action="">
        <input type="text" name='firstname' value={formData.firstname} onChange={changeHandler} />
        <input type="text" name='lastname' value={formData.lastname} onChange={changeHandler} />
        <button type='submit'>submit</button>
      </form>
      <div className="container">
          Full Name: {formData.firstname} {formData.lastname} 
      </div>
    </div>
  </>);
}

export default App