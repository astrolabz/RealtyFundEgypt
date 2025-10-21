# To learn more about how to use Nix to configure your environment
# see: https://developers.google.com/idx/guides/customize-idx-env
{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.05"; # or "unstable"

  # Use https://search.nixos.org/packages to find packages.
  # We are installing Node.js, PostgreSQL, and Redis as specified in the
  # technical documentation (04-mvp-platform-tecnico.md).
  packages = [
    pkgs.nodejs_20
    pkgs.postgresql
    pkgs.redis
    pkgs.nodePackages.prisma
  ];

  # Sets environment variables in the workspace.
  env = {};

  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "google.gemini-cli-vscode-ide-companion"
      # ESLint for code quality and finding errors
      "dbaeumer.vscode-eslint"
      # Prisma extension for syntax highlighting, formatting, and autocompletion
      "prisma.prisma"
    ];

    # Enable previews
    previews = {
      enable = true;
      previews = {};
    };

    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # Open editors for the following files by default, if they exist:
        default.openFiles = [ ".idx/dev.nix" "README.md" "04-mvp-platform-tecnico.md" ];
        # Initialize and start PostgreSQL
        postgres-init = ''
          mkdir -p $HOME/.postgres/data
          initdb -D $HOME/.postgres/data
          pg_ctl -D $HOME/.postgres/data -l $HOME/.postgres/logfile start
          createuser -s postgres || true
          psql -c "ALTER USER postgres WITH PASSWORD '''postgres''';" || true
          createdb -O postgres realtyfundegypt || true
        '';
      };
      # Runs when the workspace is (re)started
      onStart = {
        # Start PostgreSQL
        postgres-start = "pg_ctl -D $HOME/.postgres/data -l $HOME/.postgres/logfile start || true";
      };
    };
  };
}
