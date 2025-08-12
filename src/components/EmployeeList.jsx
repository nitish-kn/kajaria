import { useState, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

export default function EmployeeDataPage({ employeesData }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [employees, setEmployees] = useState([]);
  const [expandedEmployee, setExpandedEmployee] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchData = async () => {
      setIsLoading(true);
      try {
        setEmployees(employeesData);
      } catch (error) {
        console.error('Error fetching employee data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [employeesData]);

  const toggleExpand = (employeeCode) => {
    setExpandedEmployee(expandedEmployee === employeeCode ? null : employeeCode);
  };

  const filteredEmployees = employees.filter(emp => {
    if (!searchTerm) return true;
    return Object.values(emp).some(
      value => String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const formatKey = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 3);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {/* Search bar section */}
        {/* 
        <div className="p-4 border-b">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Employee Directory</h1>
              <p className="text-gray-500">View and manage employee information</p>
            </div>
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search employees..."
                className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
        */}

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
              <p className="text-gray-600">Loading employee data...</p>
            </div>
          ) : filteredEmployees.length > 0 ? (
            <div className="divide-y divide-gray-200 max-h-[calc(100vh-200px)] overflow-y-auto">
              {filteredEmployees.map((emp) => (
                <div key={emp["Employee Code"]} className="hover:bg-gray-50 transition-colors">
                  <div
                    className="p-4 cursor-pointer flex justify-between items-center"
                    onClick={() => toggleExpand(emp["Employee Code"])}
                  >
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium mr-3">
                        {getInitials(emp["Employee Name"])}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{emp["Employee Name"]}</h3>
                        <p className="text-sm text-gray-500">
                          {emp.Designation} • {emp["Employee Code"]}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-500 mr-2">
                        {expandedEmployee === emp["Employee Code"] ? 'Show less' : 'View details'}
                      </span>
                      {expandedEmployee === emp["Employee Code"] ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </div>

                  {expandedEmployee === emp["Employee Code"] && (
                    <div className="p-4 pt-0 pl-16 bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Object.entries(emp).map(([key, value]) => (
                          <div key={key} className="text-sm">
                            <div className="font-medium text-gray-500">{formatKey(key)}</div>
                            <div className="text-gray-900 break-words">{value ? String(value) : '-'}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-600">No employees found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
