import './App.css'
import Form from "./components/Form/Form.tsx";
import {useState} from "react";
import type {MoviesI} from "./types";
import Cards from "./components/Cards/Cards.tsx";

const App = () => {
    const [movies, setMovies] = useState<MoviesI[]>([]);

    const addMovies = (movie: MoviesI) => {
        setMovies(prevState => [...prevState, movie])
    }

    const inputChange = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
        setMovies(movies => movies.map(film => {
            if (film.id === id) {
                return {
                    ...film,
                    name: e.target.value,
                }
            }
            return film;
        }));
    };

    return (
        <>
            <div className='container'>
                <Form addMovies={addMovies}/>
                <p className='text-start my-3 fw-bold fs-5'>To watch list: </p>


                <div className='border border-1 rounded-2 p-4'>
                    <Cards movies={movies} inputChange={inputChange}/>
                </div>
            </div>

        </>
    )

};

export default App
