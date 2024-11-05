import { ConfigProvider } from 'antd'
import { useSelector } from 'react-redux';

function ConfigFormAdmin({ children }) {
  const theme = useSelector(state => state.toggleMode.theme);

  return (
    <ConfigProvider
      theme={{
        components: {
          Form: {
            labelColor: theme == 'dark' ? 'white' : "black"
          },
          Slider: {
            railBg: theme == 'dark' ? "white" : '#f5f5f5',
            railHoverBg: theme == 'dark' ? 'white' : '#f5f5f5'
          },
          Input: {
            colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
            colorText: theme == 'dark' ? 'white' : 'black',
          },
          InputNumber: {
            colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
            colorText: theme == 'dark' ? 'white' : 'black',
            hoverBorderColor: "#4096ff"
          },
          Select: {
            selectorBg: theme == 'dark' ? "#343a40" : '#f5f5f5',
            optionActiveBg: theme == 'dark' ? "#343a40" : '#f5f5f5',
            colorText: theme == 'dark' ? 'white' : 'black',
            activeBorderColor: theme == 'dark' ? "#343a40" : '#f5f5f5',
            colorTextPlaceholder: theme == 'dark' ? 'white' : 'black',
            colorBgElevated: theme == 'dark' ? "#343a40" : '#f5f5f5',
          },
          DatePicker: {
            colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
            colorTextPlaceholder: theme == 'dark' ? '#f5f5f5' : 'black',
            colorIcon: theme == 'dark' ? '#f5f5f5' : 'black',
            colorText: theme == 'dark' ? '#f5f5f5' : 'black',
            colorBgElevated: theme == 'dark' ? "#343a40" : '#f5f5f5',
            cellActiveWithRangeBg: theme == 'dark' ? 'gray' : '#e6f4ff',
            colorTextHeading: theme == 'dark' ? 'white' : 'black',
          },
          Upload: {
            colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5'
          }
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}

export default ConfigFormAdmin
