import React, { useState, useEffect, useMemo } from 'react';
import {
  Row, Col, Form, Input, Select, DatePicker, Button,
  Steps, Space, Divider, Spin
} from 'antd';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import dayjs from 'dayjs';

const { Step } = Steps;

interface FormValues {
  studentCode: string;
  firstName: string;
  lastName: string;
  gender: string;
  email: string;
  dateOfBirth: any;
  currentAddress: string;
  admissionDate: any;
  parentsName: string;
  MobileNumber: string;
  schoolName: string;
  rollNumber?: string;
}

const StudentForm: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);
  const [form] = Form.useForm<FormValues>();
  const navigate = useNavigate();
  const location = useLocation();
  const stateData = location?.state?.student;
  const [loading, setLoading] = useState<boolean>(false);
  const [initializing, setInitializing] = useState<boolean>(false);

  const isUpdate = !!stateData?.id;

  const initialFormData = useMemo(() => {
    if (!stateData) return null;
    return {
      studentCode: stateData.studentCode || '',
      firstName: stateData.firstName || '',
      lastName: stateData.lastName || '',
      gender: stateData.gender || '',
      email: stateData.email || '',
      dateOfBirth: stateData.dateOfBirth ? dayjs(stateData.dateOfBirth) : null,
      admissionDate: stateData.admissionDate ? dayjs(stateData.admissionDate) : null,
      currentAddress: stateData.currentAddress || stateData.currentAddress || '',
      parentsName: stateData.parentsName || '',
      MobileNumber: stateData.MobileNumber || stateData.MobileNumber || '',
      schoolName: stateData.schoolName || stateData.schoolName || '',
      rollNumber: stateData.rollNumber || '',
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

  const handleNext = async () => {
    try {
      const currentStepFields = getCurrentStepFields();
      await form.validateFields(currentStepFields);
      setCurrent((prev) => prev + 1);
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handlePrev = () => {
    setCurrent((prev) => Math.max(prev - 1, 0));
  };

  const getCurrentStepFields = (): string[] => {
    const stepFields = [
      ['studentCode', 'firstName', 'lastName', 'gender', 'dateOfBirth'],
      ['schoolName', 'admissionDate'],
      ['email', 'currentAddress'],
      ['parentsName', 'MobileNumber'],
    ];
    return stepFields[current] || [];
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      setLoading(true);
      const formData = form.getFieldsValue(true);

      const allData = {
        studentCode: formData.studentCode,
        firstName: formData.firstName,
        lastName: formData.lastName,
        gender: formData.gender,
        email: formData.email,
        dateOfBirth: formData.dateOfBirth ? dayjs(formData.dateOfBirth).format('YYYY-MM-DD') : null,
        admissionDate: formData.admissionDate ? dayjs(formData.admissionDate).format('YYYY-MM-DD') : null,
        currentAddress: formData.currentAddress,
        parentsName: formData.parentsName,
        MobileNumber: formData.MobileNumber,
        schoolName: formData.schoolName,
        rollNumber: formData.rollNumber || '',
      };

      console.log('Submitting Payload:', allData);

      if (isUpdate && stateData?.id) {
        const response = await axios.post(
          `http://localhost:5000/student/updateUser/${stateData.id}`,
          allData,
          { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Updated:', response.data);
        alert('Student Updated Successfully!');
      } else {
        const response = await axios.post(
          'http://localhost:5000/student/create',
          allData,
          { headers: { 'Content-Type': 'application/json' } }
        );
        console.log('Submitted:', response.data);
        // alert('Student Registered Successfully!');
      }

      form.resetFields();
      setCurrent(0);
      navigate('/student-table');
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

  const steps = [
    {
      title: 'Personal Details',
      content: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="studentCode" label="Student ID" rules={[{ required: true, message: 'Please enter student ID' }]}>
                <Input size="small" placeholder="Enter Student ID" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="firstName" label="First Name" rules={[{ required: true, message: 'Please enter first name' }]}>
                <Input size="small" placeholder="Enter First Name" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="lastName" label="Last Name" rules={[{ required: true, message: 'Please enter last name' }]}>
                <Input size="small" placeholder="Enter Last Name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="gender" label="Gender" rules={[{ required: true, message: 'Please select gender' }]}>
                <Select size="small" placeholder="Select Gender">
                  <Select.Option value="Male">Male</Select.Option>
                  <Select.Option value="Female">Female</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="dateOfBirth" label="Date of Birth" rules={[{ required: true, message: 'Please select date of birth' }]}>
                <DatePicker size="small" style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="rollNumber" label="Roll Number / Admission Number">
                <Input size="small" placeholder="If applicable" />
              </Form.Item>
            </Col>
          </Row>
        </Space>
      ),
    },
    {
      title: 'Academic Details',
      content: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="schoolName" label="Previous School/College Name" rules={[{ required: true, message: 'Please enter previous school/college name' }]}>
                <Input size="small" placeholder="Enter Previous School/College Name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="admissionDate" label="Admission Date" rules={[{ required: true, message: 'Please select admission date' }]}>
                <DatePicker size="small" style={{ width: '100%' }} format="DD/MM/YYYY" />
              </Form.Item>
            </Col>
          </Row>
        </Space>
      ),
    },
    {
      title: 'Contact Details',
      content: (
        <Space direction="vertical" style={{ width: '100%' }}>

          <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email', message: 'Please enter a valid email' }]}>
            <Input size="small" placeholder="Enter Email Address" />
          </Form.Item>
          <Divider>Current Address</Divider>
          <Form.Item name="currentAddress" label="Current Address" rules={[{ required: true, message: 'Please enter current address' }]}>
            <Input.TextArea size="small" rows={3} placeholder="Enter Current Address" />
          </Form.Item>
        </Space>
      ),
    },
    {
      title: 'Parent Details',
      content: (
        <Space direction="vertical" style={{ width: '100%' }}>
          <Form.Item name="parentsName" label="Parent's Name" rules={[{ required: true, message: 'Please enter parent\'s name' }]}>
            <Input size="small" placeholder="Enter Parent's Name" />
          </Form.Item>
          <Form.Item name="MobileNumber" label="Parent's Mobile Number" rules={[{ required: true, message: 'Please enter parent\'s mobile number' }, { pattern: /^[6-9]\d{9}$/, message: 'Enter valid mobile number' }]}>
            <Input size="small" maxLength={10} placeholder="Enter Parent's Mobile Number" />
          </Form.Item>
        </Space>
      ),
    },
  ];

  if (initializing) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div >
      <Form form={form} layout="vertical" preserve={true}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2>{isUpdate ? 'Update Student' : 'Student Registration'}</h2>
          <Button type="default" onClick={() => navigate('/student-table')}>View Students</Button>
        </div>

        <Steps current={current} size="small" style={{ marginBottom: 24 }}>
          {steps.map((item) => (
            <Step key={item.title} title={item.title} />
          ))}
        </Steps>

        <div style={{ minHeight: '300px', padding: '20px', border: '1px solid #f0f0f0', borderRadius: '6px' }}>
          {steps[current].content}
        </div>

        <div style={{ marginTop: 24, textAlign: 'right' }}>
          {current > 0 && <Button onClick={handlePrev} style={{ marginRight: 8 }}>Previous</Button>}
          {current < steps.length - 1 && <Button type="primary" onClick={handleNext}>Next</Button>}
          {current === steps.length - 1 && (
            <Button type="primary" onClick={handleSubmit}loading ={loading} disabled={loading}>
              {isUpdate ? 'Update' : 'Submit'}
            </Button>
          )}
        </div>
      </Form>
    </div>
  );
};

export default StudentForm;