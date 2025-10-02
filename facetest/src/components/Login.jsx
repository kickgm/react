import React, { useState } from 'react';

/*
  아주 간단한 로그인. 백엔드가 없으면 ID만 입력하면 로그인 가능.
  나중에 서버로그인 연결하려면 여기서 fetch('/api/auth/login')로 교체.
*/
export default function Login({ onLogin }) {
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');

  const handleLogin = async () => {
    // 데모: pw는 확인하지 않고 id만 있어도 OK
    if (!id) { alert('사원 ID를 입력하세요'); return; }
    onLogin(id.trim());
  };

  
  return (
    <div style={{maxWidth:400}}>
      <h3>로그인 (데모)</h3>
      <input placeholder="사원 ID" value={id} onChange={e=>setId(e.target.value)} style={{display:'block',width:'100%',marginBottom:8}} />
      <input placeholder="비밀번호 (데모)" type="password" value={pw} onChange={e=>setPw(e.target.value)} style={{display:'block',width:'100%',marginBottom:8}} />
      <button onClick={handleLogin} style={{padding:'8px 12px'}}>로그인</button>
      <p style={{color:'#666', marginTop:10}}>※ 실제 서비스면 서버 로그인으로 교체해야 합니다.</p>
    </div>
  );
}
