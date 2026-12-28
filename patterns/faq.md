# FAQ and Help

**IDDS** (https://design.inadigital.go.id/pattern/faq/guide/): *grouped* by topic;
*ungrouped* when fewer than 10 questions; *highlight* layout with questions on the left
and their answers on the right (desktop, many questions). The accompanying image instead shows a
two-column grid with each answer under its question, always open; follow the text unless the
product owner picks the image.

## Skill convention

Order: title and short intro → search → categories → `Accordion` list → contact path.

- Questions in the user's words ("Bagaimana cara mengubah nomor ponsel?").
- Answer first sentence answers; steps as a numbered list.
- Accordion: one open at a time.
- Search filters questions and answers; with no result say so and offer contact.
- Do not invent answers, fees or deadlines.

```tsx
import { Accordion, AccordionGroup } from '@idds/react'

<AccordionGroup>
  {items.map((item) => (
    <Accordion key={item.id} title={item.question}>
      <p>{item.answer}</p>
    </Accordion>
  ))}
</AccordionGroup>
```

Check the rendered group for the single-open behavior and keyboard support in your version.

## Checklist
Grouped if 10 or more · search with no-result state · usable by keyboard · contact path ·
content confirmed by the owner.
