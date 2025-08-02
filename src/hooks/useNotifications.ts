
import { useToast } from '@/hooks/use-toast';
import { useCallback } from 'react';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

interface NotificationOptions {
  title: string;
  description?: string;
  type?: NotificationType;
  duration?: number;
}

export const useNotifications = () => {
  const { toast } = useToast();

  const showNotification = useCallback(({ title, description, type = 'info', duration = 5000 }: NotificationOptions) => {
    const variant = type === 'error' ? 'destructive' : 'default';
    
    toast({
      title,
      description,
      variant,
      duration,
    });
  }, [toast]);

  const showSuccess = useCallback((title: string, description?: string) => {
    showNotification({ title, description, type: 'success' });
  }, [showNotification]);

  const showError = useCallback((title: string, description?: string) => {
    showNotification({ title, description, type: 'error' });
  }, [showNotification]);

  const showWarning = useCallback((title: string, description?: string) => {
    showNotification({ title, description, type: 'warning' });
  }, [showNotification]);

  const showInfo = useCallback((title: string, description?: string) => {
    showNotification({ title, description, type: 'info' });
  }, [showNotification]);

  // Specific notification helpers for common actions
  const showPaymentSuccess = useCallback((amount: number, type: string) => {
    showSuccess(
      'Payment Successful!',
      `Your payment of ₹${amount} for ${type} has been processed successfully.`
    );
  }, [showSuccess]);

  const showComplaintSubmitted = useCallback((complaintId: string) => {
    showSuccess(
      'Complaint Submitted',
      `Your complaint #${complaintId} has been submitted successfully. You'll receive updates via email.`
    );
  }, [showSuccess]);

  const showOutpassApproved = useCallback((fromDate: string, toDate: string) => {
    showSuccess(
      'Outpass Approved!',
      `Your outpass request for ${fromDate} to ${toDate} has been approved.`
    );
  }, [showSuccess]);

  const showOutpassRejected = useCallback((reason?: string) => {
    showError(
      'Outpass Rejected',
      reason || 'Your outpass request has been rejected. Please contact the warden for more details.'
    );
  }, [showError]);

  const showAnnouncementUpdate = useCallback((title: string, category: string) => {
    showInfo(
      'New Announcement',
      `${category}: ${title}`
    );
  }, [showInfo]);

  return {
    showNotification,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showPaymentSuccess,
    showComplaintSubmitted,
    showOutpassApproved,
    showOutpassRejected,
    showAnnouncementUpdate,
  };
};
