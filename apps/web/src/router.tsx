import { lazy } from 'react';
import { HomeOutlined, DashboardOutlined, CodeOutlined } from '@ant-design/icons';
import { Suspense } from 'react';

// Micro app imports - 使用动态导入，只有当路由匹配时才加载
const QualityApp = lazy(() => import('$qualityApp'));
// const DevopsApp = lazy(() => import('$devopsApp'));
import HomePage from './pages/home/index';
import DevopsApp from '$devopsApp';
// import QualityApp from '$qualityApp';

// Route configuration
const menuConfig = [
  {
    path: '/',
    key: '/',
    icon: <HomeOutlined />,
    label: '首页'
  },
  // Quality App routes
  {
    path: '/quality',
    key: '/quality',
    icon: <DashboardOutlined />,
    label: '质量监控',
    children: [
      {
        path: '/quality/data-dashboard',
        key: '/quality/data-dashboard',
        parent: '/quality',
        label: '数据大盘'
      },
      {
        path: '/quality/js-errors',
        key: '/quality/js-errors',
        parent: '/quality',
        label: '错误治理'
      },
      {
        path: '/quality/automated-tests',
        key: '/quality/automated-tests',
        parent: '/quality',
        label: '自动化用例'
      }
    ]
  },
  // DevOps App routes
  {
    path: '/devops',
    key: '/devops',
    icon: <CodeOutlined />,
    label: '研发平台',
    children: [
      {
        path: '/devops/materials-list',
        key: '/devops/materials-list',
        parent: '/devops',
        label: '物料资产列表'
      }
    ]
  }
];



const routes = [
  {
    path: '/',
    component: HomePage,
  },
  {
    path: '/quality/*',
    component: () => {
      return (
        <Suspense fallback={<div>Loading ...</div>}>
          <QualityApp />
        </Suspense>
      );
    },
  },
  {
    path: '/devops/*',
    component: DevopsApp,
  }
]

export { menuConfig, routes };