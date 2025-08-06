import { useQuery } from "@tanstack/react-query";
import { getBooks } from "/src/api";

const useBooks = () => {
  return useQuery({
    queryKey: ["books"],
    retry: 0,
    queryFn: () => getBooks()
  });
};

export { useBooks };
