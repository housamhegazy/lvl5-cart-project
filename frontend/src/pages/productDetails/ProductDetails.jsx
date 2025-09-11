import { useState } from "react";
import { useParams } from "react-router";
import { useGetOneProductQuery } from "../../Redux/productsApi";
import "./ProductDetails.css";
import {
  Box,
  Button,
  Card,
  CardMedia,
  CircularProgress,
  Container,
  Grid,
  IconButton,
  Paper,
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
  // zoom in states
  const [isZoomed, setIsZoomed] = useState(false);
  const [position, setPosition] = useState({ x: "50%", y: "50%" }); // حالة جديدة لتخزين إحداثيات الماوس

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

  // hover zoom functions
  const handleMouseMove = (e) => {
    // احسب موضع الماوس بالنسبة للصورة
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setPosition({ x: `${x}%`, y: `${y}%` });
  };
  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  if (error) {
    return <div>error during fetch products</div>;
  }
  if (data) {
    return (
      <Container sx={{ py: 4, width: "100%" }}>
        <Grid
          container
          spacing={4}
          sx={{
            justifyContent: "center",
            flexDirection: { lg: "row" },
            flexWrap: { lg: "nowrap" },
            alignItems: "center",
          }}
        >
          {/* قسم الصور */}
          <Grid sx={{ width: "75%" }}>
            <Card
              raised
              // to zoom in photo
              className="image-container"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove} // أضف هذا الحدث الجديد
            >
              <CardMedia
                component="img"
                sx={{ height: { md: "600px" ,transformOrigin: `${position.x} ${position.y}` } }}
                image={data.imageLink[cardImgIndex]}
                alt={data.name}
                //zoom in class
                className={`product-image ${isZoomed ? "zoomed" : ""}`}
              
              />
            </Card>
            <Stack
              direction="row"
              spacing={2}
              sx={{ mt: 2, justifyContent: "center" }}
            >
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
                    src={img}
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
              <Typography variant="h4" component="h4" gutterBottom>
                {data.productName}
              </Typography>
              <Typography variant="h5" sx={{ my: 2 }}>
                ${data.price}
              </Typography>
              {/* total price  */}
              {dataQuantity() > 0 && (
                <Paper sx={{ my: 2, p: 2 }}>
                  Total for {dataQuantity()}{" "}
                  {dataQuantity() > 1 ? "products" : "product"} = $
                  {data.price * dataQuantity()}
                </Paper>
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
                  <IconButton sx={{border:theme.palette.mode == "dark"?"2px solid white":"2px solid #242ac3"}} 
                    onClick={() => {
                      dispatch(decreaseProduct(data));
                    }}
                    aria-label="decrease quantity"
                  >
                    <Remove />
                  </IconButton>
                  <Typography variant="h6">{dataQuantity()}</Typography>
                  <IconButton sx={{border:theme.palette.mode == "dark"?"2px solid white":"2px solid #242ac3"}} 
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
                  sx={{
                    mt: 3,
                    py: 1.5,
                    width: "100%",
                    maxWidth: "300px",
                    backgroundColor: theme.palette.primary.light,
                  }}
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
