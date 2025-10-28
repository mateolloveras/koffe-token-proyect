// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract KoffeToken is ERC20, Ownable {
    // VARIABLES DE ESTADO
    bool public paused = false;
    mapping(address => bool) public whitelistedMerchants;

    // EVENTOS
    event MerchantAdded(address merchant);
    event MerchantRemoved(address merchant);
    event Paused();
    event Unpaused();

    // CONSTRUCTOR
    constructor() ERC20("Koffe Token", "KOFFE") Ownable(msg.sender) {
        _mint(msg.sender, 1_000_000 * 10 ** decimals());
    }

    // FUNCIONES
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
    }

    function addMerchant(address merchant) external onlyOwner {
        whitelistedMerchants[merchant] = true;
        emit MerchantAdded(merchant);
    }

    function removeMerchant(address merchant) external onlyOwner {
        whitelistedMerchants[merchant] = false;
        emit MerchantRemoved(merchant);
    }

    function pause() external onlyOwner {
        paused = true;
        emit Paused();
    }

    function unpause() external onlyOwner {
        paused = false;
        emit Unpaused();
    }

    function _beforeTokenTransfer(
        address from,
        address to,
        uint256 amount
    ) internal view {
        require(!paused, "Token transfers are paused");
    }
}
