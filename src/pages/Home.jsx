import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
}

const cards = [
  {
    index: '01',
    label: 'ABOUT',
    title: '剪辑与影视后期',
    description:
      '专注视频剪辑、影视后期与内容创作，能够独立完成策划、拍摄、剪辑、字幕、调色、音效及基础特效包装。',
  },
  {
    index: '02',
    label: 'PROJECT',
    title: '从需求到成片',
    description:
      '累计完成 40+ 视频订单，覆盖口播短视频、商业广告、产品展示及 AE 特效视频，并保持零差评交付记录。',
    stats: [
      { value: '40+', text: '完成订单' },
      { value: '0', text: '累计差评' },
    ],
  },
  {
    index: '03',
    label: 'CAPABILITY',
    title: '创作工具',
    description:
      '熟悉常用后期工具和 AIGC 工作流，并具备相机及 DJI Action 4 的前期拍摄经验。',
    tags: ['PR', 'AE', 'PS', '剪映', 'AIGC'],
  },
  {
    index: '04',
    label: 'CONTACT',
    title: '保持联系',
    description: '现居广州，可随时到岗，期待参与视频剪辑与影视后期相关创作。',
    contact: true,
  },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <motion.main
      className="home-page"
      variants={stagger}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
    >
      <div className="home-glow" aria-hidden="true" />

      <section className="home-hero" aria-labelledby="home-title">
        <motion.p className="home-year" variants={fadeUp}>
          PORTFOLIO 2026
        </motion.p>
        <motion.h1 id="home-title" variants={fadeUp}>
          梁宇的作品集
        </motion.h1>
        <motion.p className="home-subtitle" variants={fadeUp}>
          Liang Yu
        </motion.p>
        <motion.p className="home-slogan" variants={fadeUp}>
          每一帧，都是故事
        </motion.p>
      </section>

      <motion.section
        className="home-card-grid"
        variants={fadeUp}
        aria-label="梁宇的个人信息"
      >
        {cards.map((card) => (
          <motion.article
            className="home-card"
            key={card.index}
            whileHover={{ y: -5 }}
          >
            <div className="home-card-topline">
              <span>{card.label}</span>
              <span>{card.index}</span>
            </div>
            <h2>{card.title}</h2>
            <p>{card.description}</p>

            {card.stats && (
              <dl className="home-stats">
                {card.stats.map((stat) => (
                  <div key={stat.text}>
                    <dt>{stat.value}</dt>
                    <dd>{stat.text}</dd>
                  </div>
                ))}
              </dl>
            )}

            {card.tags && (
              <ul className="home-tags" aria-label="创作工具">
                {card.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}

            {card.contact && (
              <div className="home-contact">
                <a href="mailto:1828625680@qq.com">
                  <span>邮箱</span>
                  1828625680@qq.com
                </a>
                <a href="tel:13432454096">
                  <span>电话</span>
                  134 3245 4096
                </a>
              </div>
            )}
          </motion.article>
        ))}
      </motion.section>

      <motion.button
        className="home-cta"
        variants={fadeUp}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => navigate('/works')}
      >
        <span aria-hidden="true">▶</span>
        开始观看
      </motion.button>
    </motion.main>
  )
}
