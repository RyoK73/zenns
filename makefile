.PHONY:init article book-log video-log edit upload-clipboard view format-article list help

init:
	pnpm install

article:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/articles.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	$$EDITOR ./articles/$$slug.md

book-log:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/books.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	$$EDITOR ./articles/$$slug.md

video-log:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/videos.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	$$EDITOR ./articles/$$slug.md

edit:
	@slug=$$(node scripts/list-article-choices.mjs | fzf --delimiter='\t' --with-nth=2 \
		--preview='bat --color=always --style=plain --language=markdown articles/{1}.md' \
		| cut -f1); \
	if [ -n "$$slug" ]; then $$EDITOR ./articles/$$slug.md; fi

upload-clipboard:
	@node scripts/upload-clipboard.mjs

format-article:
	pnpm prettier -w articles

view:
	xdg-open http://127.0.0.1:8000
	pnpm zenn preview

list:
	@node scripts/list-articles.mjs | bat --language=txt --style=plain --wrap=never

help:
	@node scripts/help.mjs | bat --language=markdown --style=plain --wrap=character
