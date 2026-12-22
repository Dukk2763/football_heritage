(()=>{
  if(!window.FHGuest)return;
  const box=document.createElement('dialog');
  box.id='guestTransfer';
  box.setAttribute('aria-labelledby','recoveryTitle');
  box.innerHTML=`<div class="gt-inner">
    <small id="gtCode"></small><h2 id="recoveryTitle">Khôi phục hồ sơ khách</h2>
    <p>Chuyển ví điểm, album, tủ áo và tiến trình sang thiết bị khác. Thiết bị cũ vẫn dùng được hồ sơ này.</p>
    <form id="gtCreate">
      <h3>Trên thiết bị cũ</h3>
      <p>Mỗi mã dùng một lần trong 90 ngày. Tạo mã mới sẽ hủy mã trước. Ai có mã cũng có thể truy cập hồ sơ của bạn.</p>
      <button>Tạo mã khôi phục</button>
      <div hidden id="gtResult">
        <input readonly aria-label="Mã khôi phục vừa tạo" autocomplete="off" spellcheck="false">
        <div><small></small><button type="button" id="gtCopy">Sao chép</button></div>
      </div>
    </form>
    <form id="gtRestore">
      <h3>Trên thiết bị mới</h3>
      <p>Nhập mã từ thiết bị cũ. Hai hồ sơ sẽ không được gộp. Nếu muốn quay lại hồ sơ hiện tại, hãy tạo và lưu mã của hồ sơ này trước.</p>
      <input aria-label="Nhập mã khôi phục" placeholder="FH-XXXX-XXXX-…" autocomplete="off" required maxlength="60" spellcheck="false">
      <button>Khôi phục hồ sơ</button>
    </form>
    <div id="gtFoot"><span role="status"></span></div>
  </div>`;
  document.body.append(box);
  const get=s=>box.querySelector(s),status=get('[role=status]'),out=get('#gtResult input'),input=get('#gtRestore input');
  let busy=false;
  document.addEventListener('click',async e=>{
    if(!e.target.closest('[data-recovery]'))return;
    try{get('#gtCode').textContent='MÃ KHÁCH  ·  '+await FHGuest.ready()}
    catch{return FHGuest.notice('Không kết nối được hồ sơ khách.')}
    box.showModal();box.scrollTop=0;
  });
  if(get('#gtFoot button'))get('#gtFoot button').onclick=()=>box.close();
  let downOut=false;
  const outRect=e=>{const r=box.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
  box.addEventListener('pointerdown',e=>{downOut=e.target===box&&outRect(e)});
  box.onclick=e=>{if(!busy&&downOut&&e.target===box&&outRect(e))box.close();downOut=false};
  box.oncancel=e=>{if(busy)e.preventDefault()};
  box.onclose=()=>{input.value=out.value=status.textContent='';get('#gtResult').hidden=true;get('#gtCreate>button').hidden=false};
  get('#gtCopy').onclick=async()=>{
    try{await navigator.clipboard.writeText(out.value);status.textContent='Đã sao chép mã. Hãy cất ở nơi riêng tư.'}
    catch{out.select();status.textContent='Hãy sao chép phần mã đã chọn.'}
  };
  async function submit(e){
    e.preventDefault();
    const restore=e.target.id==='gtRestore';
    if(busy||restore&&!confirm('Chuyển sang hồ sơ trong mã? Bạn cần mã riêng để quay lại hồ sơ hiện tại.'))return;
    busy=true;status.textContent='Đang đồng bộ…';
    box.querySelectorAll('button').forEach(b=>b.disabled=true);
    try{
      const r=await FHGuest.transfer(restore?'recover':'issue',input.value.trim());
      if(restore){
        sessionStorage.setItem('fh.recovered','1');
        location.reload();return;
      }
      get('#gtCreate>button').hidden=true;
      get('#gtResult').hidden=false;
      out.value=r.secret;
      get('#gtResult small').textContent='Hạn dùng '+new Date(r.expires).toLocaleDateString('vi-VN');
      status.textContent='Mã chỉ hiển thị lần này.';
      out.select();
    }catch(err){status.textContent=err.message}
    finally{busy=false;box.querySelectorAll('button').forEach(b=>b.disabled=false)}
  }
  box.querySelectorAll('form').forEach(f=>f.onsubmit=submit);
  if(sessionStorage.getItem('fh.recovered'))FHGuest.ready().then(()=>{
    if(document.readyState==='loading')return;
    setTimeout(()=>{
      sessionStorage.removeItem('fh.recovered');
      FHGuest.notice('Đã khôi phục hồ sơ. Hãy tạo mã mới cho lần sau.');
    },600);
  }).catch(()=>{});
})();
