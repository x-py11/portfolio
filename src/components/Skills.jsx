import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Code2, Coffee, Database, GitBranch, Terminal, Globe } from 'lucide-react'

const skills = [
  {
    title: 'Web前端开发',
    desc: '熟练使用HTML5、CSS3、JavaScript构建响应式网页，能够实现复杂的页面交互效果和暗色主题设计。',
    icon: <Globe size={28} />,
    level: 85,
    color: '#6366f1',
    tags: ['HTML5', 'CSS3', 'JavaScript', '响应式设计'],
  },
  {
    title: 'Java程序设计',
    desc: '掌握Java面向对象编程思想，能够使用Java Swing开发桌面应用，具备良好的编程习惯和代码规范。',
    icon: <Coffee size={28} />,
    level: 80,
    color: '#f59e0b',
    tags: ['Java', '面向对象', 'Swing', '数据结构'],
  },
  {
    title: '数据库管理与应用',
    desc: '熟悉关系型数据库原理，能够编写SQL语句进行数据操作，具备数据库设计和优化意识。',
    icon: <Database size={28} />,
    level: 75,
    color: '#06b6d4',
    tags: ['MySQL', 'SQL', '数据建模', 'ER图'],
  },
  {
    title: '软件工程实践',
    desc: '了解软件开发生命周期和敏捷开发方法论，具备需求分析、系统设计和团队协作的基础能力。',
    icon: <GitBranch size={28} />,
    level: 70,
    color: '#10b981',
    tags: ['需求分析', 'UML', '团队协作', 'Git'],
  },
  {
    title: 'Linux系统基础',
    desc: '掌握Linux操作系统基本命令，熟悉文件系统、权限管理、Shell脚本编写等基础操作。',
    icon: <Terminal size={28} />,
    level: 65,
    color: '#8b5cf6',
    tags: ['Linux', 'Shell', '命令行', '文件系统'],
  },
  {
    title: '移动应用开发',
    desc: '具备移动端应用开发基础知识，能够使用主流框架进行简单的跨平台应用原型设计。',
    icon: <Code2 size={28} />,
    level: 60,
    color: '#ec4899',
    tags: ['移动开发', '跨平台', 'UI设计', '原型设计'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" ref={ref} className="skills">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">个人优势</div>
          <h2 className="section-title">技能栈</h2>
          <p className="section-subtitle">在不断学习中积累的技术能力</p>
        </motion.div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className="skill-card"
              style={{ '--card-accent': skill.color }}
            >
              <div className="skill-card__header">
                <div className="skill-card__icon" style={{ color: skill.color, background: `${skill.color}12` }}>
                  {skill.icon}
                </div>
                <div className="skill-card__level-wrapper">
                  <svg className="skill-card__ring" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="#222" strokeWidth="3" />
                    <motion.circle
                      cx="24" cy="24" r="20" fill="none"
                      stroke={skill.color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 20}
                      initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                      animate={isInView ? { strokeDashoffset: 2 * Math.PI * 20 * (1 - skill.level / 100) } : {}}
                      transition={{ duration: 1.5, delay: 0.4 + i * 0.08, ease: 'easeOut' }}
                      transform="rotate(-90 24 24)"
                    />
                  </svg>
                  <span className="skill-card__level">{skill.level}%</span>
                </div>
              </div>

              <h3 className="skill-card__title">{skill.title}</h3>
              <p className="skill-card__desc">{skill.desc}</p>

              <div className="skill-card__tags">
                {skill.tags.map(tag => (
                  <span key={tag} className="skill-card__tag">{tag}</span>
                ))}
              </div>

              <div className="skill-card__bar">
                <motion.div
                  className="skill-card__bar-fill"
                  style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)` }}
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1, delay: 0.6 + i * 0.08, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
