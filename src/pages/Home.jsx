import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Home() {
  const navigate = useNavigate()

  return (
    <motion.main
      variants={stagger}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 40px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ambient light effect */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '600px',
          background:
            'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        variants={fadeUp}
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '0.7rem',
          letterSpacing: '0.4em',
          color: 'var(--gold)',
          marginBottom: 20,
        }}
      >
        PORTFOLIO 2024
      </motion.div>

      <motion.h1
        variants={fadeUp}
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 'clamp(2rem, 6vw, 4.5rem)',
          fontWeight: 900,
          letterSpacing: '0.06em',
          textAlign: 'center',
          lineHeight: 1.1,
        }}
      >
        CINEASTE
      </motion.h1>

      <motion.div
        variants={fadeUp}
        style={{
          fontFamily: "'Noto Serif SC', serif",
          fontSize: 'clamp(1.2rem, 3vw, 2.2rem)',
          fontWeight: 400,
          color: 'var(--text-secondary)',
          letterSpacing: '0.3em',
          marginTop: 6,
          marginBottom: 40,
        }}
      >
        影 匠
      </motion.div>

      <motion.p
        variants={fadeUp}
        style={{
          fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)',
          color: 'var(--text-secondary)',
          letterSpacing: '0.15em',
          marginBottom: 60,
          textAlign: 'center',
          fontWeight: 300,
        }}
      >
        每一帧，都是故事
      </motion.p>

      {/* cards */}
      <motion.div
        variants={fadeUp}
        style={{
          display: 'flex',
          gap: 24,
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: 60,
        }}
      >
        {/* intro card */}
        <motion.div
          whileHover={{ y: -4 }}
          style={{
            width: 300,
            padding: 32,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            backdropFilter: 'blur(12px)',
            cursor: 'default',
            transition: 'border-color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-gold)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          <div
            style={{
              fontFamily: "'Noto Serif SC', serif",
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              color: 'var(--gold)',
              marginBottom: 16,
            }}
          >
            关于
          </div>
          <h3
            style={{
              fontFamily: "'Noto Serif SC', serif",
              fontSize: '1.4rem',
              fontWeight: 700,
              marginBottom: 14,
              color: 'var(--text-primary)',
            }}
          >
            个人介绍
          </h3>
          <p
            style={{
              fontSize: '0.88rem',
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
              fontWeight: 300,
            }}
          >
            独立剪辑师，专注于影视后期制作。
            从商业广告到独立电影，每一帧都追求极致的光影与节奏。
            多年的行业经验，让每个故事找到最合适的视觉语言。
          </p>
        </motion.div>

        {/* contact card */}
        <motion.div
          whileHover={{ y: -4 }}
          style={{
            width: 300,
            padding: 32,
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            backdropFilter: 'blur(12px)',
            cursor: 'default',
            transition: 'border-color 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-gold)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)'
          }}
        >
          <div
            style={{
              fontFamily: "'Noto Serif SC', serif",
              fontSize: '0.65rem',
              letterSpacing: '0.3em',
              color: 'var(--gold)',
              marginBottom: 16,
            }}
          >
            联络
          </div>
          <h3
            style={{
              fontFamily: "'Noto Serif SC', serif",
              fontSize: '1.4rem',
              fontWeight: 700,
              marginBottom: 14,
              color: 'var(--text-primary)',
            }}
          >
            联系我
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>✉</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 300 }}>
                hello@cineaste.com
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>✦</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 300 }}>
                WeChat: CINEASTE_2024
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* CTA button */}
      <motion.button
        variants={fadeIn}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/works')}
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: '0.85rem',
          fontWeight: 600,
          letterSpacing: '0.15em',
          padding: '16px 48px',
          background: 'transparent',
          color: 'var(--gold)',
          border: '1px solid var(--gold)',
          borderRadius: 50,
          cursor: 'pointer',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(201, 168, 76, 0.08)'
          e.currentTarget.style.boxShadow = '0 0 30px rgba(201, 168, 76, 0.15)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent'
          e.currentTarget.style.boxShadow = 'none'
        }}
      >
        <span style={{ marginRight: 8 }}>▶</span>
        开始观看
      </motion.button>
    </motion.main>
  )
}
