function roles(){
  try{
    const ids=JSON.parse(localStorage.getItem('role_ids'));
    return Array.isArray(ids)?ids.map(Number).filter(id=>Number.isInteger(id)&&id>0):[];
  }catch{return [];}
}

export function bindRequireAuth({Navigate,useLocation}){
  return function RequireAuth({children}){
    const from=useLocation();
    if(!localStorage.getItem('access_token') || !localStorage.getItem('refresh_token'))
      return <Navigate to="/login" state={{from}} replace/>;
    return children;
  };
}

export function bindRequireRole({Navigate,useLocation}){
  return function RequireRole({allowedRoles=[],children}){
    const from=useLocation();
    const granted=roles();
    if(!localStorage.getItem('access_token') || !granted.length)
      return <Navigate to="/login" state={{from}} replace/>;
    return allowedRoles.some(id=>granted.includes(id))?children:<Navigate to="/404" replace/>;
  };
}
