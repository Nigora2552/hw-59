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
        setMovies(prevState => prevState.map(film => {
            if (film.id === id) {
                return {
                    ...film,
                    name: e.target.value,
                }
            }
            return film;
        }));
    };

    const remove = (id: string) => {
        setMovies(prevState => prevState.filter(film => film.id !== id));
    }



    return (
        <>
            <div className='container border border-1 rounded-2 p-4'>
                <Form addMovies={addMovies}/>
                <p className='text-start my-3 fw-bold fs-5'>To watch list: </p>

                <>
                    <Cards
                        movies={movies}
                        remove={remove}
                        inputChange={inputChange}/>
                </>

            </div>

        </>
    )

};

export default App
