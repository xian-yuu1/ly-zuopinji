import { useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { works } from '../data/works'
import './Works.css'

export default function Works() {
  const containerRef = useRef(null)
  const [selectedWork, setSelectedWork] = useState(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-65%'])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* top label */}
      <div
        style={{
          position: 'fixed',
          top: 80,
          left: 0,
          right: 0,
          zIndex: 10,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: 'var(--gold)',
          }}
        >
          REEL
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            fontFamily: "'Noto Serif SC', serif",
            fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            fontWeight: 700,
            letterSpacing: '0.1em',
            marginTop: 4,
          }}
        >
          作品集
        </motion.h1>
      </div>

      {/* horizontal scroll section */}
      <section
        ref={containerRef}
        style={{
          height: '400vh',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: '100vh',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <motion.div
            style={{
              x,
              display: 'flex',
              gap: 40,
              padding: '0 80px',
              willChange: 'transform',
            }}
          >
            {works.map((work, index) => (
              <motion.div
                key={work.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.1 * index + 0.5,
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  scale: 1.035,
                  transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
                }}
                onClick={() => setSelectedWork(work)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setSelectedWork(work)
                  }
                }}
                className="work-card"
                role="button"
                tabIndex={0}
                aria-label={`播放作品：${work.title}`}
                style={{
                  width: 'clamp(260px, 30vw, 420px)',
                  flexShrink: 0,
                  position: 'relative',
                  cursor: 'pointer',
                }}
              >
                {/* thumbnail */}
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '16 / 9',
                    borderRadius: 12,
                    overflow: 'hidden',
                    background: 'linear-gradient(145deg, #1A1A1A, #0F0F0F)',
                    border: '1px solid var(--border)',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'border-color 0.3s ease',
                  }}
                  className="work-thumb"
                >
                  {work.cover && (
                    <img
                      src={work.cover}
                      alt={work.title}
                      referrerPolicy="no-referrer"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        position: 'absolute',
                        inset: 0,
                      }}
                    />
                  )}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.6) 100%)',
                      zIndex: 1,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: '50%',
                        border: '2px solid rgba(255,255,255,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.1rem',
                        color: 'rgba(255,255,255,0.8)',
                        backdropFilter: 'blur(4px)',
                        transition: 'all 0.3s ease',
                      }}
                      className="play-btn"
                    >
                      ▶
                    </div>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 12,
                      right: 12,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.7rem',
                      color: 'rgba(255,255,255,0.8)',
                      letterSpacing: '0.05em',
                      zIndex: 2,
                      background: 'rgba(0,0,0,0.5)',
                      padding: '2px 8px',
                      borderRadius: 4,
                    }}
                  >
                    {work.duration}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      left: 12,
                      fontFamily: "'Cinzel', serif",
                      fontSize: '0.65rem',
                      color: 'var(--gold)',
                      letterSpacing: '0.1em',
                      zIndex: 2,
                    }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </div>
                </div>

                {/* info */}
                <div style={{ padding: '14px 4px 0' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Noto Serif SC', serif",
                        fontSize: '1.1rem',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                      }}
                    >
                      {work.title}
                    </h3>
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.7rem',
                        color: 'var(--text-muted)',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {work.year}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 300,
                      lineHeight: 1.6,
                    }}
                  >
                    {work.description}
                  </p>
                  <span
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '0.65rem',
                      color: 'var(--gold)',
                      letterSpacing: '0.1em',
                      marginTop: 8,
                      display: 'inline-block',
                      opacity: 0.7,
                    }}
                  >
                    {work.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        style={{
          position: 'fixed',
          bottom: 32,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.65rem',
            letterSpacing: '0.15em',
            color: 'var(--text-muted)',
            marginBottom: 8,
          }}
        >
          向下滚动浏览
        </div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}
        >
          ↓
        </motion.div>
      </motion.div>

      <section className="works-outro" aria-labelledby="more-works-title">
        <motion.article
          className="private-works-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="private-works-copy">
            <p className="outro-label">PRIVATE PROJECTS</p>
            <h2 id="more-works-title">更多项目作品</h2>
            <p>
              部分口播视频、信息流剪辑、PPT 视觉设计等客户项目涉及隐私与商业信息，不便在公开平台发布，已统一整理至网盘供作品审核与交流。
            </p>
            <ul aria-label="网盘作品类型">
              <li>口播剪辑</li>
              <li>信息流视频</li>
              <li>PPT 视觉设计</li>
              <li>商业项目</li>
            </ul>
          </div>

          <div className="private-works-action">
            <span>提取码</span>
            <strong>kmhq</strong>
            <a
              href="https://pan.baidu.com/s/1Nx8tYa6s39M_-AIn_I5iew?pwd=kmhq"
              target="_blank"
              rel="noreferrer"
            >
              查看网盘作品
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </motion.article>

        <motion.div
          className="works-thanks"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <p className="outro-label">THANK YOU</p>
          <h2>感谢观看</h2>
          <p>想进一步了解我的经历、能力与联系方式？</p>
          <Link to="/about">
            前往关于页面
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </section>
      {/* video modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              background: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 40,
            }}
            onClick={() => setSelectedWork(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                width: '100%',
                maxWidth: 960,
                background: 'var(--bg-secondary)',
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid var(--border)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  background: '#000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {selectedWork.cover && (
                  <img
                    src={selectedWork.cover}
                    alt=""
                    referrerPolicy="no-referrer"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      opacity: selectedWork.videoUrl ? 0.5 : 1,
                      transition: 'opacity 0.6s ease',
                    }}
                  />
                )}
                {selectedWork.videoUrl ? (
                  <iframe
                    src={selectedWork.videoUrl}
                    title={selectedWork.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none',
                      position: 'relative',
                      zIndex: 1,
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    sandbox="allow-scripts allow-same-origin allow-presentation"
                  />
                ) : (
                  <div
                    style={{
                      position: 'relative',
                      zIndex: 1,
                      textAlign: 'center',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.85rem',
                        color: 'var(--text-muted)',
                        letterSpacing: '0.1em',
                      }}
                    >
                      请在 data/works.js 中填入 {selectedWork.title} 的 videoUrl
                    </p>
                  </div>
                )}
              </div>
              <div
                style={{
                  padding: '20px 28px 24px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: "'Noto Serif SC', serif",
                      fontSize: '1.3rem',
                      fontWeight: 700,
                      marginBottom: 4,
                    }}
                  >
                    {selectedWork.title}
                  </h2>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 300,
                    }}
                  >
                    {selectedWork.category} · {selectedWork.year} · {selectedWork.duration}
                  </p>
                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-secondary)',
                      fontWeight: 300,
                      marginTop: 10,
                      lineHeight: 1.7,
                    }}
                  >
                    {selectedWork.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedWork(null)}
                  style={{
                    background: 'none',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    borderRadius: 8,
                    width: 36,
                    height: 36,
                    fontSize: '1rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--text-muted)'
                    e.currentTarget.style.color = 'var(--text-primary)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                  }}
                >
                  ✕
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
