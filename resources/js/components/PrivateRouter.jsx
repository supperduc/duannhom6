import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function PrivateRouter(props) {
  const user = useSelector(state => state.user.user);

  if (user.role != 'admin' && user.role != 'employee') {
    return <Navigate to='/'></Navigate>
  }
  return props.children
}