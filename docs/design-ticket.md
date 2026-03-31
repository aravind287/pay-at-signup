# Design Ticket — Trades Selection: Mandatory Onboarding Step Post-Registration

## Background

When a new subcontractor completes payment and signs up, the system must assign a trade to their account to complete registration. This trade is a placeholder — it is almost certainly not accurate. If left uncorrected, the user won't appear in the right GC searches, defeating the core value of the platform.

## Problem

New users land on the profile page with no awareness that their trade is wrong. There is no prompt to correct it, and the section is buried below other profile fields. As a result, users are invisible to the GCs and Suppliers searching for them.

## Objective

Force the user to select their correct trades immediately after registration — before they can access any other part of the platform. Make the reason clear without alarming them.

## Proposed Solution

On first login post-registration, dim the entire profile page and surface only the Trades section. The user cannot proceed until they have selected at least one primary trade. Once saved, the overlay lifts and the full profile becomes accessible.

## Success Criteria

- 100% of new registrants select at least one primary trade before accessing their profile
- Drop-off at this step is less than 15%
- User understands why they are being asked (no support tickets asking "why can't I access my profile")
