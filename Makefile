.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara965 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara965 demo

grafico:
	./bin/ara965 grafico assets/grafico.svg

serve:
	./bin/ara965 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara965 grafico /tmp/ara965-grafico-check.svg
	diff assets/grafico.svg /tmp/ara965-grafico-check.svg
	./bin/ara965 demo > /dev/null
	./bin/ara965 classificar exemplo/chamados.json > /dev/null

clean:
	rm -rf node_modules dist
