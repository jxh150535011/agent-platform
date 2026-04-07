import React, { Suspense, useEffect, startTransition, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu, Spin } from 'antd';
import { menuConfig, routes } from './router';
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

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract menu items from route config
  const subMenuItems = menuConfig.flatMap(route => route.children || []);
  const topMenuItems = menuConfig.map(item => {
    return {
      ...item,
      children: null
    }
  })


  const currentTopMenu = useMemo(() => {
    const path = location.pathname;
    return menuConfig.find(item => item.key === path || path.startsWith(item.key + '/'));
  }, [location]);


  const currentSubMenu = useMemo(() => {
    const path = location.pathname;
    return subMenuItems.find(item => item.parent && (path === item.key || path.startsWith(item.key + '/')));
  }, [location]);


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
            selectedKeys={currentTopMenu ? [currentTopMenu.key] : []}
            onClick={handleTopMenuClick}
          />
        </div>
      </Header>
      <Layout>
        {currentTopMenu?.children?.length && (
          <Sider width={200} style={{ background: '#f0f2f5' }}>
            <Menu 
              mode="inline" 
              style={{ height: '100%', borderRight: 0 }} 
              items={currentTopMenu.children as any}
              selectedKeys={currentSubMenu ? [currentSubMenu.key] : []}
              onClick={handleSubMenuClick}
            />
          </Sider>
        )}
        <Layout style={{ padding: '24px', height: 'calc(100vh - 64px)' }}>
          <Content style={{ background: '#fff', padding: 24, margin: 0, height: '100%', overflow: 'hidden' }}>
            <Routes>
              {routes.map((route, index) => (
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