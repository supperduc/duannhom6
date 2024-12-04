import ProfileSidebar from '@/js/components/Client/ProfileSidebar';
import { Outlet } from 'react-router-dom';

function ProfileLayout() {
  return (
    <div className='d-flex justify-content-between'>
      <ProfileSidebar />
      <div style={{
        width: '70%'
      }}>
        <Outlet />
      </div>
    </div>
  )
}

export default ProfileLayout
