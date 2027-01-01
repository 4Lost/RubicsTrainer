{
  description = "Algorithm Wiki Frontend Development";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:

    let
      forAllSystems = nixpkgs.lib.genAttrs [
        "x86_64-linux"
        "aarch64-linux"
      ];
    in
    {
      devShells = forAllSystems (
        system:
        let
          pkgs = import nixpkgs { inherit system; };
        in
        {
          default = pkgs.mkShell {
            packages = with pkgs; [
              nodejs_22
              git
              ripgrep
              fd
              curl
              nixfmt
            ];

            shellHook = ''
              echo "Algorithm Wiki development environment"
              echo "Node: $(node --version)"
            '';
          };
        }
      );

      nixosModules.default =
        {
          config,
          lib,
          pkgs,
          ...
        }:

        let
          cfg = config.services.algorithm-wiki;

          website = pkgs.buildNpmPackage {
            pname = "algorithm-wiki";
            version = "1.0.0";

            src = ./typescript;

            npmDepsHash = "sha256-/nmrwPXrc9yGIhwUpZIHsVkyqh2nhLTFSA0fX3+rSYo=";

            npmBuildScript = "build";

            VITE_RUST_API_URL = cfg.rustApiUrl;

            installPhase = ''
              mkdir -p $out
              cp -r dist/* $out/
            '';
          };

        in
        {
          options.services.algorithm-wiki = {
            enable = lib.mkEnableOption "Algorithm Wiki";

            rustApiUrl = lib.mkOption {
              type = lib.types.str;
              default = "http://localhost:3000";
              description = "Rust API URL used by the frontend.";
            };

            hostName = lib.mkOption {
              type = lib.types.str;
              default = "wiki.local";
              description = "Nginx virtual host hostname.";
            };
          };

          config = lib.mkIf cfg.enable {
            services.nginx = {
              enable = true;

              virtualHosts.${cfg.hostName} = {
                root = "${website}";

                locations."/" = {
                  tryFiles = "$uri $uri/ /index.html";
                };
              };
            };
          };
        };
    };
}
