import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'



function ActivityItem({ activity, index, onDelete }) {
    return (
        <li style={{ marginBottom: '10px' }}>
            <span>{activity}</span>
            <button onClick={() => onDelete(index)} style={{ marginLeft: '10px' }}>
                Hapus
            </button>
        </li>
    );
}

export default ActivityItem;
