@minLength(3)
@maxLength(11)
param prefix string = 'staz400'
param location string = resourceGroup().location
@allowed(['Standard_LRS', 'Standard_ZRS'])
param sku string = 'Standard_ZRS'

resource sa 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: '${prefix}${uniqueString(resourceGroup().id)}'
  location: location
  sku: { name: sku }
  kind: 'StorageV2'
  properties: {
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
    supportsHttpsTrafficOnly: true
  }
  tags: { purpose: 'az400', lab: '09' }
}

output storageName string = sa.name
