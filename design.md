# HearthLedger — UI Design Specification

## 1. Product overview
- **Product:** HearthLedger
- **Type:** Personal Finance Management Dashboard
- **Primary tasks:** Review net worth and cash flow, understand spending, track bills, allocate budgets, monitor savings funds and financial goals.
- **Screens:** Overview and Dashboard
- **Visual direction:** Minimalist corporate dashboard with warm editorial styling.

## 2. Design tokens

| Token | Value | Usage |
|---|---|---|
| Forest Green | `#29372C` | Sidebar, income chart, primary dark surfaces |
| Warm Off-White | `#F7F4EF` | Main application background |
| Soft Cream | `#FCFAF7` | Cards and input surfaces |
| Muted Gold | `#B99458` | Active navigation, expense chart, progress |
| Light Sand | `#D9C7A5` | Secondary chart segments |
| Charcoal | `#292923` | Primary text |
| Warm Gray | `#89867F` | Secondary text |
| Soft Divider | `#E7E2DA` | Borders and separators |

> Color values are visual estimates from the supplied reference image.

## 3. Typography
- **Page titles:** Serif, regular weight, approximately 22–26px.
- **Large financial figures:** Serif or serif-like, approximately 20–26px.
- **Section labels:** Sans-serif, uppercase, semibold, 10–12px, slight letter spacing.
- **Body and navigation:** Sans-serif, 11–13px.
- **Captions:** Sans-serif, 9–10px.
- Use tabular numerals for currency and aligned financial values.

## 4. Layout system
- Desktop shell: fixed left sidebar + flexible main content.
- Sidebar target width: 220–250px.
- Main content padding: 20–28px.
- Card padding: 14–18px.
- Card gutters: 10–14px.
- Section spacing: 14–20px.
- Card radius: 8–12px.
- Outer shell radius (when shown in a device frame): 20–26px.
- Use thin borders and restrained shadows; avoid glassmorphism.

## 5. Shared application shell
### Sidebar
Brand:
- Outline house icon
- HearthLedger
- FINANCIAL COMMAND CENTER

Navigation:
- Overview
- Dashboard
- Accounts
- Bills
- Income
- Spending
- Budget
- Paydays
- Funds
- Documents
- Notes

Bottom navigation:
- Settings
- Help

Selected item:
- Muted gold background
- White text/icon
- Small radius

## 6. Screen: Overview
### Header
- Title: Overview
- Period dropdown: This Month

### Summary metrics
1. NET WORTH — $28,395.86 — assets - debt
2. CASH FLOW — $2,099.89 — income - expenses
3. AMOUNT LEFT TO SPEND — $1,387.42 — total available
4. DEBT PAYOFF PROGRESS — 24% — $3,912 of $16,400

### Spending breakdown
Title: SEE WHERE YOUR MONEY GOES

Donut center:
- $4,050
- Total Spent

Legend:
| Category | Share | Amount |
|---|---:|---:|
| Housing | 48% | $1,944 |
| Food | 18% | $729 |
| Transport | 12% | $486 |
| Utilities | 9% | $365 |
| Other | 13% | $526 |

### Cash flow chart
Title: CASH FLOW OVERVIEW
- Series: Income (forest green), Expenses (muted gold)
- Months: JAN, FEB, MAR, APR, MAY, JUN
- Y-axis labels: $0, $2K, $4K, $6K

### Upcoming bills
Title: UPCOMING BILLS

| Bill | Due | Amount |
|---|---|---:|
| Rent / Mortgage | Jul 15 | $2,668.23 |
| Car Payment | Jul 16 | $302.00 |
| Internet | Jul 17 | $116.20 |
| Insurance | Jul 20 | $302.00 |

Button: View Calendar

### Sinking funds
Title: SINKING FUNDS

| Fund | Saved | Target |
|---|---:|---:|
| Vacation | $2,250 | $4,000 |
| Car Maintenance | $420 | $1,200 |
| Emergency Fund | $1,150 | $10,000 |

Button: View All Funds

### Goal progress
Title: GOAL PROGRESS

| Goal | Saved | Target | Progress |
|---|---:|---:|---:|
| Retirement | $12,038 | $25,000 | 48% |
| New Home | $8,000 | $30,000 | 27% |

Button: View All Goals

## 7. Screen: Dashboard
### Header
- Title: Dashboard
- Search placeholder: Search bills, transactions, documents, notes...

### Summary metrics
1. SAFE TO SPEND — $1,387.42 — total available
2. TOP PRIORITY — Rent / Mortgage — $2,668.23 due in 6 days
3. CASH FLOW (THIS MONTH) — $2,099.89 — income - expenses
4. NET WORTH — $28,395.86 — assets - debt

### Safe to Spend
Title: SAFE TO SPEND

| Line item | Amount |
|---|---:|
| Income (left to budget) | $2,865.75 |
| Budgeted Expenses | - $1,478.33 |
| Bills (upcoming) | - $0.00 |
| Savings Goals | - $0.00 |
| **Total Safe to Spend** | **$1,387.42** |

Footer: $46.25 per day

### Budget Overview
Title: BUDGET OVERVIEW
- Left to assign: $1,121.65
- Assigned: 91%
- Planned: $11,088.43
- Spent: $5,504.11
- Remaining: $5,584.32

### Upcoming Bills
Title: UPCOMING BILLS

| Bill | Due | Amount |
|---|---|---:|
| Rent / Mortgage | Jul 20 | $2,668.23 |
| Internet | Jul 21 | $116.20 |
| Car payment | Jul 25 | $1,102.00 |
| Insurance | Jul 26 | $302.00 |

Link: View all bills

### Recent Transactions
Title: RECENT TRANSACTIONS

| Merchant | Date | Category | Amount |
|---|---|---|---:|
| Costco | Jul 15 | Groceries | $223.48 |
| DoorDash | Jul 15 | Dining | $21.33 |
| Amazon | Jul 15 | Shopping | $42.23 |
| Kroger Fuel | Jul 14 | Gas | $32.77 |

Link: View all spending

## 8. Interaction notes
- Overview and Dashboard navigation items switch between the two screens.
- Sidebar navigation items other than the two supplied screens are visual navigation placeholders.
- “This Month” is a dropdown-style control.
- Search field accepts text input.
- Buttons and links are visual affordances; no backend behavior is specified.
- Responsive behavior: sidebar becomes a compact mobile header/drawer; cards stack into one column on narrow screens.

## 9. Content fidelity
Use the labels, figures, categories, and dates listed above. Do not add unsupported financial values or claim that the displayed sample data is live.
