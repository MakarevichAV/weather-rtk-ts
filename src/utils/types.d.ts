export interface WeatherInfo {
    city: string,
    country: string,
    temp: number,
    pressure: number,
    sunset: number
}

export interface WeatherResponseInfo {
    name: string,
    main: {temp: number, pressure: number},
    sys: {sunset: number, country: string}
}