# Clément Chardine

I build things. Mostly software.

Currently leading tech at **Eledone**, an AI-powered startup that automates B2B sales administration (quotes, orders, ERP integrations).
I'm a maker at heart, so I produce lines of text that move electrons around and help people in front of a screen, design pressure waves that make you shake your head, or just work on stuff that I find interesting.
The code I do write tends to be either infrastructure, tooling, or weekend experiments that got slightly out of hand.

Based in Paris. CentraleSupélec alumnus.

[![Email](https://img.shields.io/badge/Email-clement.chardine%40gmail.com-EA4335?style=flat&logo=gmail&logoColor=white)](mailto:clement.chardine@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-clement--chardine-0A66C2?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/clement-chardine)
[![Website](https://img.shields.io/badge/chardine.fr-000000?style=flat&logo=safari&logoColor=white)](https://chardine.fr)
[![Spotify](https://img.shields.io/badge/Spotify-eyusd-1DB954?style=flat&logo=spotify&logoColor=white)](https://open.spotify.com/user/eyusd)

---

## ◆ Stilt

[![Release](https://img.shields.io/github/v/release/stilt-lang/stilt?label=release&color=FF4A2E&style=flat)](https://github.com/stilt-lang/stilt/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/stilt-lang/stilt/ci.yml?branch=main&label=CI&style=flat)](https://github.com/stilt-lang/stilt/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT%20%2F%20Apache%202.0-0F1114?style=flat)](https://github.com/stilt-lang/stilt#license)
[![Website](https://img.shields.io/badge/stilt.dev-0F1114?style=flat&logo=safari&logoColor=white)](https://stilt.dev)
[![Playground](https://img.shields.io/badge/try_it-playground-FF4A2E?style=flat)](https://stilt.dev/playground/)

**[Stilt](https://github.com/stilt-lang/stilt)** is a compiled programming language whose compiler shows you what your code costs.
It aims for Go's compile speed, Rust's safety, C++'s performance, Haskell's types and Elm's error messages.
Value semantics with no lifetimes and no GC, effects in the signature, and debug builds through Cranelift, release builds through C.

What you don't write down, the compiler works out and tells you. `without alloc` is a promise it checks, and `stilt show` reveals the rest:

```console
$ stilt show main.count_above
module main [core]
fn count_above(xs: List<i64>, limit: i64) -> i64 without alloc [overflow] {
  var n: i64 = 0
  for x in xs { if x > limit { n += 1 } } // a `+=` can overflow
  n
}
```

Try it in ten seconds:

```sh
brew install stilt-lang/stilt/stilt     # or: curl -sSf https://raw.githubusercontent.com/stilt-lang/stilt/main/install.sh | sh
stilt new hello && cd hello
```

---

## ✦ Selected projects

| | |
|---|---|
| **[安]chor** · [repo](https://github.com/eyusd/an.chor) | A tiny macOS companion that watches what you type (entirely on-device) and gently nudges you when your words start getting a little heated. Built in Rust over a weekend. Uses CoreML for real-time toxicity classification on the Apple Neural Engine. |
| **ikkan** · [repo](https://github.com/eyusd/ikkan) <br> [![npm](https://img.shields.io/npm/v/ikkan?style=flat&logo=npm&logoColor=white&color=CB3837)](https://www.npmjs.com/package/ikkan) | Type-safe Next.js API framework. Define a config once, get a validated server handler and a SWR hook for free. No glue code, no repeated types. |
| **keyof** · [repo](https://github.com/eyusd/keyof) <br> [![PyPI](https://img.shields.io/pypi/v/py-keyof?style=flat&logo=pypi&logoColor=white&color=3775A9)](https://pypi.org/project/py-keyof/) | TypeScript's `keyof` for Python. Lambda-based property paths that your type checker and IDE can actually see. |

---

## ∑ Research

**[Recamán's sequence at high altitude](https://github.com/eyusd/recaman-growth)** · [paper (PDF)](https://github.com/eyusd/recaman-growth/blob/main/paper/recaman.pdf)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.24554139.svg)](https://doi.org/10.5281/zenodo.24554139)
[![Lean 4](https://img.shields.io/badge/Lean_4-kernel--checked-0F1114?style=flat)](https://github.com/eyusd/recaman-growth/tree/main/lean)
[![sorry](https://img.shields.io/badge/sorry-0-2EA043?style=flat)](https://github.com/eyusd/recaman-growth#checking)
[![OEIS](https://img.shields.io/badge/OEIS-A005132-555555?style=flat)](https://oeis.org/A005132)

A paper on the growth of [Recamán's sequence](https://oeis.org/A005132). Windows of the sequence turn out to be plays of a game whose reach is subadditive, which gives `limsup a(N)/N² ≤ 1/14`, and shows that `a(N) = o(N²)` exactly when subtractions have frequency ½. It comes with an open [witness–descent conjecture](https://github.com/eyusd/recaman-growth/blob/main/OPEN.md) (`W ≤ D` on every ±1 word, checked up to length 30) that would give `a(N) = o(N²)`, and a Lean 4 formalization where the kernel runs the search itself: no `sorry`, no `native_decide`, no added axioms.

---

## ⚙ Stack

![Rust](https://img.shields.io/badge/Rust-000000?style=flat&logo=rust&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white)
![C++](https://img.shields.io/badge/C++-00599C?style=flat&logo=c%2B%2B&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat&logo=docker&logoColor=white)
![Lean](https://img.shields.io/badge/Lean_4-0F1114?style=flat&logoColor=white)
![GCP](https://img.shields.io/badge/GCP-4285F4?style=flat&logo=googlecloud&logoColor=white)
![Claude](https://img.shields.io/badge/Claude-D97757?style=flat&logo=claude&logoColor=white)
