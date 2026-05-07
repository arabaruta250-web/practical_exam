
import { Link } from 'react-router-dom'

const Nav = () => {
  return (
    <div >
     <h1>CRPMS</h1>
     <ul>
       
       <li><Link to="/car">Car</Link></li>
       <li><Link to="/service">Service</Link></li>
       <li><Link to="/serviceRecord">Service Record</Link></li>
       <li><Link to="/report">Report</Link></li>
       <li><Link to="/payment">Payment</Link></li>
       <li><Link to="/login">Login</Link></li>

     </ul>

    </div>
  )
}

export default Nav
