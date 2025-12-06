import {createSlice} from'@reduxjs/toolkit'

const initialState={
    movies:[
        {id:1,name:'Harry Potter'},
        {id:2,name:'Titanic'},
        {id:3,name :'Power Ranger'}
    ]
}

const MovieSlice = createSlice({
    name:'movies',
    initialState,
    reducers:{
        addMovie:(state,action)=>{
            const newMovie = {
                id: state.movies[state.movies.length - 1] + 1,
                name:action.payload
            }
            state.movies.push(newMovie)
            console.log(state)
        },
        removeMovie:(state,action)=>{
            console.log(action)
            state.movies = state.movies.filter((movie)=>movie.id !==action.payload)
        }
    }
})
export const {addMovie,removeMovie} = MovieSlice.actions;
export default MovieSlice.reducer
