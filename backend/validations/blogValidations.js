import yup from "yup";

const schemas = {
  createBlogSchema: yup.object({
    body: yup.object({
      type : yup.string().required("Type is required"),
      title: yup
        .string()
        .required("Title is required")
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(200, "Title must not exceed 200 characters"),
      
      description: yup
        .string()
        .required("Description is required")
        .trim()
        .min(10, "Description must be at least 10 characters")
        .max(500, "Description must not exceed 500 characters"),
      
      content: yup
        .string()
        .required("Content is required")
        .min(50, "Content must be at least 50 characters"),
      
      thumbnailUrl: yup
        .string()
        .required("Thumbnail URL is required"),
    }),
  }),

  updateBlogSchema: yup.object({
    body: yup.object({
      title: yup
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(200, "Title must not exceed 200 characters"),
      
      description: yup
        .string()
        .trim()
        .min(10, "Description must be at least 10 characters")
        .max(500, "Description must not exceed 500 characters"),
      
      content: yup
        .string()
        .min(50, "Content must be at least 50 characters"),
      
      thumbnailUrl: yup
        .string()
        .url("Thumbnail URL must be a valid URL"),
      
      author_id: yup
        .string()
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid author ID format"),
    }),
  }),

  getBlogByIdSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("Blog ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid blog ID format"),
    }),
  }),

  deleteBlogSchema: yup.object({
    params: yup.object({
      id: yup
        .string()
        .required("Blog ID is required")
        .matches(/^[0-9a-fA-F]{24}$/, "Invalid blog ID format"),
    }),
  }),
};

export default schemas;
