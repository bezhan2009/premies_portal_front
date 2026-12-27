import {Fragment,useEffect} from 'react';
import config from '../generated.json';
import DailyRoutes from '../generated/routes';

export default function DailyApplication({screens}){
  const {
    MotionConfig, AppearanceProvider=Fragment, ThemeManager, InlineAppearanceAdapter,
    GlobalNativeTableEnhancer, GlobalTableScrollRails, ClientReadRequestModal,
    Lt: ToastContainer, startSessionActivity, clearAuthSession,
  }=screens;

  useEffect(()=>{
    if(!startSessionActivity)return;
    return startSessionActivity({
      storage:localStorage, target:window,
      onIdle(){
        const token=localStorage.getItem('access_token');
        if(token)fetch(config.sessionOrigin+'/auth/logout',{
          method:'DELETE',headers:{Authorization:'Bearer '+token},
        }).catch(()=>{});
        clearAuthSession(localStorage);
        if(window.location.pathname!=='/login')window.location.assign('/login');
      },
    });
  },[startSessionActivity,clearAuthSession]);

  return <MotionConfig reducedMotion="user">
    <AppearanceProvider>
      <ThemeManager/>
      {InlineAppearanceAdapter && <InlineAppearanceAdapter/>}
      <GlobalNativeTableEnhancer/>
      {GlobalTableScrollRails && <GlobalTableScrollRails/>}
      <DailyRoutes screens={screens}/>
      <ClientReadRequestModal/>
      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false}
        newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable
        pauseOnHover theme="colored"/>
    </AppearanceProvider>
  </MotionConfig>;
}
