import { remote } from 'webdriverio';

async function main() {
    const caps = {
        platformName: "Android",
        "appium:automationName": "UiAutomator2",
        "appium:deviceName": "emulator-5554",
        "appium:appPackage": "com.petaverz",
        "appium:appActivity": ".MainActivity",
        "appium:ensureWebviewsHavePages": true,
        "appium:nativeWebScreenshot": true,
        "appium:connectHardwareKeyboard": true,
        "appium:ignoreHiddenApiPolicyError": true,
        "appium:newCommandTimeout": 3600
    };

    const driver = await remote({
        protocol: "http",
        hostname: "127.0.0.1",
        port: 4723,
        path: "/",
        capabilities: caps,
        logLevel: 'info'    //trace , debug , info , error , warn , silent
    });

    try {
        const button = await driver.$('//android.view.ViewGroup[@content-desc="فعلاً نه"]');
        await button.waitForDisplayed({ timeout: 30000, interval: 10000 });
        await button.click();

        console.log("successfully");
    } catch (err) {
        console.error("err:", err);
    }

    await driver.deleteSession();
}

main().catch(console.error);
