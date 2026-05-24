import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './header'
import Footer from './footer'
import Profile from './Profile'
import ActivityList from './ActivityList'


function App() {

    const [activities, setActivities] = useState([
        "Belajar React",
        "Mengerjakan Praktikum",
        "Review Materi"
    ]);
    const [inputValue, setInputValue] = useState("");

    const handleAddActivity = () => {
        if (inputValue.trim() === "") {
            alert("Masukkan nama aktivitas!");
            return;
        }
        setActivities([...activities, inputValue]);
        setInputValue("");
    };

    const handleDeleteActivity = (index) => {
        setActivities(activities.filter((_, i) => i !== index));
    };

    // Tips: onKeyDown lebih direkomendasikan daripada onKeyPress di React modern
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleAddActivity();
        }
    };

    return(
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h1>Daftar Aktivitas Mahasiswa</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Masukkan nama aktivitas..."
                    style={{ padding: '8px', marginRight: '10px', width: '300px' }}
                />
                <button 
                    onClick={handleAddActivity}
                    style={{ padding: '8px 15px', cursor: 'pointer' }}
                >
                    Tambah Aktivitas
                </button>
            </div>

            {activities.length === 0 ? (
                <p style={{ color: '#999', fontStyle: 'italic' }}>Belum ada aktivitas</p>
            ) : (
                <>
                    <p><strong>Jumlah Aktivitas: {activities.length}</strong></p>
                    <ActivityList activities={activities} onDelete={handleDeleteActivity} />
                </>
            )}
        </div>
    );
}
export default App;
