const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  console.log("\n🚀 Starting deployment...\n");

  // Deploy contract
  const ChainGuardian = await hre.ethers.getContractFactory("ChainGuardian");
  console.log("📝 Deploying ChainGuardian...");
  
  const chainGuardian = await ChainGuardian.deploy();
  await chainGuardian.waitForDeployment();
  
  const address = await chainGuardian.getAddress();
  console.log("✅ ChainGuardian deployed to:", address);

  // Create backend directory
  const backendDir = path.join(__dirname, "../../backend");
  if (!fs.existsSync(backendDir)) {
    fs.mkdirSync(backendDir, { recursive: true });
    console.log("📁 Created backend directory");
  }

  // Save contract address
  const contractData = {
    address: address,
    network: hre.network.name,
    chainId: hre.network.config.chainId,
    timestamp: new Date().toISOString()
  };

  fs.writeFileSync(
    path.join(backendDir, "contract_address.json"),
    JSON.stringify(contractData, null, 2)
  );
  console.log("📄 Saved contract address to backend/contract_address.json");

  // Save ABI
  const artifactPath = path.join(__dirname, "../artifacts/contracts/ChainGuardian.sol/ChainGuardian.json");
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  
  fs.writeFileSync(
    path.join(backendDir, "contract_abi.json"),
    JSON.stringify(artifact.abi, null, 2)
  );
  console.log("📄 Saved contract ABI to backend/contract_abi.json");

  console.log("\n✨ Deployment complete! ✨\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("\n❌ Deployment failed:\n");
    console.error(error);
    process.exit(1);
  });