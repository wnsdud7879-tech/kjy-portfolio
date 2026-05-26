import { useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const sections = [
    { id: 'home', label: '자기소개', icon: '👤' },
    { id: 'skills', label: '사용 도구', icon: '🛠️' },
    { id: 'projects', label: '프로젝트', icon: '📁' },
    { id: 'awards', label: '수상 이력', icon: '🏆' },
    { id: 'hobbies', label: '취미', icon: '🎮' }
  ]

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="section-content">
            <h1>안녕하세요!</h1>
            <div className="intro-card">
              <h2>권준영</h2>
              <p className="subtitle">Gwon Junyeong</p>
              <div className="info-grid">
                <div className="info-item">
                  <span className="label">대학</span>
                  <span className="value">한양대학교 ERICA</span>
                </div>
                <div className="info-item">
                  <span className="label">학과</span>
                  <span className="value">기계공학과</span>
                </div>
                <div className="info-item">
                  <span className="label">학년</span>
                  <span className="value">4학년</span>
                </div>
              </div>
              <p className="bio">
                기계공학을 전공하며 기계 설비 및 설계 직무를 꿈꾸는 엔지니어.
              </p>
            </div>
          </div>
        )

      case 'skills':
        return (
          <div className="section-content">
            <h1>사용 가능한 도구</h1>
            <div className="skills-grid">
              <div className="skill-card">
                <div className="skill-icon">🖥️</div>
                <h3>CATIA</h3>
                <p>3D CAD 설계 및 모델링</p>
              </div>
              <div className="skill-card">
                <div className="skill-icon">🐍</div>
                <h3>Python</h3>
                <p>데이터 분석 및 프로그래밍</p>
              </div>
              <div className="skill-card">
                <div className="skill-icon">⚙️</div>
                <h3>ANSYS</h3>
                <p>FEA 및 구조 해석</p>
              </div>
            </div>
          </div>
        )

      case 'projects':
        return (
          <div className="section-content">
            <h1>프로젝트</h1>
            <div className="projects-list">
              <div className="project-card">
                <div className="project-header">
                  <h3>기계캡스톤디자인</h3>
                  <span className="role-badge">팀원</span>
                </div>
                <p className="project-description">
                  팀원으로서 기계 분야의 종합적인 설계 및 구현 프로젝트에 참여했습니다.
                </p>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <h3>유체 베어링 설계 및 실험</h3>
                  <span className="role-badge leader">팀장</span>
                </div>
                <p className="project-description">
                  기계설계 과목에서 유체 베어링의 설계 및 실험을 팀장으로서 주도했습니다. 
                  시뮬레이션을 통한 검증 및 실제 실험을 통해 이론을 검증했습니다.
                </p>
              </div>

              <div className="project-card">
                <div className="project-header">
                  <h3>탁상용 스탠드 전등 설계</h3>
                  <span className="role-badge">설계 및 발표</span>
                </div>
                <p className="project-description">
                  CADD 과목에서 탁상용 스탠드 전등을 설계하고 프리젠테이션을 진행했습니다.
                </p>
              </div>
            </div>
          </div>
        )

      case 'awards':
        return (
          <div className="section-content">
            <h1>수상 이력</h1>
            <div className="awards-list">
              <div className="award-card">
                <div className="award-icon">🥉</div>
                <div className="award-content">
                  <h3>제 15회 전국학생설계경진대회</h3>
                  <p className="award-title">동상 수상</p>
                  <a 
                    href="http://kscdc.ksme.or.kr/data/2025/%EB%8C%80%ED%95%99-09.pdf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="award-link"
                  >
                    상세 정보 보기 →
                  </a>
                </div>
              </div>
            </div>
          </div>
        )

      case 'hobbies':
        return (
          <div className="section-content">
            <h1>취미</h1>
            <div className="hobbies-grid">
              <div className="hobby-card">
                <div className="hobby-icon">🎮</div>
                <h3>게임</h3>
                <p>리그오브레전드</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">🎨</div>
                <h3>그림 그리기</h3>
                <p>창의적 표현</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">📚</div>
                <h3>웹툰 시청</h3>
                <p>다양한 장르</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">⚫</div>
                <h3>오목</h3>
                <p>전략 게임</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">💪</div>
                <h3>헬스</h3>
                <p>건강 관리</p>
              </div>
              <div className="hobby-card">
                <div className="hobby-icon">🏃</div>
                <h3>러닝</h3>
                <p>야외 활동</p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <button 
        className="hamburger-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        ☰
      </button>

      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h1>권준영</h1>
          <p className="sidebar-subtitle">포트폴리오</p>
        </div>

        <nav className="sidebar-nav">
          {sections.map(section => (
            <button
              key={section.id}
              className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => {
                setActiveSection(section.id)
                if (window.innerWidth <= 768) {
                  setSidebarOpen(false)
                }
              }}
            >
              <span className="nav-icon">{section.icon}</span>
              <span className="nav-label">{section.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <div className="content-wrapper">
          {renderContent()}
        </div>

        <footer className="footer">
          <div className="footer-content">
            <p className="footer-bio">
              기계공학을 전공하며 기계 설비 및 설계 직무를 꿈꾸는 엔지니어.
            </p>
            <p className="footer-info">
              권준영 | Gwon Junyeong, Hanyang University ERICA, 4학년, 기계공학과, E-mail : wnsdud7879@hanyang.ac.kr
            </p>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default App
