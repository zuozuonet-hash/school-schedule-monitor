import React, { useState } from 'react';
import { db } from './firebase';
import { collection, addDoc } from "firebase/firestore";

function InputForm() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Event form state
  const [eventName, setEventName] = useState('');
  const [eventDetails, setEventDetails] = useState('');

  // Teacher status form state
  const [teacherName, setTeacherName] = useState('');
  const [teacherStatus, setTeacherStatus] = useState('出張');
  const [teacherDetails, setTeacherDetails] = useState('');

  // Event Handlers
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const changeDay = (amount: number) => {
    const currentDate = new Date(selectedDate);
    currentDate.setDate(currentDate.getDate() + amount);
    setSelectedDate(currentDate.toISOString().split('T')[0]);
  };

  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventName.trim()) {
      alert('行事名を入力してください。');
      return;
    }
    try {
      await addDoc(collection(db, 'events'), {
        date: selectedDate,
        eventName,
        details: eventDetails,
      });
      alert('学校行事を登録しました。');
      setEventName('');
      setEventDetails('');
    } catch (error) {
      console.error("Error adding event: ", error);
      alert('行事の登録に失敗しました。');
    }
  };

  const handleStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim()) {
      alert('氏名を入力してください。');
      return;
    }
    try {
      await addDoc(collection(db, 'teacherStatuses'), {
        date: selectedDate,
        name: teacherName,
        status: teacherStatus,
        details: teacherDetails,
      });
      alert('先生の動静を登録しました。');
      setTeacherName('');
      setTeacherDetails('');
    } catch (error) {
      console.error("Error adding status: ", error);
      alert('動静の登録に失敗しました。');
    }
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <h1>スケジュール登録</h1>
        <a href="/" className="nav-link">表示画面へ</a>
      </header>
      
      <div className="date-selector-container">
        <button onClick={() => changeDay(-1)} className="date-nav-button">&lt; 昨日</button>
        <div className="date-picker-wrapper">
          <input id="date-picker" type="date" value={selectedDate} onChange={handleDateChange} />
        </div>
        <button onClick={() => changeDay(1)} className="date-nav-button">明日 &gt;</button>
      </div>

      <section className="form-section">
        <h2>学校行事の登録</h2>
        <form onSubmit={handleEventSubmit}>
          <div>
            <label htmlFor="eventName">行事名</label>
            <input id="eventName" type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="例：体育祭準備" />
          </div>
          <div>
            <label htmlFor="eventDetails">詳細</label>
            <textarea id="eventDetails" value={eventDetails} onChange={(e) => setEventDetails(e.target.value)} placeholder="例：全学年 5,6校時"></textarea>
          </div>
          <button type="submit">行事を登録</button>
        </form>
      </section>

      <section className="form-section">
        <h2>先生の動静登録</h2>
        <form onSubmit={handleStatusSubmit}>
          <div>
            <label htmlFor="teacherName">氏名</label>
            <input id="teacherName" type="text" value={teacherName} onChange={(e) => setTeacherName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="teacherStatus">状況</label>
            <select id="teacherStatus" value={teacherStatus} onChange={(e) => setTeacherStatus(e.target.value)}>
              <option value="出張">出張</option>
              <option value="年休">年休</option>
              <option value="時休">時休</option>
              <option value="特休">特休</option>
              <option value="振休">振休</option>
              <option value="その他">その他</option>
            </select>
          </div>
          <div>
            <label htmlFor="teacherDetails">詳細</label>
            <textarea id="teacherDetails" value={teacherDetails} onChange={(e) => setTeacherDetails(e.target.value)} placeholder="例：東中研理事会"></textarea>
          </div>
          <button type="submit">動静を登録</button>
        </form>
      </section>
    </div>
  );
}

export default InputForm;

