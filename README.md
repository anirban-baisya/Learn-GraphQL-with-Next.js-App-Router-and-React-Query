# 🚀 Learn GraphQL with Next.js (App Router) + React Query

This repository is a **learning + reference project** to understand **multiple ways of calling a GraphQL API** in **Next.js App Router**, using:

* `graphql-request`
* Native Server Components
* Client Components (`useEffect`)
* **React Query (recommended)**

The goal of this README is **future-proof learning** — when you come back later, you should instantly recall **what**, **why**, and **how**.

---

## 🌐 GraphQL API Used

We are using **GraphQLZero** — a free public GraphQL API based on JSONPlaceholder.

🔗 **Playground / Docs**
[https://graphqlzero.almansi.me/#example-top](https://graphqlzero.almansi.me/#example-top)

### Why GraphQLZero?

* No auth required
* Perfect for learning
* Supports queries, pagination, mutations

---

## 📁 Final Folder Structure (App Router)

```
app/
├── graphql/
│   ├── queries/
│   │   ├── posts.ts        # Post-related queries
│   │   └── users.ts        # User-related queries
│   ├── mutations/          # (future) create/update/delete
│   └── types.ts            # GraphQL response & entity types
│
├── hooks/
│   └── useAllPosts.ts      # React Query hook
│
├── lib/
│   └── graphqlClient.ts    # Central graphql-request client
│
├── react-query/
│   └── page.tsx            # React Query demo page
│
├── providers.tsx           # React Query Provider
├── layout.tsx
├── page.tsx                # Multiple demo approaches
└── globals.css
```

---

## 🧩 Core Building Blocks

### 1️⃣ GraphQL Client (Single Source of Truth)

📄 `app/lib/graphqlClient.ts`

```ts
import { request } from "graphql-request";

export const ENDPOINT = "https://graphqlzero.almansi.me/api";

export const gqlRequest = async <T>(query: string) => {
  return request<T>(ENDPOINT, query);
};
```

✅ Why this exists:

* One endpoint
* Easy to swap APIs later
* Cleaner imports everywhere

---

### 2️⃣ GraphQL Types

📄 `app/graphql/types.ts`

```ts
export type Post = {
  id: number;
  title: string;
};

export type Response = {
  posts: {
    data: Post[];
    meta: {
      totalCount: number;
    };
  };
};
```

✅ Why:

* Type safety
* Auto-complete
* Cleaner components

---

### 3️⃣ GraphQL Query (Posts)

📄 `app/graphql/queries/posts.ts`

```ts
import { gql } from "graphql-request";
import { gqlRequest } from "@/app/lib/graphqlClient";
import { Response } from "../types";

export async function getAllPosts() {
  const query = gql`
    query {
      posts {
        data {
          id
          title
        }
        meta {
          totalCount
        }
      }
    }
  `;

  const response = await gqlRequest<Response>(query);
  return response.posts.data;
}
```

---

## 🧠 3 Ways to Call GraphQL (Very Important)

---

### ✅ Method 1: Server Component (BEST for SEO)

📄 `app/page.tsx`

```ts
import { getAllPosts } from "./graphql/queries/posts";

export default async function Home() {
  const posts = await getAllPosts();

  return (
    <div>
      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}
```

🟢 Pros:

* Best SEO
* No client JS
* Fast

🔴 Cons:

* No loading state
* No caching

---

### ⚠️ Method 2: Client Component (`useEffect`)

```ts
"use client";

import { useEffect, useState } from "react";
import { getAllPosts } from "./graphql/queries/posts";
import { Post } from "./graphql/types";

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    getAllPosts().then(setPosts);
  }, []);

  return posts.map((post) => <p key={post.id}>{post.title}</p>);
}
```

🔴 Not recommended for large apps

---

### ⭐ Method 3: React Query (PRODUCTION READY)

#### React Query Hook

📄 `app/hooks/useAllPosts.ts`

```ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "@/app/graphql/queries/posts";

export default function useAllPosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: getAllPosts,
  });
}
```

#### Page

📄 `app/react-query/page.tsx`

```ts
"use client";

import useAllPosts from "../hooks/useAllPosts";

export default function ReactQueryPage() {
  const { data, isLoading, error } = useAllPosts();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error occurred</p>;

  return (
    <ul>
      {data?.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  );
}
```

🟢 Best choice for:

* Caching
* Refetching
* Pagination
* Error handling

---

## 🔥 Key Takeaways (Remember This)

* **GraphQL queries → `graphql/queries`**
* **Mutations → `graphql/mutations`**
* **Types → `graphql/types.ts`**
* **Client hooks → `hooks/`**
* **Never mix data fetching logic in UI**

---

## 🧠 When to Use What?

| Scenario    | Best Choice      |
| ----------- | ---------------- |
| SEO page    | Server Component |
| Simple demo | useEffect        |
| Real app    | React Query      |

---

## 🧪 API Reference

All queries are based on:

```
https://graphqlzero.almansi.me/api
```

Explore more queries here:
🔗 [https://graphqlzero.almansi.me/#example-top](https://graphqlzero.almansi.me/#example-top)

---

## ✅ Final Advice to Future Me

If confused later:

1. Check `graphqlClient.ts`
2. Check `queries/`
3. Prefer React Query
4. Avoid useEffect for data fetching

---

Happy hacking ⚛️🚀
