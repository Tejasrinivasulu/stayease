
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

// Extend jsPDF interface to include autoTable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: typeof autoTable;
  }
}

export const exportToPDF = (data: any[], headers: string[], filename: string, title: string) => {
  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(16);
  doc.text(title, 14, 22);
  
  // Add timestamp
  doc.setFontSize(10);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 32);
  
  // Create table using autoTable
  autoTable(doc, {
    head: [headers],
    body: data,
    startY: 40,
    styles: {
      fontSize: 8,
      cellPadding: 2,
    },
    headStyles: {
      fillColor: [79, 70, 229], // Indigo color
      textColor: 255,
    },
  });
  
  doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const exportToExcel = (data: any[], headers: string[], filename: string, sheetName: string = 'Data') => {
  try {
    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    
    // Convert data to worksheet format
    const wsData = [headers, ...data];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    
    // Set column widths for better formatting
    const colWidths = headers.map(() => ({ wch: 15 }));
    ws['!cols'] = colWidths;
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    
    // Generate and download file
    XLSX.writeFile(wb, `${filename}_${new Date().toISOString().split('T')[0]}.xlsx`);
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    throw new Error('Failed to export Excel file');
  }
};

export const exportAnalyticsData = (type: string) => {
  const timestamp = new Date().toISOString().split('T')[0];
  
  switch (type) {
    case 'occupancy':
      const occupancyData = [
        ['Month', 'Block A', 'Block B', 'Block C', 'Block D'],
        ['Jan', '180', '140', '160', '200'],
        ['Feb', '185', '145', '165', '205'],
        ['Mar', '190', '150', '170', '210'],
        ['Apr', '195', '155', '175', '215'],
        ['May', '188', '148', '168', '208'],
        ['Jun', '192', '152', '172', '212']
      ];
      return { data: occupancyData.slice(1), headers: occupancyData[0], title: 'Occupancy Report' };
      
    case 'complaints':
      const complaintsData = [
        ['Month', 'Resolved', 'Pending', 'In Progress'],
        ['Jan', '120', '15', '25'],
        ['Feb', '135', '12', '20'],
        ['Mar', '128', '18', '22'],
        ['Apr', '145', '10', '15'],
        ['May', '150', '8', '12'],
        ['Jun', '160', '5', '10']
      ];
      return { data: complaintsData.slice(1), headers: complaintsData[0], title: 'Complaints Report' };
      
    case 'revenue':
      const revenueData = [
        ['Month', 'Room Rent', 'Mess Fees', 'Total'],
        ['Jan', '850000', '420000', '1270000'],
        ['Feb', '850000', '435000', '1285000'],
        ['Mar', '860000', '440000', '1300000'],
        ['Apr', '840000', '425000', '1265000'],
        ['May', '870000', '450000', '1320000'],
        ['Jun', '880000', '460000', '1340000']
      ];
      return { data: revenueData.slice(1), headers: revenueData[0], title: 'Revenue Report' };
      
    default:
      return { data: [], headers: [], title: 'General Report' };
  }
};

export const exportPaymentsData = () => {
  const paymentsData = [
    ['Student ID', 'Student Name', 'Hostel', 'Room', 'Type', 'Amount', 'Status', 'Date', 'Transaction ID'],
    ['STU001', 'John Doe', 'V-Hostel', '301B', 'Room Rent', '6000', 'Completed', '2024-12-15', 'TXN123456789'],
    ['STU002', 'Jane Smith', 'A-Block Girls', '205A', 'Mess Fee', '3000', 'Pending', '2024-12-14', 'TXN123456790'],
    ['STU003', 'Mike Johnson', 'B-Block Boys', '102C', 'Fine', '500', 'Failed', '2024-12-13', 'TXN123456791'],
    ['STU004', 'Sarah Wilson', 'C-Block Girls', '403B', 'Security Deposit', '5000', 'Refunded', '2024-12-12', 'TXN123456792']
  ];
  return { data: paymentsData.slice(1), headers: paymentsData[0], title: 'Payments Report' };
};

export const exportHostelsData = () => {
  const hostelsData = [
    ['Name', 'Code', 'Address', 'Total Rooms', 'Occupied Rooms', 'Capacity', 'Current Occupancy', 'Warden', 'Status'],
    ['Sunrise Hostel', 'SH-001', '123 Campus Road, University Area', '120', '95', '240', '190', 'Dr. Sarah Wilson', 'Active'],
    ['Green Valley Hostel', 'GV-002', '456 University Street, Campus Zone', '80', '72', '160', '144', 'Prof. Michael Chen', 'Active'],
    ['Heritage Block', 'HB-003', '789 College Avenue, East Campus', '100', '45', '200', '90', 'Dr. Priya Sharma', 'Under Maintenance']
  ];
  return { data: hostelsData.slice(1), headers: hostelsData[0], title: 'Hostels Report' };
};

export const exportStudentsData = () => {
  const studentsData = [
    ['Name', 'Roll Number', 'Email', 'Phone', 'Course', 'Year', 'Hostel', 'Room', 'Status', 'Mess Status', 'Join Date'],
    ['John Smith', 'CSE2021001', 'john.smith@university.edu', '+91 9876543210', 'B.Tech Computer Science', '3rd Year', 'Block A - Boys', '301A', 'Active', 'Subscribed', '2021-08-15'],
    ['Sarah Johnson', 'CSE2021002', 'sarah.johnson@university.edu', '+91 9876543211', 'B.Tech Computer Science', '3rd Year', 'Block B - Girls', '302B', 'Active', 'Not Subscribed', '2021-08-15'],
    ['Mike Davis', 'CSE2021003', 'mike.davis@university.edu', '+91 9876543212', 'B.Tech Computer Science', '3rd Year', 'Block A - Boys', '303A', 'Inactive', 'Subscribed', '2021-08-15']
  ];
  return { data: studentsData.slice(1), headers: studentsData[0], title: 'Students Report' };
};

export const exportWardensData = () => {
  const wardensData = [
    ['Name', 'Email', 'Phone', 'Assigned Hostel', 'Status', 'Last Login', 'Complaints Handled', 'Outpasses Approved'],
    ['John Doe', 'john.doe@stayease.com', '+1 234-567-8901', 'Block A - Boys', 'Active', '2024-01-15 09:30 AM', '45', '120'],
    ['Sarah Smith', 'sarah.smith@stayease.com', '+1 234-567-8902', 'Block B - Girls', 'Active', '2024-01-15 08:15 AM', '32', '89'],
    ['Mike Johnson', 'mike.johnson@stayease.com', '+1 234-567-8903', 'Block C - Boys', 'Inactive', '2024-01-10 02:45 PM', '28', '76']
  ];
  return { data: wardensData.slice(1), headers: wardensData[0], title: 'Wardens Report' };
};
