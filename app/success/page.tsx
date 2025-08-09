export default function Success(){
  return <div className="min-h-screen grid place-items-center p-8">
    <div className="max-w-md text-center space-y-4">
      <h1 className="text-3xl font-bold">Payment successful 🎉</h1>
      <p className="text-slate-600">Thank you! Your order has been processed. A receipt was sent to your email.</p>
      <a href="/" className="text-indigo-600 underline">Back to home</a>
    </div>
  </div>;
}
