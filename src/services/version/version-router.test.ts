import { describe, it } from "@jest/globals";
import { StatusCode } from "status-code-enum";
import { get, postAsAdmin } from "../../common/testTools";

describe("Version routes", () => {
    it("lets clients read each platform version after independent updates", async () => {
        await get("/version/android/").expect(StatusCode.SuccessOK, { version: "2020.0.0" });
        await get("/version/ios/").expect(StatusCode.SuccessOK, { version: "2020.0.0" });

        await postAsAdmin("/version/android/2027.1.0/").expect(StatusCode.SuccessOK, { success: true });
        await postAsAdmin("/version/ios/2027.2.0/").expect(StatusCode.SuccessOK, { success: true });

        await get("/version/android/").expect(StatusCode.SuccessOK, { version: "2027.1.0" });
        await get("/version/ios/").expect(StatusCode.SuccessOK, { version: "2027.2.0" });
    });
});
