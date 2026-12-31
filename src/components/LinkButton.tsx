import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const buttonClass = (primary: boolean) =>
  cn(
    buttonVariants({ variant: primary ? "default" : "outline" }),
    "h-auto rounded-[6px] px-[22px] py-3 text-base font-semibold",
    !primary && "border-primary text-primary hover:text-primary-hover dark:border-primary dark:bg-transparent",
    primary && "border-primary",
  );

export function LinkButton({ href, primary = false, children }: { href: string; primary?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} className={buttonClass(primary)}>
      {children}
    </a>
  );
}
