import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  TextField,
  Box
} from "@mui/material";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";

// Validation schema using Yup
const bookValidationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be less than 100 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must be less than 500 characters"),
  author: Yup.string()
    .required("Author is required")
    .min(2, "Author name must be at least 2 characters")
    .max(50, "Author name must be less than 50 characters"),
  category_name: Yup.string()
    .required("Category is required")
    .min(2, "Category must be at least 2 characters")
    .max(30, "Category must be less than 30 characters")
});

// Initial form values
const initialValues = {
  title: "",
  description: "",
  author: "",
  category_name: ""
};

export default function BookFormDialog({ open, handleClose, onSubmit }) {
  const handleFormSubmit = (values, { setSubmitting, resetForm }) => {
    // Simulate API call delay
    setTimeout(() => {
      // Generate a mock ID (in real app, this would come from backend)
      const bookData = {
        id: Date.now(), // Simple ID generation for demo
        ...values
      };

      // Call the parent component's onSubmit function
      onSubmit(bookData);

      // Reset form and close dialog
      resetForm();
      setSubmitting(false);
      handleClose();
    }, 1000);
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add New Book</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Please fill in the book details below. All fields are required.
        </DialogContentText>

        <Formik
          initialValues={initialValues}
          validationSchema={bookValidationSchema}
          onSubmit={handleFormSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form id="book-form">
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
                <Field
                  as={TextField}
                  name="title"
                  label="Book Title"
                  fullWidth
                  variant="outlined"
                  error={touched.title && !!errors.title}
                  helperText={touched.title && errors.title}
                />

                <Field
                  as={TextField}
                  name="description"
                  label="Description"
                  multiline
                  rows={3}
                  fullWidth
                  variant="outlined"
                  error={touched.description && !!errors.description}
                  helperText={touched.description && errors.description}
                />

                <Field
                  as={TextField}
                  name="author"
                  label="Author"
                  fullWidth
                  variant="outlined"
                  error={touched.author && !!errors.author}
                  helperText={touched.author && errors.author}
                />

                <Field
                  as={TextField}
                  name="category_name"
                  label="Category"
                  fullWidth
                  variant="outlined"
                  error={touched.category_name && !!errors.category_name}
                  helperText={touched.category_name && errors.category_name}
                />
              </Box>
            </Form>
          )}
        </Formik>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={false}>
          Cancel
        </Button>
        <Button type="submit" form="book-form" variant="contained" disabled={false}>
          Add Book
        </Button>
      </DialogActions>
    </Dialog>
  );
}
