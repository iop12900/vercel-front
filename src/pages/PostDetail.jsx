import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { postsApi } from '../api';
import { useAuth } from '../auth.jsx';

function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString('ko-KR');
}

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    postsApi
      .get(id)
      .then((data) => setPost(data.post))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleDelete() {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    try {
      await postsApi.remove(id);
      navigate('/');
    } catch (err) {
      alert(`삭제 실패: ${err.message}`);
    }
  }

  if (loading) return <div className="text-center text-gray-500">로딩 중...</div>;
  if (error)
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded">
        오류: {error}
      </div>
    );
  if (!post) return null;

  const isOwner = user && user.id === post.author_id;

  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h1 className="text-2xl font-bold text-gray-900">{post.title}</h1>

      <div className="text-sm text-gray-500 mt-2 flex items-center gap-2">
        <span>{post.author_username}</span>
        <span>·</span>
        <span>{formatDate(post.created_at)}</span>
        {post.updated_at !== post.created_at && (
          <span className="text-gray-400">(수정됨)</span>
        )}
      </div>

      <div className="mt-6 whitespace-pre-wrap text-gray-800 leading-relaxed">
        {post.content}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Link to="/" className="text-blue-600 hover:underline text-sm">
          ← 목록으로
        </Link>
        {isOwner && (
          <div className="flex gap-2">
            <Link
              to={`/posts/${post.id}/edit`}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm hover:bg-gray-50"
            >
              수정
            </Link>
            <button
              onClick={handleDelete}
              className="px-3 py-1.5 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              삭제
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
