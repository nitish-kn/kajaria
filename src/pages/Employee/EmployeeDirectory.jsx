import React, { useState, useMemo, useEffect } from 'react';
import { ChevronDown, ChevronRight, X, Filter, Users, MapPin, User, Briefcase, DollarSign, Grid3X3, List, Download, Phone, FileText, CreditCard, Heart, Shield, Building, IdCard } from 'lucide-react';
import EmployeeDataPage from '../../components/EmployeeList';
import { flattenEmployeeDataT } from '../../utils';
import EmployeeCheckListModal, { EmployeeCheckListModalDemo } from '../../Modal/EmployeeCheckListModal';
import EmployeeList from './EmployeeList';
import DataGridPro from '../../components/EmployeeTable';

// Mock data for demonstration - replace with your actual data fetching
const mockEmployees = [
  {
    "personal_information": {
      "employee_name": "YUSUF ABBAS",
      "father_name": "Nayyer Husain",
      "mother_name": "BINDO BANO",
      "date_of_birth": "02/03/2000",
      "place_of_birth": "DHARMEI, GONDA",
      "gender": "Male",
      "nationality": "Indian",
      "religion": "Muslim",
      "marital_status": "Unmarried",
      "blood_group": "A+",
      "languages_known": ["English", "Hindi", "Urdu"]
    },
    "address_information": {
      "permanent_address": {
        "village": "Dharmasi",
        "post": "Alawal Deoria",
        "district": "Gonda",
        "state": "Uttar Pradesh",
        "pin_code": "271601"
      }
    },
    "contact_information": {
      "phone_number": "+91 8887818335",
      "email": "Yusufkazmi110@gmail.com",
      "emergency_contact": {
        "name": "KAMRAN ABBAS",
        "mobile": "8887819637",
        "email": "Yusufkazmi110@gmail.com"
      }
    },
    "identification_documents": {
      "aadhaar_number": "8954 4902 3687",
      "pan_number": "DASPA5834F"
    },
    "employment_details": {
      "designation": "TECHNICIAN",
      "grade": "E3",
      "employee_code": "00515952",
      "uan_number": "1031886285",
      "date_of_joining": "12/05/2025",
      "date_of_appointment": "12/05/2025",
      "location": "Lucknow",
      "business_unit": "KEROVIT",
      "division": "KEROVIT",
      "reporting_manager": "Mr. Mithun",
      "probation_period_in_months": 6,
      "retirement_age": 58,
      "source_of_candidate": "Direct"
    },
    "salary_and_compensation": {
      "ctc_annual": 406000,
      "basic_pay": { "monthly": 15000 },
      "house_rent": { "monthly": 7500 },
      "special_allowance": { "monthly": 3533 },
      "performance_allowance": { "monthly": 3000 },
      "bonus_exgratia": { "monthly": 3000 },
      "pf_employer_contribution": { "monthly": 1800 }
    },
    "bank_details": {
      "bank_name": "STATE BANK OF INDIA",
      "account_number": "40318806285",
      "ifsc_code": "SBIN0011237"
    },
    "nominee_information": [
      {
        "nominee_name": "NAIYYAR HUSAIN",
        "relationship": "FATHER",
        "nominee_age": 50,
        "nominee_dob": "01/1975",
        "share_percentage": 100
      }
    ],
    "declarations_and_compliance": {
      "physical_disabilities": false,
      "major_illness": false,
      "court_cases": false,
      "police_custody": false,
      "declaration_location": "LUCKNOW"
    }
  }
];

const FilterSubSection = ({ title, options, selectedValues, onChange, hasSearch = false }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredOptions = useMemo(() => {
    if (!hasSearch || !searchTerm.trim()) {
      return options;
    }
    return options.filter(option => 
      option.toString().toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm, hasSearch]);

  return (
    <div className="space-y-2">
      {hasSearch && (
        <div className="relative">
          <input
            type="text"
            placeholder={`Search ${title.toLowerCase()}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}
      
      <div className="max-h-32 overflow-y-auto space-y-1">
        {filteredOptions.length > 0 ? (
          filteredOptions.map((option) => (
            <label key={option} className="flex items-center space-x-1 cursor-pointer hover:bg-gray-50 px-1 py-0.5 rounded text-xs">
              <input
                type="checkbox"
                checked={selectedValues.includes(option)}
                onChange={(e) => {
                  if (e.target.checked) {
                    onChange([...selectedValues, option]);
                  } else {
                    onChange(selectedValues.filter(v => v !== option));
                  }
                }}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 scale-75"
              />
              <span className="text-gray-600 leading-tight">{option}</span>
            </label>
          ))
        ) : (
          <div className="text-xs text-gray-500 italic py-1">
            No {title.toLowerCase()} found
          </div>
        )}
      </div>
    </div>
  );
};

const FilterDropdown = ({ title, icon: Icon, children, isActive }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors ${
          isActive 
            ? 'bg-blue-50 border-blue-200 text-blue-700' 
            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
        }`}
      >
        <Icon className="w-4 h-4" />
        <span className="text-sm font-medium">{title}</span>
        {isActive && (
          <span className="bg-blue-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            !
          </span>
        )}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute top-full left-0 mt-1 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-20 max-h-96 overflow-y-auto">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">{title}</h3>
            {children}
          </div>
        </>
      )}
    </div>
  );
};

const SalaryRangeFilter = ({ minSalary, maxSalary, selectedRange, onChange }) => {
  const [localMin, setLocalMin] = useState(selectedRange.min);
  const [localMax, setLocalMax] = useState(selectedRange.max);

  useEffect(() => {
    setLocalMin(selectedRange.min);
    setLocalMax(selectedRange.max);
  }, [selectedRange.min, selectedRange.max]);

  const formatSalary = (amount) => {
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
      return `₹${(amount / 1000).toFixed(0)}K`;
    }
    return `₹${amount}`;
  };

  if (!minSalary || !maxSalary || minSalary === Infinity || maxSalary === -Infinity) {
    return <div className="text-sm text-gray-500">No salary data available</div>;
  }

  return (
    <div className="space-y-3">
      <div className="text-sm text-gray-700 font-medium text-center">
        {formatSalary(localMin)} - {formatSalary(localMax)}
      </div>
      
      <div className="space-y-2">
        <div>
          <label className="block text-xs text-gray-500 mb-1">Min: {formatSalary(localMin)}</label>
          <input
            type="range"
            min={minSalary}
            max={maxSalary}
            value={localMin}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              setLocalMin(value);
              onChange({ min: value, max: localMax });
            }}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
        <div>
          <label className="block text-xs text-gray-500 mb-1">Max: {formatSalary(localMax)}</label>
          <input
            type="range"
            min={minSalary}
            max={maxSalary}
            value={localMax}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              setLocalMax(value);
              onChange({ min: localMin, max: value });
            }}
            className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        <button
          onClick={() => {
            setLocalMin(minSalary);
            setLocalMax(400000);
            onChange({ min: minSalary, max: 400000 });
          }}
          className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
        >
          Under 4L
        </button>
        <button
          onClick={() => {
            setLocalMin(400000);
            setLocalMax(500000);
            onChange({ min: 400000, max: 500000 });
          }}
          className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
        >
          4L-5L
        </button>
        <button
          onClick={() => {
            setLocalMin(500000);
            setLocalMax(maxSalary);
            onChange({ min: 500000, max: maxSalary });
          }}
          className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
        >
          5L+
        </button>
      </div>
    </div>
  );
};

const EmployeeCard = ({ employee }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{employee.personal_information?.employee_name}</h3>
          <p className="text-blue-600 font-medium text-sm">{employee.employment_details?.designation}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          employee.employment_details?.grade === 'E2' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
        }`}>
          {employee.employment_details?.grade || 'N/A'}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
        <div>
          <span className="font-medium">Location:</span>
          <div className="text-gray-800">{employee.employment_details?.location || 'N/A'}</div>
        </div>
        <div>
          <span className="font-medium">State:</span>
          <div className="text-gray-800">{employee.address_information?.permanent_address?.state || 'N/A'}</div>
        </div>
        <div>
          <span className="font-medium">District:</span>
          <div className="text-gray-800">{employee.address_information?.permanent_address?.district || 'N/A'}</div>
        </div>
        <div>
          <span className="font-medium">Status:</span>
          <div className="text-gray-800">{employee.personal_information?.marital_status || 'N/A'}</div>
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <span className="font-medium text-green-600 text-sm">₹{employee.salary_and_compensation?.ctc_annual?.toLocaleString() || 'N/A'}</span>
        <span className="text-xs text-gray-500">
          #{employee.employment_details?.employee_code || 'N/A'}
        </span>
      </div>
    </div>
  );
};

const EmployeeTable = ({ employees }) => {
  return (
    <EmployeeDataPage employeesData={flattenEmployeeDataT(employees)} />
  );
};

const ViewModeToggle = ({ viewMode, onViewModeChange, data = [] }) => {
  const exportToCSV = (data, fileName = 'employees_export.csv') => {
    if (data.length === 0) return;
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = row[header] || '';
          return `"${value.toString().replace(/"/g, '""')}"`;
        }).join(',')
      )
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  return (
    <div className='flex'>
      <div className="flex items-center bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => onViewModeChange('card')}
          className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'card'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Grid3X3 className="w-4 h-4" />
          <span>Card</span>
        </button>
        <button
          onClick={() => onViewModeChange('table')}
          className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            viewMode === 'table'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <List className="w-4 h-4" />
          <span>Table</span>
        </button>
      </div>
      <button
        onClick={() => exportToCSV(data, 'employees.csv')}
        className="flex ml-6 items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors bg-white text-blue-700 shadow-sm border border-gray-200 hover:bg-gray-50"
      >
        <Download className="w-4 h-4" />
        <span>Download CSV</span>
      </button>
    </div>
  );
};

const EmployeeFilterSystem = () => {
  const [emp_details, setEmp_details] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [viewMode, setViewMode] = useState('table');
  const [loading, setLoading] = useState(true);

  // Mock data loading - replace with your actual API call
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockData = Array(50).fill(null).map((_, index) => ({
        ...mockEmployees[0],
        personal_information: {
          ...mockEmployees[0].personal_information,
          employee_name: `Employee ${index + 1}`,
          father_name: ['Rajesh Kumar', 'Mohammed Ali', 'David John', 'Suresh Patel'][index % 4],
          mother_name: ['Sunita Devi', 'Fatima Khan', 'Mary John', 'Kiran Patel'][index % 4],
          place_of_birth: ['Delhi', 'Mumbai', 'Bangalore', 'Chennai'][index % 4],
          gender: index % 2 === 0 ? 'Male' : 'Female',
          religion: ['Hindu', 'Muslim', 'Christian', 'Sikh'][index % 4],
          marital_status: index % 3 === 0 ? 'Married' : 'Unmarried',
          blood_group: ['A+', 'B+', 'O+', 'AB+'][index % 4],
          nationality: 'Indian',
          languages_known: [['English', 'Hindi'], ['English', 'Tamil'], ['Hindi', 'Gujarati'], ['English', 'Bengali']][index % 4]
        },
        address_information: {
          permanent_address: {
            village: ['Dharmasi', 'Saraswati Nagar', 'Gandhi Colony', 'Nehru Park'][index % 4],
            post: ['Alawal Deoria', 'Central Post', 'Main Post', 'Sub Post'][index % 4],
            district: ['Gonda', 'New Delhi', 'Mumbai', 'Bangalore'][index % 4],
            state: ['Uttar Pradesh', 'Delhi', 'Maharashtra', 'Karnataka'][index % 4],
            pin_code: ['271601', '110001', '400001', '560001'][index % 4]
          }
        },
        contact_information: {
          phone_number: `+91 888781833${index % 10}`,
          email: `employee${index}@company.com`,
          emergency_contact: {
            name: ['Emergency Contact 1', 'Emergency Contact 2', 'Emergency Contact 3'][index % 3],
            mobile: `888781963${index % 10}`,
            email: `emergency${index}@company.com`
          }
        },
        identification_documents: {
          aadhaar_number: `8954 4902 368${index % 10}`,
          pan_number: `DASPA583${index % 10}F`
        },
        employment_details: {
          ...mockEmployees[0].employment_details,
          employee_code: `00${515952 + index}`,
          designation: ['TECHNICIAN', 'ENGINEER', 'MANAGER', 'ANALYST', 'SUPERVISOR', 'CONSULTANT'][index % 6],
          grade: ['E1', 'E2', 'E3', 'E4', 'M1', 'M2'][index % 6],
          location: ['Lucknow', 'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Pune'][index % 6],
          business_unit: ['KEROVIT', 'HINDWARE', 'TRUFLO', 'SANITARYWARE'][index % 4],
          division: ['KEROVIT', 'HINDWARE', 'TRUFLO', 'SANITARYWARE'][index % 4],
          reporting_manager: ['Mr. Mithun', 'Ms. Priya', 'Mr. Ravi', 'Ms. Anita'][index % 4],
          source_of_candidate: ['Direct', 'Agency', 'Employee Referral', 'Campus'][index % 4],
          uan_number: `103188628${index % 10}`,
          probation_period_in_months: [3, 6, 12][index % 3],
          retirement_age: [58, 60, 62][index % 3]
        },
        salary_and_compensation: {
          ...mockEmployees[0].salary_and_compensation,
          ctc_annual: 300000 + (index * 10000),
          basic_pay: { monthly: 12000 + (index * 500) },
          house_rent: { monthly: 6000 + (index * 250) },
          special_allowance: { monthly: 3000 + (index * 100) },
          performance_allowance: { monthly: 2500 + (index * 100) },
          bonus_exgratia: { monthly: 2500 + (index * 100) },
          pf_employer_contribution: { monthly: 1440 + (index * 60) }
        },
        bank_details: {
          bank_name: ['STATE BANK OF INDIA', 'HDFC BANK', 'ICICI BANK', 'AXIS BANK'][index % 4],
          account_number: `4031880628${index % 10}`,
          ifsc_code: ['SBIN0011237', 'HDFC0000123', 'ICIC0000456', 'UTIB0000789'][index % 4]
        },
        nominee_information: [
          {
            nominee_name: ['Parent Name', 'Spouse Name', 'Sibling Name'][index % 3],
            relationship: ['FATHER', 'MOTHER', 'SPOUSE', 'SIBLING'][index % 4],
            nominee_age: 30 + (index % 40),
            nominee_dob: `0${(index % 12) + 1}/198${index % 10}`,
            share_percentage: [100, 50, 25][index % 3]
          }
        ],
        declarations_and_compliance: {
          physical_disabilities: index % 10 === 0,
          major_illness: index % 15 === 0,
          court_cases: index % 20 === 0,
          police_custody: index % 25 === 0,
          declaration_location: ['LUCKNOW', 'DELHI', 'MUMBAI', 'BANGALORE'][index % 4]
        }
      }));
      setEmp_details(mockData);
      setFilteredEmployees(mockData);
      setLoading(false);
    }, 1000);
  }, []);

  // Initialize filters based on all 9 groups from mockEmployees data
  const [filters, setFilters] = useState({
    // Personal Information filters
    employeeName: [],
    fatherName: [],
    motherName: [],
    placeOfBirth: [],
    gender: [],
    nationality: [],
    religion: [],
    maritalStatus: [],
    bloodGroup: [],
    languagesKnown: [],
    
    // Address Information filters
    village: [],
    post: [],
    district: [],
    state: [],
    pinCode: [],
    
    // Contact Information filters
    emergencyContactName: [],
    
    // Identification Documents filters
    // Note: Aadhaar and PAN are sensitive, so we might not want to filter by these
    
    // Employment Details filters
    designation: [],
    grade: [],
    location: [],
    businessUnit: [],
    division: [],
    reportingManager: [],
    sourceOfCandidate: [],
    probationPeriod: [],
    retirementAge: [],
    
    // Salary and Compensation filters are handled separately with range slider
    
    // Bank Details filters
    bankName: [],
    
    // Nominee Information filters
    nomineeRelationship: [],
    sharePercentage: [],
    
    // Declarations and Compliance filters
    physicalDisabilities: [],
    majorIllness: [],
    courtCases: [],
    policeCustody: [],
    declarationLocation: [],

    // Identification Documents filters
    aadhaarNumber: [],
    panNumber: [],
  });

  const salaryRange = useMemo(() => {
    if (emp_details?.length === 0) {
      return { min: 0, max: 1000000 };
    }
    
    const salaries = emp_details
      .map(emp => emp.salary_and_compensation?.ctc_annual)
      .filter(salary => salary && salary > 0);
    
    if (salaries.length === 0) {
      return { min: 0, max: 1000000 };
    }
    
    return {
      min: Math.min(...salaries),
      max: Math.max(...salaries)
    };
  }, [emp_details]);

  const [salaryFilter, setSalaryFilter] = useState({ min: 0, max: 1000000 });

  useEffect(() => {
    if (salaryRange.min !== 0 || salaryRange.max !== 1000000) {
      setSalaryFilter({
        min: salaryRange.min,
        max: salaryRange.max
      });
    }
  }, [salaryRange]);

  // Generate filter options for all 9 groups
  const filterOptions = useMemo(() => {
    if (emp_details?.length === 0) {
      return {
        // Personal Information
        employeeName: [], fatherName: [], motherName: [], placeOfBirth: [], gender: [], 
        nationality: [], religion: [], maritalStatus: [], bloodGroup: [], languagesKnown: [],
        
        // Address Information
        village: [], post: [], district: [], state: [], pinCode: [],
        
        // Contact Information
        emergencyContactName: [],
        
        // Employment Details
        designation: [], grade: [], location: [], businessUnit: [], division: [], 
        reportingManager: [], sourceOfCandidate: [], probationPeriod: [], retirementAge: [],
        
        // Bank Details
        bankName: [],
        
        // Nominee Information
        nomineeRelationship: [], sharePercentage: [],
        
        // Declarations and Compliance
        physicalDisabilities: [], majorIllness: [], courtCases: [], policeCustody: [], declarationLocation: [],

        // Identification Documents
        aadhaarNumber: [], panNumber: []
      };
    }

    return {
      // Personal Information
      employeeName: [...new Set(emp_details.map(emp => emp.personal_information?.employee_name).filter(Boolean))],
      fatherName: [...new Set(emp_details.map(emp => emp.personal_information?.father_name).filter(Boolean))],
      motherName: [...new Set(emp_details.map(emp => emp.personal_information?.mother_name).filter(Boolean))],
      placeOfBirth: [...new Set(emp_details.map(emp => emp.personal_information?.place_of_birth).filter(Boolean))],
      gender: [...new Set(emp_details.map(emp => emp.personal_information?.gender).filter(Boolean))],
      nationality: [...new Set(emp_details.map(emp => emp.personal_information?.nationality).filter(Boolean))],
      religion: [...new Set(emp_details.map(emp => emp.personal_information?.religion).filter(Boolean))],
      maritalStatus: [...new Set(emp_details.map(emp => emp.personal_information?.marital_status).filter(Boolean))],
      bloodGroup: [...new Set(emp_details.map(emp => emp.personal_information?.blood_group).filter(Boolean))],
      languagesKnown: [...new Set(emp_details.flatMap(emp => emp.personal_information?.languages_known || []).filter(Boolean))],
      
      // Address Information
      village: [...new Set(emp_details.map(emp => emp.address_information?.permanent_address?.village).filter(Boolean))],
      post: [...new Set(emp_details.map(emp => emp.address_information?.permanent_address?.post).filter(Boolean))],
      district: [...new Set(emp_details.map(emp => emp.address_information?.permanent_address?.district).filter(Boolean))],
      state: [...new Set(emp_details.map(emp => emp.address_information?.permanent_address?.state).filter(Boolean))],
      pinCode: [...new Set(emp_details.map(emp => emp.address_information?.permanent_address?.pin_code).filter(Boolean))],
      
      // Contact Information
      emergencyContactName: [...new Set(emp_details.map(emp => emp.contact_information?.emergency_contact?.name).filter(Boolean))],
      
      // Employment Details
      designation: [...new Set(emp_details.map(emp => emp.employment_details?.designation).filter(Boolean))],
      grade: [...new Set(emp_details.map(emp => emp.employment_details?.grade).filter(Boolean))],
      location: [...new Set(emp_details.map(emp => emp.employment_details?.location).filter(Boolean))],
      businessUnit: [...new Set(emp_details.map(emp => emp.employment_details?.business_unit).filter(Boolean))],
      division: [...new Set(emp_details.map(emp => emp.employment_details?.division).filter(Boolean))],
      reportingManager: [...new Set(emp_details.map(emp => emp.employment_details?.reporting_manager).filter(Boolean))],
      sourceOfCandidate: [...new Set(emp_details.map(emp => emp.employment_details?.source_of_candidate).filter(Boolean))],
      probationPeriod: [...new Set(emp_details.map(emp => emp.employment_details?.probation_period_in_months).filter(Boolean))],
      retirementAge: [...new Set(emp_details.map(emp => emp.employment_details?.retirement_age).filter(Boolean))],
      
      // Bank Details
      bankName: [...new Set(emp_details.map(emp => emp.bank_details?.bank_name).filter(Boolean))],
      
      // Nominee Information
      nomineeRelationship: [...new Set(emp_details.flatMap(emp => emp.nominee_information?.map(nominee => nominee.relationship) || []).filter(Boolean))],
      sharePercentage: [...new Set(emp_details.flatMap(emp => emp.nominee_information?.map(nominee => nominee.share_percentage) || []).filter(Boolean))],
      
      // Declarations and Compliance
      physicalDisabilities: [...new Set(emp_details.map(emp => emp.declarations_and_compliance?.physical_disabilities ? 'Yes' : 'No'))],
      majorIllness: [...new Set(emp_details.map(emp => emp.declarations_and_compliance?.major_illness ? 'Yes' : 'No'))],
      courtCases: [...new Set(emp_details.map(emp => emp.declarations_and_compliance?.court_cases ? 'Yes' : 'No'))],
      policeCustody: [...new Set(emp_details.map(emp => emp.declarations_and_compliance?.police_custody ? 'Yes' : 'No'))],
      declarationLocation: [...new Set(emp_details.map(emp => emp.declarations_and_compliance?.declaration_location).filter(Boolean))],

      // Identification Documents
      aadhaarNumber: [...new Set(emp_details.map(emp => emp.identification_documents?.aadhaar_number).filter(Boolean))],
      panNumber: [...new Set(emp_details.map(emp => emp.identification_documents?.pan_number).filter(Boolean))]
    };
  }, [emp_details]);

  useEffect(() => {
    if (emp_details?.length > 0) {
      const filtered = emp_details.filter(employee => {
        // Personal Information filters
        const matchesEmployeeName = filters.employeeName.length === 0 || filters.employeeName.includes(employee.personal_information?.employee_name);
        const matchesFatherName = filters.fatherName.length === 0 || filters.fatherName.includes(employee.personal_information?.father_name);
        const matchesMotherName = filters.motherName.length === 0 || filters.motherName.includes(employee.personal_information?.mother_name);
        const matchesPlaceOfBirth = filters.placeOfBirth.length === 0 || filters.placeOfBirth.includes(employee.personal_information?.place_of_birth);
        const matchesGender = filters.gender.length === 0 || filters.gender.includes(employee.personal_information?.gender);
        const matchesNationality = filters.nationality.length === 0 || filters.nationality.includes(employee.personal_information?.nationality);
        const matchesReligion = filters.religion.length === 0 || filters.religion.includes(employee.personal_information?.religion);
        const matchesMaritalStatus = filters.maritalStatus.length === 0 || filters.maritalStatus.includes(employee.personal_information?.marital_status);
        const matchesBloodGroup = filters.bloodGroup.length === 0 || filters.bloodGroup.includes(employee.personal_information?.blood_group);
        const matchesLanguagesKnown = filters.languagesKnown.length === 0 || 
          filters.languagesKnown.some(lang => employee.personal_information?.languages_known?.includes(lang));
        
        // Address Information filters
        const matchesVillage = filters.village.length === 0 || filters.village.includes(employee.address_information?.permanent_address?.village);
        const matchesPost = filters.post.length === 0 || filters.post.includes(employee.address_information?.permanent_address?.post);
        const matchesDistrict = filters.district.length === 0 || filters.district.includes(employee.address_information?.permanent_address?.district);
        const matchesState = filters.state.length === 0 || filters.state.includes(employee.address_information?.permanent_address?.state);
        const matchesPinCode = filters.pinCode.length === 0 || filters.pinCode.includes(employee.address_information?.permanent_address?.pin_code);
        
        // Contact Information filters
        const matchesEmergencyContactName = filters.emergencyContactName.length === 0 || 
          filters.emergencyContactName.includes(employee.contact_information?.emergency_contact?.name);
        
        // Employment Details filters
        const matchesDesignation = filters.designation.length === 0 || filters.designation.includes(employee.employment_details?.designation);
        const matchesGrade = filters.grade.length === 0 || filters.grade.includes(employee.employment_details?.grade);
        const matchesLocation = filters.location.length === 0 || filters.location.includes(employee.employment_details?.location);
        const matchesBusinessUnit = filters.businessUnit.length === 0 || filters.businessUnit.includes(employee.employment_details?.business_unit);
        const matchesDivision = filters.division.length === 0 || filters.division.includes(employee.employment_details?.division);
        const matchesReportingManager = filters.reportingManager.length === 0 || filters.reportingManager.includes(employee.employment_details?.reporting_manager);
        const matchesSourceOfCandidate = filters.sourceOfCandidate.length === 0 || filters.sourceOfCandidate.includes(employee.employment_details?.source_of_candidate);
        const matchesProbationPeriod = filters.probationPeriod.length === 0 || filters.probationPeriod.includes(employee.employment_details?.probation_period_in_months);
        const matchesRetirementAge = filters.retirementAge.length === 0 || filters.retirementAge.includes(employee.employment_details?.retirement_age);
        
        // Bank Details filters
        const matchesBankName = filters.bankName.length === 0 || filters.bankName.includes(employee.bank_details?.bank_name);
        
        // Nominee Information filters
        const matchesNomineeRelationship = filters.nomineeRelationship.length === 0 || 
          filters.nomineeRelationship.some(rel => employee.nominee_information?.some(nominee => nominee.relationship === rel));
        const matchesSharePercentage = filters.sharePercentage.length === 0 || 
          filters.sharePercentage.some(share => employee.nominee_information?.some(nominee => nominee.share_percentage === share));
        
        // Declarations and Compliance filters
        const matchesPhysicalDisabilities = filters.physicalDisabilities.length === 0 || 
          filters.physicalDisabilities.includes(employee.declarations_and_compliance?.physical_disabilities ? 'Yes' : 'No');
        const matchesMajorIllness = filters.majorIllness.length === 0 || 
          filters.majorIllness.includes(employee.declarations_and_compliance?.major_illness ? 'Yes' : 'No');
        const matchesCourtCases = filters.courtCases.length === 0 || 
          filters.courtCases.includes(employee.declarations_and_compliance?.court_cases ? 'Yes' : 'No');
        const matchesPoliceCustody = filters.policeCustody.length === 0 || 
          filters.policeCustody.includes(employee.declarations_and_compliance?.police_custody ? 'Yes' : 'No');
        const matchesDeclarationLocation = filters.declarationLocation.length === 0 || 
          filters.declarationLocation.includes(employee.declarations_and_compliance?.declaration_location);

        // Identification Documents filters
        const matchesAadhaarNumber = filters.aadhaarNumber.length === 0 || 
          filters.aadhaarNumber.includes(employee.identification_documents?.aadhaar_number);
        const matchesPanNumber = filters.panNumber.length === 0 || 
          filters.panNumber.includes(employee.identification_documents?.pan_number);
        
        // Salary filter
        const employeeSalary = employee.salary_and_compensation?.ctc_annual || 0;
        const matchesSalaryRange = employeeSalary >= salaryFilter.min && employeeSalary <= salaryFilter.max;

        return matchesEmployeeName && matchesFatherName && matchesMotherName && matchesPlaceOfBirth &&
               matchesGender && matchesNationality && matchesReligion && matchesMaritalStatus && matchesBloodGroup &&
               matchesLanguagesKnown && matchesVillage && matchesPost && matchesDistrict && matchesState &&
               matchesPinCode && matchesEmergencyContactName && matchesDesignation && matchesGrade &&
               matchesLocation && matchesBusinessUnit && matchesDivision && matchesReportingManager &&
               matchesSourceOfCandidate && matchesProbationPeriod && matchesRetirementAge && matchesBankName &&
               matchesNomineeRelationship && matchesSharePercentage && matchesPhysicalDisabilities &&
               matchesMajorIllness && matchesCourtCases && matchesPoliceCustody && matchesDeclarationLocation &&
               matchesSalaryRange && matchesAadhaarNumber && matchesPanNumber;
      });
      
      setFilteredEmployees(filtered);
    }
  }, [filters, salaryFilter, emp_details]);

  const updateFilter = (filterType, values) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: values
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      // Personal Information filters
      employeeName: [], fatherName: [], motherName: [], placeOfBirth: [], gender: [], 
      nationality: [], religion: [], maritalStatus: [], bloodGroup: [], languagesKnown: [],
      
      // Address Information filters
      village: [], post: [], district: [], state: [], pinCode: [],
      
      // Contact Information filters
      emergencyContactName: [],
      
      // Employment Details filters
      designation: [], grade: [], location: [], businessUnit: [], division: [], 
      reportingManager: [], sourceOfCandidate: [], probationPeriod: [], retirementAge: [],
      
      // Bank Details filters
      bankName: [],
      
      // Nominee Information filters
      nomineeRelationship: [], sharePercentage: [],
      
      // Declarations and Compliance filters
      physicalDisabilities: [], majorIllness: [], courtCases: [], policeCustody: [], declarationLocation: [],

      // Identification Documents filters
      aadhaarNumber: [], panNumber: [],
    });
    setSalaryFilter({
      min: salaryRange.min,
      max: salaryRange.max
    });
  };

  const getActiveFiltersCount = () => {
    const regularFiltersCount = Object.values(filters).reduce((count, filterArray) => count + filterArray.length, 0);
    const salaryFilterActive = salaryFilter.min !== salaryRange.min || salaryFilter.max !== salaryRange.max ? 1 : 0;
    return regularFiltersCount + salaryFilterActive;
  };

  const getActiveFilterTags = () => {
    const tags = [];
    Object.entries(filters).forEach(([key, values]) => {
      values.forEach(value => {
        tags.push({ key, value, type: 'checkbox' });
      });
    });
    
    if (salaryFilter.min !== salaryRange.min || salaryFilter.max !== salaryRange.max) {
      const formatSalary = (amount) => {
        if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
        if (amount >= 1000) return `₹${(amount / 1000).toFixed(0)}K`;
        return `₹${amount}`;
      };
      tags.push({   
        key: 'salary', 
        value: `${formatSalary(salaryFilter.min)} - ${formatSalary(salaryFilter.max)}`, 
        type: 'range'   
      });
    }
    
    return tags;
  };

  const removeFilterTag = (filterKey, value, type) => {
    if (type === 'range' && filterKey === 'salary') {
      setSalaryFilter({ 
        min: salaryRange.min,
        max: salaryRange.max 
      });
    } else {
      setFilters(prev => ({
        ...prev,
        [filterKey]: prev[filterKey].filter(v => v !== value)
      }));
    }
  };

  // Check if filters are active for each group
  const hasPersonalFilters = filters.employeeName.length > 0 || filters.fatherName.length > 0 || 
    filters.motherName.length > 0 || filters.placeOfBirth.length > 0 || filters.gender.length > 0 || 
    filters.nationality.length > 0 || filters.religion.length > 0 || filters.maritalStatus.length > 0 || 
    filters.bloodGroup.length > 0 || filters.languagesKnown.length > 0;
    
  const hasAddressFilters = filters.village.length > 0 || filters.post.length > 0 || 
    filters.district.length > 0 || filters.state.length > 0 || filters.pinCode.length > 0;
    
  const hasContactFilters = filters.emergencyContactName.length > 0;
  
  const hasEmploymentFilters = filters.designation.length > 0 || filters.grade.length > 0 || 
    filters.location.length > 0 || filters.businessUnit.length > 0 || filters.division.length > 0 || 
    filters.reportingManager.length > 0 || filters.sourceOfCandidate.length > 0 || 
    filters.probationPeriod.length > 0 || filters.retirementAge.length > 0;
    
  const hasSalaryFilter = salaryFilter.min !== salaryRange.min || salaryFilter.max !== salaryRange.max;
  
  const hasBankFilters = filters.bankName.length > 0;
  
  const hasNomineeFilters = filters.nomineeRelationship.length > 0 || filters.sharePercentage.length > 0;
  
  const hasComplianceFilters = filters.physicalDisabilities.length > 0 || filters.majorIllness.length > 0 || 
    filters.courtCases.length > 0 || filters.policeCustody.length > 0 || filters.declarationLocation.length > 0;
  
  const hasIdentificationFilters = filters.aadhaarNumber.length > 0 || filters.panNumber.length > 0;
  
  const [filteredData, setFilteredData] = useState([]);
  const [viewModal, setViewModal] = useState({ isOpen: false, url: '' });
  const fieldOrder=["Employee Name","Employee Code","Designation","Grade","Location","Business Unit",]
  useEffect(() => {
    let exportData = filteredEmployees.map(emp => ({name: emp.personal_information?.employee_name}));
    if (getActiveFiltersCount() > 0) {
        const merged = {};
  
        getActiveFilterTags().forEach((item) => {
          if (merged[item.key]) {
            merged[item.key] += `/${item.value}`;
          } else {
            merged[item.key] = item.value;
          }
        });
        setFilteredData(exportData.map((emp) => ({ ...emp, ...merged })));
      }
  }, [filteredEmployees]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading employee data...</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
      <EmployeeCheckListModal isOpen={viewModal.isOpen} onClose={() => setViewModal({ isOpen: false, url: '' })} documentUrl={viewModal.url} />
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Employee Directory</h1>
          <p className="text-gray-600">Filter and search through employee records</p>
        </div>

        {/* Compact Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              {getActiveFiltersCount() > 0 && (
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                  {getActiveFiltersCount()} active
                </span>
              )}
            </div>
            {getActiveFiltersCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Filter Dropdowns Row - All 9 Groups */}
          <div className="flex flex-wrap gap-3 mb-4">
            {/* 1. Personal Information */}
            <FilterDropdown title="Personal Information" icon={User} isActive={hasPersonalFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Employee Name</h4>
                  <FilterSubSection
                    title="Employee Name"
                    options={filterOptions.employeeName}
                    selectedValues={filters.employeeName}
                    onChange={(values) => updateFilter('employeeName', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Father Name</h4>
                  <FilterSubSection
                    title="Father Name"
                    options={filterOptions.fatherName}
                    selectedValues={filters.fatherName}
                    onChange={(values) => updateFilter('fatherName', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Mother Name</h4>
                  <FilterSubSection
                    title="Mother Name"
                    options={filterOptions.motherName}
                    selectedValues={filters.motherName}
                    onChange={(values) => updateFilter('motherName', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Place of Birth</h4>
                  <FilterSubSection
                    title="Place of Birth"
                    options={filterOptions.placeOfBirth}
                    selectedValues={filters.placeOfBirth}
                    onChange={(values) => updateFilter('placeOfBirth', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Gender</h4>
                  <FilterSubSection
                    title="Gender"
                    options={filterOptions.gender}
                    selectedValues={filters.gender}
                    onChange={(values) => updateFilter('gender', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Nationality</h4>
                  <FilterSubSection
                    title="Nationality"
                    options={filterOptions.nationality}
                    selectedValues={filters.nationality}
                    onChange={(values) => updateFilter('nationality', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Religion</h4>
                  <FilterSubSection
                    title="Religion"
                    options={filterOptions.religion}
                    selectedValues={filters.religion}
                    onChange={(values) => updateFilter('religion', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Marital Status</h4>
                  <FilterSubSection
                    title="Marital Status"
                    options={filterOptions.maritalStatus}
                    selectedValues={filters.maritalStatus}
                    onChange={(values) => updateFilter('maritalStatus', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Blood Group</h4>
                  <FilterSubSection
                    title="Blood Group"
                    options={filterOptions.bloodGroup}
                    selectedValues={filters.bloodGroup}
                    onChange={(values) => updateFilter('bloodGroup', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Languages Known</h4>
                  <FilterSubSection
                    title="Languages Known"
                    options={filterOptions.languagesKnown}
                    selectedValues={filters.languagesKnown}
                    onChange={(values) => updateFilter('languagesKnown', values)}
                    hasSearch={true}
                  />
                </div>
              </div>
            </FilterDropdown>

            {/* 2. Address Information */}
            <FilterDropdown title="Address Information" icon={MapPin} isActive={hasAddressFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Village</h4>
                  <FilterSubSection
                    title="Village"
                    options={filterOptions.village}
                    selectedValues={filters.village}
                    onChange={(values) => updateFilter('village', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Post</h4>
                  <FilterSubSection
                    title="Post"
                    options={filterOptions.post}
                    selectedValues={filters.post}
                    onChange={(values) => updateFilter('post', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">District</h4>
                  <FilterSubSection
                    title="District"
                    options={filterOptions.district}
                    selectedValues={filters.district}
                    onChange={(values) => updateFilter('district', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">State</h4>
                  <FilterSubSection
                    title="State"
                    options={filterOptions.state}
                    selectedValues={filters.state}
                    onChange={(values) => updateFilter('state', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">PIN Code</h4>
                  <FilterSubSection
                    title="PIN Code"
                    options={filterOptions.pinCode}
                    selectedValues={filters.pinCode}
                    onChange={(values) => updateFilter('pinCode', values)}
                    hasSearch={true}
                  />
                </div>
              </div>
            </FilterDropdown>

            {/* 3. Contact Information */}
            <FilterDropdown title="Contact Information" icon={Phone} isActive={hasContactFilters}>
              <div>
                <h4 className="text-xs font-medium text-gray-700 mb-2">Emergency Contact Name</h4>
                <FilterSubSection
                  title="Emergency Contact Name"
                  options={filterOptions.emergencyContactName}
                  selectedValues={filters.emergencyContactName}
                  onChange={(values) => updateFilter('emergencyContactName', values)}
                  hasSearch={true}
                />
              </div>
            </FilterDropdown>

            {/* 4. Employment Details */}
            <FilterDropdown title="Employment Details" icon={Briefcase} isActive={hasEmploymentFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Designation</h4>
                  <FilterSubSection
                    title="Designation"
                    options={filterOptions.designation}
                    selectedValues={filters.designation}
                    onChange={(values) => updateFilter('designation', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Grade</h4>
                  <FilterSubSection
                    title="Grade"
                    options={filterOptions.grade}
                    selectedValues={filters.grade}
                    onChange={(values) => updateFilter('grade', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Work Location</h4>
                  <FilterSubSection
                    title="Work Location"
                    options={filterOptions.location}
                    selectedValues={filters.location}
                    onChange={(values) => updateFilter('location', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Business Unit</h4>
                  <FilterSubSection
                    title="Business Unit"
                    options={filterOptions.businessUnit}
                    selectedValues={filters.businessUnit}
                    onChange={(values) => updateFilter('businessUnit', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Division</h4>
                  <FilterSubSection
                    title="Division"
                    options={filterOptions.division}
                    selectedValues={filters.division}
                    onChange={(values) => updateFilter('division', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Reporting Manager</h4>
                  <FilterSubSection
                    title="Reporting Manager"
                    options={filterOptions.reportingManager}
                    selectedValues={filters.reportingManager}
                    onChange={(values) => updateFilter('reportingManager', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Source of Candidate</h4>
                  <FilterSubSection
                    title="Source of Candidate"
                    options={filterOptions.sourceOfCandidate}
                    selectedValues={filters.sourceOfCandidate}
                    onChange={(values) => updateFilter('sourceOfCandidate', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Probation Period (months)</h4>
                  <FilterSubSection
                    title="Probation Period"
                    options={filterOptions.probationPeriod}
                    selectedValues={filters.probationPeriod}
                    onChange={(values) => updateFilter('probationPeriod', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Retirement Age</h4>
                  <FilterSubSection
                    title="Retirement Age"
                    options={filterOptions.retirementAge}
                    selectedValues={filters.retirementAge}
                    onChange={(values) => updateFilter('retirementAge', values)}
                    hasSearch={false}
                  />
                </div>
              </div>
            </FilterDropdown>

            {/* 5. Salary and Compensation */}
            <FilterDropdown title="Salary & Compensation" icon={DollarSign} isActive={hasSalaryFilter}>
              <SalaryRangeFilter
                minSalary={salaryRange.min}
                maxSalary={salaryRange.max}
                selectedRange={salaryFilter}
                onChange={setSalaryFilter}
              />
            </FilterDropdown>

            {/* 6. Bank Details */}
            <FilterDropdown title="Bank Details" icon={CreditCard} isActive={hasBankFilters}>
              <div>
                <h4 className="text-xs font-medium text-gray-700 mb-2">Bank Name</h4>
                <FilterSubSection
                  title="Bank Name"
                  options={filterOptions.bankName}
                  selectedValues={filters.bankName}
                  onChange={(values) => updateFilter('bankName', values)}
                  hasSearch={true}
                />
              </div>
            </FilterDropdown>

            {/* 7. Nominee Information */}
            <FilterDropdown title="Nominee Information" icon={Heart} isActive={hasNomineeFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Nominee Relationship</h4>
                  <FilterSubSection
                    title="Nominee Relationship"
                    options={filterOptions.nomineeRelationship}
                    selectedValues={filters.nomineeRelationship}
                    onChange={(values) => updateFilter('nomineeRelationship', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Share Percentage</h4>
                  <FilterSubSection
                    title="Share Percentage"
                    options={filterOptions.sharePercentage}
                    selectedValues={filters.sharePercentage}
                    onChange={(values) => updateFilter('sharePercentage', values)}
                    hasSearch={false}
                  />
                </div>
              </div>
            </FilterDropdown>

            {/* 8. Declarations and Compliance */}
            <FilterDropdown title="Declarations & Compliance" icon={Shield} isActive={hasComplianceFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Physical Disabilities</h4>
                  <FilterSubSection
                    title="Physical Disabilities"
                    options={filterOptions.physicalDisabilities}
                    selectedValues={filters.physicalDisabilities}
                    onChange={(values) => updateFilter('physicalDisabilities', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Major Illness</h4>
                  <FilterSubSection
                    title="Major Illness"
                    options={filterOptions.majorIllness}
                    selectedValues={filters.majorIllness}
                    onChange={(values) => updateFilter('majorIllness', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Court Cases</h4>
                  <FilterSubSection
                    title="Court Cases"
                    options={filterOptions.courtCases}
                    selectedValues={filters.courtCases}
                    onChange={(values) => updateFilter('courtCases', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Police Custody</h4>
                  <FilterSubSection
                    title="Police Custody"
                    options={filterOptions.policeCustody}
                    selectedValues={filters.policeCustody}
                    onChange={(values) => updateFilter('policeCustody', values)}
                    hasSearch={false}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Declaration Location</h4>
                  <FilterSubSection
                    title="Declaration Location"
                    options={filterOptions.declarationLocation}
                    selectedValues={filters.declarationLocation}
                    onChange={(values) => updateFilter('declarationLocation', values)}
                    hasSearch={true}
                  />
                </div>
              </div>
            </FilterDropdown>

            {/* 9. Identification Documents */}
            <FilterDropdown title="Identification Documents" icon={IdCard} isActive={hasIdentificationFilters}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Aadhaar Number</h4>
                  <FilterSubSection
                    title="Aadhaar Number"
                    options={filterOptions.aadhaarNumber}
                    selectedValues={filters.aadhaarNumber}
                    onChange={(values) => updateFilter('aadhaarNumber', values)}
                    hasSearch={true}
                  />
                </div>
                <div>
                  <h4 className="text-xs font-medium text-gray-700 mb-2">Pan Number</h4>
                  <FilterSubSection
                    title="Pan Number"
                    options={filterOptions.panNumber}
                    selectedValues={filters.panNumber}
                    onChange={(values) => updateFilter('panNumber', values)}
                    hasSearch={true}
                  />
                </div>
              </div>
            </FilterDropdown>
          </div>

          {/* Active Filter Tags */}
          {getActiveFilterTags().length > 0 && (
            <div className="border-t border-gray-200 pt-3">
              <div className="flex flex-wrap gap-2">
                {getActiveFilterTags().map((tag, index) => (
                  <span
                    key={`${tag.key}-${tag.value}-${index}`}
                    className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {tag.key === 'salary' ? tag.value : `${tag.key}: ${tag.value}`}
                    <button
                      onClick={() => removeFilterTag(tag.key, tag.value, tag.type)}
                      className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-400 hover:text-blue-600 hover:bg-blue-200"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium text-gray-900">{filteredEmployees.length}</span> of{' '}
              <span className="font-medium text-gray-900">{emp_details.length}</span> employees
            </div>
            {getActiveFiltersCount() > 0 && (
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-600">
                  {getActiveFiltersCount()} filter{getActiveFiltersCount() > 1 ? 's' : ''} applied
                </span>
              </div>
            )}
          </div>
          
          <ViewModeToggle 
            viewMode={viewMode} 
            onViewModeChange={setViewMode}
            data={filteredData}
          />
        </div>

        {/* Results */}
        {filteredEmployees.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
            <p className="text-gray-500 mb-4">
              Try adjusting your filters to see more results
            </p>
            {getActiveFiltersCount() > 0 && (
              <button
                onClick={clearAllFilters}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            {viewMode === 'card' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredEmployees.map((employee, index) => (
                  <EmployeeCard key={employee.employment_details?.employee_code || index} employee={employee} />
                ))}
              </div>
            ) : (
              <DataGridPro rawData={flattenEmployeeDataT(filteredEmployees)} columnOrderData={Object.keys(flattenEmployeeDataT(filteredEmployees)[0]).map((key) => key)} baseColumnsData={Object.keys(flattenEmployeeDataT(filteredEmployees)[0]).map((key) => ({field: key, headerName: key, width: 150, sortable: true, filterable: true, hideable: true, }))} hiddenColumnsData={new Set(Object.keys(flattenEmployeeDataT(filteredEmployees)[0]).filter((key) => !fieldOrder.includes(key))) } />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EmployeeFilterSystem;