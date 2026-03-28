import api from './client';

// Auth
export const authApi = {
  login: (data: {username: string; password: string}) => api.post('/auth/login', data),
  register: (data: any) => api.post('/auth/register', data),
  forgotRequest: (data: {email: string}) => api.post('/auth/forgot-password/request', data),
  forgotReset: (data: {email: string; otp: string; newPassword: string}) => api.post('/auth/forgot-password/reset', data),
};

// User
export const userApi = {
  me: () => api.get('/users/me'),
  updateProfile: (formData: FormData) => api.patch('/users/me', formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  changePassword: (data: {currentPassword: string; newPassword: string}) => api.post('/users/change-password', data),
};

// Tours (public)
export const tourApi = {
  list: (params: any) => api.get('/tours', {params}),
  detail: (id: string) => api.get(`/tours/${id}`),
  feedbacks: (tourId: string, page = 0, size = 10) => api.get(`/tours/${tourId}/feedbacks`, {params: {page, size}}),
  createFeedback: (tourId: string, data: {rating: number; comment?: string}) => api.post(`/tours/${tourId}/feedbacks`, data),
};

// Booking
export const bookingApi = {
  create: (data: any) => api.post('/bookings', data),
  myBookings: (params: any) => api.get('/bookings/me', {params}),
  cancel: (bookingId: string, reason?: string) => api.post(`/bookings/${bookingId}/cancel`, reason || null),
};

// Payment
export const paymentApi = {
  creditCard: (data: any) => api.post('/payment/credit-card', data),
};

// Favorites
export const favoriteApi = {
  add: (tourId: string) => api.post(`/favorites/${tourId}`),
  remove: (tourId: string) => api.delete(`/favorites/${tourId}`),
  list: (page = 0, size = 20) => api.get('/favorites', {params: {page, size}}),
};

// Categories (public)
export const categoryApi = {
  list: () => api.get('/categories'),
};

// Provider Tours
export const providerTourApi = {
  list: (params: any) => api.get('/provider/tours', {params}),
  detail: (tourId: string) => api.get(`/provider/tours/${tourId}`),
  create: (formData: FormData) => api.post('/provider/tours', formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  update: (tourId: string, formData: FormData) => api.patch(`/provider/tours/${tourId}`, formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  changeStatus: (tourId: string, status: string) => api.patch(`/provider/tours/${tourId}/status`, null, {params: {status}}),
  delete: (tourId: string) => api.delete(`/provider/tours/${tourId}`),
};

// Provider Bookings
export const providerBookingApi = {
  list: (params: any) => api.get('/provider/bookings', {params}),
  detail: (bookingId: string) => api.get(`/provider/bookings/${bookingId}`),
  changeStatus: (bookingId: string, status: string) => api.patch(`/provider/bookings/${bookingId}/status`, null, {params: {status}}),
};

// Provider Company
export const providerCompanyApi = {
  get: () => api.get('/provider/company'),
  update: (formData: FormData) => api.patch('/provider/company', formData, {headers: {'Content-Type': 'multipart/form-data'}}),
};

// Provider Revenue
export const providerRevenueApi = {
  summary: (from: string, to: string) => api.get('/provider/revenue/summary', {params: {from, to}}),
  byTours: (params: any) => api.get('/provider/revenue/tours', {params}),
  timeseries: (params: any) => api.get('/provider/revenue/timeseries', {params}),
};

// Admin Users
export const adminUserApi = {
  list: (params: any) => api.get('/admin/users', {params}),
  detail: (id: string) => api.get(`/admin/users/${id}`),
  lock: (id: string) => api.post(`/admin/users/${id}/lock`),
  unlock: (id: string) => api.post(`/admin/users/${id}/unlock`),
  delete: (id: string) => api.delete(`/admin/users/${id}`),
  createProvider: (data: any) => api.post('/admin/users/providers', data),
  createProviderMultipart: (formData: FormData) => api.post('/admin/users/providers', formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  updateJson: (id: string, data: any) => api.patch(`/admin/users/${id}`, data),
  updateMultipart: (id: string, formData: FormData) => api.patch(`/admin/users/${id}`, formData, {headers: {'Content-Type': 'multipart/form-data'}}),
};

// Admin Categories
export const adminCategoryApi = {
  list: (page = 0, size = 10) => api.get('/admin/categories', {params: {page, size}}),
  detail: (id: string) => api.get(`/admin/categories/${id}`),
  create: (formData: FormData) => api.post('/admin/categories', formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  update: (id: string, formData: FormData) => api.patch(`/admin/categories/${id}`, formData, {headers: {'Content-Type': 'multipart/form-data'}}),
  delete: (id: string) => api.delete(`/admin/categories/${id}`),
};

// Admin Tours
export const adminTourApi = {
  list: (params: any) => api.get('/admin/tours', {params}),
  detail: (id: string) => api.get(`/admin/tours/${id}`),
  changeStatus: (id: string, status: string) => api.patch(`/admin/tours/${id}/status`, null, {params: {status}}),
};

// Admin Feedbacks
export const adminFeedbackApi = {
  list: (params: any) => api.get('/admin/feedbacks', {params}),
  delete: (id: string) => api.delete(`/admin/feedbacks/${id}`),
};

// Admin Revenue
export const adminRevenueApi = {
  summary: (from?: string, to?: string) => api.get('/admin/revenue/summary', {params: {from, to}}),
  timeseries: (from?: string, to?: string) => api.get('/admin/revenue/timeseries', {params: {from, to}}),
};
