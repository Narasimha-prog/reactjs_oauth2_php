import React, { useEffect, useContext, useState } from 'react'
import { AppContext } from '../components/CustomProvider.jsx'
import { useDebounce } from '../hooks/useDebounce.js';

const FormPage = () => {

         const {  setObj } = useContext(AppContext);
         const [formData, setFormData] = useState({ name: '', email: '' });
 const debouncedFormData = useDebounce(formData, 500);
  // 🔥 Debounced side-effect
  useEffect(() => {
    console.log('Debounced change:', debouncedFormData);
    // API call / validation / expensive logic here
  }, [debouncedFormData]);


   

    console.log('FormPage rendered');
    console.log('Debounced form data:', debouncedFormData);


         const handleChange =(e)=>{
            const { name, value } = e.target;
            setFormData(prevState => ({
                ...prevState,
                [name]: value
            }));
         }

         const handleSubmit =(e)=>{
            e.preventDefault();
            setObj(()=>(debouncedFormData));
            console.log('Form submitted:', formData);
         }
  return (
    <div>FormPage

        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter your name"    name="name" value={formData.name} onChange={handleChange} />
            <input type="email" placeholder="Enter your email" name="email" value={formData.email} onChange={handleChange} />
            <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default FormPage