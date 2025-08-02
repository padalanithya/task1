import React, { useState, useEffect, useMemo } from 'react';
import {
  Row, Col, Form, Input, DatePicker, Button, Spin,
  Card
} from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import dayjs from 'dayjs';


interface FormValues {
  name: string;
  vendor: string;
  vendorAddress: string;
  email: string;
  purchaseOrderDate: any;
}

const PurchaseOrderForm: React.FC = () => {
  const [form] = Form.useForm<FormValues>();
  const navigate = useNavigate();
  const location = useLocation();
  const stateData = location?.state?.student;
  const [loading, setLoading] = useState<boolean>(false);
  const [initializing, setInitializing] = useState<boolean>(false);

  const isUpdate = !!stateData?.id;

  // const initialFormData = useMemo(() => {
  //   if (!stateData) return null;
  //   return {
  //     name: stateData.name || '',
  //     vendor: stateData.vendor || '',
  //     vendorAddress: stateData.vendorAddress || '',
  //     purchaseOrderDate: stateData.purchaseOrderDate ? dayjs(stateData.purchaseOrderDate) : null,
  //   };
  // }, [stateData]);

  const initialFormData = useMemo(() => {
  return {
    name: stateData?.name || '',
    vendor: stateData?.vendor || '',
    vendorAddress: stateData?.vendorAddress || '',
    purchaseOrderDate: stateData?.purchaseOrderDate
      ? dayjs(stateData.purchaseOrderDate)
      : dayjs(),  
  };
}, [stateData]);


  useEffect(() => {
    if (initialFormData) {
      setInitializing(true);
      form.setFieldsValue(initialFormData);
      setTimeout(() => {
        setInitializing(false);
      }, 100);
    } else {
      form.resetFields();
    }
  }, [initialFormData, form]);


  const handleSubmit = async () => {
    try {
      await form.validateFields();
      setLoading(true);
      const formData = form.getFieldsValue(true);

      const allData = {
        name: formData.name,
        vendor: formData.vendor,
        vendorAddress: formData.vendorAddress,
        email: formData.email,
        purchaseOrderDate: formData.purchaseOrderDate ? dayjs(formData.purchaseOrderDate).format('YYYY-MM-DD') : null,
      };

      console.log('Submitting Payload:', allData);

      if (isUpdate && stateData?.id) {
        const response = await axios.post(
          `http://localhost:5000/purchase_order/updatePurchaseOrder/${stateData.id}`,
          allData,
          { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Updated:', response.data);
        alert('Student Updated Successfully!');
      } else {
        const response = await axios.post(
          'http://localhost:5000/purchase_order/createPurchaseOrder',
          allData,
          { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Submitted:', response.data);
        // alert('Student Registered Successfully!');
      }

      form.resetFields();
      navigate('/purchase-order-view');
    } catch (error: any) {
      if (axios.isAxiosError(error)) {
        console.error('Axios Error:', error.response?.data);
        alert(error.response?.data?.message || 'Submission failed!');
      } else {
        console.error('Error:', error);
        alert('Form validation failed!');
      }
    } finally {
      setLoading(false);
    }
  };


  if (initializing) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Spin size="large" />
      </div>
    );
  }


  return (
    <Card
      title="Purchase Order"
      // style={{ width: '100%' }}
      headStyle={{ backgroundColor: '#69c0ff', border: 0 }} 
      extra={<Link to='/purchase-order-view' ><span style={{ color: 'white' }} ><Button type={'primary'} >View </Button> </span></Link>}  >

      <div style={{ width: '100%' }}>
        <Form form={form} layout="vertical">
          <Row gutter={24}>
            <Col span={6}>
              <Form.Item
                name="purchaseOrderDate"
                label="Purchase Order Date"
                rules={[{ required: true, message: 'Please select date' }]}
              >
                <DatePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>

              <Form.Item
                name="name"
                label="Name"
                rules={[{ required: true, message: 'Please enter name' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="vendor"
                label="Vendor"
                rules={[{ required: true, message: 'Please enter vendor name' }]}
              >
                <Input />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                name="vendorAddress"
                label="Vendor Address"
                rules={[{ required: true, message: 'Please enter vendor address' }]}
              >
                <Input.TextArea rows={3} />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item>
                <Button type="primary" onClick={handleSubmit} loading={loading} disabled={loading}>
                  Submit
                </Button>
              </Form.Item>
            </Col>
          </Row>

        </Form>
      </div>


    </Card>
  );
};

export default PurchaseOrderForm;





