import { useState } from "react";

export default function App() {

  const [step, setStep] = useState(1)
  const [count , setCount] = useState(1)
  
  function increaseStep (){
    setStep ((s)=> s + 1)
  }
  function decreaseStep (){
    setStep ((s)=> s - 1)
  }
  function increaseCount (){
    setCount ((c)=> c + step)
  }
  function decreaseCount (){
    setCount ((c)=> c - step)
  }

  const today = new Date();
  const futureDate = new Date(today);
  futureDate.setDate(futureDate.getDate() + count);


  return (
    <>
      
      <div> Step : {step} </div>
      <button onClick={decreaseStep}> - </button>
      <button onClick={increaseStep}> + </button>
      
      <div> Count : {count} </div>
      <button onClick={decreaseCount}> - </button>
      <button onClick={increaseCount}> + </button>
      <p> {count} days from today is {futureDate.toDateString()}</p>
    </>
  );
}