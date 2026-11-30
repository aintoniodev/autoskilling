# Set up one terminal for the demo: source "<folder>/demo-env.sh"
# Every terminal you show in the call runs this first, so no command depends on what you typed earlier.
# Replace the lines below with this deck's checkout, variables and readiness checks.
cd "$HOME" || return
# export EXAMPLE_FILE="$HOME/Documents/example.xlsx"
echo "Checkout: $(git log --oneline -1 2>/dev/null || echo 'not a git checkout')"
# A readiness check prints what to fix, for example a local database:
# if nc -z localhost 5432 2>/dev/null; then echo "Database: up"; else echo "Database: DOWN. Run the setup step first."; fi
