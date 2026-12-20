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
    };
}
