import {
    SecretsManagerClient,
    GetSecretValueCommand
} from "@aws-sdk/client-secrets-manager";

const secretId = process.env.GIFT_LIST_SECRET_ID;

if (!secretId) {
    throw new Error("GIFT_LIST_SECRET_ID is not configured");
}

const client = new SecretsManagerClient({});

try {
    const response = await client.send(
        new GetSecretValueCommand({
            SecretId: secretId
        })
    );

    if (!response.SecretString) {
        throw new Error("Secret is empty");
    }

    const secrets = JSON.parse(response.SecretString);

    const requiredKeys = [
        "POSTGRES_PRISMA_URL",
        "AUTH0_DOMAIN",
        "AUTH0_AUDIENCE",
        "PORT"
    ];

    for (const key of requiredKeys) {
        if (secrets[key] == null || secrets[key] === "") {
            throw new Error(`Missing secret: ${key}`);
        }

        process.env[key] = String(secrets[key]);
    }

    console.log("Environment variables loaded successfully");
} finally {
    client.destroy();
}

// Start Express after loading environment variables
await import("../dist/server.js");