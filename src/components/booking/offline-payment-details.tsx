import type { BankDetails, BookingMode, OfflinePayChoice } from "@/lib/booking/offline-payment";
import { formatINR } from "@/lib/utils";

type OfflinePaymentDetailsProps = {
  bookingMode: BookingMode;
  payChoice: OfflinePayChoice;
  amountPaise: number;
  isDeposit: boolean;
  bank: BankDetails;
  holdHoursOffline: number;
  advanceDueHours: number;
  className?: string;
};

/** Explains how an offline booking is paid. Bank / UPI values come from settings. */
export function OfflinePaymentDetails({
  bookingMode,
  payChoice,
  amountPaise,
  isDeposit,
  bank,
  holdHoursOffline,
  advanceDueHours,
  className,
}: OfflinePaymentDetailsProps) {
  const isRequest = bookingMode === "REQUEST";

  return (
    <section className={className ?? "rounded-[2rem] border border-forest-900/10 bg-white/60 p-6 md:p-8"}>
      <h3 className="font-display text-2xl text-forest-900">How payment works</h3>
      {isRequest && (
        <p className="mt-3 leading-relaxed text-forest-900/75">
          This is a booking request — we hold the hut for {holdHoursOffline} hours while we confirm. Please don&apos;t pay
          until you hear back from us.
        </p>
      )}

      {payChoice === "PAY_AT_PROPERTY" ? (
        <p className="mt-3 leading-relaxed text-forest-900/75">
          Pay the full amount of {formatINR(amountPaise)} at the property on arrival. Cash, UPI or card.
        </p>
      ) : (
        <>
          <p className="mt-3 leading-relaxed text-forest-900/75">
            {isRequest ? "Once confirmed, transfer" : "Transfer"} the {isDeposit ? "advance" : "amount"} of{" "}
            <strong className="font-medium text-forest-900">{formatINR(amountPaise)}</strong> within {advanceDueHours} hours
            {isRequest ? " of our confirmation" : ""} by bank transfer or UPI, using your booking reference as the remark.
          </p>
          {bank.upiId || bank.accountNumber ? (
            <dl className="mt-4 grid gap-1.5 rounded-xl bg-sage-100 px-4 py-3 text-sm text-forest-900/80 sm:grid-cols-[9rem_1fr]">
              {bank.upiId && (
                <>
                  <dt className="text-forest-900/55">UPI</dt>
                  <dd className="font-medium">{bank.upiId}</dd>
                </>
              )}
              {bank.accountName && (
                <>
                  <dt className="text-forest-900/55">Account name</dt>
                  <dd>{bank.accountName}</dd>
                </>
              )}
              {bank.accountNumber && (
                <>
                  <dt className="text-forest-900/55">Account number</dt>
                  <dd>{bank.accountNumber}</dd>
                </>
              )}
              {bank.ifsc && (
                <>
                  <dt className="text-forest-900/55">IFSC</dt>
                  <dd>{bank.ifsc}</dd>
                </>
              )}
              {bank.bankName && (
                <>
                  <dt className="text-forest-900/55">Bank</dt>
                  <dd>{bank.bankName}</dd>
                </>
              )}
            </dl>
          ) : (
            <p className="mt-3 text-sm text-forest-900/70">
              We will send bank and UPI details after we confirm your request. Please do not transfer until then.
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-forest-900/60">
            After paying, reply to our email or WhatsApp us the UTR / transaction ID so we can match it quickly.
          </p>
        </>
      )}
    </section>
  );
}
