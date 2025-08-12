import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Layout from './components/Layout';
import Home from './pages/Home/Home';
import './App.css';
import EmployeeFilterSystem from './pages/Employee/EmployeeDirectory';
import EmployeeCheckList from './pages/Employee/EmployeeCheckList';
import AgentChat from './components/AgentChat';
import EmployeeTable from './components/EmployeeTable';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/agent-chat" element={<AgentChat agentType="Home" />} />
              <Route path="/checklist" element={<EmployeeCheckList />} />
              <Route path="/employees" element={<EmployeeFilterSystem />} />
              <Route path="/employee-table" element={<EmployeeTable />} />
              {/* Add more routes as needed */}
            </Routes>
          </Layout>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
