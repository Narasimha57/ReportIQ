import httpStatus from "http-status";

const validate = (schema) => async (req, res, next) => {
  try {
    await schema.validate(
      {
        body: req.body,
        query: req.query,
        params: req.params,
      },
      { abortEarly: false }
    );
    return next();
  } catch (error) {
    if (error.name === "ValidationError") {
      const errors = error.inner.map((err) => ({
        field: err.path,
        message: err.message,
      }));

      return res.status(httpStatus.BAD_REQUEST).json({
        success: false,
        message: "Validation Error",
        errors,
      });
    }
    return next(error);
  }
};

export default validate;
