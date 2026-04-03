
import { Typography, Card } from 'antd';

const { Title, Paragraph } = Typography;

const MaterialsListPage: React.FC = () => {
  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>物料资产列表</Title>
      <Paragraph>
        研发平台物料资产列表页面
      </Paragraph>
      <Card title="物料资产信息" style={{ marginTop: '24px' }}>
        <p>这里将显示物料资产列表</p>
      </Card>
    </div>
  );
};

export default MaterialsListPage;