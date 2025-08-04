import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Post from './components/Post';
import posts from './json/posts.json'

const App = () => {


  return (
<Router>
  <Routes>
    <Route path="/" element={<Home posts={posts} />} />
    <Route path="/post/:id" element={<Post posts={posts} />} />
  </Routes>
</Router>

  );
};

export default App;
