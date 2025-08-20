import { createSlice } from "@reduxjs/toolkit";
import { destinationClicked, destinationSlice, resetDestination } from "./DestinationSlice";
import { resetReduxOPedia } from "../action/actions";

const initialState = () =>{
    return {
        Destinations : [
            {
                name : "HongKong",
                days : 7,
                fact : "World longest covered escalators"
            },
            {
                name : "Japan",
                days : 14,
                fact : "Japan is mostly Mountains"
            },
            {
                name:"New Zealand",
                days : 20,
                fact : "New Zealand is the last country occupied by humans"
            },
        ],
        destinationSelected : null,
    };
};
const DestinationSlice = createSlice({
    name : "Destination",
    initialState : initialState,
    reducers : {
        destinationClicked :(state, action)=>{
            state.destinationSelected = action.payload;
        },
        resetDestination :(state, action)=>{
            console.log(action);
            state.destinationSelected = null;
        },
    },
    extraReducers :(builder) =>{
        builder.addCase(resetReduxOPedia, (state, action)=>{
            state.destinationSelected = null;
        });
    },
});

export const {destinationClicked, resetDestination} = destinationSlice.actions;
export const destinationReducer = destinationSlice.reducer;