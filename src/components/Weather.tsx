import {useAppSelector} from "../app/hooks.ts";
import {useGetWeatherByCityQuery} from "../features/api/weatherActions.ts";

const Weather = () => {
    const city = useAppSelector(state => state.city);
    const {data, error, isLoading} = useGetWeatherByCityQuery(city);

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
            {!!data &&
                <>
                    <p>Location: {data.sys.country}, {data.name}</p>
                    <p>Temp: {data.main.temp}</p>
                    <p>Pressure: {data.main.pressure}</p>
                    <p>Sunset: {new Date(data.sys.sunset).toLocaleTimeString()}</p>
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