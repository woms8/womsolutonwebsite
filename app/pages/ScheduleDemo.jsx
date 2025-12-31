import React, { useState } from 'react'

export default function ScheduleDemo(){
  const [form, setForm] = useState({name:'', email:'', company:'', date:'', message:''})
  const [sent, setSent] = useState(false)

  function handleChange(e){
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e){
    e.preventDefault()

    const sheet = SpreadsheetApp.getActiveSheet();
    const data = JSON

    // TODO: wire to backend / form service
    setSent(true)
  }

  return (
    <section className="container">
      <h1>Schedule a Demo</h1>
      <p>Fill out the form below and our team will reach out to schedule a demo.</p>

      {sent ? (
        <div style={{marginTop:20, padding:16, background:'var(--glass)', borderRadius:8}}>
          Thank you — we'll contact you shortly to schedule the demo.
        </div>
      ) : (
        <div className="hero-card" style={{maxWidth:820, marginTop:18}}>
          <form onSubmit={handleSubmit} style={{display:'grid', gap:12}}>
            <div style={{display:'flex', gap:12}}>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required style={{flex:1, padding:12, borderRadius:8}} />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Business email" type="email" required style={{flex:1, padding:12, borderRadius:8, }} />
            </div>

            <div style={{display:'flex', gap:12}}>
              <input name="company" value={form.company} onChange={handleChange} placeholder="Company" style={{flex:1, padding:12, borderRadius:8}} />
              <input name="date" value={form.date} onChange={handleChange} placeholder="Preferred date/time" style={{flex:1, padding:12, borderRadius:8, }} />
            </div>

            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Additional details (optional)" rows={5} style={{padding:12, borderRadius:8, }} />

            <div>
              <button type="submit" style={{padding:'12px 20px', background:'var(--accent)', color:'#fff', border:'none', borderRadius:8, fontWeight:800}}>Request Demo</button>
            </div>
          </form>
        </div>
      )}
    </section>
  )
}
