import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postsApi } from '../api';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleString('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    postsApi
      .list()
      .then((data) => setPosts(data.posts))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center text-gray-500">로딩 중...</div>;
  if (error)
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded">
        오류: {error}
      </div>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">게시글</h1>

      {posts.length === 0 ? (
        <div className="text-center text-gray-500 py-10 bg-white rounded-lg border border-gray-200">
          아직 게시글이 없습니다. 첫 글을 작성해보세요!
        </div>
      ) : (
        <ul className="bg-white rounded-lg shadow-sm border border-gray-200 divide-y divide-gray-200">
          {posts.map((post) => (
            <li key={post.id} className="p-4 hover:bg-gray-50">
              <Link to={`/posts/${post.id}`} className="block">
                <h2 className="text-lg font-medium text-gray-900">{post.title}</h2>
                <div className="text-sm text-gray-500 mt-1 flex gap-2">
                  <span>{post.author_username}</span>
                  <span>·</span>
                  <span>{formatDate(post.created_at)}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
