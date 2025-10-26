// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ChainGuardian {
    struct Alert {
        bytes32 sigHash;
        address flagged;
        uint256 timestamp;
        string ipfsURI;
        address reporter;
        uint8 severity;
        bool resolved;
    }

    mapping(bytes32 => Alert) public alerts;
    bytes32[] public alertList;
    address public owner;

    event AlertRegistered(
        bytes32 indexed sigHash,
        address indexed flagged,
        uint256 timestamp,
        string ipfsURI,
        uint8 severity
    );

    constructor() {
        owner = msg.sender;
    }

    function registerAlert(
        bytes32 _sigHash,
        address _flagged,
        string memory _ipfsURI,
        uint8 _severity
    ) public {
        require(alerts[_sigHash].timestamp == 0, "Alert exists");
        require(_severity <= 2, "Invalid severity");
        
        alerts[_sigHash] = Alert({
            sigHash: _sigHash,
            flagged: _flagged,
            timestamp: block.timestamp,
            ipfsURI: _ipfsURI,
            reporter: msg.sender,
            severity: _severity,
            resolved: false
        });
        
        alertList.push(_sigHash);
        
        emit AlertRegistered(_sigHash, _flagged, block.timestamp, _ipfsURI, _severity);
    }

    function getAlert(bytes32 _sigHash) public view returns (Alert memory) {
        return alerts[_sigHash];
    }

    function getTotalAlerts() public view returns (uint256) {
        return alertList.length;
    }
}