import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function Profile(props) {
return (
  <div>
    <h3>Nama : {props.name}</h3>
    <h3>Role : {props.role}</h3>
  </div>
)
}
export default Profile;