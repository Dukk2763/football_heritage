(()=>{
  'use strict';
  const guest=window.FHGuest,open=document.getElementById('playerOpen');
  if(!guest||!open)return;
  open.hidden=false;
  const dialog=document.createElement('dialog');
  dialog.id='playerHub';
  dialog.setAttribute('aria-labelledby','playerHeading');
  dialog.innerHTML=`<header><h2 id="playerHeading">Tài khoản</h2><button type="button" aria-label="Đóng">×</button></header>
    <nav></nav><section></section><p role="status"></p>`;
  document.body.append(dialog);
  const nav=dialog.querySelector('nav'),main=dialog.querySelector('section'),status=dialog.querySelector('[role=status]');
  const $=id=>main.querySelector('#'+id);
  const ui=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
  const num=value=>Number(value).toLocaleString('vi-VN');
  let data,mode,draft,busy=false,view=0;
  function portrait(el,value){
    if(value?.startsWith('data:image/webp;base64,')){
      const img=new Image();img.alt='';img.src=value;el.replaceChildren(img);
    }else el.textContent=value||'⚽';
  }
  async function load(){
    data=await guest.player('me');
    if(data.profile){
      portrait(open,data.profile.avatar);
      open.title='Hồ sơ · '+data.profile.nickname;
    }
  }
  function message(text,bad=false){status.textContent=text;status.classList.toggle('bad',bad)}
  async function submit(op,body){
    if(busy)return;
    busy=true;dialog.setAttribute('aria-busy','true');message('Đang lưu…');
    try{
      await guest.player(op,body);
      if(op==='changeEmail')alert('Đã đổi email và đăng xuất mọi thiết bị. Hãy đăng nhập bằng email mới.');
      if(op==='changePassword'||op==='resetPassword')alert('Đã cập nhật mật khẩu và đăng xuất mọi thiết bị. Hãy đăng nhập lại.');
      if(op!=='profile'){location.reload();return}
      draft=null;await load();await render('profile');message('Đã lưu hồ sơ.');
    }catch(e){message(e.message,true)}
    finally{busy=false;dialog.removeAttribute('aria-busy')}
  }
  function optIn(){
    return '<label class="ph-share"><input type="checkbox" id="listed"> Hiện tên, ảnh, điểm và số pack trên bảng xếp hạng</label>';
  }
  async function render(next){
    const id=++view;
    dialog.scrollTop=0;mode=next;message('');main.replaceChildren();nav.replaceChildren();
    for(const [key,label] of [...(data.profile?[['profile','Hồ sơ']]:[['login','Đăng nhập'],['register','Đăng ký']]),['board','Bảng xếp hạng']]){
      const button=ui('button',label);
      button.setAttribute('aria-pressed',String(key===mode));
      button.onclick=()=>render(key).catch(e=>message(e.message,true));
      nav.append(button);
    }
    if(['email','change','reset'].includes(next)){
      nav.replaceChildren();
      const back=ui('button',next==='reset'?'← Quay lại đăng nhập':'← Quay lại hồ sơ');
      back.className='ph-back';back.type='button';
      back.onclick=()=>render(next==='reset'?'login':'profile');
      nav.append(back);
    }
    if(mode==='board'){
      main.innerHTML='<h3>Top 100 theo điểm hiện có</h3><p>Khi bằng điểm, người đã mở nhiều pack hơn xếp trước.</p>';
      const {rows}=await guest.player('board');
      if(id!==view)return;
      if(!rows.length)main.append(ui('p','Chưa có người chơi tham gia. Bật hiển thị trong hồ sơ để góp mặt.'));
      rows.forEach((r,i)=>{
        const row=ui('div',''),pic=ui('span',''),info=ui('div','');
        row.className='ph-rank'+(r.me?' mine':'');pic.className='ph-pic';portrait(pic,r.avatar);
        info.append(ui('b',r.nickname+(r.me?' (bạn)':'')),ui('small',num(r.packs)+' pack'));
        row.append(ui('span','#'+(i+1)),pic,info,ui('strong',num(r.points)+' đ'));main.append(row);
      });
      return;
    }
    if(mode==='profile'){
      const p=data.profile,w=guest.read();
      main.innerHTML=`<form><div class="ph-summary"><span class="ph-pic" id="pic"></span><div><b id="email"></b><small id="stats"></small></div></div>
        <label>Tên hiển thị<input id="nickname" required minlength="2" maxlength="30"></label>
        <div class="ph-photoHead"><strong>Ảnh đại diện</strong><button type="button" id="pickPhoto">↑ Tải ảnh lên</button></div>
        <input id="upload" type="file" hidden accept="image/jpeg,image/png,image/webp">
        <div id="avatars" role="group" aria-label="Chọn ảnh đại diện"></div>
        <label class="ph-visibility"><span>Hiện trên bảng xếp hạng<small>Công khai tên, ảnh, điểm và số pack</small></span><input type="checkbox" role="switch" id="listed"></label>
        <button class="ph-primary">Lưu hồ sơ</button></form>
        <div class="ph-security"><button id="editEmail">Đổi email</button><button id="change">Đổi mật khẩu</button></div>
        <button id="exit">Đăng xuất</button>`;
      $('pickPhoto').onclick=()=>$('upload').click();
      $('nickname').value=draft?.nickname??p.nickname;$('listed').checked=draft?.listed??!!p.listed;
      $('email').textContent=p.email;$('stats').textContent=num(w.points)+' điểm · '+num(w.opened)+' pack · '+num(Object.keys(w.owned).length)+' cầu thủ';
      let avatar=draft?.avatar;
      function selectAvatar(value){
        portrait($('pic'),value);
        for(const button of $('avatars').children)button.setAttribute('aria-pressed',String(button.textContent===value));
      }
      data.avatars.forEach(v=>{
        const b=ui('button',v);b.type='button';b.onclick=()=>{avatar=v;selectAvatar(v)};$('avatars').append(b);
      });
      selectAvatar(avatar||p.avatar);
      $('upload').onchange=async()=>{
        const file=$('upload').files[0];
        if(!file)return;
        if(file.size>5242880||!['image/png','image/jpeg','image/webp'].includes(file.type))return message('Chọn ảnh JPG, PNG hoặc WebP tối đa 5 MB.',true);
        try{
          const img=await createImageBitmap(file);
          if(view!==id){img.close();return}
          const c=document.createElement('canvas');c.width=c.height=144;
          const side=Math.min(img.width,img.height);
          c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,144,144);
          img.close();avatar=c.toDataURL('image/webp',.88);selectAvatar(avatar);message('Nhấn Lưu hồ sơ để áp dụng ảnh.');
        }catch{message('Không đọc được ảnh.',true)}
      };
      main.querySelector('form').onsubmit=e=>{e.preventDefault();submit('profile',{nickname:$('nickname').value,avatar,listed:$('listed').checked})};
      function editSecurity(target){
        draft={nickname:$('nickname').value,avatar,listed:$('listed').checked};
        render(target);
      }
      $('editEmail').onclick=()=>editSecurity('email');
      $('change').onclick=()=>editSecurity('change');
      $('exit').onclick=()=>submit('logout',{});
      return;
    }
    const create=mode==='register',reset=mode==='reset',change=mode==='change';
    const otpFields='<button type="button" id="sendPin">Gửi mã qua email</button><label>Mã xác minh<input id="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="6 chữ số" required></label>';
    function bindPin(){
      const b=$('sendPin');
      b.onclick=async()=>{
        if(!$('email').reportValidity())return;
        b.disabled=true;message('Đang yêu cầu mã…');
        try{
          await guest.player('otp',{email:$('email').value,purpose:next==='email'?'email':reset?'reset':'register'});
          if(view!==id)return;
          message('Nếu email đủ điều kiện, bạn sẽ nhận được mã có hiệu lực 10 phút. Kiểm tra cả thư rác.');
          $('otp').focus();
          let t=60;
          const timer=setInterval(()=>{
            if(view!==id||--t<=0){clearInterval(timer);b.disabled=false;b.textContent='Gửi lại mã';return}
            b.textContent='Gửi lại sau '+t+' giây';
          },1000);
        }catch(e){b.disabled=false;if(view===id)message(e.message,true)}
      };
    }
    if(next==='email'){
      main.innerHTML='<h3>Đổi email đăng nhập</h3><p id="oldAddress"></p><form><label>Email mới<input type="email" id="email" autocomplete="email" maxlength="254" required></label>'+otpFields+
        '<label>Mật khẩu hiện tại<input type="password" id="current" autocomplete="current-password" required maxlength="256"></label><p>Bạn sẽ đăng xuất trên tất cả thiết bị. Điểm, album và tiến trình được giữ nguyên.</p><button class="ph-primary">Lưu email mới</button></form>';
      $('oldAddress').textContent='Email hiện tại · '+data.profile.email;
      bindPin();
      main.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        submit('changeEmail',{current:$('current').value,email:$('email').value,otp:$('otp').value});
      };
      return;
    }
    if(reset||change){
      main.innerHTML='<h3>'+(reset?'Đặt lại mật khẩu':'Đổi mật khẩu')+'</h3><form>'+
        (reset?'<label>Email đã đăng ký<input id="email" type="email" autocomplete="username" required maxlength="254"></label>'+otpFields:
        '<label>Mật khẩu hiện tại<input type="password" id="current" autocomplete="current-password" required maxlength="256"></label>')+
        '<label>Mật khẩu mới<input id="pass" type="password" autocomplete="new-password" required minlength="15" maxlength="256" placeholder="Ít nhất 15 ký tự"></label><label>Nhập lại mật khẩu mới<input id="repeat" type="password" autocomplete="new-password" required></label><p>Sau khi lưu, bạn sẽ đăng xuất trên tất cả thiết bị.</p><button class="ph-primary">Lưu mật khẩu mới</button></form>';
      if(reset)bindPin();
      main.querySelector('form').onsubmit=e=>{
        e.preventDefault();
        if($('pass').value!==$('repeat').value)return message('Hai mật khẩu chưa khớp.',true);
        submit(reset?'resetPassword':'changePassword',{password:$('pass').value,...(reset?{email:$('email').value,otp:$('otp').value}:{current:$('current').value})});
      };
      return;
    }
    main.innerHTML=`<p>${create?'Giữ toàn bộ điểm, thẻ, tủ áo và tiến trình của hồ sơ khách '+guest.code+'. Mã khôi phục khách cũ sẽ hết hiệu lực.':'Bạn vẫn có thể chơi không cần đăng nhập. Hồ sơ khách trên máy này được giữ riêng khi bạn đăng nhập.'}</p>
      <form>${create?'<label>Tên hiển thị<input id="nickname" maxlength="30" minlength="2" autocomplete="nickname" required></label>':''}
      <label>Email<input type="email" id="email" autocomplete="username" maxlength="254" required></label>
      ${create?otpFields:''}
      <label>Mật khẩu<input type="password" id="pass" autocomplete="${create?'new-password':'current-password'}" maxlength="256" ${create?'minlength="15" placeholder="Ít nhất 15 ký tự"':''} required></label>
      ${create?'<label>Nhập lại mật khẩu<input type="password" id="repeat" autocomplete="new-password" required></label>'+optIn():''}
      <button class="ph-primary">${create?'Tạo tài khoản và giữ tiến trình':'Đăng nhập'}</button></form>
      <div id="googlePlayer"></div><button id="stay">Tiếp tục chơi với tư cách khách</button>`;
    if(create)bindPin();
    else{
      const forgot=ui('button','Quên mật khẩu?');
      forgot.type='button';forgot.className='ph-forgot';
      forgot.onclick=()=>{const email=$('email').value;render('reset');$('email').value=email};
      $('stay').before(forgot);
    }
    const extras=()=>create?{otp:$('otp').value,nickname:$('nickname').value,listed:$('listed').checked}:{};
    $('stay').onclick=()=>dialog.close();
    main.querySelector('form').onsubmit=e=>{
      e.preventDefault();
      if(create&&$('pass').value!==$('repeat').value)return message('Hai mật khẩu chưa khớp.',true);
      submit(next,{...extras(),email:$('email').value,password:$('pass').value});
    };
    if(data.clientId){
      const init=()=>{
        if(view!==id)return;
        const google=window.google.accounts.id;
        google.initialize({client_id:data.clientId,callback:r=>{if(view===id)submit('google',{...extras(),credential:r.credential,create})}});
        google.renderButton($('googlePlayer'),{theme:'outline',text:create?'signup_with':'signin_with',locale:'vi'});
      };
      if(window.google?.accounts?.id)init();
      else{
        const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.onload=init;
        script.onerror=()=>message('Không tải được đăng nhập Google.',true);document.head.append(script);
      }
    }
  }
  dialog.querySelector('header button').onclick=()=>dialog.close();
  dialog.onclose=()=>{draft=null;view++;main.replaceChildren()};
  open.onclick=async()=>{
    if(dialog.open)return;
    dialog.showModal();message('Đang tải…');
    try{await load();if(dialog.open)await render(data.profile?'profile':'login')}catch(e){message(e.message,true)}
  };
  guest.ready().then(()=>guest.signedIn&&load()).catch(()=>{});
})();
