import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, MessageCircle, Mail, GraduationCap, Calendar, Code, Monitor, Smartphone, Cpu } from 'lucide-react'

const infoItems = [
  { icon: <MapPin size={16} />, label: '现居', value: '地球' },
  { icon: <MessageCircle size={16} />, label: 'QQ号', value: '3438771541' },
  { icon: <Mail size={16} />, label: '邮箱', value: '3438771541@qq.com' },
  { icon: <Calendar size={16} />, label: '出生', value: '保密' },
  { icon: <GraduationCap size={16} />, label: '学历', value: '专科在读' },
]

const galleryImages = [
  {
    title: 'Web 前端',
    desc: '构建响应式、交互丰富的现代网页界面',
    icon: <Monitor size={28} />,
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    pattern: 'circles',
  },
  {
    title: 'Java 开发',
    desc: '面向对象设计与跨平台桌面应用开发',
    icon: <Code size={28} />,
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    pattern: 'grid',
  },
  {
    title: '移动应用',
    desc: '从原型设计到跨平台移动端实现',
    icon: <Smartphone size={28} />,
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    pattern: 'dots',
  },
  {
    title: '数码生活',
    desc: '热爱探索新技术，保持对科技的好奇心',
    icon: <Cpu size={28} />,
    gradient: 'linear-gradient(135deg, #10b981, #6366f1)',
    pattern: 'waves',
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">个人经历</div>
          <h2 className="section-title">关于我</h2>
          <p className="section-subtitle">从零开始的软件技术之旅</p>
        </motion.div>

        <div className="about__grid">
          {/* Avatar & Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="about__card"
          >
            <div className="about__avatar-wrapper">
              <div className="about__avatar">
                <svg viewBox="0 0 120 120" fill="none" className="about__avatar-svg">
                  <circle cx="60" cy="60" r="56" stroke="var(--accent)" strokeWidth="0.5" fill="none" />
                  <circle cx="60" cy="44" r="16" fill="var(--accent)" fillOpacity="0.15" stroke="var(--accent)" strokeWidth="0.5" />
                  <ellipse cx="60" cy="88" rx="28" ry="20" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeWidth="0.5" />
                </svg>
                <div className="about__avatar-inner">
                <span className="about__avatar-text">黄</span>
                </div>
              </div>
              <div className="about__avatar-glow" />
            </div>

            <h3 className="about__name">小朋友</h3>
            <p className="about__role">软件技术 · 大一学生</p>
            <p className="about__school">柳州城市职业学院</p>

            <div className="about__info">
              {infoItems.map((item, i) => (
                <div key={i} className="about__info-row">
                  <span className="about__info-icon">{item.icon}</span>
                  <span className="about__info-label">{item.label}</span>
                  <span className="about__info-value">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bio & Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="about__right"
          >
            <div className="about__bio-card">
              <h4 className="about__bio-title">自我评价</h4>
              <p className="about__bio-text">
                你好呀，我现实里是一个小透明，一名数码发烧友，因为Codex才有机会在这里和大家见面。
                如果哪天能有幸和你在现实中邂逅，我就在这里，
                像等你经过马路的川流不息，像下一班车靠站前几秒的宁静，
                像人群里忽然有人回头——不一定是我，但我希望是你。
              </p>
            </div>

            {/* Gallery Cards */}
            <div className="about__gallery">
              {galleryImages.map((img, i) => (
                <motion.div
                  key={img.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="about__gallery-card"
                >
                  <div className="about__gallery-img" style={{ background: img.gradient }}>
                    <div className={"about__gallery-pattern about__gallery-pattern--" + img.pattern} />
                    <div className="about__gallery-icon">
                      {img.icon}
                    </div>
                  </div>
                  <div className="about__gallery-info">
                    <h4 className="about__gallery-title">{img.title}</h4>
                    <p className="about__gallery-desc">{img.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
