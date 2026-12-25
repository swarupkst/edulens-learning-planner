# How I used AI

## Why I used AI

I used AI to help me understand the project requirements and review my existing work for bugs. I wanted help with the audit and implementation. I kept the data mocked and chose a skip action for student control because that fits the brief's one-page scope and makes a plan change easy to see without adding a backend or extra screens.

## How I used AI to think through the problem

Here are real prompts I used:

- “I give you with a project requirement document. Before starting any development work, I want you to carefully analyze and explain the entire project to me.”
- “this is my Assessment instraction, I already work on it , Now you audit my full work and complete it accroding the instraction. also make commit on github, github are already connected”

One suggestion I did not take was AI offering to build the entire project and send it as a ZIP file. I wanted to understand the project first and improve the work already in my repository, so I asked for an explanation and an audit instead of replacing it with a ZIP.

## What I would improve next

The first limitation would be that this demo only has one in-memory student and cannot load or save real plans. With many students, slow requests or loading too much plan data at once could also make the page feel sluggish.

I would first connect a typed API with clear loading, error, and retry states. Then I would measure request performance and paginate or cache data where it helps. Before using real student data, I would add automated tests and verify authentication, access controls, and backend validation.
