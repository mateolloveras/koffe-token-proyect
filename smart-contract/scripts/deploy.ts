import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with account:", deployer.address);
  console.log("Balance:", (await deployer.provider?.getBalance(deployer.address)).toString());

  const KoffeFactory = await ethers.getContractFactory("KoffeToken");
  const koffe = await KoffeFactory.deploy();

  await koffe.waitForDeployment();

  console.log("✅ KoffeToken deployed to:", await koffe.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
