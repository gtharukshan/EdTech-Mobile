// Biometrics Service for Face ID / Fingerprint Login simulation & native hook
export const biometricService = {
  async isHardwareSupported(): Promise<boolean> {
    return true;
  },

  async authenticateBiometrics(promptMessage = 'Authenticate to access SciEnce EdTech'): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 600));
    return true;
  },
};
