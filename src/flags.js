import { load } from "@azure/app-configuration-provider";
import { DefaultAzureCredential } from "@azure/identity";
import {
  FeatureManager,
  ConfigurationMapFeatureFlagProvider,
} from "@microsoft/feature-management";

export async function initFlags(endpoint) {
  const appConfig = await load(endpoint, new DefaultAzureCredential(), {
    featureFlagOptions: {
      enabled: true,
      refresh: { enabled: true, refreshIntervalInMs: 10_000 },
    },
  });
  const fm = new FeatureManager(
    new ConfigurationMapFeatureFlagProvider(appConfig),
  );
  return {
    isEnabled: async (name) => {
      await appConfig.refresh(); // picks up flag changes without a restart
      return fm.isEnabled(name);
    },
  };
}
