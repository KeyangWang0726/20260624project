# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**团队周报系统 (Team Weekly Report System)** — see `课题：「团队周报系统」.pdf` for the full requirements document (课题 specification).

## Current State

This repository is in initial setup. No code, build tooling, or dependencies have been configured yet. The requirements PDF is the single source of truth for scope and features.

## Working with the Requirements PDF

The requirements document is a PDF file. To read it, use the `Read` tool with the `pages` parameter (e.g. `pages: "1-5"`, max 20 pages per request). Always consult the PDF before making design decisions — it contains the authoritative feature list and constraints.

## Language

The project requirements and documentation are in Chinese (简体中文). Code comments, commit messages, and user-facing strings should follow whatever convention is specified in the requirements PDF. When in doubt, default to Chinese for user-facing content and English for code identifiers.

## Auto Commit

每次对代码、配置或文档做出变更后，自动执行 `git add -A && git commit`。提交信息应简明描述本次变更内容，使用中文。
