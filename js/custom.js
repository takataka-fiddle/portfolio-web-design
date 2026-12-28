//プログレスバー
const progressBar = document.querySelector('.progress_bar');

window.addEventListener('scroll', () => {
  const scrollableHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrollPercentage = (window.scrollY / scrollableHeight) * 100;
  progressBar.style.height = scrollPercentage + '%';
});

//ハンバーガー開く
$(function() {
$('.hamburger').click(function() {
    $(this).toggleClass('active');

    if ($(this).hasClass('active')) {
        $('.sm_nav_wrap').addClass('active');
    } else {
        $('.sm_nav_wrap').removeClass('active');
    } 
  
});
});
//ハンバーガー閉じておく
$(function() {
$('.sm_nav_wrap a[href]').click(function() {
    $('.sm_nav_wrap').removeClass('active');
   $('.hamburger').removeClass('active');

});
});

//クリックで閉じる
$(document).click(function(event) {
    // クリックされた要素がハンバーガーボタン、またはメニュー本体、またはその子要素でなければ閉じる
    if (!$(event.target).closest('.hamburger, .globalMenuSp').length) {
        if ($('.sm_nav_wrap').hasClass('active')) {
            $('.sm_nav_wrap').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    }
});

//パララックス
let bg = document.getElementById('bg')
const rate = 5

window.addEventListener('scroll', function () {
  let y = window.scrollY
  bg.style.backgroundPositionY = `-${y / rate}px`
})
