.PHONY:init article book-log video-log view list help

init:
	pnpm install

article:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/articles.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	nvim ./articles/$$slug.md

book-log:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/books.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	nvim ./articles/$$slug.md

video-log:
	@slug=$$(openssl rand -hex 7); \
	cp ./templates/videos.md ./articles/$$slug.md; \
	echo "./articles/$$slug.md を作成しました"; \
	nvim ./articles/$$slug.md

view:
	xdg-open http://127.0.0.1:8000
	pnpm zenn preview

list:
	@node scripts/list-articles.mjs | bat --language=txt --style=plain --wrap=never

help:
	@node scripts/help.mjs | bat --language=markdown --style=plain --wrap=character
