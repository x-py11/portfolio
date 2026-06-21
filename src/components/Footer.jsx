import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Phone, MapPin, Send, ArrowUp, Github, Twitter } from 'lucide-react'

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="footer" ref={ref} className="footer">
      {/* Background effects */}
      <div className="footer__bg">
        <div className="footer__grid" />
        <div className="footer__orb footer__orb--1" />
        <div className="footer__orb footer__orb--2" />
      </div>

      <div className="container footer__content">
        <div className="footer__main">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="footer__left"
          >
            <div className="section-label">联系方式</div>
            <h2 className="footer__title">
              让我们
              <br />
              <span className="footer__title-accent">一起创造</span>
            </h2>
            <p className="footer__subtitle">
              无论你是对项目感兴趣，还是想交流技术，都欢迎与我联系。
            </p>

            <div className="footer__contacts">
              <a href="mailto:3438771541@qq.com" className="footer__contact-item">
                <span className="footer__contact-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="footer__contact-label">邮箱</span>
                  <span className="footer__contact-value">3438771541@qq.com</span>
                </div>
              </a>
              <a href="tel:175162941xx" className="footer__contact-item">
                <span className="footer__contact-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="footer__contact-label">电话</span>
                  <span className="footer__contact-value">175******XX</span>
                </div>
              </a>
              <div className="footer__contact-item">
                <span className="footer__contact-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="footer__contact-label">地址</span>
                  <span className="footer__contact-value">地球</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="footer__right"
          >
            <div className="footer__form">
              <h3 className="footer__form-title">发送消息</h3>
              <form className="footer__form-body" onSubmit={e => e.preventDefault()}>
                <div className="footer__form-row">
                  <input type="text" placeholder="你的姓名" className="footer__input" />
                  <input type="email" placeholder="你的邮箱" className="footer__input" />
                </div>
                <input type="text" placeholder="主题" className="footer__input" />
                <textarea
                  placeholder="你想说的话..."
                  rows={4}
                  className="footer__input footer__textarea"
                />
                <button type="submit" className="btn btn--primary footer__submit">
                  <Send size={16} />
                  <span>发送消息</span>
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="footer__bottom"
        >
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              &copy; {new Date().getFullYear()} 小朋友 · 保留所有权利
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" title="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className="footer__social-link" title="Twitter">
                <Twitter size={18} />
              </a>
              <a href="mailto:3438771541@qq.com" className="footer__social-link" title="Email">
                <Mail size={18} />
              </a>
            </div>
            <button className="footer__back-top" onClick={scrollToTop} title="回到顶部">
              <ArrowUp size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
