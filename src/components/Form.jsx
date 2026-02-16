import {api_key, base_url} from "../utils/constants.js";

const Form = ({getWeater}) => {
    const handleSubmit = e => {
        e.preventDefault()
        const city = e.currentTarget.city.value.trim();
        getWeater(city);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name={'city'}/>
            <button type="submit">Get Weather</button>
        </form>
    );
};

export default Form;