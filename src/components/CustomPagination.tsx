import styled from "@emotion/styled";
import { Pagination } from "@mui/material";

export const CustomPagination = styled(Pagination)({
  '& .MuiPaginationItem-root': {
    border: '1px solid #fff',
    color: '#fff',
  },
  '& .Mui-selected': {
    backgroundColor: '#fff',
    color: '#000',
  }
})