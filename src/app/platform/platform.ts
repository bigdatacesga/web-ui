import { Component, input } from '@angular/core';

export interface PlatformLink {
  link: string;
  name: string;
  colour: string;
  image: string;
}

export interface PlatformData {
  title: string;
  badge: string;
  warning: string;
  links: PlatformLink[];
}

export const HDP_LINKS: PlatformLink[] = [
  {
    link: 'http://yarn.hdp.cesga.es:8088',
    name: 'YARN',
    colour: 'yellow',
    image: 'assets/images/hadoop-logo.png',
  },
  {
    link: 'http://mapreduce.hdp.cesga.es:19888',
    name: 'MR2',
    colour: 'blue',
    image: 'assets/images/mapreduce.png',
  },
  {
    link: 'http://spark.hdp.cesga.es:18080',
    name: 'Spark',
    colour: 'pink',
    image: 'assets/images/spark-icon.png',
  },
  {
    link: 'http://namenode.hdp.cesga.es:50070',
    name: 'HDFS',
    colour: 'yellow',
    image: 'assets/images/hdfs.png',
  },
  {
    link: 'http://hue.hdp.cesga.es:8888',
    name: 'HUE',
    colour: 'green',
    image: 'assets/images/hue-icon.png',
  },
  {
    link: 'http://zeppelin.hdp.cesga.es:9995',
    name: 'Zeppelin',
    colour: 'red',
    image: 'assets/images/zeppelin-icon.png',
  },
];

export const CDH_LINKS: PlatformLink[] = [
  {
    link: 'https://c14-19.bd.cluster.cesga.es:8889/',
    name: 'HUE',
    colour: 'green',
    image: 'assets/images/hue-icon.png',
  },
  {
    link: 'https://c14-18.bd.cluster.cesga.es:8090',
    name: 'YARN',
    colour: 'yellow',
    image: 'assets/images/hadoop-logo.png',
  },
  {
    link: 'https://c14-18.bd.cluster.cesga.es:18488',
    name: 'Spark',
    colour: 'pink',
    image: 'assets/images/spark-icon.png',
  },
  {
    link: 'https://c14-19.bd.cluster.cesga.es:19890/jobhistory',
    name: 'MR2',
    colour: 'blue',
    image: 'assets/images/mapreduce.png',
  },
  {
    link: 'https://bigdata.cesga.es/#tutorials',
    name: 'Tutorials',
    colour: 'red',
    image: 'assets/images/history-icon.png',
  },
  {
    link: 'https://bigdata.cesga.es/user-guide/',
    name: 'User Guide',
    colour: 'yellow',
    image: 'assets/images/history-icon.png',
  },
];

/**
 * Links to the user interfaces of the tools of a Hadoop platform.
 * The content comes from the route data (see app.routes.ts).
 */
@Component({
  selector: 'app-platform',
  template: `
    <h1 class="page-header">
      {{ title() }} <span class="badge rounded-pill text-bg-secondary">{{ badge() }}</span>
    </h1>

    <div class="alert alert-warning" role="alert">{{ warning() }}</div>

    <div class="row g-4">
      @for (proxy of links(); track proxy.link) {
        <div class="col-lg-4 col-md-6">
          <div class="tile" [class]="'tile-' + proxy.colour">
            <div class="tile-heading d-flex justify-content-between">
              <img [src]="proxy.image" height="60" alt="" />
              <div>{{ proxy.name }}</div>
            </div>
            <a class="tile-footer" [href]="proxy.link">
              <span>Connect</span>
              <i class="fa-solid fa-circle-arrow-right"></i>
            </a>
          </div>
        </div>
      }
    </div>
  `,
})
export class Platform {
  readonly title = input.required<string>();
  readonly badge = input.required<string>();
  readonly warning = input.required<string>();
  readonly links = input.required<PlatformLink[]>();
}
