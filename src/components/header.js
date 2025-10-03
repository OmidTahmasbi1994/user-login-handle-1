import {Link} from 'react-router-dom'
import {User} from '../App'
import {useContext} from 'react'

export const Header = ()=>{

    const {user} = useContext(User)

    return(
        <div className="headerContainer">
            <Link to="/" className="logo"><h2>Shoping Website</h2></Link>
            <nav className="menuContainer">
                <Link to="/shop">box</Link>
                {user!==null ? <ProfileLink userName={user.username}/> : <LoginLink/>}
            </nav>
        </div>
    
    )
}

export const LoginLink = ()=>{
    return(
        <Link to="/user" className="loginLink">login</Link>
    )
}

export const ProfileLink = (props)=>{
    return(
        <Link to="/user" className="profileLink">{props.userName}</Link>
    )
}