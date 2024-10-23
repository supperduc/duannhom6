import React from "react";
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import DefaultLayout from "./layout/DefaultLayout";
import Product from "./product-list/Product";

function App() {
    return (
        <DefaultLayout>
            <Routes>
                <Route path="/" element={<>acb</>} />
                <Route path="/productList" element={<Product></Product>} />
            </Routes>
        </DefaultLayout>
    );
}

export default App;
