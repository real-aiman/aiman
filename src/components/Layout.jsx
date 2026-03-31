import Stripe from './Stripe';

export default function Layout() {
  return (
    <div className="stripe-container-column">
      <Stripe color="#FCD116" size={2} /> 
      <Stripe color="#003893" size={1} />
      <Stripe color="#CE1126" size={1} />
    </div>
  );
}