import React from 'react';
import {Modal, Button, List} from 'antd';

const AddressListModal = ({open, onClose, addresses, onAdd, selectedAddress, setSelectedAddress}) => {
    return (
        <Modal
            forceRender
            title={
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <span>Danh sách địa chỉ</span>
                    <Button
                        type="primary"
                        onClick={onAdd}
                        disabled={addresses.length > 4} // Disable nếu số địa chỉ lớn hơn 4
                    >
                        Thêm
                    </Button>
                </div>
            }
            open={open}
            onCancel={onClose}
            footer={null}
            closable={false}
        >
            <List
                itemLayout="horizontal"
                dataSource={addresses}
                renderItem={address => (
                    <List.Item
                        onClick={() => setSelectedAddress(address)} // Cập nhật địa chỉ đã chọn khi nhấp
                        style={{
                            backgroundColor: address.id === selectedAddress.id ? '#e6f7ff' : 'transparent', // Thay đổi màu nền nếu id trùng
                            borderRadius: '4px',
                            marginBottom: '8px',
                            padding: 10,
                            cursor: 'pointer' // Thêm con trỏ để cho biết có thể nhấp
                        }}
                    >
                        <List.Item.Meta
                            title={<span
                                style={{fontWeight: address.id === selectedAddress.id ? 'bold' : 'normal'}}>{address.recipient_name}</span>}
                            description={`${address.street_address}, ${address.district}, ${address.city}`}
                        />
                    </List.Item>
                )}
            />
        </Modal>
    );
};

export default AddressListModal;
