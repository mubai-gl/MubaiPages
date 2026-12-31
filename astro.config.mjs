// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightObsidian, { obsidianSidebarEntries } from 'starlight-obsidian'
import starlightSiteGraph from 'starlight-site-graph';

// https://astro.build/config
export default defineConfig({
	site: 'https://mubai-gl.github.io',
    base: '/MubaiPages',
	integrations: [
		starlight({
			title: '木白说 · 知识库',
			description: '木白说的个人知识库，记录、整理与连接不同领域的知识。',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: '知识库',
          			// Add the generated Obsidian sidebar entries to this group.
          			items: [obsidianSidebarEntries],
        		},
			],
			plugins: [
				// Generate the Obsidian vault pages.
				starlightObsidian({
					vault: './Pages',
					output: 'notes',
					ignore: ['.obsidian/**'],
				}),
				// 知识图谱与反向链接
        		starlightSiteGraph(),
			],
		}),
	],
});
