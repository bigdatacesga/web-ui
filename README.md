CESGA Big Data Infrastructure
=======================

Big Data Services Web Portal - User Interface
=======================

This project provides the web interface for the services deployed as part of the hadoop on demand project (Cloud, OpenNebula) and the new Big Data services.

The application is written in [Angular](https://angular.dev) (TypeScript, standalone components and signals) and styled with [Bootstrap 5](https://getbootstrap.com) and [Font Awesome](https://fontawesome.com). The layout follows the Free Bootstrap Theme SB Admin v2.0 used by the previous AngularJS version.

## Requirements

Node.js 22.22 or later (24 LTS recommended) and npm.

## Install Dependencies

```
npm install
```

## Run the Application together with the REST service

To run the application in development mode, with automatic reload and a proxy to the REST services:
```
npm start
```

Now browse to the app at `http://localhost:9001/`.

The requests to `/api` (cloud services, [hadoop-on-demand-rest-jhipster](https://github.com/javicacheiro/hadoop-on-demand-rest-jhipster)) and `/bigdata/api` (big data services, big-data-rest-api) are forwarded to the host configured in `proxy.conf.json`. Change the `target` there to use a REST service running locally (eg. `http://localhost:8080`).

## Prepare files for deployment

```
npm run build
```

The files to deploy are generated in `dist/bigdata/browser`. They can be served from any path of a static web server: the application uses relative URLs for its files and hash based routes (eg. `index.html#/clusters`), so no rewrite rules are needed. The REST services must be reachable at `/api` and `/bigdata/api` in the same host.

## Directory Layout

```
public/                     --> static files copied as they are (images, favicon)
src/
  index.html                --> main html file of the app
  main.ts                   --> bootstraps the application
  styles.css                --> global styles
  app/
    app.config.ts           --> providers: router, http client and auth interceptor
    app.routes.ts           --> routes of the application
    models.ts               --> types of the data exchanged with the REST services
    core/                   --> authentication (service and http interceptor) and notifications
    services/               --> logic to implement the REST calls for all services
    layout/                 --> top bar and side menu
    shared/                 --> components shared between views (modal, stat tile, ...)
    login/                  --> login view
    dashboard/              --> dashboard view
    platform/               --> Hadoop platform views (links to the web interfaces of the tools)
    products/               --> PaaS product catalog and the "launch a cluster" dialog
    clusters/               --> PaaS clusters view and the cluster details dialog
    sshkeys/                --> SSH keys management
    firewall/               --> firewall management
    help/                   --> help view
proxy.conf.json             --> proxy to the REST services used in development
angular.json                --> Angular CLI configuration
```

Tests are placed next to the code they test in `*.spec.ts` files.

## Running Unit Tests

Unit tests run with [Vitest](https://vitest.dev) through the Angular CLI.

In watch mode:
```
npm test
```

Just once:
```
npm run test-single-run
```
