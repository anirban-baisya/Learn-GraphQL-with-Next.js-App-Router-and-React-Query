// https://graphqlzero.almansi.me/#example-top // for more details click the link 

import { gqlRequest } from "@/app/lib/graphqlClient";
import { gql } from "graphql-request";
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



/*
* Inside queries/posts.ts, we define a function getAllPosts , 
* because later we may add
    GET_POSTS
    GET_POST_BY_ID
    SEARCH_POSTS
  Inside this file queries/posts.ts  

 ----------------------------------------------------------

  ** query   → read/fetch data
  ** mutation  → create/update/delete data
    
  | Folder    | Meaning                            |
| --------- | ---------------------------------- |
| queries   | Fetch data                         |
| mutations | Change data (create/update/delete) |

We can do that same for mutations — but scalable way is:

mutations/
   posts.ts


Inside mutations/posts.ts:

export const CREATE_POST = gql`...`;
export const UPDATE_POST = gql`...`;
export const DELETE_POST = gql`...`;


Cleaner for big projects.


🧩 Final Recommended Structure (Professional)
graphql/
 ├── queries/
 │    ├── posts.ts
 │    ├── users.ts
 │
 ├── mutations/
 │    ├── posts.ts
 │    ├── users.ts
 │
 └── types.ts
*/ 