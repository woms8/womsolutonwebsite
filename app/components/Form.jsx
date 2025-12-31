 export default function Form() {
const container = {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "60px 20px",
  };

  const sectionTitle = {
    fontSize: "32px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#0f172a",
  };

  const paragraph = {
    fontSize: "16px",
    lineHeight: "1.8",
    color: "#475569",
    marginBottom: "16px",
  };
    const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "14px",
  borderRadius: "8px",
  border: "1px solid #cbd5e1",
  fontSize: "14px",
};

    return(


        <>

<section className="container">

           {/* CONTACT FORM */}
          <form
           
            className="banner-form"
          >
            <h3
              style={{
                color: "#0f172a",
                
                fontSize: "22px",
              }}
            >
              Contact Us
            </h3>

            <input
              type="text"
              placeholder="Name"
              style={inputStyle}
              required
            />
            <input
              type="email"
              placeholder="Email"
              style={inputStyle}
              required
            />
            <textarea
              rows="4"
              placeholder="Message"
              style={inputStyle}
            ></textarea>

            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "15px",
              }}
            >
              Submit
            </button>
          </form>
        </section>
        </>
    )

 }