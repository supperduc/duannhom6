import ProfileSidebar from '@/js/components/Client/ProfileSidebar';
import { setNotification } from '@/js/redux/notification';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

function ProfileLayout() {
  const nav = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  const userInfo = useSelector(state => state.user.user);
  useEffect(() => {
    if (!userInfo) {
      dispatch(setNotification({
        type: 'error',
        message: 'Lỗi',
        description: 'Bạn cần phải đăng nhập để vào màn này!'
      }))
      nav('/')
    }
  }, [location])
  return (
    <div className='d-flex justify-content-between' style={{
      backgroundColor: '#f5f5f5'
    }}>
      <ProfileSidebar />
      <div style={{
        width: '90%',
        padding: '10px 10px 0 10px'
      }}>
        <Outlet />
      </div>
    </div>
  )
}

export default ProfileLayout
