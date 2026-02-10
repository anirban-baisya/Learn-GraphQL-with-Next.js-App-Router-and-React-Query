import { request } from "graphql-request";

export const ENDPOINT = "https://graphqlzero.almansi.me/api";

export const gqlRequest = async <T>(query: string) => {
  return request<T>(ENDPOINT, query);
};
