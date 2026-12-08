FROM adminer:latest

USER root
RUN apk add --no-cache nginx

RUN echo 'server { \
    listen 8099; \
    allow 172.30.32.2; \
    deny all; \
    location / { \
        proxy_pass http://127.0.0.1:8080; \
        proxy_set_header Host $host; \
        proxy_set_header X-Forwarded-Prefix $http_x_ingress_path; \
        proxy_hide_header X-Frame-Options; \
        proxy_hide_header Content-Security-Policy; \
        add_header X-Frame-Options "SAMEORIGIN"; \
    } \
}' > /etc/nginx/http.d/default.conf

CMD ["sh", "-c", "nginx && php -S 0.0.0.0:8080 -t /var/www/html"]
