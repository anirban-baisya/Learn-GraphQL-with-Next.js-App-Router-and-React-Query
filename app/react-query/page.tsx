// This is 3rd method to call graphql api using React Query

"use client";

import useAllPosts from "../hooks/useAllPosts";

export default function ReactQueryPage() {
  const { data, isLoading, error } = useAllPosts();
  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold mb-4">Calling GraphQL API using React Query - Posts</h1>

      {error && <p>Error: {error.message}</p>}

      {isLoading ? (
        <p>Loading...</p>
      ) : data ? (
        <ul>
          {data.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      ) : null}
    </main>
  );
}
