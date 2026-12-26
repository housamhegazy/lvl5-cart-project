import { useState } from "react";
import { useParams } from "react-router";
import { useGetOneProductQuery } from "../../Redux/productsApi";
import {
  Box,
  Button,
  Card,
  CardMedia,
  Skeleton,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { Remove, Add, AddShoppingCart } from "@mui/icons-material";
import {
  AddToCart,
  decreaseProduct,
  increaseProduct,
} from "../../Redux/CartSlice";
import { useDispatch, useSelector } from "react-redux";
import { optimizeCloudinaryImage } from "../../utils/cloudinary";

const ProductDetails = () => {
  const theme = useTheme();
  const { id } = useParams();
  const { data, error, isLoading } = useGetOneProductQuery(id);
  // @ts-ignore
  const { selectedProducts } = useSelector((state) => state.carttt);
  const [cardImgIndex, setCardImgIndex] = useState(0);
  const dispatch = useDispatch();
  const dataQuantity = () => {
    const product = selectedProducts.find((item) => {
      return item.id == id;
    });
    return product ? product.Quantity : 0;
  };

  if (isLoading) {
    return (
      <Container sx={{ py: 4, width: "100%" }} aria-busy="true" aria-label="Loading product">
        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          <Grid>
            <Skeleton
              variant="rectangular"
              sx={{ width: { xs: 300, sm: 450 }, height: 600, maxWidth: "100%" }}
            />
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} variant="rectangular" width={80} height={80} />
              ))}
            </Stack>
          </Grid>
          <Grid>
            <Box sx={{ p: { xs: 0, md: 2 }, width: { xs: 300, sm: 360 } }}>
              <Skeleton variant="text" height={32} />
              <Skeleton variant="text" width="40%" height={40} sx={{ my: 2 }} />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="70%" />
              <Skeleton variant="rounded" width="100%" height={48} sx={{ mt: 3 }} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }
  if (error) {
    return <div>error during fetch products</div>;
  }
  if (data) {
    return (
      <Container sx={{ py: 4, width: "100%" }}>
        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          {/* قسم الصور */}
          <Grid>
            <Card raised>
              <CardMedia
                component="img"
                height="600px"
                image={optimizeCloudinaryImage(data.imageLink[cardImgIndex])}
                loading="lazy"
                decoding="async"
                alt={data.name}
              />
            </Card>
            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
              {data.imageLink.map((img, index) => (
                <Box
                  key={index}
                  sx={{
                    width: "80px",
                    height: "80px",
                    // border: mainImage === img ? `2px solid ${theme.palette.primary.main}` : '1px solid #ccc',
                    cursor: "pointer",
                    overflow: "hidden",
                    "&:hover": {
                      borderColor: theme.palette.primary.main,
                    },
                  }}
                >
                  <img
                    onClick={() => {
                      setCardImgIndex(index);
                    }}
                    src={optimizeCloudinaryImage(img, 200)}
                    loading="lazy"
                    decoding="async"
                    alt={`Thumbnail ${index + 1}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* قسم التفاصيل */}
          <Grid>
            <Box
              sx={{
                p: {
                  xs: 0,
                  md: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                },
              }}
            >
              <Typography variant="h6" component="p" gutterBottom>
                {data.productName}
              </Typography>
              <Typography variant="h5" sx={{ my: 2 }}>
                ${data.price}
              </Typography>
              {/* total price  */}
              {dataQuantity() > 0 && (
                <Typography component={"p"} sx={{ my: 2 }}>
                  Total for {dataQuantity()}{" "}
                  {dataQuantity() > 1 ? "products" : "product"} = $
                  {data.price * dataQuantity()}
                </Typography>
              )}

              <Typography variant="body1" color="text.secondary" paragraph>
                {data.description}
              </Typography>

              {/* أزرار الكمية والإضافة */}
              {dataQuantity() > 0 ? (
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ mt: 3 }}
                >
                  <IconButton
                    onClick={() => {
                      dispatch(decreaseProduct(data));
                    }}
                    aria-label="decrease quantity"
                  >
                    <Remove />
                  </IconButton>
                  <Typography variant="h6">{dataQuantity()}</Typography>
                  <IconButton
                    onClick={() => {
                      dispatch(increaseProduct(data));
                    }}
                    aria-label="increase quantity"
                  >
                    <Add />
                  </IconButton>
                </Stack>
              ) : (
                <Button
                  onClick={() => {
                    dispatch(AddToCart(data));
                  }}
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  sx={{ mt: 3, py: 1.5, width: "100%", maxWidth: "300px" }}
                  // onClick={() => alert(`Added ${5} of ${data.name} to cart`)}
                >
                  Add to Cart
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  // return(
  //   <div>hello</div>
  // )
};

export default ProductDetails;
