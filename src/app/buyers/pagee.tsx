import { fakeBuyers } from '@/lib/db/fake-data';

export default function BuyersPage() {
  return (
    <div>
      <h1>Buyer Leads</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>City</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {fakeBuyers.map((buyer) => (
            <tr key={buyer.id}>
              <td>{buyer.fullName}</td>
              <td>{buyer.phone}</td>
              <td>{buyer.city}</td>
              <td>{buyer.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}