'use strict';
const $=id=>document.getElementById(id);
const form=document.querySelector('form'),fields=form.elements,button=form.querySelector('button'),error=$('error');
const params=new URLSearchParams(location.search);
const setup=document.body.dataset.setup==='yes',change=document.body.dataset.change==='yes';
const reset=!setup&&!change&&params.has('forgot');
const mode=setup?'setup':change?'change':reset?'reset':'login';
const label={login:'Đăng nhập',setup:'Tạo tài khoản quản trị',change:'Đổi mật khẩu',reset:'Đặt lại mật khẩu'}[mode];
document.title=label+' · FootballHeritage';
document.querySelector('h1').textContent=button.textContent=label;
$('forgot').hidden=mode!=='login';
$('back').hidden=!change&&!reset;
$('old').hidden=!change;
$('recover').hidden=!reset;
$('setup').hidden=!setup&&!reset;
fields.current.disabled=!change;
fields.current.required=change;
fields.username.disabled=fields.username.parentElement.hidden=change||reset;
fields.code.required=setup||reset;
fields.code.disabled=!fields.code.required;
if(mode!=='login'){
  $('repeat').hidden=false;
  fields.confirm.required=true;
  fields.password.autocomplete='new-password';
  fields.password.minLength=15;
  fields.password.placeholder='Ít nhất 15 ký tự';
}
if(change||reset){
  $('passwordTitle').textContent='Mật khẩu mới';
  $('notice').textContent='Sau khi đổi mật khẩu, bạn cần đăng nhập lại trên tất cả thiết bị.';
}
if(change){
  $('back').href='/overview';
  $('back').textContent='Quay lại quản trị';
}
if(reset){
  $('setup').querySelector('p').hidden=true;
  $('setup').querySelector('code').hidden=true;
  $('codeTitle').textContent='Mã khôi phục';
}
if(mode==='login'&&params.has('updated'))$('notice').textContent='Đã cập nhật mật khẩu. Vui lòng đăng nhập lại.';
function post(route,body){
  return fetch('/auth/'+route,{method:'POST',headers:{'Content-Type':'application/json','X-FH-Admin':'1'},body:JSON.stringify(body)});
}
function retry(res){return 'Vui lòng thử lại sau '+(res.headers.get('Retry-After')||5)+' giây.'}
$('request').onclick=async()=>{
  $('request').disabled=true;
  try{
    const res=await post('request',{});
    if(!res.ok){$('issued').textContent=res.status===429?retry(res):'Không tạo được mã.';return}
    const {expires}=await res.json();
    $('issued').textContent='Mã trong tệp có hiệu lực đến '+new Date(expires).toLocaleTimeString('vi-VN')+'.';
    fields.code.focus();
  }catch{$('issued').textContent='Không kết nối được máy chủ.'}
  finally{$('request').disabled=false}
};
form.onsubmit=async event=>{
  event.preventDefault();
  const password=fields.password.value;
  if(mode!=='login'&&password!==fields.confirm.value){error.textContent='Hai mật khẩu chưa khớp.';return}
  button.disabled=true;error.textContent='';
  try{
    const body={password};
    if(setup||mode==='login')body.username=fields.username.value;
    if(setup||reset)body.code=fields.code.value;
    if(change)body.current=fields.current.value;
    const res=await post(mode,body);
    if(res.ok){form.reset();location.replace(change||reset?'/login?updated':'/overview');return}
    if(res.status===409||change&&res.status===401){location.replace('/login');return}
    error.textContent=res.status===429?retry(res):
      res.status===422?(setup?'Tên tài khoản cần 3–64 chữ cái, số hoặc dấu . _ - và mật khẩu cần ít nhất 15 ký tự.':'Mật khẩu cần ít nhất 15 ký tự và phải khác tên tài khoản.'):
      res.status===400?'Hãy chọn mật khẩu mới khác mật khẩu cũ.':
      res.status===403?(change?'Mật khẩu hiện tại không đúng.':'Mã không đúng hoặc đã hết hạn.'):
      res.status===401?(setup?'Mã thiết lập không đúng.':'Tài khoản hoặc mật khẩu không đúng.'):'Không thể xử lý. Vui lòng thử lại.';
  }catch{error.textContent='Không kết nối được máy chủ.'}
  finally{button.disabled=false}
};
