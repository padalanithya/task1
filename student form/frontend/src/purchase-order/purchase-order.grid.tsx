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
    Space,
    Card,
} from 'antd';
import type { TableProps } from 'antd';
import { Link } from 'react-router-dom';
import {
    CheckCircleOutlined,
    CloseCircleOutlined,
    RightSquareOutlined,
} from '@ant-design/icons';
import type { Dayjs } from 'dayjs';

interface PurchaseOrder {
    createdUser: string;
    updatedUser: string;
    versionFlag: number;
    id: number;
    name: string;
    vendor: string;
    vendorAddress: string;
    purchaseOrderDate: Dayjs | null;
    isActive: boolean;
}

const PurchaseOrderTable: React.FC = () => {
    const [data, setData] = useState<PurchaseOrder[]>([]);
    const [loading, setLoading] = useState(false);
    //   const navigate = useNavigate();

    useEffect(() => {
        fetchPurchaseOrder();
    }, []);

    const fetchPurchaseOrder = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:5000/purchase_order/getAllPurchaseOrder');
            if (res.data.data) {
                setData(res.data.data);
                message.success('Purchase Order fetched successfully');
            } else {
                message.error('No data received from server');
            }
        } catch (err) {
            console.error('Error fetching Purchase Order:', err);
            message.error('Failed to fetch Purchase Order');
        } finally {
            setLoading(false);
        }       
    };

    const togglePurchaseOrderStatus = async (record: PurchaseOrder) => {
        try {
            await axios.post(`http://localhost:5000/purchase_order/activateOrDeactivate`, {
                id: record.id,
                isActive: !record.isActive,
            });
            message.success(`Purchase Order ${record.isActive ? 'deactivated' : 'activated'} successfully`);
            fetchPurchaseOrder();
        } catch (err) {
            console.error('Status update failed:', err);
            message.error('Failed to update Purchase Order status');
        }
    };


    //  const handleEdit = (record: PurchaseOrder) => {
    //   navigate('purchase-order', {
    //     state: {
    //       purchaseOrder: {
    //         ...record,
    //         createdUser: record.createdUser || 'system',
    //         updatedUser: record.updatedUser || 'system',
    //         versionFlag: record.versionFlag || 1,
    //       },
    //       isEdit: true,
    //     },
    //   });
    // };

    const filteredData = data.filter((purchaseOrder) =>
        Object.values(purchaseOrder)
            .join(' ')
            .toLowerCase()
    );

    const columns: TableProps<PurchaseOrder>['columns'] = [
        { title: 'S.no', dataIndex: 'id', key: 'id', sorter: (a, b) => a.id - b.id },
        { title: 'Name', dataIndex: 'name', key: 'name' },
        { title: 'Vendor', dataIndex: 'vendor', key: 'vendor' },
        { title: 'Vendor Address', dataIndex: 'vendorAddress', key: 'vendorAddress' },
        { title: 'Purchase Order date', dataIndex: 'purchaseOrderDate', key: 'purchaseOrderDate' },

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
                    {/* <Button
            type="text"
            icon={<EditOutlined style={{ fontSize: 16 }} />}
            disabled={!record.isActive}
            onClick={() => handleEdit(record)}
          /> */}
                    <Popconfirm
                        title={`Are you sure to ${record.isActive ? 'deactivate' : 'activate'} this purchase order?`}
                        onConfirm={() => togglePurchaseOrderStatus(record)}
                    >
                        <Switch
                            checked={record.isActive}
                            checkedChildren={<RightSquareOutlined />}
                            unCheckedChildren={<RightSquareOutlined />}
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <Card title={<span>Purchase Order</span>}
        style={{width: '100%'}}
            headStyle={{ backgroundColor: '#69c0ff', border: 0 }}
            extra={<Link to='/purchase-order' >
                <span style={{ color: 'white' }} ><Button type={'primary'} >New </Button> </span>
            </Link>} >
            <div style={{ padding: 24 }}>
                {/* <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h2>Purchase Oder Table</h2>
                    <Space>
                        <Link to="/purchase-order">
                            <Button type="primary" icon={<PlusOutlined />}>Add Purchase order</Button>
                        </Link>
                    </Space>
                </div> */}
                <Table<PurchaseOrder>
                    columns={columns}
                    dataSource={filteredData}
                    rowKey="id"
                    bordered
                    loading={loading}
                    locale={{ emptyText: 'No Data Found' }}
                    pagination={{ pageSize: 10 }}
                />
            </div>
        </Card>
    );
};  

export default PurchaseOrderTable;