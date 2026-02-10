/*
 **This is a custom hook that uses React Query to fetch all posts from the GraphQL API. It abstracts away the data fetching logic and allows components to easily access the posts data by simply calling this hook.
*/
import { useQuery } from "@tanstack/react-query";
import { getAllPosts } from "../graphql/queries/posts";


export default function useAllPosts() {
    const data = useQuery({
        queryKey: ["posts"],
        queryFn: getAllPosts,
    });
    return data;
}