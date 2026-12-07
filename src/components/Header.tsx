import { NavLink } from 'react-router-dom';
import { useAuth } from '../app/AuthContext';
import { Dropdown } from './ui/DropDown';
import { AlignLeftOutlined, ShoppingFilled } from '@ant-design/icons';
import { Icon } from './ui/Icon';
import { Button } from './ui';
import Typography from './ui/Typography';
import { Avatar } from './ui/Avatar';

export function Header() {
  const { logout } = useAuth();

  return (
    <header className="header">
      {/* Левая часть */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          flexShrink: 0,
        }}
      >
        <Dropdown
          variant="text"
          onSelect={(key) => {
            if (key === 'logout') logout();
          }}
          items={[
            { key: 'settings', label: 'Настройки' },
            { key: 'logout', label: 'Выйти', danger: true },
          ]}
          icon={<AlignLeftOutlined style={{ fontSize: 24 }} />}
        />

        <NavLink to="/">
          <Typography>Home</Typography>
        </NavLink>

        <NavLink to="/about">
          <Typography>Collections</Typography>
        </NavLink>
      </nav>

      {/* Правая часть */}
      <Icon src="/diamond.png" size={60} />
      <div style={{ display: 'flex' }}>
        <Button shape="circle" icon={<ShoppingFilled />} />
        <Button shape="round">Cart</Button>
      </div>
      <Avatar />
    </header>
  );
}
