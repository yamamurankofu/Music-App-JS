// import './App.css';
 
// function App() {
//   return <div className="App">Hello World</div>;
// }
 
// export default App;

import { useEffect, useState } from "react";
import { SongList } from "./components/SongList";
import spotify from "./lib/spotify";
import { SearchInput } from "./components/SearchInput";
import { Pagination } from "./components/Pagination";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [popularSongs, setPopularSongs] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [searchedSongs, setSearchedSongs] = useState(null);
  const [page, setPage] = useState(1);
  const [hasNext, sethasNext] = useState(false);
  const [hasPrev, sethasPrev] = useState(false);
  const isSearchedResult = searchedSongs != null;
  const limit =20;

  useEffect(() => {
    fetchPopularSongs();
  }, []);

  const fetchPopularSongs = async () => {
    setIsLoading(true);
    try {
      const result = await spotify.getPopularSongs();
      const songs = result.items.map((item) => item.track);
      setPopularSongs(songs);
    } catch (error) {
      console.error('Error fetching popular songs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setKeyword(e.target.value);
  };

  const searchSongs = async (page) => {
    // キーワードが空でないか確認
    if (!keyword.trim()) {
      alert('検索キーワードを入力してください');
      return;
    }

    setIsLoading(true);
    const offset = parseInt(page) ? (parseInt(page) -1) * limit :0;
    try {
      const result = await spotify.searchSongs(keyword, limit, offset);
      sethasNext(result.next != null);
      sethasPrev(result.previous != null);
      setSearchedSongs(result.items);
    } catch (error) {
      console.error('Search error:', error);
      alert('検索に失敗しました');
    } finally {
      setIsLoading(false);
    }
  };

  const moveToNext = async() => {
    const nextPage = page + 1;
    await searchSongs(nextPage);
    setPage(nextPage);
  };
    const moveToPrev = async() => {
    const prevPage = page - 1;
    await searchSongs(prevPage);
    setPage(prevPage);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <main className="flex-1 p-8 mb-20">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold">Music App</h1>
        </header>
        <SearchInput onInputChange={handleInputChange} onSubmit={searchSongs} />
        <section>
          <h2 className="text-2xl font-semibold mb-5">
            {isSearchedResult ? "Search Results" : "My List"}
          </h2>
          <SongList 
            isLoading={isLoading} 
            songs={isSearchedResult ? searchedSongs : popularSongs} 
          />
          {isSearchedResult  && <Pagination 
          onPrev={hasPrev ? moveToPrev:null} 
          onNext={hasNext ? moveToNext:null} />}
        </section>
      </main>
    </div>
  );
}