import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, query, where, onSnapshot, doc, deleteDoc } from "firebase/firestore";

// --- Type Definitions ---
interface SchoolEvent {
  id: string;
  eventName: string;
  details: string;
}

interface TeacherStatus {
  id: string;
  name: string;
  status: string;
  details: string;
}

// --- Main Component ---
function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [teacherStatuses, setTeacherStatuses] = useState<TeacherStatus[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // --- Date & Time Logic ---
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const qEvents = query(collection(db, "events"), where("date", "==", selectedDate));
    const qStatuses = query(collection(db, "teacherStatuses"), where("date", "==", selectedDate));

    const unsubEvents = onSnapshot(qEvents, (snapshot) => {
      const eventsData: SchoolEvent[] = [];
      snapshot.forEach((doc) => eventsData.push({ id: doc.id, ...doc.data() } as SchoolEvent));
      setEvents(eventsData);
    });

    const unsubStatuses = onSnapshot(qStatuses, (snapshot) => {
      const statusesData: TeacherStatus[] = [];
      snapshot.forEach((doc) => statusesData.push({ id: doc.id, ...doc.data() } as TeacherStatus));
      
      // Sort logic
      const statusOrder: { [key: string]: number } = { "出張": 1, "年休": 2, "時休": 3, "特休": 4, "振休": 5, "その他": 6 };
      statusesData.sort((a, b) => (statusOrder[a.status] || 99) - (statusOrder[b.status] || 99));
      
      setTeacherStatuses(statusesData);
    });

    return () => {
      unsubEvents();
      unsubStatuses();
    };
  }, [selectedDate]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(e.target.value);
  };

  const changeDay = (amount: number) => {
    const currentDate = new Date(selectedDate);
    currentDate.setDate(currentDate.getDate() + amount);
    setSelectedDate(currentDate.toISOString().split('T')[0]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 (${weekdays[date.getDay()]})`;
  };

  // --- Delete Logic ---
  const handleDelete = async (collectionName: string, id: string) => {
    if (window.confirm('この予定を削除してもよろしいですか？')) {
      await deleteDoc(doc(db, collectionName, id));
    }
  };

  // --- Status Styling ---
  const getStatusClass = (status: string) => {
    if (status === '出張') return 'status-trip';
    if (['年休', '時休', '特休', '振休', 'その他'].includes(status)) return 'status-off';
    return '';
  };

  // --- Render ---
  return (
    <div className="page-container">
      <header className="page-header">
        <div className="live-header">
          {formatDate(selectedDate)}
          <span className="time">{currentTime.toLocaleTimeString('ja-JP')}</span>
        </div>
        <a href="/input" className="nav-link">入力画面へ</a>
      </header>
      
      <div className="date-selector-container">
        <button onClick={() => changeDay(-1)} className="date-nav-button">&lt; 昨日</button>
        <div className="date-picker-wrapper">
          <input id="date-picker" type="date" value={selectedDate} onChange={handleDateChange} />
        </div>
        <button onClick={() => changeDay(1)} className="date-nav-button">明日 &gt;</button>
      </div>

      <div className="dashboard-container">
        <section className="dashboard-section">
          <h2>学校行事</h2>
          {events.length > 0 ? (
            <table className="events-table">
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td className="event-name">{event.eventName}</td>
                    <td className="event-details">{event.details}</td>
                    <td className="event-delete">
                      <button onClick={() => handleDelete('events', event.id)} className="delete-button">削除</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-data-message">✔ 登録されている行事はありません</p>
          )}
        </section>

        <section className="dashboard-section">
          <h2>先生方の動静</h2>
          {teacherStatuses.length > 0 ? (
            <div className="status-grid">
              {teacherStatuses.map((status) => (
                <div key={status.id} className="status-card">
                  <div className="status-card-header">
                    <span className={`status-text ${getStatusClass(status.status)}`}>{status.status}</span>
                    <span className="teacher-name">{status.name}</span>
                  </div>
                  <p className="status-details">{status.details || ' '}</p>
                  <button onClick={() => handleDelete('teacherStatuses', status.id)} className="delete-button card-delete-button">削除</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data-message">✔ 登録されている動静はありません</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;

