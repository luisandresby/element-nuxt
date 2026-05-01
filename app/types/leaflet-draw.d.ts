declare module 'leaflet-draw' {
  import * as L from 'leaflet';

  namespace L {
    namespace Control {
      class Draw extends L.Control {
        constructor(options?: DrawConstructorOptions);
      }

      interface DrawConstructorOptions {
        position?: L.ControlPosition;
        draw?: DrawOptions;
        edit?: EditOptions;
      }

      interface DrawOptions {
        polyline?: PolylineOptions | boolean;
        polygon?: PolygonOptions | boolean;
        rectangle?: RectangleOptions | boolean;
        circle?: CircleOptions | boolean;
        marker?: MarkerOptions | boolean;
        circlemarker?: CircleMarkerOptions | boolean;
      }

      interface EditOptions {
        featureGroup: L.FeatureGroup;
        edit?: { selectedPathOptions?: L.PathOptions } | boolean;
        remove?: boolean;
      }

      interface PolylineOptions {
        shapeOptions?: L.PathOptions;
        metric?: boolean;
        feet?: boolean;
        nautic?: boolean;
      }

      interface PolygonOptions {
        allowIntersection?: boolean;
        drawError?: { color?: string; timeout?: number; message?: string };
        shapeOptions?: L.PathOptions;
        metric?: boolean;
        feet?: boolean;
        nautic?: boolean;
      }

      interface RectangleOptions {
        shapeOptions?: L.PathOptions;
        metric?: boolean;
        feet?: boolean;
        nautic?: boolean;
      }

      interface CircleOptions {
        shapeOptions?: L.PathOptions;
        metric?: boolean;
        feet?: boolean;
        nautic?: boolean;
      }

      interface MarkerOptions {
        icon?: L.Icon;
        zIndexOffset?: number;
        repeatMode?: boolean;
      }

      interface CircleMarkerOptions {
        shapeOptions?: L.CircleMarkerOptions;
      }
    }

    namespace Draw {
      namespace Event {
        const CREATED: string;
        const EDITED: string;
        const DELETED: string;
        const DRAWSTART: string;
        const DRAWSTOP: string;
        const DRAWVERTEX: string;
        const EDITSTART: string;
        const EDITMOVE: string;
        const EDITRESIZE: string;
        const EDITVERTEX: string;
        const EDITSTOP: string;
        const DELETESTART: string;
        const DELETESTOP: string;
        const TOOLBAROPENED: string;
        const TOOLBARCLOSED: string;
      }
    }
  }
}
