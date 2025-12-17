import {useEffect, useState} from 'react';
import {BASE_URL} from "../constants.ts";
import JokeCard from "../components/JokeCard/JokeCard.tsx";
import type {JokesI} from "../types";


const Jokes = () => {
    const [jokes, setJokes] = useState<JokesI>();


    const fetchData = async () => {
        const response = await fetch(BASE_URL);
        if (response.ok) {
            const jokesNoris: JokesI = await response.json();
            setJokes(jokesNoris);
        }
    };

    useEffect(() => {
        fetchData().catch(e => console.error(e));

    }, []);


    return (
        <div className='mt-5'>
            <button onClick={fetchData} type='button'>Joke with Chack Noris</button>
            {jokes ? <JokeCard value={jokes.value}/> : null}

        </div>
    );
};

export default Jokes;