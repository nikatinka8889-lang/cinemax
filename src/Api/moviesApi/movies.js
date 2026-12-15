import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
const api = 'https://6b20ea338adfc6ddf4fbf508.mockapi.io/'
export const moviesApi = createApi({
    reducerPath: 'moviesApi',
    baseQuery: fetchBaseQuery({baseUrl: api}),
    endpoints: (build)=>({
        getApi: build.query({
            query: ()=> `movies`
        })
    })
})

export const { useGetApiQuery } = moviesApi;