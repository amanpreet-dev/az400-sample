from locust import HttpUser, task, between


class WebUser(HttpUser):
    host = "https://app-az400-778c6275.azurewebsites.net"
    wait_time = between(1, 2)

    @task
    def health(self):
        self.client.get("/health")
