import axios from "axios";

const findAll = () => {
    const request = axios.get(`https://studies.cs.helsinki.fi/restcountries/api/all`);
    return request.then(response => response.data);
}

const getFlag = (url:string) => {
    const request = axios.get(url);
    return request.then(response => response.data);
}

const getWeather = (city:string) => {
    const url = import.meta.env.VITE_API_WEATHER + city;
    // console.log({url});    
    const request = axios.get(url);
    return request.then(response => response.data);
}

export default {
    findAll,
    getFlag,
    getWeather,
}