import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { storage } from './services/storage';
import { FirstEntry } from './views/entry/FirstEntry';
import { AuthModal } from './views/auth/AuthModal';
import { CustomerOnboarding } from './views/onboarding/CustomerOnboarding';
import { BusinessOnboarding } from './views/onboarding/BusinessOnboarding';
import { CustomerShell } from './views/customer/CustomerShell';
import { BusinessShell } from './views/business/BusinessShell';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => storage.getCurrentUser());
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  // Subscribe to storage changes (e.g. persona switches)
  useEffect(() => {
    return storage.subscribe(() => {
      setCurrentUser(storage.getCurrentUser());
    });
  }, []);

  const handleSelectRoleFromEntry = (role: UserRole) => {
    setSelectedRole(role);
    setIsAuthOpen(true);
  };

  const handleQuickDemo = (persona: 'business' | 'customer_student' | 'customer_general') => {
    storage.switchDemoUser(persona);
    setNeedsOnboarding(false);
  };

  const handleAuthSuccess = (user: User, isNewSignup: boolean) => {
    setIsAuthOpen(false);
    setCurrentUser(user);
    if (isNewSignup) {
      setNeedsOnboarding(true);
    } else {
      setNeedsOnboarding(false);
    }
  };

  const handleLogout = () => {
    storage.setCurrentUser(null);
    setCurrentUser(null);
    setNeedsOnboarding(false);
  };

  const handleSwitchUser = (persona: 'business' | 'customer_student' | 'customer_general') => {
    storage.switchDemoUser(persona);
    setNeedsOnboarding(false);
  };

  // If no logged in user, show First Entry screen
  if (!currentUser) {
    return (
      <>
        <FirstEntry
          onSelectRole={handleSelectRoleFromEntry}
          onQuickDemo={handleQuickDemo}
        />
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          initialRole={selectedRole}
          onAuthSuccess={handleAuthSuccess}
        />
      </>
    );
  }

  // If user just signed up, show guided onboarding
  if (needsOnboarding) {
    if (currentUser.role === 'customer') {
      return (
        <CustomerOnboarding
          currentUser={currentUser}
          onComplete={(updated) => {
            setCurrentUser(updated);
            setNeedsOnboarding(false);
          }}
        />
      );
    } else {
      return (
        <BusinessOnboarding
          currentUser={currentUser}
          onComplete={() => {
            setNeedsOnboarding(false);
          }}
        />
      );
    }
  }

  // Active Workspace Shells
  if (currentUser.role === 'business') {
    return (
      <BusinessShell
        currentUser={currentUser}
        onLogout={handleLogout}
        onSwitchUser={handleSwitchUser}
      />
    );
  }

  return (
    <CustomerShell
      currentUser={currentUser}
      onLogout={handleLogout}
      onSwitchUser={handleSwitchUser}
    />
  );
};
