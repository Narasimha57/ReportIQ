import yup from "yup";

const schemas = {
  createIPOSchema: yup.object({
    body: yup.object({
      companyName: yup
        .string()
        .required("Company name is required")
        .trim()
        .min(2, "Company name must be at least 2 characters"),
      
      category: yup
        .string()
        .required("Category is required")
        .oneOf(["Mainline", "SME", "Others"], "Invalid category"),
      
      type: yup
        .string()
        .required("Type is required")
        .oneOf(["IPO-upcoming", "IPO-ongoing", "IPO-closed"], "Invalid type"),
      
      openDate: yup
        .date()
        .required("Open date is required")
        .typeError("Open date must be a valid date"),
      
      closeDate: yup
        .date()
        .required("Close date is required")
        .typeError("Close date must be a valid date")
        .min(yup.ref('openDate'), "Close date must be after open date"),
      
      details: yup
        .string()
        .required("Details are required")
        .trim()
        .min(10, "Details must be at least 10 characters"),
    }),
  }),

  updateIPOSchema: yup.object({
    body: yup.object({
      companyName: yup
        .string()
        .trim()
        .min(2, "Company name must be at least 2 characters"),
      
      category: yup
        .string()
        .oneOf(["Mainline", "SME", "Others"], "Invalid category"),
      
      type: yup
        .string()
        .oneOf(["IPO-upcoming", "IPO-ongoing", "IPO-closed"], "Invalid type"),
      
      openDate: yup
        .date()
        .typeError("Open date must be a valid date"),
      
      closeDate: yup
        .date()
        .typeError("Close date must be a valid date")
        .when('openDate', (openDate, schema) => {
          return openDate ? schema.min(openDate, "Close date must be after open date") : schema;
        }),
      
      details: yup
        .string()
        .trim()
        .min(10, "Details must be at least 10 characters"),
    }),
  }),

  getIPOByIdSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("IPO ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid IPO ID format"),
    }),
  }),

  deleteIPOSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("IPO ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid IPO ID format"),
    }),
  }),
};

export default schemas;
