import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ActivityItem from './ActivityItem';
import React from 'react'

function ActivityList({ activities, onDelete }) {
    return (
        <ul>
            {activities.map((activity, index) => (
                <ActivityItem
                    key={index} // Idealnya menggunakan ID unik, namun index cukup untuk tugas ini
                    activity={activity}
                    index={index}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
}

export default ActivityList;
