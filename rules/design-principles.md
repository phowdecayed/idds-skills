# Design Principles

## IDDS
Source: https://design.inadigital.go.id/getting-started/overview/

| Principle | Official statement |
|---|---|
| Konsisten dan Mudah Dikenali | Show familiar patterns and elements so users feel calm and confident |
| Memberi Kepastian | Deliver information clearly and according to the rules so each step feels safe and correct |
| Mewakili Pengguna | Listen to and voice the needs of public servants (aparatur) so solutions are relevant and accepted by all sides |
| Menyederhanakan yang Kompleks | Simplify what is complicated; remove noise; focus on the core meaning |
| Desain yang Merangkul Semua | Everyone can access, understand and use the service comfortably |

## Skill convention: turning them into decisions

**Consistent**
- One layout per page type; the same action keeps the same label, position and style.
- The same status always gets the same word and color.

**Certainty**
- Every submission ends in an explicit confirmation (and a ticket number if there is one).
- Every failure says what happened and what to do next.
- Long processes show progress; destructive actions ask for confirmation.
- A disabled action that is not self-explanatory shows why.

**Users**
| User | Implication |
|---|---|
| Citizen | plain words, guided steps, requirements up front |
| Operator | queue, status, document completeness, fast repeated actions |
| Verifier | review summary, decision history, notes |
| Official | the decision and what it rests on, little else |
| Super admin | tenants, roles, audit trail |

**Complexity**
- Split long forms into 3-5 steps with a review before submit.
- Priority information first; optional detail behind progressive disclosure.
- Never hide required information in a tooltip.

**Inclusive**
- See `accessibility.md`. Design for small screens and slow networks too.
