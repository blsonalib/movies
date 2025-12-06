import React from "react";
import {useSelector,useDispatch} from 'react-redux';
import { removeMovie } from "../MovieSlices";

const MovieList = ()=>{
    const movies = useSelector((state)=>state.movies.movies);
    const dispatch = useDispatch()
    const handleRemoveMovie = (id)=>{
        dispatch(removeMovie(id))
    }
    return(
        <>
            <h1>Movies List</h1>
            {
                movies.map(movie=>(
                    <div>
                        <span key={movie.id}>{movie.name}</span>
                        <button onClick={()=>handleRemoveMovie(movie.id)}>Romove</button>
                    </div>
                ))
            }
        </>
    )
}
export default MovieList;