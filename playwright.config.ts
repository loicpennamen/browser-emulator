import { defineConfig } from '@playwright/test'
import * as dotenv from 'dotenv'

dotenv.config({ override: true })

export default defineConfig({
  use: {
    ignoreHTTPSErrors: true,
  },
})
