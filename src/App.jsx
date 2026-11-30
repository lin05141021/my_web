import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Layers,
  Workflow,
  Cpu,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  TrendingUp,
  Check,
  Copy,
  ArrowRight,
  ExternalLink,
  Download,
  Building2,
  Landmark,
  GraduationCap,
  Target,
  FileText,
  FolderOpen,
  Clock,
  Award,
  Users,
  Search,
  Network,
  Rocket,
  Compass,
  ArrowUpRight,
  Linkedin,
  BookOpen
} from 'lucide-react';
import {
  flagshipCases,
  auxiliaryCases,
  capabilities,
  careerExperiences,
  credentialBadges
} from './data/portfolioCategories';

const caseGroups = [
  {
    title: '隡平?訾?頧???蝔?憛?,
    highlight: '瘛勗??皞?蝯??曉嚗遣蝡銝?豢?皞?璅???SOP嚗??斤?????,
    caseIds: ['case-01-bpr-sop']
  },
  {
    title: '0 ??1 AI ?Ｗ?閬????,
    highlight: '敺?瘙?澆?蝢拍?????啣神摰 PRD 銝血憿找犖璈?雿??啜?,
    caseIds: ['case-03-musimate', 'case-02-bizsonar']
  },
  {
    title: '擃?閮剛???敺菔?霅?,
    highlight: '撠?渡?????霅舐?豢??孵噩嚗蒂?瑕??Ｗ蝡臬蝡臬??港?????亥??,
    caseIds: ['case-05-ai-demand-forecasting', 'case-06-taipei-metro-go']
  }
];

const portfolioFolderUrl = 'https://drive.google.com/drive/u/3/folders/1Q9oPpDDyiNkZRsiGj3bGQ9q2w92s5quf';

export default function App() {
  // 閮?撅???獢?ID
  const [expandedCases, setExpandedCases] = useState({});
  // 閮??臬撅??游?頛撠? (?身??)
  const [showAuxiliary, setShowAuxiliary] = useState(false);
  const [copiedType, setCopiedType] = useState(null);

  const toggleCase = (id) => {
    setExpandedCases((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleNavClick = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="portfolio-app modern-executive-theme compact-layout">
      {/* ?撠汗??*/}
      <header className="site-header">
        <div className="header-container">
          <a
            href="#top"
            className="nav-brand-group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="brand-badge">LIN</div>
            <div className="nav-status-pill">
              <span className="status-dot"></span>
              <span className="status-text">Currently Available</span>
            </div>
          </a>

          <nav className="nav-menu">
            <a href="#capabilities" className="nav-item" onClick={(e) => { e.preventDefault(); handleNavClick('capabilities'); }}>撌乩??寞?</a>
            <a href="#cases" className="nav-item" onClick={(e) => { e.preventDefault(); handleNavClick('cases'); }}>隞?”撠?</a>
            <a href="#experience" className="nav-item" onClick={(e) => { e.preventDefault(); handleNavClick('experience'); }}>蝬風隤?</a>
            <a href={portfolioFolderUrl} target="_blank" rel="noopener noreferrer" className="nav-portfolio-link">
              <FolderOpen aria-hidden="true" />
              ?脩垢雿??蜇閬?
            </a>
            <a
              href="#footer"
              className="nav-cta"
              onClick={(e) => { e.preventDefault(); handleNavClick('footer'); }}
            >
              ?舐窗鈭斗?
            </a>
          </nav>
        </div>
      </header>

      {/* 銝餉???批捆 */}
      <main>
        {/* ======================================================== */}
        {/* ?憛?01嚚??蜓閬死 (Hero Section)                         */}
        {/* ======================================================== */}
        <header id="top" className="hero-section hero-compact">
          <div className="hero-content">


            {/* 銝餅?憿?(H1) */}
            <h1 className="hero-name-title">
              敺?瘙?潘??圾????蝢抵圾?對?銝脤?????脫??單??券脰?啜?
            </h1>

            {/* ?舀?憿?(P) */}
            <p className="hero-name-subtitle">
              ?瑕? 9+ 撟渲楊???勗摨艾??瘜犖?????風蝺氬??瑟楛?亦洵銝蝺平??湧?皜?暺?????平?身閮?撌亦???嚗??AI ???蝔??????賢祕?漱隞?
            </p>

            <p className="section-desc">
              Open to roles where I can connect business needs, people and technology to make things work better.
            </p>

            {/* 銝之?詨??賢? */}
            <div className="hero-stats-compact-row">
              <div className="hero-stat-compact-item">
                <span className="stat-compact-number">璆剖?瘚???</span>
                <span className="stat-compact-label">頝券?鞈?瘚??繚 ?圾??銵??</span>
              </div>
              <div className="hero-stat-compact-item">
                <span className="stat-compact-number">AI ???霅?/span>
                <span className="stat-compact-label">敺?渡?暺??繚 頛????潸? PoC 撖西?</span>
              </div>
              <div className="hero-stat-compact-item">
                <span className="stat-compact-number">銴??拙拿??鈭?/span>
                <span className="stat-compact-label">蝛踵╲擃??銵?繚 頧陌?瘙?脰楊??雿?/span>
              </div>
            </div>

            {/* 銵?????(CTAs) */}
            <div className="hero-actions-row">
              <a
                href="#cases"
                className="hero-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('cases');
                }}
              >
                ?汗隞?”撠?
                <ChevronDown className="hero-arrow-down-icon" />
              </a>
              <a
                href="https://raw.githubusercontent.com/lin05141021/my_web/main/files/%E6%9E%97%E6%81%A9%E6%B1%9D_%E5%B1%A5%E6%AD%B7.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn-secondary"
              >
                <Download className="w-4 h-4 mr-1.5 inline text-slate-600" />
                銝?摰撅交風 (PDF)
              </a>
            </div>
          </div>
        </header>

        {/* ======================================================== */}
        {/* ?憛?02嚚敹??撌乩??寞? (Core Competencies)             */}
        {/* ======================================================== */}
        <section id="capabilities" className="section-container section-compact bg-slate-subtle">
          <div className="section-header">
            <span className="section-tag">HOW I WORK</span>
            <h2 className="section-title">?詨??賢??極雿瘜?/h2>
            <p className="section-desc">
              頝券????臬???????其???楓??銝憟瘜?敺?湔蝝Ｙ?撖衣?暺?璇喟??箇頂蝯梯??潘???頝刻?賢?????啜?
            </p>
          </div>

          <div className="capabilities-grid-4">
            {(capabilities || []).map((cap) => (
              <div key={cap.step} className="capability-card-compact">
                <div className="cap-card-header">
                  <span className="cap-step-badge">{cap.step}</span>
                  <h3 className="cap-phase-title">{cap.phase}</h3>
                </div>
                <p className="cap-card-lead">{cap.lead}</p>
                <ul className="cap-points-list">
                  {(cap.points || []).map((pt, idx) => (
                    <li key={idx}>
                      <span className="cap-check-icon">??/span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* ?憛?03嚚誨銵典?獢??賢?? (Featured Case Studies)        */}
        {/* ======================================================== */}
        <section id="cases" className="section-container section-compact">
          <div className="section-header">
            <span className="section-tag">IN PRACTICE</span>
            <h2 className="section-title">敺?憿撖西?</h2>
            <p className="section-desc">
              隞?0?? ?Ｗ?鈭支??I ?撠?平??蝔?瑽?詨??誨銵冽批祕頦?
            </p>
          </div>

          <div className="cases-list-compact">
            {(caseGroups || []).map((group) => (
              <section className="case-group" key={group.title}>
                <header className="case-group-header">
                  <h3>{group.title}</h3>
                  <p>{group.highlight}</p>
                </header>
                <div className="case-group-list">
                  {(group.caseIds || []).map((caseId) => flagshipCases.find((item) => item.id === caseId)).filter(Boolean).map((caseItem) => {
                    const isExpanded = !!expandedCases[caseItem.id];
                    return (
                      <article key={caseItem.id} className={`case-card-compact ${isExpanded ? 'is-open' : ''}`}>
                        {/* ?∠?銝駁? (?像蝎曄陛嚗?蝐扎?憿? ?交?閬????? */}
                        <div className="case-compact-main">
                          <div className="case-header-row">
                            <div className="case-badges-wrap">
                              {(caseItem.badges || []).map((b, i) => (
                                <span key={i} className="case-mini-badge">{b}</span>
                              ))}
                            </div>
                          </div>

                          <h3 className="case-compact-title">{caseItem.title}</h3>
                          <p className="case-compact-subtitle">{caseItem.subtitle}</p>
                          <p className="case-compact-summary">{caseItem.summary}</p>

                          {caseItem.documents ? (
                            <div className="case-documents-row">
                              {(caseItem.documents || []).map((doc, i) =>
                                doc.url ? (
                                  <a
                                    key={i}
                                    className="case-document-link"
                                    href={doc.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <FileText aria-hidden="true" />
                                    {doc.label}
                                    <ArrowUpRight aria-hidden="true" />
                                  </a>
                                ) : (
                                  <button key={i} className="case-document-link is-unavailable" type="button" disabled>
                                    <FileText aria-hidden="true" />
                                    {doc.label}
                                    <span>???敺?</span>
                                  </button>
                                )
                              )}
                            </div>
                          ) : caseItem.pdfUrl ? (
                            <a
                              className="case-document-link"
                              href={caseItem.pdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FileText aria-hidden="true" />
                              {caseItem.documentLabel}
                              <ArrowUpRight aria-hidden="true" />
                            </a>
                          ) : (
                            <button className="case-document-link is-unavailable" type="button" disabled>
                              <FileText aria-hidden="true" />
                              {caseItem.documentLabel}
                              <span>???敺?</span>
                            </button>
                          )}

                          <button
                            type="button"
                            className="btn-toggle-compact"
                            onClick={() => toggleCase(caseItem.id)}
                            aria-expanded={isExpanded}
                          >
                            <span>{isExpanded ? '?嗅?閫?蝝啁?' : '撅?閫?蝝啁?????}</span>
                          </button>
                        </div>

                        {/* 撅??批捆 (8 ?潛?瑽?閫? */}
                        {isExpanded && (
                          <div className="case-breakdown-expand">
                            <div className="breakdown-grid-8">
                              {(caseItem.breakdown || []).map((item, idx) => (
                                <div key={item.step || idx} className="breakdown-grid-item">
                                  <div className="breakdown-item-header">
                                    <span className="breakdown-step-badge">{item.step}</span>
                                    <span className="breakdown-item-label">{item.label}</span>
                                  </div>
                                  {Array.isArray(item.content) ? (
                                    <ul className="breakdown-item-content breakdown-item-content-list">
                                      {item.content.map((detail, detailIdx) => (
                                        <li key={detailIdx}>{detail}</li>
                                      ))}
                                    </ul>
                                  ) : (
                                    <p className="breakdown-item-content">{item.content}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {/* ======================================================== */}
          {/* ?憛?04嚚憭?獢??Ｙ揣 (Additional Projects)              */}
          {/* ======================================================== */}
          <div className="auxiliary-accordion-wrap">
            <button
              type="button"
              className="auxiliary-accordion-header"
              onClick={() => setShowAuxiliary(!showAuxiliary)}
            >
              <span className="accordion-title-text">
                {showAuxiliary ? '[-] ?嗅??嗡??Ｗ?閮剛???敹菟?霅?獢? : '[+] ?亦??游??Ｗ?閮剛???敹菟?霅?獢?(暺?撅?)'}
              </span>
              {showAuxiliary ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>

            {showAuxiliary && (
              <div className="auxiliary-cards-grid">
                {(auxiliaryCases || []).map((aux, idx) => (
                  <div key={idx} className="auxiliary-card">
                    <span className="auxiliary-category-tag">{aux.category}</span>
                    <h4 className="auxiliary-title">{aux.title}</h4>
                    <p className="auxiliary-desc">{aux.description}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ======================================================== */}
        {/* ?憛?05嚚瘨舀風蝺渲?撠平隤? (Experience & Credentials)     */}
        {/* ======================================================== */}
        <section id="experience" className="section-container section-compact bg-slate-subtle">
          <div className="section-header">
            <span className="section-tag">EXPERIENCE & CREDENTIALS</span>
            <h2 className="section-title">?瑟雄蝬風??璆剛?霅?/h2>
            <p className="section-desc">
              頝典?勗摨艾??瘜犖??????撖行?券脫風蝺氬?
            </p>
          </div>

          <div className="experience-credentials-container">
            {/* 撌血嚗瘨舐?甇瑚蜓蝺?*/}
            <div className="career-timeline-panel">
              <h3 className="panel-subhead-title">
                <Building2 className="w-5 h-5 mr-2 text-sky-600 inline" />
                ?瑟雄蝬風
              </h3>
              <div className="career-timeline-list">
                {(careerExperiences || []).map((exp, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-header-row">
                      <div>
                        <span className="timeline-company font-bold">{exp.company}</span>
                        <span className="timeline-sep"> 嚚?</span>
                        <span className="timeline-role">{exp.role}</span>
                      </div>
                      <span className="timeline-period">{exp.period}</span>
                    </div>
                    <p className="timeline-highlights">{exp.highlights}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ?喳嚗?暺脖耨??霅?*/}
            <div className="credentials-badges-panel">
              <h3 className="panel-subhead-title">
                <Award className="w-5 h-5 mr-2 text-emerald-600 inline" />
                ?脖耨??霅?
              </h3>
              <div className="badges-flex-wrap">
                {(credentialBadges || []).map((badge, idx) => (
                  <div key={idx} className="credential-capsule-badge">
                    <Check className="w-4 h-4 text-emerald-600 mr-2 flex-shrink-0" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ======================================================== */}
      {/* ?憛?06嚚?銝甇亥??舐窗鞈? */}
      {/* ======================================================== */}
      <footer id="footer" className="site-footer footer-all-in-one">
        <div className="footer-compact-banner">
          <div className="footer-banner-left">
            <span className="footer-eyebrow">NEXT STEP</span>
            <h3 className="footer-main-lead">???撅?鈭斗?</h3>
            <p className="footer-sub-lead">???????典????瘙?啗圾瘙箇?????/p>
            <p className="footer-portfolio-note">
              ?喃?閫?憭?獢敦蝭??Side Projects嚗迭餈?敺
              <a href={portfolioFolderUrl} target="_blank" rel="noopener noreferrer">摰雿??蝡航??冗</a>
              瑼Ｚ??????勗???
            </p>
          </div>

          <div className="footer-banner-actions">
            <a
              href="https://raw.githubusercontent.com/lin05141021/my_web/main/files/%E6%9E%97%E6%81%A9%E6%B1%9D_%E5%B1%A5%E6%AD%B7.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-act-btn resume-btn"
              title="銝?撅交風"
            >
              <Download className="w-4 h-4 mr-1.5" />
              <span>銝?摰撅交風 (PDF)</span>
            </a>

            <div className="footer-email-copy">
              <Mail className="footer-email-icon" />
              <a href="mailto:kim05141021@gmail.com">kim05141021@gmail.com</a>
              <span className="footer-action-divider"></span>
              <button type="button" onClick={() => handleCopy('kim05141021@gmail.com', 'footer-email')}>
                <Copy />
                {copiedType === 'footer-email' ? '撌脰?鋆? : '銴ˊ'}
              </button>
            </div>
          </div>
        </div>

        <div className="sub-footer-bar">
          <div className="footer-secondary-links">
            <a href="https://www.linkedin.com/in/enju-lin-a16601244" target="_blank" rel="noopener noreferrer">LinkedIn ?犖瑼? ??/a>
            <a href="https://lin05141021.github.io/my_trail/" target="_blank" rel="noopener noreferrer">? MY TRAIL ??????/a>
          </div>
          <p className="sub-footer-copy">穢 2026 En-Ju Lin. Designed & Built Independently via AI-Assisted Workflow.</p>
        </div>
      </footer>
    </div>
  );
}

