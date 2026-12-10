// 앱 안에서 열었을 때만 '← Back' 을 보여 준다(웹에서 직접 연 경우엔 돌아갈 곳이 없음)
const back = document.querySelector('.back');
if (back && history.length > 1) {
  back.hidden = false;
  back.addEventListener('click', (e) => { e.preventDefault(); history.back(); });
}
