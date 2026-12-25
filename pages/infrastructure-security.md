---
layout: page
title: IT 인프라·보안
permalink: /infrastructure-security/
weight: 4
---

<style>
.pf-hero{position:relative;overflow:hidden;border-radius:15px;padding:2.6rem 2.2rem;color:#fff;background:linear-gradient(135deg,#0b2a4a 0%,#0056b3 55%,#007bff 100%);box-shadow:0 12px 32px -12px rgba(0,86,179,.55)}
.pf-hero:before{content:"";position:absolute;right:-70px;top:-70px;width:240px;height:240px;border-radius:50%;background:rgba(255,255,255,.10)}
.pf-hero:after{content:"";position:absolute;right:70px;bottom:-110px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.07)}
.pf-hero>*{position:relative;z-index:1}
.pf-eyebrow{display:inline-block;padding:.25rem .8rem;border:1px solid rgba(255,255,255,.55);border-radius:999px;font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.pf-hero h1{font-size:2.3rem;font-weight:700;margin:.9rem 0 .5rem}
.pf-hero p{color:#e8f2ff;max-width:44rem}
.pf-stats{display:flex;flex-wrap:wrap;gap:.7rem;margin:1.4rem 0}
.pf-stat{background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.25);border-radius:12px;padding:.65rem 1rem;min-width:8.2rem}
.pf-stat b{display:block;font-size:1.35rem;line-height:1.15}
.pf-stat span{font-size:.8rem;color:#cfe6ff}
.pf-hero .btn{border-radius:999px;font-weight:600;padding:.55rem 1.3rem;margin-right:.5rem;margin-bottom:.5rem}
.pf-note{font-size:.82rem;color:#bcd7f7;margin-top:.6rem}
.pf-nav{display:flex;flex-wrap:wrap;gap:.5rem;margin:1.6rem 0 0}
.pf-nav a{padding:.4rem 1rem;border:1px solid #007bff;border-radius:999px;color:#0056b3;font-weight:600;font-size:.9rem;background:#f0f7ff;text-decoration:none}
.pf-nav a:hover{background:#007bff;color:#fff}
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
.pf-card p{color:#495057}
.pf-card ul{padding-left:1.1rem;color:#495057;margin-bottom:0}
.pf-card li{margin-bottom:.35rem}
.pf-pill{display:inline-block;padding:.32rem .8rem;margin:0 .35rem .5rem 0;border:1px solid #007bff;color:#0056b3;border-radius:999px;font-size:.85rem;font-weight:500;background:#f0f7ff}
.pf-diagram{border:1px solid #e3e9f2;border-radius:15px;background:#f8fbff;padding:1.6rem 1.3rem}
.pf-fw{max-width:26rem;margin:0 auto;text-align:center;color:#fff;background:linear-gradient(135deg,#0b2a4a,#0056b3);border-radius:12px;padding:.9rem 1rem;font-weight:700}
.pf-fw small{display:block;font-weight:500;color:#cfe6ff}
.pf-connector{width:3px;height:26px;background:#007bff;margin:0 auto}
.pf-zones{display:flex;gap:1rem}
.pf-zone{flex:1;border:2px dashed #9ec5f5;border-radius:12px;padding:1rem .9rem;background:#fff;text-align:center}
.pf-zone h4{font-size:1rem;font-weight:700;margin-bottom:.15rem}
.pf-zone .pf-cidr{color:#007bff;font-weight:600;font-size:.85rem;margin-bottom:.8rem}
.pf-node{border:1px solid #dbe7f7;background:#f0f7ff;border-radius:10px;padding:.6rem .5rem;margin-bottom:.6rem;font-weight:600;font-size:.92rem}
.pf-node small{display:block;color:#6c757d;font-weight:500}
.pf-node.pf-ids{background:#fff7e6;border-color:#f2d492}
.pf-flow{display:flex;align-items:stretch;gap:.8rem}
.pf-flow-box{flex:1;border:1px solid #e3e9f2;border-radius:12px;background:#fff;padding:1.1rem;text-align:center}
.pf-flow-box h4{font-size:1rem;font-weight:700}
.pf-flow-box p{color:#495057;margin-bottom:0;font-size:.92rem}
.pf-flow-arrow{display:flex;align-items:center;color:#007bff;font-size:1.3rem}
.pf-step-num{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#0056b3,#007bff);color:#fff;font-weight:700;font-size:1.1rem;display:flex;align-items:center;justify-content:center;margin-bottom:1rem}
.pf-pdf-card{text-align:left}
.pf-pdf-pages{display:inline-block;background:#e8f2ff;color:#0056b3;font-weight:700;border-radius:999px;padding:.15rem .75rem;font-size:.82rem;margin-bottom:.7rem}
.pf-pdf-card .btn{border-radius:999px;font-weight:600;margin:0 .35rem .45rem 0}
.pf-viewer-card{border:1px solid #e3e9f2;border-radius:15px;overflow:hidden;background:#fff;box-shadow:0 10px 28px -14px rgba(0,0,0,.25)}
.pf-viewer-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;padding:.9rem 1.2rem;background:#0b2a4a;color:#fff}
.pf-viewer-head b{font-size:1rem}
.pf-viewer-head .btn{border-radius:999px;font-weight:600;margin-left:.4rem}
.pf-viewer{width:100%;height:80vh;min-height:480px;border:none;display:block;background:#f8f9fa}
.pf-tab.active{background:#007bff!important;color:#fff!important;border-color:#007bff!important}
@media(max-width:768px){.pf-zones{flex-direction:column}.pf-flow{flex-direction:column}.pf-flow-arrow{justify-content:center;transform:rotate(90deg)}.pf-viewer{height:65vh;min-height:360px}}
@media(max-width:576px){.pf-hero{padding:2rem 1.3rem}.pf-hero h1{font-size:1.8rem}.pf-stat{min-width:calc(50% - .7rem);flex:1}}
</style>

<div class="pf-hero">
  <span class="pf-eyebrow">Portfolio</span>
  <h1>IT Infrastructure &amp; Security</h1>
  <p>웹서비스 구축 및 유지보수 10년 5개월의 경험을 바탕으로 IT 인프라·정보보안 직무로 전환합니다. 교육 및 개인 홈랩에서 구성, 검증, 문제 해결 과정을 직접 수행하고 기록했습니다.</p>
  <div class="pf-stats">
    <div class="pf-stat"><b>900시간</b><span>KH정보교육원 과정 수료</span></div>
    <div class="pf-stat"><b>3개 망 분리</b><span>DMZ · DB · 관리망</span></div>
    <div class="pf-stat"><b>105페이지</b><span>SecureNet 기술문서</span></div>
    <div class="pf-stat"><b>2026.11</b><span>홈랩 재구축 · SOC 실습</span></div>
  </div>
  <a class="btn btn-light" href="#documents"><i class="fas fa-file-pdf"></i> 기술문서 보기</a>
  <a class="btn btn-outline-light" href="{{ site.baseurl }}/assets/files/03-securenet-resume.pdf" download><i class="fas fa-download"></i> 이력서 다운로드</a>
  <div class="pf-note">본 자료는 상용 인프라 운영 경력이 아닌 교육 및 개인 실습 성과입니다. KH정보교육원 IT 인프라·정보보안 900시간 수료 (2026.06.18–12.03)</div>
</div>

<nav class="pf-nav">
  <a href="#securenet">SecureNet 홈랩</a>
  <a href="#wazuh">Wazuh SOC 실습</a>
  <a href="#operations">운영·장애 대응</a>
  <a href="#documents">기술문서 전체 보기</a>
</nav>

<div class="pf-section">
  <div class="row">
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon"><i class="fas fa-network-wired"></i></div>
        <h3>SecureNet 홈랩</h3>
        <p>VMware / Rocky Linux / Sophos / Apache / MySQL / Snort</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-teal"><i class="fas fa-eye"></i></div>
        <h3>Wazuh SOC 개인 실습</h3>
        <p>Linux·Windows Agent / 인증 실패 및 파일 변경 이벤트</p>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-green"><i class="fas fa-tools"></i></div>
        <h3>운영 및 장애 대응</h3>
        <p>서비스 상태 확인 / 통신 경로 점검 / 결과 문서화</p>
      </div>
    </div>
  </div>
</div>

<div class="pf-section" id="securenet">
  <h2 class="pf-section-title">SecureNet 홈랩</h2>
  <p class="pf-section-sub">2026.11 | VMware 기반 개인 홈랩 재구축 — 서비스망, 데이터베이스망, 관리망을 분리하고 필요한 통신만 허용했습니다.</p>

  <div class="pf-diagram mb-4">
    <div class="pf-fw"><i class="fas fa-shield-alt"></i> Sophos UTM<small>WAN / NAT / Firewall · 최소 통신 허용 정책</small></div>
    <div class="pf-connector"></div>
    <div class="pf-zones">
      <div class="pf-zone">
        <h4>DMZ</h4>
        <div class="pf-cidr">172.20.10.0/24</div>
        <div class="pf-node">WEB01<small>Apache 웹 서버</small></div>
        <div class="pf-node pf-ids">IDS01 · Snort<small>DMZ 구간 감시</small></div>
      </div>
      <div class="pf-zone">
        <h4>DB</h4>
        <div class="pf-cidr">172.20.20.0/24</div>
        <div class="pf-node">DB01<small>MySQL 데이터베이스</small></div>
        <div class="pf-node pf-ids">IDS01 · Snort<small>DB 구간 감시 (두 NIC)</small></div>
      </div>
      <div class="pf-zone">
        <h4>관리망</h4>
        <div class="pf-cidr">172.20.30.0/24</div>
        <div class="pf-node">BASTION01<small>SSH 관리 접속 경로 통제</small></div>
      </div>
    </div>
    <p class="text-muted mt-3 mb-0"><small>구성도는 원본 기술문서의 네트워크 설정을 바탕으로 재작성했습니다. IDS는 이중 NIC 기반 실습 구성으로, 전체 트래픽 가시성을 보장하는 미러링 환경은 아닙니다.</small></p>
  </div>

  <div class="row">
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon"><i class="fas fa-shield-alt"></i></div>
        <h3>Sophos UTM 방화벽</h3>
        <ul>
          <li>WAN / NAT / Firewall, 최소 통신 허용 정책</li>
          <li>WEB → DB TCP 3306 허용 / TCP 22 차단 검증</li>
          <li>Bastion → 내부 서버 SSH 허용, 서비스 응답과 실제 인증 확인</li>
          <li>설치용 HTTP/HTTPS 허용 정책은 설치 후 제거</li>
        </ul>
      </div>
    </div>
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-teal"><i class="fas fa-server"></i></div>
        <h3>Rocky Linux · Apache · MySQL</h3>
        <ul>
          <li>Rocky Linux 8.10 · Apache · MySQL 8.0</li>
          <li>고정 IP·게이트웨이, systemd 서비스 활성화, 호스트 방화벽</li>
          <li>WEB 전용 DB 계정에 필요한 데이터 조작 권한만 부여</li>
          <li>Apache HTTP 200 응답, WEB에서 DB 포트 및 원격 인증 검증</li>
        </ul>
      </div>
    </div>
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon pf-green"><i class="fas fa-wrench"></i></div>
        <h3>관리망 운영 및 장애 해결</h3>
        <ul>
          <li>Bastion SSH · DNS · NTP 운영</li>
          <li>장애 사례: chronyd 실행 중 시간 동기화 실패 → Bastion DNS 허용 규칙 누락 확인 → 규칙 재생성 후 이름 해석 및 시간 동기화 재확인</li>
          <li>문제 해결 순서: 서비스 상태 → 네트워크 설정 → DNS → 방화벽 정책 → 재검증</li>
        </ul>
      </div>
    </div>
    <div class="col-md-6 mb-4">
      <div class="pf-card">
        <div class="pf-icon"><i class="fas fa-bug"></i></div>
        <h3>Snort IDS 및 로그 운영</h3>
        <ul>
          <li>Snort 2.9.20 · systemd · 두 인터페이스 감시</li>
          <li>ICMP, HTTP, MySQL, SSH 테스트 트래픽 사용자 정의 탐지 규칙</li>
          <li>재부팅 후 자동 실행과 신규 로그 생성 검증</li>
          <li>탐지 기록은 실제 공격 확정이나 모든 트래픽 탐지를 의미하지 않습니다.</li>
        </ul>
      </div>
    </div>
  </div>
</div>

<div class="pf-section" id="wazuh">
  <h2 class="pf-section-title">Wazuh SOC 실습</h2>
  <p class="pf-section-sub">2026.11 | 별도 개인 실습 환경 (SecureNet 홈랩과 별도 프로젝트) — 중앙 Wazuh 서버와 Linux·Windows Agent를 구성하고 호스트 이벤트를 중앙에서 확인했습니다.</p>
  <div class="pf-flow mb-3">
    <div class="pf-flow-box">
      <div class="pf-icon pf-teal" style="margin:0 auto 1rem"><i class="fab fa-linux"></i></div>
      <h4>Linux Agent</h4>
      <p>SSH 인증 실패, 파일 변경(FIM) 이벤트</p>
    </div>
    <div class="pf-flow-arrow"><i class="fas fa-arrow-right"></i></div>
    <div class="pf-flow-box">
      <div class="pf-icon" style="margin:0 auto 1rem"><i class="fas fa-tachometer-alt"></i></div>
      <h4>Wazuh 중앙 서버</h4>
      <p>Manager / Indexer / Dashboard에서 이벤트 수집·확인</p>
    </div>
    <div class="pf-flow-arrow"><i class="fas fa-arrow-left"></i></div>
    <div class="pf-flow-box">
      <div class="pf-icon pf-green" style="margin:0 auto 1rem"><i class="fab fa-windows"></i></div>
      <h4>Windows Agent</h4>
      <p>로그인 실패 이벤트 (Event ID 4625)</p>
    </div>
  </div>
  <p class="text-muted">원본 시스템 로그와 탐지 결과를 대조해 이벤트 발생 여부 및 수집 경로를 검증했습니다. 이 내용은 기존 이력서에 기록된 개인 실습을 정리한 것이며, Wazuh 원본 캡처는 현재 자료에 포함되어 있지 않습니다.</p>
</div>

<div class="pf-section" id="operations">
  <h2 class="pf-section-title">운영·장애 대응</h2>
  <p class="pf-section-sub">10년 5개월간 웹서비스 구축과 유지보수 업무를 수행하며 오류 재현, 변경사항 반영, 협업 경험을 쌓았습니다. 이를 인프라 운영 절차와 장애 대응 업무에 연결하고자 합니다.</p>
  <div class="row">
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="pf-card"><div class="pf-step-num">1</div><h3>서비스 상태 확인</h3><p>systemctl, ss, curl로 프로세스 및 서비스 응답 상태 확인</p></div>
    </div>
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="pf-card"><div class="pf-step-num">2</div><h3>통신 경로 확인</h3><p>IP, 게이트웨이, DNS 및 nc를 활용한 포트 연결 점검</p></div>
    </div>
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="pf-card"><div class="pf-step-num">3</div><h3>접근 정책 확인</h3><p>Sophos·firewalld 정책, 출발지·목적지·서비스 구분</p></div>
    </div>
    <div class="col-md-6 col-lg-3 mb-4">
      <div class="pf-card"><div class="pf-step-num">4</div><h3>로그 및 재검증</h3><p>Snort·Wazuh 이벤트 확인, 변경 전후 결과 기록 및 재검증</p></div>
    </div>
  </div>
</div>

<div class="pf-section" id="documents">
  <h2 class="pf-section-title">기술문서 전체 보기</h2>
  <p class="pf-section-sub">원본 PDF를 그대로 볼 수 있습니다. 문서를 선택하면 아래 뷰어에 표시됩니다.</p>

  <div class="row">
    <div class="col-md-4 mb-4">
      <div class="pf-card pf-pdf-card">
        <div class="pf-icon"><i class="fas fa-file-pdf"></i></div>
        <span class="pf-pdf-pages">8페이지</span>
        <h3>포트폴리오 요약본</h3>
        <p>SecureNet 홈랩, Wazuh SOC 실습, 운영·장애 대응을 정리한 요약 포트폴리오</p>
        <button type="button" class="btn btn-primary btn-sm pf-tab active" data-pdf="{{ site.baseurl }}/assets/files/01-portfolio.pdf" data-title="포트폴리오 요약본 (8페이지)">바로 보기</button>
        <a class="btn btn-outline-primary btn-sm" href="{{ site.baseurl }}/assets/files/01-portfolio.pdf" target="_blank" rel="noopener">새 탭</a>
        <a class="btn btn-outline-secondary btn-sm" href="{{ site.baseurl }}/assets/files/01-portfolio.pdf" download>다운로드</a>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card pf-pdf-card">
        <div class="pf-icon pf-teal"><i class="fas fa-book"></i></div>
        <span class="pf-pdf-pages">105페이지</span>
        <h3>SecureNet 기술문서</h3>
        <p>인프라 구축 및 운영 기술문서 — 방화벽, WEB, DB, Bastion, Snort 구성과 검증 기록</p>
        <button type="button" class="btn btn-primary btn-sm pf-tab" data-pdf="{{ site.baseurl }}/assets/files/02-technical-document.pdf" data-title="SecureNet 인프라 구축 및 운영 기술문서 (105페이지)">바로 보기</button>
        <a class="btn btn-outline-primary btn-sm" href="{{ site.baseurl }}/assets/files/02-technical-document.pdf" target="_blank" rel="noopener">새 탭</a>
        <a class="btn btn-outline-secondary btn-sm" href="{{ site.baseurl }}/assets/files/02-technical-document.pdf" download>다운로드</a>
      </div>
    </div>
    <div class="col-md-4 mb-4">
      <div class="pf-card pf-pdf-card">
        <div class="pf-icon pf-green"><i class="fas fa-id-card"></i></div>
        <span class="pf-pdf-pages">2페이지</span>
        <h3>이력서·경력기술서</h3>
        <p>지원 요약, 프로젝트, 기술, 교육, 웹 퍼블리싱 경력 (연락처 제외 공개용)</p>
        <button type="button" class="btn btn-primary btn-sm pf-tab" data-pdf="{{ site.baseurl }}/assets/files/03-securenet-resume.pdf" data-title="이력서·경력기술서 (2페이지)">바로 보기</button>
        <a class="btn btn-outline-primary btn-sm" href="{{ site.baseurl }}/assets/files/03-securenet-resume.pdf" target="_blank" rel="noopener">새 탭</a>
        <a class="btn btn-outline-secondary btn-sm" href="{{ site.baseurl }}/assets/files/03-securenet-resume.pdf" download>다운로드</a>
      </div>
    </div>
  </div>

  <div class="pf-viewer-card">
    <div class="pf-viewer-head">
      <b id="pf-viewer-title"><i class="fas fa-file-pdf"></i> 포트폴리오 요약본 (8페이지)</b>
      <span>
        <a id="pf-viewer-open" class="btn btn-outline-light btn-sm" href="{{ site.baseurl }}/assets/files/01-portfolio.pdf" target="_blank" rel="noopener">새 탭에서 열기</a>
        <a id="pf-viewer-download" class="btn btn-light btn-sm" href="{{ site.baseurl }}/assets/files/01-portfolio.pdf" download>다운로드</a>
      </span>
    </div>
    <iframe id="pf-viewer" class="pf-viewer" src="{{ site.baseurl }}/assets/files/01-portfolio.pdf" title="포트폴리오 PDF 뷰어"></iframe>
  </div>
</div>

<script>
(function () {
  var viewer = document.getElementById('pf-viewer');
  var title = document.getElementById('pf-viewer-title');
  var open = document.getElementById('pf-viewer-open');
  var download = document.getElementById('pf-viewer-download');
  var tabs = document.querySelectorAll('.pf-tab');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      viewer.src = tab.getAttribute('data-pdf');
      title.innerHTML = '<i class="fas fa-file-pdf"></i> ' + tab.getAttribute('data-title');
      open.href = tab.getAttribute('data-pdf');
      download.href = tab.getAttribute('data-pdf');
      viewer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
})();
</script>
