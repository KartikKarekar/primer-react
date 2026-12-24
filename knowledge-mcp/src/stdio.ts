import {fileURLToPath} from 'node:url'
import {serveStdio} from '@modelcontextprotocol/server/stdio'
import {createServer} from './server.ts'

const configPath = process.env.KNOWLEDGE_CONFIG ?? fileURLToPath(new URL('../knowledge.config.json', import.meta.url))

serveStdio(() => createServer(configPath))
