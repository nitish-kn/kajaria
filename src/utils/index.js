export function flattenEmployeeData(data) {
  return data.map((emp) => {
    return {
      "Employee Name": emp.employee_name,
      "Father Name": emp.father_name,
      "Phone Number": emp.phone_number,
      "Bank Account": emp.bank_account,
      "IFSC Code": emp.ifsc_code,
      Designation: emp.designation,
      "Address - Post": emp.address.post,
      "Address - District": emp.address.district,
      "Address - State": emp.address.state,
      "Address - Pin Code": emp.address.pin_code,
      "Date of Birth": emp.personal_details.date_of_birth,
      Gender: emp.personal_details.gender,
      Nationality: emp.personal_details.nationality,
      "Marital Status": emp.personal_details.marital_status,
      Religion: emp.personal_details.religion,
      "Aadhaar Number": emp.identification_numbers.aadhaar_number,
      "PAN Number": emp.identification_numbers.pan_number,
      "Employee Code": emp.identification_numbers.employee_code,
      "UAN Number": emp.identification_numbers.uan_number,
      Email: emp.contact_information.email,
      Grade: emp.employment_details.grade,
      Location: emp.employment_details.location,
      "Business Unit": emp.employment_details.business_unit,
      Division: emp.employment_details.division,
      "Date of Joining": emp.employment_details.date_of_joining,
      "Date of Appointment": emp.employment_details.date_of_offer,
      "CTC Annual": emp.employment_details.ctc_annual,
      "Basic Pay (Monthly)": emp.salary.basic_pay.monthly,
      "Basic Pay (Annually)": emp.salary.basic_pay.annually,
      "House Rent (Monthly)": emp.salary.house_rent.monthly,
      "House Rent (Annually)": emp.salary.house_rent.annually,
      "Special Allowance (Monthly)": emp.salary.special_allowance.monthly,
      "Special Allowance (Annually)": emp.salary.special_allowance.annually,
      "Performance Allowance (Monthly)":
        emp.salary_components.performance_allowance.monthly,
      "Performance Allowance (Annually)":
        emp.salary_components.performance_allowance.annually,
      "Bonus/Exgratia (Monthly)": emp.salary_components.bonus_exgratia.monthly,
      "Bonus/Exgratia (Annually)":
        emp.salary_components.bonus_exgratia.annually,
      "PF Employer Contribution (Monthly)":
        emp.salary_components.pf_employer_contribution.monthly,
      "PF Employer Contribution (Annually)":
        emp.salary_components.pf_employer_contribution.annually,
      "Variable Pay (Monthly)": emp.salary_components.variable_pay.monthly,
      "Variable Pay (Annually)": emp.salary_components.variable_pay.annually,
      "Bank Name": emp.bank_details.bank_name,
      "Account Opening Date": emp.bank_details.account_opening_date,
      "Languages Known": emp.languages_known.join(", "),
      "Mother Name (Family Details)": emp.personal_details.mother_name,
      "PF/Gratuity Nominee": emp.nominee_for_gratuity[0]?.name || "",
      "Nominee Relationship": emp.nominee_for_gratuity[0]?.relationship || "",
      "Nominee Age": emp.form_f_details.nominee_details[0]?.age || "",
      "Nominee DOB": "", // Not provided
      "Nominee Share Percentage":
        emp.nominee_for_gratuity[0]?.share_percentage?.replace("%", "") || "",
      "Emergency Contact Name": "", // Not provided
      "Emergency Contact Mobile": "", // Not provided
      "Emergency Contact Email": emp.contact_information.email,
      "Blood Group": "", // Not available
      "Reporting Manager": "", // Not available
      "Probation Period": "", // Not available
      "Retirement Age": "", // Not available
      "Source of Candidate": "", // Not available
    };
  });
}

export function flattenEmployeeDataT(data) {
  return data.map((emp) => {
    return {
      "Employee Name": emp.personal_information.employee_name,
      "Father Name": emp.personal_information.father_name,
      "Mother Name (Family Details)": emp.personal_information.mother_name,
      "Date of Birth": emp.personal_information.date_of_birth,
      Gender: emp.personal_information.gender,
      Nationality: emp.personal_information.nationality,
      "Marital Status": emp.personal_information.marital_status,
      Religion: emp.personal_information.religion,
      "Blood Group": emp.personal_information.blood_group,
      "Languages Known": emp.personal_information.languages_known.join(", "),

      "Address - Village": emp.address_information.permanent_address.village,
      "Address - Post": emp.address_information.permanent_address.post,
      "Address - District": emp.address_information.permanent_address.district,
      "Address - State": emp.address_information.permanent_address.state,
      "Address - Pin Code": emp.address_information.permanent_address.pin_code,

      "Phone Number": emp.contact_information.phone_number,
      Email: emp.contact_information.email,
      "Emergency Contact Name": emp.contact_information.emergency_contact.name,
      "Emergency Contact Mobile": emp.contact_information.emergency_contact.mobile,
      "Emergency Contact Email": emp.contact_information.emergency_contact.email,

      "Aadhaar Number": emp.identification_documents.aadhaar_number,
      "PAN Number": emp.identification_documents.pan_number,

      Designation: emp.employment_details.designation,
      Grade: emp.employment_details.grade,
      "Employee Code": emp.employment_details.employee_code,
      "UAN Number": emp.employment_details.uan_number,
      Location: emp.employment_details.location,
      "Business Unit": emp.employment_details.business_unit,
      Division: emp.employment_details.division,
      "Date of Joining": emp.employment_details.date_of_joining,
      "Date of Appointment": emp.employment_details.date_of_appointment,
      "Probation Period": emp.employment_details.probation_period_in_months,
      "Retirement Age": emp.employment_details.retirement_age,
      "Source of Candidate": emp.employment_details.source_of_candidate,
      "Reporting Manager": emp.employment_details.reporting_manager,

      "CTC Annual": emp.salary_and_compensation.ctc_annual,
      "Basic Pay (Monthly)": emp.salary_and_compensation.basic_pay.monthly,
      "House Rent (Monthly)": emp.salary_and_compensation.house_rent.monthly,
      "Special Allowance (Monthly)": emp.salary_and_compensation.special_allowance.monthly,
      "Performance Allowance (Monthly)": emp.salary_and_compensation.performance_allowance.monthly,
      "Bonus/Exgratia (Monthly)": emp.salary_and_compensation.bonus_exgratia.monthly,
      "PF Employer Contribution (Monthly)": emp.salary_and_compensation.pf_employer_contribution.monthly,

      "Bank Name": emp.bank_details.bank_name,
      "Bank Account": emp.bank_details.account_number,
      "IFSC Code": emp.bank_details.ifsc_code,

      "PF/Gratuity Nominee": emp.nominee_information[0]?.nominee_name || "",
      "Nominee Relationship": emp.nominee_information[0]?.relationship || "",
      "Nominee Age": emp.nominee_information[0]?.nominee_age || "",
      "Nominee DOB": emp.nominee_information[0]?.nominee_dob || "",
      "Nominee Share Percentage": emp.nominee_information[0]?.share_percentage || "",

      "Physical Disabilities": emp.declarations_and_compliance.physical_disabilities,
      "Major Illness": emp.declarations_and_compliance.major_illness,
      "Court Cases": emp.declarations_and_compliance.court_cases,
      "Police Custody": emp.declarations_and_compliance.police_custody,
      "Declaration Location": emp.declarations_and_compliance.declaration_location
    };
  });
}


export const xlsxExport = (filename, XLSX) => {
  const htmlTable = document.getElementById("export");

  if (htmlTable) {
    const ws = XLSX.utils.table_to_sheet(htmlTable);

    // Loop through each cell to apply the centering style
    for (const cell in ws) {
      if (ws.hasOwnProperty(cell)) {
        // Skip header cells (e.g., A1, B1, etc.)
        if (cell.match(/[A-Z]+1$/)) {
          continue;
        }

        const cellRef = XLSX.utils.decode_cell(cell);
        const cellStyle =
          ws[cellRef.r] && ws[cellRef.r][cellRef.c]
            ? Object.assign({}, ws[cellRef.r][cellRef.c], {
                alignment: { horizontal: "center", vertical: "center" },
              })
            : { alignment: { horizontal: "center", vertical: "center" } };

        ws[cellRef.r] = ws[cellRef.r] || [];
        ws[cellRef.r][cellRef.c] = cellStyle;
      }
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

    // Generate the Excel file
    const excelBlob = new Blob(
      [s2ab(XLSX.write(wb, { bookType: "xlsx", type: "binary" }))],
      {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }
    );

    // Create a downloadable link
    const url = URL.createObjectURL(excelBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.xlsx`;
    link.click();

    // Clean up the object URL
    URL.revokeObjectURL(url);
  }
};

// Convert string to ArrayBuffer
const s2ab = (s) => {
  const buf = new ArrayBuffer(s.length);
  const view = new Uint8Array(buf);
  for (let i = 0; i < s.length; i++) {
    view[i] = s.charCodeAt(i) & 0xff;
  }
  return buf;
};
