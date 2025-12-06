import React,{useState} from "react";
import { useDispatch } from "react-redux";
import { addMovie } from "../MovieSlices";

const MovieInput = ()=>{
    const [newMovie,setNewMovie] = useState('');
    const dispatch = useDispatch()
    const handleAddMovie =(e)=>{
        if(newMovie){
            dispatch(addMovie(newMovie))
            setNewMovie("");
        }
    }
    return(
        <>
            <input value={newMovie} onChange={(e)=>setNewMovie(e.target.value)}/>
            <button onClick={()=>handleAddMovie()}>Add Movie</button>
        </>
    )
}
export default MovieInput;