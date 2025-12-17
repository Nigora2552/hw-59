import {type ChangeEvent, type FormEvent, useState} from "react";
import type {FormMutation, MoviesI} from "../../types";

interface Props {
    addMovies: (movie: MoviesI) => void
}

const Form: React.FC<Props> = ({addMovies}) => {
    const [form, setForm] = useState<FormMutation>({
        name: '',
    })

    const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setForm(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if(form.name.trim().length > 0 ){
            addMovies({
                ...form,
                id: new Date().toISOString()
            })
        } else {
           alert('Input name cant be empty!');
        }
      setForm({name: ''})
    }

    return (
        <form onSubmit={onSubmit} >
            <div className='d-flex'>
                <input
                    className='form-control w-50 me-4'
                    type='text'
                    name='name'
                    value={form.name}
                    onChange={onInputChange}
                    placeholder='write movies name'
                />
                <button type='submit' className='btn border border-black shadow rounded'>Add</button>
            </div>
        </form>
    );
};

export default Form;