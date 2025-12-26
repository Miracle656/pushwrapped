// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

// Universal Account ID Struct and IUEAFactory Interface
struct UniversalAccountId {
    string chainNamespace;
    string chainId;
    bytes owner;
}

interface IUEAFactory {
    function getOriginForUEA(address addr) external view returns (UniversalAccountId memory account, bool isUEA);
}

contract PushWrappedNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId;
    IUEAFactory public immutable ueaFactory;

    event WrappedMinted(
        uint256 indexed tokenId, 
        address indexed recipient, 
        string chainNamespace, 
        string chainId
    );

    constructor() ERC721("PushWrapped", "PUSHWRAPPED") Ownable(msg.sender) {
        // Hardcoded factory address from example
        ueaFactory = IUEAFactory(0x00000000000000000000000000000000000000eA);
    }

    function mint(string memory tokenURI) public returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        address recipient = msg.sender;

        _mint(recipient, tokenId);
        _setTokenURI(tokenId, tokenURI);

        // Detect origin chain for the event
        (UniversalAccountId memory originAccount, bool isUEA) = ueaFactory.getOriginForUEA(recipient);
        
        if (isUEA) {
            emit WrappedMinted(tokenId, recipient, originAccount.chainNamespace, originAccount.chainId);
        } else {
            // Native Push Chain EOA or Contract
            emit WrappedMinted(tokenId, recipient, "push", "push_chain_native");
        }

        return tokenId;
    }
}
