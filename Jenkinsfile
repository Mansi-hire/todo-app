pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                git url: 'https://github.com/Mansi-hire/todo-app.git', branch: 'main'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t todo-app:jenkins .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh 'docker rm -f todo || true'
                sh 'docker run -d --name todo -p 3000:3000 todo-app:jenkins'
            }
        }
    }
}
