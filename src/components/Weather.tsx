import {useAppSelector} from "../app/hooks.ts";
import {useGetWeatherByCityQuery} from "../features/api/weatherActions.ts";

const Weather = () => {
    const city = useAppSelector(state => state.city);
    const {data: weather, error, isLoading} = useGetWeatherByCityQuery(city, {
        skip: !city,
        refetchOnFocus: true, // если потерял фокус и вернулся на страницу - сделать запрос
        pollingInterval: 960000, // обновление , повторный запрос через 1 минуту
        skipPollingIfUnfocused: true, // не обновлять пока не настранице
    });

    if (!city) {
        return (
            <div className={'infoWeath'}>
                Enter city name
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className={'infoWeath'}>
                Loading...
            </div>
        )
    }

    if (error) {
        return (
            <div className={'error'}>Enter correct city name</div>
        )
    }

    return (
        <div className={'infoWeath'}>
            {!!weather &&
                <>
                    <p>Location: {weather.country}, {weather.city}</p>
                    <p>Temp: {weather.temp}</p>
                    <p>Pressure: {weather.pressure}</p>
                    <p>Sunset: {new Date(weather.sunset).toLocaleTimeString()}</p>
                </>
            }

        </div>
    )
}

// export interface WeatherResponseInfo {
//     name: string
//     main: {
//         temp: number
//         pressure: number
//     }
//     sys: {
//         sunset: number
//         country: string
//     }
// }

export default Weather;