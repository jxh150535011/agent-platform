import { lazy } from 'react';
import { HomeOutlined, DashboardOutlined, CodeOutlined } from '@ant-design/icons';
import { Suspense } from 'react';

// Micro app imports - 使用动态导入，只有当路由匹配时才加载
const QualityApp = lazy(() => import('$qualityApp'));
const DevopsApp = lazy(() => import('$devopsApp'));


// Route configuration
const routeConfig = [
  {
    path: '/',
    component: () => (
      <div style={{ padding: '24px' }}>
        <h2>首页</h2>
        <p>欢迎使用 Agent Platform 系统。</p>
        <p>这是系统的首页，您可以通过顶部菜单导航到不同的功能模块。</p>
        <div style={{ marginTop: '24px', padding: '16px', border: '1px solid #e8e8e8', borderRadius: '4px' }}>
          <h3>系统信息</h3>
          <p>版本: 1.0.0</p>
          <p>状态: 运行中</p>
        </div>
      </div>
    ),
    menuItem: {
      key: '/',
      icon: <HomeOutlined />,
      label: '首页'
    }
  },
  // Quality App routes
  {
    path: '/quality',
    component: () => (
      <Suspense fallback={<div>Loading Quality App...</div>}>
        <QualityApp />
      </Suspense>
    ),
    menuItem: {
      key: '/quality',
      icon: <DashboardOutlined />,
      label: '质量监控'
    },
    children: [
      {
        path: '/quality/data-dashboard',
        component: () => (
          <Suspense fallback={<div>Loading Data Dashboard...</div>}>
            <QualityApp />
          </Suspense>
        ),
        menuItem: {
          key: '/quality/data-dashboard',
          parent: '/quality',
          label: '数据大盘'
        }
      },
      {
        path: '/quality/js-errors',
        component: () => (
          <Suspense fallback={<div>Loading JS Errors...</div>}>
            <QualityApp />
          </Suspense>
        ),
        menuItem: {
          key: '/quality/js-errors',
          parent: '/quality',
          label: '错误治理'
        }
      },
      {
        path: '/quality/automated-tests',
        component: () => (
          <Suspense fallback={<div>Loading Automated Tests...</div>}>
            <QualityApp />
          </Suspense>
        ),
        menuItem: {
          key: '/quality/automated-tests',
          parent: '/quality',
          label: '自动化用例'
        }
      }
    ]
  },
  // DevOps App routes
  {
    path: '/devops',
    component: () => (
      <DevopsApp />
    ),
    menuItem: {
      key: '/devops',
      icon: <CodeOutlined />,
      label: '研发平台'
    },
    children: [
      {
        path: '/devops/materials-list',
        component: () => (
           <DevopsApp />
        ),
        menuItem: {
          key: '/devops/materials-list',
          parent: '/devops',
          label: '物料资产列表'
        }
      }
    ]
  }
];

// Flatten routes for easy access
const flattenRoutes = (routes: any[]): any[] => {
  let result: any[] = [];
  
  routes.forEach(route => {
    result.push(route);
    if (route.children) {
      result = [...result, ...flattenRoutes(route.children)];
    }
  });
  
  return result;
};

export { routeConfig, flattenRoutes };