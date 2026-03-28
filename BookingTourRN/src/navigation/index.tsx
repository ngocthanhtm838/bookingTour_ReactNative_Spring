import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import AIIcon from '../components/AIIcon';
import {COLORS} from '../theme';
import {TokenStore} from '../store/auth';
import api from '../api/client';

// Auth
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Customer
import CustomerHomeScreen from '../screens/customer/home/HomeScreen';
import ToursScreen from '../screens/customer/tour/ToursScreen';
import TourDetailScreen from '../screens/customer/tour/TourDetailScreen';
import BookingScreen from '../screens/customer/booking/BookingScreen';
import PaymentScreen from '../screens/customer/payment/PaymentScreen';
import BookingHistoryScreen from '../screens/customer/history/BookingHistoryScreen';
import FavoritesScreen from '../screens/customer/favorites/FavoritesScreen';
import CustomerProfileScreen from '../screens/customer/profile/ProfileScreen';
import UpdateProfileScreen from '../screens/customer/profile/UpdateProfileScreen';
import ChangePasswordScreen from '../screens/customer/profile/ChangePasswordScreen';

// Provider
import ProviderHomeScreen from '../screens/provider/home/HomeScreen';
import ProviderToursScreen from '../screens/provider/tour/ToursScreen';
import ProviderTourDetailScreen from '../screens/provider/tour/TourDetailScreen';
import ProviderCreateTourScreen from '../screens/provider/tour/CreateTourScreen';
import ProviderEditTourScreen from '../screens/provider/tour/EditTourScreen';
import ProviderBookingsScreen from '../screens/provider/booking/BookingsScreen';
import ProviderBookingDetailScreen from '../screens/provider/booking/BookingDetailScreen';
import CompanyScreen from '../screens/provider/company/CompanyScreen';
import CompanyUpdateScreen from '../screens/provider/company/CompanyUpdateScreen';
import ProviderRevenueScreen from '../screens/provider/revenue/RevenueScreen';
import ProviderProfileScreen from '../screens/provider/profile/ProfileScreen';
import ProviderUpdateProfileScreen from '../screens/provider/profile/UpdateProfileScreen';

// Admin
import AdminHomeScreen from '../screens/admin/home/HomeScreen';
import AdminUsersScreen from '../screens/admin/user/UsersScreen';
import AdminUserDetailScreen from '../screens/admin/user/UserDetailScreen';
import AdminCreateProviderScreen from '../screens/admin/user/CreateProviderScreen';
import AdminEditUserScreen from '../screens/admin/user/EditUserScreen';
import AdminCategoriesScreen from '../screens/admin/category/CategoriesScreen';
import AdminCreateCategoryScreen from '../screens/admin/category/CreateCategoryScreen';
import AdminEditCategoryScreen from '../screens/admin/category/EditCategoryScreen';
import AdminToursScreen from '../screens/admin/tour/ToursScreen';
import AdminTourDetailScreen from '../screens/admin/tour/TourDetailScreen';
import AdminRevenueScreen from '../screens/admin/revenue/RevenueScreen';
import AdminProfileScreen from '../screens/admin/profile/ProfileScreen';
import AdminUpdateProfileScreen from '../screens/admin/profile/UpdateProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabOptions = {
  headerShown: false,
  tabBarActiveTintColor: COLORS.primary,
  tabBarInactiveTintColor: COLORS.textLight,
  tabBarStyle: {backgroundColor: COLORS.white, borderTopColor: COLORS.border, paddingBottom: 4, height: 56},
  tabBarLabelStyle: {fontSize: 11, fontWeight: '600' as const},
};

// ─── Customer Tab Stacks ───
const CustomerHomeStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="HomeMain" component={CustomerHomeScreen} />
    <Stack.Screen name="TourDetail" component={TourDetailScreen} />
    <Stack.Screen name="Booking" component={BookingScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
  </Stack.Navigator>
);
const CustomerToursStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ToursMain" component={ToursScreen} />
    <Stack.Screen name="TourDetail" component={TourDetailScreen} />
    <Stack.Screen name="Booking" component={BookingScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
  </Stack.Navigator>
);
const CustomerFavoritesStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="FavoritesMain" component={FavoritesScreen} />
    <Stack.Screen name="TourDetail" component={TourDetailScreen} />
  </Stack.Navigator>
);
const CustomerHistoryStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="HistoryMain" component={BookingHistoryScreen} />
    <Stack.Screen name="Payment" component={PaymentScreen} />
  </Stack.Navigator>
);
const CustomerProfileStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ProfileMain" component={CustomerProfileScreen} />
    <Stack.Screen name="UpdateProfile" component={UpdateProfileScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
  </Stack.Navigator>
);

const CustomerTabs = () => (
  <Tab.Navigator screenOptions={tabOptions}>
    <Tab.Screen name="Trang chủ" component={CustomerHomeStack} options={{tabBarLabel: 'Trang chủ', tabBarIcon: ({color, size, focused}) => <AIIcon name="home" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Tour" component={CustomerToursStack} options={{tabBarLabel: 'Tour', tabBarIcon: ({color, size, focused}) => <AIIcon name="tour" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Yêu thích" component={CustomerFavoritesStack} options={{tabBarLabel: 'Yêu thích', tabBarIcon: ({color, size, focused}) => <AIIcon name="favorites" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Lịch sử" component={CustomerHistoryStack} options={{tabBarLabel: 'Lịch sử', tabBarIcon: ({color, size, focused}) => <AIIcon name="history" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Hồ sơ" component={CustomerProfileStack} options={{tabBarLabel: 'Hồ sơ', tabBarIcon: ({color, size, focused}) => <AIIcon name="profile" color={color} size={size} focused={focused} />}} />
  </Tab.Navigator>
);

// ─── Provider Tab Stacks ───
const ProviderHomeStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="PHomeMain" component={ProviderHomeScreen} />
    <Stack.Screen name="ProviderRevenue" component={ProviderRevenueScreen} />
  </Stack.Navigator>
);
const ProviderToursStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="PToursMain" component={ProviderToursScreen} />
    <Stack.Screen name="ProviderTourDetail" component={ProviderTourDetailScreen} />
    <Stack.Screen name="ProviderCreateTour" component={ProviderCreateTourScreen} />
    <Stack.Screen name="ProviderEditTour" component={ProviderEditTourScreen} />
  </Stack.Navigator>
);
const ProviderBookingsStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="PBookingsMain" component={ProviderBookingsScreen} />
    <Stack.Screen name="ProviderBookingDetail" component={ProviderBookingDetailScreen} />
  </Stack.Navigator>
);
const ProviderCompanyStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="PCompanyMain" component={CompanyScreen} />
    <Stack.Screen name="ProviderCompanyUpdate" component={CompanyUpdateScreen} />
  </Stack.Navigator>
);
const ProviderProfileStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="PProfileMain" component={ProviderProfileScreen} />
    <Stack.Screen name="UpdateProfile" component={ProviderUpdateProfileScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
  </Stack.Navigator>
);

const ProviderTabs = () => (
  <Tab.Navigator screenOptions={tabOptions}>
    <Tab.Screen name="Trang chủ" component={ProviderHomeStack} options={{tabBarLabel: 'Trang chủ', tabBarIcon: ({color, size, focused}) => <AIIcon name="home" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Tours" component={ProviderToursStack} options={{tabBarLabel: 'Tours', tabBarIcon: ({color, size, focused}) => <AIIcon name="tours" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Đơn hàng" component={ProviderBookingsStack} options={{tabBarLabel: 'Đơn hàng', tabBarIcon: ({color, size, focused}) => <AIIcon name="bookings" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Công ty" component={ProviderCompanyStack} options={{tabBarLabel: 'Công ty', tabBarIcon: ({color, size, focused}) => <AIIcon name="company" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Hồ sơ" component={ProviderProfileStack} options={{tabBarLabel: 'Hồ sơ', tabBarIcon: ({color, size, focused}) => <AIIcon name="profile" color={color} size={size} focused={focused} />}} />
  </Tab.Navigator>
);

// ─── Admin Tab Stacks ───
const AdminHomeStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="AHomeMain" component={AdminHomeScreen} />
    <Stack.Screen name="AdminRevenue" component={AdminRevenueScreen} />
  </Stack.Navigator>
);
const AdminUsersStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="AUsersMain" component={AdminUsersScreen} />
    <Stack.Screen name="AdminUserDetail" component={AdminUserDetailScreen} />
    <Stack.Screen name="AdminCreateProvider" component={AdminCreateProviderScreen} />
    <Stack.Screen name="AdminEditUser" component={AdminEditUserScreen} />
  </Stack.Navigator>
);
const AdminCategoriesStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ACategoriesMain" component={AdminCategoriesScreen} />
    <Stack.Screen name="AdminCreateCategory" component={AdminCreateCategoryScreen} />
    <Stack.Screen name="AdminEditCategory" component={AdminEditCategoryScreen} />
  </Stack.Navigator>
);
const AdminToursStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="AToursMain" component={AdminToursScreen} />
    <Stack.Screen name="AdminTourDetail" component={AdminTourDetailScreen} />
  </Stack.Navigator>
);
const AdminProfileStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="AProfileMain" component={AdminProfileScreen} />
    <Stack.Screen name="UpdateProfile" component={AdminUpdateProfileScreen} />
    <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
  </Stack.Navigator>
);

const AdminTabs = () => (
  <Tab.Navigator screenOptions={tabOptions}>
    <Tab.Screen name="Trang chủ" component={AdminHomeStack} options={{tabBarLabel: 'Trang chủ', tabBarIcon: ({color, size, focused}) => <AIIcon name="home" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Users" component={AdminUsersStack} options={{tabBarLabel: 'Users', tabBarIcon: ({color, size, focused}) => <AIIcon name="users" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Danh mục" component={AdminCategoriesStack} options={{tabBarLabel: 'Danh mục', tabBarIcon: ({color, size, focused}) => <AIIcon name="categories" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Tours" component={AdminToursStack} options={{tabBarLabel: 'Tours', tabBarIcon: ({color, size, focused}) => <AIIcon name="tours" color={color} size={size} focused={focused} />}} />
    <Tab.Screen name="Hồ sơ" component={AdminProfileStack} options={{tabBarLabel: 'Hồ sơ', tabBarIcon: ({color, size, focused}) => <AIIcon name="profile" color={color} size={size} focused={focused} />}} />
  </Tab.Navigator>
);

// ─── Root Navigator ───
const AppNavigator = () => {
  const [initialRoute, setInitialRoute] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const token = await TokenStore.get();
      if (token) {
        api.defaults.headers.common.Authorization = `Bearer ${token}`;
        const role = await TokenStore.getRole();
        if (role === 'ADMIN') setInitialRoute('AdminTabs');
        else if (role === 'PROVIDER') setInitialRoute('ProviderTabs');
        else setInitialRoute('CustomerTabs');
      } else {
        setInitialRoute('Login');
      }
    })();
  }, []);

  if (!initialRoute) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{headerShown: false}}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
        <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
        <Stack.Screen name="ProviderTabs" component={ProviderTabs} />
        <Stack.Screen name="AdminTabs" component={AdminTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
