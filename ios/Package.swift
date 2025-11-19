// swift-tools-version:5.5
import PackageDescription

let package = Package(
    name: "SquircleUI",
    platforms: [
        .iOS(.v13),
        .macOS(.v10_15)
    ],
    products: [
        .library(
            name: "SquircleUI",
            targets: ["SquircleUI"]),
    ],
    targets: [
        .target(
            name: "SquircleUI",
            dependencies: [],
            path: "Sources"),
        .testTarget(
            name: "SquircleUITests",
            dependencies: ["SquircleUI"],
            path: "Tests"),
    ]
)
