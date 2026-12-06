export const StatBadge = ({label,value}:{label:string;value:number}) => {
  return (
    <div className='stat_badge'>
        <span className='stat_label'>{label} : </span>
        <span className='stat_value'>{value}</span>
    </div>
  )
}
