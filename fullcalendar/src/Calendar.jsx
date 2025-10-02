// Calendar.js
import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import dayGridPlugin from '@fullcalendar/daygrid';





export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({ id: '', title: '', start: '', end: '' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const openModal = (eventData = null, dateStr = '') => {
    if (eventData) {
      // 수정
      setNewEvent({
        id: eventData.id,
        title: eventData.title,
        start: eventData.startStr,
        end: eventData.endStr || eventData.startStr
      });
      setIsEditing(true);
    } else {
      // 새로 추가
      setNewEvent({
        id: '',
        title: '',
        start: dateStr,
        end: dateStr
      });
      setIsEditing(false);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewEvent({ id: '', title: '', start: '', end: '' });
  };

  const handleDateClick = (arg) => {
    openModal(null, arg.dateStr);
  };

  const handleEventClick = (clickInfo) => {
    openModal(clickInfo.event);
  };

  const handleSave = () => {
    if (!newEvent.title || !newEvent.start) {
      alert("제목과 시작일은 필수입니다.");
      return;
    }

    if (isEditing) {
      setEvents(events.map(ev =>
        ev.id === newEvent.id ? newEvent : ev
      ));
    } else {
      setEvents([...events, { ...newEvent, id: Date.now().toString() }]);
    }

    closeModal();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewEvent({ ...newEvent, [name]: value });
  };

  return (
    <div>
      <h2>📅 나의 일정</h2>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay"
        }}
        events={events}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        editable={true}
        selectable={true}
      />

      {isModalOpen && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <h3>{isEditing ? '일정 수정' : '일정 추가'}</h3>
            <label>제목:</label>
            <input
              type="text"
              name="title"
              value={newEvent.title}
              onChange={handleInputChange}
              style={styles.input}
            />
            <label>시작:</label>
            <input
              type="datetime-local"
              name="start"
              value={newEvent.start}
              onChange={handleInputChange}
              style={styles.input}
            />
            <label>종료:</label>
            <input
              type="datetime-local"
              name="end"
              value={newEvent.end}
              onChange={handleInputChange}
              style={styles.input}
            />
            <div style={styles.buttonRow}>
              <button onClick={handleSave}>저장</button>
              <button onClick={closeModal}>취소</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// 최소한의 모달 스타일
const styles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0,
    width: '100px', height: '100vh',
    background: 'rgba(0,0,0,0.4)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000
  },
  modal: {
    background: '#fff',
    padding: '20px',
    borderRadius: '8px',
    width: '300px'
  },
  input: {
    width: '100%',
    marginBottom: '10px'
  },
  buttonRow: {
    display: 'flex',
    justifyContent: 'space-between'
  }
};
