export default function Stripe({ color, size }) {
  return (
    <div style={{ backgroundColor: color, flex: size, width: '100%' }}></div>
  );
}