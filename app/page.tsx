

// This is 1st method to call graphql api directly inside react server component .
// import { getAllPosts } from "./graphql/queries/posts";

// export default async function Home() {
//   const posts = await getAllPosts();
//   return (
//     <div className="max-w-7xl w-full mx-auto">
//       <h1 className="text-2xl font-bold">Calling GraphQL API from React Server Component - Posts</h1>
//       <ul>
//         {posts.map((post) => (
//           <li key={post.id} className="my-5 text-lg">{post.title}</li>
//         ))}
//       </ul>
//     </div>
//   )
// }

/*--------------------------------------------------*/

// This is 2nd method to call graphql api directly inside react client component using useEffect and useState hooks.

"use client";

import { getAllPosts } from "./graphql/queries/posts";
import { useEffect, useState } from "react";
import { Post } from "./graphql/types";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const postsData = await getAllPosts();
      setPosts(postsData);
    };

    fetchPosts();
  }, []);

  return (
    <div className="max-w-7xl w-full mx-auto">
      <h1 className="text-2xl font-bold">Calling GraphQL API from React Client Component - Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="my-5 text-lg">{post.title}</li>
        ))}
      </ul>
    </div>
  );
}



// For 3rd method to call graphql api directly inside react client component using useEffect and useState hooks.
