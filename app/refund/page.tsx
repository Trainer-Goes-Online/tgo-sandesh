import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Refund & Guarantee Policy',
  description:
    'The Permanent Physique Transformation Programme fee and The Last Restart™ Double Guarantee: what it covers and how to claim it.',
  robots: { index: false, follow: false },
};

/* The client's "Refund & Guarantee Policy" copy (11 Dec 2026), verbatim.
   It replaced the earlier page, which carried the ₹97 booking-fee clause and
   the guarantee block from the landing copy. */
const UPDATED = '11 December 2026';

const CLAUSES: Clause[] = [
  {
    id: 'programme-fee',
    heading: '1. Programme Fee & Refund Policy',
    nav: 'Programme fee & refunds',
    body: (
      <>
        <p>
          The Permanent Physique Transformation Programme involves personalised assessments,
          nutrition planning, training programming, progress monitoring and dedicated coaching
          time.
        </p>
        <p>
          Once the programme has commenced and personalised coaching services have been initiated,
          the programme fee is non-refundable in cases of voluntary withdrawal, change of mind,
          personal commitments, lack of participation or discontinuation by the client, subject to
          applicable law.
        </p>
        <p>
          The Last Restart™ Double Guarantee provides additional coaching support under the
          applicable conditions. It is not a money-back guarantee.
        </p>
      </>
    ),
  },
  {
    id: 'double-guarantee',
    heading: '2. The Last Restart™ Double Guarantee',
    nav: 'The Double Guarantee',
    body: (
      <>
        <h3>Guarantee 01: 100% Results Guarantee</h3>
        <p>
          <b>Get Results Or We&rsquo;ll Coach You For Free.</b>
        </p>
        <p>
          If you consistently follow your personalised nutrition and training programme for 90
          days and do not achieve a visible physique transformation, we will continue coaching you
          at no additional cost until a visible transformation is achieved, provided you meet the
          eligibility conditions outlined below.
        </p>

        <h4>Eligibility Conditions</h4>
        <p>To qualify for the 100% Results Guarantee, you must:</p>
        <ul>
          <li>
            Complete the initial assessment and provide accurate information regarding your
            health, lifestyle, training history and fitness goals.
          </li>
          <li>
            Consistently follow the personalised nutrition and training plan prescribed by your
            coach throughout the programme.
          </li>
          <li>
            Complete the agreed training sessions and follow the recommended nutrition guidelines,
            including any adjustments made during the programme.
          </li>
          <li>
            Submit all required weekly check-ins, progress photographs, body measurements and other
            requested progress data.
          </li>
          <li>
            Attend all scheduled coaching and review calls, or reschedule them with prior
            communication.
          </li>
          <li>
            Communicate any difficulties, injuries, health concerns, travel plans or changes in
            your routine that may affect your ability to follow the programme.
          </li>
          <li>
            Avoid making significant independent changes to your prescribed nutrition, training or
            supplementation plan without consulting your coach.
          </li>
          <li>
            Continue meeting the above requirements during any extended coaching period provided
            under this guarantee.
          </li>
        </ul>

        <h4>Assessment of Results</h4>
        <p>
          Your transformation will be assessed against your starting condition and the individual
          transformation objectives agreed upon at the beginning of your programme.
        </p>
        <p>Progress may be evaluated using:</p>
        <ul>
          <li>Changes in body weight, where relevant to your goal.</li>
          <li>Changes in waist circumference and other relevant body measurements.</li>
          <li>Visible changes in physique through comparable progress photographs.</li>
          <li>Improvements in muscular development and body composition.</li>
        </ul>
        <p>
          The assessment will consider these indicators collectively, based on the nature of your
          agreed transformation goal.
        </p>
        <p>
          As every individual begins with a different body composition, training history and
          physical capacity, the guarantee does not promise a fixed amount of weight loss, muscle
          gain, body fat reduction or a specific physical appearance for every client.
        </p>
        <p>
          If the assessment establishes that a visible transformation has not been achieved
          despite meeting the eligibility conditions, additional coaching will be provided at no
          extra cost until a visible transformation is achieved.
        </p>

        <h3>Guarantee 02: 6-Month Results Protection Guarantee</h3>
        <p>
          <b>Your Results Are Protected Even After Your Coaching Ends.</b>
        </p>
        <p>
          If your physique progress begins to decline within six months of successfully completing
          the Permanent Physique Transformation Programme, despite consistently following the
          recommended post-programme nutrition and training guidelines, we will personally help you
          get back on track at no additional cost.
        </p>

        <h4>Eligibility Conditions</h4>
        <p>To qualify for the 6-Month Results Protection Guarantee, you must:</p>
        <ul>
          <li>
            Successfully complete the original 90-day coaching programme, including any applicable
            extended coaching period.
          </li>
          <li>
            Complete the final maintenance phase and receive your personalised post-programme
            nutrition and training guidelines.
          </li>
          <li>Continue following the recommended guidelines after completing the programme.</li>
          <li>
            Maintain reasonable records of your nutrition, training, body weight and physique
            progress, as recommended by your coach.
          </li>
          <li>
            Inform us promptly if you notice a decline in your physique or a significant reversal
            of your achieved results.
          </li>
          <li>
            Provide relevant progress photographs, body measurements and other reasonably requested
            information to help us assess the situation.
          </li>
          <li>
            Follow the corrective nutrition and training recommendations provided during the
            additional support period.
          </li>
        </ul>

        <h4>Scope of the Results Protection Guarantee</h4>
        <p>
          The six-month protection period begins from the official completion date of your
          coaching programme.
        </p>
        <p>
          Eligible clients will receive a reassessment of their current physique, a review of the
          factors contributing to their decline in progress, and appropriate adjustments to their
          nutrition and training strategy, along with the coaching support reasonably required to
          help them get back on track.
        </p>
        <p>
          This guarantee does not constitute six additional months of continuous personal
          coaching, unlimited consultations or a new physique transformation programme.
        </p>
        <p>
          The support provided under this guarantee is intended to help you recover the progress
          achieved during your original programme, rather than pursue new or unrelated physique
          goals.
        </p>
      </>
    ),
  },
  {
    id: 'not-covered',
    heading: '3. Circumstances Not Covered Under the Guarantees',
    nav: 'What is not covered',
    body: (
      <>
        <p>
          The guarantees may not apply where the absence or reversal of results is attributable
          to:
        </p>
        <ul>
          <li>Consistent failure to follow the prescribed nutrition or training guidelines.</li>
          <li>
            Repeatedly missed check-ins, coaching calls or failure to provide required progress
            information without prior communication.
          </li>
          <li>Voluntary discontinuation of the programme before completion.</li>
          <li>Significant changes to the prescribed plan without consulting the coach.</li>
          <li>
            Providing inaccurate or incomplete information that materially affects the coaching
            process.
          </li>
          <li>Failure to follow the recommended post-programme maintenance guidelines.</li>
          <li>
            Medical conditions, injuries or other circumstances that prevent safe participation or
            materially affect the expected results, where reasonable programme adjustments are
            insufficient.
          </li>
        </ul>
        <p>
          Each situation will be assessed individually, taking into consideration the
          client&rsquo;s circumstances, communication, participation and documented progress.
        </p>
        <p>
          Work commitments, business travel, social occasions and changes in routine do not
          automatically disqualify a client from the guarantees, provided these circumstances are
          communicated and the agreed alternative recommendations are followed.
        </p>
      </>
    ),
  },
  {
    id: 'how-to-claim',
    heading: '4. How to Claim Your Guarantee',
    nav: 'How to claim',
    body: (
      <>
        <p>
          To request support under either guarantee, you must contact us through the official
          coaching communication channel and provide the relevant information required to assess
          your eligibility.
        </p>
        <p>
          For the 100% Results Guarantee, the request should be made during the final programme
          assessment or within 7 days of programme completion.
        </p>
        <p>
          For the 6-Month Results Protection Guarantee, the request must be made within six months
          of the official programme completion date.
        </p>
        <p>
          We will review your initial assessment, progress records, check-ins, programme adherence
          and relevant circumstances to determine whether the applicable guarantee conditions have
          been met.
        </p>
        <p>
          If your claim is eligible, we will communicate the additional coaching or corrective
          support to be provided at no additional cost.
        </p>
      </>
    ),
  },
  {
    id: 'individual-results',
    heading: '5. Individual Results & Client Responsibility',
    nav: 'Individual results',
    body: (
      <>
        <p>
          The Last Restart™ is a personalised natural physique coaching programme. Individual
          results may vary depending on starting body composition, training experience, health,
          recovery, lifestyle and consistency.
        </p>
        <p>
          The weight-loss range, transformation photographs and client success stories presented
          on our website illustrate possible outcomes and previous client experiences. They do not
          represent a guaranteed individual outcome.
        </p>
        <p>
          Our responsibility is to provide professional coaching, personalised recommendations,
          appropriate adjustments and the support outlined in your programme.
        </p>
        <p>
          Your responsibility is to consistently implement the agreed recommendations, communicate
          honestly and actively participate in your transformation.
        </p>
      </>
    ),
  },
  {
    id: 'health-safety',
    heading: '6. Health & Safety',
    nav: 'Health & safety',
    body: (
      <>
        <p>
          Our coaching services are intended for fitness, nutrition and physique development and
          are not a substitute for medical diagnosis or treatment.
        </p>
        <p>
          Clients are responsible for disclosing relevant medical conditions, injuries and
          medications before commencing the programme and obtaining medical clearance where
          necessary.
        </p>
        <p>
          Your health and safety will always take priority over transformation timelines and
          physique targets.
        </p>
      </>
    ),
  },
  {
    id: 'acceptance',
    heading: '7. Acceptance of Terms',
    nav: 'Acceptance of terms',
    body: (
      <>
        <p>
          By enrolling in the Permanent Physique Transformation Programme, you acknowledge that you
          have read, understood and agreed to this Refund &amp; Guarantee Policy and the
          applicable programme terms and conditions.
        </p>
        <p>
          Nothing in this policy is intended to exclude or restrict any consumer rights or remedies
          available under applicable law.
        </p>
        <p>
          For any questions regarding this policy or your eligibility under The Last Restart™
          Double Guarantee, please contact us through our official support channel.
        </p>
        <p>
          <b>The Last Restart™ by Sandesh Soans</b>
          <br />
          Built Around Your Job. Coached 1-on-1 By Sandesh. Made Permanent.
        </p>
      </>
    ),
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Refund & Guarantee Policy"
      title={
        <>
          Refund &amp; Guarantee <em>Policy</em>
        </>
      }
      lede={
        <>
          <p>
            At <b>The Last Restart™ by Sandesh Soans</b>, our objective is to help you achieve a
            natural physique transformation and develop the knowledge and skills required to
            maintain your results independently.
          </p>
          <p>
            We stand behind our coaching through <b>The Last Restart™ Double Guarantee</b>, subject
            to the terms and conditions outlined below.
          </p>
        </>
      }
      clauses={CLAUSES}
      updated={UPDATED}
      close={{
        heading: (
          <>
            Questions about the <em>guarantee</em>?
          </>
        ),
        body: 'Write to us at the email address below.',
      }}
    />
  );
}
