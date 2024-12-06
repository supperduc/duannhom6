import { ConfigProvider } from 'antd'
import { useSelector } from 'react-redux';

function ConfigFormAdmin({ children }) {
  const theme = useSelector(state => state.toggleMode.theme);

  return (
    <ConfigProvider
    // theme={{
    //   components: {
    //     Modal: {
    //       contentBg: theme === 'dark' ? '#1f261d' : 'white',
    //       headerBg: theme === 'dark' ? '#1f261d' : 'white',
    //       colorText: theme == 'dark' ? 'white' : 'black',
    //       titleColor: theme == 'dark' ? 'white' : 'black'
    //     },
    //     Form: {
    //       labelColor: theme == 'dark' ? 'white' : "black"
    //     },
    //     Slider: {
    //       railBg: theme == 'dark' ? "white" : '#f5f5f5',
    //       railHoverBg: theme == 'dark' ? 'white' : '#f5f5f5'
    //     },
    //     Input: {
    //       colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorText: theme == 'dark' ? 'white' : 'black',
    //       colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5'
    //     },
    //     InputNumber: {
    //       colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorText: theme == 'dark' ? 'white' : 'black',
    //       colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5'
    //     },
    //     Select: {
    //       selectorBg: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       optionActiveBg: theme == 'dark' ? "#A6AEBF" : 'rgba(0, 0, 0, 0.04)',
    //       colorText: theme == 'dark' ? 'white' : 'black',
    //       activeBorderColor: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorTextPlaceholder: theme == 'dark' ? 'white' : 'black',
    //       colorBgElevated: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       optionSelectedBg: theme == 'dark' ? "#C5D3E8" : '#e6f4ff',
    //       multipleItemBg: theme == 'dark' ? "#C5D3E8" : '#e6f4ff'
    //     },
    //     DatePicker: {
    //       colorBgContainer: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorTextPlaceholder: theme == 'dark' ? '#f5f5f5' : 'black',
    //       colorIcon: theme == 'dark' ? '#f5f5f5' : 'black',
    //       colorText: theme == 'dark' ? '#f5f5f5' : 'black',
    //       colorBgElevated: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       cellActiveWithRangeBg: theme == 'dark' ? 'gray' : '#e6f4ff',
    //       colorTextHeading: theme == 'dark' ? 'white' : 'black',
    //       colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5'
    //     },
    //     Upload: {
    //       colorText: theme == 'dark' ? 'white' : 'black',
    //       actionsColor: theme == 'dark' ? 'white' : 'black'
    //     },
    //     ColorPicker: {
    //       colorText: theme == 'dark' ? '#f5f5f5' : 'black',
    //       colorBgElevated: theme == 'dark' ? "#343a40" : '#f5f5f5',
    //       colorTextPlaceholder: theme == 'dark' ? 'white' : 'black',
    //       colorBorder: theme == 'dark' ? "#343a40" : '#f5f5f5'
    //     }
    //   },
    // }}
    >
      {children}
    </ConfigProvider>
  )
}

export default ConfigFormAdmin
