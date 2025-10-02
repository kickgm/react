import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import { registerFace, fetchFaceDescriptor, checkin } from '../api';

export default function FaceRecognition({ employeeId, onLogout }) {
  const videoRef = useRef(null);
  const [status, setStatus] = useState('모델 로딩 중...');
  const [registeredDescriptor, setRegisteredDescriptor] = useState(null);

  useEffect(() => {
    (async () => {
      const MODEL_URL = '/models'; // public/models 에 놔둔 파일들
      try {
        await faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL);
        await faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL);
        await faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL);
        setStatus('모델 로드 완료. 카메라 준비중...');
        startVideo();

        // 서버(localStorage 포함)에서 등록된 descriptor 불러오기
        const faceJson = await fetchFaceDescriptor(employeeId);
        if (faceJson) {
          const arr = JSON.parse(faceJson);
          setRegisteredDescriptor(new Float32Array(arr));
          setStatus('등록된 얼굴 존재');
        } else {
          setStatus('등록된 얼굴 없음 - 먼저 등록하세요');
        }
      } catch (err) {
        console.error(err);
        setStatus('모델 로드 실패: 모델 파일이 public/models 에 있는지 확인하세요');
      }
    })();

    // 컴포넌트 언마운트 시 비디오 스트림 정리
    return () => {
      if(videoRef.current && videoRef.current.srcObject){
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach(t => t.stop());
      }
    };
  }, [employeeId]);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => { videoRef.current.srcObject = stream; })
      .catch(err => { console.error(err); setStatus('카메라 접근 실패'); });
  };

  // 얼굴 한 장 캡쳐해서 descriptor 저장 (서버 또는 localStorage)
  const captureDescriptor = async () => {
    setStatus('얼굴 인식 중...');
    const detection = await faceapi.detectSingleFace(videoRef.current).withFaceLandmarks().withFaceDescriptor();
    if (!detection) { setStatus('얼굴을 찾을 수 없습니다. 얼굴을 카메라 정면에 맞춰주세요.'); return; }

    const descriptor = detection.descriptor; // Float32Array
    const descriptorJson = JSON.stringify(Array.from(descriptor));
    const res = await registerFace(employeeId, descriptorJson);
    if (res === 'FACE_REGISTERED' || res === 'LOCAL_SAVED') {
      setRegisteredDescriptor(new Float32Array(descriptor));
      setStatus('얼굴 등록 완료');
    } else {
      setStatus('등록 실패: ' + res);
    }
  };

  // 현재 카메라 프레임과 저장된 descriptor 비교해서 출근 처리
  const handleCheckin = async () => {
    setStatus('출근 검사 중...');
    // 저장된 descriptor: 서버(localStorage)에서 불러오기
    const savedJson = await fetchFaceDescriptor(employeeId);
    if (!savedJson) { setStatus('등록된 얼굴 없음. 먼저 등록하세요.'); return; }
    const saved = new Float32Array(JSON.parse(savedJson));

    const detection = await faceapi.detectSingleFace(videoRef.current).withFaceLandmarks().withFaceDescriptor();
    if (!detection) { setStatus('얼굴 인식 실패'); return; }
    const current = detection.descriptor;

    // 유클리디안 거리 계산
    let sum = 0;
    for (let i = 0; i < current.length; i++) {
      const d = current[i] - saved[i];
      sum += d * d;
    }
    const dist = Math.sqrt(sum);
    console.log('distance=', dist);

    const THRESH = 0.45; // 환경에 따라 조절 필요
    if (dist <= THRESH) {
      const res = await checkin(employeeId);
      if (res === 'CHECKIN_OK' || res === 'LOCAL_CHECKIN') {
        setStatus('출근 성공! (' + new Date().toLocaleString() + ')');
      } else {
        setStatus('출근 실패: ' + res);
      }
    } else {
      setStatus(`일치하지 않음 (거리: ${dist.toFixed(3)}). 등록 얼굴과 비슷한 조명/정면으로 다시 시도하세요.`);
    }
  };

  return (
    <div>
      <div style={{display:'flex', gap:20, alignItems:'flex-start'}}>
        <div>
          <video ref={videoRef} autoPlay muted width={480} height={360} style={{border:'1px solid #ccc'}} />
          <div style={{marginTop:8}}>
            <button onClick={captureDescriptor} style={{marginRight:8}}>얼굴 등록하기</button>
            <button onClick={handleCheckin}>출근하기</button>
            <button onClick={onLogout} style={{marginLeft:16}}>로그아웃</button>
          </div>
        </div>
        <div style={{maxWidth:360}}>
          <h4>사원: {employeeId}</h4>
          <p style={{background:'#f6f6f6', padding:10}}>{status}</p>
          <p style={{color:'#666'}}>TIP: 얼굴은 카메라 정면, 주변 조명 밝게. 임계값(THRESH)은 환경에 따라 조절하세요.</p>
        </div>
      </div>
    </div>
  );
}
