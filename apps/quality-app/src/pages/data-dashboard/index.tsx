import React, { useEffect, useRef } from 'react';
import { Card, Typography } from 'antd';
import { Chart } from '@antv/g2';

const { Title, Paragraph } = Typography;

const DataDashboardPage = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartRef2 = useRef<HTMLDivElement>(null);
  const chartRef3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 初始化第一个图表 - 折线图
    if (chartRef.current) {
      const chart = new Chart({
        container: chartRef.current,
        width: 400,
        height: 300,
      });

      const data = [
        { month: '1月', value: 120 },
        { month: '2月', value: 132 },
        { month: '3月', value: 101 },
        { month: '4月', value: 134 },
        { month: '5月', value: 90 },
        { month: '6月', value: 230 },
      ];

      chart.data(data);
      chart.scale('value', {
        nice: true,
      });
      chart.interaction('tooltip');
      chart.line()
        .encode('x', 'month')
        .encode('y', 'value');
      chart.render();

      return () => chart.destroy();
    }
  }, []);

  useEffect(() => {
    // 初始化第二个图表 - 饼图
    if (chartRef2.current) {
      const chart = new Chart({
        container: chartRef2.current,
        width: 400,
        height: 300,
      });

      const data = [
        { type: '错误', value: 35 },
        { type: '警告', value: 25 },
        { type: '信息', value: 40 },
      ];

      chart.data(data);
      chart.coordinate('theta', {
        radius: 0.8,
      });
      chart.interaction('tooltip');
      chart.legend({ position: 'bottom' });
      chart.line()
        .encode('x', 'type')
        .encode('y', 'value');
      chart.render();

      return () => chart.destroy();
    }
  }, []);

  useEffect(() => {
    // 初始化第三个图表 - 柱状图
    if (chartRef3.current) {
      const chart = new Chart({
        container: chartRef3.current,
        width: 400,
        height: 300,
      });

      const data = [
        { name: 'A', value: 120 },
        { name: 'B', value: 200 },
        { name: 'C', value: 150 },
        { name: 'D', value: 80 },
        { name: 'E', value: 70 },
      ];

      chart.data(data);
      chart.scale('value', {
        nice: true,
      });
      chart.interaction('tooltip');
      chart.interval()
        .encode('x', 'name')
        .encode('y', 'value');
      chart.render();

      return () => chart.destroy();
    }
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', padding: '24px', overflow: 'auto' }}>
      <Card title="数据大盘" style={{ width: '100%', height: '100%' }}>
        <Title level={3}>系统质量指标</Title>
        <Paragraph>这里展示了系统的各项质量指标数据</Paragraph>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginTop: '24px' }}>
          <div ref={chartRef}></div>
          <div ref={chartRef2}></div>
          <div ref={chartRef3}></div>
        </div>
      </Card>
    </div>
  );
};

export default DataDashboardPage;