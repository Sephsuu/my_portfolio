"use client";

import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export function MockDataNotice() {
    return (
        <Dialog defaultOpen>
            <DialogContent className="overflow-hidden rounded-none border-border bg-background p-0 text-foreground sm:max-w-md">
                <div className="h-1.5 bg-primary" />
                <div className="p-6 pt-5 sm:p-7 sm:pt-6">
                    <DialogHeader>
                        <div className="flex items-center gap-3">
                            <div className="mb-2 flex size-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                                <ShieldCheck className="size-5" aria-hidden="true" />
                            </div>
                            <DialogTitle className="text-xl">Mock data notice</DialogTitle>
                        </div>
                        <DialogDescription className="pt-1 text-base leading-relaxed text-muted-foreground">
                            The images showcased in this project use mock data because the actual project data is confidential.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="mt-6">
                        <DialogClose asChild>
                            <Button className="border bg-primary text-primary-foreground hover:bg-background hover:border-primary hover:text-primary rounded-none">
                                I understand
                            </Button>
                        </DialogClose>
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
}
