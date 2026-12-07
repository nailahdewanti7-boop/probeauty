import { Sparkles } from 'lucide-react';
import type { ComponentProps } from 'react';

export default function AppLogoIcon(props: ComponentProps<typeof Sparkles>) {
    return <Sparkles {...props} />;
}