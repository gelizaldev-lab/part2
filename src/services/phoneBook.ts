import axios from "axios"
    const base_url = 'http://localhost:3001/persons'
const getAll = () => {
    const request = axios.get(base_url);
    return request.then(response => response.data);
}

const create = createObject  => {
    const request = axios.post(base_url, createObject);
    return request.then(response => response.data);
}

const deleteNumber = id => {
    return axios.delete(base_url + '/'+ id);
}

const update = (id, object) => {
    const request = axios.put(base_url+'/'+id, object);
    return request.then(response => response.data);
}

export default {
    getAll,
    create,
    deleteNumber,
    update,
}