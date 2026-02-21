import { VaultApplication, VaultFolder } from 'vault-lib';

const VSCODE_APPLICATION: VaultApplication = {
  name: 'VSCode',
  id: 'vscode-application',
  icon: 'vscode',
};

const DISCORD_APPLICATION: VaultApplication = {
  name: 'Discord',
  id: 'discord-application',
  icon: 'discord',
};

export const INITIAL_SYSTEM_CONFIG: VaultFolder = {
  type: 'folder',
  name: 'c',
  protected: true,
  id: 'system-c',
  content: [
    {
      type: 'folder',
      name: 'user',
      protected: true,
      id: 'system-user',
      content: [
        {
          type: 'folder',
          name: 'desktop',
          protected: true,
          id: 'system-desktop',
          content: [
            {
              name: 'DEMO',
              type: 'folder',
              protected: false,
              id: 'demo-documents',
              content: [
                {
                  name: 'ABRI 23',
                  type: 'folder',
                  protected: false,
                  id: 'abris-23-demo-documents',
                  content: [],
                },
                {
                  name: 'ABRI 24',
                  type: 'folder',
                  protected: false,
                  id: 'abris-24-demo-documents',
                  content: [],
                },
                {
                  name: 'ABRI 25',
                  type: 'folder',
                  protected: false,
                  id: 'abris-25-demo-documents',
                  content: [],
                },
              ],
            },
            {
              type: 'application',
              appliaction: VSCODE_APPLICATION,
            },
            {
              type: 'application',
              appliaction: DISCORD_APPLICATION,
            },
          ],
        },
      ],
    },
  ],
};
