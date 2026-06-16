const API_KEY = "388757e1106b1322489ef0920df991bd";

const categories = [
  {
    name: "trending",
    title: "Em alta",
    path: `/trending/all/week?api_key=${API_KEY}&language=pt-BR`,
    isLarge: true,
  },

  {
    name: "netflixOriginals",
    title: "Originais Netflix",
    path: `/discover/tv?with_networks=213&api_key=${API_KEY}&language=pt-BR`,
    isLarge: false,
  },

  {
    name: "topRated",
    title: "Populares",
    path: `/movie/top_rated?api_key=${API_KEY}&language=pt-BR`,
    isLarge: false,
  },

  {
    name: "comedy",
    title: "Comédias",
    path: `/discover/movie?with_genres=35&api_key=${API_KEY}&language=pt-BR`,
    isLarge: false,
  },

  {
    name: "romances",
    title: "Romances",
    path: `/discover/movie?with_genres=10749&api_key=${API_KEY}&language=pt-BR`,
    isLarge: false,
  },

  {
    name: "documentaries",
    title: "Documentários",
    path: `/discover/movie?with_genres=99&api_key=${API_KEY}&language=pt-BR`,
    isLarge: false,
  },
];

export const getMovies = async (path) => {
    try{
        let url = `https://api.themoviedb.org/3${path}`;
        const response= await fetch(url);
        return await response.json();
    }catch (error){
        console.log("error getMovies: ", error);
    }
};

export default categories;