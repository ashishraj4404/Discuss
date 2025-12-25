import { Button } from "@/components/ui/button";
import { signIn } from "../actions/sign-in";
import { signOut } from "../actions/sign-out";
import TopicCreateForm from "@/components/topics/TopicCreateForm";
import PostList from "@/components/posts/post-list";
import { fetchRecentPosts } from "@/lib/query/post";

const Home = () => {
  return (
    <div className="grid grid-cols-4 gap-4 p-4">
      <div className="col-span-3">
        <h1 className="text-xl font-bold mb-3">Recent Posts</h1>
        <PostList fetchData={() => fetchRecentPosts()}/>
      </div>
      <div>
        <TopicCreateForm />
      </div>
    </div>
  );
};

export default Home;
