import React, { useState } from 'react';
import { Modal, Form, Input, Button, notification, Row, Col, Switch, Cascader } from 'antd';

const AddressModal = ({ open, onClose, onSave }) => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();

  const handleFinish = (values) => {
    onSave(values);
    api.success({
      message: 'Thêm địa chỉ thành công!',
    });
    form.resetFields();
    onClose();
  };

  const options = [
    {
      value: "Thừa Thiên-Huế",
      label: "Thừa Thiên-Huế",
      children: [
        { value: "Thành phố Huế", label: "Thành phố Huế" },
        { value: "Huyện Phong Điền", label: "Huyện Phong Điền" },
        { value: "Huyện Quảng Điền", label: "Huyện Quảng Điền" },
        { value: "Huyện Phú Vang", label: "Huyện Phú Vang" },
        { value: "Thị xã Hương Thủy", label: "Thị xã Hương Thủy" },
        { value: "Thị xã Hương Trà", label: "Thị xã Hương Trà" },
        { value: "Huyện A Lưới", label: "Huyện A Lưới" },
        { value: "Huyện Phú Lộc", label: "Huyện Phú Lộc" },
        { value: "Huyện Nam Đông", label: "Huyện Nam Đông" },
      ],
    },
    {
      value: "Đà Nẵng",
      label: "Đà Nẵng",
      children: [
        { value: "Quận Liên Chiểu", label: "Quận Liên Chiểu" },
        { value: "Quận Thanh Khê", label: "Quận Thanh Khê" },
        { value: "Quận Hải Châu", label: "Quận Hải Châu" },
        { value: "Quận Sơn Trà", label: "Quận Sơn Trà" },
        { value: "Quận Ngũ Hành Sơn", label: "Quận Ngũ Hành Sơn" },
        { value: "Quận Cẩm Lệ", label: "Quận Cẩm Lệ" },
        { value: "Huyện Hòa Vang", label: "Huyện Hòa Vang" },
        { value: "Huyện Hoàng Sa", label: "Huyện Hoàng Sa" },
      ],
    },
    {
      value: "Quảng Nam",
      label: "Quảng Nam",
      children: [
        { value: "Thành phố Tam Kỳ", label: "Thành phố Tam Kỳ" },
        { value: "Thành phố Hội An", label: "Thành phố Hội An" },
        { value: "Huyện Tây Giang", label: "Huyện Tây Giang" },
        { value: "Huyện Đông Giang", label: "Huyện Đông Giang" },
        { value: "Huyện Đại Lộc", label: "Huyện Đại Lộc" },
        { value: "Thị xã Điện Bàn", label: "Thị xã Điện Bàn" },
        { value: "Huyện Duy Xuyên", label: "Huyện Duy Xuyên" },
        { value: "Huyện Quế Sơn", label: "Huyện Quế Sơn" },
        { value: "Huyện Nam Giang", label: "Huyện Nam Giang" },
        { value: "Huyện Phước Sơn", label: "Huyện Phước Sơn" },
        { value: "Huyện Hiệp Đức", label: "Huyện Hiệp Đức" },
        { value: "Huyện Thăng Bình", label: "Huyện Thăng Bình" },
        { value: "Huyện Tiên Phước", label: "Huyện Tiên Phước" },
        { value: "Huyện Bắc Trà My", label: "Huyện Bắc Trà My" },
        { value: "Huyện Nam Trà My", label: "Huyện Nam Trà My" },
        { value: "Huyện Núi Thành", label: "Huyện Núi Thành" },
        { value: "Huyện Phú Ninh", label: "Huyện Phú Ninh" },
        { value: "Huyện Nông Sơn", label: "Huyện Nông Sơn" },
      ],
    },
    {
      value: "Quảng Ngãi",
      label: "Quảng Ngãi",
      children: [
        { value: "Thành phố Quảng Ngãi", label: "Thành phố Quảng Ngãi" },
        { value: "Huyện Bình Sơn", label: "Huyện Bình Sơn" },
        { value: "Huyện Trà Bồng", label: "Huyện Trà Bồng" },
        { value: "Huyện Sơn Tịnh", label: "Huyện Sơn Tịnh" },
        { value: "Huyện Tư Nghĩa", label: "Huyện Tư Nghĩa" },
        { value: "Huyện Sơn Hà", label: "Huyện Sơn Hà" },
        { value: "Huyện Sơn Tây", label: "Huyện Sơn Tây" },
        { value: "Huyện Minh Long", label: "Huyện Minh Long" },
        { value: "Huyện Nghĩa Hành", label: "Huyện Nghĩa Hành" },
      ],
    },
    {
      value: "Bình Định",
      label: "Bình Định",
      children: [
        { value: "Thành phố Quy Nhơn", label: "Thành phố Quy Nhơn" },
        { value: "Huyện An Lão", label: "Huyện An Lão" },
        { value: "Thị xã Hoài Nhơn", label: "Thị xã Hoài Nhơn" },
        { value: "Huyện Hoài Ân", label: "Huyện Hoài Ân" },
        { value: "Huyện Phù Mỹ", label: "Huyện Phù Mỹ" },
        { value: "Huyện Vĩnh Thạnh", label: "Huyện Vĩnh Thạnh" },
        { value: "Huyện Tây Sơn", label: "Huyện Tây Sơn" },
        { value: "Huyện Phù Cát", label: "Huyện Phù Cát" },
        { value: "Thị xã An Nhơn", label: "Thị xã An Nhơn" },
        { value: "Huyện Tuy Phước", label: "Huyện Tuy Phước" },
        { value: "Huyện Vân Canh", label: "Huyện Vân Canh" },
      ],
    },
    {
      value: "Phú Yên",
      label: "Phú Yên",
      children: [
        { value: "Thành phố Tuy Hoà", label: "Thành phố Tuy Hoà" },
        { value: "Thị xã Sông Cầu", label: "Thị xã Sông Cầu" },
        { value: "Huyện Đồng Xuân", label: "Huyện Đồng Xuân" },
        { value: "Huyện Tuy An", label: "Huyện Tuy An" },
        { value: "Huyện Sơn Hòa", label: "Huyện Sơn Hòa" },
        { value: "Huyện Sông Hinh", label: "Huyện Sông Hinh" },
        { value: "Huyện Tây Hoà", label: "Huyện Tây Hoà" },
        { value: "Huyện Phú Hoà", label: "Huyện Phú Hoà" },
        { value: "Thị xã Đông Hòa", label: "Thị xã Đông Hòa" },
      ],
    },
    {
      value: "Khánh Hòa",
      label: "Khánh Hòa",
      children: [
        { value: "Thành phố Nha Trang", label: "Thành phố Nha Trang" },
        { value: "Thành phố Cam Ranh", label: "Thành phố Cam Ranh" },
        { value: "Huyện Cam Lâm", label: "Huyện Cam Lâm" },
        { value: "Huyện Vạn Ninh", label: "Huyện Vạn Ninh" },
        { value: "Thị xã Ninh Hòa", label: "Thị xã Ninh Hòa" },
        { value: "Huyện Khánh Vĩnh", label: "Huyện Khánh Vĩnh" },
        { value: "Huyện Diên Khánh", label: "Huyện Diên Khánh" },
        { value: "Huyện Khánh Sơn", label: "Huyện Khánh Sơn" },
        { value: "Huyện Trường Sa", label: "Huyện Trường Sa" },
      ],
    },
    {
      value: "Ninh Thuận",
      label: "Ninh Thuận",
      children: [
        { value: "Thành phố Phan Rang-Tháp Chàm", label: "Thành phố Phan Rang-Tháp Chàm" },
        { value: "Huyện Bác Ái", label: "Huyện Bác Ái" },
        { value: "Huyện Ninh Sơn", label: "Huyện Ninh Sơn" },
        { value: "Huyện Ninh Hải", label: "Huyện Ninh Hải" },
        { value: "Huyện Ninh Phước", label: "Huyện Ninh Phước" },
        { value: "Huyện Thuận Bắc", label: "Huyện Thuận Bắc" },
        { value: "Huyện Thuận Nam", label: "Huyện Thuận Nam" },
      ],
    },
    {
      value: "Bình Thuận",
      label: "Bình Thuận",
      children: [
        { value: "Thành phố Phan Thiết", label: "Thành phố Phan Thiết" },
        { value: "Thị xã La Gi", label: "Thị xã La Gi" },
        { value: "Huyện Tuy Phong", label: "Huyện Tuy Phong" },
        { value: "Huyện Bắc Bình", label: "Huyện Bắc Bình" },
        { value: "Huyện Hàm Thuận Bắc", label: "Huyện Hàm Thuận Bắc" },
        { value: "Huyện Hàm Thuận Nam", label: "Huyện Hàm Thuận Nam" },
        { value: "Huyện Tánh Linh", label: "Huyện Tánh Linh" },
        { value: "Huyện Đức Linh", label: "Huyện Đức Linh" },
        { value: "Huyện Hàm Tân", label: "Huyện Hàm Tân" },
        { value: "Huyện Phú Quí", label: "Huyện Phú Quí" },
      ],
    },
    {
      value: "Kon Tum",
      label: "Kon Tum",
      children: [
        { value: "Thành phố Kon Tum", label: "Thành phố Kon Tum" },
        { value: "Huyện Đắk Glei", label: "Huyện Đắk Glei" },
        { value: "Huyện Ngọc Hồi", label: "Huyện Ngọc Hồi" },
        { value: "Huyện Đắk Tô", label: "Huyện Đắk Tô" },
        { value: "Huyện Kon Plông", label: "Huyện Kon Plông" },
        { value: "Huyện Kon Rẫy", label: "Huyện Kon Rẫy" },
        { value: "Huyện Đắk Hà", label: "Huyện Đắk Hà" },
        { value: "Huyện Sa Thầy", label: "Huyện Sa Thầy" },
        { value: "Huyện Tu Mơ Rông", label: "Huyện Tu Mơ Rông" },
        { value: "Huyện Ia H' Drai", label: "Huyện Ia H' Drai" },
      ],
    },
    {
      value: "Gia Lai",
      label: "Gia Lai",
      children: [
        { value: "Thành phố Pleiku", label: "Thành phố Pleiku" },
        { value: "Thị xã An Khê", label: "Thị xã An Khê" },
        { value: "Thị xã Ayun Pa", label: "Thị xã Ayun Pa" },
        { value: "Huyện KBang", label: "Huyện KBang" },
        { value: "Huyện Đăk Đoa", label: "Huyện Đăk Đoa" },
        { value: "Huyện Chư Păh", label: "Huyện Chư Păh" },
        { value: "Huyện Ia Grai", label: "Huyện Ia Grai" },
        { value: "Huyện Mang Yang", label: "Huyện Mang Yang" },
        { value: "Huyện Kông Chro", label: "Huyện Kông Chro" },
        { value: "Huyện Đức Cơ", label: "Huyện Đức Cơ" },
        { value: "Huyện Chư Prông", label: "Huyện Chư Prông" },
        { value: "Huyện Chư Sê", label: "Huyện Chư Sê" },
        { value: "Huyện Đăk Pơ", label: "Huyện Đăk Pơ" },
        { value: "Huyện Ia Pa", label: "Huyện Ia Pa" },
        { value: "Huyện Krông Pa", label: "Huyện Krông Pa" },
        { value: "Huyện Phú Thiện", label: "Huyện Phú Thiện" },
        { value: "Huyện Chư Pưh", label: "Huyện Chư Pưh" },
      ],
    },
    {
      value: "Đắk Lắk",
      label: "Đắk Lắk",
      children: [
        { value: "Thành phố Buôn Ma Thuột", label: "Thành phố Buôn Ma Thuột" },
        { value: "Thị Xã Buôn Hồ", label: "Thị Xã Buôn Hồ" },
        { value: "Huyện Ea H'leo", label: "Huyện Ea H'leo" },
        { value: "Huyện Ea Súp", label: "Huyện Ea Súp" },
        { value: "Huyện Buôn Đôn", label: "Huyện Buôn Đôn" },
        { value: "Huyện Cư M'gar", label: "Huyện Cư M'gar" },
        { value: "Huyện Krông Búk", label: "Huyện Krông Búk" },
        { value: "Huyện Krông Năng", label: "Huyện Krông Năng" },
        { value: "Huyện Ea Kar", label: "Huyện Ea Kar" },
        { value: "Huyện M'Đrắk", label: "Huyện M'Đrắk" },
        { value: "Huyện Krông Bông", label: "Huyện Krông Bông" },
        { value: "Huyện Krông Pắc", label: "Huyện Krông Pắc" },
        { value: "Huyện Krông A Na", label: "Huyện Krông A Na" },
        { value: "Huyện Lắk", label: "Huyện Lắk" },
        { value: "Huyện Cư Kuin", label: "Huyện Cư Kuin" },
      ],
    },
    {
      value: "Đắk Nông",
      label: "Đắk Nông",
      children: [
        { value: "Thành phố Gia Nghĩa", label: "Thành phố Gia Nghĩa" },
        { value: "Huyện Đăk Glong", label: "Huyện Đăk Glong" },
        { value: "Huyện Cư Jút", label: "Huyện Cư Jút" },
        { value: "Huyện Đắk Mil", label: "Huyện Đắk Mil" },
        { value: "Huyện Krông Nô", label: "Huyện Krông Nô" },
        { value: "Huyện Đắk Song", label: "Huyện Đắk Song" },
        { value: "Huyện Đắk R'Lấp", label: "Huyện Đắk R'Lấp" },
        { value: "Huyện Tuy Đức", label: "Huyện Tuy Đức" },
      ],
    },
    {
      value: "Lâm Đồng",
      label: "Lâm Đồng",
      children: [
        { value: "Thành phố Đà Lạt", label: "Thành phố Đà Lạt" },
        { value: "Thành phố Bảo Lộc ", label: "Thành phố Bảo Lộc" },
        { value: "Huyện Đam Rông", label: "Huyện Đam Rông" },
        { value: "Huyện Lạc Dương", label: "Huyện Lạc Dương" },
        { value: "Huyện Lâm Hà", label: "Huyện Lâm Hà" },
        { value: "Huyện Đơn Dương", label: "Huyện Đơn Dương" },
        { value: "Huyện Đức Trọng", label: "Huyện Đức Trọng" },
        { value: "Huyện Di Linh", label: "Huyện Di Linh" },
        { value: "Huyện Bảo Lâm", label: "Huyện Bảo Lâm" },
        { value: "Huyện Đạ Huoai", label: "Huyện Đạ Huoai" },
        { value: "Huyện Đạ Tẻh", label: "Huyện Đạ Tẻh" },
        { value: "Huyện Cát Tiên", label: "Huyện Cát Tiên" },
      ],
    },
    {
      value: "Bình Phước",
      label: "Bình Phước",
      children: [
        { value: "Thị xã Phước Long", label: "Thị xã Phước Long" },
        { value: "Thành phố Đồng Xoài", label: "Thành phố Đồng Xoài" },
        { value: "Thị xã Bình Long", label: "Thị xã Bình Long" },
        { value: "Huyện Bù Gia Mập", label: "Huyện Bù Gia Mập" },
        { value: "Huyện Lộc Ninh", label: "Huyện Lộc Ninh" },
        { value: "Huyện Bù Đốp", label: "Huyện Bù Đốp" },
        { value: "Huyện Hớn Quản", label: "Huyện Hớn Quản" },
        { value: "Huyện Đồng Phú", label: "Huyện Đồng Phú" },
        { value: "Huyện Bù Đăng", label: "Huyện Bù Đăng" },
        { value: "Huyện Chơn Thành", label: "Huyện Chơn Thành" },
        { value: "Huyện Phú Riềng", label: "Huyện Phú Riềng" },
      ],
    },
    {
      value: "Tây Ninh",
      label: "Tây Ninh",
      children: [
        { value: "Thành phố Tây Ninh", label: "Thành phố Tây Ninh" },
        { value: "Huyện Tân Biên", label: "Huyện Tân Biên" },
        { value: "Huyện Tân Châu", label: "Huyện Tân Châu" },
        { value: "Huyện Dương Minh Châu", label: "Huyện Dương Minh Châu" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Thị xã Hòa Thành", label: "Thị xã Hòa Thành" },
        { value: "Huyện Gò Dầu", label: "Huyện Gò Dầu" },
        { value: "Huyện Bến Cầu", label: "Huyện Bến Cầu" },
        { value: "Thị xã Trảng Bàng", label: "Thị xã Trảng Bàng" },
      ],
    },
    {
      value: "Bình Dương",
      label: "Bình Dương",
      children: [
        { value: "Thành phố Thủ Dầu Một", label: "Thành phố Thủ Dầu Một" },
        { value: "Huyện Bàu Bàng", label: "Huyện Bàu Bàng" },
        { value: "Huyện Dầu Tiếng", label: "Huyện Dầu Tiếng" },
        { value: "Thị xã Bến Cát", label: "Thị xã Bến Cát" },
        { value: "Huyện Phú Giáo", label: "Huyện Phú Giáo" },
        { value: "Thị xã Tân Uyên", label: "Thị xã Tân Uyên" },
        { value: "Thành phố Dĩ An", label: "Thành phố Dĩ An" },
        { value: "Thành phố Thuận An", label: "Thành phố Thuận An" },
        { value: "Huyện Bắc Tân Uyên", label: "Huyện Bắc Tân Uyên", label: "Huyện Bắc Tân Uyên" },
      ],
    },
    {
      value: "Đồng Nai",
      label: "Đồng Nai",
      children: [
        { value: "Thành phố Biên Hòa", label: "Thành phố Biên Hòa" },
        { value: "Thành phố Long Khánh", label: "Thành phố Long Khánh" },
        { value: "Huyện Tân Phú", label: "Huyện Tân Phú" },
        { value: "Huyện Vĩnh Cửu", label: "Huyện Vĩnh Cửu" },
        { value: "Huyện Định Quán", label: "Huyện Định Quán" },
        { value: "Huyện Trảng Bom", label: "Huyện Trảng Bom" },
        { value: "Huyện Thống Nhất", label: "Huyện Thống Nhất" },
        { value: "Huyện Cẩm Mỹ", label: "Huyện Cẩm Mỹ" },
        { value: "Huyện Long Thành", label: "Huyện Long Thành" },
        { value: "Huyện Xuân Lộc", label: "Huyện Xuân Lộc" },
        { value: "Huyện Nhơn Trạch", label: "Huyện Nhơn Trạch" },
      ],
    },
    {
      value: "Bà Rịa-Vũng Tàu",
      label: "Bà Rịa-Vũng Tàu",
      children: [
        { value: "Thành phố Vũng Tàu", label: "Thành phố Vũng Tàu" },
        { value: "Thành phố Bà Rịa", label: "Thành phố Bà Rịa" },
        { value: "Huyện Châu Đức", label: "Huyện Châu Đức" },
        { value: "Huyện Xuyên Mộc", label: "Huyện Xuyên Mộc" },
        { value: "Huyện Long Điền", label: "Huyện Long Điền" },
        { value: "Huyện Đất Đỏ", label: "Huyện Đất Đỏ" },
        { value: "Thị xã Phú Mỹ", label: "Thị xã Phú Mỹ" },
        { value: "Huyện Côn Đảo", label: "Huyện Côn Đảo" },
      ],
    },
    {
      value: "Hồ Chí Minh",
      label: "Hồ Chí Minh",
      children: [
        { value: "Quận 1", label: "Quận 1" },
        { value: "Quận 12", label: "Quận 12" },
        { value: "Quận Gò Vấp", label: "Quận Gò Vấp" },
        { value: "Quận Bình Thạnh", label: "Quận Bình Thạnh" },
        { value: "Quận Tân Bình", label: "Quận Tân Bình" },
        { value: "Quận Tân Phú", label: "Quận Tân Phú" },
        { value: "Quận Phú Nhuận", label: "Quận Phú Nhuận" },
        { value: "Thành phố Thủ Đức", label: "Thành phố Thủ Đức" },
        { value: "Quận 3", label: "Quận 3" },
        { value: "Quận 10", label: "Quận 10" },
        { value: "Quận 11", label: "Quận 11" },
        { value: "Quận 4", label: "Quận 4" },
        { value: "Quận 5", label: "Quận 5" },
        { value: "Quận 6", label: "Quận 6" },
        { value: "Quận 8", label: "Quận 8" },
        { value: "Quận Bình Tân", label: "Quận Bình Tân" },
        { value: "Quận 7", label: "Quận 7" },
        { value: "Huyện Củ Chi", label: "Huyện Củ Chi" },
        { value: "Huyện Hóc Môn", label: "Huyện Hóc Môn" },
        { value: "Huyện Bình Chánh", label: "Huyện Bình Chánh" },
        { value: "Huyện Nhà Bè", label: "Huyện Nhà Bè" },
        { value: "Huyện Cần Giờ", label: "Huyện Cần Giờ" },
      ],
    },
    {
      value: "Long An",
      label: "Long An",
      children: [
        { value: "Thành phố Tân An", label: "Thành phố Tân An" },
        { value: "Thị xã Kiến Tường", label: "Thị xã Kiến Tường" },
        { value: "Huyện Tân Hưng", label: "Huyện Tân Hưng" },
        { value: "Huyện Vĩnh Hưng", label: "Huyện Vĩnh Hưng" },
        { value: "Huyện Mộc Hóa", label: "Huyện Mộc Hóa" },
        { value: "Huyện Tân Thạnh", label: "Huyện Tân Thạnh" },
        { value: "Huyện Thạnh Hóa", label: "Huyện Thạnh Hóa" },
        { value: "Huyện Đức Huệ", label: "Huyện Đức Huệ" },
        { value: "Huyện Đức Hòa", label: "Huyện Đức Hòa" },
        { value: "Huyện Bến Lức", label: "Huyện Bến Lức" },
        { value: "Huyện Thủ Thừa", label: "Huyện Thủ Thừa" },
        { value: "Huyện Tân Trụ", label: "Huyện Tân Trụ" },
        { value: "Huyện Cần Đước", label: "Huyện Cần Đước" },
        { value: "Huyện Cần Giuộc", label: "Huyện Cần Giuộc" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
      ],
    },
    {
      value: "Tiền Giang",
      label: "Tiền Giang",
      children: [
        { value: "Thành phố Mỹ Tho", label: "Thành phố Mỹ Tho" },
        { value: "Thị xã Gò Công", label: "Thị xã Gò Công" },
        { value: "Thị xã Cai Lậy", label: "Thị xã Cai Lậy" },
        { value: "Huyện Tân Phước", label: "Huyện Tân Phước" },
        { value: "Huyện Cái Bè", label: "Huyện Cái Bè" },
        { value: "Huyện Cai Lậy", label: "Huyện Cai Lậy" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Chợ Gạo", label: "Huyện Chợ Gạo" },
        { value: "Huyện Gò Công Tây", label: "Huyện Gò Công Tây" },
        { value: "Huyện Gò Công Đông", label: "Huyện Gò Công Đông" },
        { value: "Huyện Tân Phú Đông", label: "Huyện Tân Phú Đông" },
      ],
    },
    {
      value: "Bến Tre",
      label: "Bến Tre",
      children: [
        { value: "Thành phố Bến Tre", label: "Thành phố Bến Tre" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Chợ Lách", label: "Huyện Chợ Lách" },
        { value: "Huyện Mỏ Cày Nam", label: "Huyện Mỏ Cày Nam" },
        { value: "Huyện Giồng Trôm", label: "Huyện Giồng Trôm" },
        { value: "Huyện Bình Đại", label: "Huyện Bình Đại" },
        { value: "Huyện Ba Tri", label: "Huyện Ba Tri" },
        { value: "Huyện Thạnh Phú", label: "Huyện Thạnh Phú" },
        { value: "Huyện Mỏ Cày Bắc", label: "Huyện Mỏ Cày Bắc" },
      ],
    },
    {
      value: "Trà Vinh",
      label: "Trà Vinh",
      children: [
        { value: "Thành phố Trà Vinh", label: "Thành phố Trà Vinh" },
        { value: "Huyện Càng Long", label: "Huyện Càng Long" },
        { value: "Huyện Cầu Kè", label: "Huyện Cầu Kè" },
        { value: "Huyện Tiểu Cần", label: "Huyện Tiểu Cần" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Cầu Ngang", label: "Huyện Cầu Ngang" },
        { value: "Huyện Trà Cú", label: "Huyện Trà Cú" },
        { value: "Huyện Duyên Hải", label: "Huyện Duyên Hải" },
        { value: "Thị xã Duyên Hải", label: "Thị xã Duyên Hải" },
      ],
    },
    {
      value: "Vĩnh Long",
      label: "Vĩnh Long",
      children: [
        { value: "Thành phố Vĩnh Long", label: "Thành phố Vĩnh Long" },
        { value: "Huyện Long Hồ", label: "Huyện Long Hồ" },
        { value: "Huyện Mang Thít", label: "Huyện Mang Thít" },
        { value: "Huyện Vũng Liêm", label: "Huyện Vũng Liêm" },
        { value: "Huyện Tam Bình", label: "Huyện Tam Bình" },
        { value: "Thị xã Bình Minh", label: "Thị xã Bình Minh" },
        { value: "Huyện Trà Ôn", label: "Huyện Trà Ôn" },
        { value: "Huyện Bình Tân", label: "Huyện Bình Tân" },
      ],
    },
    {
      value: "Đồng Tháp",
      label: "Đồng Tháp",
      children: [
        { value: "Thành phố Cao Lãnh", label: "Thành phố Cao Lãnh" },
        { value: "Thành phố Sa Đéc", label: "Thành phố Sa Đéc" },
        { value: "Thành phố Hồng Ngự", label: "Thành phố Hồng Ngự" },
        { value: "Huyện Tân Hồng", label: "Huyện Tân Hồng" },
        { value: "Huyện Hồng Ngự", label: "Huyện Hồng Ngự" },
        { value: "Huyện Tam Nông", label: "Huyện Tam Nông" },
        { value: "Huyện Tháp Mười", label: "Huyện Tháp Mười" },
        { value: "Huyện Cao Lãnh", label: "Huyện Cao Lãnh" },
        { value: "Huyện Thanh Bình", label: "Huyện Thanh Bình" },
        { value: "Huyện Lấp Vò", label: "Huyện Lấp Vò" },
        { value: "Huyện Lai Vung", label: "Huyện Lai Vung" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
      ],
    },
    {
      value: "An Giang",
      label: "An Giang",
      children: [
        { value: "Thành phố Long Xuyên", label: "Thành phố Long Xuyên" },
        { value: "Thành phố Châu Đốc", label: "Thành phố Châu Đốc" },
        { value: "Huyện An Phú", label: "Huyện An Phú" },
        { value: "Thị xã Tân Châu", label: "Thị xã Tân Châu" },
        { value: "Huyện Phú Tân", label: "Huyện Phú Tân" },
        { value: "Huyện Châu Phú", label: "Huyện Châu Phú" },
        { value: "Huyện Tịnh Biên", label: "Huyện Tịnh Biên" },
        { value: "Huyện Tri Tôn", label: "Huyện Tri Tôn" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Chợ Mới", label: "Huyện Chợ Mới" },
        { value: "Huyện Thoại Sơn", label: "Huyện Thoại Sơn" },
      ],
    },
    {
      value: "Kiên Giang",
      label: "Kiên Giang",
      children: [
        { value: "Thành phố Rạch Giá", label: "Thành phố Rạch Giá" },
        { value: "Thành phố Hà Tiên", label: "Thành phố Hà Tiên" },
        { value: "Huyện Kiên Lương", label: "Huyện Kiên Lương" },
        { value: "Huyện Hòn Đất", label: "Huyện Hòn Đất" },
        { value: "Huyện Tân Hiệp", label: "Huyện Tân Hiệp" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Giồng Riềng", label: "Huyện Giồng Riềng" },
        { value: "Huyện Gò Quao", label: "Huyện Gò Quao" },
        { value: "Huyện An Biên", label: "Huyện An Biên" },
        { value: "Huyện An Minh", label: "Huyện An Minh" },
        { value: "Huyện Vĩnh Thuận", label: "Huyện Vĩnh Thuận" },
        { value: "Thành phố Phú Quốc", label: "Thành phố Phú Quốc" },
        { value: "Huyện Kiên Hải", label: "Huyện Kiên Hải" },
        { value: "Huyện U Minh Thượng", label: "Huyện U Minh Thượng" },
        { value: "Huyện Giang Thành", label: "Huyện Giang Thành" },
      ],
    },
    {
      value: "Cần Thơ",
      label: "Cần Thơ",
      children: [
        { value: "Quận Ninh Kiều", label: "Quận Ninh Kiều" },
        { value: "Quận Ô Môn", label: "Quận Ô Môn" },
        { value: "Quận Bình Thuỷ", label: "Quận Bình Thuỷ" },
        { value: "Quận Cái Răng", label: "Quận Cái Răng" },
        { value: "Quận Thốt Nốt", label: "Quận Thốt Nốt" },
        { value: "Huyện Vĩnh Thạnh", label: "Huyện Vĩnh Thạnh" },
        { value: "Huyện Cờ Đỏ", label: "Huyện Cờ Đỏ" },
        { value: "Huyện Phong Điền", label: "Huyện Phong Điền" },
        { value: "Huyện Thới Lai", label: "Huyện Thới Lai" },
      ],
    },
    {
      value: "Hậu Giang",
      label: "Hậu Giang",
      children: [
        { value: "Thành phố Vị Thanh", label: "Thành phố Vị Thanh" },
        { value: "Thành phố Ngã Bảy", label: "Thành phố Ngã Bảy" },
        { value: "Huyện Châu Thành A", label: "Huyện Châu Thành A" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Phụng Hiệp", label: "Huyện Phụng Hiệp" },
        { value: "Huyện Vị Thuỷ", label: "Huyện Vị Thuỷ" },
        { value: "Huyện Long Mỹ", label: "Huyện Long Mỹ" },
        { value: "Thị xã Long Mỹ", label: "Thị xã Long Mỹ" },
      ],
    },
    {
      value: "Sóc Trăng",
      label: "Sóc Trăng",
      children: [
        { value: "Thành phố Sóc Trăng", label: "Thành phố Sóc Trăng" },
        { value: "Huyện Châu Thành", label: "Huyện Châu Thành" },
        { value: "Huyện Kế Sách", label: "Huyện Kế Sách" },
        { value: "Huyện Mỹ Tú", label: "Huyện Mỹ Tú" },
        { value: "Huyện Cù Lao Dung", label: "Huyện Cù Lao Dung" },
        { value: "Huyện Long Phú", label: "Huyện Long Phú" },
        { value: "Huyện Mỹ Xuyên", label: "Huyện Mỹ Xuyên" },
        { value: "Thị xã Ngã Năm", label: "Thị xã Ngã Năm" },
        { value: "Huyện Thạnh Trị", label: "Huyện Thạnh Trị" },
        { value: "Thị xã Vĩnh Châu", label: "Thị xã Vĩnh Châu" },
        { value: "Huyện Trần Đề", label: " Huyện Trần Đề", label: "Huyện Trần Đề" },
      ],
    },
    {
      value: "Bạc Liêu",
      label: "Bạc Liêu",
      children: [
        { value: "Thành phố Bạc Liêu", label: "Thành phố Bạc Liêu" },
        { value: "Huyện Hồng Dân", label: "Huyện Hồng Dân" },
        { value: "Huyện Phước Long", label: "Huyện Phước Long" },
        { value: "Huyện Vĩnh Lợi", label: "Huyện Vĩnh Lợi" },
        { value: "Thị xã Giá Rai", label: "Thị xã Giá Rai" },
        { value: "Huyện Đông Hải", label: "Huyện Đông Hải" },
        { value: "Huyện Hoà Bình", label: "Huyện Hoà Bình" },
      ],
    },
    {
      value: "Cà Mau",
      label: "Cà Mau",
      children: [
        { value: "Thành phố Cà Mau", label: "Thành phố Cà Mau" },
        { value: "Huyện U Minh", label: "Huyện U Minh" },
        { value: "Huyện Thới Bình", label: "Huyện Thới Bình" },
        { value: "Huyện Trần Văn Thời", label: "Huyện Trần Văn Thời" },
        { value: "Huyện Cái Nước", label: "Huyện Cái Nước" },
        { value: "Huyện Đầm Dơi", label: "Huyện Đầm Dơi" },
        { value: "Huyện Năm Căn", label: "Huyện Năm Căn" },
        { value: "Huyện Phú Tân", label: "Huyện Phú Tân" },
        { value: "Huyện Ngọc Hiển", label: "Huyện Ngọc Hiển" },
      ],
    },
  ];

  return (
    <>
      {contextHolder}
      <Modal
        title="Thay đổi địa chỉ nhận hàng"
        open={open}
        onCancel={onClose}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleFinish}>
          <Row gutter={[24, 24]}>
            <Col md={12}>
              <Form.Item
                name="recipient_name"
                label="Tên người nhận"
                rules={[{ required: true, message: 'Vui lòng nhập họ và tên!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col md={12}>
              <Form.Item
                name="phone_number"
                label="Số điện thoại"
                rules={[{ required: true, message: 'Vui lòng nhập số điện thoại!' }]}
              >
                <Input />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="address"
            label="Chọn địa chỉ"
            rules={[{ required: true, message: 'Vui lòng chọn địa chỉ!' }]}
          >
            <Cascader options={options} placeholder="Chọn địa chỉ" />
          </Form.Item>

          <Form.Item
            name="street_address"
            label="Địa chỉ cụ thể"
            rules={[{ required: true, message: 'Vui lòng nhập địa chỉ!' }]}
          >
            <Input />
          </Form.Item>

          <div className='d-flex justify-content-between align-items-center'>
            <Form.Item name='is_default' layout='horizontal' label="Đặt làm địa chỉ mặc định" valuePropName="checked">
              <Switch />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Lưu
              </Button>
            </Form.Item>
          </div>

        </Form>
      </Modal>
    </>
  );
};

export default AddressModal;