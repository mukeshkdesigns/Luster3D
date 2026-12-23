import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface SvgConvertOptions {
  depth: number;          // 0.1 .. 1.2
  bevelSize: number;      // 0.02 .. 0.35
  bevelThickness: number; // 0.02 .. 0.4
  inflate: number;        // 0 .. 1 (subtle pillow puff on front/back faces)
  layerOffset: number;    // 0 .. 0.25 (Z stagger between paths)
  primaryMaterial: THREE.Material;
  accentMaterial?: THREE.Material;
}

export function build3DFromSvg(svgText: string, opts: SvgConvertOptions): THREE.Group {
  const loader = new SVGLoader();
  const data = loader.parse(svgText);

  const rawGroup = new THREE.Group();
  const targetSize = 3.0;

  // First pass: collect all shapes with their path index
  const entries: { shape: THREE.Shape; pathIndex: number; isAccent: boolean }[] = [];

  data.paths.forEach((path, pathIndex) => {
    const style = path.userData?.style ?? {};
    const fillColor = style.fill;
    const strokeColor = style.stroke;
    const hasFill = fillColor !== undefined && fillColor !== 'none';
    const hasStroke = strokeColor !== undefined && strokeColor !== 'none';

    const isAccent =
      pathIndex > 0 &&
      (fillColor === '#000' ||
        fillColor === '#000000' ||
        strokeColor === '#000' ||
        strokeColor === '#000000');

    if (hasFill || (!hasFill && !hasStroke)) {
      const shapes = SVGLoader.createShapes(path);
      for (const shape of shapes) {
        entries.push({ shape, pathIndex, isAccent });
      }
    }

    if (hasStroke) {
      const strokeWidth = parseFloat(style.strokeWidth || '1.5');
      const strokeStyle = {
        ...style,
        strokeWidth: isNaN(strokeWidth) ? 1.5 : strokeWidth,
      };
      for (const subPath of path.subPaths) {
        const geo = SVGLoader.pointsToStroke(subPath.getPoints(), strokeStyle);
        if (geo && geo.attributes.position && geo.attributes.position.count > 0) {
          // Convert stroke geometry directly as a thin extruded/flat layer
          const mesh = new THREE.Mesh(
            geo,
            isAccent && opts.accentMaterial ? opts.accentMaterial : opts.primaryMaterial
          );
          mesh.position.z = opts.depth * 0.5 + opts.bevelThickness + 0.02 + pathIndex * opts.layerOffset;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          rawGroup.add(mesh);
        }
      }
    }
  });

  // Compute 2D bounding box of all shapes to normalize scale before extruding
  const box2 = new THREE.Box2();
  for (const { shape } of entries) {
    const pts = shape.getPoints(16);
    for (const p of pts) {
      box2.expandByPoint(p);
    }
  }

  const size = new THREE.Vector2();
  const center = new THREE.Vector2();
  box2.getSize(size);
  box2.getCenter(center);

  const maxDim = Math.max(size.x, size.y, 0.001);
  const scale = targetSize / maxDim;

  for (const { shape, pathIndex, isAccent } of entries) {
    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: opts.depth / scale,
      bevelEnabled: true,
      bevelThickness: opts.bevelThickness / scale,
      bevelSize: opts.bevelSize / scale,
      bevelSegments: 14,
      curveSegments: 24,
    });

    // Center & flip Y (SVG Y+ is down, Three.js Y+ is up)
    extrudeGeo.translate(-center.x, -center.y, -(opts.depth / scale) * 0.5);
    extrudeGeo.scale(scale, -scale, scale);

    // Optional gentle pillow/dome inflation along Z based on distance from center
    if (opts.inflate > 0.001) {
      const pos = extrudeGeo.attributes.position;
      const halfZ = (opts.depth * 0.5) + opts.bevelThickness;
      const radius = targetSize * 0.55;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const rNorm = Math.min(1, Math.hypot(x, y) / radius);
        const dome = Math.cos(rNorm * Math.PI * 0.5) * opts.inflate * 0.38;
        const sign = z >= 0 ? 1 : -1;
        const factor = Math.min(1, Math.abs(z) / Math.max(halfZ, 0.001));
        pos.setZ(i, z + sign * dome * factor);
      }
      pos.needsUpdate = true;
    }

    // Merge duplicate vertices for smooth chrome specular reflections across bevels
    const smoothGeo = mergeVertices(extrudeGeo, 1e-4);
    smoothGeo.computeVertexNormals();
    extrudeGeo.dispose();

    const mat = isAccent && opts.accentMaterial ? opts.accentMaterial : opts.primaryMaterial;
    const mesh = new THREE.Mesh(smoothGeo, mat);
    mesh.position.z += pathIndex * opts.layerOffset;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    rawGroup.add(mesh);
  }

  // Normalize any stroke-only meshes that were added directly
  if (entries.length === 0 && rawGroup.children.length > 0) {
    const b = new THREE.Box3().setFromObject(rawGroup);
    const s = new THREE.Vector3();
    const c = new THREE.Vector3();
    b.getSize(s);
    b.getCenter(c);
    const md = Math.max(s.x, s.y, 0.001);
    const sc = targetSize / md;
    rawGroup.children.forEach((child) => {
      if (child instanceof THREE.Mesh) {
        child.geometry.translate(-c.x, -c.y, 0);
        child.geometry.scale(sc, -sc, sc);
        child.geometry.computeVertexNormals();
      }
    });
  }

  return rawGroup;
}
