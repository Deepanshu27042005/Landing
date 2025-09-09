export default function Rewards() {
  return (
    <section className="container py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-extrabold tracking-tight">Rewards</h1>
        <p className="mt-3 text-foreground/70">
          Redeem Surya points for goodies and learning subscriptions. Neer points trigger verified community actions like tree plantation and cleanup drives once thresholds are met.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border p-6">
            <h3 className="font-semibold">Neer Points</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Community milestones: 500 points = sponsor a local cleanup or plant 10 trees with partners. Transparent on-chain style logs.
            </p>
          </div>
          <div className="rounded-xl border p-6">
            <h3 className="font-semibold">Surya Points</h3>
            <p className="mt-2 text-sm text-foreground/70">
              Earned by personal actions verified by ML. Redeem for library passes, course subscriptions, or eco-goodies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
