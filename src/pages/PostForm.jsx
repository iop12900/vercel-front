import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { postsApi } from "../api";

export default function PostForm({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(mode === "edit");

  useEffect(() => {
    if (mode !== "edit") return;
    postsApi
      .get(id)
      .then((data) => {
        setTitle(data.post.title);
        setContent(data.post.content);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, mode]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "edit") {
        const data = await postsApi.update(id, { title, content });
        navigate(`/posts/${data.post.id}`);
      } else {
        const data = await postsApi.create({ title, content });
        navigate(`/posts/${data.post.id}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="text-center text-gray-500">로딩 중...</div>;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h1 className="text-xl font-semibold mb-4">{mode === "edit" ? "글 수정" : "글 쓰기"}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm text-gray-700 mb-1">제목</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-gray-700 mb-1">내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {error && <div className="text-red-600 text-sm">{error}</div>}

        <div className="flex gap-2 justify-end">
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50">
            취소
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? "저장 중..." : mode === "edit" ? "수정" : "작성"}
          </button>
        </div>
      </form>
    </div>
  );
}
