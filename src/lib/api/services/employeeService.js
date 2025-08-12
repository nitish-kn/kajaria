import { apiClient } from '../apiClient';

export const employeeService = {
  // Get all employees with optional filtering
  getEmployees: async (params) => {
    try {
      const response = await apiClient.get('/v1/employees', { params });
      return response;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  },

  // Get a single employee by ID
  getEmployeeById: async (id) => {
    try {
      const response = await apiClient.get(`/v1/employees/${id}`);
      return response;
    } catch (error) {
      console.error(`Error fetching employee with id ${id}:`, error);
      throw error;
    }
  },

  // Create a new employee
  createEmployee: async (employeeData) => {
    try {
      const response = await apiClient.post('/v1/employees', employeeData);
      return response;
    } catch (error) {
      console.error('Error creating employee:', error);
      throw error;
    }
  },

  // Update an existing employee
  updateEmployee: async (id, employeeData) => {
    try {
      const response = await apiClient.put(`/v1/employees/${id}`, employeeData);
      return response;
    } catch (error) {
      console.error(`Error updating employee with id ${id}:`, error);
      throw error;
    }
  },

  // Delete an employee
  deleteEmployee: async (id) => {
    try {
      await apiClient.delete(`/v1/employees/${id}`);
    } catch (error) {
      console.error(`Error deleting employee with id ${id}:`, error);
      throw error;
    }
  },
};
