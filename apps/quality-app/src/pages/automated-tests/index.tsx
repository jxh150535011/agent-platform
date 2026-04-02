import React from 'react';
import { Card, Table, Tag, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const AutomatedTestsPage = () => {
  const testData = [
    {
      key: '1',
      testName: '登录功能测试',
      status: 'running',
      startTime: '2026-04-02 10:00:00',
      duration: '00:05:30',
      progress: 75,
      environment: 'production',
    },
    {
      key: '2',
      testName: '注册功能测试',
      status: 'pending',
      startTime: '2026-04-02 10:15:00',
      duration: '00:03:45',
      progress: 0,
      environment: 'staging',
    },
    {
      key: '3',
      testName: '商品列表测试',
      status: 'running',
      startTime: '2026-04-02 10:10:00',
      duration: '00:08:20',
      progress: 45,
      environment: 'production',
    },
    {
      key: '4',
      testName: '购物车功能测试',
      status: 'running',
      startTime: '2026-04-02 10:05:00',
      duration: '00:06:15',
      progress: 60,
      environment: 'staging',
    },
    {
      key: '5',
      testName: '支付功能测试',
      status: 'pending',
      startTime: '2026-04-02 10:20:00',
      duration: '00:04:30',
      progress: 0,
      environment: 'production',
    },
  ];

  const columns = [
    {
      title: '测试用例',
      dataIndex: 'testName',
      key: 'testName',
      width: 200,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        let color = 'blue';
        if (status === 'running') color = 'green';
        if (status === 'pending') color = 'orange';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: '开始时间',
      dataIndex: 'startTime',
      key: 'startTime',
      width: 150,
    },
    {
      title: '持续时间',
      dataIndex: 'duration',
      key: 'duration',
      width: 100,
    },
    {
      title: '进度',
      dataIndex: 'progress',
      key: 'progress',
      width: 150,
      render: (progress: number) => (
        <div style={{ width: '100%', backgroundColor: '#f0f0f0', borderRadius: '4px', height: '8px' }}>
          <div 
            style={{ 
              width: `${progress}%`, 
              backgroundColor: '#1890ff', 
              borderRadius: '4px', 
              height: '8px',
              transition: 'width 0.3s ease'
            }}
          />
        </div>
      ),
    },
    {
      title: '环境',
      dataIndex: 'environment',
      key: 'environment',
      width: 100,
      render: (environment: string) => (
        <Tag color={environment === 'production' ? 'red' : 'blue'}>{environment}</Tag>
      ),
    },
  ];

  return (
    <div style={{ width: '100%', height: '100%', padding: '24px', overflow: 'auto' }}>
      <Card title="自动化用例" style={{ width: '100%', height: '100%' }}>
        <Title level={3}>运行中的测试用例</Title>
        <Paragraph>这里展示了当前正在运行的自动化测试用例</Paragraph>
        
        <Table 
          columns={columns} 
          dataSource={testData} 
          pagination={{ pageSize: 10 }} 
          style={{ marginTop: '24px' }}
        />
      </Card>
    </div>
  );
};

export default AutomatedTestsPage;