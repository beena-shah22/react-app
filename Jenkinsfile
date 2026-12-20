beena@DESKTOP-MRSJH6B:~/react-app$ cat ~/react-app/Jenkinsfile
pipeline {
  agent any

  environment {
    IMAGE = "beenashah22/react-app"
    TAG   = "${env.BUILD_NUMBER}"
  }

  triggers { pollSCM('* * * * *') }

  stages {
    stage('Checkout') {
      steps { checkout scm }
    }

    stage('Test') {
      agent { docker { image 'node:22-alpine'; reuseNode true } }
      steps {
        sh 'npm ci'
        sh 'npm test'
      }
      post {
        always { junit 'test-results/junit.xml' }
      }
    }

    stage('Build Image') {
      steps { sh 'docker build -t $IMAGE:$TAG -t $IMAGE:latest .' }
    }

    stage('Push Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
                         usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh '''
            echo "$DH_PASS" | docker login -u "$DH_USER" --password-stdin
            docker push $IMAGE:$TAG
            docker push $IMAGE:latest
          '''
        }
      }
    }

    stage('Deploy') {
      steps {
        sh '''
          docker rm -f react-live || true
          docker run -d --name react-live -p 9090:80 $IMAGE:latest
        '''
      }
    }
  }

  post {
    always  { sh 'docker logout || true' }
    failure { echo 'Pipeline failed - deployment skipped.' }
  }
}
beena@DESKTOP-MRSJH6B:~/react-app$





