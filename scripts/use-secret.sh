#!/usr/bin/env bash
test -n "$DB_PASSWORD" && echo "got a password of length ${#DB_PASSWORD}"
