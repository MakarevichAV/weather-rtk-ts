import {api_key, base_url} from "../../utils/constants.ts";
import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {WeatherInfo, WeatherResponseInfo} from "../../utils/types";

export const weatherApi = createApi({
    reducerPath: "weatherApi",
    baseQuery: fetchBaseQuery({baseUrl: base_url}),
    endpoints: build => ({
        getWeatherByCity: build.query<WeatherInfo,string>({
            query: (city: string) => `?q=${city}&appid=${api_key}&units=metric`,
            keepUnusedDataFor: 20,
            transformResponse: (data: WeatherResponseInfo) => ({
                city: data.name,
                country: data.sys.country,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: data.sys.sunset * 1000
            })
        })
    })
})

export const { useGetWeatherByCityQuery } = weatherApi;

// export const fetchWeather = createAsyncThunk(
//     'fetch/weather',
//     async (city: string) => {
//         const res = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
//         if (!res.ok) {
//             throw new Error('Enter correct city name')
//         }
//         const data = await res.json();
//         return {
//             city: data.name,
//             country: data.sys.country,
//             temp: data.main.temp,
//             pressure: data.main.pressure,
//             sunset: data.sys.sunset * 1000
//         }
//     }
// )