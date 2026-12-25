# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Supabase dashboards

The client and owner dashboards require the Supabase schema in
`supabase/migrations/20261224080000_dashboard_tables.sql`. Apply that SQL in the
Supabase SQL Editor before using the dashboards. It creates client profiles and
booking records, adds ownership and listing fields to `properties`, and enables
row-level security policies for client bookings and owner listings.

New client accounts can request bookings from the client dashboard. Owners can
publish or pause listings and accept or decline booking requests from the owner
dashboard. Existing property rows remain unassigned; set their `owner_id` to the
appropriate Supabase user ID before expecting them to appear in an owner
dashboard.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
