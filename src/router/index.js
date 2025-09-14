import { createRouter, createWebHistory } from 'vue-router';

const FhaLayout = () => import('@/views/FhaLayout.vue');
const DashboardView = () => import('@/views/DashboardView.vue');
const FhaTableView = () => import('@/views/FhaTableView.vue');
const FaultTreeView = () => import('@/views/FaultTreeView.vue');
const RiskMatrixView = () => import('@/views/RiskMatrixView.vue');

const routes = [
  { path: '/', redirect: '/fha' },
  { path: '/fta', name: 'FaultTree', component: FaultTreeView },
  { path: '/risk-matrix', name: 'RiskMatrix', component: RiskMatrixView },
  {
    path: '/fha',
    component: FhaLayout,
    redirect: '/fha/dashboard',
    children: [
      { path: 'dashboard', name: 'FhaDashboard', component: DashboardView },
      { path: 'table', name: 'FhaTable', component: FhaTableView },
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;