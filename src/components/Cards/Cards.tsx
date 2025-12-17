import React from 'react';
import Card from "./Card.tsx";
import type {MoviesI} from "../../types";

interface  Props {
    movies: MoviesI[];
    inputChange: (e: React.ChangeEvent<HTMLInputElement>, id: string) => void;
}

const Cards: React.FC<Props> = ({movies,inputChange}) => {
    return (
        <>
            {movies.map((movie,index) => (
                <Card
                    key={movie.id}
                    name={movie.name}
                    index={index + 1}
                    inputChange={(e)=> inputChange(e, movie.id)}/>
            ))}
        </>
    );
};

export default Cards;