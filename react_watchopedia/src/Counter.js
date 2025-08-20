import React, {useState} from 'react'

function Counter() {

    const [counterState , setCounterState] = useState(()=>{
        return{ counter:10 };
    });
    const [TitleState , setTitleState] = useState("Fun");

    function handleIncrement(){
        setCounterState((prevState)=>{
      return{
        ...prevState,
        counter: prevState.counter + 1
      };
      });
    }

    function handleDecrement(){
        setCounterState((prevState) =>{
            return{
                ...prevState,
                counter : prevState.counter-1
            };
        });
    }

  return (
    <div className= "col-12 col-md-4 offset-md-4 border text-white">
        <span className="h2 pt-4 m-2 text-white-50">{TitleState} Counter</span>
      <button className= "btn btn-success m-1" onClick={handleIncrement}>+1</button><br/>
      <button className="btn btn-danger m-1" onClick={handleDecrement}>-1</button><br/>
      <span className= "h4">
        Counter : &nbsp;
        <span className="text-success">{counterState.counter}</span>
      </span>
    </div>
  );
};

export default Counter
