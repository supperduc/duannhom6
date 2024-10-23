import React from "react";

function Product() {
    return (
        <div class="row mb-9 align-items-center justify-content-between">
            <div class="col-md-6 mb-8 mb-md-0">
                <h2 class="fs-4 mb-0">Product List</h2>
                <p>Lorem ipsum dolor sit amet.</p>
            </div>
            <div class="col-md-6 d-flex flex-wrap justify-content-md-end">
                <a
                    href="#"
                    class="btn btn-outline-primary btn-hover-bg-primary me-4"
                >
                    Export
                </a>
                <a
                    href="#"
                    class="btn btn-outline-primary btn-hover-bg-primary me-4"
                >
                    Import
                </a>
                <a href="#" class="btn btn-primary">
                    Create new
                </a>
            </div>
        </div>
    );
}

export default Product;
