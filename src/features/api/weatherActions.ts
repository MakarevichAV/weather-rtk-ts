import {api_key, base_url} from "../../utils/constants.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchWeather = createAsyncThunk(
    'fetch/weather',
    async (city: string) => {
        const res = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
        if (!res.ok) {
            throw new Error('Enter correct city name')
        }
        const data = await res.json();
        return {
            city: data.name,
            country: data.sys.country,
            temp: data.main.temp,
            pressure: data.main.pressure,
            sunset: data.sys.sunset * 1000
        }
    }
)