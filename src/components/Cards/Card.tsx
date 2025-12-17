import React from 'react';

interface Props {
    name: string;
    number: number;
    remove: React.MouseEventHandler;
    inputChange: React.ChangeEventHandler<HTMLInputElement>;
}

const Card: React.FC<Props> = React.memo(({name,number,remove, inputChange}) => {

    const inputStyle = {
        outline: 'none',
    }
    return (
        <>
            <div className="card-body d-flex mb-3">
                <div className='form-control w-50 me-4 p-0 row d-flex align-items-center'>
                    <input
                        type='text'
                        style={inputStyle}
                        className='w-50  border border-0 p-2 col-5'
                        value={name}
                        onChange={inputChange}/>
                    <span className='col-2'># {number}</span>
                </div>
                <button type='button' onClick={remove} className='btn fw-bold'>X</button>
            </div>
        </>
    );
},(prevProps, nextProps) => {
    return nextProps.name === prevProps.name && nextProps.number === prevProps.number
});

export default Card;