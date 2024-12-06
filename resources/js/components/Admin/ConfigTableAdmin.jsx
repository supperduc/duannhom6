import { ConfigProvider } from 'antd'
import { useSelector } from 'react-redux';

function ConfigTableAdmin({ children }) {
  const theme = useSelector(state => state.toggleMode.theme);

  return (
    <ConfigProvider
    // theme={{
    //   components: {
    //     Table: {
    //       colorBgContainer: theme == 'dark' ? '#1f261d' : '#ffffff',
    //       colorText: theme == 'dark' ? '#ffffff' : 'rgba(0, 0, 0, 0.88)',
    //       stickyScrollBarBg: theme == 'dark' ? '#343a40' : 'rgba(0, 0, 0, 0.25)',
    //       rowSelectedBg: theme == 'dark' ? 'gray' : '#e6f4ff',
    //       rowSelectedHoverBg: theme == 'dark' ? '#C5D3E8' : '#e6f4ff',
    //     },
    //   }
    // }}
    >
      {children}
    </ConfigProvider>
  )
}

export default ConfigTableAdmin
