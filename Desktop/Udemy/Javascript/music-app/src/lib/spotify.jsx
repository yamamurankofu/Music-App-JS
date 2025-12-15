import axios from "axios"; 

class SpotifyClient {
    static async initialise(){
     const response = await axios.post(
      'https://accounts.spotify.com/api/token',
      {
        grant_type: 'client_credentials',
        client_id: import.meta.env.VITE_SPOTIFY_CLIENT_ID,
        client_secret: import.meta.env.VITE_SPOTIFY_CLIENT_SECRET,
      },
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
    let spotify = new SpotifyClient();
    spotify.token = response.data.access_token;
    return spotify;
    }

    async getPopularSongs(){
            const response = await axios.get(
                'https://api.spotify.com/v1/playlists/4IEcZA7s5gBGZWdWcTn07f',
                {
                    headers: {
                      Authorization: 'Bearer ' + this.token,
                },
            }
        );
        return response.data.tracks
      }
      async searchSongs (keyword, limit, offset){
        const response = await axios.get('https://api.spotify.com/v1/search', {
          headers: {
                      Authorization: 'Bearer ' + this.token,
                },
                params: {q: keyword, type: 'track',limit, offset},
        });
        return response.data.tracks;
      }
}
const spotify = await SpotifyClient.initialise();
export default spotify;