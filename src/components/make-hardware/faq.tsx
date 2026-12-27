import { Accordion } from "@base-ui/react/accordion";
import type { Faq } from "../../seo";
import { PlusIcon } from "./icons";

function FaqItem({ question, answer }: Faq) {
  return (
    <Accordion.Item className="group">
      <Accordion.Header>
        <Accordion.Trigger className="text-soot focus-ring flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 rounded-2xl bg-white px-5 py-3.5 text-left text-xl leading-tight font-bold tracking-[-0.01em] shadow-[0_6px_0_#e5709a] transition-[translate,box-shadow,background-color] duration-100 hover:bg-[#fff0f6] data-panel-open:translate-y-1.5 data-panel-open:bg-white data-panel-open:shadow-[0_1px_0_#e5709a]">
          {question}
          <PlusIcon className="size-4 shrink-0 transition-[rotate] duration-200 group-data-open:rotate-45" />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel
        className="text-soot h-(--accordion-panel-height) overflow-hidden text-lg leading-snug font-medium transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0"
        hiddenUntilFound
      >
        <p className="px-5 pt-5 pb-3 text-pretty">
          {answer.split("`").map((part, index) =>
            index % 2 === 1 ? (
              <code className="font-mono text-[0.875em] break-words" key={part}>
                {part}
              </code>
            ) : (
              part
            )
          )}
        </p>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

export function FaqKeys({ faqs }: { faqs: Faq[] }) {
  const middle = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, middle), faqs.slice(middle)];

  return (
    <Accordion.Root className="grid grid-cols-1 gap-x-5 gap-y-4 lg:grid-cols-2">
      {columns.map((column) => (
        <div className="flex flex-col gap-4" key={column[0].question}>
          {column.map((faq) => (
            <FaqItem key={faq.question} {...faq} />
          ))}
        </div>
      ))}
    </Accordion.Root>
  );
}
