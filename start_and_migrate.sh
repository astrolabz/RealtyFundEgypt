#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

# Initialize and start PostgreSQL
echo "Initializing and starting PostgreSQL..."
mkdir -p $HOME/.postgres/data
initdb -D $HOME/.postgres/data || true
pg_ctl -D $HOME/.postgres/data -l $HOME/.postgres/logfile start || true

# Wait for PostgreSQL to be ready
until pg_isready -q; do
  echo "Waiting for PostgreSQL to start..."
  sleep 1
done

# Create user and database if they don't exist
createuser -s postgres || true
psql -c "ALTER USER postgres WITH PASSWORD 'postgres';" || true
createdb -O postgres realtyfundegypt || true

# Run Prisma migration
echo "Running Prisma migration..."
npx prisma migrate dev --name init

echo "Migration completed successfully."
