import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { services } from '../data/services'

export default function ServiceDetails(){
  const { id } = useParams()
  const s = services.find(x => String(x.id) === id)
  if(!s) return <div className="container"><p>Service not found</p></div>

  return (
    <section className="container" style={{paddingTop:30}}>
      <div style={{display:'flex', gap:24, alignItems:'flex-start', flexWrap:'wrap'}}>
        <div style={{flex:1, minWidth:280}}>
          <div className="hero-card">
            <h2 style={{marginTop:0}}>{s.name}</h2>
            <p style={{color:'var(--muted)'}}>{s.description}</p>

            <h4>Features</h4>
            <ul style={{color:'var(--muted)'}}>
              {s.features.map((f,i)=> <li key={i}>{f}</li>)}
            </ul>

            <Link to="/services" className="cta" style={{marginTop:12, display:'inline-block'}}>Back</Link>
          </div>
        </div>
        <div style={{width:320}}>
          <div className="hero-card">
            <h4 style={{marginTop:0}}>Quick contact</h4>
            <p style={{color:'var(--muted)'}}>Discuss this service with our team.</p>
            <a href="#contact" className="cta">Contact us</a>
          </div>
        </div>
      </div>
    </section>
  )
}
