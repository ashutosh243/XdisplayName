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
    <div>Full Name Display</div>
    <div onSubmit={handleSubmit}>
      <form action="">
        FirstName:<input type="text" name='firstname' value={formData.firstname} onChange={changeHandler} />
        LastName:<input type="text" name='lastname' value={formData.lastname} onChange={changeHandler} />
        <button type='submit'>submit</button>
      </form>
      {(finalData.firstname!=''&&finalData.lastname!=='')&&<div className="container">
          {`Full Name: ${finalData.firstname} ${finalData.lastname}`  } 
      </div>}
    </div>
  </>);
}

export default App