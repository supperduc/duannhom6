import { setNotification } from "@/js/redux/notification"; // Đường dẫn chính xác
import { Input, Pagination, Skeleton } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import AllProductSideBar from "./AllProductSideBar";
import { Image } from "antd";

function AllProduct() {
    const nav = useNavigate();
    const dispatch = useDispatch();
    const [search, setSearch] = useState("");
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState();
    const [loading, setLoading] = useState(false);
    const [priceRange, setPriceRange] = useState({ min: 0, max: 10000000 });
    const [color, setColor] = useState("");
    const [page, setPage] = useState({
        current: 1,
        total: 1,
    });

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const fetchProducts = async (searchParams, search) => {
        try {
            setLoading(true);
            const queryParams = [];
            if (search) queryParams.push(`key=${search}`);
            if (searchParams.get("category"))
                queryParams.push(`category_id=${searchParams.get("category")}`);
            if (searchParams.get("brand"))
                queryParams.push(`brand_id=${searchParams.get("brand")}`);
            if (searchParams.get("status"))
                queryParams.push(`status=${searchParams.get("status")}`);
            if (color != "") queryParams.push(`color=${color}`);
            queryParams.push(`price_min=${priceRange.min}`);
            queryParams.push(`price_max=${priceRange.max}`);

            const queryString =
                queryParams.length > 0 ? `?${queryParams.join("&")}` : "";
            const { data } = await axios.get(
                `/api/products${queryString}&page=${page.current}`
            );
            setPage({ current: data.current_page, total: data.last_page });
            // const filteredProducts = data.data
            //   .map(product => {
            //     // Lọc các variant có stock > 0
            //     const filteredVariants = product.variants.filter(variant => variant.stock > 0);

            //     // Nếu còn variant nào thì giữ lại sản phẩm, ngược lại ẩn sản phẩm
            //     if (filteredVariants.length > 0) {
            //       return {
            //         ...product,
            //         variants: filteredVariants
            //       };
            //     }
            //     return null; // Trả về null nếu sản phẩm không còn variant nào
            //   })
            //   .filter(product => product !== null);

            setProducts(data.data);
        } catch (error) {
            console.log(error);
            dispatch(
                setNotification({
                    type: "error",
                    message: "Có lỗi xảy ra",
                    description: "Không thể tải sản phẩm. Vui lòng thử lại.",
                    placement: "topRight",
                })
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => {
            fetchProducts(searchParams, search);
        }, 300);

        return () => clearTimeout(timeout);
    }, [searchParams, search, priceRange, color]);

    useEffect(() => {
        fetchProducts(searchParams, search);
    }, [page.current]); // Gọi lại API khi page.current thay đổi

    return (
        <>
            <section className="page-title z-index-2 position-relative">
                <div className="bg-body-secondary">
                    <div className="container">
                        <nav className="py-4 lh-30px" aria-label="breadcrumb">
                            <ol className="breadcrumb justify-content-center py-1">
                                <li className="breadcrumb-item">
                                    <span
                                        role="button"
                                        onClick={() => nav("/")}
                                    >
                                        Trang chủ
                                    </span>
                                </li>
                                <li
                                    className="breadcrumb-item active"
                                    role="button"
                                    aria-current="page"
                                >
                                    Tất cả sản phẩm
                                </li>
                            </ol>
                        </nav>
                    </div>
                </div>
                <div className="text-center py-13">
                    <div className="container">
                        <h2 className="mb-0">Tất cả sản phẩm</h2>
                    </div>
                </div>
            </section>
            <section className="container container-xxl">
                <div className="tool-bar mb-11 align-items-center justify-content-between d-lg-flex">
                    <div className="tool-bar-left mb-6 mb-lg-0 fs-18px">
                        Có tổng cộng{" "}
                        <span className="text-body-emphasis fw-semibold">
                            {products?.length}
                        </span>{" "}
                        sản phẩm phù hợp với bạn
                    </div>
                    <div className="tool-bar-right align-items-center d-flex ">
                        <ul className="list-unstyled d-flex align-items-center list-inline me-lg-7 me-0 mb-0 ">
                            <li className="list-inline-item me-7">
                                <a className="fs-32px text-body-emphasis-hovertext-body-emphasis cursor-pointer">
                                    <svg className="icon icon-squares-four">
                                        <use xlinkHref="#icon-squares-four" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                        <ul className="list-unstyled d-flex align-items-center list-inline mb-0 ms-auto">
                            <li className="list-inline-item me-0">
                                <Input
                                    size="large"
                                    placeholder="Tìm kiếm theo tên sản phẩm"
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                />
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
            <div className="container container-xxl pb-16 pb-lg-18">
                <div className="row">
                    <div className="col-lg-9 order-lg-1">
                        {loading ? (
                            <Skeleton active />
                        ) : (
                            <div className="row gy-11">
                                {products?.map((product) => (
                                    <div
                                        key={product?.id}
                                        className="col-sm-6 col-lg-4 col-xl-3"
                                    >
                                        <div className="card card-product grid-2 bg-transparent border-0">
                                            <figure className="card-img-top position-relative mb-7 overflow-hidden">
                                                <span
                                                    role="button"
                                                    onClick={() =>
                                                        nav(
                                                            `/product/${product?.id}`
                                                        )
                                                    }
                                                    className="hover-zoom-in d-block"
                                                    title={product?.name}
                                                >
                                                    {Array.isArray(
                                                        product?.image
                                                    ) &&
                                                        product.image.length >
                                                            0 && (
                                                            <Image
                                                                loading="lazy"
                                                                preview={false}
                                                                src={`/storage/${product.image[0]}`}
                                                                className="lazy-image"
                                                                alt="Product Image"
                                                                style={{
                                                                    width: "330px",
                                                                    height: "330px",
                                                                    objectFit:
                                                                        "cover",
                                                                }}
                                                            />
                                                        )}
                                                </span>
                                            </figure>
                                            <div className="card-body text-center p-0">
                                                <span className="d-flex align-items-center price text-body-emphasis fw-bold justify-content-center mb-3 fs-6">
                                                    <ins className="text-decoration-none">
                                                        {Number(
                                                            product?.price
                                                        ).toLocaleString()}{" "}
                                                        đ
                                                    </ins>
                                                </span>
                                                <h4 className="product-title card-title text-primary-hover text-body-emphasis fs-15px fw-500 mb-3">
                                                    <span
                                                        className="text-decoration-none text-reset"
                                                        role="button"
                                                        onClick={() =>
                                                            nav(
                                                                `/product/${product?.id}`
                                                            )
                                                        }
                                                    >
                                                        {product?.name}
                                                    </span>
                                                </h4>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                        <Pagination
                            align="center"
                            current={page.current}
                            pageSize={12}
                            showSizeChanger={false}
                            total={Number(page.total) * 12}
                            style={{ marginTop: 50 }}
                            onChange={(value) =>
                                setPage((prev) => ({ ...prev, current: value }))
                            }
                        />
                    </div>
                    <AllProductSideBar
                        searchParams={searchParams}
                        setSearchParams={setSearchParams}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        color={color}
                        setColor={setColor}
                    />
                </div>
            </div>
        </>
    );
}

export default AllProduct;
