// Drawn phone beside "Our story" on About: a customer's enquiry and an instant reply. Decorative, so hidden
// from screen readers; the story text says the same thing.
export function StoryIllustration({ business, customer, reply, status }: { business: string; customer: string; reply: string; status: string }) {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[300px] rounded-[36px] bg-ink p-3 lg:mx-0">
      <div className="flex flex-col gap-4 rounded-[26px] bg-paper p-5 text-sm text-ink">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <span className="size-9 shrink-0 rounded-full bg-peach" />
          <p className="font-semibold">{business}</p>
        </div>
        <p className="mr-auto max-w-[85%] rounded-[16px] rounded-bl-[4px] bg-mist px-4 py-3">{customer}</p>
        <p className="ml-auto max-w-[85%] rounded-[16px] rounded-br-[4px] bg-peach px-4 py-3">{reply}</p>
        <p className="flex items-center justify-end gap-2 text-xs text-graphite">
          <span className="size-2 rounded-full bg-signal" />
          {status}
        </p>
      </div>
    </div>
  );
}
