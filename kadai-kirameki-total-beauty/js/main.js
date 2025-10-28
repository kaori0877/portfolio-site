/* global $, google */


// Google Mapの設定
function initMap() {
  // マップの作成
  var latlng = new google.maps.LatLng(35.6613567, 139.7035787); /* 座標 */
  var myOptions = {
    zoom: 16, /* 拡大比率 */
    center: latlng, /* 表示するマップの中心座標 */
    scrollwheel: false, /* マウスのホイールでマップを拡大縮小させるかどうか */
    disableDoubleClickZoom: true, /* ダブルクリックでのマップの拡大縮小を禁止するかどうか */
    draggable: false, /* マーカーをドラッグで移動可能にするかどうか */
    mapTypeControlOptions: { mapTypeIds: ['style', google.maps.MapTypeId.ROADMAP] } /* 地図の種類（通常のマップ） */
  };

  // マップの表示
  var map = new google.maps.Map(document.getElementById('google-maps'), myOptions);
}


// スライドショーの設定
$('.swiper-wrapper').slick({
  autoplay: true,
  autoplaySpeed: 5000,
});


// フェードインの設定
$('.point01').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInUp');
      this.destroy();
    }
  },

  offset: '60%',
});
$('.point02').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInUp');
      this.destroy();
    }
  },

  offset: '60%',
});


// アコーディオンの設定
  $(function(){
  $('.accordion dt').click(function(){
    $(this).next('.accordion dd').slideToggle();
    $(this).toggleClass("open");
  });
});


// ハンバーガーメニューの設定
$('.hamburger-icon').on('click', function(){
  var content = $('.hamburger-nav');

  if (content.is(':visible')) {
    content.slideUp();
  } else {
    content.slideDown();
  }
});


$('a.nav-button, .cotact-button').click(function() { return false; });