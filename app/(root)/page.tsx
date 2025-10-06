import HeaderBox from '@/components/HeaderBox'
import RightSidebar from '@/components/RightSidebar'
import TotalBalanceBox from '@/components/TotalBalanceBox'
import React from 'react'

function Home() {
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

  // Dummy Data: Transaction
  const transaction = [
    {
      id: 'txn_1001',
      $id: 'txn_1001_xyz789',
      name: 'Uber Ride',
      paymentChannel: 'Mobile',
      type: 'Expense',
      accountId: 'acc_5001',
      amount: 23.45,
      pending: false,
      category: 'Transport',
      date: '2025-09-19T14:30:00Z',
      image: 'https://dummyimage.com/600x400/000/fff&text=Uber+Receipt',
      $createdAt: '2025-09-19T14:31:00Z',
      channel: 'App',
      senderBankId: 'bank_3001',
      receiverBankId: 'bank_9002',
    },
    {
      id: 'txn_1001',
      $id: 'txn_1001_xyz789',
      name: 'Uber Ride',
      paymentChannel: 'Mobile',
      type: 'Expense',
      accountId: 'acc_5001',
      amount: 23.45,
      pending: false,
      category: 'Transport',
      date: '2025-09-19T14:30:00Z',
      image: 'https://dummyimage.com/600x400/000/fff&text=Uber+Receipt',
      $createdAt: '2025-09-19T14:31:00Z',
      channel: 'App',
      senderBankId: 'bank_3001',
      receiverBankId: 'bank_9002',
    },
  ]

  // Dummy Data: Bank
  const banks: (Bank & Account)[] = [
    {
      // Bank properties
      $id: 'bank_001',
      accountId: 'acc_001',
      bankId: 'boa_us_01',
      accessToken: 'token_123',
      fundingSourceUrl: 'https://boa.com/fund',
      userId: 'user_001',
      shareableId: 'share_001',

      // Account properties
      id: 'acc_001',
      availableBalance: 1000,
      currentBalance: 1200,
      officialName: 'BoA Checking',
      mask: '****1234',
      institutionId: 'boa_us_01',
      name: 'Main Account',
      type: 'checking',
      subtype: 'personal',
      appwriteItemId: 'item_001',
    },
  ]

  return (
    <section
      // style={{
      //   border: '10px solid green',
      // }}
      className="home"
    >
      <div
        // style={{
        //   border: '10px solid red',
        // }}
        className="home-content "
      >
        <header
          className="home-header w-full"
          // style={{
          //   border: '10px solid #ccc',
          // }}
        >
          <HeaderBox
            type="greetings"
            title="Wlcome"
            subtxt="Access and manage your account and transactions efficiently."
            user={loggedIn?.firstName || 'Guest'}
          />
          <TotalBalanceBox
            Accounts={[1, 2]}
            totalBanks={2}
            totalCurrentBalance={32332}
          />
          RECENT TRANSATIONS
        </header>
        {/*  */}
        {/* RightSide Bar */}
        <div className="flex-1">
          <RightSidebar
            user={loggedIn}
            banks={banks}
            transactions={transaction}
          />
        </div>
      </div>
    </section>
  )
}

export default Home
