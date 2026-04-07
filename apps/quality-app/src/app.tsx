// 子应用根组件
import { useMemo, useEffect, Suspense, lazy } from 'react';
import { useNavigate, Routes, Route, BrowserRouter as Router, useLocation, Navigate } from 'react-router-dom';
// 直接导入页面组件（子应用根组件不使用lazy，避免Suspense嵌套）
import DataDashboard from './pages/data-dashboard/index';
import AutomatedTests from './pages/automated-tests/index';
import JsErrors from './pages/js-errors/index';

// const DataDashboard = lazy(() => import('./pages/data-dashboard/index'));
// const AutomatedTests = lazy(() => import('./pages/automated-tests/index'));
// const JsErrors = lazy(() => import('./pages/js-errors/index'));



const routes = [
  {
    path: '/data-dashboard',
    component: () => {
      return (
        <DataDashboard />
      );
    },
  },
  {
    path: '/automated-tests',
    component: () => {
      return (
        <AutomatedTests />
      );
    },
  },
  {
    path: '/js-errors',
    component: () => {
      return (
        <JsErrors />
      );
    },
  },
]

interface AppProps {
  basename?: string;
}

const App: React.FC<AppProps> = (props: any) => {
  const basename = props.basename || 'quality';
  // const location = useLocation();
  // const navigate = useNavigate();

  // const PageComponent = useMemo(() => {
  //   const route = routes.find(p => location.pathname?.startsWith(`/${basename}${p.path}`));
  //   return route?.component;
  // }, [location.pathname]);

  // useEffect(() => {
  //   if (!PageComponent) {
  //     navigate(`/${basename}${routes[0].path}`);
  //   }
  // }, [PageComponent]);

  return (
    <Routes>
      <Route path={`/`} element={<Navigate to={`/${basename}${routes[0].path}`} replace />} />
      {routes.map((route, index) => (
        <Route key={index} path={route.path} element={<route.component />} />
      ))}
    </Routes>
  );
};


// const AppWrapper = (props: any) => {
//   const basename = props.basename || 'quality';
//   return (
//     <Router basename={basename}>
//       <App {...props} />
//     </Router>
//   );
// }

export default App;
