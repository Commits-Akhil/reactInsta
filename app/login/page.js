function Login() {
  return(<div
  style={{
    backgroundColor: "#f5f5f5",
    height:"100%"
  }}><h2>Login Page</h2>;
  <div style={{
    display: "flex",
    flexDirection: "vertical",}}>
  <input type="email" placeholder="email" style={{
    backgroundColor: "lightgrey", borderRadius: "10px", padding: "10px", marginBottom: "10px", width: "300px", fontSize: "16px", border: "none", outline: "none", boxSizing: "border-box",
  marginTop:"20px",
  marginBottom:"20px",
  }}/>
  <input type="password" placeholder="Password" 
  style={{
    backgroundColor: "lightgrey", borderRadius: "10px", padding: "10px", marginBottom: "10px", width: "300px", fontSize: "16px", border: "none", outline: "none", boxSizing: "border-box",
  marginTop:"20px",
  marginBottom:"20px",}}/>
  </div>
  <button styel>Login</button>
  </div> 
)}
export default Login;