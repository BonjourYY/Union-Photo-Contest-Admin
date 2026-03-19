import { AppShell, Burger, Group, NavLink, ScrollArea, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { appRoutes } from '@/routes/app-routes';
import type { RouteObject } from 'react-router';

interface NavItem {
  label: string;
  path?: string;
  children?: NavItem[];
}

function extractNavItems(routes: RouteObject[]): NavItem[] {
  return routes.flatMap((route) => {
    const handle = route.handle as { label?: string; navPath?: string; navGroup?: boolean } | undefined;
    if (!handle?.label) return [];

    if (handle.navGroup && route.children) {
      return [{ label: handle.label, children: extractNavItems(route.children) }];
    }

    if (handle.navPath) {
      return [{ label: handle.label, path: handle.navPath }];
    }

    return [];
  });
}

const navItems: NavItem[] = extractNavItems(appRoutes);

interface NavItemNodeProps {
  item: NavItem;
  currentPath: string;
  onNavigate: (path: string) => void;
}

function NavItemNode({ item, currentPath, onNavigate }: NavItemNodeProps) {
  if (item.children) {
    const isChildActive = item.children.some((c) => c.path === currentPath);
    return (
      <NavLink
        label={item.label}
        defaultOpened={isChildActive}
        childrenOffset={16}
      >
        {item.children.map((child) => (
          <NavItemNode
            key={child.path}
            item={child}
            currentPath={currentPath}
            onNavigate={onNavigate}
          />
        ))}
      </NavLink>
    );
  }

  return (
    <NavLink
      label={item.label}
      active={currentPath === item.path}
      onClick={() => item.path && onNavigate(item.path)}
    />
  );
}

export function Layout() {
  const [opened, { toggle }] = useDisclosure();
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <AppShell
      padding="xl"
      header={{ height: 60 }}
      layout='default'
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Text fw={600}>Xiangqu Admin</Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar>
        <AppShell.Section grow component={ScrollArea} p="xs">
          {navItems.map((item) => (
            <NavItemNode
              key={item.path ?? item.label}
              item={item}
              currentPath={location.pathname}
              onNavigate={navigate}
            />
          ))}
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
