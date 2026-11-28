"use client";

import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type TabItem = {
    icon?: LucideIcon;
    title: string;
    key: string;
    disabled?: boolean;
    activeClassName?: string;
};

interface TabSwitcherProps {
    tabs: string[] | TabItem[];
    selectedTab: string;
    setSelectedTab: (tab: string) => void;
    buttonClassName?: string;
    className?: string;
    /** Slide one shared highlight between tabs instead of recoloring each tab (matches the main navbar). */
    sliding?: boolean;
}

export function AppTabSwitcher({
    tabs,
    selectedTab,
    setSelectedTab,
    buttonClassName,
    className,
    sliding = false,
}: TabSwitcherProps) {
    const normalizedTabs = useMemo(
        () =>
            tabs.map((item) =>
                typeof item === "string"
                    ? {
                          key: item,
                          title: item,
                          icon: undefined,
                          disabled: false,
                          activeClassName: undefined,
                      }
                    : {
                          key: item.key,
                          title: item.title,
                          icon: item.icon,
                          disabled: item.disabled,
                          activeClassName: item.activeClassName,
                      },
            ),
        [tabs],
    );
    const selectedTabIsAvailable = normalizedTabs.some(
        (item) => item.key === selectedTab && !item.disabled,
    );
    const fallbackTab = normalizedTabs.find((item) => !item.disabled);
    const effectiveSelectedTab = selectedTabIsAvailable
        ? selectedTab
        : fallbackTab?.key;

    const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

    // Re-measured on resize since tab widths change at breakpoints.
    useLayoutEffect(() => {
        if (!sliding) return;
        const measure = () => {
            const button = effectiveSelectedTab ? buttonRefs.current[effectiveSelectedTab] : null;
            setIndicator(button ? { left: button.offsetLeft, width: button.offsetWidth } : null);
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [sliding, effectiveSelectedTab]);

    useEffect(() => {
        if (selectedTabIsAvailable || !fallbackTab) return;

        setSelectedTab(fallbackTab.key);
    }, [fallbackTab, selectedTabIsAvailable, setSelectedTab]);

    return (
        <div className={`max-w-full overflow-x-auto pb-1 ${className ?? ""}`}>
            <div className="relative flex w-max items-center rounded-full border bg-muted p-0.5 shadow-sm sm:min-w-0">
                {sliding && (
                    <span
                        aria-hidden="true"
                        className={cn(
                            "bg-primary absolute inset-y-0.5 rounded-full shadow-[0_6px_16px_-6px_color-mix(in_oklab,var(--primary)_70%,transparent)] transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none",
                            !indicator && "opacity-0",
                        )}
                        style={indicator ?? undefined}
                    />
                )}
                {normalizedTabs.map((item, i) => (
                    <Button
                        key={item.key ?? i}
                        ref={(element) => {
                            buttonRefs.current[item.key] = element;
                        }}
                        type="button"
                        onClick={() => setSelectedTab(item.key)}
                        aria-pressed={effectiveSelectedTab === item.key}
                        className={`${buttonClassName ?? ""} h-9 min-w-max shrink-0 rounded-full bg-transparent px-3 text-muted-foreground shadow-none hover:bg-background/70 hover:text-foreground sm:px-4
                ${sliding ? "relative transition-colors duration-500 hover:bg-transparent" : ""}
                ${effectiveSelectedTab === item.key ? (sliding ? "text-primary-foreground! hover:text-primary-foreground" : (item.activeClassName ?? "bg-primary! text-primary-foreground! hover:bg-primary/90")) : ""}`}
                        disabled={item.disabled}
                    >
                        {item.icon ? (
                            <div className="flex min-w-0 items-center justify-center gap-2">
                                <item.icon className="h-4 w-4 shrink-0" />
                                <span className="whitespace-nowrap">
                                    {item.title}
                                </span>
                            </div>
                        ) : (
                            <span className="whitespace-nowrap">
                                {item.title}
                            </span>
                        )}
                    </Button>
                ))}
            </div>
        </div>
    );
}
