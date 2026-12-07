import { NavLink } from 'react-router-dom';
import { Text } from '../components/ui/Text';
import { Input } from '../components/ui';
import { Card, Button } from '../components/ui';

export default function Home() {
  return (
    <>
      <nav style={{ display: 'flex', flexDirection: 'column', width: '1px' }}>
        <NavLink to="/man">
          <Text variant="label">MAN</Text>
        </NavLink>
        <NavLink to="/woman">
          <Text variant="label">WOMAN</Text>
        </NavLink>
        <NavLink to="/kids">
          <Text variant="label">KIDS</Text>
        </NavLink>
      </nav>
      <Input />
      <Card
        title="Оплата"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdBY4Rsp8fgG-XmdQCviqtCaqCd1uBRP_GbKBVPmsu5A&s=10"
        variant="horizantal"
        actions={<Button>Подробнее</Button>}
      >
        Оплатите товар здесь
      </Card>
    </>
  );
}
