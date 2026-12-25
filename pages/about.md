---
layout: page
title: About
permalink: /about/
weight: 3
---

# **About Me**

<div class="row">
  <div class="col-lg">
    <h2 class="mb-3">임성민 | Web Publisher → IT Infrastructure &amp; Security</h2>
    <p>
      웹서비스 구축 및 유지보수 10년 5개월의 경험을 바탕으로 IT 인프라·정보보안 직무로 전환하고 있습니다.
      SM엔터테인먼트와 이스트소프트 등에서 웹서비스·관리자 시스템을 구축하고 유지보수했고,
      2026년에는 KH정보교육원 IT 인프라·정보보안 900시간 과정을 수료했습니다.
    </p>
    <p>
      교육 및 개인 홈랩에서 서버 구축, 네트워크 분리, 접근제어, 장애 분석, 보안 모니터링을
      직접 구성하고 검증한 과정을 기록했습니다. 자세한 내용은
      <a href="{{ site.baseurl }}/infrastructure-security/">IT 인프라·보안</a> 메뉴에서 볼 수 있습니다.
    </p>
    <p class="text-muted"><small>본 자료는 상용 인프라 운영 경력이 아닌 교육 및 개인 실습 성과입니다.</small></p>
  </div>
</div>

<div class="row mt-4">
  <div class="col-lg">
    <h2 class="mb-3">인프라·보안 실습</h2>
    <div class="list-group">
      <div class="list-group-item">
        <h5 class="mb-1">SecureNet 홈랩</h5>
        <p class="mb-0">VMware 기반 DMZ·DB·관리망 분리, Sophos UTM 방화벽 정책, Bastion 접속 통제, Snort IDS 탐지 검증</p>
      </div>
      <div class="list-group-item">
        <h5 class="mb-1">Wazuh SOC 개인 실습</h5>
        <p class="mb-0">Linux·Windows Agent, SSH 인증 실패·파일 변경(FIM)·Windows 로그인 실패(Event ID 4625) 이벤트 수집과 원본 로그 대조</p>
      </div>
      <div class="list-group-item">
        <h5 class="mb-1">운영·장애 대응</h5>
        <p class="mb-0">서비스 상태 확인, 통신 경로 점검, 접근 정책 확인, 로그 재검증과 결과 문서화</p>
      </div>
    </div>
  </div>
  <div class="col-lg">
    <h2 class="mb-3">기술</h2>
    <div class="list-group">
      <div class="list-group-item">
        <h5 class="mb-1">보안 / 인프라</h5>
        <p class="mb-0">VMware Workstation · Sophos UTM · Snort · Wazuh · Rocky Linux · SSH · Apache · MySQL 기초 · TCP/IP · Packet Tracer</p>
      </div>
      <div class="list-group-item">
        <h5 class="mb-1">개발 / 협업</h5>
        <p class="mb-0">HTML · CSS · JavaScript · jQuery · Bootstrap · CMS 및 웹서비스 개발·유지보수</p>
      </div>
    </div>
    <h2 class="mb-3 mt-4">교육</h2>
    <div class="list-group">
      <div class="list-group-item">
        <h5 class="mb-1">KH정보교육원</h5>
        <p class="mb-0">IT 인프라·정보보안 900시간 과정 수료 (2026.06.18–12.03)</p>
      </div>
      <div class="list-group-item">
        <h5 class="mb-1">동양미래대학교</h5>
        <p class="mb-0">시각디자인과 졸업 (2011)</p>
      </div>
    </div>
  </div>
</div>

<div class="row mt-4">
  <div class="col">
    <h2 class="mb-3">경력 요약</h2>
    <div class="table-responsive">
      <table class="table table-hover">
        <thead>
          <tr><th scope="col">기간</th><th scope="col">회사</th><th scope="col">담당 업무</th></tr>
        </thead>
        <tbody>
          <tr><td>2026.02–05</td><td>메가스터디교육</td><td>공식 사이트 반응형 리뉴얼 및 이벤트 페이지 퍼블리싱·운영</td></tr>
          <tr><td>2024.12–2025.03</td><td>리앙에이지</td><td>홈앤쇼핑 파견, 이벤트·공식 사이트 수정 및 운영</td></tr>
          <tr><td>2024.09–11</td><td>피봇브릿지</td><td>기업 공식 사이트 신규 구축</td></tr>
          <tr><td>2019.09–2024.08</td><td>SM엔터테인먼트</td><td>SMTOWN 리뉴얼, Beyond LIVE, aespa 챗봇, 마케팅 앱 CMS</td></tr>
          <tr><td>2015.06–2019.02</td><td>이스트소프트</td><td>TeamUP 웹피드·클라우드·관리자, 이스트소프트·이스트시큐리티 웹사이트</td></tr>
          <tr><td>2014.07–2015.03</td><td>다바글로벌</td><td>기업 사이트 및 모바일 웹뷰</td></tr>
          <tr><td>2014.04–07</td><td>타츠타코리아</td><td>기업 공식 사이트·카탈로그</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>

<div class="row mt-4">
{% include about/skills.html title="Programming Skills" source=site.data.programming-skills %}
{% include about/skills.html title="Other Skills" source=site.data.other-skills %}
</div>

<div class="row">
{% include about/timeline.html %}
</div>
