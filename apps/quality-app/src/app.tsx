// 子应用根组件
import { useMemo, useEffect } from 'react';
import { useLocation, useNavigate, Routes, Route } from 'react-router-dom';
// 直接导入页面组件（子应用根组件不使用lazy，避免Suspense嵌套）
import DataDashboard from './pages/data-dashboard/index';
import AutomatedTests from './pages/automated-tests/index';
import JsErrors from './pages/js-errors/index';

const routes = [
  {
    path: '/data-dashboard',
    component: DataDashboard,
  },
  {
    path: '/automated-tests',
    component: AutomatedTests,
  },
  {
    path: '/js-errors',
    component: JsErrors,
  },
]

interface AppProps {
  basename?: string;
}

const App: React.FC<AppProps> = ({ basename = 'quality' }) => {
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

export default App;
