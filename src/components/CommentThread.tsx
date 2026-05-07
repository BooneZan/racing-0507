import { type FormEvent, useEffect, useMemo, useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';

export interface ThreadCommentSeed {
  id?: string;
  user: string;
  avatar?: string;
  role?: string;
  text: string;
  time?: string;
  likes?: number;
}

interface ThreadComment extends Required<Omit<ThreadCommentSeed, 'id' | 'role'>> {
  id: string;
  role?: string;
}

interface CommentThreadProps {
  contentId: string;
  title?: string;
  placeholder?: string;
  initialComments?: ThreadCommentSeed[];
  displayCount?: number;
  onCommentAdded?: () => void;
}

const currentUser = {
  user: 'Aiboo Racing',
  avatar: 'https://api.dicebear.com/8.x/avataaars/svg?seed=AibooRacing',
  role: '我',
};

function normalizeComments(contentId: string, seeds: ThreadCommentSeed[] = []): ThreadComment[] {
  return seeds.map((comment, index) => ({
    id: comment.id || `${contentId}-seed-${index}`,
    user: comment.user,
    avatar: comment.avatar || `https://api.dicebear.com/8.x/avataaars/svg?seed=${encodeURIComponent(comment.user)}`,
    role: comment.role,
    text: comment.text,
    time: comment.time || (index === 0 ? '12分钟前' : '刚刚'),
    likes: comment.likes ?? Math.max(2, 18 - index * 5),
  }));
}

function readStoredComments(contentId: string, initialComments: ThreadCommentSeed[]) {
  if (typeof window === 'undefined') return normalizeComments(contentId, initialComments);

  try {
    const stored = window.localStorage.getItem(`intake-comments-${contentId}`);
    if (stored) return JSON.parse(stored) as ThreadComment[];
  } catch {
    // 本地原型里忽略损坏缓存，回落到种子评论。
  }

  return normalizeComments(contentId, initialComments);
}

function readStoredLikes(contentId: string) {
  if (typeof window === 'undefined') return [] as string[];

  try {
    const stored = window.localStorage.getItem(`intake-comment-likes-${contentId}`);
    return stored ? JSON.parse(stored) as string[] : [];
  } catch {
    return [];
  }
}

export default function CommentThread({
  contentId,
  title = '评论',
  placeholder = '写一句你的看法',
  initialComments = [],
  displayCount,
  onCommentAdded,
}: CommentThreadProps) {
  const storageKey = useMemo(() => `intake-comments-${contentId}`, [contentId]);
  const likeStorageKey = useMemo(() => `intake-comment-likes-${contentId}`, [contentId]);
  const [comments, setComments] = useState<ThreadComment[]>(() => readStoredComments(contentId, initialComments));
  const [likedCommentIds, setLikedCommentIds] = useState<string[]>(() => readStoredLikes(contentId));
  const [draft, setDraft] = useState('');

  useEffect(() => {
    setComments(readStoredComments(contentId, initialComments));
    setLikedCommentIds(readStoredLikes(contentId));
    setDraft('');
  }, [contentId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(comments));
    } catch {
      // localStorage 不可用时仍然保持当前页面内交互。
    }
  }, [comments, storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(likeStorageKey, JSON.stringify(likedCommentIds));
    } catch {
      // localStorage 不可用时仍然保持当前页面内交互。
    }
  }, [likedCommentIds, likeStorageKey]);

  const submitComment = (event: FormEvent) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;

    const nextComment: ThreadComment = {
      id: `${contentId}-local-${Date.now()}`,
      ...currentUser,
      text: value,
      time: '刚刚',
      likes: 0,
    };

    setComments(previous => [nextComment, ...previous]);
    setDraft('');
    onCommentAdded?.();
  };

  const toggleCommentLike = (commentId: string) => {
    const isLiked = likedCommentIds.includes(commentId);
    setLikedCommentIds(previous => (
      isLiked ? previous.filter(id => id !== commentId) : [...previous, commentId]
    ));
    setComments(previous => previous.map(comment => (
      comment.id === commentId
        ? { ...comment, likes: Math.max(0, comment.likes + (isLiked ? -1 : 1)) }
        : comment
    )));
  };

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-racing-red" />
          <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">{title}</h4>
        </div>
        <span className="text-[10px] font-black text-slate-400">{displayCount ?? comments.length} 条</span>
      </div>

      <form onSubmit={submitComment} className="rounded-[1.5rem] bg-white border border-slate-100 p-3 flex items-center gap-2 shadow-sm">
        <img src={currentUser.avatar} alt="" className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-100 flex-none" />
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 bg-transparent px-1 text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-300"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center active:scale-95 disabled:bg-slate-200 disabled:text-slate-400"
          aria-label="发布评论"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      <div className="space-y-3">
        {comments.map(comment => {
          const liked = likedCommentIds.includes(comment.id);

          return (
            <div key={comment.id} className="rounded-[1.5rem] bg-white border border-slate-100 p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <img src={comment.avatar} alt="" className="w-9 h-9 rounded-2xl bg-slate-100 border border-slate-100 flex-none" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <p className="text-[10px] font-black text-slate-900 truncate">{comment.user}</p>
                    {comment.role && (
                      <span className="px-1.5 py-0.5 rounded-md bg-racing-red/5 text-[8px] font-black text-racing-red border border-racing-red/10">
                        {comment.role}
                      </span>
                    )}
                    <span className="text-[8px] font-bold text-slate-300 flex-none">{comment.time}</span>
                  </div>
                  <p className="text-[12px] font-bold text-slate-500 leading-relaxed mt-2">{comment.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleCommentLike(comment.id)}
                  className={`min-w-10 rounded-xl px-2 py-2 flex flex-col items-center gap-1 border active:scale-95 ${liked ? 'bg-racing-red/5 border-racing-red/10 text-racing-red' : 'bg-slate-50 border-slate-100 text-slate-400'}`}
                  aria-label="点赞评论"
                >
                  <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-racing-red/20' : ''}`} />
                  <span className="text-[9px] font-black mono-data">{comment.likes}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
