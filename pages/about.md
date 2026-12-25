---
layout: page
title: About
permalink: /about/
weight: 3
---

<style>
.pf-hero{position:relative;overflow:hidden;border-radius:15px;padding:2.6rem 2.2rem;color:#fff;background:linear-gradient(135deg,#0b2a4a 0%,#0056b3 55%,#007bff 100%);box-shadow:0 12px 32px -12px rgba(0,86,179,.55)}
.pf-hero:before{content:"";position:absolute;right:-70px;top:-70px;width:240px;height:240px;border-radius:50%;background:rgba(255,255,255,.10)}
.pf-hero:after{content:"";position:absolute;right:70px;bottom:-110px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.07)}
.pf-hero>*{position:relative;z-index:1}
.pf-eyebrow{display:inline-block;padding:.25rem .8rem;border:1px solid rgba(255,255,255,.55);border-radius:999px;font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.pf-hero h1{font-size:2.4rem;font-weight:700;margin:.9rem 0 .3rem}
.pf-hero .pf-role{font-size:1.15rem;font-weight:500;color:#cfe6ff;margin-bottom:1rem}
.pf-hero p{color:#e8f2ff;max-width:44rem}
.pf-stats{display:flex;flex-wrap:wrap;gap:.7rem;margin:1.4rem 0}
.pf-stat{background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:.65rem 1rem;min-width:8.2rem}
.pf-stat b{display:block;font-size:1.35rem;line-height:1.15}
.pf-stat span{font-size:.8rem;color:#cfe6ff}
.pf-hero .btn{border-radius:999px;font-weight:600;padding:.55rem 1.3rem;margin-right:.5rem;margin-bottom:.5rem}
.pf-note{font-size:.82rem;color:#bcd7f7;margin-top:.6rem}
.pf-section{margin-top:2.8rem}
.pf-section-title{font-size:1.6rem;font-weight:700;margin-bottom:.35rem}
.pf-section-title:before{content:"";display:inline-block;width:5px;height:1.15em;background:#007bff;border-radius:3px;margin-right:.55rem;vertical-align:-.18em}
.pf-section-sub{color:#6c757d;margin-bottom:1.3rem}
.pf-card{border:1px solid #e3e9f2;border-radius:15px;background:#fff;height:100%;padding:1.5rem;transition:transform .35s,box-shadow .35s}
.pf-card:hover{transform:translateY(-8px);box-shadow:-2px 8px 40px -12px rgba(0,0,0,.24)}
.pf-icon{width:52px;height:52px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:1.35rem;color:#fff;background:linear-gradient(135deg,#0056b3,#007bff);margin-bottom:1rem}
.pf-icon.pf-teal{background:linear-gradient(135deg,#0e7c86,#17a2b8)}
.pf-icon.pf-green{background:linear-gradient(135deg,#1e7e34,#28a745)}
.pf-card h3{font-size:1.12rem;font-weight:700}
.pf-card p{color:#495057;margin-bottom:0}
.pf-pill{display:inline-block;padding:.32rem .8rem;margin:0 .35rem .5rem 0;border:1px solid #007bff;color:#0056b3;border-radius:999px;font-size:.85rem;font-weight:500;background:#f0f7ff}
.pf-pill.pf-gray{border-color:#adb5bd;color:#495057;background:#f8f9fa}
.pf-timeline{position:relative;background:#f8f9fa;border-radius:0 15px 15px 0;padding:.6rem 0;margin-left:4px}
.pf-timeline:before{content:"";position:absolute;left:-4px;top:0;width:4px;height:100%;background:#007bff}
.pf-tl-item{position:relative;padding:1.1rem 1.6rem 1.1rem 2.2rem;border-bottom:1px dashed #ced4da}
.pf-tl-item:last-child{border-bottom:none}
.pf-tl-item:before{content:"";position:absolute;left:-12px;top:1.35rem;width:20px;height:20px;border-radius:50%;border:4px solid #007bff;background:#f8f9fa}
.pf-tl-item h3{font-size:1.05rem;font-weight:700;margin-bottom:.15rem}
.pf-tl-date{color:#007bff;font-weight:600;font-size:.85rem}
.pf-tl-item p{color:#495057;margin:.3rem 0 0}
@media(max-width:576px){.pf-hero{padding:2rem 1.3rem}.pf-hero h1{font-size:1.9rem}.pf-stat{min-width:calc(50% - .7rem);flex:1}}
</style>

<div class="pf-hero">
  <span class="pf-eyebrow">About Me</span>
  <h1>임성민</h1>
  <div class="pf-role">Web Publisher <i class="fas fa-arrow-right"></i> IT Infrastructure &amp; Security</div>
  <p>웹서비스 구축 및 유지보수 10년 5개월의 경험을 바탕으로 IT 인프라·정보보안 직무로 전환하고 있습니다. SM엔터테인먼트와 이스트소프트 등에서 웹서비스·관리자 시스템을 구축하고 유지보수했고, 교육 및 개인 홈랩에서 서버 구축, 네트워크 분리, 접근제어, 장애 분석, 보안 모니터링을 직접 구성하고 검증한 과정을 기록했습니다.</p>
  <div class="pf-stats">
    <div class="pf-stat"><b>10년 5개월</b><span>웹서비스 구축·유지보수</span></div>
    <div class="pf-stat"><b>900시간</b><span>KH정보교육원 과정 수료</span></div>
    <div class="pf-stat"><b>105페이지</b><span>SecureNet 기술문서</span></div>
    <div class="pf-stat"><b>2개 프로젝트</b><span>SecureNet · Wazuh 실습</span></div>
  </div>
  <a class="btn btn-light" href="{{ site.baseurl }}/infrastructure-security/"><i class="fas fa-shield-alt"></i> IT 인프라·보안 보기</a>
  <a class="btn btn-outline-light" href="{{ site.baseurl }}/assets/files/01-portfolio.pdf" download><i class="fas fa-download"></i> 포트폴리오 PDF</a>
  <div class="pf-note">본 자료는 상용 인프라 운영 경력이 아닌 교육 및 개인 실습 성과입니다.</div>
</div>

<div class="pf-section">
  <h2 class="pf-section-title">인프라·보안 실습</h2>
  <p class="pf-section-sub">구성하고, 검증하고, 기록한 세 가지 실습입니다.</p>
  <div class="row">
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon"><i class="fas fa-network-wired"></i></div>
        <h3>SecureNet 홈랩</h3>
        <p>VMware 기반 DMZ·DB·관리망 분리, Sophos UTM 방화벽 정책, Bastion 접속 통제, Snort IDS 탐지 검증</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-teal"><i class="fas fa-eye"></i></div>
        <h3>Wazuh SOC 개인 실습</h3>
        <p>Linux·Windows Agent, SSH 인증 실패·파일 변경(FIM)·Windows 로그인 실패(Event ID 4625) 이벤트 수집과 원본 로그 대조</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-green"><i class="fas fa-tools"></i></div>
        <h3>운영·장애 대응</h3>
        <p>서비스 상태 확인, 통신 경로 점검, 접근 정책 확인, 로그 재검증과 결과 문서화</p>
      </div>
    </div>
  </div>
</div>

<div class="pf-section">
  <h2 class="pf-section-title">기술</h2>
  <p class="pf-section-sub">실습에서 직접 다룬 도구와 기존 개발 역량입니다.</p>
  <div class="row">
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <h3><i class="fas fa-server text-primary"></i> 보안 / 인프라</h3>
        <div class="mt-3">
          <span class="pf-pill">VMware Workstation</span><span class="pf-pill">Sophos UTM</span><span class="pf-pill">Snort</span><span class="pf-pill">Wazuh</span><span class="pf-pill">Rocky Linux</span><span class="pf-pill">SSH</span><span class="pf-pill">Apache</span><span class="pf-pill">MySQL 기초</span><span class="pf-pill">TCP/IP</span><span class="pf-pill">Packet Tracer</span>
        </div>
      </div>
    </div>
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <h3><i class="fas fa-code text-primary"></i> 개발 / 협업</h3>
        <div class="mt-3">
          <span class="pf-pill pf-gray">HTML</span><span class="pf-pill pf-gray">CSS</span><span class="pf-pill pf-gray">JavaScript</span><span class="pf-pill pf-gray">jQuery</span><span class="pf-pill pf-gray">Bootstrap</span><span class="pf-pill pf-gray">CMS</span><span class="pf-pill pf-gray">웹서비스 개발·유지보수</span>
        </div>
      </div>
    </div>
  </div>
</div>

<div class="pf-section">
  <h2 class="pf-section-title">교육</h2>
  <div class="row">
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon"><i class="fas fa-graduation-cap"></i></div>
        <h3>KH정보교육원</h3>
        <p>IT 인프라·정보보안 900시간 과정 수료<br><span class="text-muted">2026.06.18–12.03</span></p>
      </div>
    </div>
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-teal"><i class="fas fa-university"></i></div>
        <h3>동양미래대학교</h3>
        <p>시각디자인과 졸업<br><span class="text-muted">2011</span></p>
      </div>
    </div>
  </div>
</div>

<div class="pf-section">
  <h2 class="pf-section-title">경력 요약</h2>
  <p class="pf-section-sub">보안 직무 전환 이전의 웹 퍼블리싱 실무 경력입니다.</p>
  <div class="pf-timeline">
    <div class="pf-tl-item"><span class="pf-tl-date">2026.02–05</span><h3>메가스터디교육</h3><p>공식 사이트 반응형 리뉴얼 및 이벤트 페이지 퍼블리싱·운영</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2024.12–2025.03</span><h3>리앙에이지</h3><p>홈앤쇼핑 파견, 이벤트·공식 사이트 수정 및 운영</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2024.09–11</span><h3>피봇브릿지</h3><p>기업 공식 사이트 신규 구축</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2019.09–2024.08</span><h3>SM엔터테인먼트</h3><p>SMTOWN 리뉴얼, Beyond LIVE, aespa 챗봇, 마케팅 앱 CMS</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2015.06–2019.02</span><h3>이스트소프트</h3><p>TeamUP 웹피드·클라우드·관리자, 이스트소프트·이스트시큐리티 웹사이트</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2014.07–2015.03</span><h3>다바글로벌</h3><p>기업 사이트 및 모바일 웹뷰</p></div>
    <div class="pf-tl-item"><span class="pf-tl-date">2014.04–07</span><h3>타츠타코리아</h3><p>기업 공식 사이트·카탈로그</p></div>
  </div>
</div>

<div class="row pf-section">
{% include about/skills.html title="Programming Skills" source=site.data.programming-skills %}
{% include about/skills.html title="Other Skills" source=site.data.other-skills %}
</div>

<div class="pf-section">
  <h2 class="pf-section-title">프로젝트 타임라인</h2>
  <p class="pf-section-sub">웹 퍼블리싱 프로젝트 기록입니다.</p>
  <div class="row">
  {% include about/timeline.html %}
  </div>
</div>
