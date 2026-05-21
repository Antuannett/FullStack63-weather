import {useSelector} from "react-redux";

const Weather = () => {
    const weather = useSelector(state => state.weather);
    const message = useSelector(state => state.message);

    if (message) {
        return (
            <div className={'error'}>{message}</div>
        )
    }else {
        return (
            <div className={'infoWeath'}>
                <p>Location: {weather.country}, {weather.city}</p>
                <p>Temperature: {weather.temp}</p>
                <p>Pressure: {weather.pressure}</p>
                <p>Sunset: {new Date(weather.sunset).toLocaleTimeString()}</p>
            </div>
        )
    }
};

export default Weather;