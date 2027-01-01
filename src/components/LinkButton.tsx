import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const buttonClass = (primary: boolean) =>
  cn(
    buttonVariants({ variant: primary ? "default" : "outline" }),
    "h-auto rounded-[6px] px-[22px] py-3 text-base font-semibold",
    !primary && "border-primary text-primary hover:text-primary-hover dark:border-primary dark:bg-transparent",
    primary && "relative z-10 border-primary",
  );

export function LinkButton({ href, primary = false, download, children }: { href: string; primary?: boolean; download?: boolean; children: React.ReactNode }) {
  return (
    <a href={href} download={download} className={buttonClass(primary)}>
      {children}
    </a>
  );
}
