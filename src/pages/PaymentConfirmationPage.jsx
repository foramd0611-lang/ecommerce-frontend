import { Link, useLocation, useParams } from "react-router-dom";

function PaymentConfirmationPage() {
  const { orderId } = useParams();
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="mx-auto max-w-2xl rounded-4xl bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-700">
        ✓
      </div>
      <h1 className="mt-5 text-3xl font-extrabold">Payment Confirmed</h1>
      <p className="mt-2 text-slate-600">
        This is a dummy confirmation page for your ecommerce flow.
      </p>

      <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-left text-sm text-emerald-950">
        <p>
          <span className="font-semibold">Order ID:</span> {orderId}
        </p>
        <p className="mt-2">
          <span className="font-semibold">Status:</span>{" "}
          {order?.status || "confirmed"}
        </p>
        <p className="mt-2">
          <span className="font-semibold">Amount:</span> $
          {order?.total?.toFixed?.(2) ?? "0.00"}
        </p>
      </div>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          to="/orders"
          className="rounded-full bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
        >
          View My Orders
        </Link>
        <Link
          to="/shop"
          className="rounded-full bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          Continue Shopping
        </Link>
        <Link
          to="/cart"
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          View Cart
        </Link>
      </div>
    </div>
  );
}

export default PaymentConfirmationPage;
