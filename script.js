// 페이지의 모든 콘텐츠가 로드되면 실행
document.addEventListener('DOMContentLoaded', function() {
    // id가 'current-year'인 요소를 찾아서
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        // 현재 연도를 가져와서 텍스트로 넣어줌
        yearSpan.textContent = new Date().getFullYear();
    }
});
