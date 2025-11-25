/*
    기본정보
    - 생성일: 2025-08-07
    - 파일명: main.js
    - 파일 목적: 페이지별 스크립트
*/

// ==============================
// [Main Page - 비행기 애니메이션 전용]
// ==============================
window.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({

        // ✅ PC 전용 (992px 이상)
        "(min-width: 992px)": function () {
            const path = document.querySelector('.main-our-icon.pc .svg-path path');
            const plane = document.querySelector('.main-our-icon.pc .svg-plane');
            const container = document.querySelector('.main-our-icon.pc');

            if (!path || !plane || !container) return;

            const pathLength = path.getTotalLength();

            gsap.set(path, {
                strokeDasharray: pathLength,
                strokeDashoffset: -pathLength
            });
            gsap.set(plane, {
                opacity: 0,
                x: 0,
                y: 0
            });

            ScrollTrigger.create({
                trigger: container,
                start: "top 85%",
                once: true,
                onEnter: () => {
                    gsap.to(path, {
                        strokeDashoffset: 0,
                        duration: 1.4,
                        ease: "power2.out",
                        onComplete: () => {
                            gsap.to(plane, {
                                x: 144,
                                y: -132,
                                opacity: 1,
                                duration: 1,
                                ease: "power2.inOut"
                            });
                        }
                    });
                }
            });
        },

        // ✅ 모바일 전용 (991px 이하)
        "(max-width: 991px)": function () {
            const path = document.querySelector('.main-our-icon.mo .svg-path');
            const plane = document.querySelector('.main-our-icon.mo .svg-plane');
            const container = document.querySelector('.main-our-icon.mo');

            if (!path || !plane || !container) return;

            gsap.set(path, {
                strokeDasharray: 400,
                strokeDashoffset: -400
            });
            gsap.set(plane, {
                opacity: 0,
                x: 0,
                y: 0
            });

            ScrollTrigger.create({
                trigger: container,
                start: "top 85%",
                once: true,
                onEnter: () => {
                    gsap.to(path, {
                        strokeDashoffset: 0,
                        duration: 1.4,
                        ease: "power2.out",
                        onComplete: () => {
                            gsap.to(plane, {
                                x: 59,
                                y: -56,
                                opacity: 1,
                                duration: 1,
                                ease: "power2.inOut"
                            });
                        }
                    });
                }
            });
        }

    });
});


window.addEventListener("load", function () {
    const hash = window.location.hash;
    if (hash) {
        const target = document.querySelector(hash);
        if (target) {
            const headerOffset = 120; // 헤더 높이
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    }
});