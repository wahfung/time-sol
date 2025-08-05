const DataToZeroAddress = artifacts.require("DataToZeroAddress");

module.exports = function (deployer) {
  deployer.deploy(DataToZeroAddress);
};
