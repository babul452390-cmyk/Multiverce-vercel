import { useState } from 'react';
import { Image as ImageIcon, X, Sparkles, BarChart3, Plus, Loader2, Wand2 } from 'lucide-react';
import Avatar from './Avatar';
import { useApp } from '../context/AppContext';
import { getColor } from '../data/colors';
import { generateCaptions, generateHashtags, rewriteText } from '../utils/ai';

const mediaColors = ['blue', 'purple', 'teal', 'coral', 'pink', 'amber'];
const FREE_CHAR_LIMIT = 280;

export default function Composer() {
  const { addPost, currentUser, isPremium, featureFlags } = useApp();
  const [text, setText] = useState('');
  const [mediaPreview, setMediaPreview] = useState(null);
  const [showPoll, setShowPoll] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiCaptions, setAiCaptions] = useState([]);
  const [aiHashtags, setAiHashtags] = useState([]);
  const [aiError, setAiError] = useState('');

  const overLimit = !isPremium && text.length > FREE_CHAR_LIMIT;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (overLimit) return;
    if (showPoll) {
      const validOptions = pollOptions.map((o) => o.trim()).filter(Boolean);
      if (!pollQuestion.trim() || validOptions.length < 2) return;
      addPost(pollQuestion.trim(), null, { question: pollQuestion.trim(), options: validOptions });
      setPollQuestion('');
      setPollOptions(['', '']);
      setShowPoll(false);
      return;
    }
    if (!text.trim() && !mediaPreview) return;
    addPost(text.trim(), mediaPreview);
    setText('');
    setMediaPreview(null);
    setAiCaptions([]);
    setAiHashtags([]);
  };

  const attachMedia = () => {
    const color = mediaColors[Math.floor(Math.random() * mediaColors.length)];
    setMediaPreview({ kind: 'image', color, icon: 'Image' });
  };

  const runAiCaptions = async () => {
    if (!aiTopic.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const caps = await generateCaptions(aiTopic.trim());
      setAiCaptions(caps);
    } catch {
      setAiError('AI ক্যাপশন তৈরি করা যায়নি। আবার চেষ্টা করো।');
    } finally {
      setAiLoading(false);
    }
  };

  const runAiHashtags = async () => {
    if (!text.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const tags = await generateHashtags(text.trim());
      setAiHashtags(tags);
    } catch {
      setAiError('হ্যাশট্যাগ তৈরি করা যায়নি। আবার চেষ্টা করো।');
    } finally {
      setAiLoading(false);
    }
  };

  const runAiRewrite = async (tone) => {
    if (!text.trim()) return;
    setAiLoading(true);
    setAiError('');
    try {
      const rewritten = await rewriteText(text.trim(), tone);
      setText(rewritten);
    } catch {
      setAiError('রিরাইট করা যায়নি। আবার চেষ্টা করো।');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-soft)',
        borderRadius: 'var(--radius-lg)',
        padding: 14,
      }}
    >
      <div style={{ display: 'flex', gap: 10 }}>
        <Avatar user={currentUser} size={38} />
        <div style={{ flex: 1 }}>
          {showPoll ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="তোমার প্রশ্ন লেখো..."
                style={{
                  border: '1px solid var(--border-soft)',
                  borderRadius: 'var(--radius-md)',
                  padding: '8px 12px',
                  fontSize: 14,
                  background: 'var(--bg-base)',
                  color: 'var(--text-primary)',
                }}
              />
              {pollOptions.map((opt, i) => (
                <input
                  key={i}
                  value={opt}
                  onChange={(e) =>
                    setPollOptions((prev) => prev.map((o, idx) => (idx === i ? e.target.value : o)))
                  }
                  placeholder={`অপশন ${i + 1}`}
                  style={{
                    border: '1px solid var(--border-soft)',
                    borderRadius: 'var(--radius-md)',
                    padding: '8px 12px',
                    fontSize: 13,
                    background: 'var(--bg-base)',
                    color: 'var(--text-primary)',
                  }}
                />
              ))}
              {pollOptions.length < 4 && (
                <button
                  type="button"
                  onClick={() => setPollOptions((prev) => [...prev, ''])}
                  style={{
                    alignSelf: 'flex-start',
                    background: 'transparent',
                    border: 'none',
                    color: getColor('purple', 'base'),
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: 0,
                  }}
                >
                  <Plus size={14} /> আরেকটা অপশন
                </button>
              )}
            </div>
          ) : (
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`তোমার মনে কি চলছে, ${currentUser.name.split(' ')[0]}?`}
              rows={1}
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                resize: 'none',
                fontSize: 14,
                fontFamily: 'inherit',
                background: 'transparent',
                color: 'var(--text-primary)',
                paddingTop: 8,
              }}
              onInput={(e) => {
                e.target.style.height = 'auto';
                e.target.style.height = e.target.scrollHeight + 'px';
              }}
            />
          )}
        </div>
      </div>

      {!isPremium && !showPoll && text.length > 0 && (
        <p
          style={{
            fontSize: 11,
            textAlign: 'right',
            margin: '4px 0 0',
            color: overLimit ? getColor('coral', 'base') : 'var(--text-tertiary)',
          }}
        >
          {text.length}/{FREE_CHAR_LIMIT} {overLimit && '— Premium নিলে আনলিমিটেড লেখা যায়'}
        </p>
      )}

      {mediaPreview && (
        <div
          style={{
            position: 'relative',
            marginTop: 10,
            height: 140,
            borderRadius: 'var(--radius-md)',
            background: getColor(mediaPreview.color, 'light'),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ImageIcon size={28} color={getColor(mediaPreview.color, 'deep')} />
          <button
            type="button"
            onClick={() => setMediaPreview(null)}
            aria-label="ছবি বাতিল করো"
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
              width: 26,
              height: 26,
              borderRadius: '50%',
              border: 'none',
              background: 'rgba(0,0,0,0.5)',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        </div>
      )}

      {showAiPanel && (
        <div
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 'var(--radius-md)',
            background: getColor('purple', 'light'),
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={14} color={getColor('purple', 'deep')} />
            <span style={{ fontSize: 12.5, fontWeight: 700, color: getColor('purple', 'deep') }}>
              AI সহায়ক
            </span>
          </div>

          <div style={{ display: 'flex', gap: 6 }}>
            <input
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder="বিষয় লেখো, যেমন: সমুদ্র সৈকতে ছুটি"
              style={{
                flex: 1,
                border: '1px solid var(--border-soft)',
                borderRadius: 'var(--radius-pill)',
                padding: '7px 12px',
                fontSize: 12.5,
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            />
            <button
              type="button"
              onClick={runAiCaptions}
              disabled={aiLoading}
              style={{
                background: getColor('purple', 'base'),
                color: 'white',
                border: 'none',
                borderRadius: 'var(--radius-pill)',
                padding: '7px 14px',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              {aiLoading ? <Loader2 size={13} className="mv-spin" /> : <Wand2 size={13} />}
              ক্যাপশন
            </button>
          </div>

          {aiCaptions.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {aiCaptions.map((cap, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setText(cap)}
                  style={{
                    textAlign: 'left',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-soft)',
                    borderRadius: 'var(--radius-md)',
                    padding: '8px 10px',
                    fontSize: 12.5,
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                  }}
                >
                  {cap}
                </button>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={runAiHashtags}
              disabled={aiLoading || !text.trim()}
              style={smallAiBtnStyle}
            >
              # হ্যাশট্যাগ সাজেস্ট করো
            </button>
            <button type="button" onClick={() => runAiRewrite('playful')} disabled={aiLoading || !text.trim()} style={smallAiBtnStyle}>
              মজাদার করে লেখো
            </button>
            <button type="button" onClick={() => runAiRewrite('formal')} disabled={aiLoading || !text.trim()} style={smallAiBtnStyle}>
              ফরমাল করে লেখো
            </button>
            <button type="button" onClick={() => runAiRewrite('short')} disabled={aiLoading || !text.trim()} style={smallAiBtnStyle}>
              সংক্ষিপ্ত করো
            </button>
          </div>

          {aiHashtags.length > 0 && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {aiHashtags.map((tag, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setText((t) => (t ? t + ' ' + tag : tag))}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-soft)',
                    borderRadius: 'var(--radius-pill)',
                    padding: '5px 10px',
                    fontSize: 11.5,
                    color: getColor('purple', 'deep'),
                    cursor: 'pointer',
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}

          {aiError && <p style={{ fontSize: 11.5, color: getColor('coral', 'base'), margin: 0 }}>{aiError}</p>}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 10,
          paddingTop: 10,
          borderTop: '1px solid var(--border-soft)',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button type="button" onClick={attachMedia} style={pillBtnStyle('teal')}>
            <ImageIcon size={16} />
            ছবি
          </button>
          {featureFlags.polls && (
            <button
              type="button"
              onClick={() => setShowPoll((s) => !s)}
              style={pillBtnStyle(showPoll ? 'coral' : 'amber')}
            >
              <BarChart3 size={16} />
              {showPoll ? 'পোল বাতিল' : 'পোল'}
            </button>
          )}
          {featureFlags.aiTools && (
            <button
              type="button"
              onClick={() => setShowAiPanel((s) => !s)}
              style={pillBtnStyle('purple')}
            >
              <Sparkles size={16} />
              AI সহায়ক
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={overLimit}
          style={{
            background: getColor('purple', 'base'),
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '8px 20px',
            fontSize: 13,
            fontWeight: 700,
            cursor: overLimit ? 'default' : 'pointer',
            opacity: overLimit ? 0.5 : 1,
          }}
        >
          পোস্ট করো
        </button>
      </div>

      <style>{`
        .mv-spin { animation: mv-spin 0.8s linear infinite; }
        @keyframes mv-spin { to { transform: rotate(360deg); } }
      `}</style>
    </form>
  );
}

const pillBtnStyle = (color) => ({
  background: getColor(color, 'light'),
  color: getColor(color, 'deep'),
  border: 'none',
  borderRadius: 'var(--radius-pill)',
  padding: '7px 12px',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: 6,
});

const smallAiBtnStyle = {
  background: 'var(--bg-surface)',
  border: '1px solid var(--border-soft)',
  borderRadius: 'var(--radius-pill)',
  padding: '6px 10px',
  fontSize: 11.5,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  cursor: 'pointer',
};
