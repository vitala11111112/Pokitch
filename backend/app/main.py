from fastapi import FastAPI


app = FastAPI(
    title="Pokitch API",
    description="Backend for the mathematical game Pokitch",
    version="0.1.0"
)


@app.get("/")
def read_root():
    return {"message": "Welcome to Pokitch API!"}


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "server": "running"
    }

