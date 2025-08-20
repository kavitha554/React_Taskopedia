import React from 'react'
import { useDispatch } from 'react-redux'
import { resetReduxOPedia } from '../../redux/action/actions';

function ResetApp1() {

    const dispatch = useDispatch();

    const ReduxCounterandDestination=()=>{
        dispatch(resetReduxOPedia());
    }
  return (
    <div className= "text-center">
        <button className= "btn btn-warning" onClick={ReduxCounterandDestination()}>
            Reset
        </button>
      
    </div>
  );
}

export default ResetApp1
