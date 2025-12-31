import React, {useState} from 'react'
import { services as all } from '../data/services'
import ServiceCard from '../components/ServiceCard'

export default function ServicesPage(){
  const [list, setList] = useState(all)
  const [q, setQ] = useState('')

  const onSearch = (e) => {
    const v = e.target.value.toLowerCase()
    setQ(v)
    setList(all.filter(s => s.name.toLowerCase().includes(v) || s.type.toLowerCase().includes(v)))
  }

  return (
    <section className="container" style={{paddingTop:30}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, marginBottom:18}}>
        <h2 style={{margin:0}}>All Services</h2>
        <input placeholder="Search services..." value={q} onChange={onSearch} style={{padding:'8px 12px', borderRadius:10, border:'1px solid rgba(255,255,255,0.04)', background:'transparent', color:'inherit'}} />
      </div>

      <div className="services-grid">
        {list.map(s => <ServiceCard key={s.id} s={s} />)}
      </div>
    </section>
  )
}
