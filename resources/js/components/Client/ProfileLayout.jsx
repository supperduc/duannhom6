import ProfileSidebar from '@/js/components/Client/ProfileSidebar';
import { Outlet } from 'react-router-dom';

function ProfileLayout() {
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
