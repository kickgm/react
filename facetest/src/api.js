const BASE = 'http://localhost:8080'; // 나중에 백엔드 주소로 바꿔

// registerFace: 서버에 등록 시도. 실패하면 로컬에 저장.
export async function registerFace(employeeId, faceDescriptorJson) {
    try {
        const res = await fetch(`${BASE}/api/auth/registerFace`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ employeeId, faceDescriptorJson })
        });
        if (!res.ok) throw new Error('서버응답오류');
        return await res.text();
    } catch (err) {
        // 서버 없을 때 -> localStorage fallback
        localStorage.setItem(`face_${employeeId}`, faceDescriptorJson);
        return 'LOCAL_SAVED';
    }
}

export async function fetchFaceDescriptor(employeeId) {
    try {
        const res = await fetch(`${BASE}/api/auth/face/${employeeId}`);
        if (!res.ok) throw new Error('서버에러');
        const text = await res.text();
        if (!text) return null;
        return text;
    } catch (err) {
        return localStorage.getItem(`face_${employeeId}`) || null;
    }
}

export async function checkin(employeeId) {
    try {
        const res = await fetch(`${BASE}/api/attendance/checkin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ employeeId })
        });
        if (!res.ok) throw new Error('서버오류');
        return await res.text();
    } catch (err) {
        // local attendance log
        const key = `attendance_${employeeId}`;
        const arr = JSON.parse(localStorage.getItem(key) || '[]');
        arr.push({ time: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(arr));
        return 'LOCAL_CHECKIN';
    }
}
