import './App.css'
import Form from "./components/Form/Form.tsx";
import {useState} from "react";
import type {MoviesI} from "./types";

const App = () => {
    const [movies, setMovies] = useState<MoviesI[]>([]);

    const addMovies = (movie: MoviesI) => {
       setMovies(prevState => [...prevState,movie])
    }

    return (
        <>
            <Form addMovies={addMovies}/>
            <p>To watch list: </p>
        </>
    )

};

export default App
