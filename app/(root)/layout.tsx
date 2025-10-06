import SiderBar from '@/components/SiderBar'
import React from 'react'
import Image from 'next/image'
import MobileNav from '@/components/MobileNav'

function layout({ children }: { children: React.ReactNode }) {
  const loggedIn = {
    $id: 'usr_123456789',
    email: 'johndoe@example.com',
    userId: 'user_001',
    dwollaCustomerUrl: 'https://api.dwolla.com/customers/123456',
    dwollaCustomerId: 'dwolla_987654',
    firstName: 'John',
    lastName: 'Doe',
    name: 'John Doe',
    address1: '123 Main Street',
    city: 'New York',
    state: 'NY',
    postalCode: '10001',
    dateOfBirth: '1990-05-15',
    ssn: '1234',
  }

  return (
    <main className="flex h-screen w-full font-inter">
      <SiderBar user={loggedIn} />
      <div className="flex size-full flex-col">
        <div className="root-layout">
          {/* Logo */}
          <Image src="/icons/logo.svg" width={30} height={30} alt="logo" />
          <div>
            <MobileNav user={loggedIn} />
          </div>

          {/* MobileNav */}
        </div>
        {children}
      </div>
    </main>
  )
}

export default layout
