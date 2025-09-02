import Home from '../components/Home'
import AdminAccessOnly from '../components/AdminAccessOnly'
const AppRoutes = [
    {
        route:'/admin-home',    
        component : <AdminAccessOnly><Home/></AdminAccessOnly>
    }
]
export default AppRoutes;