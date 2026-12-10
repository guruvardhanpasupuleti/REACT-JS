import React from 'react'
import Student from "./components/Student.jsx";
const App = () => {
  return (
    <div className='cards-wrapper'>
      <Student name={"Guru"} age={19} edu={"BTECH"} mobileno={9876543210}/>
      <Student name={"Rahul"} age={20} edu={"BTECH"} mobileno={9876543211}/>
      <Student name={"Kiran"} age={21} edu={"MTECH"} mobileno={9876543212}/>
      <Student name={"Arjun"} age={19} edu={"BCA"} mobileno={9876543213}/>
      <Student name={"Rohit"} age={20} edu={"BTECH"} mobileno={9876543214}/>
      <Student name={"Vikram"} age={21} edu={"BTECH"} mobileno={9876543215}/>
      <Student name={"Sanjay"} age={22} edu={"MTECH"} mobileno={9876543216}/>
      <Student name={"Manoj"} age={21} edu={"BCA"} mobileno={9876543217}/>
      <Student name={"Varun"} age={20} edu={"BTECH"} mobileno={9876543218}/>
      <Student name={"Praveen"} age={19} edu={"BSC"} mobileno={9876543219}/>
      <Student name={"Sai"} age={20} edu={"BTECH"} mobileno={9876543220}/>
      <Student name={"Nikhil"} age={21} edu={"BTECH"} mobileno={9876543221}/>
      <Student name={"Abhishek"} age={22} edu={"MCA"} mobileno={9876543222}/>
      <Student name={"Harsha"} age={19} edu={"BTECH"} mobileno={9876543223}/>
      <Student name={"Surya"} age={20} edu={"BCA"} mobileno={9876543224}/>
    </div>
  )
}

export default App;