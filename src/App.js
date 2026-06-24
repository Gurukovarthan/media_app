import Header from "./Header"
import Nav from "./Nav"
import Home from "./Home"
import About from "./About"
import NewPost from "./NewPost"
import PostPage from "./PostPage"
import Missing from "./Missing"
import Post from "./Post"
import PostLayout from "./PostLayout"
import Footer from "./Footer"
import {Link,Routes,Route, useNavigate} from "react-router-dom"
import { useEffect, useState } from "react"
import { format } from "date-fns";

function App() {
  const [posts,setPosts]=useState([
   { id: 1,
    title: " First Post",
    datetime: "july 21, 2026 12:31:18 PM",
    body: "learn Discipline"
   },
      { id: 2,
    title: " Second Post",
    datetime: "july 21, 2026 12:31:28 PM",
    body: "learn consistency"
   },  
    { id: 3,
    title: "Third Post",
    datetime: "july 21, 2026 12:31:48 PM",
    body: "learn fullstack"
   },
  ])
  const [search,setSearch]=useState('')
  const [searchResults,setSerachResults]=useState([])
  const [postTitle,setPostTitle]=useState('');
  const [postBody,setPostBody]=useState('');
  const navigate=useNavigate()
  useEffect(() => {
    const filteredResults=posts.filter((post) =>((post.body).toLowerCase()).includes(search.toLowerCase()) ||
    ((post.title).toLowerCase()).includes(search.toLowerCase()))
    setSerachResults(filteredResults.reverse());
  },[posts,search])
  const handleSumbit=(e) =>
  {
    e.preventDefault();
    const id=posts.length ? posts[posts.length - 1].id + 1 : 1;
    const datetime=format(new Date(), 'MMMM dd, yyyy pp');
    const newPost ={id,title:postTitle,datetime,body:postBody };
    const allPost=[...posts,newPost];
    setPosts(allPost);
    setPostTitle('');
    setPostBody('');
    navigate('/')
    
  }
  const handleDelete= (id) => {
    const postsList=posts.filter(post => post.id!==id);
    setPosts(postsList);
    
  }
  return (
    <div className="App">
     {/* <nav>
        <ul>
          <li>
            <Link to="/">Home </Link>
          </li>
          <li><Link to="/about"> About</Link></li>
          
          <li><Link to="/postpage">PostPage</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        
        <Route path="/postpage" element={<PostLayout/>}>
          <Route index element={<PostPage/>}/>
          <Route path=":id" element={<Post/>}/>
          <Route path="newpost" element={<NewPost/>}/>
        </Route>
        <Route path="*" element={<Missing/>}/>
      </Routes>*/}
         
      <Header title="social Media app"/>
          <><Nav
          search={search}
          setSearch={setSearch} />
          <Routes>
           <Route path="/"element={  <Home 
            posts={searchResults}/>}/>
            <Route path="post">
            <Route index element={<NewPost
              handleSumbit={handleSumbit}
              postTitle={postTitle}
              setPostTitle={setPostTitle}
              postBody={postBody}
              setPostBody={setPostBody} />}/>
           <Route path=":id" element={<PostPage posts={posts}
           handleDelete={handleDelete}/>}/>
           </Route>
          <Route path="about" element={<About/>}/>

          <Route path="*" element={<Missing/>}/>
          </Routes>
          <Footer/></> 
    </div>
    
  );
}

export default App;
