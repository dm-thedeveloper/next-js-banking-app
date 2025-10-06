declare interface headerBoxProps {
  type?: 'tittle' | 'greetings'
  title: string
  subtxt: string
  user?: string
}

declare interface TotalBalanceBoxProps {
  Accounts: number[]
  totalBanks: number
  totalCurrentBalance: number
}

declare interface DoughnutChartProps {
  accounts: Account[]
}

declare type User = {
  $id: string
  email: string
  userId: string
  dwollaCustomerUrl: string
  dwollaCustomerId: string
  firstName: string
  lastName: string
  name: string
  address1: string
  city: string
  state: string
  postalCode: string
  dateOfBirth: string
  ssn: string
}

declare interface SideBarProps {
  user: User
}

declare type Transaction = {
  id: string
  $id: string
  name: string
  paymentChannel: string
  type: string
  accountId: string
  amount: number
  pending: boolean
  category: string
  date: string
  image: string
  type: string
  $createdAt: string
  channel: string
  senderBankId: string
  receiverBankId: string
}

declare type Bank = {
  $id: string
  accountId: string
  bankId: string
  accessToken: string
  fundingSourceUrl: string
  userId: string
  shareableId: string
}

declare type Account = {
  id: string
  availableBalance: number
  currentBalance: number
  officialName: string
  mask: string
  institutionId: string
  name: string
  type: string
  subtype: string
  appwriteItemId: string
  shareableId: string
}

declare interface RightSidebarProps {
  user: User
  transactions: Transaction[]
  // banks: Bank[] & Account[]
  banks: Bank[]
}

declare type AccountTypes =
  | 'depository'
  | 'credit'
  | 'loan '
  | 'investment'
  | 'other'

declare type CategoryCount = {
  name: string
  count: number
  totalCount: number
}

declare interface CategoryProps {
  category: CategoryCount
}

declare interface CreditCardProps {
  account: Account
  userName: string
  showBalance?: boolean
}
