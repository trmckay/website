{
  description = "Native tools for the photo gallery";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs =
    { nixpkgs, ... }:
    let
      pkgs = nixpkgs.legacyPackages.aarch64-darwin;
    in
    {
      devShells.aarch64-darwin.default = pkgs.mkShellNoCC {
        packages = with pkgs; [
          exiftool
          graphicsmagick
          nodejs_22
          python3
        ];
      };
    };
}
