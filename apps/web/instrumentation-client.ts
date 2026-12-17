import { initBotId } from "botid/client/core"

import { CONTACT_PATH } from "@/lib/content"

initBotId({ protect: [{ path: CONTACT_PATH, method: "POST" }] })
