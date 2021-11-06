import React from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink } from '@apollo/client';

// Initialize Apollo Client
const client = new ApolloClient({
    link: new HttpLink({
        uri: 'http://localhost:3030/graphql',
        credentials: 'same-origin',
    }),
    cache: new InMemoryCache()
});

export default client;

// const App = () => (
//     <ApolloProvider client= { client } >
//     <MyRootComponent />
//     < /ApolloProvider>
// );