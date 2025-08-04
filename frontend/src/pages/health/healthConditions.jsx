import React from "react";

const HTermsAndConditions = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 text-gray-800 font-sans">
      <h1 className="text-2xl md:text-3xl font-bold text-[#890C25] mb-6">
        "TERMS AND CONDITIONS Health Card Application & Claim Process"
      </h1>

      <div className="space-y-6 text-sm md:text-base leading-relaxed">
        <div>
          <h2 className="font-bold">1. Validity:</h2>
          <p>The health card is valid for 1 year from the date of activation.</p>
        </div>

        <div>
          <h2 className="font-bold">2. Renewal:</h2>
          <p>The card must be renewed annually for continued benefits. Renewal charges may vary.</p>
        </div>

        <div>
          <h2 className="font-bold">3. Non-Transferable:</h2>
          <p>The health card is issued in the name of the applicant and is non-transferable.</p>
        </div>

        <div>
          <h2 className="font-bold">4. Coverage Limits:</h2>
          <p>
            Services and discounts may vary based on the provider and are subject to terms agreed
            with each partner.
          </p>
        </div>

        <div>
          <h2 className="font-bold">5. No Cash Reimbursements:</h2>
          <p>
            The card can only be used at listed partner facilities. No reimbursements will be made
            for services availed outside the network.
          </p>
        </div>

        <div>
          <h2 className="font-bold">6. Application Fee:</h2>
          <p>The Rs. 400/- fee is non-refundable, even if the card is unused or lost.</p>
        </div>

        <div>
          <h2 className="font-bold">7. Misuse or Fraud:</h2>
          <p>
            Any misuse of the health card will result in immediate suspension and possible legal
            action.
          </p>
        </div>

        <div>
          <h2 className="font-bold">8. Loss or Replacement:</h2>
          <p>For lost cards, a replacement fee of Rs. 100/- will be charged.</p>
        </div>

        <div>
          <h2 className="font-bold">9. Limited Liability:</h2>
          <p>
            The health card provider is not liable for any medical negligence or issues arising from
            third-party healthcare services.
          </p>
        </div>

        <div>
          <h2 className="font-bold">10. Modifications:</h2>
          <p>
            The company reserves the right to update, modify, or discontinue the card features,
            pricing, or terms at any time with or without prior notice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HTermsAndConditions;
