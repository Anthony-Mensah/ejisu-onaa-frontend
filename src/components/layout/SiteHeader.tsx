import { useEffect, useState } from 'react'
import { Menu } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'

import { BrandLogo } from '@/components/BrandLogo'
import { Container } from '@/components/Container'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { navItems, site } from '@/data/site'
import { cn } from '@/lib/utils'

function isActivePath(pathname: string, path: string) {
  if (path === '/') return pathname === '/'
  return pathname === path || pathname.startsWith(`${path}/`)
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'relative px-2.5 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-200',
    isActive
      ? 'text-forest-green after:absolute after:inset-x-2.5 after:bottom-0 after:h-px after:bg-heritage-gold'
      : 'text-charcoal/75 hover:text-forest-green',
  )

export function SiteHeader() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const primaryItems = navItems.filter((item) => item.path !== '/contact')

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300',
        scrolled
          ? 'border-border/70 bg-warm-ivory/95 shadow-soft supports-backdrop-filter:backdrop-blur-md'
          : 'border-transparent bg-warm-ivory',
      )}
    >
      <Container
        width="wide"
        className="flex h-[4.5rem] items-center justify-between gap-4 md:h-[5rem]"
      >
        <BrandLogo className="shrink-0" size="md" />

        {/* Desktop navigation */}
        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary"
        >
          <NavigationMenu viewport={false} className="max-w-none">
            <NavigationMenuList className="gap-0.5">
              {primaryItems.map((item) => {
                if ('children' in item && item.children) {
                  const active = isActivePath(location.pathname, item.path)
                  return (
                    <NavigationMenuItem key={item.path}>
                      <NavigationMenuTrigger
                        className={cn(
                          'h-auto rounded-md bg-transparent px-2.5 py-2 text-[0.8125rem] font-medium tracking-wide hover:bg-transparent focus:bg-transparent data-open:bg-transparent data-popup-open:bg-transparent',
                          active
                            ? 'text-forest-green'
                            : 'text-charcoal/75 hover:text-forest-green',
                        )}
                      >
                        {item.shortLabel}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="min-w-[22rem] p-2">
                        <ul className="grid gap-1">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <NavigationMenuLink asChild>
                                <Link
                                  to={child.path}
                                  className="block rounded-md p-3 hover:bg-soft-sage/80 focus:bg-soft-sage/80"
                                >
                                  <div className="font-medium text-forest-green">
                                    {child.label}
                                  </div>
                                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                    {child.description}
                                  </p>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  )
                }

                return (
                  <NavigationMenuItem key={item.path}>
                    <NavLink to={item.path} className={linkClass} end={item.path === '/'}>
                      {item.shortLabel}
                    </NavLink>
                  </NavigationMenuItem>
                )
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild size="sm" className="ml-3">
            <Link to="/contact">Contact Us</Link>
          </Button>
        </nav>

        {/* Mobile / tablet */}
        <div className="flex items-center gap-2 xl:hidden">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex">
            <Link to="/contact">Contact Us</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,22rem)] gap-0 bg-warm-ivory p-0"
            >
              <SheetHeader className="border-b border-border/60 px-5 py-5 text-left">
                <SheetTitle className="sr-only">Site navigation</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate the {site.name} website.
                </SheetDescription>
                <BrandLogo as="span" />
              </SheetHeader>

              <nav
                className="flex flex-1 flex-col gap-1 px-3 py-4"
                aria-label="Mobile primary"
              >
                {navItems.map((item) => {
                  const active = isActivePath(location.pathname, item.path)
                  return (
                    <div key={item.path}>
                      <Link
                        to={item.path}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'block rounded-md px-3 py-3 text-[0.9375rem] font-medium transition-colors duration-200',
                          active
                            ? 'bg-soft-sage text-forest-green'
                            : 'text-charcoal hover:bg-soft-sage/70',
                        )}
                        aria-current={active ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                      {'children' in item && item.children ? (
                        <ul className="mb-2 ml-3 border-l border-border/70 pl-3">
                          {item.children.slice(1).map((child) => (
                            <li key={child.label}>
                              <Link
                                to={child.path}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-forest-green"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  )
                })}
              </nav>

              <div className="mt-auto border-t border-border/60 p-5">
                <Button asChild className="w-full" size="lg">
                  <Link to="/contact" onClick={() => setMobileOpen(false)}>
                    Contact Us
                  </Link>
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  {site.tagline}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  )
}
