import { Add, Delete, Remove } from "@mui/icons-material";
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Stack,
  useTheme,
  Badge,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  decreaseProduct,
  deleteProduct,
  increaseProduct,
} from "../../Redux/CartSlice";
import { useNavigate } from "react-router";

const Cart = () => {
  const theme = useTheme();
  // @ts-ignore
  const { selectedProducts } = useSelector((state) => state.carttt);

  const totalPrice = () => {
    const total = selectedProducts.reduce((accumulator, currentItem) => {
      return accumulator + currentItem.Quantity * currentItem.price;
    }, 0);
    return total;
  };
  const dispatch = useDispatch();
  const navigate = useNavigate()
  return (
    <Box
      sx={{
        p: { xs: 0, md: 2 },
        m: "0 auto",
        width: { xs: "100%", md: "90%", lg: "800px" },
        textAlign: "center",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Shopping Cart
      </Typography>
      {selectedProducts.length < 1 && (
        <Paper sx={{ p: 2 }}>Your cart is currently empty.</Paper>
      )}

      {selectedProducts.map((product) => {
        const { imageLink, price, id, Quantity } = product;
        return (
          <Paper
            key={id}
            sx={{
              mt: 2,
              height: "120px",
              backgroundColor:
                theme.palette.mode == "dark"
                  ? theme.palette.common.white
                  : theme.palette.primary.light,
            }}
          >
            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              alignItems={"center"}
              sx={{ mt: 2 }}
              width={"100%"}
              height={`100%`}
              color={theme.palette.getContrastText(theme.palette.primary.main)}
            >
              <IconButton
                onClick={() => {
                  dispatch(deleteProduct(product));
                }}
                aria-label="delete"
                size="large"
              >
                <Delete fontSize="inherit" color="error" />
              </IconButton>

              <Typography
                component={"p"}
                sx={{
                  fontSize: { xs: "12px", sm: "14px", md: "18px" },
                  color: theme.palette.getContrastText(
                    theme.palette.common.white
                  ),
                }}
              >
                {price * Quantity} $
              </Typography>

              <Stack sx={{ alignItems: "center" }} direction="row" spacing={2}>
                <IconButton
                  onClick={() => {
                    dispatch(increaseProduct(product));
                  }}
                  aria-label=""
                >
                  <Add
                    sx={{
                      color: theme.palette.getContrastText(
                        theme.palette.common.white
                      ),
                    }}
                  />
                </IconButton>
                {/* <Typography variant="h6" sx={{backgroundColor:theme.palette.text.secondary,borderRadius:"50%",width:"20px",height:"20px",fontSize:"12px"}}>1</Typography> */}
                <Badge badgeContent={Quantity} color="primary" />
                <IconButton
                  onClick={() => {
                    dispatch(decreaseProduct(product));
                  }}
                  aria-label=""
                >
                  <Remove
                    sx={{
                      color: theme.palette.getContrastText(
                        theme.palette.common.white
                      ),
                    }}
                  />
                </IconButton>
              </Stack>
              <Box sx={{ height: "100%", display: "flex", padding: "4px" }}>
                <img
                onClick={()=>{
                  navigate(`/productdetails/${id}`)
                }}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "cover",
                    cursor:"pointer"
                  }}
                  src={imageLink[0]}
                  alt="Cart"
                />
              </Box>
            </Stack>
          </Paper>
        );
      })}
      {totalPrice() > 0 && (
        <Paper sx={{ p: 2, mt: 5 }}>total {totalPrice()} $ </Paper>
      )}
    </Box>
  );
};

export default Cart;
