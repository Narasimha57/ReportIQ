import yup from "yup";

const schemas = {
  createEventSchema: yup.object({
    body: yup.object({
      eventTitle: yup
        .string()
        .required("Event title is required")
        .trim()
        .min(3, "Event title must be at least 3 characters")
        .max(200, "Event title must not exceed 200 characters"),
      
      companyName: yup
        .string()
        .required("Company name is required")
        .trim()
        .min(2, "Company name must be at least 2 characters"),
      
      companyLogo: yup
        .string()
        .optional(),
      
      eventType: yup
        .string()
        .required("Event type is required"),
      
      eventDate: yup
        .date()
        .required("Event date is required")
        .typeError("Event date must be a valid date"),
      
      description: yup
        .string()
        .required("Description is required")
        .trim()
        .min(10, "Description must be at least 10 characters"),
      
      content: yup
        .string()
        .optional(),
    }),
  }),

  updateEventSchema: yup.object({
    body: yup.object({
      eventTitle: yup
        .string()
        .trim()
        .min(3, "Event title must be at least 3 characters")
        .max(200, "Event title must not exceed 200 characters"),
      
      companyName: yup
        .string()
        .trim()
        .min(2, "Company name must be at least 2 characters"),
      
      companyLogo: yup
        .string()
        .optional(),
      
      eventType: yup
        .string(),
      
      eventDate: yup
        .date()
        .typeError("Event date must be a valid date"),
      
      description: yup
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters"),
      
      content: yup
        .string()
        .optional(),
    }),
  }),

  getEventByIdSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("Event ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid event ID format"),
    }),
  }),

  deleteEventSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("Event ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid event ID format"),
    }),
  }),
};

export default schemas;
