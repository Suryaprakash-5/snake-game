pipeline {
    agent any

    triggers {
        pollSCM('H/2 * * * *')
    }

    options {
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '5'))
    }

    stages {
        stage('Build Docker Image') {
            steps {
                sh 'docker build -t snake-game:latest .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker rm -f snake-game-container || true

                    docker run -d \
                        --name snake-game-container \
                        --restart unless-stopped \
                        -p 8082:3000 \
                        snake-game:latest
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'curl --retry 10 --retry-connrefused --retry-delay 3 -fsS http://localhost:8082/'
            }
        }
    }

    post {
        success {
            echo 'Snake Game deployed successfully!'
        }
        failure {
            echo 'Snake Game deployment failed!'
        }
    }
}
