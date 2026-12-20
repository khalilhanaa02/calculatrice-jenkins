
pipeline {
    agent any

    tools {
        nodejs 'NodeJS24'
    }

    options {
        skipDefaultCheckout()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
                bat 'npm pack'
                archiveArtifacts artifacts: '*.tgz'
            }
        }
    }

    post {
        success {
            echo 'Bravo, déploiement réussi !'
        }

        failure {
            echo 'Erreur : le pipeline a échoué.'
        }
    }
}
