---
layout: page
title: IT 인프라·보안
permalink: /infrastructure-security/
weight: 4
---

# **IT Infrastructure & Security**

웹서비스 구축 및 유지보수 10년 5개월의 경험을 바탕으로 IT 인프라·정보보안 직무로 전환합니다.
교육 및 개인 홈랩에서 구성, 검증, 문제 해결 과정을 직접 수행하고 기록했습니다.

> 본 자료는 상용 인프라 운영 경력이 아닌 교육 및 개인 실습 성과입니다.
> KH정보교육원 IT 인프라·정보보안 900시간 수료 (2026.06.18–12.03)

## 메뉴

- [소개](#소개)
- [SecureNet 홈랩](#securenet-홈랩)
- [Wazuh SOC 실습](#wazuh-soc-실습)
- [운영·장애 대응](#운영장애-대응)
- [기술문서 전체 보기](#기술문서-전체-보기)

---

## 소개

- **SecureNet 홈랩** — VMware / Rocky Linux / Sophos / Apache / MySQL / Snort
- **Wazuh SOC 개인 실습** — Linux·Windows Agent / 인증 실패 및 파일 변경 이벤트
- **운영 및 장애 대응** — 서비스 상태 확인 / 통신 경로 점검 / 결과 문서화

## SecureNet 홈랩

2026.11 | VMware 기반 개인 홈랩 재구축

서비스망(DMZ 172.20.10.0/24), 데이터베이스망(172.20.20.0/24), 관리망(172.20.30.0/24)을 분리하고
필요한 통신만 허용했습니다. Bastion을 통해 관리 접속 경로를 통제하고 IDS(Snort)에서 테스트
트래픽을 탐지했습니다.

- Sophos UTM: WAN / NAT / Firewall, 최소 통신 허용 정책
  - WEB → DB TCP 3306 허용 / TCP 22 차단 검증
  - Bastion → 내부 서버 SSH 허용, 서비스 응답과 실제 인증 확인
  - 설치용 HTTP/HTTPS 허용 정책은 설치 후 제거
- Rocky Linux 8.10 · Apache · MySQL 8.0
  - 고정 IP·게이트웨이, systemd 서비스 활성화, 호스트 방화벽
  - WEB 전용 DB 계정에 필요한 데이터 조작 권한만 부여
  - Apache HTTP 200 응답, WEB에서 DB 포트 및 원격 인증 검증
- 관리망 운영 및 장애 해결 (Bastion SSH · DNS · NTP)
  - 장애 사례: chronyd 실행 중 시간 동기화 실패 → Bastion DNS 허용 규칙 누락 확인
    → 규칙 재생성 후 이름 해석 및 시간 동기화 재확인
  - 문제 해결 순서: 서비스 상태 → 네트워크 설정 → DNS → 방화벽 정책 → 재검증
- Snort IDS 및 로그 운영 (Snort 2.9.20 · systemd · 두 인터페이스 감시)
  - ICMP, HTTP, MySQL, SSH 테스트 트래픽 사용자 정의 탐지 규칙
  - 재부팅 후 자동 실행과 신규 로그 생성 검증
  - 탐지 기록은 실제 공격 확정이나 모든 트래픽 탐지를 의미하지 않습니다.

구성도는 원본 기술문서의 네트워크 설정을 바탕으로 재작성했습니다. IDS는 이중 NIC 기반 실습
구성으로, 전체 트래픽 가시성을 보장하는 미러링 환경은 아닙니다.

## Wazuh SOC 실습

2026.11 | 별도 개인 실습 환경 (SecureNet 홈랩과 별도 프로젝트)

중앙 Wazuh 서버와 Linux·Windows Agent를 구성하고 호스트에서 발생한 이벤트를 중앙에서
확인했습니다.

- Linux Agent: SSH 인증 실패, 파일 변경(FIM) 이벤트
- Windows Agent: 로그인 실패 이벤트 (Event ID 4625)
- 원본 시스템 로그와 탐지 결과를 대조해 이벤트 발생 여부 및 수집 경로 검증

이 내용은 기존 이력서에 기록된 개인 실습을 정리한 것이며, Wazuh 원본 캡처는 현재 자료에
포함되어 있지 않습니다.

## 운영·장애 대응

1. **서비스 상태 확인** — systemctl, ss, curl로 프로세스 및 서비스 응답 상태 확인
2. **통신 경로 확인** — IP, 게이트웨이, DNS 및 nc를 활용한 포트 연결 점검
3. **접근 정책 확인** — Sophos·firewalld 정책, 출발지·목적지·서비스 구분
4. **로그 및 재검증** — Snort·Wazuh 이벤트 확인, 변경 전후 결과 기록 및 재검증

10년 5개월간 웹서비스 구축과 유지보수 업무를 수행하며 오류 재현, 변경사항 반영, 협업 경험을
쌓았습니다. 이를 인프라 운영 절차와 장애 대응 업무에 연결하고자 합니다.

## 기술문서 전체 보기

아래에서 원본 PDF를 그대로 볼 수 있습니다.

<style>
.pdf-viewer { width: 100%; height: 80vh; min-height: 480px; border: 1px solid #ddd; border-radius: 8px; }
@media (max-width: 768px) { .pdf-viewer { height: 65vh; min-height: 360px; } }
</style>

### 1. 포트폴리오 요약본 (8페이지)

[새 탭에서 열기]({{ site.baseurl }}/assets/files/01-portfolio.pdf){:target="_blank"} ·
[다운로드]({{ site.baseurl }}/assets/files/01-portfolio.pdf){:download=""}

<iframe class="pdf-viewer" src="{{ site.baseurl }}/assets/files/01-portfolio.pdf" title="포트폴리오 요약본 PDF"></iframe>

### 2. SecureNet 인프라 구축 및 운영 기술문서 (105페이지)

[새 탭에서 열기]({{ site.baseurl }}/assets/files/02-technical-document.pdf){:target="_blank"} ·
[다운로드]({{ site.baseurl }}/assets/files/02-technical-document.pdf){:download=""}

<iframe class="pdf-viewer" src="{{ site.baseurl }}/assets/files/02-technical-document.pdf" title="SecureNet 기술문서 PDF"></iframe>

### 3. 이력서·경력기술서 (2페이지)

[새 탭에서 열기]({{ site.baseurl }}/assets/files/03-securenet-resume.pdf){:target="_blank"} ·
[다운로드]({{ site.baseurl }}/assets/files/03-securenet-resume.pdf){:download=""}

<iframe class="pdf-viewer" src="{{ site.baseurl }}/assets/files/03-securenet-resume.pdf" title="이력서 PDF"></iframe>
