import {api_key, base_url} from "../utils/constants.js";
import {useState} from "react";
import {useDispatch} from "react-redux";
import {fetchWeather} from "../features/api/weatherActions.js";

const Form = () => {
    const [city, setCity] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = e => {
        e.preventDefault()
        dispatch(fetchWeather(city));
        setCity('');
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={city} onChange={e => setCity(e.target.value)} />
            <button type="submit">Get Weather</button>
        </form>
    );
};

export default Form;