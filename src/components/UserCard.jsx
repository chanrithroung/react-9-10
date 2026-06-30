const UserCard = ({id, fullname, email, age}) => {
  return (
    <div> 
        <h1>User infomation</h1>
        <ul>
            <li>#ID: {id} </li>
            <li>FullName: {fullname} </li>
            <li>Email: {email} </li>
            <li>Age: {age}</li>
        </ul>
    </div>
  )
}
export default UserCard;