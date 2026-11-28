terraform {
  required_providers {
    azurerm = { source = "hashicorp/azurerm", version = "~> 4.0" }
  }
  backend "azurerm" {} # values passed with -backend-config in the pipeline
}

provider "azurerm" {
  features {}
}

resource "azurerm_virtual_network" "v" {
  name                = "vnet-az400-lab09"
  location            = "centralindia"
  resource_group_name = "rg-az400-lab09"
  address_space       = ["10.93.0.0/16"]
  tags                = { purpose = "az400", lab = "09" }
}
