# Prompts

The complete, verbatim log of every prompt given to the model (qwen3.8:27b) that resulted in work on this app. This is part of a public experiment — the log is intentionally unedited so readers can see exactly how the app evolved, prompt by prompt.

Format: prompt number, date, the prompt verbatim, and a short note on the outcome.

---

## 1

**Date:** 2025-08-17

**Prompt:**
> Create a AGENTS.md file and the contents in there are pretty simple. This is a qwen3.8:27b test app. It's a simple web app written using reactjs and we will not write any tests at the moment but focus on good react codin principles for keeping the code clean, easy to understand and maintain.

**Outcome:** Created `AGENTS.md` with project description, a no-testing policy, and React coding principles.

## 2

**Date:** 2025-08-17

**Prompt:**
> Lets update the agents md file. Since this is a test app going forward all the prompts have to recorded for folks to see let's add them to prompts.md file, we will also create a spec for the app in a seperate file so create that aswell. This will be checked into github and available for everyone to see as a experiment.

**Outcome:** Updated `AGENTS.md` with a prompt-log policy and a spec requirement; created this `prompts.md` and `SPEC.md`.

## 3

**Date:** 2025-08-17

**Prompt:**
> Let's work on the spec. This will be a simple react app. The app will be used to chat with LLM. The LLM will be provided by ollama. I would like a settings section on the UI where I can enter the Ollama URL. Don't worry about saving chats for folks to come back. We intent to keep chat history for just one session but I would like a button to clear the chat and start fresh if I want. Also I would like a drop down list where we can see all the ollama models available and I would like the ability to switch between them in the drop down. When I change the model just put a spinner on the chat screen and wait for the model to load before I can start chatting. Also create a LocalDebug.md file where we write all the info on how to build and start the app.

**Outcome:** Specified the chat app in `SPEC.md` (Ollama-backed chat, settings for Ollama URL, model dropdown with loading spinner, clear-chat button, single-session history); created `LocalDebug.md` with build and run instructions.

## 4

**Date:** 2025-08-17

**Prompt:**
> Let's update one more thing on the spec, when the user changes the model verify the model is up and running before the spinner goes away and the user can start chatting. We can do that by making a simple call like "Are you up and running?" and wait for a successful response from the model.
> Also let's daisyUI and make the app look great and be responsive. Let's just focus on desktop browsing for now, don't worry about optimizing it for mobile browsing

**Outcome:** Updated `SPEC.md` — model switch requires a successful verification call (“Are you up and running?”) from the model before the spinner is dismissed; styling via daisyUI, desktop-first (responsive, but not mobile-optimized).

## 5

**Date:** 2025-08-17

**Prompt:**
> The spec looks good. Now let's break down the work into task list that we can work on and track. We will start with installing all the dependencies and making sure the LocalDebug is good to get the app started with a simple Hi page.
> Now we will work on everything else in one piece at a time. After each step verify everything is good and when in doubt ask me to check instead of blindly going ahead.

**Outcome:** Created `TASKS.md` with the implementation backlog; working through tasks one at a time, verifying after each and checking with the user when in doubt. Started Task 1 (scaffold + dependencies + Hi page).

## 6

**Date:** 2025-08-17

**Prompt:**
> The page looks good

**Outcome:** Task 1 (scaffold + Hi page) confirmed in the browser.

## 7

**Date:** 2025-08-17

**Prompt:**
> Ollama is running remotely at http://192.168.86.155:11434 check and verify this first

**Outcome:** Verified the remote Ollama server (v0.32.14, 11 models incl. `qwen3.8:27b`) and confirmed CORS allows `http://localhost:5173`. Task 2 then verified against this server.

## 8

**Date:** 2025-08-17

**Prompt:**
> It's all good and it's working

**Outcome:** Task 2 (settings + model list) confirmed working in the browser. Implemented Task 3 (chat UI): `useChat.js` streaming hook, `ChatCard.jsx` (daisyUI chat bubbles, textarea + send, Enter/Shift+Enter), wired into `App.jsx`.

## 9

**Date:** 2025-08-17

**Prompt:**
> Awesome, looks good.

**Outcome:** Task 3 (chat UI) confirmed working. Implemented Task 4 (model switch verification): `verifyModel.js` health-check call ("Are you up and running?"), spinner overlay in `ChatCard`, input + select locked while verifying, switch errors shown in settings.

## 10

**Date:** 2025-08-17

**Prompt:**
> Looks good.

**Outcome:** Task 4 (model switch verification + spinner) confirmed working. Implemented Task 5 (clear chat): `clear()` in `useChat`, "Clear chat" button in the `ChatCard` header, model + settings preserved.

## 11

**Date:** 2025-08-17

**Prompt:**
> It's good

**Outcome:** Task 5 (clear chat) confirmed working. Completed Task 6 (polish & final pass): "select a model" hint when none available, per-message model labels on assistant bubbles, stale switch errors cleared on success, dropped the unused dark daisyUI theme, spec/docs re-checked.

> Note (transparency): during the Task 6 doc pass, a faulty one-liner truncated `TASKS.md` and `SPEC.md` to zero bytes; both were fully reconstructed from their known state and re-verified, and the whole tree was committed to git to protect the work.

## 12

**Date:** 2025-08-17

**Prompt:**
> It all looks good, just commit everything

**Outcome:** Final user sign-off complete — all six tasks verified. Committed the full tree to git.

## 13

**Date:** 2025-08-17

**Prompt:**
> Last few things.
> Create a gitignore file with appropriate contents and commit.
> Create a Git readme file and commit.

**Outcome:** Finalized `.gitignore` (kept existing entries, added env/logs/OS files) and committed; created a public-facing `README.md` for the GitHub experiment and committed.

## 14

**Date:** 2025-08-17

**Prompt:**
> use gh, add remote and push. git remote add origin https://github.com/SampathBhashyam/qwen3.8-27bTest.git
> git branch -M main
> git push -u origin main

**Outcome:** Added the GitHub remote, renamed the branch to `main`, and pushed. Committed the prompt-log entry alongside the push.
