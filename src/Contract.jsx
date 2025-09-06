import { useState } from "react";
import { ethers } from "ethers";
import { contract2, contractABI2 } from "./Abi/contracts";

const contractAddress = "0xaed49ba49e69d02139ec0c80a6b7d375b5b24bb9";

// Your ABI
const contractABI = [
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newadinadd",
        "type": "address"
      }
    ],
    "name": "changeadmin",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "adnubadd",
        "type": "address"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "getadminaddres",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

export default function Contract() {
  const [account, setAccount] = useState("");
  const [admin, setAdmin] = useState("");
  const [newAdmin, setNewAdmin] = useState("");

  // connect wallet
  async function connectWallet() {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
    } else {
      alert("MetaMask not found!");
    }
  }

  // get current admin
  async function getAdmin() {
    if (!window.ethereum) return alert("MetaMask not found!");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    // const contract = new ethers.Contract(contractAddress, contractABI, signer);
    const contract = new ethers.Contract(contract2, contractABI2, signer);


    const adminAddress = await contract.getallpatientsinhospital("amritha");
    console.log(adminAddress,"adminAddress");
   adminAddress.forEach((r, i) => {
    console.log(`  at index ${i}  nme :${r.name}  age : ${r.age},r.bloodgroup ,${r.bloodgroup}`);

  });

    // setAdmin(adminAddress);
  }

  // change admin
  async function changeAdmin() {
    if (!newAdmin) return alert("Enter new admin address");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, contractABI, signer);

    const tx = await contract.changeadmin(newAdmin);
    await tx.wait(); // wait for confirmation
    alert("Admin changed successfully!");
    getAdmin(); // refresh
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Admin Contract</h1>

      {!account && <button onClick={connectWallet}>Connect Wallet</button>}
      {account && <p>Connected: {account}</p>}

      <button onClick={getAdmin}>Get Admin</button>
      {admin && <p>Current Admin: {admin}</p>}

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="New admin address"
          value={newAdmin}
          onChange={(e) => setNewAdmin(e.target.value)}
          style={{ width: "400px" }}
        />
        <button onClick={changeAdmin}>Change Admin</button>
      </div>
    </div>
  );
}
