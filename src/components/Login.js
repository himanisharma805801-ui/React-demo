import './Login.css'
function Login(){
    return(
        <div className="Login-container">
            
            <h1>Login</h1>
            <p>Enter your login details</p>
            
            <form className="Login-form">
                <p>Enter the username</p>
                <input type="text" placeholder="Enter username" />
                <br></br>
                <p>Enter the age</p>
                <input type="number" placeholder="Enter age" />
                <br></br>
                <p>Enter the email</p>
                <input type="email" placeholder="Enter email" />
                <br></br>
                <p>Enter the password</p>
                <input type="password" placeholder="Enter password" />
                <br></br>
                <p>Enter the confirm password</p>
                <input type="password" placeholder="Enter confirm password" />
                <br></br>

            </form>
            <button className="btn btn-primary">click</button>
        </div>     
    );
}

export {Login};