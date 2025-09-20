function Footers(){
    return (
        <div className="flex justify-between px-32">
            <div>
                <h1 className="text-blue-500 text-2xl">Staffly</h1>
                <div className="mt-20">
                    <div className="space-x-3">

                    <i className="fa-brands fa-twitter "></i>
                    <i className="fa-brands fa-youtube"></i>   
                    <i className="fa-brands fa-github"></i>
                    <i class="fa-brands fa-whatsapp"></i>
                    </div>
                 </div>
                 <p className="mt-7">© 2025 Staffly Technologies, Inc.</p>
            </div>
            <div>
                <h1>Company</h1>
                <ul className="space-y-2 mt-3">
                    <li>About Us</li>
                    <li>Blog </li>
                    <li>Carres</li>
                    <li>Sucess Stories</li>
                    <li>Contact</li>
                </ul>
            </div>
             <div>
                <h1>Resources</h1>
                <ul className="space-y-2 mt-3">
                    <li>Help Center</li>
                    <li>Community </li>
                    <li>Documation</li>
                    <li>privacy and policy</li>
                    <li>Security</li>
                </ul>
            </div>

             <div>
                <h1>integration</h1>
                <ul className="space-y-2 mt-3">
                    <li>HR System</li>
                    <li>Payroll Providers </li>
                    <li>productivity Tools</li>
                    <li>Api docuumention</li>
                    <li>Contact</li>
                </ul>
            </div>
        </div>
    )
}
export default Footers