const AlkemiOracle = artifacts.require("AlkemiOracle");

module.exports = function(deployer) {
	deployer.deploy(AlkemiOracle);
};