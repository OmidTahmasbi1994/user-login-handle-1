import {User} from '../App'
import {useContext} from 'react'

export const Profile = ()=>{
    const {user , setUser} = useContext(User)


    return(
        <div className="userContainer">
            <h2>Profile page</h2>
            <p>name: {user.name}</p>
            <p>email: {user.email}</p>
            <p>city: {user.address.city}</p>
            <button onClick={()=> setUser(null)}>Log out</button>
        </div>
    )
}