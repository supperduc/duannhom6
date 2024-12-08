import { Navigate } from "react-router-dom";

export default function PrivateRouter(props) {
  const user = JSON.parse(localStorage.getItem('user'));

  if (user.role !== 'admin' && user.role !== 'employee') {
    return <Navigate to='/'></Navigate>
  }
  return props.children
}
