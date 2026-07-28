import { motion } from 'framer-motion'
import './About.css'

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

const sequence = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

const highlights = [
  { value: '40+', label: '商业订单' },
  { value: '0', label: '累计差评' },
  { value: 'TOP 10%', label: '专业排名' },
]

const profileDetails = [
  { label: '年龄', value: '22 岁' },
  { label: '性别', value: '男' },
  { label: '电话', value: '13432454096', href: 'tel:13432454096' },
  { label: '邮箱', value: '1828625680@qq.com', href: 'mailto:1828625680@qq.com' },
]

const capabilities = [
  {
    title: '剪辑能力',
    description:
      '熟练使用 PR、AE、剪映及 PS，可独立完成剪辑、字幕、调色、音效及基础特效包装。',
  },
  {
    title: '前期能力',
    description:
      '具备前期拍摄与摄影基础，使用过相机及 DJI Action 4，掌握基础构图、运镜和素材采集。',
  },
  {
    title: '全流程制作',
    description:
      '能独立完成一条视频的前期策划、拍摄、剪辑，最终实现一条视频的完整呈现。',
  },
  {
    title: 'AIGC',
    description:
      '熟悉主流 AIGC 平台及 ComfyUI 本地化平台，可使用 GPT Image 2、即梦、可灵辅助图片及视频素材创作。',
  },
  {
    title: '运营',
    description:
      '了解抖音、小红书及 B 站等平台的内容形式，具备基础的选题理解、标题封面制作、内容发布及数据观察能力。',
  },
]

const experience = [
  {
    period: '2024.01 — 至今',
    title: '自由视频剪辑与内容交付',
    place: '淘宝视频剪辑接单项目',
    description:
      '独立完成需求沟通、素材整理、剪辑包装、修改迭代与成片交付，覆盖口播短视频、商业广告、产品展示及 AE 特效视频。',
  },
  {
    period: '2023.11 — 2024.02',
    title: '视频后期剪辑 / PPT 视觉设计',
    place: '临沂辉浩设计公司 · 兼职',
    description:
      '参与企业宣传与活动视频制作，负责素材筛选、节奏调整、字幕包装、片头片尾、基础调色及视觉材料交付。',
  },
  {
    period: '2024.09 — 2025.01',
    title: '推文编辑及运营',
    place: '飞云传媒宣传部',
    description:
      '参与 B 站及广东白云学院官方公众号运营，完成文案、排版、封面、活动拍摄和宣传内容制作。',
  },
]

export default function About() {
  return (
    <motion.main
      className="about-page"
      variants={sequence}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
    >
      <div className="about-glow" aria-hidden="true" />

      <section className="about-hero" aria-labelledby="about-title">
        <motion.figure className="portrait-frame" variants={reveal}>
          <div className="portrait-number" aria-hidden="true">
            01
          </div>
          <div className="portrait-window">
            <img src="/images/liang-yu.jpg" alt="梁宇的个人头像" />
          </div>
          <figcaption>
            <span>LIANG YU</span>
            <span>GUANGZHOU · CHINA</span>
          </figcaption>
        </motion.figure>

        <div className="about-intro">
          <motion.p className="about-kicker" variants={reveal}>
            ABOUT / 个人介绍
          </motion.p>
          <motion.h1 id="about-title" variants={reveal}>
            梁宇
          </motion.h1>
          <motion.p className="about-role" variants={reveal}>
            视频剪辑 <span>/</span> 影视后期 <span>/</span> 内容创作
          </motion.p>
          <motion.div className="about-copy" variants={reveal}>
            <p>
              我是一名专注视频剪辑与影视后期的创作者，擅长把零散素材整理为节奏清晰、表达准确的完整作品。
            </p>
            <p>
              从前期策划与拍摄，到剪辑、字幕、调色、音效及基础特效包装，我能够独立推进视频制作全流程，并根据不同平台和内容风格快速调整表达方式。
            </p>
          </motion.div>
          <motion.dl className="profile-details" variants={reveal}>
            {profileDetails.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  {item.href ? <a href={item.href}>{item.value}</a> : item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
          <motion.div className="availability" variants={reveal}>
            <span>广州</span>
            <span>随时到岗</span>
            <span>可连续实习 3 个月以上</span>
          </motion.div>

          <motion.dl className="highlight-grid" variants={reveal}>
            {highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <motion.section
        className="about-section experience-section"
        variants={reveal}
        aria-labelledby="experience-title"
      >
        <div className="section-heading">
          <p>EXPERIENCE</p>
          <h2 id="experience-title">经验轨迹</h2>
        </div>
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.period}>
              <div className="timeline-index">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="timeline-content">
                <p className="timeline-period">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="timeline-place">{item.place}</p>
                <p className="timeline-description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="about-section education-section"
        variants={reveal}
        aria-labelledby="education-title"
      >
        <div className="section-heading">
          <p>EDUCATION</p>
          <h2 id="education-title">教育背景</h2>
        </div>
        <article className="education-panel">
          <div>
            <p className="education-period">2023.09 — 2027.07</p>
            <h3>广东白云学院</h3>
            <p className="education-major">计算机科学与技术 · 本科</p>
          </div>
          <dl className="education-stats">
            <div>
              <dt>GPA</dt>
              <dd>3.39 / 4</dd>
            </div>
            <div>
              <dt>专业排名</dt>
              <dd>前 10%</dd>
            </div>
          </dl>
        </article>
      </motion.section>

      <motion.section
        className="about-section capability-section"
        variants={reveal}
        aria-labelledby="capability-title"
      >
        <div className="section-heading">
          <p>CAPABILITY</p>
          <h2 id="capability-title">能力与工具</h2>
        </div>

        <div className="capability-grid">
          {capabilities.map((item, index) => (
            <article className="capability-card" key={item.title}>
              <span className="capability-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section className="contact-panel" variants={reveal} aria-labelledby="contact-title">
        <div>
          <p className="contact-kicker">LET&apos;S CREATE</p>
          <h2 id="contact-title">期待参与下一次创作</h2>
        </div>
        <div className="contact-links">
          <a href="mailto:1828625680@qq.com">1828625680@qq.com</a>
          <a href="tel:13432454096">134 3245 4096</a>
        </div>
      </motion.section>
    </motion.main>
  )
}
