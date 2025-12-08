import { Input, Body1, Button, Card, CardFooter, CardHeader } from "@fluentui/react-components";
import { Pivot, PivotItem } from '@fluentui/react';
import '../../index.css';

function PlaceholderCard({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <Card style={{ padding: 12, marginBottom: 12 }}>
      <CardHeader>
        <Body1>{title}</Body1>
      </CardHeader>
      <div style={{ marginTop: 8 }}>{children}</div>
      <CardFooter>
        <Button appearance="secondary">Manage</Button>
      </CardFooter>
    </Card>
  );
}

export default function Admin() {
  return (
    <div style={{ padding: 16 }}>
      <h2>Admin Console</h2>

      <Pivot aria-label="Admin sections">
        <PivotItem headerText="Restaurant">
          <PlaceholderCard title="Restaurant Details">
            <div>Name: Example Resto</div>
            <div>Address: 123 Main St</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="primary">Edit Restaurant</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Customer">
          <PlaceholderCard title="Customers">
            <div>List of customers will appear here.</div>
            <div style={{ marginTop: 8 }}>
              <Input placeholder="Search customers" />
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Menu Items">
          <PlaceholderCard title="Menu Items">
            <div>Menu items table / editor goes here.</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="primary">Add Item</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Orders">
          <PlaceholderCard title="Orders">
            <div>Recent orders and status updates.</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="secondary">View Orders</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Payments">
          <PlaceholderCard title="Payments">
            <div>Payments summary and reconciliation tools.</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="secondary">Reconcile</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Delivery Agents">
          <PlaceholderCard title="Delivery Agents">
            <div>Manage delivery agents and assignments.</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="secondary">Assign Agent</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>

        <PivotItem headerText="Feedback">
          <PlaceholderCard title="Feedback">
            <div>Customer feedback, ratings and comments.</div>
            <div style={{ marginTop: 8 }}>
              <Button appearance="secondary">Review Feedback</Button>
            </div>
          </PlaceholderCard>
        </PivotItem>
      </Pivot>
    </div>
  );
}
