import React from 'react'
import HomePage from './pages/HomePage'
import SideBar from './SideBar'
import Content from './Content'

export default function Main() {
  return (
    <div className="Main">
        <SideBar/>
        <Content/>
    </div>
  )
}
