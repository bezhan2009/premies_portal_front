// What each job of the last period run did, in its own words, and what it could not do.
export default function BackfillResult({ui,status,jobs}){
  const {Alert}=ui;
  const rows=Object.values(status.job_progress||{}).filter(job=>job.message||job.last_error);
  if(!rows.length)return status.last_error?<Alert type="error" showIcon message={status.last_error}/>:null;
  const name=id=>jobs.find(job=>job.id===id)?.name||id;
  return <div aria-live="polite" style={{display:'grid',gap:8}}>{rows.map(job=><Alert key={job.id} showIcon type={job.last_error?'error':job.running?'info':'success'} message={name(job.id)}
    description={<>{job.message&&<div>{job.message}</div>}{job.last_error&&<div>{job.last_error}</div>}</>}/>)}</div>;
}
