/* =========================
   1. DOM 요소 선택
   ========================= */

const header = document.querySelector('header');
const navMenu = document.querySelector('.nav-menu');
const menuToggle = document.querySelector('#menu-toggle');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTop = document.querySelector('#scroll-top');

const mainContent = document.querySelector('#main-content');
const contactSection = document.querySelector('#contact');

const projectList = document.querySelector('#project-list');
const projectStatus = document.querySelector('#project-status');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');


/* =========================
   2. 햄버거 메뉴
   ========================= */

menuToggle.addEventListener('click', () => {

    // active 클래스가 있으면 제거하고 없으면 추가
    const isOpen = navMenu.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.setAttribute(
        'aria-label',
        isOpen ? '메뉴 닫기' : '메뉴 열기'
    );
});


/* =========================
   3. 화면 전환 및 스크롤
   ========================= */

// 현재 화면 상태에 따라 메인과 Contact를 전환
const renderPage = (targetId) => {

    const isContact = targetId === 'contact';

    mainContent.hidden = isContact;
    contactSection.hidden = !isContact;

    // 메뉴 선택 후 햄버거 메뉴 닫기
    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '메뉴 열기');

    // 선택한 영역으로 이동
    const target = document.getElementById(targetId);

    if (target) {
        target.scrollIntoView({
            behavior: 'smooth'
        });
    }
};

// 페이지 내부의 앵커 링크 선택
const pageLinks = document.querySelectorAll('a[href^="#"]');

pageLinks.forEach((link) => {

    link.addEventListener('click', (event) => {

        // 브라우저의 기본 링크 동작 방지
        event.preventDefault();

        const hash = link.getAttribute('href');
        const targetId = hash.substring(1);

        // URL 변경
        if (window.location.hash !== hash) {
            history.pushState(null, '', hash);
        }

        renderPage(targetId);
    });
});

// 뒤로 가기와 앞으로 가기 처리
window.addEventListener('popstate', () => {

    const targetId = window.location.hash.substring(1);

    renderPage(targetId || 'hero');
});

// 새로고침 시 현재 URL에 맞는 화면 표시
if (window.location.hash) {
    renderPage(window.location.hash.substring(1));
}


/* =========================
   4. 스크롤 이벤트
   ========================= */

const handleScroll = () => {

    const scrollY = window.scrollY;

    // 60px 이상 스크롤하면 네비게이션 스타일 변경
    if (scrollY >= 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // 300px 이상 스크롤하면 맨 위로 이동 버튼 표시
    if (scrollY >= 300) {
        scrollTop.classList.add('active');
    } else {
        scrollTop.classList.remove('active');
    }
};

window.addEventListener('scroll', handleScroll, {
    passive: true
});

// 초기 스크롤 상태 반영
handleScroll();

// 맨 위로 이동
scrollTop.addEventListener('click', () => {

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});


/* =========================
   5. 다크 모드
   ========================= */

// 저장된 테마가 없으면 light 사용
let currentTheme = localStorage.getItem('theme') === 'dark'
    ? 'dark'
    : 'light';

// 현재 테마를 화면에 적용
const renderTheme = () => {

    document.documentElement.dataset.theme = currentTheme;

    themeToggle.textContent = currentTheme === 'dark'
        ? '라이트 모드'
        : '다크 모드';
};

// 초기 테마 적용
renderTheme();

themeToggle.addEventListener('click', () => {

    // 현재 테마 변경
    currentTheme = currentTheme === 'light'
        ? 'dark'
        : 'light';

    // 변경된 테마 저장
    localStorage.setItem('theme', currentTheme);

    // 화면 업데이트
    renderTheme();
});


/* =========================
   6. 스크롤 애니메이션
   ========================= */

const observerOptions = {
    threshold: 0.2
};

// 화면에 요소가 나타나는지 감지
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            // 애니메이션은 한 번만 실행
            observer.unobserve(entry.target);
        }
    });

}, observerOptions);

// 애니메이션 적용 함수
const observeElement = (element) => {

    element.classList.add('reveal');
    observer.observe(element);
};

// 자기소개 카드 및 프로젝트 제목에 애니메이션 적용
const revealElements = document.querySelectorAll(
    '.about-card, #projects h2'
);

revealElements.forEach(observeElement);


/* =========================
   7. 문의 폼 유효성 검사
   ========================= */

const fields = [
    document.querySelector('#name'),
    document.querySelector('#email'),
    document.querySelector('#message')
];

// 각각의 입력값 검사
const validateField = (field) => {

    const value = field.value.trim();

    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    let errorMessage = '';

    // 필수값 검사
    if (value === '') {

        errorMessage = '필수 입력 항목입니다.';

    // 이메일 형식 검사
    } else if (
        field.id === 'email' &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {

        errorMessage = '올바른 이메일 형식을 입력해주세요.';
    }

    // 에러 메시지 화면에 출력
    errorElement.textContent = errorMessage;

    field.setAttribute(
        'aria-invalid',
        errorMessage !== ''
    );

    return errorMessage === '';
};

// 입력할 때마다 유효성 검사
fields.forEach((field) => {

    field.addEventListener('input', () => {

        validateField(field);
        formStatus.textContent = '';
    });
});

// 폼 제출 이벤트
contactForm.addEventListener('submit', (event) => {

    // 실제 페이지 이동 및 새로고침 방지
    event.preventDefault();

    let isValid = true;

    // 모든 입력값 검사
    fields.forEach((field) => {

        if (!validateField(field)) {
            isValid = false;
        }
    });

    // 모든 입력값이 유효한 경우
    if (isValid) {

        formStatus.textContent =
            '문의 내용이 정상적으로 입력되었습니다.';

        contactForm.reset();

    } else {

        formStatus.textContent = '';

        // 첫 번째 잘못된 필드로 이동
        const invalidField = fields.find(
            (field) => field.getAttribute('aria-invalid') === 'true'
        );

        invalidField?.focus();
    }
});

/* =========================
   8. GitHub API 연동 및 필터링
   ========================= */

const username = 'dlsmfcks';

const apiUrl =
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

const projectFilters = document.querySelector('#project-filters');

// 현재 프로젝트 상태
let projectState = {
    status: 'loading',
    repositories: []
};

// 현재 선택된 언어
// null은 전체 프로젝트를 의미
let selectedLanguage = null;


/* 외부 데이터를 HTML에 안전하게 표시 */
const escapeHTML = (value) => {

    const characters = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };

    return String(value).replace(
        /[&<>"']/g,
        (character) => characters[character]
    );
};


/* =========================
   8-1. 언어별 필터 버튼 생성
   ========================= */

const renderFilters = () => {

    // 기존 필터 초기화
    projectFilters.innerHTML = '';
    projectFilters.hidden = true;

    // 성공 상태이며 저장소가 있는 경우에만 생성
    if (
        projectState.status !== 'success' ||
        projectState.repositories.length === 0
    ) {
        return;
    }

    // 저장소에서 언어 추출 및 중복 제거
    const languages = [
        ...new Set(
            projectState.repositories.map(
                (repo) => repo.language || '미분류'
            )
        )
    ].sort();

    // 전체 보기 옵션 추가
    const filters = [null, ...languages];

    projectFilters.hidden = false;

    filters.forEach((language) => {

        const button = document.createElement('button');

        button.type = 'button';
        button.classList.add('filter-btn');

        // null이면 전체, 아니면 해당 언어 표시
        button.textContent = language ?? '전체';

        // 현재 선택된 버튼에 active 적용
        if (selectedLanguage === language) {
            button.classList.add('active');
        }

        button.setAttribute(
            'aria-pressed',
            selectedLanguage === language
        );

        // 필터 버튼 클릭 이벤트
        button.addEventListener('click', () => {

            // 선택된 언어 상태 변경
            selectedLanguage = language;

            // 기존 버튼의 선택 상태 초기화
            const buttons = document.querySelectorAll(
                '.filter-btn'
            );

            buttons.forEach((item) => {
                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');
            });

            // 현재 버튼 활성화
            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            // 선택된 언어에 맞춰 프로젝트 렌더링
            renderProjects();
        });

        // 필터 영역에 버튼 추가
        projectFilters.appendChild(button);
    });
};


/* =========================
   8-2. 프로젝트 렌더링
   ========================= */

const renderProjects = () => {

    projectList.innerHTML = '';
    projectStatus.textContent = '';

    // 로딩 상태
    if (projectState.status === 'loading') {

        projectStatus.textContent =
            '프로젝트를 불러오는 중입니다...';

        return;
    }

    // 에러 상태
    if (projectState.status === 'error') {

        projectStatus.textContent =
            '프로젝트를 불러올 수 없습니다. ';

        const retryButton = document.createElement('button');

        retryButton.textContent = '재시도';
        retryButton.type = 'button';

        retryButton.addEventListener('click', loadProjects);

        projectStatus.appendChild(retryButton);

        return;
    }

    // 선택된 언어에 맞는 프로젝트 필터링
    const filteredRepositories =
        selectedLanguage === null

            // 전체 프로젝트 표시
            ? projectState.repositories

            // 선택된 언어만 표시
            : projectState.repositories.filter(
                (repo) =>
                    (repo.language || '미분류') === selectedLanguage
            );

    // 빈 상태
    if (filteredRepositories.length === 0) {

        projectStatus.textContent =
            '표시할 프로젝트가 없습니다.';

        return;
    }

    // 프로젝트를 HTML 카드로 변환
    projectList.innerHTML = filteredRepositories
        .map((repository) => {

            // 구조분해 할당
            const {
                name,
                description,
                language,
                stargazers_count
            } = repository;

            const repositoryUrl =
                `https://github.com/${username}/${encodeURIComponent(name)}`;

            return `
                <article class="project-card">

                    <h3>${escapeHTML(name)}</h3>

                    <p>
                        ${escapeHTML(description || '프로젝트 설명이 없습니다.')}
                    </p>

                    <p>
                        언어: ${escapeHTML(language || '미분류')}
                    </p>

                    <p>
                        ★ ${escapeHTML(stargazers_count)}
                    </p>

                    <a href="${repositoryUrl}"
                       target="_blank"
                       rel="noopener noreferrer">
                        GitHub에서 보기 →
                    </a>

                </article>
            `;
        })
        .join('');

    // 생성된 카드에 애니메이션 적용
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(observeElement);
};


/* =========================
   8-3. GitHub API 호출
   ========================= */

const loadProjects = async () => {

    // API 호출 전 상태 초기화
    projectState = {
        status: 'loading',
        repositories: []
    };

    selectedLanguage = null;

    renderFilters();
    renderProjects();

    try {

        const response = await fetch(apiUrl);

        // HTTP 오류 검사
        if (!response.ok) {

            throw new Error(`HTTP Error: ${response.status}`);
        }

        // JSON 데이터를 JavaScript 객체로 변환
        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error('Invalid repository data');
        }

        // 코디세이 관련 저장소만 가져오기
        projectState = {
            status: 'success',
            repositories: repositories.filter(
                (repo) =>
                    repo.name.toLowerCase().startsWith('codyssey-')
            )
        };

    } catch (error) {

        console.error('GitHub API Error:', error);

        projectState = {
            status: 'error',
            repositories: []
        };
    }

    // API 응답에 맞춰 필터 버튼과 프로젝트 생성
    renderFilters();
    renderProjects();
};

// 페이지 실행 시 GitHub API 호출
loadProjects();