import { toast as sonnerToast } from "sonner";

type ToastProps = {
  title?: string;
  description?: string;
  variant?: "default" | "destructive";
  action?: {
    label: string;
    onClick: () => void;
  };
};

export function useToast() {
  return {
    toast: (props: ToastProps | string) => {
      if (typeof props === "string") {
        return sonnerToast(props);
      }
      return sonnerToast(props.title || "", {
        description: props.description,
        action: props.action,
        className:
          props.variant === "destructive"
            ? "bg-destructive text-destructive-foreground"
            : undefined,
      });
    },
  };
}
