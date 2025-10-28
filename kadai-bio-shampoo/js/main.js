/* globals $ */
$('.offer-img').waypoint({
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInUp');
      this.destroy();
    }
  },

  offset: '50%',
});


$('.exhibit-img').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInRight');
      this.destroy();
    }
  },

  offset: '60%',
});


$('.exhibit-img02').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInLeft');
      this.destroy();
    }
  },

  offset: '60%',
});


$('.point-pct-r').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInRight');
      this.destroy();
    }
  },

  offset: '60%',
});


$('.point-pct-l').waypoint({  
  handler: function(direction) {
    if (direction === 'down') {
      $(this.element).addClass('animate__fadeInLeft');
      this.destroy();
    }
  },

  offset: '60%',
});


$('.contact-btn').on('click', function(e) {
  e.preventDefault();
  var username     = $('#username').val();  /* お名前 */
  var userkana     = $('#userkana').val();  /* フリガナ */
  var postalcode   =$('#postalcode').val(); /*郵便番号*/
  var prefectures =$('.contact_parts01').val(); /*都道府県*/
  var municipality =$('#municipality').val(); /*市区町村*/
  var telno        = $('#telno').val();     /* 電話番号 */
  var email        = $('#email').val();     /* メールアドレス */
  var password    =$('#password').val(); /* パスワード */
  var radiobtn   =$('input:radio[name="example"]:checked').val(); /*ラジオボタン*/

  var error_text = '';    /* エラーの説明が入る変数 */

  if (username.trim() === '') {
    error_text = 'お名前を入力してください';
  }
  else if (userkana.trim() === '') {
    error_text = 'フリガナを入力してください';
  }
  else if (!userkana.match(/^[ァ-ヴ　]+$/)) {
    error_text = 'フリガナには全角のカタカナとスペースのみを入力してください';
  }
  else if (postalcode.trim() === '') {
    error_text = '郵便番号を入力してください';
  }
  else if (!postalcode.match(/^[0-9]{7}$/)) {
    error_text = '郵便番号を正しい書式で入力してください';
  }
  else if (prefectures.trim() === '') {
    error_text = '都道府県を選択してください';
  }
  else if (municipality.trim() === '') {
    error_text = '市区町村を入力してください';
  }
  else if (!municipality.match(/^[^ -~｡-ﾟ]+$/)) {
    error_text = '市区町村は全角で入力してください';
  }
  else if (telno.trim() === '') {
    error_text = '電話番号を入力してください';
  }
  else if (!telno.match(/^0[0-9]{9,10}$/)) {
    error_text = '電話番号を正しい書式で入力してください';
  }
  else if (email.trim() === '') {
    error_text = 'メールアドレスを入力してください';
  }
  else if (!email.match(/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/)) {
    error_text = 'メールアドレスを正しい書式で入力してください';
  }
  else if (password.trim() === '') {
    error_text = 'パスワードを入力してください';
  }
  else if (!password.match(/^[a-zA-Z0-9]{4,}$/)) {
    error_text = 'パスワードを正しい書式で入力してください';
  }
  else if (radiobtn === undefined) {
    error_text = 'お支払い方法を選択してください';
  }
  

  // エラー内容を表示する
  $('#form_has_error').text(error_text);

  // エラーがなければ送信する
  if (error_text === '') {
    //$('#contact_form').submit();
  }
});