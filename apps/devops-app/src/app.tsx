// 使用动态导入实现异步拆包
import { lazy, Suspense, useEffect, useState, useMemo } from 'react';
import { Navigate, useLocation, BrowserRouter, useNavigate } from 'react-router-dom';
// 异步导入页面组件
// const MaterialsListPage = lazy(() => import('./pages/materials-list/index'));
import MaterialsListPage from './pages/materials-list/index';

const routes = [
  {
    path: '/materials-list',
    component: MaterialsListPage,
  },
]

interface AppProps {
  basename?: string;
}

const App: React.FC<AppProps> = ({ basename = 'devops' }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const PageComponent = useMemo(() => {
    const route = routes.find(p => location.pathname.startsWith(`/${basename}${p.path}`));
    return route?.component;
  }, [location.pathname]);

  useEffect(() => {
    if (!PageComponent) {
      navigate(`/${basename}${routes[0].path}`);
    }
  }, [PageComponent]);

  return (
    PageComponent ? (
      <PageComponent  />
    ) : null
  );
};

const AppWrapper = (props: any) => {
  return (
    <BrowserRouter>
      <App {...props} />
    </BrowserRouter>
  );
}

export default App;