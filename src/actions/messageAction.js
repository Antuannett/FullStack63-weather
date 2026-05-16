import {api_key, base_url} from "../utils/constants.js";

export const PUT_MESSAGE = 'PUT MESSAGE'

export const putMessage = message => ({
    type: PUT_MESSAGE,
    payload: message
})

