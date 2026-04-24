import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="text-lg font-bold text-gray-900">
          📋 게시판
        </Link>

        <div className="flex items-center gap-3 text-sm">
          {user ? (
            <>
              <span className="text-gray-600">
                <span className="font-medium text-gray-900">{user.username}</span> 님
              </span>
              <Link
                to="/posts/new"
                className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                글쓰기
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50"
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-700 hover:text-gray-900">
                로그인
              </Link>
              <Link
                to="/register"
                className="px-3 py-1.5 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                회원가입
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
