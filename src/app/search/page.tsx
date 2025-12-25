import PostList from "@/components/posts/post-list";
import { fetchPostBySearch } from "@/lib/query/post";

const SearchPage = async ({searchParams} : {searchParams : Promise<{term : string}>}) => {
    const term = (await searchParams).term;
    console.log(term);
  return (
    <div>
       <h1 className="text-blue-600 font-medium italic">
        Search result for {term}
      </h1>
      <PostList fetchData={() => fetchPostBySearch(term)} />
    </div>
  )
};

export default SearchPage
