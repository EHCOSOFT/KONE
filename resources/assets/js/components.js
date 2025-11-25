/*
기본정보
- 생성일: 2025-08-05
- 파일명: components.js
- 파일 목적: 공통 UI 컴포넌트 반환 함수 정의
*/

// ==============================
// [탭 컴포넌트]
// ==============================
// - .tab-container 내 탭 UI 지원
// - .link-tab은 href 링크 이동 처리 (JS 미개입)
// - .content-tab은 tab-content 요소와 연결되어 콘텐츠 전환 처리
// - 탭 활성화 시 .active 클래스 토글
// - 재사용 가능한 초기화 함수
// ==============================

function initTabComponents(containerSelector = '.tab-container') {
    const containers = document.querySelectorAll(containerSelector);

    containers.forEach(container => {
        const isContentTab = container.classList.contains('content-tab');

        if (!isContentTab) return; // 링크 탭은 건너뜀

        const tabs = container.querySelectorAll('.tab');
        const contents = container.querySelectorAll('.tab-content');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.dataset.tab;
                if (!targetId) return;

                // 탭 active 클래스 처리
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // 콘텐츠 active 클래스 처리
                contents.forEach(content => {
                    content.classList.toggle('active', content.id === targetId);
                });
            });
        });
    });
}
