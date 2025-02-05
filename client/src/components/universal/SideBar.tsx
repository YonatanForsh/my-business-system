import React from 'react'

export default function SideBar() {
    const pages = ["עמוד הבית", "מלאי", "לקוחות", "ספקים", "מסמכים", "רכש", "חוסרים", "הגדרות"]
  return (
    <div className="sideBar">
            {pages.map((page, index) => (
                <button className='sideBarBtn' key={index}>{page}</button>
            ))}
    </div>
  )
}
