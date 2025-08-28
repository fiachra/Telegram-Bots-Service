include .env

SHELL := bash  # Force Make to use Bash

build:
	docker build -t ${REGISTRY}/${SERVICE_NAME}:${IMAGE_TAG} .

push-multi-platform:
	docker buildx build --push --platform linux/amd64,linux/arm64 -t ${REGISTRY}/${SERVICE_NAME}:${IMAGE_TAG} .

deploy-cloud-run:
   gcloud run deploy ${SERVICE_NAME} --image ${REGISTRY}/${SERVICE_NAME}:${IMAGE_TAG} --platform=managed --allow-unauthenticated --port=3000