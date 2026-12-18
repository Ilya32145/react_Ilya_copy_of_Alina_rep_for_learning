import { NavLink } from 'react-router-dom';
import { Input, Typography } from '../components/ui';
import { Card, Button } from '../components/ui';

export default function Home() {
  return (
    <>
      <nav style={{ display: 'flex', flexDirection: 'column', width: '1px' }}>
        <NavLink to="/man">
          <Typography variant="label" text="MAN"></Typography>
        </NavLink>
        <NavLink to="/woman">
          <Typography variant="label" text="WOMAN"></Typography>
        </NavLink>
        <NavLink to="/kids">
          <Typography variant="label" text="KIDS"></Typography>
        </NavLink>
      </nav>
      <Input />
      <Card
        title="Оплата"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdBY4Rsp8fgG-XmdQCviqtCaqCd1uBRP_GbKBVPmsu5A&s=10"
        variant="horizontal"
        actions={<Button>Подробнее</Button>}
      >
        Оплатите товар здесь
      </Card>
    </>
  );
}
