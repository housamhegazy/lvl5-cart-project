import Typography from "@mui/material/Typography";
import { Badge, Button, IconButton, Paper, Stack } from "@mui/material";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import { Add, Remove } from "@mui/icons-material";
import { useGetproductsByNameQuery } from "../../Redux/productsApi";
import Skeleton from "@mui/material/Skeleton";
import { useEffect, useState } from "react";
import { optimizeCloudinaryImage } from "../../utils/cloudinary";
import "./Home.css";
import { useDispatch, useSelector } from "react-redux";
import { AddToCart, decreaseProduct,increaseProduct } from "../../Redux/CartSlice";
import { useNavigate } from "react-router";

const PRODUCTS_CACHE_KEY = "products-cache-v1";

const readCachedProducts = () => {
  try {
    const cached = JSON.parse(localStorage.getItem(PRODUCTS_CACHE_KEY));
    return Array.isArray(cached) && cached.length > 0 ? cached : null;
  } catch {
    return null;
  }
};

const Home = () => {
  // Render the last fetched list instantly (if any) while the query
  // refetches in the background and updates it.
  const [cachedProducts] = useState(readCachedProducts);
  const { data, error, isLoading } = useGetproductsByNameQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (Array.isArray(data) && data.length > 0) {
      try {
        localStorage.setItem(PRODUCTS_CACHE_KEY, JSON.stringify(data));
      } catch {
        // Storage full/unavailable: the live data still renders.
      }
    }
  }, [data]);

  const products = data ?? cachedProducts;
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

  if (isLoading && !products) {
    return (
      <Stack
        className="home"
        direction={"row"}
        flexWrap={"wrap"}
        gap={4}
        justifyContent={"center"}
        aria-busy="true"
        aria-label="Loading products"
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <Card
            className="card"
            key={index}
            sx={{ width: { xs: 200, md: 250, lg: 345 } }}
          >
            <Skeleton variant="rectangular" height={360} />
            <CardContent>
              <Skeleton variant="text" />
              <Skeleton variant="text" width="60%" />
            </CardContent>
            <CardActions>
              <Skeleton variant="rounded" width={110} height={36} />
              <Skeleton variant="text" width={50} sx={{ ml: "auto" }} />
            </CardActions>
          </Card>
        ))}
      </Stack>
    );
  }
  if (error && !products) {
    return <div>error during fetch products</div>;
  }
  if (products) {
    return (
      <Stack
        className="home"
        direction={"row"}
        flexWrap={"wrap"}
        gap={4}
        justifyContent={"center"}
      >
        {products.map((product) => {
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
                image={optimizeCloudinaryImage(imageLink?.[0])}
                loading="lazy"
                decoding="async"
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
