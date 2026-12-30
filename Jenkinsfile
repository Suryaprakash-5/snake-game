stage('Verify Deployment') {
    steps {
        sh '''
            echo "Waiting for Snake Game to start..."

            curl --retry 15 \
                 --retry-all-errors \
                 --retry-delay 3 \
                 --connect-timeout 5 \
                 --max-time 10 \
                 -fsS http://localhost:8082/

            echo "Snake Game is running successfully!"
        '''
    }
}
