declare const axios: any;

export async function getCharacters() {
    const res = await axios.get('https://rickandmortyapi.com/api/character');
    return res.data.results;
}

