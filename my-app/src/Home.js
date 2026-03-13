import { useNavigate } from "react-router-dom";
import './App.css';

function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Example posts data
  const posts = [
    { id: 1, user: "john_doe", image: "https://placekitten.com/400/300", caption: "Cute kitten!" },
    { id: 2, user: "jane_smith", image: "https://placekitten.com/401/300", caption: "Morning vibes" },
    { id: 3, user: "alex23", image: "https://placekitten.com/402/300", caption: "Hello world!" },
  ];

  return (
    <div className="instagram-home">
      {/* Navbar */}
      <nav className="navbar">
        <h2>InstaClone</h2>
        <button onClick={logout}>Logout</button>
      </nav>

      {/* Feed */}
      <div className="feed">
        {posts.map(post => (
          <div className="post" key={post.id}>
            <div className="post-header">
              <div className="username">{post.user}</div>
            </div>
            <img className="post-image" src={post.image} alt={post.caption} />
            <div className="post-caption">{post.caption}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;