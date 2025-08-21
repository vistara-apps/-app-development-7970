import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/Tabs';
import Button from '../components/Button';
import Input from '../components/Input';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Globe,
  Key,
  Mail,
  Smartphone
} from 'lucide-react';

const Settings = () => {
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    company: 'PumpNative',
    website: 'https://pumpnative.com',
    bio: 'ICO founder and blockchain enthusiast'
  });

  const [notifications, setNotifications] = useState({
    emailInvestors: true,
    emailRewards: true,
    emailSecurity: true,
    pushInvestors: false,
    pushRewards: true,
    pushSecurity: true
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: '24'
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    console.log('Saving profile:', profileData);
    alert('Profile updated successfully!');
  };

  const handleSaveNotifications = () => {
    console.log('Saving notifications:', notifications);
    alert('Notification preferences updated!');
  };

  const handleSaveSecurity = () => {
    console.log('Saving security:', security);
    alert('Security settings updated!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary">
          Manage your account, notifications, and security preferences
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="profile">
            <div className="border-b border-gray-200 px-6 pt-6">
              <TabsList>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="billing">Billing</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6">
              <TabsContent value="profile">
                <div className="max-w-2xl">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="h-20 w-20 bg-primary/10 rounded-full flex items-center justify-center">
                      <User className="h-10 w-10 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">Profile Picture</h3>
                      <p className="text-sm text-text-secondary">Upload a profile picture to personalize your account</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        Upload Image
                      </Button>
                    </div>
                  </div>

                  <form onSubmit={handleSaveProfile} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Full Name
                        </label>
                        <Input
                          value={profileData.name}
                          onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Email Address
                        </label>
                        <Input
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Company
                        </label>
                        <Input
                          value={profileData.company}
                          onChange={(e) => setProfileData(prev => ({ ...prev, company: e.target.value }))}
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Website
                        </label>
                        <Input
                          type="url"
                          value={profileData.website}
                          onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        Bio
                      </label>
                      <textarea
                        className="input min-h-[100px] resize-none"
                        value={profileData.bio}
                        onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                      />
                    </div>

                    <Button type="submit">
                      Save Changes
                    </Button>
                  </form>
                </div>
              </TabsContent>

              <TabsContent value="notifications">
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Email Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Mail className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">New Investors</p>
                            <p className="text-sm text-text-secondary">Get notified when new investors join your projects</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.emailInvestors}
                            onChange={(e) => setNotifications(prev => ({ ...prev, emailInvestors: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Mail className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">Reward Distributions</p>
                            <p className="text-sm text-text-secondary">Updates on staking rewards and distributions</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.emailRewards}
                            onChange={(e) => setNotifications(prev => ({ ...prev, emailRewards: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Shield className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">Security Alerts</p>
                            <p className="text-sm text-text-secondary">Important security notifications and login alerts</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.emailSecurity}
                            onChange={(e) => setNotifications(prev => ({ ...prev, emailSecurity: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Push Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Smartphone className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">New Investors</p>
                            <p className="text-sm text-text-secondary">Real-time push notifications for new investments</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.pushInvestors}
                            onChange={(e) => setNotifications(prev => ({ ...prev, pushInvestors: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Bell className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">Rewards</p>
                            <p className="text-sm text-text-secondary">Instant notifications for reward distributions</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={notifications.pushRewards}
                            onChange={(e) => setNotifications(prev => ({ ...prev, pushRewards: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <Button onClick={handleSaveNotifications}>
                    Save Notification Preferences
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="security">
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Account Security</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Key className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">Two-Factor Authentication</p>
                            <p className="text-sm text-text-secondary">Add an extra layer of security to your account</p>
                          </div>
                        </div>
                        <Button variant={security.twoFactor ? 'danger' : 'primary'} size="sm">
                          {security.twoFactor ? 'Disable' : 'Enable'}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Shield className="h-5 w-5 text-text-secondary" />
                          <div>
                            <p className="font-medium text-text-primary">Login Alerts</p>
                            <p className="text-sm text-text-secondary">Get notified of new login attempts</p>
                          </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={security.loginAlerts}
                            onChange={(e) => setSecurity(prev => ({ ...prev, loginAlerts: e.target.checked }))}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Session Management</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Session Timeout (hours)
                        </label>
                        <select 
                          className="input max-w-xs"
                          value={security.sessionTimeout}
                          onChange={(e) => setSecurity(prev => ({ ...prev, sessionTimeout: e.target.value }))}
                        >
                          <option value="1">1 hour</option>
                          <option value="8">8 hours</option>
                          <option value="24">24 hours</option>
                          <option value="168">1 week</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Password</h3>
                    <Button variant="outline">
                      Change Password
                    </Button>
                  </div>

                  <Button onClick={handleSaveSecurity}>
                    Save Security Settings
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="billing">
                <div className="max-w-2xl space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Current Plan</h3>
                    <div className="p-6 border border-gray-200 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-medium text-text-primary">Pro Plan</h4>
                          <p className="text-text-secondary">$149/month</p>
                        </div>
                        <span className="px-3 py-1 bg-success/10 text-success text-sm rounded-full">
                          Active
                        </span>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Projects:</span>
                          <span>Unlimited</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Investors:</span>
                          <span>Unlimited</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Smart Contracts:</span>
                          <span>10 per project</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-text-secondary">Support:</span>
                          <span>Priority</span>
                        </div>
                      </div>
                      <div className="flex space-x-3 mt-4">
                        <Button variant="outline">
                          Change Plan
                        </Button>
                        <Button variant="danger">
                          Cancel Subscription
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Payment Method</h3>
                    <div className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CreditCard className="h-8 w-8 text-text-secondary" />
                        <div>
                          <p className="font-medium text-text-primary">•••• •••• •••• 4242</p>
                          <p className="text-sm text-text-secondary">Expires 12/2025</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="mt-3">
                        Update Payment Method
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
                    <div className="space-y-3">
                      {[
                        { date: '2024-01-01', amount: '$149.00', status: 'Paid' },
                        { date: '2023-12-01', amount: '$149.00', status: 'Paid' },
                        { date: '2023-11-01', amount: '$149.00', status: 'Paid' },
                      ].map((invoice, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium text-text-primary">{invoice.date}</p>
                            <p className="text-sm text-text-secondary">{invoice.amount}</p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                              {invoice.status}
                            </span>
                            <Button variant="outline" size="sm">
                              Download
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;