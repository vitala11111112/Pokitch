FROM python:3.11-slim


WORKDIR /app


COPY library.txt .


RUN pip install --no-cache-dir -r library.txt


COPY . .


EXPOSE 8000


CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]