import React from 'react';
import { Result, Button } from 'antd';
import { useNavigate } from 'react-router-dom';

function VerifyEmail({ isSuccess }) {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <div>
      {isSuccess ? (
        <Result
          status="success"
          title="Xác thực thành công!"
          subTitle="Email của bạn đã được xác thực thành công."
          extra={
            <Button type="primary" onClick={handleHomeClick}>
              Về trang chủ
            </Button>
          }
        />
      ) : (
        <Result
          status="error"
          title="Xác thực thất bại"
          subTitle="Có lỗi xảy ra trong quá trình xác thực email của bạn."
          extra={
            <Button type="primary" onClick={handleHomeClick}>
              Về trang chủ
            </Button>
          }
        />
      )}
    </div>
  );
}

export default VerifyEmail;