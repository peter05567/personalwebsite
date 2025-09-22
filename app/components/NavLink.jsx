import React from 'react'
import Link from 'next/link'

const NavLink = ({href,title}) => {
  return (
    <Link href={href} className='font-semibold block py-2 pl-3 pr-4 sm:text-xl rounded md:p-0 hover:text-amber-100'>
        {title}
    </Link>
  )
}

export default NavLink