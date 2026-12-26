# Build from the repository root (the build needs schema/ as well as rust/):
#   docker build -f rust/Dockerfile -t game-server .

# Generate FlatBuffers code with the pinned flatc release (x86_64 binary;
# runs under emulation on other build hosts)
FROM --platform=linux/amd64 debian:trixie-slim AS codegen
RUN apt-get update && \
    apt-get install -y --no-install-recommends ca-certificates curl unzip && \
    rm -rf /var/lib/apt/lists/*
WORKDIR /src
COPY schema ./schema
RUN schema/install-flatc.sh && \
    mkdir -p rust/src && \
    flatc --rust -o rust/src/generated schema/messages.fbs && \
    printf 'pub mod messages_generated;\n' > rust/src/generated/mod.rs

# Build stage
FROM rust:1-slim-trixie AS builder
WORKDIR /app
COPY rust/Cargo.toml rust/Cargo.lock ./
COPY rust/src ./src
COPY --from=codegen /src/rust/src/generated ./src/generated
RUN cargo build --release --locked

# Runtime stage
FROM debian:trixie-slim
RUN apt-get update && \
    apt-get install -y --no-install-recommends ca-certificates && \
    rm -rf /var/lib/apt/lists/*
COPY --from=builder /app/target/release/game-server /usr/local/bin/game-server
WORKDIR /app
COPY rust/data ./data

EXPOSE 8080
ENV HOST=0.0.0.0
ENV PORT=8080
ENV RUST_LOG=info

CMD ["game-server"]
