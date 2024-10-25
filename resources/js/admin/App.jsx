import React from "react";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import DefaultLayout from "./layout/DefaultLayout";
import Product from "./product-list/Product";
import ProductAdd from "./product-list/ProductAdd";


function App() {
    return (
        <DefaultLayout>
            <Routes>
                <Route path="/admin" element={<>acb</>} />
                <Route path="/admin/productList" element={<Product/>} />
                <Route path="/admin/product/Add" element={<ProductAdd/>} />
                               
            </Routes>
        </DefaultLayout>
    );
}

export default App;
