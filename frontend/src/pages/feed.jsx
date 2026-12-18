import axios from 'axios';
import React from 'react';
import { useEffect, useState } from 'react';

const Feed = () => {

   const[posts, setposts]= useState([
    {
         _id: "1",
          image: "https://unsplash.com/photos/sugar-coated-citrus-slice-candies-HujBsPYyeu0",
          caption: "heyyyo",
    }
   ])

   useEffect(()=>{
       
    axios.get("http://localhost:3000/posts").
    then( (res) => {
       setposts((res.data.posts))
    })

   },[])

   return (
    <section className="feed-section">
{

    posts.length >0 ? (
        posts.map( (post ) => (
             <div key={post._id} className="post-card" >
                <img src={post.image} alt = {post.caption} />
                <p>{post.caption}</p>
                 </div>
        ) )
        ) : (
            <h1>no post available</h1>
        )
}
            </section>



)
}

export default Feed