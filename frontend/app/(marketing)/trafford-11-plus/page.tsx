import { Button } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Trafford 11+ and Cheshire Entrance Exam Tutor",
  description:
    "1-to-1 tutoring for the Trafford grammar school 11+ and independent school entrance exams around Manchester and Cheshire, from a qualified primary teacher in Lymm. In person or online.",
  path: "/trafford-11-plus",
});

const traffordSchools = [
  "Altrincham Grammar School for Boys",
  "Altrincham Grammar School for Girls",
  "Sale Grammar School",
  "Stretford Grammar School",
  "Urmston Grammar",
  "Loreto Grammar School (own test)",
  "St Ambrose College (own test)",
];

const independentSchools = [
  "The Manchester Grammar School",
  "Manchester High School for Girls",
  "Withington Girls' School",
  "Stockport Grammar School",
  "Cheadle Hulme School",
];

export default function TraffordElevenPlusPage() {
  return (
    <>
      <PageHeader
        title="Trafford 11+ and Cheshire entrance exams"
        subtitle="1-to-1 tutoring from Lymm, in person or online, for local grammar and independent school entry"
      />

      <section className="px-6 py-14">
        <div className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-muted">
          <p>
            I&apos;m a qualified primary teacher and former Head of Maths at a
            London prep school, now tutoring from Lymm. I work with families
            across Lymm, Warrington, Altrincham, Sale and Knutsford, preparing
            children for the Trafford grammar schools and for independent
            schools around Manchester and Cheshire.
          </p>

          <h2 className="pt-4 font-head text-3xl font-semibold text-ink">
            The Trafford 11+ is changing
          </h2>
          <p>
            Five Trafford grammar schools share one entrance test. For entry in
            September 2028 onwards the test is set by a new provider, and it
            moves away from a reasoning-heavy paper towards the Key Stage 2
            curriculum: one paper on English and maths, and one drawing on
            other KS2 subjects, covering work up to the end of Year 5. There is
            no creative writing. For September 2028 entry the test is sat in
            September of Year 6; from September 2029 entry it moves to the
            summer term of Year 5.
          </p>
          <p>
            That means children now in Years 3 and 4 need secure, broad
            classroom knowledge as much as exam technique. As a qualified
            primary teacher I know the whole KS2 curriculum, so lessons build
            real understanding in English and maths while practising the style
            of questions your child will meet.
          </p>
          <p className="text-base">
            Details can change from year to year, so always check the dates
            and registration process with your preferred school and{" "}
            <a
              href="https://www.trafford.gov.uk/schools-and-learning/starting-school-and-admissions/starting-secondary-school/entrance-test-grammar-schools"
              className="text-blue-deep hover:underline"
              rel="noopener"
            >
              Trafford Council
            </a>
            .
          </p>

          <div className="grid gap-6 pt-4 sm:grid-cols-2">
            <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
              <h3 className="font-head text-xl font-semibold text-ink">
                Trafford grammar schools
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-base">
                {traffordSchools.map((school) => (
                  <li key={school}>{school}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
              <h3 className="font-head text-xl font-semibold text-ink">
                Independent schools nearby
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-base">
                {independentSchools.map((school) => (
                  <li key={school}>{school}</li>
                ))}
              </ul>
              <p className="mt-3 text-base">
                These set their own English, maths and reasoning papers, and I
                tailor practice to each one.
              </p>
            </div>
          </div>

          <h2 className="pt-4 font-head text-3xl font-semibold text-ink">
            How lessons work
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              A free 15-minute chat, then a first session to see where your
              child is.
            </li>
            <li>
              Weekly 1-to-1 lessons in person in Lymm, or online, on weekdays.
            </li>
            <li>Written and verbal feedback for parents after every lesson.</li>
            <li>
              Timed practice papers in the run-up to the test, marked with
              clear next steps.
            </li>
          </ul>
          <p>
            See my{" "}
            <Link href="/rates" className="text-blue-deep hover:underline">
              rates
            </Link>{" "}
            and{" "}
            <Link href="/approach" className="text-blue-deep hover:underline">
              approach
            </Link>
            , or get in touch to talk about your child.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/contact">Book a free 15-minute chat</Button>
            <Button href="/subjects" variant="outline">
              All subjects
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
