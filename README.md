# Codyssey - Portfolio Website

## 1. 프로젝트 소개

Codyssey 미션을 수행하며 순수 HTML, CSS, JavaScript를 활용한
반응형 개인 포트폴리오 웹사이트를 제작하였다.

자기소개, 기술 스택, GitHub 프로젝트를 확인할 수 있도록 구성하였으며,
사용자 이벤트에 따른 DOM 조작과 상태 변경을 구현하였다.

또한 GitHub API를 연동하여 저장소 정보를 동적으로 표시하고,
GitHub Pages를 통해 웹사이트를 배포하였다.

- 개발자: 이민재
- 소속: 충남대학교 컴퓨터융합학부 25학번
- 배포 URL: https://dlsmfcks.github.io/Codyssey-website/

## 2. 사용 기술

| 기술 | 사용 목적 |
| --- | --- |
| HTML5 | 시맨틱 태그를 활용한 웹페이지 구조 설계 |
| CSS3 | 스타일링 및 반응형 레이아웃 구현 |
| JavaScript (ES6+) | DOM 조작, 이벤트 처리 및 상태 관리 |
| GitHub REST API | GitHub 저장소 데이터 조회 |
| LocalStorage | 다크 모드 설정 저장 |
| Git / GitHub | 소스 코드 및 버전 관리 |
| GitHub Pages | 웹사이트 배포 |
| VS Code / Live Server | 개발 환경 구성 및 실시간 실행 |

외부 프레임워크나 라이브러리 없이 순수 HTML, CSS, JavaScript로 구현하였다.

## 3. 프로젝트 구조

```text
Codyssey-website/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── profile.png
│   └── screenshots/
│       ├── desktop1.png
        ├── desktop2.png
│       ├── mobile.png
│       └── darkmode.png
└── README.md
```

## 4. 주요 기능

### 4.1 반응형 웹사이트

- 모바일 퍼스트 방식으로 CSS 작성
- Flexbox를 활용한 네비게이션 및 자기소개 배치
- CSS Grid를 활용한 반응형 프로젝트 카드 배치
- 화면 크기에 따른 햄버거 메뉴 표시
- Hero, About, Skills, Projects, Contact, Footer 구성
- About 영역 내부에 Skills 영역 배치

### 4.2 사용자 인터랙션

- 모바일 햄버거 메뉴 열기 및 닫기
- 네비게이션 클릭 시 부드러운 스크롤
- 스크롤 위치에 따른 네비게이션 배경색 변경
- 페이지 상단으로 이동하는 버튼
- Intersection Observer를 활용한 스크롤 애니메이션
- Contact 메뉴 클릭 시 별도의 문의 화면 표시

### 4.3 다크 모드

CSS 변수와 data-theme 속성을 사용하여 라이트 모드와
다크 모드를 전환하도록 구현하였다.

선택된 테마는 LocalStorage에 저장하여 페이지를 새로고침한
이후에도 유지되도록 하였다.

### 4.4 GitHub API 연동

fetch와 async/await를 사용하여 GitHub 저장소 정보를
비동기 방식으로 가져오도록 구현하였다.

사용 API:

```text
https://api.github.com/users/dlsmfcks/repos
```

API 응답 데이터를 map()으로 변환하여 프로젝트 카드를
동적으로 생성하였다.

filter()를 활용하여 Codyssey 관련 저장소만 표시하도록 구성하였다.

다음 네 가지 상태를 처리하도록 구현하였다.

| 상태 | 화면 표시 |
| --- | --- |
| Loading | 프로젝트를 불러오는 중입니다. |
| Success | 프로젝트 카드 목록 |
| Error | 오류 메시지 및 재시도 버튼 |
| Empty | 표시할 프로젝트가 없습니다. |

try/catch와 HTTP 응답 상태 검사를 통해 API 요청 오류를 처리하였다.

### 4.5 문의 폼 유효성 검사

- 이름, 이메일, 메시지 입력
- 필수 입력값 검사
- 정규표현식을 활용한 이메일 형식 검사
- 입력 필드 근처에 오류 메시지 표시
- event.preventDefault()를 활용한 기본 제출 동작 방지
- 유효성 검사 성공 시 성공 메시지 표시

문의 폼은 입력값 검증 기능을 구현하였으며,
실제 이메일 전송 기능은 포함하지 않았다.

## 5. 상태 관리 및 렌더링

사용자 이벤트에 따라 상태를 변경하고,
변경된 상태를 DOM에 반영하도록 구현하였다.

| 사용자 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 다크 모드 클릭 | currentTheme 변경 | 테마 전환 |
| Contact 클릭 | 화면 표시 상태 변경 | 문의 화면 표시 |
| GitHub API 호출 | projectState 변경 | 프로젝트 목록 및 상태 메시지 표시 |
| 폼 입력 | 유효성 검사 결과 변경 | 오류 메시지 표시 또는 제거 |
| 필터 클릭 | selectedLanguage 변경 | 프로젝트 목록 변경 |

## 6. 보너스 과제 - 언어별 프로젝트 필터링

GitHub API에서 가져온 저장소의 대표 언어를 기준으로
프로젝트 필터 버튼을 자동 생성하였다.

- map()으로 저장소의 언어 정보 추출
- Set을 활용한 중복 언어 제거
- 필터 버튼 동적 생성
- filter()를 활용한 언어별 프로젝트 분류

새로운 언어의 Codyssey 저장소가 추가되면
API 데이터를 기반으로 필터 버튼도 자동으로 생성된다.

필터를 변경할 때는 기존에 가져온 데이터를 사용하여
추가 API 요청 없이 프로젝트 목록을 갱신하도록 구현하였다.

## 7. 주요 설정값

| 항목 | 설정값 |
| --- | --- |
| 네비게이션 스타일 변경 | 60px |
| 스크롤 탑 버튼 표시 | 300px |
| Intersection Observer threshold | 0.2 |
| 태블릿 브레이크포인트 | 768px |
| 데스크톱 브레이크포인트 | 1024px |
| 테마 저장 방식 | LocalStorage |

## 8. 실행 화면

### 데스크톱

![Desktop](images/screenshots/desktop1.png)
![Desktop](images/screenshots/desktop2.png)

### 모바일

![Mobile](images/screenshots/mobile.png)

### 다크 모드

![Dark Mode](images/screenshots/darkmode.png)

## 9. 실행 방법

1. GitHub 저장소를 Clone한다.
2. VS Code에서 프로젝트 폴더를 연다.
3. Live Server 확장 프로그램을 설치한다.
4. index.html 파일을 우클릭한 후 Open with Live Server를 실행한다.

## 10. 학습 내용 및 느낀 점

이번 미션을 통해 HTML, CSS, JavaScript의 역할과
서로 연결되어 동작하는 과정을 이해할 수 있었다.

특히 사용자 이벤트가 발생한 이후 상태를 변경하고,
변경된 상태에 따라 DOM을 업데이트하는 흐름을 학습하였다.

GitHub API를 연동하면서 비동기 데이터 처리와
로딩, 성공, 오류, 빈 상태를 구분하는 방법을 익혔다.

또한 반응형 웹사이트 구현과 GitHub Pages 배포를 통해
웹사이트의 개발부터 배포까지의 과정을 경험하였다.