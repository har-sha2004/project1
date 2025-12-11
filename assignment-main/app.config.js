import 'dotenv/config';

export default ({ config }) => {
  return {
    ...config,
    platforms: [...(config.platforms || []), 'web'],
    extra: {
      apiUrl: process.env.API_URL,
    }
  };
};
