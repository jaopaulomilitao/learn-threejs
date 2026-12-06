// editor toolbar button: ghost icon button that shows the tiptap state with aria-pressed and a raised plate
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ExtensionButtonProps {
    icon: LucideIcon;
    // accessible name and tooltip, e.g. "Negrito"
    label: string;
    // whether the tiptap mark or node is active at the selection; leave out for one-shot actions
    isActive?: boolean;
    onClick: () => void;
}

const ExtensionButton = ({ icon: Icon, label, isActive, onClick }: ExtensionButtonProps) => (
    <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={label}
        aria-pressed={isActive}
        title={label}
        onClick={onClick}
        className={cn(isActive && 'surface-raise text-foreground hover:bg-transparent')}
    >
        <Icon />
    </Button>
);

export default ExtensionButton;
