import { motion } from 'framer-motion'
import './IntroScreen.css'

export default function IntroScreen() {
  return (
    <motion.div
      className="intro-screen"
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{
        clipPath: 'inset(0 0 100% 0)',
        transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
      }}
      role="status"
      aria-label="正在打开梁宇的个人作品集"
    >
      <div className="intro-frame" aria-hidden="true">
        <span>01</span>
        <span>PORTFOLIO</span>
        <span>2026</span>
      </div>

      <motion.div
        className="intro-content"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.6em' }}
          animate={{ opacity: 1, letterSpacing: '0.32em' }}
          transition={{ delay: 0.15, duration: 0.7 }}
        >
          LIANG YU
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          欢迎来到我的作品集
        </motion.h1>
        <motion.div
          className="intro-line"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.35, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="intro-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.45 }}
        >
          视频剪辑 · 影视后期 · 内容创作
        </motion.span>
      </motion.div>
    </motion.div>
  )
}
