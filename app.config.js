const APP_VARIANT = process.env.APP_VARIANT;

const IS_DEV = APP_VARIANT === 'development';
const IS_PREVIEW = APP_VARIANT === 'preview';

const getAppName = () =>
    IS_DEV ? 'Acro (Dev)' : IS_PREVIEW ? 'Acro (Preview)' : 'Acro';

const getAndroidPackage = () =>
    IS_DEV ? 'com.acro.dev' : IS_PREVIEW ? 'com.acro.preview' : 'com.thatpythonguy.acro';

// Receives app.json as `config`, so everything static (plugins, permissions,
// splash, icons, extra.eas.projectId) is kept and only the variant bits change.
export default ({ config }) => ({
    ...config,
    name: getAppName(),
    android: {
        ...config.android,
        package: getAndroidPackage(),
    },
});