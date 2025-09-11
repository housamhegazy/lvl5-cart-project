import Typography from "@mui/material/Typography";
import { Badge, Box, Button, IconButton, Paper, Stack } from "@mui/material";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { Add, Remove } from "@mui/icons-material";
import { useGetproductsByNameQuery } from "../../Redux/productsApi";
import CircularProgress from "@mui/material/CircularProgress";
import "./Home.css";
import { useDispatch, useSelector } from "react-redux";
import { AddToCart, decreaseProduct,increaseProduct } from "../../Redux/CartSlice";
import { useNavigate } from "react-router";

const Home = () => {
  const { data, error, isLoading } = useGetproductsByNameQuery();
  const {selectedProducts } = useSelector(
    // @ts-ignore
    (state) => state.carttt
  );
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const productQuantity = (itemApi)=>{
    const myProduct = selectedProducts.find((item)=>{
      return item.id === itemApi.id;
    })
    return myProduct ? myProduct.Quantity : 0
  }

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress sx={{ color: "white" }} />
      </Box>
    );
  }
  if (error) {
    return <div>error during fetch products</div>;
  }
  if (data) {
    return (
      <Stack
        className="home"
        direction={"row"}
        flexWrap={"wrap"}
        gap={4}
        justifyContent={"center"}
      >
        {data.map((product) => {
          const { imageLink, price, description, id } = product;
          return (
            <Card
              className="card"
              key={id}
              sx={{ maxWidth: { xs: 200, md: 250, lg: 345} }}
              
            >
              {/* product image  */}
              <CardMedia
              onClick = {()=>{
                navigate(`/productdetails/${id}`)
              }}
                component="img"
                height="360"
                image={imageLink[0]}
                alt="Paella dish"
                sx={{cursor:"pointer" }}
              />
              {/* product details  */}
              <CardContent>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {description}
                </Typography>
              </CardContent>

              {/* product price and add to cart btns  */}
              <CardActions disableSpacing>
                <Stack
                  direction={"row"}
                  sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  {productQuantity(product) > 0 ? (
                    <Stack
                      sx={{ alignItems: "center" }}
                      direction="row"
                      spacing={0}
                    >
                      <IconButton
                        onClick={() => {
                          dispatch(increaseProduct(product));
                        }}
                        aria-label=""
                      >
                        <Add />
                      </IconButton>
                      <Badge sx={{mx:1}} badgeContent={productQuantity(product)} color="primary" />
                      <IconButton
                        onClick={() => {
                          dispatch(decreaseProduct(product));
                        }}
                        aria-label=""
                      >
                        <Remove />
                      </IconButton>
                    </Stack>
                  ) : (
                    <Button
                      onClick={() => {
                        dispatch(AddToCart(product));
                      }}
                      variant="contained"
                    >
                      Add to Cart
                    </Button>
                  )}

                  <Typography
                    sx={{ paddingRight: "10px" }}
                    variant="body1"
                    color="inherit"
                  >
                    {price} $
                  </Typography>
                </Stack>
              </CardActions>
            </Card>
          );
        })}
      </Stack>
    );
  }
};

export default Home;
