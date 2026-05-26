.PHONY: all generate clean

all: generate

generate:
	node scripts/generate.js

clean:
	node scripts/generate.js --clean
