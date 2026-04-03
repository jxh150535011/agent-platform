import React, { Suspense, useEffect, startTransition } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu, Spin } from 'antd';
import { routeConfig, flattenRoutes } from './router';
import { businessLogicStorage } from 'shared-utils';

const { Header, Content, Sider } = Layout;

// Unified micro app container
export const MicroAppContainer = ({ app }: { app: React.ReactNode }) => {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
      {app}
    </div>
  );
};

// Get flattened routes
const flattenedRoutes = flattenRoutes(routeConfig);

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract menu items from route config
  const menuItems = flattenedRoutes
    .filter(route => route.menuItem)
    .map(route => route.menuItem);

  // Extract top menu items (level 1)
  const topMenuItems = menuItems.filter(item => !item.parent);

  // Get submenu items based on current top menu
  const getSubMenuItems = (topMenuKey: string) => {
    return menuItems.filter(item => item.parent === topMenuKey);
  };

  // Get current top menu based on current route
  const getCurrentTopMenu = () => {
    if (location) {
      const path = location.pathname;
      for (const item of topMenuItems) {
        if (path === item.key || path.startsWith(item.key + '/')) {
          return item.key;
        }
      }
    }
    return '/';
  };

  // Get current sub menu based on current route
  const getCurrentSubMenu = () => {
    if (location) {
      const path = location.pathname;
      for (const item of menuItems) {
        if (item.parent && (path === item.key || path.startsWith(item.key + '/'))) {
          return item.key;
        }
      }
    }
    return '';
  };

  // Handle top menu click
  const handleTopMenuClick = (e: any) => {
    startTransition(() => {
      navigate(e.key);
    });
  };

  // Handle submenu click
  const handleSubMenuClick = (e: any) => {
    startTransition(() => {
      navigate(e.key);
    });
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#001529', padding: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
          <div style={{ color: 'white', fontSize: '18px', fontWeight: 'bold', padding: '0 24px' }}>
            Agent Platform
          </div>
          <Menu 
            mode="horizontal" 
            style={{ background: '#001529', borderBottom: 0, flex: 1 }} 
            items={topMenuItems as any}
            theme="dark"
            selectedKeys={[getCurrentTopMenu()]}
            onClick={handleTopMenuClick}
          />
        </div>
      </Header>
      <Layout>
        {getSubMenuItems(getCurrentTopMenu()).length > 0 && (
          <Sider width={200} style={{ background: '#f0f2f5' }}>
            <Menu 
              mode="inline" 
              style={{ height: '100%', borderRight: 0 }} 
              items={getSubMenuItems(getCurrentTopMenu()) as any}
              selectedKeys={getCurrentSubMenu() ? [getCurrentSubMenu()] : []}
              onClick={handleSubMenuClick}
            />
          </Sider>
        )}
        <Layout style={{ padding: '24px', height: 'calc(100vh - 64px)' }}>
          <Content style={{ background: '#fff', padding: 24, margin: 0, height: '100%', overflow: 'hidden' }}>
            <Routes>
              {flattenedRoutes.map((route, index) => (
                <Route key={index} path={route.path} element={<route.component />} />
              ))}
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  );
}

// Main app wrapper with Router
const AppWrapper = () => {
  return (
    <Router>
      <App />
    </Router>
  );
};

export default AppWrapper;