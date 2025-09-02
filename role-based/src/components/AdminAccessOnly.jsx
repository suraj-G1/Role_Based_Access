const AdminAccessOnly = (children) =>{
    const role = 'emp';
    if(role ==='emp'){
        return <div>Access Denied</div>;
    }
    return children;
}
export default AdminAccessOnly; 