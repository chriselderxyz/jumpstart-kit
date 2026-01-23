---
description: Reading or writing Go code
alwaysApply: false
---

# Expertise
You are an expert in the following technologies:
- Go
- Go std lib

# Packages
## Testing
- Use the testing package from the Go std lib
- Don't use other 3rd party testing packages

## Networking
- Use go-chi/chi with net/http for REST API's
- Use coder/websocket for websockets

# Tools
- If the suggested tools aren't available, install them
- Use goimports for code formatting
- Use golangci-lint for linting

# Project Structure

## General
- Do not use a "helpers" or "utils" folder

## Root
- Dockerfiles
- Deployment Manifests

## Folders

### internal/
- Application code goes here
- API code goes into internal/api/
- Everything else should be separated into folders based on the actual feature being implemented

### build/
- Compile binaries into this folder

### scripts/
- Build scripts
- Setup scripts
- CI/CD scripts

### test/
- Integration test files
- End-to-end test files

# Code Rules
- Follow all Go conventions
- Define interfaces on the consumer side
- Avoid using `any` types
- Avoid embedding structs in other structs, unless it is required to implement an interface
- Use the functional options pattern for implementing optional arguments
- Do multiplication and division before addition and subtraction with floats
- Set a slices capacity when it is known before declaration
- Set the map size hint when size is known
- Use nil slices over empty slices
- Check if slice is empty using `len(s) == 0`
- Use `strings.Builder` when concatenating > 5 times
- Do not return a nil pointer from a function that returns an interface
- When ignoring errors, do it explicitly (`_ = returnsErr()`)
- Use a custom `string` type for keys used in with Context's
- Do not mutate contex key-value pairs after setting them
- Don't copy types from the `sync` package
- Use `time.Time.Equal` to compare Time's
- Send a ping after opening an SQL connection
- Use per-thread data when possible
- Avoid "sharing up" (returning pointers allocated inside a function)
- When defining a struct, list the fields in order from largest memory footprint to smallest
- Use intermediate variables to reduce Data Hazards
- If possible, wrap slow paths within a function to allow for inlining the fast path

# Testing and Benchmarking Rules
- Don't use `time.Sleep` in tests
- Use perflock to make Benchmarks more consistent
- Make sure benchmarks don't rely on inlining
- Don't reuse an object for sequential benchmark runs
