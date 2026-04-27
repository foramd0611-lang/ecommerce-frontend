const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const request = async (path, options = {}) => {
    const { headers: customHeaders = {}, ...restOptions } = options

    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...restOptions,
        headers: {
            'Content-Type': 'application/json',
            ...customHeaders,
        },
        credentials: 'include',
    })

    const data = await response.json().catch(() => ({}))
    if (!response.ok) {
        throw new Error(data.message || 'Request failed. Please try again.')
    }
    return data
}

export const api = {
    signup: ({ name, email, password }) =>
        request('/users/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password }),
        }),
    login: ({ email, password }) =>
        request('/users/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }),
    fetchProducts: () => request('/shop/products'),
    createProduct: ({ token, product }) =>
        request('/shop/admin/products', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ product }),
        }),
    logout: () =>
        request('/users/logout', {
            method: 'DELETE',
        }),
    fetchProfile: (token) =>
        request('/users/profile', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }),
    placeOrder: ({ token, items, shippingAddress, paymentMethod }) =>
        request('/shop/orders', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ items, shippingAddress, paymentMethod }),
        }),
    fetchUserOrders: ({ token, userId }) =>
        request(`/shop/users/${userId}/orders`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }),
    fetchAdminOrders: ({ token }) =>
        request('/shop/admin/orders', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }),
    updateAdminOrderStatus: ({ token, orderId, status }) =>
        request(`/shop/admin/orders/${orderId}`, {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status }),
        }),
}
