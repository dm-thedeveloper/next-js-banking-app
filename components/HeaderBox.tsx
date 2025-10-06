import React from 'react'

function HeaderBox({ type = 'tittle', title, subtxt, user }: headerBoxProps) {
  return (
    <div className="header-box">
      <h1 className="header-box-title">
        {title}
        {type === 'greetings' && (
          <span className="text-bankGradient">&nbsp;{user}</span>
        )}
      </h1>
      <p className="header-box-subtext">{subtxt}</p>
    </div>
  )
}

export default HeaderBox
