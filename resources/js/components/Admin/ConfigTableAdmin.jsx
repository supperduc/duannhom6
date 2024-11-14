import { ConfigProvider } from 'antd'
import { useSelector } from 'react-redux';

function ConfigTableAdmin({ children }) {
  const theme = useSelector(state => state.toggleMode.theme);

  return (
    <ConfigProvider
      theme={{
        components: {
          Table: {
            colorBgContainer: '#1f261d',
            colorText: '#ffffff',
          },
        }
      }}
    >
      {children}
    </ConfigProvider>
  )
}

export default ConfigTableAdmin
