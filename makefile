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
	@{ echo 'slug|emoji|title|type|topics|published'; \
		for f in articles/*.md; do \
			[ -e "$$f" ] || continue; \
			awk -v slug="$$(basename "$$f" .md)" ' \
				function orDash(x) { return x == "" ? "-" : x } \
				/^---$$/ { n++; if (n == 2) exit; next } \
				n == 1 { \
					key = $$0; sub(/:.*/, "", key); \
					val = $$0; sub(/^[^:]*: */, "", val); \
					sub(/ +#.*$$/, "", val); gsub(/"/, "", val); \
					v[key] = val \
				} \
				END { print orDash(slug) "|" orDash(v["emoji"]) "|" orDash(v["title"]) "|" orDash(v["type"]) "|" orDash(v["topics"]) "|" orDash(v["published"]) }' "$$f"; \
		done; } | column -t -s'|'

help:
	@node scripts/help.mjs | bat --language=markdown --style=plain --wrap=character
