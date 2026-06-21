import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Code, Database, Smartphone } from 'lucide-react'

const projects = [
  {
    title: '学生管理系统',
    desc: '基于Java Swing + MySQL开发的完整学生信息管理系统，实现了学生信息的增删改查、课程管理、成绩统计等功能。',
    tags: ['Java', 'MySQL', 'Swing'],
    icon: <Database size={24} />,
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#6366f1',
  },
  {
    title: '个人技术博客',
    desc: '使用HTML5/CSS3/JavaScript构建的响应式个人博客网站，包含文章展示、分类浏览、暗色主题切换等完整前端功能。',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    icon: <Code size={24} />,
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    color: '#06b6d4',
  },
  {
    title: '移动记账助手',
    desc: '基于移动应用开发技术的记账管理Demo，实现了收支记录、数据可视化图表展示、预算提醒等实用功能。',
    tags: ['移动开发', '数据可视化'],
    icon: <Smartphone size={24} />,
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    color: '#f59e0b',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" ref={ref} className="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="section-label">精选项目</div>
          <h2 className="section-title">作品展示</h2>
          <p className="section-subtitle">在学习和实践中沉淀的项目成果</p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="project-card"
            >
              {/* Card Background Pattern */}
              <div className="project-card__bg">
                <div className="project-card__pattern" />
                <div
                  className="project-card__accent"
                  style={{ background: project.gradient, opacity: 0.08 }}
                />
              </div>

              <div className="project-card__header">
                <div
                  className="project-card__icon"
                  style={{ color: project.color, borderColor: `${project.color}33` }}
                >
                  {project.icon}
                </div>
                <div className="project-card__number">0{i + 1}</div>
              </div>

              <h3 className="project-card__title">{project.title}</h3>
              <p className="project-card__desc">{project.desc}</p>

              <div className="project-card__tags">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="project-card__tag"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                      borderColor: `${project.color}25`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="project-card__btn" style={{ color: project.color }}>
                <span>了解更多</span>
                <ExternalLink size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
