"use client";

import { useState, useEffect } from 'react';
import { Search, RefreshCw, Check, X, Eye, Upload, AlertCircle, ExternalLink, Download, Filter, ChevronDown } from 'lucide-react';

// Filter dropdown component
const FilterDropdown = ({ 
  documentType, 
  filterState, 
  onFilterChange,
  isOpen,
  onToggle 
}) => {
  return (
    <div className="relative">
      <button
        onClick={onToggle}
        className="flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded transition-colors"
        title="Filter column"
      >
        <Filter className="h-3 w-3" />
        <ChevronDown className="h-3 w-3" />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 bg-white border rounded-md shadow-lg z-20 min-w-40">
          <div className="p-3 space-y-2">
            <div className="text-xs font-medium text-gray-700 mb-2">Filter by:</div>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={filterState.hasDocument}
                onChange={(e) => onFilterChange(documentType, 'hasDocument', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Has Document</span>
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={filterState.noDocument}
                onChange={(e) => onFilterChange(documentType, 'noDocument', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span>No Document</span>
            </label>
            <div className="pt-2 border-t">
              <button
                onClick={() => {
                  onFilterChange(documentType, 'hasDocument', false);
                  onFilterChange(documentType, 'noDocument', false);
                }}
                className="text-xs text-blue-600 hover:text-blue-800"
              >
                Clear Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Modal component for viewing documents
const ViewDocumentModal = ({ 
    isOpen, 
    onClose, 
    documentUrl 
  }) => {
    const [iframeError, setIframeError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
  
    // Reset error state when modal opens or URL changes
    useEffect(() => {
      if (isOpen) {
        setIframeError(false);
        setIsLoading(true);
      }
    }, [isOpen, documentUrl]);
  
    // Handle iframe load error
    const handleIframeError = () => {
      setIframeError(true);
      setIsLoading(false);
    };
  
    // Handle iframe load success
    const handleIframeLoad = () => {
      setIsLoading(false);
    };
  
    // Get file extension to determine document type
    const getFileExtension = (url) => {
      try {
        const pathname = new URL(url).pathname;
        return pathname.split('.').pop()?.toLowerCase() || '';
      } catch {
        return '';
      }
    };
  
    // Check if URL is likely to work in iframe
    const isEmbeddableUrl = (url) => {
      // Google Drive files with proper preview URLs should work
      if (url.includes('drive.google.com/file/d/') && url.includes('/preview')) {
        return true;
      }
      
      // Google Docs, Sheets, Slides with embed parameter
      if ((url.includes('docs.google.com') || url.includes('sheets.google.com') || url.includes('slides.google.com')) 
          && url.includes('/edit')) {
        return true;
      }
      
      const fileExt = getFileExtension(url);
      const embeddableExtensions = ['pdf', 'txt', 'csv', 'xml', 'json'];
      
      // Direct file URLs
      if (embeddableExtensions.includes(fileExt)) {
        return true;
      }
      
      return false;
    };
  
    // Convert Google Drive URLs to embeddable format
    const getEmbeddableUrl = (url) => {
      // Handle Google Drive URLs
      if (url.includes('drive.google.com')) {
        return convertGoogleDriveUrl(url);
      }
      
      // For other URLs, try Google Docs viewer
      const fileExt = getFileExtension(url);
      const viewableExtensions = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
      
      if (viewableExtensions.includes(fileExt)) {
        return `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;
      }
      return url;
    };
  
    // Convert Google Drive sharing URL to embeddable format
    const convertGoogleDriveUrl = (url) => {
      try {
        // Extract file ID from various Google Drive URL formats
        let fileId = '';
        
        // Format: https://drive.google.com/file/d/FILE_ID/view
        if (url.includes('/file/d/')) {
          fileId = url.split('/file/d/')[1].split('/')[0];
        }
        // Format: https://drive.google.com/open?id=FILE_ID
        else if (url.includes('open?id=')) {
          fileId = url.split('open?id=')[1].split('&')[0];
        }
        // Format: https://docs.google.com/document/d/FILE_ID/
        else if (url.includes('/document/d/')) {
          fileId = url.split('/document/d/')[1].split('/')[0];
        }
        // Format: https://docs.google.com/spreadsheets/d/FILE_ID/
        else if (url.includes('/spreadsheets/d/')) {
          fileId = url.split('/spreadsheets/d/')[1].split('/')[0];
        }
        // Format: https://docs.google.com/presentation/d/FILE_ID/
        else if (url.includes('/presentation/d/')) {
          fileId = url.split('/presentation/d/')[1].split('/')[0];
        }

        if (fileId) {
          // Return the embeddable preview URL
          return `https://drive.google.com/file/d/${fileId}/preview`;
        }
      } catch (error) {
        console.error('Error converting Google Drive URL:', error);
      }
      
      return url;
    };
  
    // Open document in new tab
    const openInNewTab = () => {
      window.open(documentUrl, '_blank', 'noopener,noreferrer');
    };
  
    // Download document
    const downloadDocument = () => {
      const link = document.createElement('a');
      link.href = documentUrl;
      link.download = documentUrl.split('/').pop() || 'document';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };
  
    const renderContent = () => {
      if (iframeError || !isEmbeddableUrl(documentUrl)) {
        return (
          <div className="flex flex-col items-center justify-center h-[70vh] text-center p-8">
            <AlertCircle className="h-16 w-16 text-yellow-500 mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Document Cannot Be Displayed
            </h3>
            <p className="text-gray-600 mb-6 max-w-md">
              This document cannot be embedded due to security restrictions. 
              You can still view or download it using the options below.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={openInNewTab}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                Open in New Tab
              </button>
              <button
                onClick={downloadDocument}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download
              </button>
            </div>
          </div>
        );
      }
  
      return (
        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          )}
          <iframe
            src={getEmbeddableUrl(documentUrl)}
            className="w-full h-[70vh] border rounded"
            title="Document Viewer"
            allowFullScreen
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
          />
        </div>
      );
    };
  
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-semibold">Document Viewer</h2>
            <div className="flex items-center gap-2">
              {!iframeError && (
                <>
                  <button
                    onClick={openInNewTab}
                    className="p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100"
                    title="Open in new tab"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </button>
                  <button
                    onClick={downloadDocument}
                    className="p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100"
                    title="Download"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                </>
              )}
              <button 
                onClick={onClose} 
                className="p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-4 overflow-auto">
            {renderContent()}
          </div>
          
          <div className="p-4 border-t flex justify-between items-center">
            <div className="text-sm text-gray-500">
              {iframeError ? 'External viewing options available' : 'Document loaded successfully'}
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

// Modal component for uploading documents
const UploadDocumentModal = ({ 
  isOpen, 
  onClose, 
  onUpload,
  employeeId,
  documentType 
}) => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;
    
    setIsUploading(true);
    try {
      await onUpload(file);
      onClose();
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-semibold">Upload Document</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-2">
              Uploading for: <span className="font-medium">{employeeId}</span>
            </p>
            <p className="text-sm text-gray-600 mb-4">
              Document Type: <span className="font-medium">
                {documentType.split('_').map(word => 
                  word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                ).join(' ')}
              </span>
            </p>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select File
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
              <div className="space-y-1 text-center">
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                  >
                    <span>Upload a file</span>
                    <input 
                      id="file-upload" 
                      name="file-upload" 
                      type="file" 
                      className="sr-only" 
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    />
                  </label>
                  <p className="pl-1">or drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PDF, DOC, DOCX, JPG, PNG up to 10MB
                </p>
                {file && (
                  <p className="text-sm text-gray-900 mt-2">
                    Selected: {file.name}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              disabled={isUploading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              disabled={!file || isUploading}
            >
              {isUploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Mock data - replace with actual data from your API
const mockData = [
    {
      eid: '50015952',
      employee_name: 'Hemanth N D',
      Aadhar: {
        status: true,
        link: 'https://drive.google.com/file/d/1Pbp6TDJgP-X7ATEw1c2npAmZwZxP2XTQ/view',
      },
      Bank_First_Page: false,
      CV: {
        status: true,
        link: 'https://drive.google.com/file/d/11yibeHUquQs-8QJQWAaQ3Uw5YiFaN-30/view',
      },
      Certificate_by_the_employer: false,
      Education: false,
      Form_F: {
        status: true,
        link: 'https://drive.google.com/file/d/1QHMHmn8prqMLAv6xMhknR_9gzhm-cB8E/view',
      },
      Inter_Office_Communication: {
        status: true,
        link: 'https://drive.google.com/file/d/1wXCaV3y6NsaTkc9Y7bOpDUzFvNMAjbLB/view',
      },
      Interview_Rating_Sheet: false,
      Joining_Report: {
        status: true,
        link: 'https://drive.google.com/file/d/1irjt8egR6VDPF--AuUuJYbtuxQy_A5Vg/view',
      },
      Leffer_of_Appoinment: {
        status: true,
        link: 'https://drive.google.com/file/d/1ncfKavXh__oXrm-PW88eSgC8fS3_f0tY/view',
      },
      Offer_Letter_Kajaria: {
        status: true,
        link: 'https://drive.google.com/file/d/1GY5ePX3C6GD28SmUSLZnjqBBH8_RDl59/view',
      },
      PF: {
        status: true,
        link: 'https://drive.google.com/file/d/1O5pjbM7d8dBQ8S-xocho04E-0lNFQDoT/view',
      },
      Pan: false,
      Pan_Card: {
        status: true,
        link: 'https://drive.google.com/file/d/1UcFbU6JCTZ6Je5xFk9INnVMpHmAAjNwm/view',
      },
      Personal_Info: {
        status: true,
        link: 'https://drive.google.com/file/d/1exr7R-w1uHw1reqQPg36IzRFtUHurhVx/view',
      },
      Personal_Information_sheet: false,
      Previous_Office_Payslip: false,
      Previous_company_resignation_acceptance: false,
      Statement: {
        status: true,
        link: 'https://drive.google.com/file/d/1GUsfY1sNkwqBJ878PW65Ry01VXmszkiO/view',
      },
      certificate_by_the_employer: {
        status: true,
        link: 'https://drive.google.com/file/d/11PKpwm1h8Mpe1KbyQ_FmYBHwUCNos8le/view',
      },
      company_chain: false,
      personal_info_sheet: {
        status: false,
        link: 'https://drive.google.com/file/d/1q_oVRbO4Aj95kKR74u8OUszLCPoz8__4/view',
      },
    },
    {
      eid: '50015979',
      employee_name: 'Yusuf Abbas',
      Aadhar: {
        status: true,
        link: 'https://drive.google.com/file/d/1Pbp6TDJgP-X7ATEw1c2npAmZwZxP2XTQ/view',
      },
      Bank_First_Page: false,
      CV: {
        status: true,
        link: 'https://drive.google.com/file/d/11yibeHUquQs-8QJQWAaQ3Uw5YiFaN-30/view',
      },
      Certificate_by_the_employer: {
        status: true,
        link: 'https://drive.google.com/file/d/11PKpwm1h8Mpe1KbyQ_FmYBHwUCNos8le/view',
      },
      Education: {
        status: true,
        link: 'https://drive.google.com/file/d/1B5qotD3bHtBFeiatzxAkn_8Yd4I5uqWX/view',
      },
      Form_F: {
        status: true,
        link: 'https://drive.google.com/file/d/1QHMHmn8prqMLAv6xMhknR_9gzhm-cB8E/view',
      },
      Inter_Office_Communication: {
        status: true,
        link: 'https://drive.google.com/file/d/1wXCaV3y6NsaTkc9Y7bOpDUzFvNMAjbLB/view',
      },
      Interview_Rating_Sheet: {
        status: true,
        link: 'https://drive.google.com/file/d/1-7myoW7gWYutgUY3nY0zWc2ejLTtqSM3/view',
      },
      Joining_Report: {
        status: true,
        link: 'https://drive.google.com/file/d/1irjt8egR6VDPF--AuUuJYbtuxQy_A5Vg/view',
      },
      Leffer_of_Appoinment: false,
      Offer_Letter_Kajaria: {
        status: true,
        link: 'https://drive.google.com/file/d/1GY5ePX3C6GD28SmUSLZnjqBBH8_RDl59/view',
      },
      PF: {
        status: true,
        link: 'https://drive.google.com/file/d/1O5pjbM7d8dBQ8S-xocho04E-0lNFQDoT/view',
      },
      Pan: {
        status: true,
        link: 'https://drive.google.com/file/d/1pvgS7cblqg_598jDrU2XQzsh6qZ6GQ0s/view',
      },
      Pan_Card: false,
      Personal_Info: {
        status: true,
        link: 'https://drive.google.com/file/d/1exr7R-w1uHw1reqQPg36IzRFtUHurhVx/view',
      },
      Personal_Information_sheet: {
        status: true,
        link: 'https://drive.google.com/file/d/1cduUoaDK6c4kIYzFf8HOaCZasBweyHuZ/view',
      },
      Previous_Office_Payslip: {
        status: true,
        link: 'https://drive.google.com/file/d/1jrWm_PlFv5bVPihf4NMVy5z8kIbTE_kk/view',
      },
      Previous_company_resignation_acceptance: {
        status: true,
        link: 'https://drive.google.com/file/d/1b31teWhDmY9x4KAZKOQ64VPIrMonpYaH/view',
      },
      Statement: {
        status: true,
        link: 'https://drive.google.com/file/d/1GUsfY1sNkwqBJ878PW65Ry01VXmszkiO/view',
      },
      certificate_by_the_employer: false,
      company_chain: {
        status: true,
        link: 'https://drive.google.com/file/d/1BiZDdoutJykbJ19q5dgKAW1p8PiB8oQk/view',
      },
      personal_info_sheet: {
        status: true,
        link: 'https://www.fjsolicitors.co.uk/wp-content/uploads/2022/12/drafting-legal-documents-scaled.jpg',
      },
    },
  ];

export default function EmployeeCheckList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [documentTypes, setDocumentTypes] = useState([]);
  const [viewModal, setViewModal] = useState({ isOpen: false, url: '' });
  const [uploadModal, setUploadModal] = useState({ 
    isOpen: false, 
    employeeId: '', 
    documentType: '' 
  });
  
  // Filter states
  const [filters, setFilters] = useState({});
  const [openFilter, setOpenFilter] = useState(null);

  // Mock data fetch - replace with actual API call
  const fetchDocuments = async () => {
    setIsLoading(true);
    try {
      // Simulate API call with timeout
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (mockData.length > 0) {
        // Extract document types from the first item (excluding 'eid')
        const types = Object.keys(mockData[0]).filter(key => key !== 'eid' && key !== 'employee_name');
        setDocumentTypes(types);
        setDocuments(mockData);
        
        // Initialize filters
        const initialFilters = {};
        types.forEach(type => {
          initialFilters[type] = { hasDocument: false, noDocument: false };
        });
        setFilters(initialFilters);
      }
    } catch (error) {
      console.error('Error fetching documents:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Handle filter changes
  const handleFilterChange = (docType, filterType, checked) => {
    setFilters(prev => ({
      ...prev,
      [docType]: {
        ...prev[docType],
        [filterType]: checked
      }
    }));
  };

  // Apply filters to documents
  const getFilteredDocuments = () => {
    let filtered = documents.filter(doc =>
      doc.eid.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Apply column filters
    Object.entries(filters).forEach(([docType, filter]) => {
      if (filter.hasDocument || filter.noDocument) {
        filtered = filtered.filter(doc => {
          const docValue = doc[docType];
          const hasDocument = typeof docValue === 'object' ? docValue.status : Boolean(docValue);
          
          if (filter.hasDocument && filter.noDocument) {
            return true; // Show all if both are selected
          } else if (filter.hasDocument) {
            return hasDocument;
          } else if (filter.noDocument) {
            return !hasDocument;
          }
          return true;
        });
      }
    });

    return filtered;
  };

  const filteredDocuments = getFilteredDocuments();

  // Check if any filters are active
  const hasActiveFilters = Object.values(filters).some(filter => 
    filter.hasDocument || filter.noDocument
  );

  // Clear all filters
  const clearAllFilters = () => {
    const clearedFilters = {};
    documentTypes.forEach(type => {
      clearedFilters[type] = { hasDocument: false, noDocument: false };
    });
    setFilters(clearedFilters);
  };

  const handleViewDocument = (url) => {
    setViewModal({ isOpen: true, url });
  };

  const handleUploadClick = (employeeId, documentType) => {
    setUploadModal({ isOpen: true, employeeId, documentType });
  };

  const handleUploadDocument = async (file) => {
    console.log('Uploading file:', {
      employeeId: uploadModal.employeeId,
      documentType: uploadModal.documentType,
      filename: file.name,
      size: file.size,
      type: file.type
    });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update the local state to reflect the upload
    setDocuments(prevDocs => 
      prevDocs.map(doc => {
        if (doc.eid === uploadModal.employeeId) {
          return {
            ...doc,
            [uploadModal.documentType]: { 
              status: true, 
              link: URL.createObjectURL(file) // In a real app, this would be the URL from your server
            }
          };
        }
        return doc;
      })
    );
  };

  // Close filter dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const target = event.target;
      if (!target.closest('.filter-dropdown')) {
        setOpenFilter(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="container mx-auto p-4">
      {/* View Document Modal */}
      <ViewDocumentModal
        isOpen={viewModal.isOpen}
        onClose={() => setViewModal({ isOpen: false, url: '' })}
        documentUrl={viewModal.url}
      />

      {/* Upload Document Modal */}
      <UploadDocumentModal
        isOpen={uploadModal.isOpen}
        onClose={() => setUploadModal({ isOpen: false, employeeId: '', documentType: '' })}
        onUpload={handleUploadDocument}
        employeeId={uploadModal.employeeId}
        documentType={uploadModal.documentType}
      />
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <h1 className="text-xl font-semibold">Employee Document Status</h1>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="search"
                  placeholder="Search by Employee ID..."
                  className="pl-8 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="px-3 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 text-sm"
                >
                  Clear Filters
                </button>
              )}
              <button 
                className="p-2 border rounded-md hover:bg-gray-50 disabled:opacity-50"
                onClick={fetchDocuments}
                disabled={isLoading}
                aria-label="Refresh"
              >
                <RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
          
          {/* Active filters display */}
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-sm text-gray-600">Active filters:</span>
                {Object.entries(filters).map(([docType, filter]) => {
                  const activeFilters = [];
                  if (filter.hasDocument) activeFilters.push('Has Document');
                  if (filter.noDocument) activeFilters.push('No Document');
                  
                  if (activeFilters.length > 0) {
                    return (
                      <span
                        key={docType}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs"
                      >
                        {docType.split('_').map(word => 
                          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                        ).join(' ')}: {activeFilters.join(', ')}
                        <button
                          onClick={() => {
                            setFilters(prev => ({
                              ...prev,
                              [docType]: { hasDocument: false, noDocument: false }
                            }));
                          }}
                          className="ml-1 hover:text-blue-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}
        </div>
        
        <div className="relative overflow-x-auto">
          <div className="min-w-full" style={{ minWidth: 'max-content' }}>
            <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="sticky left-0 z-10 bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Employee ID
                    </th>
                    <th className="sticky left-0 z-10 bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-r border-gray-200">
                      Employee Name
                    </th>
                    {documentTypes.map((docType) => (
                      <th key={docType} className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex flex-col items-center gap-2">
                          <span>
                            {docType.split('_').map(word => 
                              word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
                            ).join(' ')}
                          </span>
                          <div className="filter-dropdown">
                            <FilterDropdown
                              documentType={docType}
                              filterState={filters[docType] || { hasDocument: false, noDocument: false }}
                              onFilterChange={handleFilterChange}
                              isOpen={openFilter === docType}
                              onToggle={() => setOpenFilter(openFilter === docType ? null : docType)}
                            />
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {isLoading ? (
                    <tr>
                      <td colSpan={documentTypes.length + 1} className="sticky left-0 px-6 py-8 text-center text-sm text-gray-500">
                        Loading document status...
                      </td>
                    </tr>
                  ) : filteredDocuments.length > 0 ? (
                    filteredDocuments.map((doc) => (
                      <tr key={doc.eid} className="hover:bg-gray-50">
                        <td className="sticky left-0 z-10 bg-white px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                          {doc.eid}
                        </td>
                        <td className="sticky left-0 z-10 bg-white px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 border-r border-gray-200">
                          {doc.employee_name}
                        </td>
                        {documentTypes.map((docType) => {
                          const docValue = doc[docType];
                          const hasDocument = typeof docValue === 'object' ? docValue.status : Boolean(docValue);
                          const documentLink = typeof docValue === 'object' && docValue.status ? docValue.link : '';
                          
                          return (
                            <td key={`${doc.eid}-${docType}`} className="px-2 py-4 whitespace-nowrap text-center">
                              {hasDocument ? (
                                <button
                                  onClick={() => documentLink && handleViewDocument(documentLink)}
                                  className="text-blue-600 hover:text-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                  disabled={!documentLink}
                                  title="View document"
                                >
                                  <Eye className="h-5 w-5 mx-auto" />
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleUploadClick(doc.eid, docType)}
                                  className="text-gray-500 hover:text-gray-700"
                                  title="Upload document"
                                >
                                  <Upload className="h-5 w-5 mx-auto" />
                                </button>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={documentTypes.length + 1} className="sticky left-0 px-6 py-8 text-center text-sm text-gray-500">
                        {hasActiveFilters ? 'No documents found matching your search and filter criteria.' : 'No documents found matching your search.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        {/* Results summary */}
        <div className="p-4 border-t bg-gray-50">
          <div className="text-sm text-gray-600">
            Showing {filteredDocuments.length} of {documents.length} employees
            {hasActiveFilters && ' (filtered)'}
          </div>
        </div>
      </div>
    </div>
  );
}