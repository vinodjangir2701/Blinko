import { axiosClient } from "@/utils/helper";

///////////////////////////////////////////////////  Category API  //////////////////////////////////////////////////
const getCategory = async (query = {}) => {
   
  const filter = new URLSearchParams();
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      filter.append(key, value)
    }
  })


  try {
    const response = await axiosClient.get(`api/category?${filter.toString()}`);
    return { meta: response.data.meta, categories: response.data.data, response};

  } catch (error) {
    return error.message
  }
}

const getCategoryBySlug = async (slug) => {
  try {
    const response = await axiosClient.get(`api/category/slug/${slug}`);
    if (response.data.success) {
      return { meta: response.data.meta, categorie: response.data.data };
    }

  } catch (error) {
    return error.message
  }
}


///////////////////////////////////////////////////  Brand API  //////////////////////////////////////////////////

const getBrand = async (query = {}) => {
  const filter = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      filter.append(key, value)
    }
  })

  try {
    const response = await axiosClient.get(`api/brand?${filter.toString()}`);      // api/brand?status=true
    return { meta: response.data.meta, brands: response.data.data };

  } catch (error) {
    console.log("fetch error - ", error.message);
  }
}

const getBrandBySlug = async (slug) => {
  try {
    const response = await axiosClient.get(`api/brand/slug/${slug}`);
    if (response.data.success) {
      return { meta: response.data.meta, brands: response.data.data };
    }

  } catch (error) {
    return error.message
  }
}


const deleteSelectedBrand = async (selectedIds) => {

  const paylaod = { selectedIds };

  try {
    const response = await axiosClient.post("/api/brand/delete-selected", paylaod);
    if (response.data.success) {
      return response.data;
    }
  } catch (error) {
    return error.message
  }
};


///////////////////////////////////////////////////  color API  //////////////////////////////////////////////////
const getColor = async (query = {}) => {
  const filter = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      filter.append(key, value)
    }
  })

  try {
    const response = await axiosClient.get(`api/color?${filter.toString()}`);
    return { meta: response.data.meta, colors: response.data.data };

  } catch (error) {
    console.log("fetch error - ", error.message);
  }
}

const getColorBySlug = async (slug) => {
  try {
    const response = await axiosClient.get(`api/color/slug/${slug}`);
    if (response.data.success) {
      return { meta: response.data.meta, colors: response.data.data };
    }

  } catch (error) {
    return error.message
  }
}
///////////////////////////////////////////////////  product API  //////////////////////////////////////////////////

const getProduct = async (query = {}) => {
  const filter = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      filter.append(key, value)
    }
  })

  try {
    const response = await axiosClient.get(`api/product?${filter.toString()}`);
    return { meta: response.data.meta, products: response.data.data };

  } catch (error) {
    console.log("fetch error - ", error.message);
  }
}

const getProductBySlug = async (slug) => {
  try {
    const response = await axiosClient.get(`api/product/slug/${slug}`);
    if (response.data.success) {
      return { meta: response.data.meta, product: response.data.data };
    }

  } catch (error) {
    return error.message
  }
}

const getProductById = async (id) => {
  try {
    const response = await axiosClient.get(`api/product/${id}`);
    if (response.data.success) {
      return { meta: response.data.meta, products: response.data.data };
    }

  } catch (error) {
    return error.message
  }
}

const logout = async () => {
  try {
    const response = await axiosClient.post("api/auth/logout");
    return response.data;
  } catch (e) {
    console.log(e.response?.status, e.response?.data || e.message);
    return { user: null };
  }
};
 


export { getCategory, getCategoryBySlug, getBrand, getColor, getProduct, getBrandBySlug, getColorBySlug, getProductBySlug, getProductById, deleteSelectedBrand, logout} 