import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureContainerserviceContainerserviceApi implements ICredentialType {
        name = 'N8nDevAzureContainerserviceContainerserviceApi';

        displayName = 'Azure Containerservice Containerservice API';

        icon: Icon = { light: 'file:../nodes/AzureContainerserviceContainerservice/azure-containerservice-containerservice.png', dark: 'file:../nodes/AzureContainerserviceContainerservice/azure-containerservice-containerservice.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Containerservice Containerservice API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
