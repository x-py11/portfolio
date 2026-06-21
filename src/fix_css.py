# -*- coding: utf-8 -*-
import re, os

path = r"D:\codexGZ\个人网站\portfolio\src\index.css"
with open(path, "r", encoding="utf-8") as f:
    content = f.read()

start_marker = "  /* ===== About Section ===== */"
end_marker = "  /* ===== Projects Section ===== */"
start = content.find(start_marker)
end = content.find(end_marker, start)

if start == -1 or end == -1:
    print("Could not find markers")
    exit(1)

new_about_css = """  /* ===== About Section ===== */
  .about {
    padding: 140px 0;
    position: relative;
    background: var(--bg-secondary);
  }
  
  .about__grid {
    display: grid;
    grid-template-columns: 380px 1fr;
    gap: 60px;
    margin-top: 60px;
  }
  
  .about__card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 40px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    height: fit-content;
  }
  
  .about__avatar-wrapper {
    position: relative;
    margin-bottom: 24px;
  }
  
  .about__avatar {
    width: 140px;
    height: 140px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .about__avatar-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    animation: avatar-rotate 20s linear infinite;
  }
  @keyframes avatar-rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  .about__avatar-inner {
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), #4f46e5);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    z-index: 1;
  }
  
  .about__avatar-text {
    font-size: 32px;
    font-weight: 700;
    color: #fff;
    letter-spacing: -1px;
  }
  
  .about__avatar-glow {
    position: absolute;
    inset: -20px;
    background: radial-gradient(circle, var(--accent-glow), transparent 70%);
    border-radius: 50%;
    z-index: -1;
  }
  
  .about__name {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 4px;
  }
  
  .about__role {
    font-size: 14px;
    color: var(--accent);
    margin-bottom: 4px;
  }
  
  .about__school {
    font-size: 13px;
    color: var(--text-tertiary);
    margin-bottom: 24px;
  }
  
  .about__info {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
    border-top: 1px solid var(--border);
    padding-top: 20px;
  }
  
  .about__info-row {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
  }
  .about__info-icon {
    color: var(--accent);
    width: 16px;
    flex-shrink: 0;
  }
  .about__info-label {
    color: var(--text-tertiary);
    min-width: 48px;
  }
  .about__info-value {
    color: var(--text-secondary);
  }
  
  /* Bio & Gallery */
  .about__right {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }
  
  .about__bio-card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 32px;
  }
  
  .about__bio-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 14px;
    color: var(--text-primary);
  }
  
  .about__bio-text {
    font-size: 15px;
    color: var(--text-secondary);
    line-height: 1.8;
  }
  
  /* Gallery */
  .about__gallery {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .about__gallery-card {
    background: var(--card-bg);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    overflow: hidden;
    transition: all 0.3s ease;
  }
  .about__gallery-card:hover {
    transform: translateY(-4px);
    border-color: rgba(255,255,255,0.1);
  }
  
  .about__gallery-img {
    position: relative;
    height: 160px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  
  .about__gallery-pattern {
    position: absolute;
    inset: 0;
    opacity: 0.15;
  }
  
  .about__gallery-pattern--circles {
    background: radial-gradient(circle at 20% 30%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #fff 1px, transparent 1px);
    background-size: 40px 40px, 30px 30px;
  }
  .about__gallery-pattern--grid {
    background-image: linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  .about__gallery-pattern--dots {
    background: radial-gradient(circle, #fff 1px, transparent 1px);
    background-size: 20px 20px;
  }
  .about__gallery-pattern--waves {
    background: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 11px);
  }
  
  .about__gallery-icon {
    position: relative;
    z-index: 1;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: rgba(0,0,0,0.3);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
  }
  
  .about__gallery-info {
    padding: 16px 18px 18px;
  }
  
  .about__gallery-title {
    font-size: 15px;
    font-weight: 600;
    margin-bottom: 4px;
  }
  
  .about__gallery-desc {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.5;
  }
  
  @media (max-width: 1024px) {
    .about__grid { grid-template-columns: 1fr; }
    .about__card { max-width: 380px; margin: 0 auto; }
  }
  @media (max-width: 600px) {
    .about__gallery { grid-template-columns: 1fr; }
  }
  
"""

content = content[:start] + new_about_css + content[end:]

with open(path, "w", encoding="utf-8") as f:
    f.write(content)

print(f"OK: replaced from char {start} to {end}, file re-written")
