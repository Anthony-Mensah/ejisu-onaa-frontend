import { Badge } from '@/components/ui/badge'
import type { ProjectStatus } from '@/data/projects'
import { cn } from '@/lib/utils'

const statusTone: Record<ProjectStatus, string> = {
  operational:
    'border-heritage-gold/40 bg-heritage-gold/15 text-forest-green',
  launched: 'border-forest-green/25 bg-forest-green/10 text-forest-green',
  active: 'border-forest-green/20 bg-soft-sage text-forest-green',
  government: 'border-border bg-background text-charcoal',
  documented: 'border-border bg-muted text-muted-foreground',
}

type ProjectStatusBadgeProps = {
  status: ProjectStatus
  label: string
  className?: string
  onDark?: boolean
}

export function ProjectStatusBadge({
  status,
  label,
  className,
  onDark = false,
}: ProjectStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        statusTone[status],
        onDark &&
          'border-warm-ivory/35 bg-warm-ivory/10 text-warm-ivory',
        className,
      )}
    >
      {label}
    </Badge>
  )
}
