import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Button,
  Table,
  message,
  Switch,
  Tag,
  Checkbox,
  Popconfirm,
  Input,
  Space,
} from 'antd';
import type { TableProps } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  RightSquareOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { Dayjs } from 'dayjs';

interface Student {
  createdUser: string;
  updatedUser: string;
  versionFlag: number;
  id: number;
  studentCode: string;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  parentsName:string;
  dateOfBirth: Dayjs | null;
  currentAddress: string;
  // admissionDate: Dayjs | null;
  MobileNumber: string;
  schoolName: string;
    //  rollNumber?: string;
  
  isActive: boolean;
}

const StudentTable: React.FC = () => {
  const [data, setData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:5000/student/getAll');
      if (res.data.data) {
        setData(res.data.data);
        message.success('Students fetched successfully');
      } else {
        message.error('No data received from server');
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      message.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  const toggleStudentStatus = async (record: Student) => {
    try {
      await axios.post(`http://localhost:5000/student/activateOrDeactivate`, {
        id: record.id,
        isActive: !record.isActive,
      });
      message.success(`Student ${record.isActive ? 'deactivated' : 'activated'} successfully`);
      fetchStudents();
    } catch (err) {
      console.error('Status update failed:', err);
      message.error('Failed to update student status');
    }
  };

  const deleteStudent = async (id: number) => {
    try {
      await axios.post(`http://localhost:5000/student/delete/${id}`);
      message.success('Student deleted successfully');
      fetchStudents();
    } catch (err) {
      console.error('Delete failed:', err);
      message.error('Failed to delete student');
    }
  };

 const handleEdit = (record: Student) => {
  navigate('/student-form', {
    state: {
      student: {
        ...record,
        createdUser: record.createdUser || 'system',
        updatedUser: record.updatedUser || 'system',
        versionFlag: record.versionFlag || 1,
      },
      isEdit: true,
    },
  });
};

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const filteredData = data.filter((student) =>
    Object.values(student)
      .join(' ')
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  const columns: TableProps<Student>['columns'] = [
    { title: 'S.no', dataIndex: 'id', key: 'id', sorter: (a, b) => a.id - b.id },
    { title: 'Code', dataIndex: 'studentCode', key: 'studentCode' },
    { title: 'First Name', dataIndex: 'firstName', key: 'firstName' },
    { title: 'Last Name', dataIndex: 'lastName', key: 'lastName' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'DOB', dataIndex: 'dateOfBirth', key: 'dateOfBirth' },
    { title: 'Gender', dataIndex: 'gender', key: 'gender' },
    { title: 'ParentsName', dataIndex: 'parentsName', key: 'parentsName' },
    { title: 'Mobile Number', dataIndex: 'MobileNumber', key: 'MobileNumber' },
    { title: 'Previous School/College Name',dataIndex: 'schoolName', key: 'schoolName' },
    { title: 'Current Address',dataIndex:'currentAddress',key: 'currentAddress' },
    
    {
      title: 'Status',
      dataIndex: 'isActive',
      align: 'center',
      render: (isActive) =>
        isActive ? (
          <Tag icon={<CheckCircleOutlined />} color="green">Active</Tag>
        ) : (
          <Tag icon={<CloseCircleOutlined />} color="red">Inactive</Tag>
        ),
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }: any) => (
        <div style={{ padding: 8 }}>
          <Checkbox
            checked={selectedKeys.includes('Active')}
            onChange={() =>
              setSelectedKeys(
                selectedKeys.includes('Active')
                  ? selectedKeys.filter((key: string) => key !== 'Active')
                  : [...selectedKeys, 'Active']
              )
            }
          >
            <span style={{ color: 'green' }}>Active</span>
          </Checkbox>
          <Checkbox
            checked={selectedKeys.includes('Inactive')}
            onChange={() =>
              setSelectedKeys(
                selectedKeys.includes('Inactive')
                  ? selectedKeys.filter((key: string) => key !== 'Inactive')
                  : [...selectedKeys, 'Inactive']
              )
            }
          >
            <span style={{ color: 'red' }}>Inactive</span>
          </Checkbox>
          <div style={{ marginTop: 8 }}>
            <Button onClick={() => confirm()} size="small" type="primary" style={{ width: 90, marginRight: 8 }}>
              OK
            </Button>
            <Button onClick={() => setSelectedKeys([])} size="small" style={{ width: 90 }}>
              Reset
            </Button>
          </div>
        </div>
      ),
      onFilter: (value, record) => {
        const status = record.isActive ? 'Active' : 'Inactive';
        return value === status;
      },
    },
    {
      title: 'Action',
      dataIndex: 'action',
      align: 'center',
      render: (_text, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EditOutlined style={{ fontSize: 16 }} />}
            disabled={!record.isActive}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title={`Are you sure to ${record.isActive ? 'deactivate' : 'activate'} this student?`}
            onConfirm={() => toggleStudentStatus(record)}
          >
            <Switch
              checked={record.isActive}
              checkedChildren={<RightSquareOutlined />}
              unCheckedChildren={<RightSquareOutlined />}
            />
          </Popconfirm>
          <Popconfirm
            title="Are you sure to delete this student?"
            onConfirm={() => deleteStudent(record.id)}
          >
            <DeleteOutlined style={{ color: '#ff4d4f', fontSize: 16 }} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h2>Student Table</h2>
        <Space>
          <Input
            placeholder="Search students..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => handleSearch(e.target.value)}
            style={{ width: 200 }}
          />
          <Link to="/student-form">
            <Button type="primary" icon={<PlusOutlined />}>Add Student</Button>
          </Link>
        </Space>
      </div>
      <Table<Student>
        columns={columns}
        dataSource={filteredData}
        rowKey="id"
        bordered
        loading={loading}
        locale={{ emptyText: 'No Data Found' }}
        pagination={{ pageSize: 8, showSizeChanger: true }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

export default StudentTable;