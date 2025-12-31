import React from 'react'
import { Link } from 'react-router-dom'

export default function ServiceCard({s}){
  return (
    <div className="card" data-aos="fade-up">
      <div>
        <div className="kicker">{s.type}</div>
        <h3>{s.name}</h3>
        <p>{s.description}</p>
      </div>

      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:12}}>
        <div style={{fontSize:12, color:'var(--muted)'}}>{s.features.join(' • ')}</div>
        <Link to={`/services/${s.id}`} className="cta">View</Link>
      </div>
    </div>
  )
}
