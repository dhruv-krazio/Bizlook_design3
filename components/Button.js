export default function Button({children, variant='primary', className='', ...props}){
  const base = 'px-4 py-2 rounded-md '
  const v = variant==='primary' ? 'bg-primary text-white' : 'bg-white border'
  return <button className={base + v + ' ' + className} {...props}>{children}</button>
}
