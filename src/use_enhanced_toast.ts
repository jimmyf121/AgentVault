import { useToast } from "@/hooks/use-toast";
import { useBrowserNotifications } from "@/hooks/use-browser-notifications";

export function useEnhancedToast() {
  const { toast } = useToast();
  const { isEnabled: browserNotificationsEnabled, sendNotification } =
    useBrowserNotifications();

  const enhancedToast = (props: any) => {
    const {
      sendBrowserNotification = true,
      browserNotificationTitle,
      browserNotificationBody,
      ...toastProps
    } = props;

    // Show regular toast
    const toastResult = toast(toastProps);

    // Send browser notification if enabled and requested
    if (sendBrowserNotification && browserNotificationsEnabled) {
      const title =
        browserNotificationTitle ||
        (typeof toastProps.title === "string"
          ? toastProps.title
          : "SprintiQ Notification");
      const body =
        browserNotificationBody ||
        (typeof toastProps.description !== "string"
          ? toastProps.description
          : "You have new a notification");

      sendNotification(title, body);
    }

    return toastResult;
  };

  return {
    toast: enhancedToast,
    browserNotificationsEnabled,
  };
}
