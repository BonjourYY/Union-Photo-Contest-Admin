import { AppShell, Burger, Group, NavLink, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Outlet, useLocation, useNavigate } from 'react-router';

interface NavItem {
  label: string;
  path?: string;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  { label: '首页', path: '/' },
  { label: '基地', path: '/base' },
  { label: '场馆活动', path: '/venue-activity' },
  { label: '议事厅', path: '/forum' },
  { label: '活动', path: '/activity' },
  {
    label: '内容管理',
    children: [
      { label: '新闻', path: '/news' },
      { label: '资料审核', path: '/data-review' },
      { label: '路线', path: '/route' },
    ],
  },
];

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
      padding="md"
      header={{ height: 60 }}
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

      <AppShell.Navbar p="xs">
        {navItems.map((item) => (
          <NavItemNode
            key={item.path ?? item.label}
            item={item}
            currentPath={location.pathname}
            onNavigate={navigate}
          />
        ))}
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
