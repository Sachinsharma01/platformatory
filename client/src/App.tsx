import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Auth0Provider } from "@auth0/auth0-react";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import { auth0Config } from "./config/auth0";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductsSection from "./components/ProductsSection";
import BottomNav from "./components/BottomNav";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CheckoutPage from "./pages/CheckoutPage";
import CheckoutSuccessPage from "./pages/CheckoutSuccessPage";
import StripeSuccessPage from "./pages/StripeSuccessPage";
import StripeCancelPage from "./pages/StripeCancelPage";
import CheckoutDemo from "./components/CheckoutDemo";

function App() {
  return (
    <Auth0Provider
      domain={auth0Config.domain}
      clientId={auth0Config.clientId}
      authorizationParams={{
        redirect_uri: auth0Config.redirectUri,
        audience: auth0Config.audience,
        scope: auth0Config.scope,
      }}
      cacheLocation={auth0Config.cacheLocation}
      useRefreshTokens={auth0Config.useRefreshTokens}
    >
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="app">
              <Header />

              <main className="main-content">
                <Routes>
                  <Route
                    path="/"
                    element={
                      <>
                        <Hero />
                        <ProductsSection />
                      </>
                    }
                  />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route
                    path="/checkout/success"
                    element={<CheckoutSuccessPage />}
                  />
                  <Route path="/success" element={<StripeSuccessPage />} />
                  <Route path="/cancel" element={<StripeCancelPage />} />
                  <Route path="/checkout-demo" element={<CheckoutDemo />} />
                </Routes>
              </main>

              <BottomNav />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </Auth0Provider>
  );
}

export default App;
