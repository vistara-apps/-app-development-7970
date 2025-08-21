// Mock data for development and testing
export const mockProjects = [
  {
    projectId: '1',
    projectName: 'DeFi Protocol',
    tokenName: 'DeFi Token',
    tokenSymbol: 'DFT',
    goalAmount: 1000000,
    startDate: '2024-01-01',
    endDate: '2024-03-01',
    status: 'active',
    currentRaised: 650000,
    investorCount: 245,
    description: 'Revolutionary DeFi protocol for yield farming and liquidity provision.',
  },
  {
    projectId: '2',
    projectName: 'NFT Marketplace',
    tokenName: 'Marketplace Token',
    tokenSymbol: 'MPT',
    goalAmount: 750000,
    startDate: '2024-02-01',
    endDate: '2024-04-01',
    status: 'active',
    currentRaised: 320000,
    investorCount: 156,
    description: 'Next-generation NFT marketplace with advanced trading features.',
  },
  {
    projectId: '3',
    projectName: 'Gaming Platform',
    tokenName: 'Game Token',
    tokenSymbol: 'GMT',
    goalAmount: 2000000,
    startDate: '2024-01-15',
    endDate: '2024-02-15',
    status: 'completed',
    currentRaised: 2000000,
    investorCount: 542,
    description: 'Blockchain gaming platform with P2E mechanics.',
  },
];

export const mockInvestors = [
  {
    investorId: '1',
    projectId: '1',
    walletAddress: '0x1234...5678',
    kycStatus: 'verified',
    contributionAmount: 25000,
    contributionTimestamp: '2024-01-15T10:30:00Z',
    email: 'investor1@example.com',
    name: 'John Doe',
  },
  {
    investorId: '2',
    projectId: '1',
    walletAddress: '0xabcd...efgh',
    kycStatus: 'pending',
    contributionAmount: 50000,
    contributionTimestamp: '2024-01-16T14:22:00Z',
    email: 'investor2@example.com',
    name: 'Jane Smith',
  },
  {
    investorId: '3',
    projectId: '2',
    walletAddress: '0x9876...4321',
    kycStatus: 'verified',
    contributionAmount: 75000,
    contributionTimestamp: '2024-02-02T09:15:00Z',
    email: 'investor3@example.com',
    name: 'Mike Johnson',
  },
];

export const mockSmartContracts = [
  {
    contractId: '1',
    projectId: '1',
    contractAddress: '0xcontract1234567890',
    contractType: 'ICO',
    deploymentTimestamp: '2024-01-01T00:00:00Z',
    status: 'deployed',
  },
  {
    contractId: '2',
    projectId: '2',
    contractAddress: '0xcontract0987654321',
    contractType: 'ICO',
    deploymentTimestamp: '2024-02-01T00:00:00Z',
    status: 'deployed',
  },
];

export const mockStakingRewards = [
  {
    rewardId: '1',
    projectId: '1',
    investorId: '1',
    amount: 1250,
    timestamp: '2024-01-20T12:00:00Z',
    status: 'distributed',
  },
  {
    rewardId: '2',
    projectId: '1',
    investorId: '2',
    amount: 2500,
    timestamp: '2024-01-20T12:00:00Z',
    status: 'distributed',
  },
];