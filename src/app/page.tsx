import { BorrowerDetail } from "./components/borrower/BorrowerDetail";
import { BorrowerPipeline } from "./components/borrower/BorrowerPipeline";
import { BrokerOverview } from "./components/broker/BrokerOverview";
import { Layout } from "./components/layout/Layout";
import { ToastProvider } from "./components/ui/toast";

export default function Home() {
  return (
    <ToastProvider>
      <Layout>
        {/* Borrower Pipeline - Left Panel */}
        <div className="lg:col-span-1">
          <BorrowerPipeline />
        </div>

        {/* Borrower Details - Center Panel */}
        <div className="lg:col-span-1">
          <BorrowerDetail />
        </div>

        {/* Broker Overview - Right Panel */}
        <div className="lg:col-span-1">
          <BrokerOverview />
        </div>
      </Layout>
    </ToastProvider>
  );
}
