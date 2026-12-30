pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    environment {
        IMAGE_NAME = 'snake-game:latest'
        CONTAINER_NAME = 'snake-game-container'
        HOST_PORT = '8083'
        APP_PORT = '3000'
    }

    stages {

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build -t $IMAGE_NAME .
                '''
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    if docker container inspect $CONTAINER_NAME >/dev/null 2>&1; then
                        docker rm -f $CONTAINER_NAME
                    fi

                    docker run -d \
                        --name $CONTAINER_NAME \
                        --restart unless-stopped \
                        -p $HOST_PORT:$APP_PORT \
                        $IMAGE_NAME
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    echo "Waiting for Snake Game to start..."

                    curl --retry 15 \
                         --retry-all-errors \
                         --retry-delay 3 \
                         --connect-timeout 5 \
                         --max-time 10 \
                         -fsS -o /dev/null \
                         http://localhost:$HOST_PORT/

                    echo "Snake Game is running successfully!"

                    docker ps --filter name=$CONTAINER_NAME
                '''
            }
        }
    }

    post {
        success {
            echo 'Snake Game deployment successful!'
        }

        failure {
            echo 'Snake Game deployment failed!'
            sh 'docker logs --tail 50 $CONTAINER_NAME || true'
        }
    }
}
