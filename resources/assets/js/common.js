/*
    기본정보
    - 생성일: 2025-08-07
    - 파일명: common.js
    - 파일 목적: 전역 공통 기능 및 유틸 함수 정의
    - 포함 내용:
        1. 페이지 공통 초기화
        2. 전역 이벤트 핸들러
*/


document.addEventListener('DOMContentLoaded', () => {
    HeaderScroll.init();      
    SidebarToggle.init();         

    initTabComponents();      // 탭 초기화
});

// ==============================
// [상단 스크롤 시 헤더 고정/활성화]
// ==============================
const HeaderScroll = {
    init() {
        const allHeaders = document.querySelectorAll('.header');
        if (!allHeaders.length) return;

        // .fixed 있었던 요소는 기억시킴
        allHeaders.forEach((header) => {
            if (header.classList.contains('main')) {
                header.dataset.fixedOriginal = 'true';
            }
        });

        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const isScrolled = window.scrollY > 20;

                    allHeaders.forEach((header) => {

                        // fixed 원래 있었던 경우만 제어
                        if (header.dataset.fixedOriginal === 'true') {
                            if (isScrolled) {
                                header.classList.remove('main');
                            } else {
                                header.classList.add('main');
                            }
                        }
                    });

                    ticking = false;
                });

                ticking = true;
            }
        });
    }
};


// ==============================
// [모바일 사이드바 메뉴]
// ==============================
const SidebarToggle = {
    init() {
        const sidebar = document.getElementById('sidebar');
        const sidebarBg = document.querySelector('.mobile-sidebar-bg');
        const openButton = document.querySelector('.header-menu');
        const closeButton = document.querySelector('.btn-sidebar-close');

        if (!sidebar || !sidebarBg || !openButton || !closeButton) return;

        const openSidebar = () => {
            sidebar.classList.add('show');
            sidebarBg.classList.add('show');
            document.body.classList.add('scroll-lock');
        };

        const closeSidebar = () => {
            sidebar.classList.remove('show');
            sidebarBg.classList.remove('show');
            document.body.classList.remove('scroll-lock');
        };

        openButton.addEventListener('click', openSidebar);
        closeButton.addEventListener('click', closeSidebar);
        sidebarBg.addEventListener('click', closeSidebar);
    }
};