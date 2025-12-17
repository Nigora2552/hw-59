import React from 'react';
import Card from "./Card.tsx";
import type {MoviesI} from "../../types";

interface  Props {
    movies: MoviesI[];
    remove: (id: string) => void;
    inputChange: (e: React.ChangeEvent<HTMLInputElement>, id: string) => void;
}

const Cards: React.FC<Props> = ({movies,remove,inputChange}) => {
    return (
        <>
            {movies.map((movie,index) => (
                <Card
                    key={movie.id}
                    name={movie.name}
                    number={index + 1}
                    remove={() => remove(movie.id)}
                    inputChange={(e)=> inputChange(e, movie.id)}/>
            ))}
        </>
    );
};

export default Cards;