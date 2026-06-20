import StoryBar from '../components/StoryBar';
import Composer from '../components/Composer';
import PostCard from '../components/PostCard';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { posts } = useApp();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <StoryBar />
      <Composer />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
