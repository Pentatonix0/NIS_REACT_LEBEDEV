import { baseApi } from '@/shared/api/baseApi';
import type { Product, ProductListParams, ProductsResponse } from '@/entities/product/model/types';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductListParams>({
      query: ({ search, limit, skip }) => {
        if (search.trim()) {
          return {
            url: '/products/search',
            params: { q: search.trim(), limit, skip },
          };
        }

        return {
          url: '/products',
          params: { limit, skip },
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.products.map((product) => ({ type: 'Product' as const, id: product.id })),
              { type: 'Products' as const, id: 'LIST' },
            ]
          : [{ type: 'Products', id: 'LIST' }],
    }),
    getProductById: builder.query<Product, number>({
      query: (id) => `/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
  }),
  overrideExisting: false,
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productsApi;
