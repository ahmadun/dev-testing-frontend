import React, { useState } from "react";
import {
  Box,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button
} from "@mui/material";
import { Add } from "@mui/icons-material";
import { Breadcrumb, SimpleCard } from "app/components";
import BookFormDialog from "./components/BookFormDialog";
import { useBooks } from "app/hooks/useBooks";
import { useMutation } from "@tanstack/react-query";
import { addBooks } from "/src/api";

// STYLED COMPONENTS
const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" }
  }
}));

export default function BookList() {
  const { data: booksData = [] } = useBooks();
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleDialogOpen = () => {
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  const saveData = useMutation({
    mutationFn: addBooks,
    onSuccess: async (data) => {},
    onError: async (error) => {
      console.log(error);
    }
  });

  const handleAddBook = (newBook) => {
    console.log(newBook);
    saveData.mutate(newBook);

    // setBooksData((prevBooks) => [...prevBooks, newBook]);
  };
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "Library", path: "/material" }, { name: "Books" }]} />
      </Box>

      <SimpleCard title="Books List">
        <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
          <Button variant="contained" startIcon={<Add />} onClick={handleDialogOpen}>
            Add Book
          </Button>
        </Box>

        <Box width="100%" overflow="auto">
          <TableContainer sx={{ maxHeight: 440 }}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Title</TableCell>
                  <TableCell>Description</TableCell>
                  <TableCell>Author</TableCell>
                  <TableCell>Category</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {booksData.map((book) => (
                  <TableRow key={book.id} hover>
                    <TableCell>{book.id}</TableCell>
                    <TableCell>{book.title}</TableCell>
                    <TableCell>{book.description}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>{book.category_name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </SimpleCard>

      <BookFormDialog open={dialogOpen} handleClose={handleDialogClose} onSubmit={handleAddBook} />
    </Container>
  );
}
