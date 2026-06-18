FROM python:3.11

ENV DEPLOY=1

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir -r requirements.txt

EXPOSE 80

CMD ["bash", "start.sh"]
