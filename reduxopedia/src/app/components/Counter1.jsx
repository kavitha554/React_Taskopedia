import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, decrementMultiplier, increment, incrementMultiplier } from '../../redux/store';

function Counter1() {

    const count = useSelector((state)=> state.counterStore.count);
    const dispatch = useDispatch();
    const [multiplier, setMultiplier] = useState(10);
  return (
    <div className= "mt-2 pt-3 pl-2 text-center" style={{borderTop : "1px solid #999"}}>
        <div className= "text-white pb-2 h4">Counter :{count}</div>
            <div className="row">
                <div className="p-4 col-12 col-md-6">
                    <div className="border p-4">
                        <h4 className="text-success pb-2">Basic Counter</h4>
                        <button className="btn btn-primary pb-2" onClick={()=> dispatch(increment())}>Add</button>{" "}
                        &nbsp;
                        <button className= "btn btn-danger pb-2" onClick={()=> dispatch(decrement())}>Remove</button>
                    </div>
                </div>
             <div className= "p-4 col-12 col-md-6">
                <div className= "border p-4">
                    <h4 className= "text-success pb-2">Multiplier Counter</h4>
                    <div className= "row">
                        <div className= "col-4 p-1">
                            <input type="text" placeholder="Multiplier..." className="form-control"
                            value={multiplier} onChange={(e)=>setMultiplier(e.target.value)}/>
                        </div>
                        <div className= "col-4 p-1">
                            <button className= "btn btn-primary" onClick={()=> dispatch(incrementMultiplier(multiplier))}>
                                Add
                            </button>
                        </div>
                        <div className= "col-4 p-1">
                            <button className="btn btn-danger" onClick={()=>dispatch(decrementMultiplier(multiplier))}>
                                Remove
                            </button>
                        </div>
                    </div>
                    
                </div>
             </div>
            </div>      
    </div>
  )
}

export default Counter1
