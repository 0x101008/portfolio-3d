import { R as REVISION, I as InstancedBufferGeometry, F as Float32BufferAttribute, a as InstancedInterleavedBuffer, b as InterleavedBufferAttribute, W as WireframeGeometry, B as Box3, S as Sphere, V as Vector3, c as ShaderMaterial, U as UniformsUtils, d as UniformsLib, e as Vector2, M as Mesh, f as Vector4, L as Line3, g as Matrix4, h as MathUtils, r as reactExports, u as useThree, C as Color, A as AudioListener, i as useLoader, j as AudioLoader, k as MeshDistanceMaterial, l as MeshDepthMaterial, m as RGBADepthPacking, n as ShaderChunk, o as MeshBasicMaterial, p as InstancedBufferAttribute, T as Texture, q as LinearFilter, s as Matrix3, D as DoubleSide, P as PlaneGeometry, t as suspend, E as EdgesGeometry, v as useTexture, w as ClampToEdgeWrapping, x as RepeatWrapping, y as SRGBColorSpace, z as jsxRuntimeExports, G as useFrame, H as TextureLoader, J as Euler, Q as Quaternion, K as gsapWithCSS, N as useScene, O as useAchievements, X as useAudio, Y as MirroredRepeatWrapping, Z as CatmullRomCurve3, _ as TubeGeometry, $ as Shape, a0 as BackSide, a1 as extend, a2 as BufferGeometry, a3 as BufferAttribute, a4 as Path, a5 as ShapeGeometry, a6 as usePerformance, a7 as playBackgroundMusic, a8 as isSanityDataLoaded } from "./app.js";
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
const version = /* @__PURE__ */ (() => parseInt(REVISION.replace(/\D+/g, "")))();
const UV1 = version >= 125 ? "uv1" : "uv2";
const _box$1 = /* @__PURE__ */ new Box3();
const _vector = /* @__PURE__ */ new Vector3();
class LineSegmentsGeometry extends InstancedBufferGeometry {
  constructor() {
    super();
    this.isLineSegmentsGeometry = true;
    this.type = "LineSegmentsGeometry";
    const positions = [-1, 2, 0, 1, 2, 0, -1, 1, 0, 1, 1, 0, -1, 0, 0, 1, 0, 0, -1, -1, 0, 1, -1, 0];
    const uvs = [-1, 2, 1, 2, -1, 1, 1, 1, -1, -1, 1, -1, -1, -2, 1, -2];
    const index = [0, 2, 1, 2, 3, 1, 2, 4, 3, 4, 5, 3, 4, 6, 5, 6, 7, 5];
    this.setIndex(index);
    this.setAttribute("position", new Float32BufferAttribute(positions, 3));
    this.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  }
  applyMatrix4(matrix) {
    const start = this.attributes.instanceStart;
    const end = this.attributes.instanceEnd;
    if (start !== void 0) {
      start.applyMatrix4(matrix);
      end.applyMatrix4(matrix);
      start.needsUpdate = true;
    }
    if (this.boundingBox !== null) {
      this.computeBoundingBox();
    }
    if (this.boundingSphere !== null) {
      this.computeBoundingSphere();
    }
    return this;
  }
  setPositions(array) {
    let lineSegments;
    if (array instanceof Float32Array) {
      lineSegments = array;
    } else if (Array.isArray(array)) {
      lineSegments = new Float32Array(array);
    }
    const instanceBuffer = new InstancedInterleavedBuffer(lineSegments, 6, 1);
    this.setAttribute("instanceStart", new InterleavedBufferAttribute(instanceBuffer, 3, 0));
    this.setAttribute("instanceEnd", new InterleavedBufferAttribute(instanceBuffer, 3, 3));
    this.computeBoundingBox();
    this.computeBoundingSphere();
    return this;
  }
  setColors(array, itemSize = 3) {
    let colors;
    if (array instanceof Float32Array) {
      colors = array;
    } else if (Array.isArray(array)) {
      colors = new Float32Array(array);
    }
    const instanceColorBuffer = new InstancedInterleavedBuffer(colors, itemSize * 2, 1);
    this.setAttribute("instanceColorStart", new InterleavedBufferAttribute(instanceColorBuffer, itemSize, 0));
    this.setAttribute("instanceColorEnd", new InterleavedBufferAttribute(instanceColorBuffer, itemSize, itemSize));
    return this;
  }
  fromWireframeGeometry(geometry) {
    this.setPositions(geometry.attributes.position.array);
    return this;
  }
  fromEdgesGeometry(geometry) {
    this.setPositions(geometry.attributes.position.array);
    return this;
  }
  fromMesh(mesh) {
    this.fromWireframeGeometry(new WireframeGeometry(mesh.geometry));
    return this;
  }
  fromLineSegments(lineSegments) {
    const geometry = lineSegments.geometry;
    this.setPositions(geometry.attributes.position.array);
    return this;
  }
  computeBoundingBox() {
    if (this.boundingBox === null) {
      this.boundingBox = new Box3();
    }
    const start = this.attributes.instanceStart;
    const end = this.attributes.instanceEnd;
    if (start !== void 0 && end !== void 0) {
      this.boundingBox.setFromBufferAttribute(start);
      _box$1.setFromBufferAttribute(end);
      this.boundingBox.union(_box$1);
    }
  }
  computeBoundingSphere() {
    if (this.boundingSphere === null) {
      this.boundingSphere = new Sphere();
    }
    if (this.boundingBox === null) {
      this.computeBoundingBox();
    }
    const start = this.attributes.instanceStart;
    const end = this.attributes.instanceEnd;
    if (start !== void 0 && end !== void 0) {
      const center = this.boundingSphere.center;
      this.boundingBox.getCenter(center);
      let maxRadiusSq = 0;
      for (let i = 0, il = start.count; i < il; i++) {
        _vector.fromBufferAttribute(start, i);
        maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector));
        _vector.fromBufferAttribute(end, i);
        maxRadiusSq = Math.max(maxRadiusSq, center.distanceToSquared(_vector));
      }
      this.boundingSphere.radius = Math.sqrt(maxRadiusSq);
      if (isNaN(this.boundingSphere.radius)) {
        console.error(
          "THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",
          this
        );
      }
    }
  }
  toJSON() {
  }
  applyMatrix(matrix) {
    console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().");
    return this.applyMatrix4(matrix);
  }
}
class LineGeometry extends LineSegmentsGeometry {
  constructor() {
    super();
    this.isLineGeometry = true;
    this.type = "LineGeometry";
  }
  setPositions(array) {
    const length = array.length - 3;
    const points = new Float32Array(2 * length);
    for (let i = 0; i < length; i += 3) {
      points[2 * i] = array[i];
      points[2 * i + 1] = array[i + 1];
      points[2 * i + 2] = array[i + 2];
      points[2 * i + 3] = array[i + 3];
      points[2 * i + 4] = array[i + 4];
      points[2 * i + 5] = array[i + 5];
    }
    super.setPositions(points);
    return this;
  }
  setColors(array, itemSize = 3) {
    const length = array.length - itemSize;
    const colors = new Float32Array(2 * length);
    if (itemSize === 3) {
      for (let i = 0; i < length; i += itemSize) {
        colors[2 * i] = array[i];
        colors[2 * i + 1] = array[i + 1];
        colors[2 * i + 2] = array[i + 2];
        colors[2 * i + 3] = array[i + 3];
        colors[2 * i + 4] = array[i + 4];
        colors[2 * i + 5] = array[i + 5];
      }
    } else {
      for (let i = 0; i < length; i += itemSize) {
        colors[2 * i] = array[i];
        colors[2 * i + 1] = array[i + 1];
        colors[2 * i + 2] = array[i + 2];
        colors[2 * i + 3] = array[i + 3];
        colors[2 * i + 4] = array[i + 4];
        colors[2 * i + 5] = array[i + 5];
        colors[2 * i + 6] = array[i + 6];
        colors[2 * i + 7] = array[i + 7];
      }
    }
    super.setColors(colors, itemSize);
    return this;
  }
  fromLine(line) {
    const geometry = line.geometry;
    this.setPositions(geometry.attributes.position.array);
    return this;
  }
}
class LineMaterial extends ShaderMaterial {
  constructor(parameters) {
    super({
      type: "LineMaterial",
      uniforms: UniformsUtils.clone(
        UniformsUtils.merge([
          UniformsLib.common,
          UniformsLib.fog,
          {
            worldUnits: { value: 1 },
            linewidth: { value: 1 },
            resolution: { value: new Vector2(1, 1) },
            dashOffset: { value: 0 },
            dashScale: { value: 1 },
            dashSize: { value: 1 },
            gapSize: { value: 1 }
            // todo FIX - maybe change to totalSize
          }
        ])
      ),
      vertexShader: (
        /* glsl */
        `
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${version >= 154 ? "colorspace_fragment" : "encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`
      ),
      clipping: true
      // required for clipping support
    });
    this.isLineMaterial = true;
    this.onBeforeCompile = function() {
      if (this.transparent) {
        this.defines.USE_LINE_COLOR_ALPHA = "1";
      } else {
        delete this.defines.USE_LINE_COLOR_ALPHA;
      }
    };
    Object.defineProperties(this, {
      color: {
        enumerable: true,
        get: function() {
          return this.uniforms.diffuse.value;
        },
        set: function(value) {
          this.uniforms.diffuse.value = value;
        }
      },
      worldUnits: {
        enumerable: true,
        get: function() {
          return "WORLD_UNITS" in this.defines;
        },
        set: function(value) {
          if (value === true) {
            this.defines.WORLD_UNITS = "";
          } else {
            delete this.defines.WORLD_UNITS;
          }
        }
      },
      linewidth: {
        enumerable: true,
        get: function() {
          return this.uniforms.linewidth.value;
        },
        set: function(value) {
          this.uniforms.linewidth.value = value;
        }
      },
      dashed: {
        enumerable: true,
        get: function() {
          return Boolean("USE_DASH" in this.defines);
        },
        set(value) {
          if (Boolean(value) !== Boolean("USE_DASH" in this.defines)) {
            this.needsUpdate = true;
          }
          if (value === true) {
            this.defines.USE_DASH = "";
          } else {
            delete this.defines.USE_DASH;
          }
        }
      },
      dashScale: {
        enumerable: true,
        get: function() {
          return this.uniforms.dashScale.value;
        },
        set: function(value) {
          this.uniforms.dashScale.value = value;
        }
      },
      dashSize: {
        enumerable: true,
        get: function() {
          return this.uniforms.dashSize.value;
        },
        set: function(value) {
          this.uniforms.dashSize.value = value;
        }
      },
      dashOffset: {
        enumerable: true,
        get: function() {
          return this.uniforms.dashOffset.value;
        },
        set: function(value) {
          this.uniforms.dashOffset.value = value;
        }
      },
      gapSize: {
        enumerable: true,
        get: function() {
          return this.uniforms.gapSize.value;
        },
        set: function(value) {
          this.uniforms.gapSize.value = value;
        }
      },
      opacity: {
        enumerable: true,
        get: function() {
          return this.uniforms.opacity.value;
        },
        set: function(value) {
          this.uniforms.opacity.value = value;
        }
      },
      resolution: {
        enumerable: true,
        get: function() {
          return this.uniforms.resolution.value;
        },
        set: function(value) {
          this.uniforms.resolution.value.copy(value);
        }
      },
      alphaToCoverage: {
        enumerable: true,
        get: function() {
          return Boolean("USE_ALPHA_TO_COVERAGE" in this.defines);
        },
        set: function(value) {
          if (Boolean(value) !== Boolean("USE_ALPHA_TO_COVERAGE" in this.defines)) {
            this.needsUpdate = true;
          }
          if (value === true) {
            this.defines.USE_ALPHA_TO_COVERAGE = "";
            this.extensions.derivatives = true;
          } else {
            delete this.defines.USE_ALPHA_TO_COVERAGE;
            this.extensions.derivatives = false;
          }
        }
      }
    });
    this.setValues(parameters);
  }
}
const _viewport = /* @__PURE__ */ new Vector4();
const _start = /* @__PURE__ */ new Vector3();
const _end = /* @__PURE__ */ new Vector3();
const _start4 = /* @__PURE__ */ new Vector4();
const _end4 = /* @__PURE__ */ new Vector4();
const _ssOrigin = /* @__PURE__ */ new Vector4();
const _ssOrigin3 = /* @__PURE__ */ new Vector3();
const _mvMatrix = /* @__PURE__ */ new Matrix4();
const _line = /* @__PURE__ */ new Line3();
const _closestPoint = /* @__PURE__ */ new Vector3();
const _box = /* @__PURE__ */ new Box3();
const _sphere = /* @__PURE__ */ new Sphere();
const _clipToWorldVector = /* @__PURE__ */ new Vector4();
let _ray, _lineWidth;
function getWorldSpaceHalfWidth(camera, distance, resolution) {
  _clipToWorldVector.set(0, 0, -distance, 1).applyMatrix4(camera.projectionMatrix);
  _clipToWorldVector.multiplyScalar(1 / _clipToWorldVector.w);
  _clipToWorldVector.x = _lineWidth / resolution.width;
  _clipToWorldVector.y = _lineWidth / resolution.height;
  _clipToWorldVector.applyMatrix4(camera.projectionMatrixInverse);
  _clipToWorldVector.multiplyScalar(1 / _clipToWorldVector.w);
  return Math.abs(Math.max(_clipToWorldVector.x, _clipToWorldVector.y));
}
function raycastWorldUnits(lineSegments, intersects) {
  const matrixWorld = lineSegments.matrixWorld;
  const geometry = lineSegments.geometry;
  const instanceStart = geometry.attributes.instanceStart;
  const instanceEnd = geometry.attributes.instanceEnd;
  const segmentCount = Math.min(geometry.instanceCount, instanceStart.count);
  for (let i = 0, l = segmentCount; i < l; i++) {
    _line.start.fromBufferAttribute(instanceStart, i);
    _line.end.fromBufferAttribute(instanceEnd, i);
    _line.applyMatrix4(matrixWorld);
    const pointOnLine = new Vector3();
    const point = new Vector3();
    _ray.distanceSqToSegment(_line.start, _line.end, point, pointOnLine);
    const isInside = point.distanceTo(pointOnLine) < _lineWidth * 0.5;
    if (isInside) {
      intersects.push({
        point,
        pointOnLine,
        distance: _ray.origin.distanceTo(point),
        object: lineSegments,
        face: null,
        faceIndex: i,
        uv: null,
        [UV1]: null
      });
    }
  }
}
function raycastScreenSpace(lineSegments, camera, intersects) {
  const projectionMatrix = camera.projectionMatrix;
  const material = lineSegments.material;
  const resolution = material.resolution;
  const matrixWorld = lineSegments.matrixWorld;
  const geometry = lineSegments.geometry;
  const instanceStart = geometry.attributes.instanceStart;
  const instanceEnd = geometry.attributes.instanceEnd;
  const segmentCount = Math.min(geometry.instanceCount, instanceStart.count);
  const near = -camera.near;
  _ray.at(1, _ssOrigin);
  _ssOrigin.w = 1;
  _ssOrigin.applyMatrix4(camera.matrixWorldInverse);
  _ssOrigin.applyMatrix4(projectionMatrix);
  _ssOrigin.multiplyScalar(1 / _ssOrigin.w);
  _ssOrigin.x *= resolution.x / 2;
  _ssOrigin.y *= resolution.y / 2;
  _ssOrigin.z = 0;
  _ssOrigin3.copy(_ssOrigin);
  _mvMatrix.multiplyMatrices(camera.matrixWorldInverse, matrixWorld);
  for (let i = 0, l = segmentCount; i < l; i++) {
    _start4.fromBufferAttribute(instanceStart, i);
    _end4.fromBufferAttribute(instanceEnd, i);
    _start4.w = 1;
    _end4.w = 1;
    _start4.applyMatrix4(_mvMatrix);
    _end4.applyMatrix4(_mvMatrix);
    const isBehindCameraNear = _start4.z > near && _end4.z > near;
    if (isBehindCameraNear) {
      continue;
    }
    if (_start4.z > near) {
      const deltaDist = _start4.z - _end4.z;
      const t = (_start4.z - near) / deltaDist;
      _start4.lerp(_end4, t);
    } else if (_end4.z > near) {
      const deltaDist = _end4.z - _start4.z;
      const t = (_end4.z - near) / deltaDist;
      _end4.lerp(_start4, t);
    }
    _start4.applyMatrix4(projectionMatrix);
    _end4.applyMatrix4(projectionMatrix);
    _start4.multiplyScalar(1 / _start4.w);
    _end4.multiplyScalar(1 / _end4.w);
    _start4.x *= resolution.x / 2;
    _start4.y *= resolution.y / 2;
    _end4.x *= resolution.x / 2;
    _end4.y *= resolution.y / 2;
    _line.start.copy(_start4);
    _line.start.z = 0;
    _line.end.copy(_end4);
    _line.end.z = 0;
    const param = _line.closestPointToPointParameter(_ssOrigin3, true);
    _line.at(param, _closestPoint);
    const zPos = MathUtils.lerp(_start4.z, _end4.z, param);
    const isInClipSpace = zPos >= -1 && zPos <= 1;
    const isInside = _ssOrigin3.distanceTo(_closestPoint) < _lineWidth * 0.5;
    if (isInClipSpace && isInside) {
      _line.start.fromBufferAttribute(instanceStart, i);
      _line.end.fromBufferAttribute(instanceEnd, i);
      _line.start.applyMatrix4(matrixWorld);
      _line.end.applyMatrix4(matrixWorld);
      const pointOnLine = new Vector3();
      const point = new Vector3();
      _ray.distanceSqToSegment(_line.start, _line.end, point, pointOnLine);
      intersects.push({
        point,
        pointOnLine,
        distance: _ray.origin.distanceTo(point),
        object: lineSegments,
        face: null,
        faceIndex: i,
        uv: null,
        [UV1]: null
      });
    }
  }
}
class LineSegments2 extends Mesh {
  constructor(geometry = new LineSegmentsGeometry(), material = new LineMaterial({ color: Math.random() * 16777215 })) {
    super(geometry, material);
    this.isLineSegments2 = true;
    this.type = "LineSegments2";
  }
  // for backwards-compatibility, but could be a method of LineSegmentsGeometry...
  computeLineDistances() {
    const geometry = this.geometry;
    const instanceStart = geometry.attributes.instanceStart;
    const instanceEnd = geometry.attributes.instanceEnd;
    const lineDistances = new Float32Array(2 * instanceStart.count);
    for (let i = 0, j = 0, l = instanceStart.count; i < l; i++, j += 2) {
      _start.fromBufferAttribute(instanceStart, i);
      _end.fromBufferAttribute(instanceEnd, i);
      lineDistances[j] = j === 0 ? 0 : lineDistances[j - 1];
      lineDistances[j + 1] = lineDistances[j] + _start.distanceTo(_end);
    }
    const instanceDistanceBuffer = new InstancedInterleavedBuffer(lineDistances, 2, 1);
    geometry.setAttribute("instanceDistanceStart", new InterleavedBufferAttribute(instanceDistanceBuffer, 1, 0));
    geometry.setAttribute("instanceDistanceEnd", new InterleavedBufferAttribute(instanceDistanceBuffer, 1, 1));
    return this;
  }
  raycast(raycaster, intersects) {
    const worldUnits = this.material.worldUnits;
    const camera = raycaster.camera;
    if (camera === null && !worldUnits) {
      console.error(
        'LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'
      );
    }
    const threshold = raycaster.params.Line2 !== void 0 ? raycaster.params.Line2.threshold || 0 : 0;
    _ray = raycaster.ray;
    const matrixWorld = this.matrixWorld;
    const geometry = this.geometry;
    const material = this.material;
    _lineWidth = material.linewidth + threshold;
    if (geometry.boundingSphere === null) {
      geometry.computeBoundingSphere();
    }
    _sphere.copy(geometry.boundingSphere).applyMatrix4(matrixWorld);
    let sphereMargin;
    if (worldUnits) {
      sphereMargin = _lineWidth * 0.5;
    } else {
      const distanceToSphere = Math.max(camera.near, _sphere.distanceToPoint(_ray.origin));
      sphereMargin = getWorldSpaceHalfWidth(camera, distanceToSphere, material.resolution);
    }
    _sphere.radius += sphereMargin;
    if (_ray.intersectsSphere(_sphere) === false) {
      return;
    }
    if (geometry.boundingBox === null) {
      geometry.computeBoundingBox();
    }
    _box.copy(geometry.boundingBox).applyMatrix4(matrixWorld);
    let boxMargin;
    if (worldUnits) {
      boxMargin = _lineWidth * 0.5;
    } else {
      const distanceToBox = Math.max(camera.near, _box.distanceToPoint(_ray.origin));
      boxMargin = getWorldSpaceHalfWidth(camera, distanceToBox, material.resolution);
    }
    _box.expandByScalar(boxMargin);
    if (_ray.intersectsBox(_box) === false) {
      return;
    }
    if (worldUnits) {
      raycastWorldUnits(this, intersects);
    } else {
      raycastScreenSpace(this, camera, intersects);
    }
  }
  onBeforeRender(renderer) {
    const uniforms = this.material.uniforms;
    if (uniforms && uniforms.resolution) {
      renderer.getViewport(_viewport);
      this.material.uniforms.resolution.value.set(_viewport.z, _viewport.w);
    }
  }
}
class Line2 extends LineSegments2 {
  constructor(geometry = new LineGeometry(), material = new LineMaterial({ color: Math.random() * 16777215 })) {
    super(geometry, material);
    this.isLine2 = true;
    this.type = "Line2";
  }
}
const Line = /* @__PURE__ */ reactExports.forwardRef(function Line4({
  points,
  color = 16777215,
  vertexColors,
  linewidth,
  lineWidth,
  segments,
  dashed,
  ...rest
}, ref) {
  var _vertexColors$, _ref;
  const size = useThree((state) => state.size);
  const line2 = reactExports.useMemo(() => segments ? new LineSegments2() : new Line2(), [segments]);
  const [lineMaterial] = reactExports.useState(() => new LineMaterial());
  const itemSize = (vertexColors == null || (_vertexColors$ = vertexColors[0]) == null ? void 0 : _vertexColors$.length) === 4 ? 4 : 3;
  const lineGeom = reactExports.useMemo(() => {
    const geom = segments ? new LineSegmentsGeometry() : new LineGeometry();
    const pValues = points.map((p) => {
      const isArray = Array.isArray(p);
      return p instanceof Vector3 || p instanceof Vector4 ? [p.x, p.y, p.z] : p instanceof Vector2 ? [p.x, p.y, 0] : isArray && p.length === 3 ? [p[0], p[1], p[2]] : isArray && p.length === 2 ? [p[0], p[1], 0] : p;
    });
    geom.setPositions(pValues.flat());
    if (vertexColors) {
      color = 16777215;
      const cValues = vertexColors.map((c) => c instanceof Color ? c.toArray() : c);
      geom.setColors(cValues.flat(), itemSize);
    }
    return geom;
  }, [points, segments, vertexColors, itemSize]);
  reactExports.useLayoutEffect(() => {
    line2.computeLineDistances();
  }, [points, line2]);
  reactExports.useLayoutEffect(() => {
    if (dashed) {
      lineMaterial.defines.USE_DASH = "";
    } else {
      delete lineMaterial.defines.USE_DASH;
    }
    lineMaterial.needsUpdate = true;
  }, [dashed, lineMaterial]);
  reactExports.useEffect(() => {
    return () => {
      lineGeom.dispose();
      lineMaterial.dispose();
    };
  }, [lineGeom]);
  return /* @__PURE__ */ reactExports.createElement("primitive", _extends({
    object: line2,
    ref
  }, rest), /* @__PURE__ */ reactExports.createElement("primitive", {
    object: lineGeom,
    attach: "geometry"
  }), /* @__PURE__ */ reactExports.createElement("primitive", _extends({
    object: lineMaterial,
    attach: "material",
    color,
    vertexColors: Boolean(vertexColors),
    resolution: [size.width, size.height],
    linewidth: (_ref = linewidth !== null && linewidth !== void 0 ? linewidth : lineWidth) !== null && _ref !== void 0 ? _ref : 1,
    dashed,
    transparent: itemSize === 4
  }, rest)));
});
const PositionalAudio = /* @__PURE__ */ reactExports.forwardRef(({
  url,
  distance = 1,
  loop = true,
  autoplay,
  ...props
}, ref) => {
  const sound = reactExports.useRef(null);
  reactExports.useImperativeHandle(ref, () => sound.current, []);
  const camera = useThree(({
    camera: camera2
  }) => camera2);
  const [listener] = reactExports.useState(() => new AudioListener());
  const buffer = useLoader(AudioLoader, url);
  reactExports.useEffect(() => {
    const _sound = sound.current;
    if (_sound) {
      _sound.setBuffer(buffer);
      _sound.setRefDistance(distance);
      _sound.setLoop(loop);
      if (autoplay && !_sound.isPlaying) _sound.play();
    }
  }, [buffer, camera, distance, loop]);
  reactExports.useEffect(() => {
    const _sound = sound.current;
    camera.add(listener);
    return () => {
      camera.remove(listener);
      if (_sound) {
        if (_sound.isPlaying) _sound.stop();
        if (_sound.source && _sound.source._connected) _sound.disconnect();
      }
    };
  }, []);
  return /* @__PURE__ */ reactExports.createElement("positionalAudio", _extends({
    ref: sound,
    args: [listener]
  }, props));
});
function workerBootstrap() {
  var modules = /* @__PURE__ */ Object.create(null);
  function registerModule(ref, callback) {
    var id = ref.id;
    var name = ref.name;
    var dependencies = ref.dependencies;
    if (dependencies === void 0) dependencies = [];
    var init = ref.init;
    if (init === void 0) init = function() {
    };
    var getTransferables = ref.getTransferables;
    if (getTransferables === void 0) getTransferables = null;
    if (modules[id]) {
      return;
    }
    try {
      dependencies = dependencies.map(function(dep) {
        if (dep && dep.isWorkerModule) {
          registerModule(dep, function(depResult) {
            if (depResult instanceof Error) {
              throw depResult;
            }
          });
          dep = modules[dep.id].value;
        }
        return dep;
      });
      init = rehydrate("<" + name + ">.init", init);
      if (getTransferables) {
        getTransferables = rehydrate("<" + name + ">.getTransferables", getTransferables);
      }
      var value = null;
      if (typeof init === "function") {
        value = init.apply(void 0, dependencies);
      } else {
        console.error("worker module init function failed to rehydrate");
      }
      modules[id] = {
        id,
        value,
        getTransferables
      };
      callback(value);
    } catch (err) {
      if (!(err && err.noLog)) {
        console.error(err);
      }
      callback(err);
    }
  }
  function callModule(ref, callback) {
    var ref$1;
    var id = ref.id;
    var args = ref.args;
    if (!modules[id] || typeof modules[id].value !== "function") {
      callback(new Error("Worker module " + id + ": not found or its 'init' did not return a function"));
    }
    try {
      var result = (ref$1 = modules[id]).value.apply(ref$1, args);
      if (result && typeof result.then === "function") {
        result.then(handleResult, function(rej) {
          return callback(rej instanceof Error ? rej : new Error("" + rej));
        });
      } else {
        handleResult(result);
      }
    } catch (err) {
      callback(err);
    }
    function handleResult(result2) {
      try {
        var tx = modules[id].getTransferables && modules[id].getTransferables(result2);
        if (!tx || !Array.isArray(tx) || !tx.length) {
          tx = void 0;
        }
        callback(result2, tx);
      } catch (err) {
        console.error(err);
        callback(err);
      }
    }
  }
  function rehydrate(name, str) {
    var result = void 0;
    self.troikaDefine = function(r) {
      return result = r;
    };
    var url = URL.createObjectURL(
      new Blob(
        ["/** " + name.replace(/\*/g, "") + " **/\n\ntroikaDefine(\n" + str + "\n)"],
        { type: "application/javascript" }
      )
    );
    try {
      importScripts(url);
    } catch (err) {
      console.error(err);
    }
    URL.revokeObjectURL(url);
    delete self.troikaDefine;
    return result;
  }
  self.addEventListener("message", function(e) {
    var ref = e.data;
    var messageId = ref.messageId;
    var action = ref.action;
    var data = ref.data;
    try {
      if (action === "registerModule") {
        registerModule(data, function(result) {
          if (result instanceof Error) {
            postMessage({
              messageId,
              success: false,
              error: result.message
            });
          } else {
            postMessage({
              messageId,
              success: true,
              result: { isCallable: typeof result === "function" }
            });
          }
        });
      }
      if (action === "callModule") {
        callModule(data, function(result, transferables) {
          if (result instanceof Error) {
            postMessage({
              messageId,
              success: false,
              error: result.message
            });
          } else {
            postMessage({
              messageId,
              success: true,
              result
            }, transferables || void 0);
          }
        });
      }
    } catch (err) {
      postMessage({
        messageId,
        success: false,
        error: err.stack
      });
    }
  });
}
function defineMainThreadModule(options) {
  var moduleFunc = function() {
    var args = [], len = arguments.length;
    while (len--) args[len] = arguments[len];
    return moduleFunc._getInitResult().then(function(initResult) {
      if (typeof initResult === "function") {
        return initResult.apply(void 0, args);
      } else {
        throw new Error("Worker module function was called but `init` did not return a callable function");
      }
    });
  };
  moduleFunc._getInitResult = function() {
    var dependencies = options.dependencies;
    var init = options.init;
    dependencies = Array.isArray(dependencies) ? dependencies.map(function(dep) {
      if (dep) {
        dep = dep.onMainThread || dep;
        if (dep._getInitResult) {
          dep = dep._getInitResult();
        }
      }
      return dep;
    }) : [];
    var initPromise = Promise.all(dependencies).then(function(deps) {
      return init.apply(null, deps);
    });
    moduleFunc._getInitResult = function() {
      return initPromise;
    };
    return initPromise;
  };
  return moduleFunc;
}
var supportsWorkers = function() {
  var supported = false;
  if (typeof window !== "undefined" && typeof window.document !== "undefined") {
    try {
      var worker = new Worker(
        URL.createObjectURL(new Blob([""], { type: "application/javascript" }))
      );
      worker.terminate();
      supported = true;
    } catch (err) {
      {
        console.log(
          "Troika createWorkerModule: web workers not allowed; falling back to main thread execution. Cause: [" + err.message + "]"
        );
      }
    }
  }
  supportsWorkers = function() {
    return supported;
  };
  return supported;
};
var _workerModuleId = 0;
var _messageId = 0;
var _allowInitAsString = false;
var workers = /* @__PURE__ */ Object.create(null);
var registeredModules = /* @__PURE__ */ Object.create(null);
var openRequests = /* @__PURE__ */ Object.create(null);
function defineWorkerModule(options) {
  if ((!options || typeof options.init !== "function") && !_allowInitAsString) {
    throw new Error("requires `options.init` function");
  }
  var dependencies = options.dependencies;
  var init = options.init;
  var getTransferables = options.getTransferables;
  var workerId = options.workerId;
  var onMainThread = defineMainThreadModule(options);
  if (workerId == null) {
    workerId = "#default";
  }
  var id = "workerModule" + ++_workerModuleId;
  var name = options.name || id;
  var registrationPromise = null;
  dependencies = dependencies && dependencies.map(function(dep) {
    if (typeof dep === "function" && !dep.workerModuleData) {
      _allowInitAsString = true;
      dep = defineWorkerModule({
        workerId,
        name: "<" + name + "> function dependency: " + dep.name,
        init: "function(){return (\n" + stringifyFunction(dep) + "\n)}"
      });
      _allowInitAsString = false;
    }
    if (dep && dep.workerModuleData) {
      dep = dep.workerModuleData;
    }
    return dep;
  });
  function moduleFunc() {
    var args = [], len = arguments.length;
    while (len--) args[len] = arguments[len];
    if (!supportsWorkers()) {
      return onMainThread.apply(void 0, args);
    }
    if (!registrationPromise) {
      registrationPromise = callWorker(workerId, "registerModule", moduleFunc.workerModuleData);
      var unregister = function() {
        registrationPromise = null;
        registeredModules[workerId].delete(unregister);
      };
      (registeredModules[workerId] || (registeredModules[workerId] = /* @__PURE__ */ new Set())).add(unregister);
    }
    return registrationPromise.then(function(ref) {
      var isCallable = ref.isCallable;
      if (isCallable) {
        return callWorker(workerId, "callModule", { id, args });
      } else {
        throw new Error("Worker module function was called but `init` did not return a callable function");
      }
    });
  }
  moduleFunc.workerModuleData = {
    isWorkerModule: true,
    id,
    name,
    dependencies,
    init: stringifyFunction(init),
    getTransferables: getTransferables && stringifyFunction(getTransferables)
  };
  moduleFunc.onMainThread = onMainThread;
  return moduleFunc;
}
function terminateWorker(workerId) {
  if (registeredModules[workerId]) {
    registeredModules[workerId].forEach(function(unregister) {
      unregister();
    });
  }
  if (workers[workerId]) {
    workers[workerId].terminate();
    delete workers[workerId];
  }
}
function stringifyFunction(fn) {
  var str = fn.toString();
  if (!/^function/.test(str) && /^\w+\s*\(/.test(str)) {
    str = "function " + str;
  }
  return str;
}
function getWorker(workerId) {
  var worker = workers[workerId];
  if (!worker) {
    var bootstrap = stringifyFunction(workerBootstrap);
    worker = workers[workerId] = new Worker(
      URL.createObjectURL(
        new Blob(
          ["/** Worker Module Bootstrap: " + workerId.replace(/\*/g, "") + " **/\n\n;(" + bootstrap + ")()"],
          { type: "application/javascript" }
        )
      )
    );
    worker.onmessage = function(e) {
      var response = e.data;
      var msgId = response.messageId;
      var callback = openRequests[msgId];
      if (!callback) {
        throw new Error("WorkerModule response with empty or unknown messageId");
      }
      delete openRequests[msgId];
      callback(response);
    };
  }
  return worker;
}
function callWorker(workerId, action, data) {
  return new Promise(function(resolve, reject) {
    var messageId = ++_messageId;
    openRequests[messageId] = function(response) {
      if (response.success) {
        resolve(response.result);
      } else {
        reject(new Error("Error in worker " + action + " call: " + response.error));
      }
    };
    getWorker(workerId).postMessage({
      messageId,
      action,
      data
    });
  });
}
function SDFGenerator() {
  var exports$1 = (function(exports$12) {
    function pointOnQuadraticBezier(x0, y0, x1, y1, x2, y2, t, pointOut) {
      var t2 = 1 - t;
      pointOut.x = t2 * t2 * x0 + 2 * t2 * t * x1 + t * t * x2;
      pointOut.y = t2 * t2 * y0 + 2 * t2 * t * y1 + t * t * y2;
    }
    function pointOnCubicBezier(x0, y0, x1, y1, x2, y2, x3, y3, t, pointOut) {
      var t2 = 1 - t;
      pointOut.x = t2 * t2 * t2 * x0 + 3 * t2 * t2 * t * x1 + 3 * t2 * t * t * x2 + t * t * t * x3;
      pointOut.y = t2 * t2 * t2 * y0 + 3 * t2 * t2 * t * y1 + 3 * t2 * t * t * y2 + t * t * t * y3;
    }
    function forEachPathCommand(pathString, commandCallback) {
      var segmentRE = /([MLQCZ])([^MLQCZ]*)/g;
      var match, firstX, firstY, prevX, prevY;
      while (match = segmentRE.exec(pathString)) {
        var args = match[2].replace(/^\s*|\s*$/g, "").split(/[,\s]+/).map(function(v) {
          return parseFloat(v);
        });
        switch (match[1]) {
          case "M":
            prevX = firstX = args[0];
            prevY = firstY = args[1];
            break;
          case "L":
            if (args[0] !== prevX || args[1] !== prevY) {
              commandCallback("L", prevX, prevY, prevX = args[0], prevY = args[1]);
            }
            break;
          case "Q": {
            commandCallback("Q", prevX, prevY, prevX = args[2], prevY = args[3], args[0], args[1]);
            break;
          }
          case "C": {
            commandCallback("C", prevX, prevY, prevX = args[4], prevY = args[5], args[0], args[1], args[2], args[3]);
            break;
          }
          case "Z":
            if (prevX !== firstX || prevY !== firstY) {
              commandCallback("L", prevX, prevY, firstX, firstY);
            }
            break;
        }
      }
    }
    function pathToLineSegments(pathString, segmentCallback, curvePoints) {
      if (curvePoints === void 0) curvePoints = 16;
      var tempPoint = { x: 0, y: 0 };
      forEachPathCommand(pathString, function(command, startX, startY, endX, endY, ctrl1X, ctrl1Y, ctrl2X, ctrl2Y) {
        switch (command) {
          case "L":
            segmentCallback(startX, startY, endX, endY);
            break;
          case "Q": {
            var prevCurveX = startX;
            var prevCurveY = startY;
            for (var i = 1; i < curvePoints; i++) {
              pointOnQuadraticBezier(
                startX,
                startY,
                ctrl1X,
                ctrl1Y,
                endX,
                endY,
                i / (curvePoints - 1),
                tempPoint
              );
              segmentCallback(prevCurveX, prevCurveY, tempPoint.x, tempPoint.y);
              prevCurveX = tempPoint.x;
              prevCurveY = tempPoint.y;
            }
            break;
          }
          case "C": {
            var prevCurveX$1 = startX;
            var prevCurveY$1 = startY;
            for (var i$1 = 1; i$1 < curvePoints; i$1++) {
              pointOnCubicBezier(
                startX,
                startY,
                ctrl1X,
                ctrl1Y,
                ctrl2X,
                ctrl2Y,
                endX,
                endY,
                i$1 / (curvePoints - 1),
                tempPoint
              );
              segmentCallback(prevCurveX$1, prevCurveY$1, tempPoint.x, tempPoint.y);
              prevCurveX$1 = tempPoint.x;
              prevCurveY$1 = tempPoint.y;
            }
            break;
          }
        }
      });
    }
    var viewportQuadVertex = "precision highp float;attribute vec2 aUV;varying vec2 vUV;void main(){vUV=aUV;gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}";
    var copyTexFragment = "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){gl_FragColor=texture2D(tex,vUV);}";
    var cache = /* @__PURE__ */ new WeakMap();
    var glContextParams = {
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
      antialias: false,
      depth: false
    };
    function withWebGLContext(glOrCanvas, callback) {
      var gl = glOrCanvas.getContext ? glOrCanvas.getContext("webgl", glContextParams) : glOrCanvas;
      var wrapper = cache.get(gl);
      if (!wrapper) {
        let getExtension = function(name) {
          var ext = extensions[name];
          if (!ext) {
            ext = extensions[name] = gl.getExtension(name);
            if (!ext) {
              throw new Error(name + " not supported");
            }
          }
          return ext;
        }, compileShader = function(src, type) {
          var shader = gl.createShader(type);
          gl.shaderSource(shader, src);
          gl.compileShader(shader);
          return shader;
        }, withProgram = function(name, vert, frag, func) {
          if (!programs[name]) {
            var attributes = {};
            var uniforms = {};
            var program = gl.createProgram();
            gl.attachShader(program, compileShader(vert, gl.VERTEX_SHADER));
            gl.attachShader(program, compileShader(frag, gl.FRAGMENT_SHADER));
            gl.linkProgram(program);
            programs[name] = {
              program,
              transaction: function transaction(func2) {
                gl.useProgram(program);
                func2({
                  setUniform: function setUniform(type, name2) {
                    var values = [], len = arguments.length - 2;
                    while (len-- > 0) values[len] = arguments[len + 2];
                    var uniformLoc = uniforms[name2] || (uniforms[name2] = gl.getUniformLocation(program, name2));
                    gl["uniform" + type].apply(gl, [uniformLoc].concat(values));
                  },
                  setAttribute: function setAttribute(name2, size, usage, instancingDivisor, data) {
                    var attr = attributes[name2];
                    if (!attr) {
                      attr = attributes[name2] = {
                        buf: gl.createBuffer(),
                        // TODO should we destroy our buffers?
                        loc: gl.getAttribLocation(program, name2),
                        data: null
                      };
                    }
                    gl.bindBuffer(gl.ARRAY_BUFFER, attr.buf);
                    gl.vertexAttribPointer(attr.loc, size, gl.FLOAT, false, 0, 0);
                    gl.enableVertexAttribArray(attr.loc);
                    if (isWebGL2) {
                      gl.vertexAttribDivisor(attr.loc, instancingDivisor);
                    } else {
                      getExtension("ANGLE_instanced_arrays").vertexAttribDivisorANGLE(attr.loc, instancingDivisor);
                    }
                    if (data !== attr.data) {
                      gl.bufferData(gl.ARRAY_BUFFER, data, usage);
                      attr.data = data;
                    }
                  }
                });
              }
            };
          }
          programs[name].transaction(func);
        }, withTexture = function(name, func) {
          textureUnit++;
          try {
            gl.activeTexture(gl.TEXTURE0 + textureUnit);
            var texture = textures[name];
            if (!texture) {
              texture = textures[name] = gl.createTexture();
              gl.bindTexture(gl.TEXTURE_2D, texture);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
            }
            gl.bindTexture(gl.TEXTURE_2D, texture);
            func(texture, textureUnit);
          } finally {
            textureUnit--;
          }
        }, withTextureFramebuffer = function(texture, textureUnit2, func) {
          var framebuffer = gl.createFramebuffer();
          framebufferStack.push(framebuffer);
          gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
          gl.activeTexture(gl.TEXTURE0 + textureUnit2);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
          try {
            func(framebuffer);
          } finally {
            gl.deleteFramebuffer(framebuffer);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebufferStack[--framebufferStack.length - 1] || null);
          }
        }, handleContextLoss = function() {
          extensions = {};
          programs = {};
          textures = {};
          textureUnit = -1;
          framebufferStack.length = 0;
        };
        var isWebGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
        var extensions = {};
        var programs = {};
        var textures = {};
        var textureUnit = -1;
        var framebufferStack = [];
        gl.canvas.addEventListener("webglcontextlost", function(e) {
          handleContextLoss();
          e.preventDefault();
        }, false);
        cache.set(gl, wrapper = {
          gl,
          isWebGL2,
          getExtension,
          withProgram,
          withTexture,
          withTextureFramebuffer,
          handleContextLoss
        });
      }
      callback(wrapper);
    }
    function renderImageData(glOrCanvas, imageData, x, y, width, height, channels, framebuffer) {
      if (channels === void 0) channels = 15;
      if (framebuffer === void 0) framebuffer = null;
      withWebGLContext(glOrCanvas, function(ref) {
        var gl = ref.gl;
        var withProgram = ref.withProgram;
        var withTexture = ref.withTexture;
        withTexture("copy", function(tex, texUnit) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, imageData);
          withProgram("copy", viewportQuadVertex, copyTexFragment, function(ref2) {
            var setUniform = ref2.setUniform;
            var setAttribute = ref2.setAttribute;
            setAttribute("aUV", 2, gl.STATIC_DRAW, 0, new Float32Array([0, 0, 2, 0, 0, 2]));
            setUniform("1i", "image", texUnit);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer || null);
            gl.disable(gl.BLEND);
            gl.colorMask(channels & 8, channels & 4, channels & 2, channels & 1);
            gl.viewport(x, y, width, height);
            gl.scissor(x, y, width, height);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          });
        });
      });
    }
    function resizeWebGLCanvasWithoutClearing2(canvas, newWidth, newHeight) {
      var width = canvas.width;
      var height = canvas.height;
      withWebGLContext(canvas, function(ref) {
        var gl = ref.gl;
        var data = new Uint8Array(width * height * 4);
        gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, data);
        canvas.width = newWidth;
        canvas.height = newHeight;
        renderImageData(gl, data, 0, 0, width, height);
      });
    }
    var webglUtils = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      withWebGLContext,
      renderImageData,
      resizeWebGLCanvasWithoutClearing: resizeWebGLCanvasWithoutClearing2
    });
    function generate$2(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent) {
      if (sdfExponent === void 0) sdfExponent = 1;
      var textureData = new Uint8Array(sdfWidth * sdfHeight);
      var viewBoxWidth = viewBox[2] - viewBox[0];
      var viewBoxHeight = viewBox[3] - viewBox[1];
      var segments = [];
      pathToLineSegments(path, function(x1, y1, x2, y2) {
        segments.push({
          x1,
          y1,
          x2,
          y2,
          minX: Math.min(x1, x2),
          minY: Math.min(y1, y2),
          maxX: Math.max(x1, x2),
          maxY: Math.max(y1, y2)
        });
      });
      segments.sort(function(a, b) {
        return a.maxX - b.maxX;
      });
      for (var sdfX = 0; sdfX < sdfWidth; sdfX++) {
        for (var sdfY = 0; sdfY < sdfHeight; sdfY++) {
          var signedDist = findNearestSignedDistance(
            viewBox[0] + viewBoxWidth * (sdfX + 0.5) / sdfWidth,
            viewBox[1] + viewBoxHeight * (sdfY + 0.5) / sdfHeight
          );
          var alpha = Math.pow(1 - Math.abs(signedDist) / maxDistance, sdfExponent) / 2;
          if (signedDist < 0) {
            alpha = 1 - alpha;
          }
          alpha = Math.max(0, Math.min(255, Math.round(alpha * 255)));
          textureData[sdfY * sdfWidth + sdfX] = alpha;
        }
      }
      return textureData;
      function findNearestSignedDistance(x, y) {
        var closestDistSq = Infinity;
        var closestDist = Infinity;
        for (var i = segments.length; i--; ) {
          var seg = segments[i];
          if (seg.maxX + closestDist <= x) {
            break;
          }
          if (x + closestDist > seg.minX && y - closestDist < seg.maxY && y + closestDist > seg.minY) {
            var distSq = absSquareDistanceToLineSegment(x, y, seg.x1, seg.y1, seg.x2, seg.y2);
            if (distSq < closestDistSq) {
              closestDistSq = distSq;
              closestDist = Math.sqrt(closestDistSq);
            }
          }
        }
        if (isPointInPoly(x, y)) {
          closestDist = -closestDist;
        }
        return closestDist;
      }
      function isPointInPoly(x, y) {
        var winding = 0;
        for (var i = segments.length; i--; ) {
          var seg = segments[i];
          if (seg.maxX <= x) {
            break;
          }
          var intersects = seg.y1 > y !== seg.y2 > y && x < (seg.x2 - seg.x1) * (y - seg.y1) / (seg.y2 - seg.y1) + seg.x1;
          if (intersects) {
            winding += seg.y1 < seg.y2 ? 1 : -1;
          }
        }
        return winding !== 0;
      }
    }
    function generateIntoCanvas$2(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, canvas, x, y, channel) {
      if (sdfExponent === void 0) sdfExponent = 1;
      if (x === void 0) x = 0;
      if (y === void 0) y = 0;
      if (channel === void 0) channel = 0;
      generateIntoFramebuffer$1(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, canvas, null, x, y, channel);
    }
    function generateIntoFramebuffer$1(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, glOrCanvas, framebuffer, x, y, channel) {
      if (sdfExponent === void 0) sdfExponent = 1;
      if (x === void 0) x = 0;
      if (y === void 0) y = 0;
      if (channel === void 0) channel = 0;
      var data = generate$2(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent);
      var rgbaData = new Uint8Array(data.length * 4);
      for (var i = 0; i < data.length; i++) {
        rgbaData[i * 4 + channel] = data[i];
      }
      renderImageData(glOrCanvas, rgbaData, x, y, sdfWidth, sdfHeight, 1 << 3 - channel, framebuffer);
    }
    function absSquareDistanceToLineSegment(x, y, lineX0, lineY0, lineX1, lineY1) {
      var ldx = lineX1 - lineX0;
      var ldy = lineY1 - lineY0;
      var lengthSq = ldx * ldx + ldy * ldy;
      var t = lengthSq ? Math.max(0, Math.min(1, ((x - lineX0) * ldx + (y - lineY0) * ldy) / lengthSq)) : 0;
      var dx = x - (lineX0 + t * ldx);
      var dy = y - (lineY0 + t * ldy);
      return dx * dx + dy * dy;
    }
    var javascript = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      generate: generate$2,
      generateIntoCanvas: generateIntoCanvas$2,
      generateIntoFramebuffer: generateIntoFramebuffer$1
    });
    var mainVertex = "precision highp float;uniform vec4 uGlyphBounds;attribute vec2 aUV;attribute vec4 aLineSegment;varying vec4 vLineSegment;varying vec2 vGlyphXY;void main(){vLineSegment=aLineSegment;vGlyphXY=mix(uGlyphBounds.xy,uGlyphBounds.zw,aUV);gl_Position=vec4(mix(vec2(-1.0),vec2(1.0),aUV),0.0,1.0);}";
    var mainFragment = "precision highp float;uniform vec4 uGlyphBounds;uniform float uMaxDistance;uniform float uExponent;varying vec4 vLineSegment;varying vec2 vGlyphXY;float absDistToSegment(vec2 point,vec2 lineA,vec2 lineB){vec2 lineDir=lineB-lineA;float lenSq=dot(lineDir,lineDir);float t=lenSq==0.0 ? 0.0 : clamp(dot(point-lineA,lineDir)/lenSq,0.0,1.0);vec2 linePt=lineA+t*lineDir;return distance(point,linePt);}void main(){vec4 seg=vLineSegment;vec2 p=vGlyphXY;float dist=absDistToSegment(p,seg.xy,seg.zw);float val=pow(1.0-clamp(dist/uMaxDistance,0.0,1.0),uExponent)*0.5;bool crossing=(seg.y>p.y!=seg.w>p.y)&&(p.x<(seg.z-seg.x)*(p.y-seg.y)/(seg.w-seg.y)+seg.x);bool crossingUp=crossing&&vLineSegment.y<vLineSegment.w;gl_FragColor=vec4(crossingUp ? 1.0/255.0 : 0.0,crossing&&!crossingUp ? 1.0/255.0 : 0.0,0.0,val);}";
    var postFragment = "precision highp float;uniform sampler2D tex;varying vec2 vUV;void main(){vec4 color=texture2D(tex,vUV);bool inside=color.r!=color.g;float val=inside ? 1.0-color.a : color.a;gl_FragColor=vec4(val);}";
    var viewportUVs = new Float32Array([0, 0, 2, 0, 0, 2]);
    var implicitContext = null;
    var isTestingSupport = false;
    var NULL_OBJECT = {};
    var supportByCanvas = /* @__PURE__ */ new WeakMap();
    function validateSupport(glOrCanvas) {
      if (!isTestingSupport && !isSupported(glOrCanvas)) {
        throw new Error("WebGL generation not supported");
      }
    }
    function generate$1(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, glOrCanvas) {
      if (sdfExponent === void 0) sdfExponent = 1;
      if (glOrCanvas === void 0) glOrCanvas = null;
      if (!glOrCanvas) {
        glOrCanvas = implicitContext;
        if (!glOrCanvas) {
          var canvas = typeof OffscreenCanvas === "function" ? new OffscreenCanvas(1, 1) : typeof document !== "undefined" ? document.createElement("canvas") : null;
          if (!canvas) {
            throw new Error("OffscreenCanvas or DOM canvas not supported");
          }
          glOrCanvas = implicitContext = canvas.getContext("webgl", { depth: false });
        }
      }
      validateSupport(glOrCanvas);
      var rgbaData = new Uint8Array(sdfWidth * sdfHeight * 4);
      withWebGLContext(glOrCanvas, function(ref) {
        var gl = ref.gl;
        var withTexture = ref.withTexture;
        var withTextureFramebuffer = ref.withTextureFramebuffer;
        withTexture("readable", function(texture, textureUnit) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, sdfWidth, sdfHeight, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
          withTextureFramebuffer(texture, textureUnit, function(framebuffer) {
            generateIntoFramebuffer(
              sdfWidth,
              sdfHeight,
              path,
              viewBox,
              maxDistance,
              sdfExponent,
              gl,
              framebuffer,
              0,
              0,
              0
              // red channel
            );
            gl.readPixels(0, 0, sdfWidth, sdfHeight, gl.RGBA, gl.UNSIGNED_BYTE, rgbaData);
          });
        });
      });
      var data = new Uint8Array(sdfWidth * sdfHeight);
      for (var i = 0, j = 0; i < rgbaData.length; i += 4) {
        data[j++] = rgbaData[i];
      }
      return data;
    }
    function generateIntoCanvas$1(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, canvas, x, y, channel) {
      if (sdfExponent === void 0) sdfExponent = 1;
      if (x === void 0) x = 0;
      if (y === void 0) y = 0;
      if (channel === void 0) channel = 0;
      generateIntoFramebuffer(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, canvas, null, x, y, channel);
    }
    function generateIntoFramebuffer(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, glOrCanvas, framebuffer, x, y, channel) {
      if (sdfExponent === void 0) sdfExponent = 1;
      if (x === void 0) x = 0;
      if (y === void 0) y = 0;
      if (channel === void 0) channel = 0;
      validateSupport(glOrCanvas);
      var lineSegmentCoords = [];
      pathToLineSegments(path, function(x1, y1, x2, y2) {
        lineSegmentCoords.push(x1, y1, x2, y2);
      });
      lineSegmentCoords = new Float32Array(lineSegmentCoords);
      withWebGLContext(glOrCanvas, function(ref) {
        var gl = ref.gl;
        var isWebGL2 = ref.isWebGL2;
        var getExtension = ref.getExtension;
        var withProgram = ref.withProgram;
        var withTexture = ref.withTexture;
        var withTextureFramebuffer = ref.withTextureFramebuffer;
        var handleContextLoss = ref.handleContextLoss;
        withTexture("rawDistances", function(intermediateTexture, intermediateTextureUnit) {
          if (sdfWidth !== intermediateTexture._lastWidth || sdfHeight !== intermediateTexture._lastHeight) {
            gl.texImage2D(
              gl.TEXTURE_2D,
              0,
              gl.RGBA,
              intermediateTexture._lastWidth = sdfWidth,
              intermediateTexture._lastHeight = sdfHeight,
              0,
              gl.RGBA,
              gl.UNSIGNED_BYTE,
              null
            );
          }
          withProgram("main", mainVertex, mainFragment, function(ref2) {
            var setAttribute = ref2.setAttribute;
            var setUniform = ref2.setUniform;
            var instancingExtension = !isWebGL2 && getExtension("ANGLE_instanced_arrays");
            var blendMinMaxExtension = !isWebGL2 && getExtension("EXT_blend_minmax");
            setAttribute("aUV", 2, gl.STATIC_DRAW, 0, viewportUVs);
            setAttribute("aLineSegment", 4, gl.DYNAMIC_DRAW, 1, lineSegmentCoords);
            setUniform.apply(void 0, ["4f", "uGlyphBounds"].concat(viewBox));
            setUniform("1f", "uMaxDistance", maxDistance);
            setUniform("1f", "uExponent", sdfExponent);
            withTextureFramebuffer(intermediateTexture, intermediateTextureUnit, function(framebuffer2) {
              gl.enable(gl.BLEND);
              gl.colorMask(true, true, true, true);
              gl.viewport(0, 0, sdfWidth, sdfHeight);
              gl.scissor(0, 0, sdfWidth, sdfHeight);
              gl.blendFunc(gl.ONE, gl.ONE);
              gl.blendEquationSeparate(gl.FUNC_ADD, isWebGL2 ? gl.MAX : blendMinMaxExtension.MAX_EXT);
              gl.clear(gl.COLOR_BUFFER_BIT);
              if (isWebGL2) {
                gl.drawArraysInstanced(gl.TRIANGLES, 0, 3, lineSegmentCoords.length / 4);
              } else {
                instancingExtension.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 3, lineSegmentCoords.length / 4);
              }
            });
          });
          withProgram("post", viewportQuadVertex, postFragment, function(program) {
            program.setAttribute("aUV", 2, gl.STATIC_DRAW, 0, viewportUVs);
            program.setUniform("1i", "tex", intermediateTextureUnit);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
            gl.disable(gl.BLEND);
            gl.colorMask(channel === 0, channel === 1, channel === 2, channel === 3);
            gl.viewport(x, y, sdfWidth, sdfHeight);
            gl.scissor(x, y, sdfWidth, sdfHeight);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
          });
        });
        if (gl.isContextLost()) {
          handleContextLoss();
          throw new Error("webgl context lost");
        }
      });
    }
    function isSupported(glOrCanvas) {
      var key = !glOrCanvas || glOrCanvas === implicitContext ? NULL_OBJECT : glOrCanvas.canvas || glOrCanvas;
      var supported = supportByCanvas.get(key);
      if (supported === void 0) {
        isTestingSupport = true;
        var failReason = null;
        try {
          var expectedResult = [
            97,
            106,
            97,
            61,
            99,
            137,
            118,
            80,
            80,
            118,
            137,
            99,
            61,
            97,
            106,
            97
          ];
          var testResult = generate$1(
            4,
            4,
            "M8,8L16,8L24,24L16,24Z",
            [0, 0, 32, 32],
            24,
            1,
            glOrCanvas
          );
          supported = testResult && expectedResult.length === testResult.length && testResult.every(function(val, i) {
            return val === expectedResult[i];
          });
          if (!supported) {
            failReason = "bad trial run results";
            console.info(expectedResult, testResult);
          }
        } catch (err) {
          supported = false;
          failReason = err.message;
        }
        if (failReason) {
          console.warn("WebGL SDF generation not supported:", failReason);
        }
        isTestingSupport = false;
        supportByCanvas.set(key, supported);
      }
      return supported;
    }
    var webgl = /* @__PURE__ */ Object.freeze({
      __proto__: null,
      generate: generate$1,
      generateIntoCanvas: generateIntoCanvas$1,
      generateIntoFramebuffer,
      isSupported
    });
    function generate(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent) {
      if (maxDistance === void 0) maxDistance = Math.max(viewBox[2] - viewBox[0], viewBox[3] - viewBox[1]) / 2;
      if (sdfExponent === void 0) sdfExponent = 1;
      try {
        return generate$1.apply(webgl, arguments);
      } catch (e) {
        console.info("WebGL SDF generation failed, falling back to JS", e);
        return generate$2.apply(javascript, arguments);
      }
    }
    function generateIntoCanvas(sdfWidth, sdfHeight, path, viewBox, maxDistance, sdfExponent, canvas, x, y, channel) {
      if (maxDistance === void 0) maxDistance = Math.max(viewBox[2] - viewBox[0], viewBox[3] - viewBox[1]) / 2;
      if (sdfExponent === void 0) sdfExponent = 1;
      if (x === void 0) x = 0;
      if (y === void 0) y = 0;
      if (channel === void 0) channel = 0;
      try {
        return generateIntoCanvas$1.apply(webgl, arguments);
      } catch (e) {
        console.info("WebGL SDF generation failed, falling back to JS", e);
        return generateIntoCanvas$2.apply(javascript, arguments);
      }
    }
    exports$12.forEachPathCommand = forEachPathCommand;
    exports$12.generate = generate;
    exports$12.generateIntoCanvas = generateIntoCanvas;
    exports$12.javascript = javascript;
    exports$12.pathToLineSegments = pathToLineSegments;
    exports$12.webgl = webgl;
    exports$12.webglUtils = webglUtils;
    Object.defineProperty(exports$12, "__esModule", { value: true });
    return exports$12;
  })({});
  return exports$1;
}
function bidiFactory() {
  var bidi = (function(exports$1) {
    var DATA = {
      "R": "13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",
      "EN": "1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",
      "ES": "17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",
      "ET": "z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",
      "AN": "16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",
      "CS": "18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",
      "B": "a,3,f+2,2v,690",
      "S": "9,2,k",
      "WS": "c,k,4f4,1vk+a,u,1j,335",
      "ON": "x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",
      "BN": "0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",
      "NSM": "lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",
      "AL": "16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",
      "LRO": "6ct",
      "RLO": "6cu",
      "LRE": "6cq",
      "RLE": "6cr",
      "PDF": "6cs",
      "LRI": "6ee",
      "RLI": "6ef",
      "FSI": "6eg",
      "PDI": "6eh"
    };
    var TYPES = {};
    var TYPES_TO_NAMES = {};
    TYPES.L = 1;
    TYPES_TO_NAMES[1] = "L";
    Object.keys(DATA).forEach(function(type, i) {
      TYPES[type] = 1 << i + 1;
      TYPES_TO_NAMES[TYPES[type]] = type;
    });
    Object.freeze(TYPES);
    var ISOLATE_INIT_TYPES = TYPES.LRI | TYPES.RLI | TYPES.FSI;
    var STRONG_TYPES = TYPES.L | TYPES.R | TYPES.AL;
    var NEUTRAL_ISOLATE_TYPES = TYPES.B | TYPES.S | TYPES.WS | TYPES.ON | TYPES.FSI | TYPES.LRI | TYPES.RLI | TYPES.PDI;
    var BN_LIKE_TYPES = TYPES.BN | TYPES.RLE | TYPES.LRE | TYPES.RLO | TYPES.LRO | TYPES.PDF;
    var TRAILING_TYPES = TYPES.S | TYPES.WS | TYPES.B | ISOLATE_INIT_TYPES | TYPES.PDI | BN_LIKE_TYPES;
    var map = null;
    function parseData() {
      if (!map) {
        map = /* @__PURE__ */ new Map();
        var loop = function(type2) {
          if (DATA.hasOwnProperty(type2)) {
            var lastCode = 0;
            DATA[type2].split(",").forEach(function(range) {
              var ref = range.split("+");
              var skip = ref[0];
              var step = ref[1];
              skip = parseInt(skip, 36);
              step = step ? parseInt(step, 36) : 0;
              map.set(lastCode += skip, TYPES[type2]);
              for (var i = 0; i < step; i++) {
                map.set(++lastCode, TYPES[type2]);
              }
            });
          }
        };
        for (var type in DATA) loop(type);
      }
    }
    function getBidiCharType(char) {
      parseData();
      return map.get(char.codePointAt(0)) || TYPES.L;
    }
    function getBidiCharTypeName(char) {
      return TYPES_TO_NAMES[getBidiCharType(char)];
    }
    var data$1 = {
      "pairs": "14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",
      "canonical": "6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye"
    };
    function parseCharacterMap(encodedString, includeReverse) {
      var radix = 36;
      var lastCode = 0;
      var map2 = /* @__PURE__ */ new Map();
      var reverseMap = includeReverse && /* @__PURE__ */ new Map();
      var prevPair;
      encodedString.split(",").forEach(function visit(entry) {
        if (entry.indexOf("+") !== -1) {
          for (var i = +entry; i--; ) {
            visit(prevPair);
          }
        } else {
          prevPair = entry;
          var ref = entry.split(">");
          var a = ref[0];
          var b = ref[1];
          a = String.fromCodePoint(lastCode += parseInt(a, radix));
          b = String.fromCodePoint(lastCode += parseInt(b, radix));
          map2.set(a, b);
          includeReverse && reverseMap.set(b, a);
        }
      });
      return { map: map2, reverseMap };
    }
    var openToClose, closeToOpen, canonical;
    function parse$1() {
      if (!openToClose) {
        var ref = parseCharacterMap(data$1.pairs, true);
        var map2 = ref.map;
        var reverseMap = ref.reverseMap;
        openToClose = map2;
        closeToOpen = reverseMap;
        canonical = parseCharacterMap(data$1.canonical, false).map;
      }
    }
    function openingToClosingBracket(char) {
      parse$1();
      return openToClose.get(char) || null;
    }
    function closingToOpeningBracket(char) {
      parse$1();
      return closeToOpen.get(char) || null;
    }
    function getCanonicalBracket(char) {
      parse$1();
      return canonical.get(char) || null;
    }
    var TYPE_L = TYPES.L;
    var TYPE_R = TYPES.R;
    var TYPE_EN = TYPES.EN;
    var TYPE_ES = TYPES.ES;
    var TYPE_ET = TYPES.ET;
    var TYPE_AN = TYPES.AN;
    var TYPE_CS = TYPES.CS;
    var TYPE_B = TYPES.B;
    var TYPE_S = TYPES.S;
    var TYPE_ON = TYPES.ON;
    var TYPE_BN = TYPES.BN;
    var TYPE_NSM = TYPES.NSM;
    var TYPE_AL = TYPES.AL;
    var TYPE_LRO = TYPES.LRO;
    var TYPE_RLO = TYPES.RLO;
    var TYPE_LRE = TYPES.LRE;
    var TYPE_RLE = TYPES.RLE;
    var TYPE_PDF = TYPES.PDF;
    var TYPE_LRI = TYPES.LRI;
    var TYPE_RLI = TYPES.RLI;
    var TYPE_FSI = TYPES.FSI;
    var TYPE_PDI = TYPES.PDI;
    function getEmbeddingLevels(string, baseDirection) {
      var MAX_DEPTH = 125;
      var charTypes = new Uint32Array(string.length);
      for (var i = 0; i < string.length; i++) {
        charTypes[i] = getBidiCharType(string[i]);
      }
      var charTypeCounts = /* @__PURE__ */ new Map();
      function changeCharType(i2, type2) {
        var oldType = charTypes[i2];
        charTypes[i2] = type2;
        charTypeCounts.set(oldType, charTypeCounts.get(oldType) - 1);
        if (oldType & NEUTRAL_ISOLATE_TYPES) {
          charTypeCounts.set(NEUTRAL_ISOLATE_TYPES, charTypeCounts.get(NEUTRAL_ISOLATE_TYPES) - 1);
        }
        charTypeCounts.set(type2, (charTypeCounts.get(type2) || 0) + 1);
        if (type2 & NEUTRAL_ISOLATE_TYPES) {
          charTypeCounts.set(NEUTRAL_ISOLATE_TYPES, (charTypeCounts.get(NEUTRAL_ISOLATE_TYPES) || 0) + 1);
        }
      }
      var embedLevels = new Uint8Array(string.length);
      var isolationPairs = /* @__PURE__ */ new Map();
      var paragraphs = [];
      var paragraph = null;
      for (var i$1 = 0; i$1 < string.length; i$1++) {
        if (!paragraph) {
          paragraphs.push(paragraph = {
            start: i$1,
            end: string.length - 1,
            // 3.3.1 P2-P3: Determine the paragraph level
            level: baseDirection === "rtl" ? 1 : baseDirection === "ltr" ? 0 : determineAutoEmbedLevel(i$1, false)
          });
        }
        if (charTypes[i$1] & TYPE_B) {
          paragraph.end = i$1;
          paragraph = null;
        }
      }
      var FORMATTING_TYPES = TYPE_RLE | TYPE_LRE | TYPE_RLO | TYPE_LRO | ISOLATE_INIT_TYPES | TYPE_PDI | TYPE_PDF | TYPE_B;
      var nextEven = function(n) {
        return n + (n & 1 ? 1 : 2);
      };
      var nextOdd = function(n) {
        return n + (n & 1 ? 2 : 1);
      };
      for (var paraIdx = 0; paraIdx < paragraphs.length; paraIdx++) {
        paragraph = paragraphs[paraIdx];
        var statusStack = [{
          _level: paragraph.level,
          _override: 0,
          //0=neutral, 1=L, 2=R
          _isolate: 0
          //bool
        }];
        var stackTop = void 0;
        var overflowIsolateCount = 0;
        var overflowEmbeddingCount = 0;
        var validIsolateCount = 0;
        charTypeCounts.clear();
        for (var i$2 = paragraph.start; i$2 <= paragraph.end; i$2++) {
          var charType = charTypes[i$2];
          stackTop = statusStack[statusStack.length - 1];
          charTypeCounts.set(charType, (charTypeCounts.get(charType) || 0) + 1);
          if (charType & NEUTRAL_ISOLATE_TYPES) {
            charTypeCounts.set(NEUTRAL_ISOLATE_TYPES, (charTypeCounts.get(NEUTRAL_ISOLATE_TYPES) || 0) + 1);
          }
          if (charType & FORMATTING_TYPES) {
            if (charType & (TYPE_RLE | TYPE_LRE)) {
              embedLevels[i$2] = stackTop._level;
              var level = (charType === TYPE_RLE ? nextOdd : nextEven)(stackTop._level);
              if (level <= MAX_DEPTH && !overflowIsolateCount && !overflowEmbeddingCount) {
                statusStack.push({
                  _level: level,
                  _override: 0,
                  _isolate: 0
                });
              } else if (!overflowIsolateCount) {
                overflowEmbeddingCount++;
              }
            } else if (charType & (TYPE_RLO | TYPE_LRO)) {
              embedLevels[i$2] = stackTop._level;
              var level$1 = (charType === TYPE_RLO ? nextOdd : nextEven)(stackTop._level);
              if (level$1 <= MAX_DEPTH && !overflowIsolateCount && !overflowEmbeddingCount) {
                statusStack.push({
                  _level: level$1,
                  _override: charType & TYPE_RLO ? TYPE_R : TYPE_L,
                  _isolate: 0
                });
              } else if (!overflowIsolateCount) {
                overflowEmbeddingCount++;
              }
            } else if (charType & ISOLATE_INIT_TYPES) {
              if (charType & TYPE_FSI) {
                charType = determineAutoEmbedLevel(i$2 + 1, true) === 1 ? TYPE_RLI : TYPE_LRI;
              }
              embedLevels[i$2] = stackTop._level;
              if (stackTop._override) {
                changeCharType(i$2, stackTop._override);
              }
              var level$2 = (charType === TYPE_RLI ? nextOdd : nextEven)(stackTop._level);
              if (level$2 <= MAX_DEPTH && overflowIsolateCount === 0 && overflowEmbeddingCount === 0) {
                validIsolateCount++;
                statusStack.push({
                  _level: level$2,
                  _override: 0,
                  _isolate: 1,
                  _isolInitIndex: i$2
                });
              } else {
                overflowIsolateCount++;
              }
            } else if (charType & TYPE_PDI) {
              if (overflowIsolateCount > 0) {
                overflowIsolateCount--;
              } else if (validIsolateCount > 0) {
                overflowEmbeddingCount = 0;
                while (!statusStack[statusStack.length - 1]._isolate) {
                  statusStack.pop();
                }
                var isolInitIndex = statusStack[statusStack.length - 1]._isolInitIndex;
                if (isolInitIndex != null) {
                  isolationPairs.set(isolInitIndex, i$2);
                  isolationPairs.set(i$2, isolInitIndex);
                }
                statusStack.pop();
                validIsolateCount--;
              }
              stackTop = statusStack[statusStack.length - 1];
              embedLevels[i$2] = stackTop._level;
              if (stackTop._override) {
                changeCharType(i$2, stackTop._override);
              }
            } else if (charType & TYPE_PDF) {
              if (overflowIsolateCount === 0) {
                if (overflowEmbeddingCount > 0) {
                  overflowEmbeddingCount--;
                } else if (!stackTop._isolate && statusStack.length > 1) {
                  statusStack.pop();
                  stackTop = statusStack[statusStack.length - 1];
                }
              }
              embedLevels[i$2] = stackTop._level;
            } else if (charType & TYPE_B) {
              embedLevels[i$2] = paragraph.level;
            }
          } else {
            embedLevels[i$2] = stackTop._level;
            if (stackTop._override && charType !== TYPE_BN) {
              changeCharType(i$2, stackTop._override);
            }
          }
        }
        var levelRuns = [];
        var currentRun = null;
        for (var i$3 = paragraph.start; i$3 <= paragraph.end; i$3++) {
          var charType$1 = charTypes[i$3];
          if (!(charType$1 & BN_LIKE_TYPES)) {
            var lvl = embedLevels[i$3];
            var isIsolInit = charType$1 & ISOLATE_INIT_TYPES;
            var isPDI = charType$1 === TYPE_PDI;
            if (currentRun && lvl === currentRun._level) {
              currentRun._end = i$3;
              currentRun._endsWithIsolInit = isIsolInit;
            } else {
              levelRuns.push(currentRun = {
                _start: i$3,
                _end: i$3,
                _level: lvl,
                _startsWithPDI: isPDI,
                _endsWithIsolInit: isIsolInit
              });
            }
          }
        }
        var isolatingRunSeqs = [];
        for (var runIdx = 0; runIdx < levelRuns.length; runIdx++) {
          var run = levelRuns[runIdx];
          if (!run._startsWithPDI || run._startsWithPDI && !isolationPairs.has(run._start)) {
            var seqRuns = [currentRun = run];
            for (var pdiIndex = void 0; currentRun && currentRun._endsWithIsolInit && (pdiIndex = isolationPairs.get(currentRun._end)) != null; ) {
              for (var i$4 = runIdx + 1; i$4 < levelRuns.length; i$4++) {
                if (levelRuns[i$4]._start === pdiIndex) {
                  seqRuns.push(currentRun = levelRuns[i$4]);
                  break;
                }
              }
            }
            var seqIndices = [];
            for (var i$5 = 0; i$5 < seqRuns.length; i$5++) {
              var run$1 = seqRuns[i$5];
              for (var j = run$1._start; j <= run$1._end; j++) {
                seqIndices.push(j);
              }
            }
            var firstLevel = embedLevels[seqIndices[0]];
            var prevLevel = paragraph.level;
            for (var i$6 = seqIndices[0] - 1; i$6 >= 0; i$6--) {
              if (!(charTypes[i$6] & BN_LIKE_TYPES)) {
                prevLevel = embedLevels[i$6];
                break;
              }
            }
            var lastIndex = seqIndices[seqIndices.length - 1];
            var lastLevel = embedLevels[lastIndex];
            var nextLevel = paragraph.level;
            if (!(charTypes[lastIndex] & ISOLATE_INIT_TYPES)) {
              for (var i$7 = lastIndex + 1; i$7 <= paragraph.end; i$7++) {
                if (!(charTypes[i$7] & BN_LIKE_TYPES)) {
                  nextLevel = embedLevels[i$7];
                  break;
                }
              }
            }
            isolatingRunSeqs.push({
              _seqIndices: seqIndices,
              _sosType: Math.max(prevLevel, firstLevel) % 2 ? TYPE_R : TYPE_L,
              _eosType: Math.max(nextLevel, lastLevel) % 2 ? TYPE_R : TYPE_L
            });
          }
        }
        for (var seqIdx = 0; seqIdx < isolatingRunSeqs.length; seqIdx++) {
          var ref = isolatingRunSeqs[seqIdx];
          var seqIndices$1 = ref._seqIndices;
          var sosType = ref._sosType;
          var eosType = ref._eosType;
          var embedDirection = embedLevels[seqIndices$1[0]] & 1 ? TYPE_R : TYPE_L;
          if (charTypeCounts.get(TYPE_NSM)) {
            for (var si = 0; si < seqIndices$1.length; si++) {
              var i$8 = seqIndices$1[si];
              if (charTypes[i$8] & TYPE_NSM) {
                var prevType = sosType;
                for (var sj = si - 1; sj >= 0; sj--) {
                  if (!(charTypes[seqIndices$1[sj]] & BN_LIKE_TYPES)) {
                    prevType = charTypes[seqIndices$1[sj]];
                    break;
                  }
                }
                changeCharType(i$8, prevType & (ISOLATE_INIT_TYPES | TYPE_PDI) ? TYPE_ON : prevType);
              }
            }
          }
          if (charTypeCounts.get(TYPE_EN)) {
            for (var si$1 = 0; si$1 < seqIndices$1.length; si$1++) {
              var i$9 = seqIndices$1[si$1];
              if (charTypes[i$9] & TYPE_EN) {
                for (var sj$1 = si$1 - 1; sj$1 >= -1; sj$1--) {
                  var prevCharType = sj$1 === -1 ? sosType : charTypes[seqIndices$1[sj$1]];
                  if (prevCharType & STRONG_TYPES) {
                    if (prevCharType === TYPE_AL) {
                      changeCharType(i$9, TYPE_AN);
                    }
                    break;
                  }
                }
              }
            }
          }
          if (charTypeCounts.get(TYPE_AL)) {
            for (var si$2 = 0; si$2 < seqIndices$1.length; si$2++) {
              var i$10 = seqIndices$1[si$2];
              if (charTypes[i$10] & TYPE_AL) {
                changeCharType(i$10, TYPE_R);
              }
            }
          }
          if (charTypeCounts.get(TYPE_ES) || charTypeCounts.get(TYPE_CS)) {
            for (var si$3 = 1; si$3 < seqIndices$1.length - 1; si$3++) {
              var i$11 = seqIndices$1[si$3];
              if (charTypes[i$11] & (TYPE_ES | TYPE_CS)) {
                var prevType$1 = 0, nextType = 0;
                for (var sj$2 = si$3 - 1; sj$2 >= 0; sj$2--) {
                  prevType$1 = charTypes[seqIndices$1[sj$2]];
                  if (!(prevType$1 & BN_LIKE_TYPES)) {
                    break;
                  }
                }
                for (var sj$3 = si$3 + 1; sj$3 < seqIndices$1.length; sj$3++) {
                  nextType = charTypes[seqIndices$1[sj$3]];
                  if (!(nextType & BN_LIKE_TYPES)) {
                    break;
                  }
                }
                if (prevType$1 === nextType && (charTypes[i$11] === TYPE_ES ? prevType$1 === TYPE_EN : prevType$1 & (TYPE_EN | TYPE_AN))) {
                  changeCharType(i$11, prevType$1);
                }
              }
            }
          }
          if (charTypeCounts.get(TYPE_EN)) {
            for (var si$4 = 0; si$4 < seqIndices$1.length; si$4++) {
              var i$12 = seqIndices$1[si$4];
              if (charTypes[i$12] & TYPE_EN) {
                for (var sj$4 = si$4 - 1; sj$4 >= 0 && charTypes[seqIndices$1[sj$4]] & (TYPE_ET | BN_LIKE_TYPES); sj$4--) {
                  changeCharType(seqIndices$1[sj$4], TYPE_EN);
                }
                for (si$4++; si$4 < seqIndices$1.length && charTypes[seqIndices$1[si$4]] & (TYPE_ET | BN_LIKE_TYPES | TYPE_EN); si$4++) {
                  if (charTypes[seqIndices$1[si$4]] !== TYPE_EN) {
                    changeCharType(seqIndices$1[si$4], TYPE_EN);
                  }
                }
              }
            }
          }
          if (charTypeCounts.get(TYPE_ET) || charTypeCounts.get(TYPE_ES) || charTypeCounts.get(TYPE_CS)) {
            for (var si$5 = 0; si$5 < seqIndices$1.length; si$5++) {
              var i$13 = seqIndices$1[si$5];
              if (charTypes[i$13] & (TYPE_ET | TYPE_ES | TYPE_CS)) {
                changeCharType(i$13, TYPE_ON);
                for (var sj$5 = si$5 - 1; sj$5 >= 0 && charTypes[seqIndices$1[sj$5]] & BN_LIKE_TYPES; sj$5--) {
                  changeCharType(seqIndices$1[sj$5], TYPE_ON);
                }
                for (var sj$6 = si$5 + 1; sj$6 < seqIndices$1.length && charTypes[seqIndices$1[sj$6]] & BN_LIKE_TYPES; sj$6++) {
                  changeCharType(seqIndices$1[sj$6], TYPE_ON);
                }
              }
            }
          }
          if (charTypeCounts.get(TYPE_EN)) {
            for (var si$6 = 0, prevStrongType = sosType; si$6 < seqIndices$1.length; si$6++) {
              var i$14 = seqIndices$1[si$6];
              var type = charTypes[i$14];
              if (type & TYPE_EN) {
                if (prevStrongType === TYPE_L) {
                  changeCharType(i$14, TYPE_L);
                }
              } else if (type & STRONG_TYPES) {
                prevStrongType = type;
              }
            }
          }
          if (charTypeCounts.get(NEUTRAL_ISOLATE_TYPES)) {
            var R_TYPES_FOR_N_STEPS = TYPE_R | TYPE_EN | TYPE_AN;
            var STRONG_TYPES_FOR_N_STEPS = R_TYPES_FOR_N_STEPS | TYPE_L;
            var bracketPairs = [];
            {
              var openerStack = [];
              for (var si$7 = 0; si$7 < seqIndices$1.length; si$7++) {
                if (charTypes[seqIndices$1[si$7]] & NEUTRAL_ISOLATE_TYPES) {
                  var char = string[seqIndices$1[si$7]];
                  var oppositeBracket = void 0;
                  if (openingToClosingBracket(char) !== null) {
                    if (openerStack.length < 63) {
                      openerStack.push({ char, seqIndex: si$7 });
                    } else {
                      break;
                    }
                  } else if ((oppositeBracket = closingToOpeningBracket(char)) !== null) {
                    for (var stackIdx = openerStack.length - 1; stackIdx >= 0; stackIdx--) {
                      var stackChar = openerStack[stackIdx].char;
                      if (stackChar === oppositeBracket || stackChar === closingToOpeningBracket(getCanonicalBracket(char)) || openingToClosingBracket(getCanonicalBracket(stackChar)) === char) {
                        bracketPairs.push([openerStack[stackIdx].seqIndex, si$7]);
                        openerStack.length = stackIdx;
                        break;
                      }
                    }
                  }
                }
              }
              bracketPairs.sort(function(a, b) {
                return a[0] - b[0];
              });
            }
            for (var pairIdx = 0; pairIdx < bracketPairs.length; pairIdx++) {
              var ref$1 = bracketPairs[pairIdx];
              var openSeqIdx = ref$1[0];
              var closeSeqIdx = ref$1[1];
              var foundStrongType = false;
              var useStrongType = 0;
              for (var si$8 = openSeqIdx + 1; si$8 < closeSeqIdx; si$8++) {
                var i$15 = seqIndices$1[si$8];
                if (charTypes[i$15] & STRONG_TYPES_FOR_N_STEPS) {
                  foundStrongType = true;
                  var lr = charTypes[i$15] & R_TYPES_FOR_N_STEPS ? TYPE_R : TYPE_L;
                  if (lr === embedDirection) {
                    useStrongType = lr;
                    break;
                  }
                }
              }
              if (foundStrongType && !useStrongType) {
                useStrongType = sosType;
                for (var si$9 = openSeqIdx - 1; si$9 >= 0; si$9--) {
                  var i$16 = seqIndices$1[si$9];
                  if (charTypes[i$16] & STRONG_TYPES_FOR_N_STEPS) {
                    var lr$1 = charTypes[i$16] & R_TYPES_FOR_N_STEPS ? TYPE_R : TYPE_L;
                    if (lr$1 !== embedDirection) {
                      useStrongType = lr$1;
                    } else {
                      useStrongType = embedDirection;
                    }
                    break;
                  }
                }
              }
              if (useStrongType) {
                charTypes[seqIndices$1[openSeqIdx]] = charTypes[seqIndices$1[closeSeqIdx]] = useStrongType;
                if (useStrongType !== embedDirection) {
                  for (var si$10 = openSeqIdx + 1; si$10 < seqIndices$1.length; si$10++) {
                    if (!(charTypes[seqIndices$1[si$10]] & BN_LIKE_TYPES)) {
                      if (getBidiCharType(string[seqIndices$1[si$10]]) & TYPE_NSM) {
                        charTypes[seqIndices$1[si$10]] = useStrongType;
                      }
                      break;
                    }
                  }
                }
                if (useStrongType !== embedDirection) {
                  for (var si$11 = closeSeqIdx + 1; si$11 < seqIndices$1.length; si$11++) {
                    if (!(charTypes[seqIndices$1[si$11]] & BN_LIKE_TYPES)) {
                      if (getBidiCharType(string[seqIndices$1[si$11]]) & TYPE_NSM) {
                        charTypes[seqIndices$1[si$11]] = useStrongType;
                      }
                      break;
                    }
                  }
                }
              }
            }
            for (var si$12 = 0; si$12 < seqIndices$1.length; si$12++) {
              if (charTypes[seqIndices$1[si$12]] & NEUTRAL_ISOLATE_TYPES) {
                var niRunStart = si$12, niRunEnd = si$12;
                var prevType$2 = sosType;
                for (var si2 = si$12 - 1; si2 >= 0; si2--) {
                  if (charTypes[seqIndices$1[si2]] & BN_LIKE_TYPES) {
                    niRunStart = si2;
                  } else {
                    prevType$2 = charTypes[seqIndices$1[si2]] & R_TYPES_FOR_N_STEPS ? TYPE_R : TYPE_L;
                    break;
                  }
                }
                var nextType$1 = eosType;
                for (var si2$1 = si$12 + 1; si2$1 < seqIndices$1.length; si2$1++) {
                  if (charTypes[seqIndices$1[si2$1]] & (NEUTRAL_ISOLATE_TYPES | BN_LIKE_TYPES)) {
                    niRunEnd = si2$1;
                  } else {
                    nextType$1 = charTypes[seqIndices$1[si2$1]] & R_TYPES_FOR_N_STEPS ? TYPE_R : TYPE_L;
                    break;
                  }
                }
                for (var sj$7 = niRunStart; sj$7 <= niRunEnd; sj$7++) {
                  charTypes[seqIndices$1[sj$7]] = prevType$2 === nextType$1 ? prevType$2 : embedDirection;
                }
                si$12 = niRunEnd;
              }
            }
          }
        }
        for (var i$17 = paragraph.start; i$17 <= paragraph.end; i$17++) {
          var level$3 = embedLevels[i$17];
          var type$1 = charTypes[i$17];
          if (level$3 & 1) {
            if (type$1 & (TYPE_L | TYPE_EN | TYPE_AN)) {
              embedLevels[i$17]++;
            }
          } else {
            if (type$1 & TYPE_R) {
              embedLevels[i$17]++;
            } else if (type$1 & (TYPE_AN | TYPE_EN)) {
              embedLevels[i$17] += 2;
            }
          }
          if (type$1 & BN_LIKE_TYPES) {
            embedLevels[i$17] = i$17 === 0 ? paragraph.level : embedLevels[i$17 - 1];
          }
          if (i$17 === paragraph.end || getBidiCharType(string[i$17]) & (TYPE_S | TYPE_B)) {
            for (var j$1 = i$17; j$1 >= 0 && getBidiCharType(string[j$1]) & TRAILING_TYPES; j$1--) {
              embedLevels[j$1] = paragraph.level;
            }
          }
        }
      }
      return {
        levels: embedLevels,
        paragraphs
      };
      function determineAutoEmbedLevel(start, isFSI) {
        for (var i2 = start; i2 < string.length; i2++) {
          var charType2 = charTypes[i2];
          if (charType2 & (TYPE_R | TYPE_AL)) {
            return 1;
          }
          if (charType2 & (TYPE_B | TYPE_L) || isFSI && charType2 === TYPE_PDI) {
            return 0;
          }
          if (charType2 & ISOLATE_INIT_TYPES) {
            var pdi = indexOfMatchingPDI(i2);
            i2 = pdi === -1 ? string.length : pdi;
          }
        }
        return 0;
      }
      function indexOfMatchingPDI(isolateStart) {
        var isolationLevel = 1;
        for (var i2 = isolateStart + 1; i2 < string.length; i2++) {
          var charType2 = charTypes[i2];
          if (charType2 & TYPE_B) {
            break;
          }
          if (charType2 & TYPE_PDI) {
            if (--isolationLevel === 0) {
              return i2;
            }
          } else if (charType2 & ISOLATE_INIT_TYPES) {
            isolationLevel++;
          }
        }
        return -1;
      }
    }
    var data = "14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1";
    var mirrorMap;
    function parse() {
      if (!mirrorMap) {
        var ref = parseCharacterMap(data, true);
        var map2 = ref.map;
        var reverseMap = ref.reverseMap;
        reverseMap.forEach(function(value, key) {
          map2.set(key, value);
        });
        mirrorMap = map2;
      }
    }
    function getMirroredCharacter(char) {
      parse();
      return mirrorMap.get(char) || null;
    }
    function getMirroredCharactersMap(string, embeddingLevels, start, end) {
      var strLen = string.length;
      start = Math.max(0, start == null ? 0 : +start);
      end = Math.min(strLen - 1, end == null ? strLen - 1 : +end);
      var map2 = /* @__PURE__ */ new Map();
      for (var i = start; i <= end; i++) {
        if (embeddingLevels[i] & 1) {
          var mirror = getMirroredCharacter(string[i]);
          if (mirror !== null) {
            map2.set(i, mirror);
          }
        }
      }
      return map2;
    }
    function getReorderSegments(string, embeddingLevelsResult, start, end) {
      var strLen = string.length;
      start = Math.max(0, start == null ? 0 : +start);
      end = Math.min(strLen - 1, end == null ? strLen - 1 : +end);
      var segments = [];
      embeddingLevelsResult.paragraphs.forEach(function(paragraph) {
        var lineStart = Math.max(start, paragraph.start);
        var lineEnd = Math.min(end, paragraph.end);
        if (lineStart < lineEnd) {
          var lineLevels = embeddingLevelsResult.levels.slice(lineStart, lineEnd + 1);
          for (var i = lineEnd; i >= lineStart && getBidiCharType(string[i]) & TRAILING_TYPES; i--) {
            lineLevels[i] = paragraph.level;
          }
          var maxLevel = paragraph.level;
          var minOddLevel = Infinity;
          for (var i$1 = 0; i$1 < lineLevels.length; i$1++) {
            var level = lineLevels[i$1];
            if (level > maxLevel) {
              maxLevel = level;
            }
            if (level < minOddLevel) {
              minOddLevel = level | 1;
            }
          }
          for (var lvl = maxLevel; lvl >= minOddLevel; lvl--) {
            for (var i$2 = 0; i$2 < lineLevels.length; i$2++) {
              if (lineLevels[i$2] >= lvl) {
                var segStart = i$2;
                while (i$2 + 1 < lineLevels.length && lineLevels[i$2 + 1] >= lvl) {
                  i$2++;
                }
                if (i$2 > segStart) {
                  segments.push([segStart + lineStart, i$2 + lineStart]);
                }
              }
            }
          }
        }
      });
      return segments;
    }
    function getReorderedString(string, embedLevelsResult, start, end) {
      var indices = getReorderedIndices(string, embedLevelsResult, start, end);
      var chars = [].concat(string);
      indices.forEach(function(charIndex, i) {
        chars[i] = (embedLevelsResult.levels[charIndex] & 1 ? getMirroredCharacter(string[charIndex]) : null) || string[charIndex];
      });
      return chars.join("");
    }
    function getReorderedIndices(string, embedLevelsResult, start, end) {
      var segments = getReorderSegments(string, embedLevelsResult, start, end);
      var indices = [];
      for (var i = 0; i < string.length; i++) {
        indices[i] = i;
      }
      segments.forEach(function(ref) {
        var start2 = ref[0];
        var end2 = ref[1];
        var slice = indices.slice(start2, end2 + 1);
        for (var i2 = slice.length; i2--; ) {
          indices[end2 - i2] = slice[i2];
        }
      });
      return indices;
    }
    exports$1.closingToOpeningBracket = closingToOpeningBracket;
    exports$1.getBidiCharType = getBidiCharType;
    exports$1.getBidiCharTypeName = getBidiCharTypeName;
    exports$1.getCanonicalBracket = getCanonicalBracket;
    exports$1.getEmbeddingLevels = getEmbeddingLevels;
    exports$1.getMirroredCharacter = getMirroredCharacter;
    exports$1.getMirroredCharactersMap = getMirroredCharactersMap;
    exports$1.getReorderSegments = getReorderSegments;
    exports$1.getReorderedIndices = getReorderedIndices;
    exports$1.getReorderedString = getReorderedString;
    exports$1.openingToClosingBracket = openingToClosingBracket;
    Object.defineProperty(exports$1, "__esModule", { value: true });
    return exports$1;
  })({});
  return bidi;
}
const voidMainRegExp = /\bvoid\s+main\s*\(\s*\)\s*{/g;
function expandShaderIncludes(source) {
  const pattern = /^[ \t]*#include +<([\w\d./]+)>/gm;
  function replace(match, include) {
    let chunk = ShaderChunk[include];
    return chunk ? expandShaderIncludes(chunk) : match;
  }
  return source.replace(pattern, replace);
}
const _lut = [];
for (let i = 0; i < 256; i++) {
  _lut[i] = (i < 16 ? "0" : "") + i.toString(16);
}
function generateUUID() {
  const d0 = Math.random() * 4294967295 | 0;
  const d1 = Math.random() * 4294967295 | 0;
  const d2 = Math.random() * 4294967295 | 0;
  const d3 = Math.random() * 4294967295 | 0;
  const uuid = _lut[d0 & 255] + _lut[d0 >> 8 & 255] + _lut[d0 >> 16 & 255] + _lut[d0 >> 24 & 255] + "-" + _lut[d1 & 255] + _lut[d1 >> 8 & 255] + "-" + _lut[d1 >> 16 & 15 | 64] + _lut[d1 >> 24 & 255] + "-" + _lut[d2 & 63 | 128] + _lut[d2 >> 8 & 255] + "-" + _lut[d2 >> 16 & 255] + _lut[d2 >> 24 & 255] + _lut[d3 & 255] + _lut[d3 >> 8 & 255] + _lut[d3 >> 16 & 255] + _lut[d3 >> 24 & 255];
  return uuid.toUpperCase();
}
const assign$1 = Object.assign || function() {
  let target = arguments[0];
  for (let i = 1, len = arguments.length; i < len; i++) {
    let source = arguments[i];
    if (source) {
      for (let prop in source) {
        if (Object.prototype.hasOwnProperty.call(source, prop)) {
          target[prop] = source[prop];
        }
      }
    }
  }
  return target;
};
const epoch = Date.now();
const CONSTRUCTOR_CACHE = /* @__PURE__ */ new WeakMap();
const SHADER_UPGRADE_CACHE = /* @__PURE__ */ new Map();
let materialInstanceId = 1e10;
function createDerivedMaterial(baseMaterial, options) {
  const optionsKey = getKeyForOptions(options);
  let ctorsByDerivation = CONSTRUCTOR_CACHE.get(baseMaterial);
  if (!ctorsByDerivation) {
    CONSTRUCTOR_CACHE.set(baseMaterial, ctorsByDerivation = /* @__PURE__ */ Object.create(null));
  }
  if (ctorsByDerivation[optionsKey]) {
    return new ctorsByDerivation[optionsKey]();
  }
  const privateBeforeCompileProp = `_onBeforeCompile${optionsKey}`;
  const onBeforeCompile = function(shaderInfo, renderer) {
    baseMaterial.onBeforeCompile.call(this, shaderInfo, renderer);
    const cacheKey = this.customProgramCacheKey() + "|" + shaderInfo.vertexShader + "|" + shaderInfo.fragmentShader;
    let upgradedShaders = SHADER_UPGRADE_CACHE[cacheKey];
    if (!upgradedShaders) {
      const upgraded = upgradeShaders(this, shaderInfo, options, optionsKey);
      upgradedShaders = SHADER_UPGRADE_CACHE[cacheKey] = upgraded;
    }
    shaderInfo.vertexShader = upgradedShaders.vertexShader;
    shaderInfo.fragmentShader = upgradedShaders.fragmentShader;
    assign$1(shaderInfo.uniforms, this.uniforms);
    if (options.timeUniform) {
      shaderInfo.uniforms[options.timeUniform] = {
        get value() {
          return Date.now() - epoch;
        }
      };
    }
    if (this[privateBeforeCompileProp]) {
      this[privateBeforeCompileProp](shaderInfo);
    }
  };
  const DerivedMaterial = function DerivedMaterial2() {
    return derive(options.chained ? baseMaterial : baseMaterial.clone());
  };
  const derive = function(base) {
    const derived = Object.create(base, descriptor);
    Object.defineProperty(derived, "baseMaterial", { value: baseMaterial });
    Object.defineProperty(derived, "id", { value: materialInstanceId++ });
    derived.uuid = generateUUID();
    derived.uniforms = assign$1({}, base.uniforms, options.uniforms);
    derived.defines = assign$1({}, base.defines, options.defines);
    derived.defines[`TROIKA_DERIVED_MATERIAL_${optionsKey}`] = "";
    derived.extensions = assign$1({}, base.extensions, options.extensions);
    derived._listeners = void 0;
    return derived;
  };
  const descriptor = {
    constructor: { value: DerivedMaterial },
    isDerivedMaterial: { value: true },
    type: {
      get: () => baseMaterial.type,
      set: (value) => {
        baseMaterial.type = value;
      }
    },
    isDerivedFrom: {
      writable: true,
      configurable: true,
      value: function(testMaterial) {
        const base = this.baseMaterial;
        return testMaterial === base || base.isDerivedMaterial && base.isDerivedFrom(testMaterial) || false;
      }
    },
    customProgramCacheKey: {
      writable: true,
      configurable: true,
      value: function() {
        return baseMaterial.customProgramCacheKey() + "|" + optionsKey;
      }
    },
    onBeforeCompile: {
      get() {
        return onBeforeCompile;
      },
      set(fn) {
        this[privateBeforeCompileProp] = fn;
      }
    },
    copy: {
      writable: true,
      configurable: true,
      value: function(source) {
        baseMaterial.copy.call(this, source);
        if (!baseMaterial.isShaderMaterial && !baseMaterial.isDerivedMaterial) {
          assign$1(this.extensions, source.extensions);
          assign$1(this.defines, source.defines);
          assign$1(this.uniforms, UniformsUtils.clone(source.uniforms));
        }
        return this;
      }
    },
    clone: {
      writable: true,
      configurable: true,
      value: function() {
        const newBase = new baseMaterial.constructor();
        return derive(newBase).copy(this);
      }
    },
    /**
     * Utility to get a MeshDepthMaterial that will honor this derived material's vertex
     * transformations and discarded fragments.
     */
    getDepthMaterial: {
      writable: true,
      configurable: true,
      value: function() {
        let depthMaterial = this._depthMaterial;
        if (!depthMaterial) {
          depthMaterial = this._depthMaterial = createDerivedMaterial(
            baseMaterial.isDerivedMaterial ? baseMaterial.getDepthMaterial() : new MeshDepthMaterial({ depthPacking: RGBADepthPacking }),
            options
          );
          depthMaterial.defines.IS_DEPTH_MATERIAL = "";
          depthMaterial.uniforms = this.uniforms;
        }
        return depthMaterial;
      }
    },
    /**
     * Utility to get a MeshDistanceMaterial that will honor this derived material's vertex
     * transformations and discarded fragments.
     */
    getDistanceMaterial: {
      writable: true,
      configurable: true,
      value: function() {
        let distanceMaterial = this._distanceMaterial;
        if (!distanceMaterial) {
          distanceMaterial = this._distanceMaterial = createDerivedMaterial(
            baseMaterial.isDerivedMaterial ? baseMaterial.getDistanceMaterial() : new MeshDistanceMaterial(),
            options
          );
          distanceMaterial.defines.IS_DISTANCE_MATERIAL = "";
          distanceMaterial.uniforms = this.uniforms;
        }
        return distanceMaterial;
      }
    },
    dispose: {
      writable: true,
      configurable: true,
      value() {
        const { _depthMaterial, _distanceMaterial } = this;
        if (_depthMaterial) _depthMaterial.dispose();
        if (_distanceMaterial) _distanceMaterial.dispose();
        baseMaterial.dispose.call(this);
      }
    }
  };
  ctorsByDerivation[optionsKey] = DerivedMaterial;
  return new DerivedMaterial();
}
function upgradeShaders(material, { vertexShader, fragmentShader }, options, key) {
  let {
    vertexDefs,
    vertexMainIntro,
    vertexMainOutro,
    vertexTransform,
    fragmentDefs,
    fragmentMainIntro,
    fragmentMainOutro,
    fragmentColorTransform,
    customRewriter,
    timeUniform
  } = options;
  vertexDefs = vertexDefs || "";
  vertexMainIntro = vertexMainIntro || "";
  vertexMainOutro = vertexMainOutro || "";
  fragmentDefs = fragmentDefs || "";
  fragmentMainIntro = fragmentMainIntro || "";
  fragmentMainOutro = fragmentMainOutro || "";
  if (vertexTransform || customRewriter) {
    vertexShader = expandShaderIncludes(vertexShader);
  }
  if (fragmentColorTransform || customRewriter) {
    fragmentShader = fragmentShader.replace(
      /^[ \t]*#include <((?:tonemapping|encodings|colorspace|fog|premultiplied_alpha|dithering)_fragment)>/gm,
      "\n//!BEGIN_POST_CHUNK $1\n$&\n//!END_POST_CHUNK\n"
    );
    fragmentShader = expandShaderIncludes(fragmentShader);
  }
  if (customRewriter) {
    let res = customRewriter({ vertexShader, fragmentShader });
    vertexShader = res.vertexShader;
    fragmentShader = res.fragmentShader;
  }
  if (fragmentColorTransform) {
    let postChunks = [];
    fragmentShader = fragmentShader.replace(
      /^\/\/!BEGIN_POST_CHUNK[^]+?^\/\/!END_POST_CHUNK/gm,
      // [^]+? = non-greedy match of any chars including newlines
      (match) => {
        postChunks.push(match);
        return "";
      }
    );
    fragmentMainOutro = `${fragmentColorTransform}
${postChunks.join("\n")}
${fragmentMainOutro}`;
  }
  if (timeUniform) {
    const code = `
uniform float ${timeUniform};
`;
    vertexDefs = code + vertexDefs;
    fragmentDefs = code + fragmentDefs;
  }
  if (vertexTransform) {
    vertexShader = `vec3 troika_position_${key};
vec3 troika_normal_${key};
vec2 troika_uv_${key};
${vertexShader}
`;
    vertexDefs = `${vertexDefs}
void troikaVertexTransform${key}(inout vec3 position, inout vec3 normal, inout vec2 uv) {
  ${vertexTransform}
}
`;
    vertexMainIntro = `
troika_position_${key} = vec3(position);
troika_normal_${key} = vec3(normal);
troika_uv_${key} = vec2(uv);
troikaVertexTransform${key}(troika_position_${key}, troika_normal_${key}, troika_uv_${key});
${vertexMainIntro}
`;
    vertexShader = vertexShader.replace(/\b(position|normal|uv)\b/g, (match, match1, index, fullStr) => {
      return /\battribute\s+vec[23]\s+$/.test(fullStr.substr(0, index)) ? match1 : `troika_${match1}_${key}`;
    });
    if (!(material.map && material.map.channel > 0)) {
      vertexShader = vertexShader.replace(/\bMAP_UV\b/g, `troika_uv_${key}`);
    }
  }
  vertexShader = injectIntoShaderCode(vertexShader, key, vertexDefs, vertexMainIntro, vertexMainOutro);
  fragmentShader = injectIntoShaderCode(fragmentShader, key, fragmentDefs, fragmentMainIntro, fragmentMainOutro);
  return {
    vertexShader,
    fragmentShader
  };
}
function injectIntoShaderCode(shaderCode, id, defs, intro, outro) {
  if (intro || outro || defs) {
    shaderCode = shaderCode.replace(
      voidMainRegExp,
      `
${defs}
void troikaOrigMain${id}() {`
    );
    shaderCode += `
void main() {
  ${intro}
  troikaOrigMain${id}();
  ${outro}
}`;
  }
  return shaderCode;
}
function optionsJsonReplacer(key, value) {
  return key === "uniforms" ? void 0 : typeof value === "function" ? value.toString() : value;
}
let _idCtr = 0;
const optionsHashesToIds = /* @__PURE__ */ new Map();
function getKeyForOptions(options) {
  const optionsHash = JSON.stringify(options, optionsJsonReplacer);
  let id = optionsHashesToIds.get(optionsHash);
  if (id == null) {
    optionsHashesToIds.set(optionsHash, id = ++_idCtr);
  }
  return id;
}
function typrFactory() {
  return "undefined" == typeof window && (self.window = self), (function(r) {
    var e = { parse: function(r2) {
      var t2 = e._bin, a2 = new Uint8Array(r2);
      if ("ttcf" == t2.readASCII(a2, 0, 4)) {
        var n = 4;
        t2.readUshort(a2, n), n += 2, t2.readUshort(a2, n), n += 2;
        var o = t2.readUint(a2, n);
        n += 4;
        for (var s = [], i = 0; i < o; i++) {
          var h = t2.readUint(a2, n);
          n += 4, s.push(e._readFont(a2, h));
        }
        return s;
      }
      return [e._readFont(a2, 0)];
    }, _readFont: function(r2, t2) {
      var a2 = e._bin, n = t2;
      a2.readFixed(r2, t2), t2 += 4;
      var o = a2.readUshort(r2, t2);
      t2 += 2, a2.readUshort(r2, t2), t2 += 2, a2.readUshort(r2, t2), t2 += 2, a2.readUshort(r2, t2), t2 += 2;
      for (var s = ["cmap", "head", "hhea", "maxp", "hmtx", "name", "OS/2", "post", "loca", "glyf", "kern", "CFF ", "GDEF", "GPOS", "GSUB", "SVG "], i = { _data: r2, _offset: n }, h = {}, d = 0; d < o; d++) {
        var f = a2.readASCII(r2, t2, 4);
        t2 += 4, a2.readUint(r2, t2), t2 += 4;
        var u = a2.readUint(r2, t2);
        t2 += 4;
        var l = a2.readUint(r2, t2);
        t2 += 4, h[f] = { offset: u, length: l };
      }
      for (d = 0; d < s.length; d++) {
        var v = s[d];
        h[v] && (i[v.trim()] = e[v.trim()].parse(r2, h[v].offset, h[v].length, i));
      }
      return i;
    }, _tabOffset: function(r2, t2, a2) {
      for (var n = e._bin, o = n.readUshort(r2, a2 + 4), s = a2 + 12, i = 0; i < o; i++) {
        var h = n.readASCII(r2, s, 4);
        s += 4, n.readUint(r2, s), s += 4;
        var d = n.readUint(r2, s);
        if (s += 4, n.readUint(r2, s), s += 4, h == t2) return d;
      }
      return 0;
    } };
    e._bin = { readFixed: function(r2, e2) {
      return (r2[e2] << 8 | r2[e2 + 1]) + (r2[e2 + 2] << 8 | r2[e2 + 3]) / 65540;
    }, readF2dot14: function(r2, t2) {
      return e._bin.readShort(r2, t2) / 16384;
    }, readInt: function(r2, t2) {
      return e._bin._view(r2).getInt32(t2);
    }, readInt8: function(r2, t2) {
      return e._bin._view(r2).getInt8(t2);
    }, readShort: function(r2, t2) {
      return e._bin._view(r2).getInt16(t2);
    }, readUshort: function(r2, t2) {
      return e._bin._view(r2).getUint16(t2);
    }, readUshorts: function(r2, t2, a2) {
      for (var n = [], o = 0; o < a2; o++) n.push(e._bin.readUshort(r2, t2 + 2 * o));
      return n;
    }, readUint: function(r2, t2) {
      return e._bin._view(r2).getUint32(t2);
    }, readUint64: function(r2, t2) {
      return 4294967296 * e._bin.readUint(r2, t2) + e._bin.readUint(r2, t2 + 4);
    }, readASCII: function(r2, e2, t2) {
      for (var a2 = "", n = 0; n < t2; n++) a2 += String.fromCharCode(r2[e2 + n]);
      return a2;
    }, readUnicode: function(r2, e2, t2) {
      for (var a2 = "", n = 0; n < t2; n++) {
        var o = r2[e2++] << 8 | r2[e2++];
        a2 += String.fromCharCode(o);
      }
      return a2;
    }, _tdec: "undefined" != typeof window && window.TextDecoder ? new window.TextDecoder() : null, readUTF8: function(r2, t2, a2) {
      var n = e._bin._tdec;
      return n && 0 == t2 && a2 == r2.length ? n.decode(r2) : e._bin.readASCII(r2, t2, a2);
    }, readBytes: function(r2, e2, t2) {
      for (var a2 = [], n = 0; n < t2; n++) a2.push(r2[e2 + n]);
      return a2;
    }, readASCIIArray: function(r2, e2, t2) {
      for (var a2 = [], n = 0; n < t2; n++) a2.push(String.fromCharCode(r2[e2 + n]));
      return a2;
    }, _view: function(r2) {
      return r2._dataView || (r2._dataView = r2.buffer ? new DataView(r2.buffer, r2.byteOffset, r2.byteLength) : new DataView(new Uint8Array(r2).buffer));
    } }, e._lctf = {}, e._lctf.parse = function(r2, t2, a2, n, o) {
      var s = e._bin, i = {}, h = t2;
      s.readFixed(r2, t2), t2 += 4;
      var d = s.readUshort(r2, t2);
      t2 += 2;
      var f = s.readUshort(r2, t2);
      t2 += 2;
      var u = s.readUshort(r2, t2);
      return t2 += 2, i.scriptList = e._lctf.readScriptList(r2, h + d), i.featureList = e._lctf.readFeatureList(r2, h + f), i.lookupList = e._lctf.readLookupList(r2, h + u, o), i;
    }, e._lctf.readLookupList = function(r2, t2, a2) {
      var n = e._bin, o = t2, s = [], i = n.readUshort(r2, t2);
      t2 += 2;
      for (var h = 0; h < i; h++) {
        var d = n.readUshort(r2, t2);
        t2 += 2;
        var f = e._lctf.readLookupTable(r2, o + d, a2);
        s.push(f);
      }
      return s;
    }, e._lctf.readLookupTable = function(r2, t2, a2) {
      var n = e._bin, o = t2, s = { tabs: [] };
      s.ltype = n.readUshort(r2, t2), t2 += 2, s.flag = n.readUshort(r2, t2), t2 += 2;
      var i = n.readUshort(r2, t2);
      t2 += 2;
      for (var h = s.ltype, d = 0; d < i; d++) {
        var f = n.readUshort(r2, t2);
        t2 += 2;
        var u = a2(r2, h, o + f, s);
        s.tabs.push(u);
      }
      return s;
    }, e._lctf.numOfOnes = function(r2) {
      for (var e2 = 0, t2 = 0; t2 < 32; t2++) 0 != (r2 >>> t2 & 1) && e2++;
      return e2;
    }, e._lctf.readClassDef = function(r2, t2) {
      var a2 = e._bin, n = [], o = a2.readUshort(r2, t2);
      if (t2 += 2, 1 == o) {
        var s = a2.readUshort(r2, t2);
        t2 += 2;
        var i = a2.readUshort(r2, t2);
        t2 += 2;
        for (var h = 0; h < i; h++) n.push(s + h), n.push(s + h), n.push(a2.readUshort(r2, t2)), t2 += 2;
      }
      if (2 == o) {
        var d = a2.readUshort(r2, t2);
        t2 += 2;
        for (h = 0; h < d; h++) n.push(a2.readUshort(r2, t2)), t2 += 2, n.push(a2.readUshort(r2, t2)), t2 += 2, n.push(a2.readUshort(r2, t2)), t2 += 2;
      }
      return n;
    }, e._lctf.getInterval = function(r2, e2) {
      for (var t2 = 0; t2 < r2.length; t2 += 3) {
        var a2 = r2[t2], n = r2[t2 + 1];
        if (r2[t2 + 2], a2 <= e2 && e2 <= n) return t2;
      }
      return -1;
    }, e._lctf.readCoverage = function(r2, t2) {
      var a2 = e._bin, n = {};
      n.fmt = a2.readUshort(r2, t2), t2 += 2;
      var o = a2.readUshort(r2, t2);
      return t2 += 2, 1 == n.fmt && (n.tab = a2.readUshorts(r2, t2, o)), 2 == n.fmt && (n.tab = a2.readUshorts(r2, t2, 3 * o)), n;
    }, e._lctf.coverageIndex = function(r2, t2) {
      var a2 = r2.tab;
      if (1 == r2.fmt) return a2.indexOf(t2);
      if (2 == r2.fmt) {
        var n = e._lctf.getInterval(a2, t2);
        if (-1 != n) return a2[n + 2] + (t2 - a2[n]);
      }
      return -1;
    }, e._lctf.readFeatureList = function(r2, t2) {
      var a2 = e._bin, n = t2, o = [], s = a2.readUshort(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = a2.readASCII(r2, t2, 4);
        t2 += 4;
        var d = a2.readUshort(r2, t2);
        t2 += 2;
        var f = e._lctf.readFeatureTable(r2, n + d);
        f.tag = h.trim(), o.push(f);
      }
      return o;
    }, e._lctf.readFeatureTable = function(r2, t2) {
      var a2 = e._bin, n = t2, o = {}, s = a2.readUshort(r2, t2);
      t2 += 2, s > 0 && (o.featureParams = n + s);
      var i = a2.readUshort(r2, t2);
      t2 += 2, o.tab = [];
      for (var h = 0; h < i; h++) o.tab.push(a2.readUshort(r2, t2 + 2 * h));
      return o;
    }, e._lctf.readScriptList = function(r2, t2) {
      var a2 = e._bin, n = t2, o = {}, s = a2.readUshort(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = a2.readASCII(r2, t2, 4);
        t2 += 4;
        var d = a2.readUshort(r2, t2);
        t2 += 2, o[h.trim()] = e._lctf.readScriptTable(r2, n + d);
      }
      return o;
    }, e._lctf.readScriptTable = function(r2, t2) {
      var a2 = e._bin, n = t2, o = {}, s = a2.readUshort(r2, t2);
      t2 += 2, s > 0 && (o.default = e._lctf.readLangSysTable(r2, n + s));
      var i = a2.readUshort(r2, t2);
      t2 += 2;
      for (var h = 0; h < i; h++) {
        var d = a2.readASCII(r2, t2, 4);
        t2 += 4;
        var f = a2.readUshort(r2, t2);
        t2 += 2, o[d.trim()] = e._lctf.readLangSysTable(r2, n + f);
      }
      return o;
    }, e._lctf.readLangSysTable = function(r2, t2) {
      var a2 = e._bin, n = {};
      a2.readUshort(r2, t2), t2 += 2, n.reqFeature = a2.readUshort(r2, t2), t2 += 2;
      var o = a2.readUshort(r2, t2);
      return t2 += 2, n.features = a2.readUshorts(r2, t2, o), n;
    }, e.CFF = {}, e.CFF.parse = function(r2, t2, a2) {
      var n = e._bin;
      (r2 = new Uint8Array(r2.buffer, t2, a2))[t2 = 0], r2[++t2], r2[++t2], r2[++t2], t2++;
      var o = [];
      t2 = e.CFF.readIndex(r2, t2, o);
      for (var s = [], i = 0; i < o.length - 1; i++) s.push(n.readASCII(r2, t2 + o[i], o[i + 1] - o[i]));
      t2 += o[o.length - 1];
      var h = [];
      t2 = e.CFF.readIndex(r2, t2, h);
      var d = [];
      for (i = 0; i < h.length - 1; i++) d.push(e.CFF.readDict(r2, t2 + h[i], t2 + h[i + 1]));
      t2 += h[h.length - 1];
      var f = d[0], u = [];
      t2 = e.CFF.readIndex(r2, t2, u);
      var l = [];
      for (i = 0; i < u.length - 1; i++) l.push(n.readASCII(r2, t2 + u[i], u[i + 1] - u[i]));
      if (t2 += u[u.length - 1], e.CFF.readSubrs(r2, t2, f), f.CharStrings) {
        t2 = f.CharStrings;
        u = [];
        t2 = e.CFF.readIndex(r2, t2, u);
        var v = [];
        for (i = 0; i < u.length - 1; i++) v.push(n.readBytes(r2, t2 + u[i], u[i + 1] - u[i]));
        f.CharStrings = v;
      }
      if (f.ROS) {
        t2 = f.FDArray;
        var c = [];
        t2 = e.CFF.readIndex(r2, t2, c), f.FDArray = [];
        for (i = 0; i < c.length - 1; i++) {
          var p = e.CFF.readDict(r2, t2 + c[i], t2 + c[i + 1]);
          e.CFF._readFDict(r2, p, l), f.FDArray.push(p);
        }
        t2 += c[c.length - 1], t2 = f.FDSelect, f.FDSelect = [];
        var U = r2[t2];
        if (t2++, 3 != U) throw U;
        var g = n.readUshort(r2, t2);
        t2 += 2;
        for (i = 0; i < g + 1; i++) f.FDSelect.push(n.readUshort(r2, t2), r2[t2 + 2]), t2 += 3;
      }
      return f.Encoding && (f.Encoding = e.CFF.readEncoding(r2, f.Encoding, f.CharStrings.length)), f.charset && (f.charset = e.CFF.readCharset(r2, f.charset, f.CharStrings.length)), e.CFF._readFDict(r2, f, l), f;
    }, e.CFF._readFDict = function(r2, t2, a2) {
      var n;
      for (var o in t2.Private && (n = t2.Private[1], t2.Private = e.CFF.readDict(r2, n, n + t2.Private[0]), t2.Private.Subrs && e.CFF.readSubrs(r2, n + t2.Private.Subrs, t2.Private)), t2) -1 != ["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(o) && (t2[o] = a2[t2[o] - 426 + 35]);
    }, e.CFF.readSubrs = function(r2, t2, a2) {
      var n = e._bin, o = [];
      t2 = e.CFF.readIndex(r2, t2, o);
      var s, i = o.length;
      s = i < 1240 ? 107 : i < 33900 ? 1131 : 32768, a2.Bias = s, a2.Subrs = [];
      for (var h = 0; h < o.length - 1; h++) a2.Subrs.push(n.readBytes(r2, t2 + o[h], o[h + 1] - o[h]));
    }, e.CFF.tableSE = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 0, 111, 112, 113, 114, 0, 115, 116, 117, 118, 119, 120, 121, 122, 0, 123, 0, 124, 125, 126, 127, 128, 129, 130, 131, 0, 132, 133, 0, 134, 135, 136, 137, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 138, 0, 139, 0, 0, 0, 0, 140, 141, 142, 143, 0, 0, 0, 0, 0, 144, 0, 0, 0, 145, 0, 0, 146, 147, 148, 149, 0, 0, 0, 0], e.CFF.glyphByUnicode = function(r2, e2) {
      for (var t2 = 0; t2 < r2.charset.length; t2++) if (r2.charset[t2] == e2) return t2;
      return -1;
    }, e.CFF.glyphBySE = function(r2, t2) {
      return t2 < 0 || t2 > 255 ? -1 : e.CFF.glyphByUnicode(r2, e.CFF.tableSE[t2]);
    }, e.CFF.readEncoding = function(r2, t2, a2) {
      e._bin;
      var n = [".notdef"], o = r2[t2];
      if (t2++, 0 != o) throw "error: unknown encoding format: " + o;
      var s = r2[t2];
      t2++;
      for (var i = 0; i < s; i++) n.push(r2[t2 + i]);
      return n;
    }, e.CFF.readCharset = function(r2, t2, a2) {
      var n = e._bin, o = [".notdef"], s = r2[t2];
      if (t2++, 0 == s) for (var i = 0; i < a2; i++) {
        var h = n.readUshort(r2, t2);
        t2 += 2, o.push(h);
      }
      else {
        if (1 != s && 2 != s) throw "error: format: " + s;
        for (; o.length < a2; ) {
          h = n.readUshort(r2, t2);
          t2 += 2;
          var d = 0;
          1 == s ? (d = r2[t2], t2++) : (d = n.readUshort(r2, t2), t2 += 2);
          for (i = 0; i <= d; i++) o.push(h), h++;
        }
      }
      return o;
    }, e.CFF.readIndex = function(r2, t2, a2) {
      var n = e._bin, o = n.readUshort(r2, t2) + 1, s = r2[t2 += 2];
      if (t2++, 1 == s) for (var i = 0; i < o; i++) a2.push(r2[t2 + i]);
      else if (2 == s) for (i = 0; i < o; i++) a2.push(n.readUshort(r2, t2 + 2 * i));
      else if (3 == s) for (i = 0; i < o; i++) a2.push(16777215 & n.readUint(r2, t2 + 3 * i - 1));
      else if (1 != o) throw "unsupported offset size: " + s + ", count: " + o;
      return (t2 += o * s) - 1;
    }, e.CFF.getCharString = function(r2, t2, a2) {
      var n = e._bin, o = r2[t2], s = r2[t2 + 1];
      r2[t2 + 2], r2[t2 + 3], r2[t2 + 4];
      var i = 1, h = null, d = null;
      o <= 20 && (h = o, i = 1), 12 == o && (h = 100 * o + s, i = 2), 21 <= o && o <= 27 && (h = o, i = 1), 28 == o && (d = n.readShort(r2, t2 + 1), i = 3), 29 <= o && o <= 31 && (h = o, i = 1), 32 <= o && o <= 246 && (d = o - 139, i = 1), 247 <= o && o <= 250 && (d = 256 * (o - 247) + s + 108, i = 2), 251 <= o && o <= 254 && (d = 256 * -(o - 251) - s - 108, i = 2), 255 == o && (d = n.readInt(r2, t2 + 1) / 65535, i = 5), a2.val = null != d ? d : "o" + h, a2.size = i;
    }, e.CFF.readCharString = function(r2, t2, a2) {
      for (var n = t2 + a2, o = e._bin, s = []; t2 < n; ) {
        var i = r2[t2], h = r2[t2 + 1];
        r2[t2 + 2], r2[t2 + 3], r2[t2 + 4];
        var d = 1, f = null, u = null;
        i <= 20 && (f = i, d = 1), 12 == i && (f = 100 * i + h, d = 2), 19 != i && 20 != i || (f = i, d = 2), 21 <= i && i <= 27 && (f = i, d = 1), 28 == i && (u = o.readShort(r2, t2 + 1), d = 3), 29 <= i && i <= 31 && (f = i, d = 1), 32 <= i && i <= 246 && (u = i - 139, d = 1), 247 <= i && i <= 250 && (u = 256 * (i - 247) + h + 108, d = 2), 251 <= i && i <= 254 && (u = 256 * -(i - 251) - h - 108, d = 2), 255 == i && (u = o.readInt(r2, t2 + 1) / 65535, d = 5), s.push(null != u ? u : "o" + f), t2 += d;
      }
      return s;
    }, e.CFF.readDict = function(r2, t2, a2) {
      for (var n = e._bin, o = {}, s = []; t2 < a2; ) {
        var i = r2[t2], h = r2[t2 + 1];
        r2[t2 + 2], r2[t2 + 3], r2[t2 + 4];
        var d = 1, f = null, u = null;
        if (28 == i && (u = n.readShort(r2, t2 + 1), d = 3), 29 == i && (u = n.readInt(r2, t2 + 1), d = 5), 32 <= i && i <= 246 && (u = i - 139, d = 1), 247 <= i && i <= 250 && (u = 256 * (i - 247) + h + 108, d = 2), 251 <= i && i <= 254 && (u = 256 * -(i - 251) - h - 108, d = 2), 255 == i) throw u = n.readInt(r2, t2 + 1) / 65535, d = 5, "unknown number";
        if (30 == i) {
          var l = [];
          for (d = 1; ; ) {
            var v = r2[t2 + d];
            d++;
            var c = v >> 4, p = 15 & v;
            if (15 != c && l.push(c), 15 != p && l.push(p), 15 == p) break;
          }
          for (var U = "", g = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"], S = 0; S < l.length; S++) U += g[l[S]];
          u = parseFloat(U);
        }
        if (i <= 21) {
          if (f = ["version", "Notice", "FullName", "FamilyName", "Weight", "FontBBox", "BlueValues", "OtherBlues", "FamilyBlues", "FamilyOtherBlues", "StdHW", "StdVW", "escape", "UniqueID", "XUID", "charset", "Encoding", "CharStrings", "Private", "Subrs", "defaultWidthX", "nominalWidthX"][i], d = 1, 12 == i) f = ["Copyright", "isFixedPitch", "ItalicAngle", "UnderlinePosition", "UnderlineThickness", "PaintType", "CharstringType", "FontMatrix", "StrokeWidth", "BlueScale", "BlueShift", "BlueFuzz", "StemSnapH", "StemSnapV", "ForceBold", 0, 0, "LanguageGroup", "ExpansionFactor", "initialRandomSeed", "SyntheticBase", "PostScript", "BaseFontName", "BaseFontBlend", 0, 0, 0, 0, 0, 0, "ROS", "CIDFontVersion", "CIDFontRevision", "CIDFontType", "CIDCount", "UIDBase", "FDArray", "FDSelect", "FontName"][h], d = 2;
        }
        null != f ? (o[f] = 1 == s.length ? s[0] : s, s = []) : s.push(u), t2 += d;
      }
      return o;
    }, e.cmap = {}, e.cmap.parse = function(r2, t2, a2) {
      r2 = new Uint8Array(r2.buffer, t2, a2), t2 = 0;
      var n = e._bin, o = {};
      n.readUshort(r2, t2), t2 += 2;
      var s = n.readUshort(r2, t2);
      t2 += 2;
      var i = [];
      o.tables = [];
      for (var h = 0; h < s; h++) {
        var d = n.readUshort(r2, t2);
        t2 += 2;
        var f = n.readUshort(r2, t2);
        t2 += 2;
        var u = n.readUint(r2, t2);
        t2 += 4;
        var l = "p" + d + "e" + f, v = i.indexOf(u);
        if (-1 == v) {
          var c;
          v = o.tables.length, i.push(u);
          var p = n.readUshort(r2, u);
          0 == p ? c = e.cmap.parse0(r2, u) : 4 == p ? c = e.cmap.parse4(r2, u) : 6 == p ? c = e.cmap.parse6(r2, u) : 12 == p ? c = e.cmap.parse12(r2, u) : console.debug("unknown format: " + p, d, f, u), o.tables.push(c);
        }
        if (null != o[l]) throw "multiple tables for one platform+encoding";
        o[l] = v;
      }
      return o;
    }, e.cmap.parse0 = function(r2, t2) {
      var a2 = e._bin, n = {};
      n.format = a2.readUshort(r2, t2), t2 += 2;
      var o = a2.readUshort(r2, t2);
      t2 += 2, a2.readUshort(r2, t2), t2 += 2, n.map = [];
      for (var s = 0; s < o - 6; s++) n.map.push(r2[t2 + s]);
      return n;
    }, e.cmap.parse4 = function(r2, t2) {
      var a2 = e._bin, n = t2, o = {};
      o.format = a2.readUshort(r2, t2), t2 += 2;
      var s = a2.readUshort(r2, t2);
      t2 += 2, a2.readUshort(r2, t2), t2 += 2;
      var i = a2.readUshort(r2, t2);
      t2 += 2;
      var h = i / 2;
      o.searchRange = a2.readUshort(r2, t2), t2 += 2, o.entrySelector = a2.readUshort(r2, t2), t2 += 2, o.rangeShift = a2.readUshort(r2, t2), t2 += 2, o.endCount = a2.readUshorts(r2, t2, h), t2 += 2 * h, t2 += 2, o.startCount = a2.readUshorts(r2, t2, h), t2 += 2 * h, o.idDelta = [];
      for (var d = 0; d < h; d++) o.idDelta.push(a2.readShort(r2, t2)), t2 += 2;
      for (o.idRangeOffset = a2.readUshorts(r2, t2, h), t2 += 2 * h, o.glyphIdArray = []; t2 < n + s; ) o.glyphIdArray.push(a2.readUshort(r2, t2)), t2 += 2;
      return o;
    }, e.cmap.parse6 = function(r2, t2) {
      var a2 = e._bin, n = {};
      n.format = a2.readUshort(r2, t2), t2 += 2, a2.readUshort(r2, t2), t2 += 2, a2.readUshort(r2, t2), t2 += 2, n.firstCode = a2.readUshort(r2, t2), t2 += 2;
      var o = a2.readUshort(r2, t2);
      t2 += 2, n.glyphIdArray = [];
      for (var s = 0; s < o; s++) n.glyphIdArray.push(a2.readUshort(r2, t2)), t2 += 2;
      return n;
    }, e.cmap.parse12 = function(r2, t2) {
      var a2 = e._bin, n = {};
      n.format = a2.readUshort(r2, t2), t2 += 2, t2 += 2, a2.readUint(r2, t2), t2 += 4, a2.readUint(r2, t2), t2 += 4;
      var o = a2.readUint(r2, t2);
      t2 += 4, n.groups = [];
      for (var s = 0; s < o; s++) {
        var i = t2 + 12 * s, h = a2.readUint(r2, i + 0), d = a2.readUint(r2, i + 4), f = a2.readUint(r2, i + 8);
        n.groups.push([h, d, f]);
      }
      return n;
    }, e.glyf = {}, e.glyf.parse = function(r2, e2, t2, a2) {
      for (var n = [], o = 0; o < a2.maxp.numGlyphs; o++) n.push(null);
      return n;
    }, e.glyf._parseGlyf = function(r2, t2) {
      var a2 = e._bin, n = r2._data, o = e._tabOffset(n, "glyf", r2._offset) + r2.loca[t2];
      if (r2.loca[t2] == r2.loca[t2 + 1]) return null;
      var s = {};
      if (s.noc = a2.readShort(n, o), o += 2, s.xMin = a2.readShort(n, o), o += 2, s.yMin = a2.readShort(n, o), o += 2, s.xMax = a2.readShort(n, o), o += 2, s.yMax = a2.readShort(n, o), o += 2, s.xMin >= s.xMax || s.yMin >= s.yMax) return null;
      if (s.noc > 0) {
        s.endPts = [];
        for (var i = 0; i < s.noc; i++) s.endPts.push(a2.readUshort(n, o)), o += 2;
        var h = a2.readUshort(n, o);
        if (o += 2, n.length - o < h) return null;
        s.instructions = a2.readBytes(n, o, h), o += h;
        var d = s.endPts[s.noc - 1] + 1;
        s.flags = [];
        for (i = 0; i < d; i++) {
          var f = n[o];
          if (o++, s.flags.push(f), 0 != (8 & f)) {
            var u = n[o];
            o++;
            for (var l = 0; l < u; l++) s.flags.push(f), i++;
          }
        }
        s.xs = [];
        for (i = 0; i < d; i++) {
          var v = 0 != (2 & s.flags[i]), c = 0 != (16 & s.flags[i]);
          v ? (s.xs.push(c ? n[o] : -n[o]), o++) : c ? s.xs.push(0) : (s.xs.push(a2.readShort(n, o)), o += 2);
        }
        s.ys = [];
        for (i = 0; i < d; i++) {
          v = 0 != (4 & s.flags[i]), c = 0 != (32 & s.flags[i]);
          v ? (s.ys.push(c ? n[o] : -n[o]), o++) : c ? s.ys.push(0) : (s.ys.push(a2.readShort(n, o)), o += 2);
        }
        var p = 0, U = 0;
        for (i = 0; i < d; i++) p += s.xs[i], U += s.ys[i], s.xs[i] = p, s.ys[i] = U;
      } else {
        var g;
        s.parts = [];
        do {
          g = a2.readUshort(n, o), o += 2;
          var S = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
          if (s.parts.push(S), S.glyphIndex = a2.readUshort(n, o), o += 2, 1 & g) {
            var m = a2.readShort(n, o);
            o += 2;
            var b = a2.readShort(n, o);
            o += 2;
          } else {
            m = a2.readInt8(n, o);
            o++;
            b = a2.readInt8(n, o);
            o++;
          }
          2 & g ? (S.m.tx = m, S.m.ty = b) : (S.p1 = m, S.p2 = b), 8 & g ? (S.m.a = S.m.d = a2.readF2dot14(n, o), o += 2) : 64 & g ? (S.m.a = a2.readF2dot14(n, o), o += 2, S.m.d = a2.readF2dot14(n, o), o += 2) : 128 & g && (S.m.a = a2.readF2dot14(n, o), o += 2, S.m.b = a2.readF2dot14(n, o), o += 2, S.m.c = a2.readF2dot14(n, o), o += 2, S.m.d = a2.readF2dot14(n, o), o += 2);
        } while (32 & g);
        if (256 & g) {
          var y = a2.readUshort(n, o);
          o += 2, s.instr = [];
          for (i = 0; i < y; i++) s.instr.push(n[o]), o++;
        }
      }
      return s;
    }, e.GDEF = {}, e.GDEF.parse = function(r2, t2, a2, n) {
      var o = t2;
      t2 += 4;
      var s = e._bin.readUshort(r2, t2);
      return { glyphClassDef: 0 === s ? null : e._lctf.readClassDef(r2, o + s) };
    }, e.GPOS = {}, e.GPOS.parse = function(r2, t2, a2, n) {
      return e._lctf.parse(r2, t2, a2, n, e.GPOS.subt);
    }, e.GPOS.subt = function(r2, t2, a2, n) {
      var o = e._bin, s = a2, i = {};
      if (i.fmt = o.readUshort(r2, a2), a2 += 2, 1 == t2 || 2 == t2 || 3 == t2 || 7 == t2 || 8 == t2 && i.fmt <= 2) {
        var h = o.readUshort(r2, a2);
        a2 += 2, i.coverage = e._lctf.readCoverage(r2, h + s);
      }
      if (1 == t2 && 1 == i.fmt) {
        var d = o.readUshort(r2, a2);
        a2 += 2, 0 != d && (i.pos = e.GPOS.readValueRecord(r2, a2, d));
      } else if (2 == t2 && i.fmt >= 1 && i.fmt <= 2) {
        d = o.readUshort(r2, a2);
        a2 += 2;
        var f = o.readUshort(r2, a2);
        a2 += 2;
        var u = e._lctf.numOfOnes(d), l = e._lctf.numOfOnes(f);
        if (1 == i.fmt) {
          i.pairsets = [];
          var v = o.readUshort(r2, a2);
          a2 += 2;
          for (var c = 0; c < v; c++) {
            var p = s + o.readUshort(r2, a2);
            a2 += 2;
            var U = o.readUshort(r2, p);
            p += 2;
            for (var g = [], S = 0; S < U; S++) {
              var m = o.readUshort(r2, p);
              p += 2, 0 != d && (P = e.GPOS.readValueRecord(r2, p, d), p += 2 * u), 0 != f && (x = e.GPOS.readValueRecord(r2, p, f), p += 2 * l), g.push({ gid2: m, val1: P, val2: x });
            }
            i.pairsets.push(g);
          }
        }
        if (2 == i.fmt) {
          var b = o.readUshort(r2, a2);
          a2 += 2;
          var y = o.readUshort(r2, a2);
          a2 += 2;
          var F = o.readUshort(r2, a2);
          a2 += 2;
          var C = o.readUshort(r2, a2);
          a2 += 2, i.classDef1 = e._lctf.readClassDef(r2, s + b), i.classDef2 = e._lctf.readClassDef(r2, s + y), i.matrix = [];
          for (c = 0; c < F; c++) {
            var _ = [];
            for (S = 0; S < C; S++) {
              var P = null, x = null;
              0 != d && (P = e.GPOS.readValueRecord(r2, a2, d), a2 += 2 * u), 0 != f && (x = e.GPOS.readValueRecord(r2, a2, f), a2 += 2 * l), _.push({ val1: P, val2: x });
            }
            i.matrix.push(_);
          }
        }
      } else if (4 == t2 && 1 == i.fmt) i.markCoverage = e._lctf.readCoverage(r2, o.readUshort(r2, a2) + s), i.baseCoverage = e._lctf.readCoverage(r2, o.readUshort(r2, a2 + 2) + s), i.markClassCount = o.readUshort(r2, a2 + 4), i.markArray = e.GPOS.readMarkArray(r2, o.readUshort(r2, a2 + 6) + s), i.baseArray = e.GPOS.readBaseArray(r2, o.readUshort(r2, a2 + 8) + s, i.markClassCount);
      else if (6 == t2 && 1 == i.fmt) i.mark1Coverage = e._lctf.readCoverage(r2, o.readUshort(r2, a2) + s), i.mark2Coverage = e._lctf.readCoverage(r2, o.readUshort(r2, a2 + 2) + s), i.markClassCount = o.readUshort(r2, a2 + 4), i.mark1Array = e.GPOS.readMarkArray(r2, o.readUshort(r2, a2 + 6) + s), i.mark2Array = e.GPOS.readBaseArray(r2, o.readUshort(r2, a2 + 8) + s, i.markClassCount);
      else {
        if (9 == t2 && 1 == i.fmt) {
          var I = o.readUshort(r2, a2);
          a2 += 2;
          var w = o.readUint(r2, a2);
          if (a2 += 4, 9 == n.ltype) n.ltype = I;
          else if (n.ltype != I) throw "invalid extension substitution";
          return e.GPOS.subt(r2, n.ltype, s + w);
        }
        console.debug("unsupported GPOS table LookupType", t2, "format", i.fmt);
      }
      return i;
    }, e.GPOS.readValueRecord = function(r2, t2, a2) {
      var n = e._bin, o = [];
      return o.push(1 & a2 ? n.readShort(r2, t2) : 0), t2 += 1 & a2 ? 2 : 0, o.push(2 & a2 ? n.readShort(r2, t2) : 0), t2 += 2 & a2 ? 2 : 0, o.push(4 & a2 ? n.readShort(r2, t2) : 0), t2 += 4 & a2 ? 2 : 0, o.push(8 & a2 ? n.readShort(r2, t2) : 0), t2 += 8 & a2 ? 2 : 0, o;
    }, e.GPOS.readBaseArray = function(r2, t2, a2) {
      var n = e._bin, o = [], s = t2, i = n.readUshort(r2, t2);
      t2 += 2;
      for (var h = 0; h < i; h++) {
        for (var d = [], f = 0; f < a2; f++) d.push(e.GPOS.readAnchorRecord(r2, s + n.readUshort(r2, t2))), t2 += 2;
        o.push(d);
      }
      return o;
    }, e.GPOS.readMarkArray = function(r2, t2) {
      var a2 = e._bin, n = [], o = t2, s = a2.readUshort(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = e.GPOS.readAnchorRecord(r2, a2.readUshort(r2, t2 + 2) + o);
        h.markClass = a2.readUshort(r2, t2), n.push(h), t2 += 4;
      }
      return n;
    }, e.GPOS.readAnchorRecord = function(r2, t2) {
      var a2 = e._bin, n = {};
      return n.fmt = a2.readUshort(r2, t2), n.x = a2.readShort(r2, t2 + 2), n.y = a2.readShort(r2, t2 + 4), n;
    }, e.GSUB = {}, e.GSUB.parse = function(r2, t2, a2, n) {
      return e._lctf.parse(r2, t2, a2, n, e.GSUB.subt);
    }, e.GSUB.subt = function(r2, t2, a2, n) {
      var o = e._bin, s = a2, i = {};
      if (i.fmt = o.readUshort(r2, a2), a2 += 2, 1 != t2 && 2 != t2 && 4 != t2 && 5 != t2 && 6 != t2) return null;
      if (1 == t2 || 2 == t2 || 4 == t2 || 5 == t2 && i.fmt <= 2 || 6 == t2 && i.fmt <= 2) {
        var h = o.readUshort(r2, a2);
        a2 += 2, i.coverage = e._lctf.readCoverage(r2, s + h);
      }
      if (1 == t2 && i.fmt >= 1 && i.fmt <= 2) {
        if (1 == i.fmt) i.delta = o.readShort(r2, a2), a2 += 2;
        else if (2 == i.fmt) {
          var d = o.readUshort(r2, a2);
          a2 += 2, i.newg = o.readUshorts(r2, a2, d), a2 += 2 * i.newg.length;
        }
      } else if (2 == t2 && 1 == i.fmt) {
        d = o.readUshort(r2, a2);
        a2 += 2, i.seqs = [];
        for (var f = 0; f < d; f++) {
          var u = o.readUshort(r2, a2) + s;
          a2 += 2;
          var l = o.readUshort(r2, u);
          i.seqs.push(o.readUshorts(r2, u + 2, l));
        }
      } else if (4 == t2) {
        i.vals = [];
        d = o.readUshort(r2, a2);
        a2 += 2;
        for (f = 0; f < d; f++) {
          var v = o.readUshort(r2, a2);
          a2 += 2, i.vals.push(e.GSUB.readLigatureSet(r2, s + v));
        }
      } else if (5 == t2 && 2 == i.fmt) {
        if (2 == i.fmt) {
          var c = o.readUshort(r2, a2);
          a2 += 2, i.cDef = e._lctf.readClassDef(r2, s + c), i.scset = [];
          var p = o.readUshort(r2, a2);
          a2 += 2;
          for (f = 0; f < p; f++) {
            var U = o.readUshort(r2, a2);
            a2 += 2, i.scset.push(0 == U ? null : e.GSUB.readSubClassSet(r2, s + U));
          }
        }
      } else if (6 == t2 && 3 == i.fmt) {
        if (3 == i.fmt) {
          for (f = 0; f < 3; f++) {
            d = o.readUshort(r2, a2);
            a2 += 2;
            for (var g = [], S = 0; S < d; S++) g.push(e._lctf.readCoverage(r2, s + o.readUshort(r2, a2 + 2 * S)));
            a2 += 2 * d, 0 == f && (i.backCvg = g), 1 == f && (i.inptCvg = g), 2 == f && (i.ahedCvg = g);
          }
          d = o.readUshort(r2, a2);
          a2 += 2, i.lookupRec = e.GSUB.readSubstLookupRecords(r2, a2, d);
        }
      } else {
        if (7 == t2 && 1 == i.fmt) {
          var m = o.readUshort(r2, a2);
          a2 += 2;
          var b = o.readUint(r2, a2);
          if (a2 += 4, 9 == n.ltype) n.ltype = m;
          else if (n.ltype != m) throw "invalid extension substitution";
          return e.GSUB.subt(r2, n.ltype, s + b);
        }
        console.debug("unsupported GSUB table LookupType", t2, "format", i.fmt);
      }
      return i;
    }, e.GSUB.readSubClassSet = function(r2, t2) {
      var a2 = e._bin.readUshort, n = t2, o = [], s = a2(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = a2(r2, t2);
        t2 += 2, o.push(e.GSUB.readSubClassRule(r2, n + h));
      }
      return o;
    }, e.GSUB.readSubClassRule = function(r2, t2) {
      var a2 = e._bin.readUshort, n = {}, o = a2(r2, t2), s = a2(r2, t2 += 2);
      t2 += 2, n.input = [];
      for (var i = 0; i < o - 1; i++) n.input.push(a2(r2, t2)), t2 += 2;
      return n.substLookupRecords = e.GSUB.readSubstLookupRecords(r2, t2, s), n;
    }, e.GSUB.readSubstLookupRecords = function(r2, t2, a2) {
      for (var n = e._bin.readUshort, o = [], s = 0; s < a2; s++) o.push(n(r2, t2), n(r2, t2 + 2)), t2 += 4;
      return o;
    }, e.GSUB.readChainSubClassSet = function(r2, t2) {
      var a2 = e._bin, n = t2, o = [], s = a2.readUshort(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = a2.readUshort(r2, t2);
        t2 += 2, o.push(e.GSUB.readChainSubClassRule(r2, n + h));
      }
      return o;
    }, e.GSUB.readChainSubClassRule = function(r2, t2) {
      for (var a2 = e._bin, n = {}, o = ["backtrack", "input", "lookahead"], s = 0; s < o.length; s++) {
        var i = a2.readUshort(r2, t2);
        t2 += 2, 1 == s && i--, n[o[s]] = a2.readUshorts(r2, t2, i), t2 += 2 * n[o[s]].length;
      }
      i = a2.readUshort(r2, t2);
      return t2 += 2, n.subst = a2.readUshorts(r2, t2, 2 * i), t2 += 2 * n.subst.length, n;
    }, e.GSUB.readLigatureSet = function(r2, t2) {
      var a2 = e._bin, n = t2, o = [], s = a2.readUshort(r2, t2);
      t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = a2.readUshort(r2, t2);
        t2 += 2, o.push(e.GSUB.readLigature(r2, n + h));
      }
      return o;
    }, e.GSUB.readLigature = function(r2, t2) {
      var a2 = e._bin, n = { chain: [] };
      n.nglyph = a2.readUshort(r2, t2), t2 += 2;
      var o = a2.readUshort(r2, t2);
      t2 += 2;
      for (var s = 0; s < o - 1; s++) n.chain.push(a2.readUshort(r2, t2)), t2 += 2;
      return n;
    }, e.head = {}, e.head.parse = function(r2, t2, a2) {
      var n = e._bin, o = {};
      return n.readFixed(r2, t2), t2 += 4, o.fontRevision = n.readFixed(r2, t2), t2 += 4, n.readUint(r2, t2), t2 += 4, n.readUint(r2, t2), t2 += 4, o.flags = n.readUshort(r2, t2), t2 += 2, o.unitsPerEm = n.readUshort(r2, t2), t2 += 2, o.created = n.readUint64(r2, t2), t2 += 8, o.modified = n.readUint64(r2, t2), t2 += 8, o.xMin = n.readShort(r2, t2), t2 += 2, o.yMin = n.readShort(r2, t2), t2 += 2, o.xMax = n.readShort(r2, t2), t2 += 2, o.yMax = n.readShort(r2, t2), t2 += 2, o.macStyle = n.readUshort(r2, t2), t2 += 2, o.lowestRecPPEM = n.readUshort(r2, t2), t2 += 2, o.fontDirectionHint = n.readShort(r2, t2), t2 += 2, o.indexToLocFormat = n.readShort(r2, t2), t2 += 2, o.glyphDataFormat = n.readShort(r2, t2), t2 += 2, o;
    }, e.hhea = {}, e.hhea.parse = function(r2, t2, a2) {
      var n = e._bin, o = {};
      return n.readFixed(r2, t2), t2 += 4, o.ascender = n.readShort(r2, t2), t2 += 2, o.descender = n.readShort(r2, t2), t2 += 2, o.lineGap = n.readShort(r2, t2), t2 += 2, o.advanceWidthMax = n.readUshort(r2, t2), t2 += 2, o.minLeftSideBearing = n.readShort(r2, t2), t2 += 2, o.minRightSideBearing = n.readShort(r2, t2), t2 += 2, o.xMaxExtent = n.readShort(r2, t2), t2 += 2, o.caretSlopeRise = n.readShort(r2, t2), t2 += 2, o.caretSlopeRun = n.readShort(r2, t2), t2 += 2, o.caretOffset = n.readShort(r2, t2), t2 += 2, t2 += 8, o.metricDataFormat = n.readShort(r2, t2), t2 += 2, o.numberOfHMetrics = n.readUshort(r2, t2), t2 += 2, o;
    }, e.hmtx = {}, e.hmtx.parse = function(r2, t2, a2, n) {
      for (var o = e._bin, s = { aWidth: [], lsBearing: [] }, i = 0, h = 0, d = 0; d < n.maxp.numGlyphs; d++) d < n.hhea.numberOfHMetrics && (i = o.readUshort(r2, t2), t2 += 2, h = o.readShort(r2, t2), t2 += 2), s.aWidth.push(i), s.lsBearing.push(h);
      return s;
    }, e.kern = {}, e.kern.parse = function(r2, t2, a2, n) {
      var o = e._bin, s = o.readUshort(r2, t2);
      if (t2 += 2, 1 == s) return e.kern.parseV1(r2, t2 - 2, a2, n);
      var i = o.readUshort(r2, t2);
      t2 += 2;
      for (var h = { glyph1: [], rval: [] }, d = 0; d < i; d++) {
        t2 += 2;
        a2 = o.readUshort(r2, t2);
        t2 += 2;
        var f = o.readUshort(r2, t2);
        t2 += 2;
        var u = f >>> 8;
        if (0 != (u &= 15)) throw "unknown kern table format: " + u;
        t2 = e.kern.readFormat0(r2, t2, h);
      }
      return h;
    }, e.kern.parseV1 = function(r2, t2, a2, n) {
      var o = e._bin;
      o.readFixed(r2, t2), t2 += 4;
      var s = o.readUint(r2, t2);
      t2 += 4;
      for (var i = { glyph1: [], rval: [] }, h = 0; h < s; h++) {
        o.readUint(r2, t2), t2 += 4;
        var d = o.readUshort(r2, t2);
        t2 += 2, o.readUshort(r2, t2), t2 += 2;
        var f = d >>> 8;
        if (0 != (f &= 15)) throw "unknown kern table format: " + f;
        t2 = e.kern.readFormat0(r2, t2, i);
      }
      return i;
    }, e.kern.readFormat0 = function(r2, t2, a2) {
      var n = e._bin, o = -1, s = n.readUshort(r2, t2);
      t2 += 2, n.readUshort(r2, t2), t2 += 2, n.readUshort(r2, t2), t2 += 2, n.readUshort(r2, t2), t2 += 2;
      for (var i = 0; i < s; i++) {
        var h = n.readUshort(r2, t2);
        t2 += 2;
        var d = n.readUshort(r2, t2);
        t2 += 2;
        var f = n.readShort(r2, t2);
        t2 += 2, h != o && (a2.glyph1.push(h), a2.rval.push({ glyph2: [], vals: [] }));
        var u = a2.rval[a2.rval.length - 1];
        u.glyph2.push(d), u.vals.push(f), o = h;
      }
      return t2;
    }, e.loca = {}, e.loca.parse = function(r2, t2, a2, n) {
      var o = e._bin, s = [], i = n.head.indexToLocFormat, h = n.maxp.numGlyphs + 1;
      if (0 == i) for (var d = 0; d < h; d++) s.push(o.readUshort(r2, t2 + (d << 1)) << 1);
      if (1 == i) for (d = 0; d < h; d++) s.push(o.readUint(r2, t2 + (d << 2)));
      return s;
    }, e.maxp = {}, e.maxp.parse = function(r2, t2, a2) {
      var n = e._bin, o = {}, s = n.readUint(r2, t2);
      return t2 += 4, o.numGlyphs = n.readUshort(r2, t2), t2 += 2, 65536 == s && (o.maxPoints = n.readUshort(r2, t2), t2 += 2, o.maxContours = n.readUshort(r2, t2), t2 += 2, o.maxCompositePoints = n.readUshort(r2, t2), t2 += 2, o.maxCompositeContours = n.readUshort(r2, t2), t2 += 2, o.maxZones = n.readUshort(r2, t2), t2 += 2, o.maxTwilightPoints = n.readUshort(r2, t2), t2 += 2, o.maxStorage = n.readUshort(r2, t2), t2 += 2, o.maxFunctionDefs = n.readUshort(r2, t2), t2 += 2, o.maxInstructionDefs = n.readUshort(r2, t2), t2 += 2, o.maxStackElements = n.readUshort(r2, t2), t2 += 2, o.maxSizeOfInstructions = n.readUshort(r2, t2), t2 += 2, o.maxComponentElements = n.readUshort(r2, t2), t2 += 2, o.maxComponentDepth = n.readUshort(r2, t2), t2 += 2), o;
    }, e.name = {}, e.name.parse = function(r2, t2, a2) {
      var n = e._bin, o = {};
      n.readUshort(r2, t2), t2 += 2;
      var s = n.readUshort(r2, t2);
      t2 += 2, n.readUshort(r2, t2);
      for (var i, h = ["copyright", "fontFamily", "fontSubfamily", "ID", "fullName", "version", "postScriptName", "trademark", "manufacturer", "designer", "description", "urlVendor", "urlDesigner", "licence", "licenceURL", "---", "typoFamilyName", "typoSubfamilyName", "compatibleFull", "sampleText", "postScriptCID", "wwsFamilyName", "wwsSubfamilyName", "lightPalette", "darkPalette"], d = t2 += 2, f = 0; f < s; f++) {
        var u = n.readUshort(r2, t2);
        t2 += 2;
        var l = n.readUshort(r2, t2);
        t2 += 2;
        var v = n.readUshort(r2, t2);
        t2 += 2;
        var c = n.readUshort(r2, t2);
        t2 += 2;
        var p = n.readUshort(r2, t2);
        t2 += 2;
        var U = n.readUshort(r2, t2);
        t2 += 2;
        var g, S = h[c], m = d + 12 * s + U;
        if (0 == u) g = n.readUnicode(r2, m, p / 2);
        else if (3 == u && 0 == l) g = n.readUnicode(r2, m, p / 2);
        else if (0 == l) g = n.readASCII(r2, m, p);
        else if (1 == l) g = n.readUnicode(r2, m, p / 2);
        else if (3 == l) g = n.readUnicode(r2, m, p / 2);
        else {
          if (1 != u) throw "unknown encoding " + l + ", platformID: " + u;
          g = n.readASCII(r2, m, p), console.debug("reading unknown MAC encoding " + l + " as ASCII");
        }
        var b = "p" + u + "," + v.toString(16);
        null == o[b] && (o[b] = {}), o[b][void 0 !== S ? S : c] = g, o[b]._lang = v;
      }
      for (var y in o) if (null != o[y].postScriptName && 1033 == o[y]._lang) return o[y];
      for (var y in o) if (null != o[y].postScriptName && 0 == o[y]._lang) return o[y];
      for (var y in o) if (null != o[y].postScriptName && 3084 == o[y]._lang) return o[y];
      for (var y in o) if (null != o[y].postScriptName) return o[y];
      for (var y in o) {
        i = y;
        break;
      }
      return console.debug("returning name table with languageID " + o[i]._lang), o[i];
    }, e["OS/2"] = {}, e["OS/2"].parse = function(r2, t2, a2) {
      var n = e._bin.readUshort(r2, t2);
      t2 += 2;
      var o = {};
      if (0 == n) e["OS/2"].version0(r2, t2, o);
      else if (1 == n) e["OS/2"].version1(r2, t2, o);
      else if (2 == n || 3 == n || 4 == n) e["OS/2"].version2(r2, t2, o);
      else {
        if (5 != n) throw "unknown OS/2 table version: " + n;
        e["OS/2"].version5(r2, t2, o);
      }
      return o;
    }, e["OS/2"].version0 = function(r2, t2, a2) {
      var n = e._bin;
      return a2.xAvgCharWidth = n.readShort(r2, t2), t2 += 2, a2.usWeightClass = n.readUshort(r2, t2), t2 += 2, a2.usWidthClass = n.readUshort(r2, t2), t2 += 2, a2.fsType = n.readUshort(r2, t2), t2 += 2, a2.ySubscriptXSize = n.readShort(r2, t2), t2 += 2, a2.ySubscriptYSize = n.readShort(r2, t2), t2 += 2, a2.ySubscriptXOffset = n.readShort(r2, t2), t2 += 2, a2.ySubscriptYOffset = n.readShort(r2, t2), t2 += 2, a2.ySuperscriptXSize = n.readShort(r2, t2), t2 += 2, a2.ySuperscriptYSize = n.readShort(r2, t2), t2 += 2, a2.ySuperscriptXOffset = n.readShort(r2, t2), t2 += 2, a2.ySuperscriptYOffset = n.readShort(r2, t2), t2 += 2, a2.yStrikeoutSize = n.readShort(r2, t2), t2 += 2, a2.yStrikeoutPosition = n.readShort(r2, t2), t2 += 2, a2.sFamilyClass = n.readShort(r2, t2), t2 += 2, a2.panose = n.readBytes(r2, t2, 10), t2 += 10, a2.ulUnicodeRange1 = n.readUint(r2, t2), t2 += 4, a2.ulUnicodeRange2 = n.readUint(r2, t2), t2 += 4, a2.ulUnicodeRange3 = n.readUint(r2, t2), t2 += 4, a2.ulUnicodeRange4 = n.readUint(r2, t2), t2 += 4, a2.achVendID = [n.readInt8(r2, t2), n.readInt8(r2, t2 + 1), n.readInt8(r2, t2 + 2), n.readInt8(r2, t2 + 3)], t2 += 4, a2.fsSelection = n.readUshort(r2, t2), t2 += 2, a2.usFirstCharIndex = n.readUshort(r2, t2), t2 += 2, a2.usLastCharIndex = n.readUshort(r2, t2), t2 += 2, a2.sTypoAscender = n.readShort(r2, t2), t2 += 2, a2.sTypoDescender = n.readShort(r2, t2), t2 += 2, a2.sTypoLineGap = n.readShort(r2, t2), t2 += 2, a2.usWinAscent = n.readUshort(r2, t2), t2 += 2, a2.usWinDescent = n.readUshort(r2, t2), t2 += 2;
    }, e["OS/2"].version1 = function(r2, t2, a2) {
      var n = e._bin;
      return t2 = e["OS/2"].version0(r2, t2, a2), a2.ulCodePageRange1 = n.readUint(r2, t2), t2 += 4, a2.ulCodePageRange2 = n.readUint(r2, t2), t2 += 4;
    }, e["OS/2"].version2 = function(r2, t2, a2) {
      var n = e._bin;
      return t2 = e["OS/2"].version1(r2, t2, a2), a2.sxHeight = n.readShort(r2, t2), t2 += 2, a2.sCapHeight = n.readShort(r2, t2), t2 += 2, a2.usDefault = n.readUshort(r2, t2), t2 += 2, a2.usBreak = n.readUshort(r2, t2), t2 += 2, a2.usMaxContext = n.readUshort(r2, t2), t2 += 2;
    }, e["OS/2"].version5 = function(r2, t2, a2) {
      var n = e._bin;
      return t2 = e["OS/2"].version2(r2, t2, a2), a2.usLowerOpticalPointSize = n.readUshort(r2, t2), t2 += 2, a2.usUpperOpticalPointSize = n.readUshort(r2, t2), t2 += 2;
    }, e.post = {}, e.post.parse = function(r2, t2, a2) {
      var n = e._bin, o = {};
      return o.version = n.readFixed(r2, t2), t2 += 4, o.italicAngle = n.readFixed(r2, t2), t2 += 4, o.underlinePosition = n.readShort(r2, t2), t2 += 2, o.underlineThickness = n.readShort(r2, t2), t2 += 2, o;
    }, null == e && (e = {}), null == e.U && (e.U = {}), e.U.codeToGlyph = function(r2, e2) {
      var t2 = r2.cmap, a2 = -1;
      if (null != t2.p0e4 ? a2 = t2.p0e4 : null != t2.p3e1 ? a2 = t2.p3e1 : null != t2.p1e0 ? a2 = t2.p1e0 : null != t2.p0e3 && (a2 = t2.p0e3), -1 == a2) throw "no familiar platform and encoding!";
      var n = t2.tables[a2];
      if (0 == n.format) return e2 >= n.map.length ? 0 : n.map[e2];
      if (4 == n.format) {
        for (var o = -1, s = 0; s < n.endCount.length; s++) if (e2 <= n.endCount[s]) {
          o = s;
          break;
        }
        if (-1 == o) return 0;
        if (n.startCount[o] > e2) return 0;
        return 65535 & (0 != n.idRangeOffset[o] ? n.glyphIdArray[e2 - n.startCount[o] + (n.idRangeOffset[o] >> 1) - (n.idRangeOffset.length - o)] : e2 + n.idDelta[o]);
      }
      if (12 == n.format) {
        if (e2 > n.groups[n.groups.length - 1][1]) return 0;
        for (s = 0; s < n.groups.length; s++) {
          var i = n.groups[s];
          if (i[0] <= e2 && e2 <= i[1]) return i[2] + (e2 - i[0]);
        }
        return 0;
      }
      throw "unknown cmap table format " + n.format;
    }, e.U.glyphToPath = function(r2, t2) {
      var a2 = { cmds: [], crds: [] };
      if (r2.SVG && r2.SVG.entries[t2]) {
        var n = r2.SVG.entries[t2];
        return null == n ? a2 : ("string" == typeof n && (n = e.SVG.toPath(n), r2.SVG.entries[t2] = n), n);
      }
      if (r2.CFF) {
        var o = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: false, width: r2.CFF.Private ? r2.CFF.Private.defaultWidthX : 0, open: false }, s = r2.CFF, i = r2.CFF.Private;
        if (s.ROS) {
          for (var h = 0; s.FDSelect[h + 2] <= t2; ) h += 2;
          i = s.FDArray[s.FDSelect[h + 1]].Private;
        }
        e.U._drawCFF(r2.CFF.CharStrings[t2], o, s, i, a2);
      } else r2.glyf && e.U._drawGlyf(t2, r2, a2);
      return a2;
    }, e.U._drawGlyf = function(r2, t2, a2) {
      var n = t2.glyf[r2];
      null == n && (n = t2.glyf[r2] = e.glyf._parseGlyf(t2, r2)), null != n && (n.noc > -1 ? e.U._simpleGlyph(n, a2) : e.U._compoGlyph(n, t2, a2));
    }, e.U._simpleGlyph = function(r2, t2) {
      for (var a2 = 0; a2 < r2.noc; a2++) {
        for (var n = 0 == a2 ? 0 : r2.endPts[a2 - 1] + 1, o = r2.endPts[a2], s = n; s <= o; s++) {
          var i = s == n ? o : s - 1, h = s == o ? n : s + 1, d = 1 & r2.flags[s], f = 1 & r2.flags[i], u = 1 & r2.flags[h], l = r2.xs[s], v = r2.ys[s];
          if (s == n) if (d) {
            if (!f) {
              e.U.P.moveTo(t2, l, v);
              continue;
            }
            e.U.P.moveTo(t2, r2.xs[i], r2.ys[i]);
          } else f ? e.U.P.moveTo(t2, r2.xs[i], r2.ys[i]) : e.U.P.moveTo(t2, (r2.xs[i] + l) / 2, (r2.ys[i] + v) / 2);
          d ? f && e.U.P.lineTo(t2, l, v) : u ? e.U.P.qcurveTo(t2, l, v, r2.xs[h], r2.ys[h]) : e.U.P.qcurveTo(t2, l, v, (l + r2.xs[h]) / 2, (v + r2.ys[h]) / 2);
        }
        e.U.P.closePath(t2);
      }
    }, e.U._compoGlyph = function(r2, t2, a2) {
      for (var n = 0; n < r2.parts.length; n++) {
        var o = { cmds: [], crds: [] }, s = r2.parts[n];
        e.U._drawGlyf(s.glyphIndex, t2, o);
        for (var i = s.m, h = 0; h < o.crds.length; h += 2) {
          var d = o.crds[h], f = o.crds[h + 1];
          a2.crds.push(d * i.a + f * i.b + i.tx), a2.crds.push(d * i.c + f * i.d + i.ty);
        }
        for (h = 0; h < o.cmds.length; h++) a2.cmds.push(o.cmds[h]);
      }
    }, e.U._getGlyphClass = function(r2, t2) {
      var a2 = e._lctf.getInterval(t2, r2);
      return -1 == a2 ? 0 : t2[a2 + 2];
    }, e.U._applySubs = function(r2, t2, a2, n) {
      for (var o = r2.length - t2 - 1, s = 0; s < a2.tabs.length; s++) if (null != a2.tabs[s]) {
        var i, h = a2.tabs[s];
        if (!h.coverage || -1 != (i = e._lctf.coverageIndex(h.coverage, r2[t2]))) {
          if (1 == a2.ltype) r2[t2], 1 == h.fmt ? r2[t2] = r2[t2] + h.delta : r2[t2] = h.newg[i];
          else if (4 == a2.ltype) for (var d = h.vals[i], f = 0; f < d.length; f++) {
            var u = d[f], l = u.chain.length;
            if (!(l > o)) {
              for (var v = true, c = 0, p = 0; p < l; p++) {
                for (; -1 == r2[t2 + c + (1 + p)]; ) c++;
                u.chain[p] != r2[t2 + c + (1 + p)] && (v = false);
              }
              if (v) {
                r2[t2] = u.nglyph;
                for (p = 0; p < l + c; p++) r2[t2 + p + 1] = -1;
                break;
              }
            }
          }
          else if (5 == a2.ltype && 2 == h.fmt) for (var U = e._lctf.getInterval(h.cDef, r2[t2]), g = h.cDef[U + 2], S = h.scset[g], m = 0; m < S.length; m++) {
            var b = S[m], y = b.input;
            if (!(y.length > o)) {
              for (v = true, p = 0; p < y.length; p++) {
                var F = e._lctf.getInterval(h.cDef, r2[t2 + 1 + p]);
                if (-1 == U && h.cDef[F + 2] != y[p]) {
                  v = false;
                  break;
                }
              }
              if (v) {
                var C = b.substLookupRecords;
                for (f = 0; f < C.length; f += 2) C[f], C[f + 1];
              }
            }
          }
          else if (6 == a2.ltype && 3 == h.fmt) {
            if (!e.U._glsCovered(r2, h.backCvg, t2 - h.backCvg.length)) continue;
            if (!e.U._glsCovered(r2, h.inptCvg, t2)) continue;
            if (!e.U._glsCovered(r2, h.ahedCvg, t2 + h.inptCvg.length)) continue;
            var _ = h.lookupRec;
            for (m = 0; m < _.length; m += 2) {
              U = _[m];
              var P = n[_[m + 1]];
              e.U._applySubs(r2, t2 + U, P, n);
            }
          }
        }
      }
    }, e.U._glsCovered = function(r2, t2, a2) {
      for (var n = 0; n < t2.length; n++) {
        if (-1 == e._lctf.coverageIndex(t2[n], r2[a2 + n])) return false;
      }
      return true;
    }, e.U.glyphsToPath = function(r2, t2, a2) {
      for (var n = { cmds: [], crds: [] }, o = 0, s = 0; s < t2.length; s++) {
        var i = t2[s];
        if (-1 != i) {
          for (var h = s < t2.length - 1 && -1 != t2[s + 1] ? t2[s + 1] : 0, d = e.U.glyphToPath(r2, i), f = 0; f < d.crds.length; f += 2) n.crds.push(d.crds[f] + o), n.crds.push(d.crds[f + 1]);
          a2 && n.cmds.push(a2);
          for (f = 0; f < d.cmds.length; f++) n.cmds.push(d.cmds[f]);
          a2 && n.cmds.push("X"), o += r2.hmtx.aWidth[i], s < t2.length - 1 && (o += e.U.getPairAdjustment(r2, i, h));
        }
      }
      return n;
    }, e.U.P = {}, e.U.P.moveTo = function(r2, e2, t2) {
      r2.cmds.push("M"), r2.crds.push(e2, t2);
    }, e.U.P.lineTo = function(r2, e2, t2) {
      r2.cmds.push("L"), r2.crds.push(e2, t2);
    }, e.U.P.curveTo = function(r2, e2, t2, a2, n, o, s) {
      r2.cmds.push("C"), r2.crds.push(e2, t2, a2, n, o, s);
    }, e.U.P.qcurveTo = function(r2, e2, t2, a2, n) {
      r2.cmds.push("Q"), r2.crds.push(e2, t2, a2, n);
    }, e.U.P.closePath = function(r2) {
      r2.cmds.push("Z");
    }, e.U._drawCFF = function(r2, t2, a2, n, o) {
      for (var s = t2.stack, i = t2.nStems, h = t2.haveWidth, d = t2.width, f = t2.open, u = 0, l = t2.x, v = t2.y, c = 0, p = 0, U = 0, g = 0, S = 0, m = 0, b = 0, y = 0, F = 0, C = 0, _ = { val: 0, size: 0 }; u < r2.length; ) {
        e.CFF.getCharString(r2, u, _);
        var P = _.val;
        if (u += _.size, "o1" == P || "o18" == P) s.length % 2 != 0 && !h && (d = s.shift() + n.nominalWidthX), i += s.length >> 1, s.length = 0, h = true;
        else if ("o3" == P || "o23" == P) {
          s.length % 2 != 0 && !h && (d = s.shift() + n.nominalWidthX), i += s.length >> 1, s.length = 0, h = true;
        } else if ("o4" == P) s.length > 1 && !h && (d = s.shift() + n.nominalWidthX, h = true), f && e.U.P.closePath(o), v += s.pop(), e.U.P.moveTo(o, l, v), f = true;
        else if ("o5" == P) for (; s.length > 0; ) l += s.shift(), v += s.shift(), e.U.P.lineTo(o, l, v);
        else if ("o6" == P || "o7" == P) for (var x = s.length, I = "o6" == P, w = 0; w < x; w++) {
          var k = s.shift();
          I ? l += k : v += k, I = !I, e.U.P.lineTo(o, l, v);
        }
        else if ("o8" == P || "o24" == P) {
          x = s.length;
          for (var G = 0; G + 6 <= x; ) c = l + s.shift(), p = v + s.shift(), U = c + s.shift(), g = p + s.shift(), l = U + s.shift(), v = g + s.shift(), e.U.P.curveTo(o, c, p, U, g, l, v), G += 6;
          "o24" == P && (l += s.shift(), v += s.shift(), e.U.P.lineTo(o, l, v));
        } else {
          if ("o11" == P) break;
          if ("o1234" == P || "o1235" == P || "o1236" == P || "o1237" == P) "o1234" == P && (p = v, U = (c = l + s.shift()) + s.shift(), C = g = p + s.shift(), m = g, y = v, l = (b = (S = (F = U + s.shift()) + s.shift()) + s.shift()) + s.shift(), e.U.P.curveTo(o, c, p, U, g, F, C), e.U.P.curveTo(o, S, m, b, y, l, v)), "o1235" == P && (c = l + s.shift(), p = v + s.shift(), U = c + s.shift(), g = p + s.shift(), F = U + s.shift(), C = g + s.shift(), S = F + s.shift(), m = C + s.shift(), b = S + s.shift(), y = m + s.shift(), l = b + s.shift(), v = y + s.shift(), s.shift(), e.U.P.curveTo(o, c, p, U, g, F, C), e.U.P.curveTo(o, S, m, b, y, l, v)), "o1236" == P && (c = l + s.shift(), p = v + s.shift(), U = c + s.shift(), C = g = p + s.shift(), m = g, b = (S = (F = U + s.shift()) + s.shift()) + s.shift(), y = m + s.shift(), l = b + s.shift(), e.U.P.curveTo(o, c, p, U, g, F, C), e.U.P.curveTo(o, S, m, b, y, l, v)), "o1237" == P && (c = l + s.shift(), p = v + s.shift(), U = c + s.shift(), g = p + s.shift(), F = U + s.shift(), C = g + s.shift(), S = F + s.shift(), m = C + s.shift(), b = S + s.shift(), y = m + s.shift(), Math.abs(b - l) > Math.abs(y - v) ? l = b + s.shift() : v = y + s.shift(), e.U.P.curveTo(o, c, p, U, g, F, C), e.U.P.curveTo(o, S, m, b, y, l, v));
          else if ("o14" == P) {
            if (s.length > 0 && !h && (d = s.shift() + a2.nominalWidthX, h = true), 4 == s.length) {
              var O = s.shift(), T = s.shift(), D = s.shift(), B = s.shift(), A = e.CFF.glyphBySE(a2, D), R = e.CFF.glyphBySE(a2, B);
              e.U._drawCFF(a2.CharStrings[A], t2, a2, n, o), t2.x = O, t2.y = T, e.U._drawCFF(a2.CharStrings[R], t2, a2, n, o);
            }
            f && (e.U.P.closePath(o), f = false);
          } else if ("o19" == P || "o20" == P) {
            s.length % 2 != 0 && !h && (d = s.shift() + n.nominalWidthX), i += s.length >> 1, s.length = 0, h = true, u += i + 7 >> 3;
          } else if ("o21" == P) s.length > 2 && !h && (d = s.shift() + n.nominalWidthX, h = true), v += s.pop(), l += s.pop(), f && e.U.P.closePath(o), e.U.P.moveTo(o, l, v), f = true;
          else if ("o22" == P) s.length > 1 && !h && (d = s.shift() + n.nominalWidthX, h = true), l += s.pop(), f && e.U.P.closePath(o), e.U.P.moveTo(o, l, v), f = true;
          else if ("o25" == P) {
            for (; s.length > 6; ) l += s.shift(), v += s.shift(), e.U.P.lineTo(o, l, v);
            c = l + s.shift(), p = v + s.shift(), U = c + s.shift(), g = p + s.shift(), l = U + s.shift(), v = g + s.shift(), e.U.P.curveTo(o, c, p, U, g, l, v);
          } else if ("o26" == P) for (s.length % 2 && (l += s.shift()); s.length > 0; ) c = l, p = v + s.shift(), l = U = c + s.shift(), v = (g = p + s.shift()) + s.shift(), e.U.P.curveTo(o, c, p, U, g, l, v);
          else if ("o27" == P) for (s.length % 2 && (v += s.shift()); s.length > 0; ) p = v, U = (c = l + s.shift()) + s.shift(), g = p + s.shift(), l = U + s.shift(), v = g, e.U.P.curveTo(o, c, p, U, g, l, v);
          else if ("o10" == P || "o29" == P) {
            var L = "o10" == P ? n : a2;
            if (0 == s.length) console.debug("error: empty stack");
            else {
              var W = s.pop(), M = L.Subrs[W + L.Bias];
              t2.x = l, t2.y = v, t2.nStems = i, t2.haveWidth = h, t2.width = d, t2.open = f, e.U._drawCFF(M, t2, a2, n, o), l = t2.x, v = t2.y, i = t2.nStems, h = t2.haveWidth, d = t2.width, f = t2.open;
            }
          } else if ("o30" == P || "o31" == P) {
            var V = s.length, E = (G = 0, "o31" == P);
            for (G += V - (x = -3 & V); G < x; ) E ? (p = v, U = (c = l + s.shift()) + s.shift(), v = (g = p + s.shift()) + s.shift(), x - G == 5 ? (l = U + s.shift(), G++) : l = U, E = false) : (c = l, p = v + s.shift(), U = c + s.shift(), g = p + s.shift(), l = U + s.shift(), x - G == 5 ? (v = g + s.shift(), G++) : v = g, E = true), e.U.P.curveTo(o, c, p, U, g, l, v), G += 4;
          } else {
            if ("o" == (P + "").charAt(0)) throw console.debug("Unknown operation: " + P, r2), P;
            s.push(P);
          }
        }
      }
      t2.x = l, t2.y = v, t2.nStems = i, t2.haveWidth = h, t2.width = d, t2.open = f;
    };
    var t = e, a = { Typr: t };
    return r.Typr = t, r.default = a, Object.defineProperty(r, "__esModule", { value: true }), r;
  })({}).Typr;
}
function woff2otfFactory() {
  return (function(r) {
    var e = Uint8Array, n = Uint16Array, t = Uint32Array, a = new e([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]), i = new e([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]), o = new e([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), f = function(r2, e2) {
      for (var a2 = new n(31), i2 = 0; i2 < 31; ++i2) a2[i2] = e2 += 1 << r2[i2 - 1];
      var o2 = new t(a2[30]);
      for (i2 = 1; i2 < 30; ++i2) for (var f2 = a2[i2]; f2 < a2[i2 + 1]; ++f2) o2[f2] = f2 - a2[i2] << 5 | i2;
      return [a2, o2];
    }, u = f(a, 2), v = u[0], s = u[1];
    v[28] = 258, s[258] = 28;
    for (var l = f(i, 0)[0], c = new n(32768), g = 0; g < 32768; ++g) {
      var h = (43690 & g) >>> 1 | (21845 & g) << 1;
      h = (61680 & (h = (52428 & h) >>> 2 | (13107 & h) << 2)) >>> 4 | (3855 & h) << 4, c[g] = ((65280 & h) >>> 8 | (255 & h) << 8) >>> 1;
    }
    var w = function(r2, e2, t2) {
      for (var a2 = r2.length, i2 = 0, o2 = new n(e2); i2 < a2; ++i2) ++o2[r2[i2] - 1];
      var f2, u2 = new n(e2);
      for (i2 = 0; i2 < e2; ++i2) u2[i2] = u2[i2 - 1] + o2[i2 - 1] << 1;
      {
        f2 = new n(1 << e2);
        var v2 = 15 - e2;
        for (i2 = 0; i2 < a2; ++i2) if (r2[i2]) for (var s2 = i2 << 4 | r2[i2], l2 = e2 - r2[i2], g2 = u2[r2[i2] - 1]++ << l2, h2 = g2 | (1 << l2) - 1; g2 <= h2; ++g2) f2[c[g2] >>> v2] = s2;
      }
      return f2;
    }, d = new e(288);
    for (g = 0; g < 144; ++g) d[g] = 8;
    for (g = 144; g < 256; ++g) d[g] = 9;
    for (g = 256; g < 280; ++g) d[g] = 7;
    for (g = 280; g < 288; ++g) d[g] = 8;
    var m = new e(32);
    for (g = 0; g < 32; ++g) m[g] = 5;
    var b = w(d, 9), p = w(m, 5), y = function(r2) {
      for (var e2 = r2[0], n2 = 1; n2 < r2.length; ++n2) r2[n2] > e2 && (e2 = r2[n2]);
      return e2;
    }, L = function(r2, e2, n2) {
      var t2 = e2 / 8 | 0;
      return (r2[t2] | r2[t2 + 1] << 8) >> (7 & e2) & n2;
    }, U = function(r2, e2) {
      var n2 = e2 / 8 | 0;
      return (r2[n2] | r2[n2 + 1] << 8 | r2[n2 + 2] << 16) >> (7 & e2);
    }, k = ["unexpected EOF", "invalid block type", "invalid length/literal", "invalid distance", "stream finished", "no stream handler", , "no callback", "invalid UTF-8 data", "extra field too long", "date not in range 1980-2099", "filename too long", "stream finishing", "invalid zip data"], T = function(r2, e2, n2) {
      var t2 = new Error(e2 || k[r2]);
      if (t2.code = r2, Error.captureStackTrace && Error.captureStackTrace(t2, T), !n2) throw t2;
      return t2;
    }, O = function(r2, f2, u2) {
      var s2 = r2.length;
      if (!s2 || u2 && !u2.l && s2 < 5) return f2 || new e(0);
      var c2 = !f2 || u2, g2 = !u2 || u2.i;
      u2 || (u2 = {}), f2 || (f2 = new e(3 * s2));
      var h2, d2 = function(r3) {
        var n2 = f2.length;
        if (r3 > n2) {
          var t2 = new e(Math.max(2 * n2, r3));
          t2.set(f2), f2 = t2;
        }
      }, m2 = u2.f || 0, k2 = u2.p || 0, O2 = u2.b || 0, A2 = u2.l, x2 = u2.d, E = u2.m, D = u2.n, M = 8 * s2;
      do {
        if (!A2) {
          u2.f = m2 = L(r2, k2, 1);
          var S = L(r2, k2 + 1, 3);
          if (k2 += 3, !S) {
            var V = r2[(I = ((h2 = k2) / 8 | 0) + (7 & h2 && 1) + 4) - 4] | r2[I - 3] << 8, _ = I + V;
            if (_ > s2) {
              g2 && T(0);
              break;
            }
            c2 && d2(O2 + V), f2.set(r2.subarray(I, _), O2), u2.b = O2 += V, u2.p = k2 = 8 * _;
            continue;
          }
          if (1 == S) A2 = b, x2 = p, E = 9, D = 5;
          else if (2 == S) {
            var j = L(r2, k2, 31) + 257, z = L(r2, k2 + 10, 15) + 4, C = j + L(r2, k2 + 5, 31) + 1;
            k2 += 14;
            for (var F = new e(C), P = new e(19), q = 0; q < z; ++q) P[o[q]] = L(r2, k2 + 3 * q, 7);
            k2 += 3 * z;
            var B = y(P), G = (1 << B) - 1, H = w(P, B);
            for (q = 0; q < C; ) {
              var I, J = H[L(r2, k2, G)];
              if (k2 += 15 & J, (I = J >>> 4) < 16) F[q++] = I;
              else {
                var K = 0, N = 0;
                for (16 == I ? (N = 3 + L(r2, k2, 3), k2 += 2, K = F[q - 1]) : 17 == I ? (N = 3 + L(r2, k2, 7), k2 += 3) : 18 == I && (N = 11 + L(r2, k2, 127), k2 += 7); N--; ) F[q++] = K;
              }
            }
            var Q = F.subarray(0, j), R = F.subarray(j);
            E = y(Q), D = y(R), A2 = w(Q, E), x2 = w(R, D);
          } else T(1);
          if (k2 > M) {
            g2 && T(0);
            break;
          }
        }
        c2 && d2(O2 + 131072);
        for (var W = (1 << E) - 1, X = (1 << D) - 1, Y = k2; ; Y = k2) {
          var Z = (K = A2[U(r2, k2) & W]) >>> 4;
          if ((k2 += 15 & K) > M) {
            g2 && T(0);
            break;
          }
          if (K || T(2), Z < 256) f2[O2++] = Z;
          else {
            if (256 == Z) {
              Y = k2, A2 = null;
              break;
            }
            var $ = Z - 254;
            if (Z > 264) {
              var rr = a[q = Z - 257];
              $ = L(r2, k2, (1 << rr) - 1) + v[q], k2 += rr;
            }
            var er = x2[U(r2, k2) & X], nr = er >>> 4;
            er || T(3), k2 += 15 & er;
            R = l[nr];
            if (nr > 3) {
              rr = i[nr];
              R += U(r2, k2) & (1 << rr) - 1, k2 += rr;
            }
            if (k2 > M) {
              g2 && T(0);
              break;
            }
            c2 && d2(O2 + 131072);
            for (var tr = O2 + $; O2 < tr; O2 += 4) f2[O2] = f2[O2 - R], f2[O2 + 1] = f2[O2 + 1 - R], f2[O2 + 2] = f2[O2 + 2 - R], f2[O2 + 3] = f2[O2 + 3 - R];
            O2 = tr;
          }
        }
        u2.l = A2, u2.p = Y, u2.b = O2, A2 && (m2 = 1, u2.m = E, u2.d = x2, u2.n = D);
      } while (!m2);
      return O2 == f2.length ? f2 : (function(r3, a2, i2) {
        (null == i2 || i2 > r3.length) && (i2 = r3.length);
        var o2 = new (r3 instanceof n ? n : r3 instanceof t ? t : e)(i2 - a2);
        return o2.set(r3.subarray(a2, i2)), o2;
      })(f2, 0, O2);
    }, A = new e(0);
    var x = "undefined" != typeof TextDecoder && new TextDecoder();
    try {
      x.decode(A, { stream: true }), 1;
    } catch (r2) {
    }
    return r.convert_streams = function(r2) {
      var e2 = new DataView(r2), n2 = 0;
      function t2() {
        var r3 = e2.getUint16(n2);
        return n2 += 2, r3;
      }
      function a2() {
        var r3 = e2.getUint32(n2);
        return n2 += 4, r3;
      }
      function i2(r3) {
        m2.setUint16(b2, r3), b2 += 2;
      }
      function o2(r3) {
        m2.setUint32(b2, r3), b2 += 4;
      }
      for (var f2 = { signature: a2(), flavor: a2(), length: a2(), numTables: t2(), reserved: t2(), totalSfntSize: a2(), majorVersion: t2(), minorVersion: t2(), metaOffset: a2(), metaLength: a2(), metaOrigLength: a2(), privOffset: a2(), privLength: a2() }, u2 = 0; Math.pow(2, u2) <= f2.numTables; ) u2++;
      u2--;
      for (var v2 = 16 * Math.pow(2, u2), s2 = 16 * f2.numTables - v2, l2 = 12, c2 = [], g2 = 0; g2 < f2.numTables; g2++) c2.push({ tag: a2(), offset: a2(), compLength: a2(), origLength: a2(), origChecksum: a2() }), l2 += 16;
      var h2, w2 = new Uint8Array(12 + 16 * c2.length + c2.reduce((function(r3, e3) {
        return r3 + e3.origLength + 4;
      }), 0)), d2 = w2.buffer, m2 = new DataView(d2), b2 = 0;
      return o2(f2.flavor), i2(f2.numTables), i2(v2), i2(u2), i2(s2), c2.forEach((function(r3) {
        o2(r3.tag), o2(r3.origChecksum), o2(l2), o2(r3.origLength), r3.outOffset = l2, (l2 += r3.origLength) % 4 != 0 && (l2 += 4 - l2 % 4);
      })), c2.forEach((function(e3) {
        var n3, t3 = r2.slice(e3.offset, e3.offset + e3.compLength);
        if (e3.compLength != e3.origLength) {
          var a3 = new Uint8Array(e3.origLength);
          n3 = new Uint8Array(t3, 2), O(n3, a3);
        } else a3 = new Uint8Array(t3);
        w2.set(a3, e3.outOffset);
        var i3 = 0;
        (l2 = e3.outOffset + e3.origLength) % 4 != 0 && (i3 = 4 - l2 % 4), w2.set(new Uint8Array(i3).buffer, e3.outOffset + e3.origLength), h2 = l2 + i3;
      })), d2.slice(0, h2);
    }, Object.defineProperty(r, "__esModule", { value: true }), r;
  })({}).convert_streams;
}
function parserFactory(Typr, woff2otf) {
  const cmdArgLengths = {
    M: 2,
    L: 2,
    Q: 4,
    C: 6,
    Z: 0
  };
  const joiningTypeRawData = { "C": "18g,ca,368,1kz", "D": "17k,6,2,2+4,5+c,2+6,2+1,10+1,9+f,j+11,2+1,a,2,2+1,15+2,3,j+2,6+3,2+8,2,2,2+1,w+a,4+e,3+3,2,3+2,3+5,23+w,2f+4,3,2+9,2,b,2+3,3,1k+9,6+1,3+1,2+2,2+d,30g,p+y,1,1+1g,f+x,2,sd2+1d,jf3+4,f+3,2+4,2+2,b+3,42,2,4+2,2+1,2,3,t+1,9f+w,2,el+2,2+g,d+2,2l,2+1,5,3+1,2+1,2,3,6,16wm+1v", "R": "17m+3,2,2,6+3,m,15+2,2+2,h+h,13,3+8,2,2,3+1,2,p+1,x,5+4,5,a,2,2,3,u,c+2,g+1,5,2+1,4+1,5j,6+1,2,b,2+2,f,2+1,1s+2,2,3+1,7,1ez0,2,2+1,4+4,b,4,3,b,42,2+2,4,3,2+1,2,o+3,ae,ep,x,2o+2,3+1,3,5+1,6", "L": "x9u,jff,a,fd,jv", "T": "4t,gj+33,7o+4,1+1,7c+18,2,2+1,2+1,2,21+a,2,1b+k,h,2u+6,3+5,3+1,2+3,y,2,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,3,7,6+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+d,1,1+1,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,ek,3+1,r+4,1e+4,6+5,2p+c,1+3,1,1+2,1+b,2db+2,3y,2p+v,ff+3,30+1,n9x,1+2,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,5s,6y+2,ea,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+9,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2,2b+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,470+8,at4+4,1o+6,t5,1s+3,2a,f5l+1,2+3,43o+2,a+7,1+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,1,gzau,v+2n,3l+6n" };
  const JT_LEFT = 1, JT_RIGHT = 2, JT_DUAL = 4, JT_TRANSPARENT = 8, JT_JOIN_CAUSING = 16, JT_NON_JOINING = 32;
  let joiningTypeMap;
  function getCharJoiningType(ch) {
    if (!joiningTypeMap) {
      const m = {
        R: JT_RIGHT,
        L: JT_LEFT,
        D: JT_DUAL,
        C: JT_JOIN_CAUSING,
        U: JT_NON_JOINING,
        T: JT_TRANSPARENT
      };
      joiningTypeMap = /* @__PURE__ */ new Map();
      for (let type in joiningTypeRawData) {
        let lastCode = 0;
        joiningTypeRawData[type].split(",").forEach((range) => {
          let [skip, step] = range.split("+");
          skip = parseInt(skip, 36);
          step = step ? parseInt(step, 36) : 0;
          joiningTypeMap.set(lastCode += skip, m[type]);
          for (let i = step; i--; ) {
            joiningTypeMap.set(++lastCode, m[type]);
          }
        });
      }
    }
    return joiningTypeMap.get(ch) || JT_NON_JOINING;
  }
  const ISOL = 1, INIT = 2, FINA = 3, MEDI = 4;
  const formsToFeatures = [null, "isol", "init", "fina", "medi"];
  function detectJoiningForms(str) {
    const joiningForms = new Uint8Array(str.length);
    let prevJoiningType = JT_NON_JOINING;
    let prevForm = ISOL;
    let prevIndex = -1;
    for (let i = 0; i < str.length; i++) {
      const code = str.codePointAt(i);
      let joiningType = getCharJoiningType(code) | 0;
      let form = ISOL;
      if (joiningType & JT_TRANSPARENT) {
        continue;
      }
      if (prevJoiningType & (JT_LEFT | JT_DUAL | JT_JOIN_CAUSING)) {
        if (joiningType & (JT_RIGHT | JT_DUAL | JT_JOIN_CAUSING)) {
          form = FINA;
          if (prevForm === ISOL || prevForm === FINA) {
            joiningForms[prevIndex]++;
          }
        } else if (joiningType & (JT_LEFT | JT_NON_JOINING)) {
          if (prevForm === INIT || prevForm === MEDI) {
            joiningForms[prevIndex]--;
          }
        }
      } else if (prevJoiningType & (JT_RIGHT | JT_NON_JOINING)) {
        if (prevForm === INIT || prevForm === MEDI) {
          joiningForms[prevIndex]--;
        }
      }
      prevForm = joiningForms[i] = form;
      prevJoiningType = joiningType;
      prevIndex = i;
      if (code > 65535) i++;
    }
    return joiningForms;
  }
  function stringToGlyphs(font, str) {
    const glyphIds = [];
    for (let i = 0; i < str.length; i++) {
      const cc = str.codePointAt(i);
      if (cc > 65535) i++;
      glyphIds.push(Typr.U.codeToGlyph(font, cc));
    }
    const gsub = font["GSUB"];
    if (gsub) {
      const { lookupList, featureList } = gsub;
      let joiningForms;
      const supportedFeatures = /^(rlig|liga|mset|isol|init|fina|medi|half|pres|blws|ccmp)$/;
      const usedLookups = [];
      featureList.forEach((feature) => {
        if (supportedFeatures.test(feature.tag)) {
          for (let ti = 0; ti < feature.tab.length; ti++) {
            if (usedLookups[feature.tab[ti]]) continue;
            usedLookups[feature.tab[ti]] = true;
            const tab = lookupList[feature.tab[ti]];
            const isJoiningFeature = /^(isol|init|fina|medi)$/.test(feature.tag);
            if (isJoiningFeature && !joiningForms) {
              joiningForms = detectJoiningForms(str);
            }
            for (let ci = 0; ci < glyphIds.length; ci++) {
              if (!joiningForms || !isJoiningFeature || formsToFeatures[joiningForms[ci]] === feature.tag) {
                Typr.U._applySubs(glyphIds, ci, tab, lookupList);
              }
            }
          }
        }
      });
    }
    return glyphIds;
  }
  function calcGlyphPositions(font, glyphIds) {
    const positions = new Int16Array(glyphIds.length * 3);
    let glyphIndex = 0;
    for (; glyphIndex < glyphIds.length; glyphIndex++) {
      const glyphId = glyphIds[glyphIndex];
      if (glyphId === -1) continue;
      positions[glyphIndex * 3 + 2] = font.hmtx.aWidth[glyphId];
      const gpos = font.GPOS;
      if (gpos) {
        const llist = gpos.lookupList;
        for (let i = 0; i < llist.length; i++) {
          const lookup = llist[i];
          for (let j = 0; j < lookup.tabs.length; j++) {
            const tab = lookup.tabs[j];
            if (lookup.ltype === 1) {
              const ind = Typr._lctf.coverageIndex(tab.coverage, glyphId);
              if (ind !== -1 && tab.pos) {
                applyValueRecord(tab.pos, glyphIndex);
                break;
              }
            } else if (lookup.ltype === 2) {
              let adj = null;
              let prevGlyphIndex = getPrevGlyphIndex();
              if (prevGlyphIndex !== -1) {
                const coverageIndex = Typr._lctf.coverageIndex(tab.coverage, glyphIds[prevGlyphIndex]);
                if (coverageIndex !== -1) {
                  if (tab.fmt === 1) {
                    const right = tab.pairsets[coverageIndex];
                    for (let k = 0; k < right.length; k++) {
                      if (right[k].gid2 === glyphId) adj = right[k];
                    }
                  } else if (tab.fmt === 2) {
                    const c1 = Typr.U._getGlyphClass(glyphIds[prevGlyphIndex], tab.classDef1);
                    const c2 = Typr.U._getGlyphClass(glyphId, tab.classDef2);
                    adj = tab.matrix[c1][c2];
                  }
                  if (adj) {
                    if (adj.val1) applyValueRecord(adj.val1, prevGlyphIndex);
                    if (adj.val2) applyValueRecord(adj.val2, glyphIndex);
                    break;
                  }
                }
              }
            } else if (lookup.ltype === 4) {
              const markArrIndex = Typr._lctf.coverageIndex(tab.markCoverage, glyphId);
              if (markArrIndex !== -1) {
                const baseGlyphIndex = getPrevGlyphIndex(isBaseGlyph);
                const baseArrIndex = baseGlyphIndex === -1 ? -1 : Typr._lctf.coverageIndex(tab.baseCoverage, glyphIds[baseGlyphIndex]);
                if (baseArrIndex !== -1) {
                  const markRecord = tab.markArray[markArrIndex];
                  const baseAnchor = tab.baseArray[baseArrIndex][markRecord.markClass];
                  positions[glyphIndex * 3] = baseAnchor.x - markRecord.x + positions[baseGlyphIndex * 3] - positions[baseGlyphIndex * 3 + 2];
                  positions[glyphIndex * 3 + 1] = baseAnchor.y - markRecord.y + positions[baseGlyphIndex * 3 + 1];
                  break;
                }
              }
            } else if (lookup.ltype === 6) {
              const mark1ArrIndex = Typr._lctf.coverageIndex(tab.mark1Coverage, glyphId);
              if (mark1ArrIndex !== -1) {
                const prevGlyphIndex = getPrevGlyphIndex();
                if (prevGlyphIndex !== -1) {
                  const prevGlyphId = glyphIds[prevGlyphIndex];
                  if (getGlyphClass(font, prevGlyphId) === 3) {
                    const mark2ArrIndex = Typr._lctf.coverageIndex(tab.mark2Coverage, prevGlyphId);
                    if (mark2ArrIndex !== -1) {
                      const mark1Record = tab.mark1Array[mark1ArrIndex];
                      const mark2Anchor = tab.mark2Array[mark2ArrIndex][mark1Record.markClass];
                      positions[glyphIndex * 3] = mark2Anchor.x - mark1Record.x + positions[prevGlyphIndex * 3] - positions[prevGlyphIndex * 3 + 2];
                      positions[glyphIndex * 3 + 1] = mark2Anchor.y - mark1Record.y + positions[prevGlyphIndex * 3 + 1];
                      break;
                    }
                  }
                }
              }
            }
          }
        }
      } else if (font.kern && !font.cff) {
        const prevGlyphIndex = getPrevGlyphIndex();
        if (prevGlyphIndex !== -1) {
          const ind1 = font.kern.glyph1.indexOf(glyphIds[prevGlyphIndex]);
          if (ind1 !== -1) {
            const ind2 = font.kern.rval[ind1].glyph2.indexOf(glyphId);
            if (ind2 !== -1) {
              positions[prevGlyphIndex * 3 + 2] += font.kern.rval[ind1].vals[ind2];
            }
          }
        }
      }
    }
    return positions;
    function getPrevGlyphIndex(filter) {
      for (let i = glyphIndex - 1; i >= 0; i--) {
        if (glyphIds[i] !== -1 && (!filter || filter(glyphIds[i]))) {
          return i;
        }
      }
      return -1;
    }
    function isBaseGlyph(glyphId) {
      return getGlyphClass(font, glyphId) === 1;
    }
    function applyValueRecord(source, gi) {
      for (let i = 0; i < 3; i++) {
        positions[gi * 3 + i] += source[i] || 0;
      }
    }
  }
  function getGlyphClass(font, glyphId) {
    const classDef = font.GDEF && font.GDEF.glyphClassDef;
    return classDef ? Typr.U._getGlyphClass(glyphId, classDef) : 0;
  }
  function firstNum(...args) {
    for (let i = 0; i < args.length; i++) {
      if (typeof args[i] === "number") {
        return args[i];
      }
    }
  }
  function wrapFontObj(typrFont) {
    const glyphMap = /* @__PURE__ */ Object.create(null);
    const os2 = typrFont["OS/2"];
    const hhea = typrFont.hhea;
    const unitsPerEm = typrFont.head.unitsPerEm;
    const ascender = firstNum(os2 && os2.sTypoAscender, hhea && hhea.ascender, unitsPerEm);
    const fontObj = {
      unitsPerEm,
      ascender,
      descender: firstNum(os2 && os2.sTypoDescender, hhea && hhea.descender, 0),
      capHeight: firstNum(os2 && os2.sCapHeight, ascender),
      xHeight: firstNum(os2 && os2.sxHeight, ascender),
      lineGap: firstNum(os2 && os2.sTypoLineGap, hhea && hhea.lineGap),
      supportsCodePoint(code) {
        return Typr.U.codeToGlyph(typrFont, code) > 0;
      },
      forEachGlyph(text, fontSize, letterSpacing, callback) {
        let penX = 0;
        const fontScale = 1 / fontObj.unitsPerEm * fontSize;
        const glyphIds = stringToGlyphs(typrFont, text);
        let charIndex = 0;
        const positions = calcGlyphPositions(typrFont, glyphIds);
        glyphIds.forEach((glyphId, i) => {
          if (glyphId !== -1) {
            let glyphObj = glyphMap[glyphId];
            if (!glyphObj) {
              const { cmds, crds } = Typr.U.glyphToPath(typrFont, glyphId);
              let path = "";
              let crdsIdx = 0;
              for (let i2 = 0, len = cmds.length; i2 < len; i2++) {
                const numArgs = cmdArgLengths[cmds[i2]];
                path += cmds[i2];
                for (let j = 1; j <= numArgs; j++) {
                  path += (j > 1 ? "," : "") + crds[crdsIdx++];
                }
              }
              let xMin, yMin, xMax, yMax;
              if (crds.length) {
                xMin = yMin = Infinity;
                xMax = yMax = -Infinity;
                for (let i2 = 0, len = crds.length; i2 < len; i2 += 2) {
                  let x = crds[i2];
                  let y = crds[i2 + 1];
                  if (x < xMin) xMin = x;
                  if (y < yMin) yMin = y;
                  if (x > xMax) xMax = x;
                  if (y > yMax) yMax = y;
                }
              } else {
                xMin = xMax = yMin = yMax = 0;
              }
              glyphObj = glyphMap[glyphId] = {
                index: glyphId,
                advanceWidth: typrFont.hmtx.aWidth[glyphId],
                xMin,
                yMin,
                xMax,
                yMax,
                path
              };
            }
            callback.call(
              null,
              glyphObj,
              penX + positions[i * 3] * fontScale,
              positions[i * 3 + 1] * fontScale,
              charIndex
            );
            penX += positions[i * 3 + 2] * fontScale;
            if (letterSpacing) {
              penX += letterSpacing * fontSize;
            }
          }
          charIndex += text.codePointAt(charIndex) > 65535 ? 2 : 1;
        });
        return penX;
      }
    };
    return fontObj;
  }
  return function parse(buffer) {
    const peek = new Uint8Array(buffer, 0, 4);
    const tag = Typr._bin.readASCII(peek, 0, 4);
    if (tag === "wOFF") {
      buffer = woff2otf(buffer);
    } else if (tag === "wOF2") {
      throw new Error("woff2 fonts not supported");
    }
    return wrapFontObj(Typr.parse(buffer)[0]);
  };
}
const workerModule = /* @__PURE__ */ defineWorkerModule({
  name: "Typr Font Parser",
  dependencies: [typrFactory, woff2otfFactory, parserFactory],
  init(typrFactory2, woff2otfFactory2, parserFactory2) {
    const Typr = typrFactory2();
    const woff2otf = woff2otfFactory2();
    return parserFactory2(Typr, woff2otf);
  }
});
function unicodeFontResolverClientFactory() {
  return (function(t) {
    var n = function() {
      this.buckets = /* @__PURE__ */ new Map();
    };
    n.prototype.add = function(t2) {
      var n2 = t2 >> 5;
      this.buckets.set(n2, (this.buckets.get(n2) || 0) | 1 << (31 & t2));
    }, n.prototype.has = function(t2) {
      var n2 = this.buckets.get(t2 >> 5);
      return void 0 !== n2 && 0 != (n2 & 1 << (31 & t2));
    }, n.prototype.serialize = function() {
      var t2 = [];
      return this.buckets.forEach((function(n2, r2) {
        t2.push((+r2).toString(36) + ":" + n2.toString(36));
      })), t2.join(",");
    }, n.prototype.deserialize = function(t2) {
      var n2 = this;
      this.buckets.clear(), t2.split(",").forEach((function(t3) {
        var r2 = t3.split(":");
        n2.buckets.set(parseInt(r2[0], 36), parseInt(r2[1], 36));
      }));
    };
    var r = Math.pow(2, 8), e = r - 1, o = ~e;
    function a(t2) {
      var n2 = (function(t3) {
        return t3 & o;
      })(t2).toString(16), e2 = (function(t3) {
        return (t3 & o) + r - 1;
      })(t2).toString(16);
      return "codepoint-index/plane" + (t2 >> 16) + "/" + n2 + "-" + e2 + ".json";
    }
    function i(t2, n2) {
      var r2 = t2 & e, o2 = n2.codePointAt(r2 / 6 | 0);
      return 0 != ((o2 = (o2 || 48) - 48) & 1 << r2 % 6);
    }
    function u(t2, n2) {
      var r2;
      (r2 = t2, r2.replace(/U\+/gi, "").replace(/^,+|,+$/g, "").split(/,+/).map((function(t3) {
        return t3.split("-").map((function(t4) {
          return parseInt(t4.trim(), 16);
        }));
      }))).forEach((function(t3) {
        var r3 = t3[0], e2 = t3[1];
        void 0 === e2 && (e2 = r3), n2(r3, e2);
      }));
    }
    function c(t2, n2) {
      u(t2, (function(t3, r2) {
        for (var e2 = t3; e2 <= r2; e2++) n2(e2);
      }));
    }
    var s = {}, f = {}, l = /* @__PURE__ */ new WeakMap(), v = "https://cdn.jsdelivr.net/gh/lojjic/unicode-font-resolver@v1.0.1/packages/data";
    function d(t2) {
      var r2 = l.get(t2);
      return r2 || (r2 = new n(), c(t2.ranges, (function(t3) {
        return r2.add(t3);
      })), l.set(t2, r2)), r2;
    }
    var h, p = /* @__PURE__ */ new Map();
    function g(t2, n2, r2) {
      return t2[n2] ? n2 : t2[r2] ? r2 : (function(t3) {
        for (var n3 in t3) return n3;
      })(t2);
    }
    function w(t2, n2) {
      var r2 = n2;
      if (!t2.includes(r2)) {
        r2 = 1 / 0;
        for (var e2 = 0; e2 < t2.length; e2++) Math.abs(t2[e2] - n2) < Math.abs(r2 - n2) && (r2 = t2[e2]);
      }
      return r2;
    }
    function k(t2) {
      return h || (h = /* @__PURE__ */ new Set(), c("9-D,20,85,A0,1680,2000-200A,2028-202F,205F,3000", (function(t3) {
        h.add(t3);
      }))), h.has(t2);
    }
    return t.CodePointSet = n, t.clearCache = function() {
      s = {}, f = {};
    }, t.getFontsForString = function(t2, n2) {
      void 0 === n2 && (n2 = {});
      var r2, e2 = n2.lang;
      void 0 === e2 && (e2 = new RegExp("\\p{Script=Hangul}", "u").test(r2 = t2) ? "ko" : new RegExp("\\p{Script=Hiragana}|\\p{Script=Katakana}", "u").test(r2) ? "ja" : "en");
      var o2 = n2.category;
      void 0 === o2 && (o2 = "sans-serif");
      var u2 = n2.style;
      void 0 === u2 && (u2 = "normal");
      var c2 = n2.weight;
      void 0 === c2 && (c2 = 400);
      var l2 = (n2.dataUrl || v).replace(/\/$/g, ""), h2 = /* @__PURE__ */ new Map(), y = new Uint8Array(t2.length), b = {}, m = {}, A = new Array(t2.length), S = /* @__PURE__ */ new Map(), j = false;
      function M(t3) {
        var n3 = p.get(t3);
        return n3 || (n3 = fetch(l2 + "/" + t3).then((function(t4) {
          if (!t4.ok) throw new Error(t4.statusText);
          return t4.json().then((function(t5) {
            if (!Array.isArray(t5) || 1 !== t5[0]) throw new Error("Incorrect schema version; need 1, got " + t5[0]);
            return t5[1];
          }));
        })).catch((function(n4) {
          if (l2 !== v) return j || (console.error('unicode-font-resolver: Failed loading from dataUrl "' + l2 + '", trying default CDN. ' + n4.message), j = true), l2 = v, p.delete(t3), M(t3);
          throw n4;
        })), p.set(t3, n3)), n3;
      }
      for (var P = function(n3) {
        var r3 = t2.codePointAt(n3), e3 = a(r3);
        A[n3] = e3, s[e3] || S.has(e3) || S.set(e3, M(e3).then((function(t3) {
          s[e3] = t3;
        }))), r3 > 65535 && (n3++, E = n3);
      }, E = 0; E < t2.length; E++) P(E);
      return Promise.all(S.values()).then((function() {
        S.clear();
        for (var n3 = function(n4) {
          var o3 = t2.codePointAt(n4), a2 = null, u3 = s[A[n4]], c3 = void 0;
          for (var l3 in u3) {
            var v2 = m[l3];
            if (void 0 === v2 && (v2 = m[l3] = new RegExp(l3).test(e2 || "en")), v2) {
              for (var d2 in c3 = l3, u3[l3]) if (i(o3, u3[l3][d2])) {
                a2 = d2;
                break;
              }
              break;
            }
          }
          if (!a2) {
            t: for (var h3 in u3) if (h3 !== c3) {
              for (var p2 in u3[h3]) if (i(o3, u3[h3][p2])) {
                a2 = p2;
                break t;
              }
            }
          }
          a2 || (console.debug("No font coverage for U+" + o3.toString(16)), a2 = "latin"), A[n4] = a2, f[a2] || S.has(a2) || S.set(a2, M("font-meta/" + a2 + ".json").then((function(t3) {
            f[a2] = t3;
          }))), o3 > 65535 && (n4++, r3 = n4);
        }, r3 = 0; r3 < t2.length; r3++) n3(r3);
        return Promise.all(S.values());
      })).then((function() {
        for (var n3, r3 = null, e3 = 0; e3 < t2.length; e3++) {
          var a2 = t2.codePointAt(e3);
          if (r3 && (k(a2) || d(r3).has(a2))) y[e3] = y[e3 - 1];
          else {
            r3 = f[A[e3]];
            var i2 = b[r3.id];
            if (!i2) {
              var s2 = r3.typeforms, v2 = g(s2, o2, "sans-serif"), p2 = g(s2[v2], u2, "normal"), m2 = w(null === (n3 = s2[v2]) || void 0 === n3 ? void 0 : n3[p2], c2);
              i2 = b[r3.id] = l2 + "/font-files/" + r3.id + "/" + v2 + "." + p2 + "." + m2 + ".woff";
            }
            var S2 = h2.get(i2);
            null == S2 && (S2 = h2.size, h2.set(i2, S2)), y[e3] = S2;
          }
          a2 > 65535 && (e3++, y[e3] = y[e3 - 1]);
        }
        return { fontUrls: Array.from(h2.keys()), chars: y };
      }));
    }, Object.defineProperty(t, "__esModule", { value: true }), t;
  })({});
}
function createFontResolver(fontParser, unicodeFontResolverClient) {
  const parsedFonts = /* @__PURE__ */ Object.create(null);
  const loadingFonts = /* @__PURE__ */ Object.create(null);
  function doLoadFont(url, callback) {
    const onError = (err) => {
      console.error(`Failure loading font ${url}`, err);
    };
    try {
      const request = new XMLHttpRequest();
      request.open("get", url, true);
      request.responseType = "arraybuffer";
      request.onload = function() {
        if (request.status >= 400) {
          onError(new Error(request.statusText));
        } else if (request.status > 0) {
          try {
            const fontObj = fontParser(request.response);
            fontObj.src = url;
            callback(fontObj);
          } catch (e) {
            onError(e);
          }
        }
      };
      request.onerror = onError;
      request.send();
    } catch (err) {
      onError(err);
    }
  }
  function loadFont(fontUrl, callback) {
    let font = parsedFonts[fontUrl];
    if (font) {
      callback(font);
    } else if (loadingFonts[fontUrl]) {
      loadingFonts[fontUrl].push(callback);
    } else {
      loadingFonts[fontUrl] = [callback];
      doLoadFont(fontUrl, (fontObj) => {
        fontObj.src = fontUrl;
        parsedFonts[fontUrl] = fontObj;
        loadingFonts[fontUrl].forEach((cb) => cb(fontObj));
        delete loadingFonts[fontUrl];
      });
    }
  }
  return function(text, callback, {
    lang,
    fonts: userFonts = [],
    style = "normal",
    weight = "normal",
    unicodeFontsURL
  } = {}) {
    const charResolutions = new Uint8Array(text.length);
    const fontResolutions = [];
    if (!text.length) {
      allDone();
    }
    const fontIndices = /* @__PURE__ */ new Map();
    const fallbackRanges = [];
    if (style !== "italic") style = "normal";
    if (typeof weight !== "number") {
      weight = weight === "bold" ? 700 : 400;
    }
    if (userFonts && !Array.isArray(userFonts)) {
      userFonts = [userFonts];
    }
    userFonts = userFonts.slice().filter((def) => !def.lang || def.lang.test(lang)).reverse();
    if (userFonts.length) {
      const UNKNOWN = 0;
      const RESOLVED = 1;
      const NEEDS_FALLBACK = 2;
      let prevCharResult = UNKNOWN;
      (function resolveUserFonts(startIndex = 0) {
        for (let i = startIndex, iLen = text.length; i < iLen; i++) {
          const codePoint = text.codePointAt(i);
          if (prevCharResult === RESOLVED && fontResolutions[charResolutions[i - 1]].supportsCodePoint(codePoint) || i > 0 && /\s/.test(text[i])) {
            charResolutions[i] = charResolutions[i - 1];
            if (prevCharResult === NEEDS_FALLBACK) {
              fallbackRanges[fallbackRanges.length - 1][1] = i;
            }
          } else {
            for (let j = charResolutions[i], jLen = userFonts.length; j <= jLen; j++) {
              if (j === jLen) {
                const range = prevCharResult === NEEDS_FALLBACK ? fallbackRanges[fallbackRanges.length - 1] : fallbackRanges[fallbackRanges.length] = [i, i];
                range[1] = i;
                prevCharResult = NEEDS_FALLBACK;
              } else {
                charResolutions[i] = j;
                const { src, unicodeRange } = userFonts[j];
                if (!unicodeRange || isCodeInRanges(codePoint, unicodeRange)) {
                  const fontObj = parsedFonts[src];
                  if (!fontObj) {
                    loadFont(src, () => {
                      resolveUserFonts(i);
                    });
                    return;
                  }
                  if (fontObj.supportsCodePoint(codePoint)) {
                    let fontIndex = fontIndices.get(fontObj);
                    if (typeof fontIndex !== "number") {
                      fontIndex = fontResolutions.length;
                      fontResolutions.push(fontObj);
                      fontIndices.set(fontObj, fontIndex);
                    }
                    charResolutions[i] = fontIndex;
                    prevCharResult = RESOLVED;
                    break;
                  }
                }
              }
            }
          }
          if (codePoint > 65535 && i + 1 < iLen) {
            charResolutions[i + 1] = charResolutions[i];
            i++;
            if (prevCharResult === NEEDS_FALLBACK) {
              fallbackRanges[fallbackRanges.length - 1][1] = i;
            }
          }
        }
        resolveFallbacks();
      })();
    } else {
      fallbackRanges.push([0, text.length - 1]);
      resolveFallbacks();
    }
    function resolveFallbacks() {
      if (fallbackRanges.length) {
        const fallbackString = fallbackRanges.map((range) => text.substring(range[0], range[1] + 1)).join("\n");
        unicodeFontResolverClient.getFontsForString(fallbackString, {
          lang: lang || void 0,
          style,
          weight,
          dataUrl: unicodeFontsURL
        }).then(({ fontUrls, chars }) => {
          const fontIndexOffset = fontResolutions.length;
          let charIdx = 0;
          fallbackRanges.forEach((range) => {
            for (let i = 0, endIdx = range[1] - range[0]; i <= endIdx; i++) {
              charResolutions[range[0] + i] = chars[charIdx++] + fontIndexOffset;
            }
            charIdx++;
          });
          let loadedCount = 0;
          fontUrls.forEach((url, i) => {
            loadFont(url, (fontObj) => {
              fontResolutions[i + fontIndexOffset] = fontObj;
              if (++loadedCount === fontUrls.length) {
                allDone();
              }
            });
          });
        });
      } else {
        allDone();
      }
    }
    function allDone() {
      callback({
        chars: charResolutions,
        fonts: fontResolutions
      });
    }
    function isCodeInRanges(code, ranges) {
      for (let k = 0; k < ranges.length; k++) {
        const [start, end = start] = ranges[k];
        if (start <= code && code <= end) {
          return true;
        }
      }
      return false;
    }
  };
}
const fontResolverWorkerModule = /* @__PURE__ */ defineWorkerModule({
  name: "FontResolver",
  dependencies: [
    createFontResolver,
    workerModule,
    unicodeFontResolverClientFactory
  ],
  init(createFontResolver2, fontParser, unicodeFontResolverClientFactory2) {
    return createFontResolver2(fontParser, unicodeFontResolverClientFactory2());
  }
});
function createTypesetter(resolveFonts, bidi) {
  const INF = Infinity;
  const DEFAULT_IGNORABLE_CHARS = /[\u00AD\u034F\u061C\u115F-\u1160\u17B4-\u17B5\u180B-\u180E\u200B-\u200F\u202A-\u202E\u2060-\u206F\u3164\uFE00-\uFE0F\uFEFF\uFFA0\uFFF0-\uFFF8]/;
  const lineBreakingWhiteSpace = `[^\\S\\u00A0]`;
  const BREAK_AFTER_CHARS = new RegExp(`${lineBreakingWhiteSpace}|[\\-\\u007C\\u00AD\\u2010\\u2012-\\u2014\\u2027\\u2056\\u2E17\\u2E40]`);
  function calculateFontRuns({ text, lang, fonts, style, weight, preResolvedFonts, unicodeFontsURL }, onDone) {
    const onResolved = ({ chars, fonts: parsedFonts }) => {
      let curRun, prevVal;
      const runs = [];
      for (let i = 0; i < chars.length; i++) {
        if (chars[i] !== prevVal) {
          prevVal = chars[i];
          runs.push(curRun = { start: i, end: i, fontObj: parsedFonts[chars[i]] });
        } else {
          curRun.end = i;
        }
      }
      onDone(runs);
    };
    if (preResolvedFonts) {
      onResolved(preResolvedFonts);
    } else {
      resolveFonts(
        text,
        onResolved,
        { lang, fonts, style, weight, unicodeFontsURL }
      );
    }
  }
  function typeset({
    text = "",
    font,
    lang,
    sdfGlyphSize = 64,
    fontSize = 400,
    fontWeight = 1,
    fontStyle = "normal",
    letterSpacing = 0,
    lineHeight = "normal",
    maxWidth = INF,
    direction,
    textAlign = "left",
    textIndent = 0,
    whiteSpace = "normal",
    overflowWrap = "normal",
    anchorX = 0,
    anchorY = 0,
    metricsOnly = false,
    unicodeFontsURL,
    preResolvedFonts = null,
    includeCaretPositions = false,
    chunkedBoundsSize = 8192,
    colorRanges = null
  }, callback) {
    const mainStart = now2();
    const timings = { fontLoad: 0, typesetting: 0 };
    if (text.indexOf("\r") > -1) {
      console.info("Typesetter: got text with \\r chars; normalizing to \\n");
      text = text.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    }
    fontSize = +fontSize;
    letterSpacing = +letterSpacing;
    maxWidth = +maxWidth;
    lineHeight = lineHeight || "normal";
    textIndent = +textIndent;
    calculateFontRuns({
      text,
      lang,
      style: fontStyle,
      weight: fontWeight,
      fonts: typeof font === "string" ? [{ src: font }] : font,
      unicodeFontsURL,
      preResolvedFonts
    }, (runs) => {
      timings.fontLoad = now2() - mainStart;
      const hasMaxWidth = isFinite(maxWidth);
      let glyphIds = null;
      let glyphFontIndices = null;
      let glyphPositions = null;
      let glyphData = null;
      let glyphColors = null;
      let caretPositions = null;
      let visibleBounds = null;
      let chunkedBounds = null;
      let maxLineWidth = 0;
      let renderableGlyphCount = 0;
      let canWrap = whiteSpace !== "nowrap";
      const metricsByFont = /* @__PURE__ */ new Map();
      const typesetStart = now2();
      let lineXOffset = textIndent;
      let prevRunEndX = 0;
      let currentLine = new TextLine();
      const lines = [currentLine];
      runs.forEach((run) => {
        const { fontObj } = run;
        const { ascender, descender, unitsPerEm, lineGap, capHeight, xHeight } = fontObj;
        let fontData2 = metricsByFont.get(fontObj);
        if (!fontData2) {
          const fontSizeMult2 = fontSize / unitsPerEm;
          const calcLineHeight = lineHeight === "normal" ? (ascender - descender + lineGap) * fontSizeMult2 : lineHeight * fontSize;
          const halfLeading = (calcLineHeight - (ascender - descender) * fontSizeMult2) / 2;
          const caretHeight = Math.min(calcLineHeight, (ascender - descender) * fontSizeMult2);
          const caretTop = (ascender + descender) / 2 * fontSizeMult2 + caretHeight / 2;
          fontData2 = {
            index: metricsByFont.size,
            src: fontObj.src,
            fontObj,
            fontSizeMult: fontSizeMult2,
            unitsPerEm,
            ascender: ascender * fontSizeMult2,
            descender: descender * fontSizeMult2,
            capHeight: capHeight * fontSizeMult2,
            xHeight: xHeight * fontSizeMult2,
            lineHeight: calcLineHeight,
            baseline: -halfLeading - ascender * fontSizeMult2,
            // baseline offset from top of line height
            // cap: -halfLeading - capHeight * fontSizeMult, // cap from top of line height
            // ex: -halfLeading - xHeight * fontSizeMult, // ex from top of line height
            caretTop,
            caretBottom: caretTop - caretHeight
          };
          metricsByFont.set(fontObj, fontData2);
        }
        const { fontSizeMult } = fontData2;
        const runText = text.slice(run.start, run.end + 1);
        let prevGlyphX, prevGlyphObj;
        fontObj.forEachGlyph(runText, fontSize, letterSpacing, (glyphObj, glyphX, glyphY, charIndex) => {
          glyphX += prevRunEndX;
          charIndex += run.start;
          prevGlyphX = glyphX;
          prevGlyphObj = glyphObj;
          const char = text.charAt(charIndex);
          const glyphWidth = glyphObj.advanceWidth * fontSizeMult;
          const curLineCount = currentLine.count;
          let nextLine;
          if (!("isEmpty" in glyphObj)) {
            glyphObj.isWhitespace = !!char && new RegExp(lineBreakingWhiteSpace).test(char);
            glyphObj.canBreakAfter = !!char && BREAK_AFTER_CHARS.test(char);
            glyphObj.isEmpty = glyphObj.xMin === glyphObj.xMax || glyphObj.yMin === glyphObj.yMax || DEFAULT_IGNORABLE_CHARS.test(char);
          }
          if (!glyphObj.isWhitespace && !glyphObj.isEmpty) {
            renderableGlyphCount++;
          }
          if (canWrap && hasMaxWidth && !glyphObj.isWhitespace && glyphX + glyphWidth + lineXOffset > maxWidth && curLineCount) {
            if (currentLine.glyphAt(curLineCount - 1).glyphObj.canBreakAfter) {
              nextLine = new TextLine();
              lineXOffset = -glyphX;
            } else {
              for (let i = curLineCount; i--; ) {
                if (i === 0 && overflowWrap === "break-word") {
                  nextLine = new TextLine();
                  lineXOffset = -glyphX;
                  break;
                } else if (currentLine.glyphAt(i).glyphObj.canBreakAfter) {
                  nextLine = currentLine.splitAt(i + 1);
                  const adjustX = nextLine.glyphAt(0).x;
                  lineXOffset -= adjustX;
                  for (let j = nextLine.count; j--; ) {
                    nextLine.glyphAt(j).x -= adjustX;
                  }
                  break;
                }
              }
            }
            if (nextLine) {
              currentLine.isSoftWrapped = true;
              currentLine = nextLine;
              lines.push(currentLine);
              maxLineWidth = maxWidth;
            }
          }
          let fly = currentLine.glyphAt(currentLine.count);
          fly.glyphObj = glyphObj;
          fly.x = glyphX + lineXOffset;
          fly.y = glyphY;
          fly.width = glyphWidth;
          fly.charIndex = charIndex;
          fly.fontData = fontData2;
          if (char === "\n") {
            currentLine = new TextLine();
            lines.push(currentLine);
            lineXOffset = -(glyphX + glyphWidth + letterSpacing * fontSize) + textIndent;
          }
        });
        prevRunEndX = prevGlyphX + prevGlyphObj.advanceWidth * fontSizeMult + letterSpacing * fontSize;
      });
      let totalHeight = 0;
      lines.forEach((line) => {
        let isTrailingWhitespace = true;
        for (let i = line.count; i--; ) {
          const glyphInfo = line.glyphAt(i);
          if (isTrailingWhitespace && !glyphInfo.glyphObj.isWhitespace) {
            line.width = glyphInfo.x + glyphInfo.width;
            if (line.width > maxLineWidth) {
              maxLineWidth = line.width;
            }
            isTrailingWhitespace = false;
          }
          let { lineHeight: lineHeight2, capHeight, xHeight, baseline } = glyphInfo.fontData;
          if (lineHeight2 > line.lineHeight) line.lineHeight = lineHeight2;
          const baselineDiff = baseline - line.baseline;
          if (baselineDiff < 0) {
            line.baseline += baselineDiff;
            line.cap += baselineDiff;
            line.ex += baselineDiff;
          }
          line.cap = Math.max(line.cap, line.baseline + capHeight);
          line.ex = Math.max(line.ex, line.baseline + xHeight);
        }
        line.baseline -= totalHeight;
        line.cap -= totalHeight;
        line.ex -= totalHeight;
        totalHeight += line.lineHeight;
      });
      let anchorXOffset = 0;
      let anchorYOffset = 0;
      if (anchorX) {
        if (typeof anchorX === "number") {
          anchorXOffset = -anchorX;
        } else if (typeof anchorX === "string") {
          anchorXOffset = -maxLineWidth * (anchorX === "left" ? 0 : anchorX === "center" ? 0.5 : anchorX === "right" ? 1 : parsePercent(anchorX));
        }
      }
      if (anchorY) {
        if (typeof anchorY === "number") {
          anchorYOffset = -anchorY;
        } else if (typeof anchorY === "string") {
          anchorYOffset = anchorY === "top" ? 0 : anchorY === "top-baseline" ? -lines[0].baseline : anchorY === "top-cap" ? -lines[0].cap : anchorY === "top-ex" ? -lines[0].ex : anchorY === "middle" ? totalHeight / 2 : anchorY === "bottom" ? totalHeight : anchorY === "bottom-baseline" ? -lines[lines.length - 1].baseline : parsePercent(anchorY) * totalHeight;
        }
      }
      if (!metricsOnly) {
        const bidiLevelsResult = bidi.getEmbeddingLevels(text, direction);
        glyphIds = new Uint16Array(renderableGlyphCount);
        glyphFontIndices = new Uint8Array(renderableGlyphCount);
        glyphPositions = new Float32Array(renderableGlyphCount * 2);
        glyphData = {};
        visibleBounds = [INF, INF, -INF, -INF];
        chunkedBounds = [];
        if (includeCaretPositions) {
          caretPositions = new Float32Array(text.length * 4);
        }
        if (colorRanges) {
          glyphColors = new Uint8Array(renderableGlyphCount * 3);
        }
        let renderableGlyphIndex = 0;
        let prevCharIndex = -1;
        let colorCharIndex = -1;
        let chunk;
        let currentColor;
        lines.forEach((line, lineIndex) => {
          let { count: lineGlyphCount, width: lineWidth } = line;
          if (lineGlyphCount > 0) {
            let trailingWhitespaceCount = 0;
            for (let i = lineGlyphCount; i-- && line.glyphAt(i).glyphObj.isWhitespace; ) {
              trailingWhitespaceCount++;
            }
            let lineXOffset2 = 0;
            let justifyAdjust = 0;
            if (textAlign === "center") {
              lineXOffset2 = (maxLineWidth - lineWidth) / 2;
            } else if (textAlign === "right") {
              lineXOffset2 = maxLineWidth - lineWidth;
            } else if (textAlign === "justify" && line.isSoftWrapped) {
              let whitespaceCount = 0;
              for (let i = lineGlyphCount - trailingWhitespaceCount; i--; ) {
                if (line.glyphAt(i).glyphObj.isWhitespace) {
                  whitespaceCount++;
                }
              }
              justifyAdjust = (maxLineWidth - lineWidth) / whitespaceCount;
            }
            if (justifyAdjust || lineXOffset2) {
              let justifyOffset = 0;
              for (let i = 0; i < lineGlyphCount; i++) {
                let glyphInfo = line.glyphAt(i);
                const glyphObj2 = glyphInfo.glyphObj;
                glyphInfo.x += lineXOffset2 + justifyOffset;
                if (justifyAdjust !== 0 && glyphObj2.isWhitespace && i < lineGlyphCount - trailingWhitespaceCount) {
                  justifyOffset += justifyAdjust;
                  glyphInfo.width += justifyAdjust;
                }
              }
            }
            const flips = bidi.getReorderSegments(
              text,
              bidiLevelsResult,
              line.glyphAt(0).charIndex,
              line.glyphAt(line.count - 1).charIndex
            );
            for (let fi = 0; fi < flips.length; fi++) {
              const [start, end] = flips[fi];
              let left = Infinity, right = -Infinity;
              for (let i = 0; i < lineGlyphCount; i++) {
                if (line.glyphAt(i).charIndex >= start) {
                  let startInLine = i, endInLine = i;
                  for (; endInLine < lineGlyphCount; endInLine++) {
                    let info = line.glyphAt(endInLine);
                    if (info.charIndex > end) {
                      break;
                    }
                    if (endInLine < lineGlyphCount - trailingWhitespaceCount) {
                      left = Math.min(left, info.x);
                      right = Math.max(right, info.x + info.width);
                    }
                  }
                  for (let j = startInLine; j < endInLine; j++) {
                    const glyphInfo = line.glyphAt(j);
                    glyphInfo.x = right - (glyphInfo.x + glyphInfo.width - left);
                  }
                  break;
                }
              }
            }
            let glyphObj;
            const setGlyphObj = (g) => glyphObj = g;
            for (let i = 0; i < lineGlyphCount; i++) {
              const glyphInfo = line.glyphAt(i);
              glyphObj = glyphInfo.glyphObj;
              const glyphId = glyphObj.index;
              const rtl = bidiLevelsResult.levels[glyphInfo.charIndex] & 1;
              if (rtl) {
                const mirrored = bidi.getMirroredCharacter(text[glyphInfo.charIndex]);
                if (mirrored) {
                  glyphInfo.fontData.fontObj.forEachGlyph(mirrored, 0, 0, setGlyphObj);
                }
              }
              if (includeCaretPositions) {
                const { charIndex, fontData: fontData2 } = glyphInfo;
                const caretLeft = glyphInfo.x + anchorXOffset;
                const caretRight = glyphInfo.x + glyphInfo.width + anchorXOffset;
                caretPositions[charIndex * 4] = rtl ? caretRight : caretLeft;
                caretPositions[charIndex * 4 + 1] = rtl ? caretLeft : caretRight;
                caretPositions[charIndex * 4 + 2] = line.baseline + fontData2.caretBottom + anchorYOffset;
                caretPositions[charIndex * 4 + 3] = line.baseline + fontData2.caretTop + anchorYOffset;
                const ligCount = charIndex - prevCharIndex;
                if (ligCount > 1) {
                  fillLigatureCaretPositions(caretPositions, prevCharIndex, ligCount);
                }
                prevCharIndex = charIndex;
              }
              if (colorRanges) {
                const { charIndex } = glyphInfo;
                while (charIndex > colorCharIndex) {
                  colorCharIndex++;
                  if (colorRanges.hasOwnProperty(colorCharIndex)) {
                    currentColor = colorRanges[colorCharIndex];
                  }
                }
              }
              if (!glyphObj.isWhitespace && !glyphObj.isEmpty) {
                const idx = renderableGlyphIndex++;
                const { fontSizeMult, src: fontSrc, index: fontIndex } = glyphInfo.fontData;
                const fontGlyphData = glyphData[fontSrc] || (glyphData[fontSrc] = {});
                if (!fontGlyphData[glyphId]) {
                  fontGlyphData[glyphId] = {
                    path: glyphObj.path,
                    pathBounds: [glyphObj.xMin, glyphObj.yMin, glyphObj.xMax, glyphObj.yMax]
                  };
                }
                const glyphX = glyphInfo.x + anchorXOffset;
                const glyphY = glyphInfo.y + line.baseline + anchorYOffset;
                glyphPositions[idx * 2] = glyphX;
                glyphPositions[idx * 2 + 1] = glyphY;
                const visX0 = glyphX + glyphObj.xMin * fontSizeMult;
                const visY0 = glyphY + glyphObj.yMin * fontSizeMult;
                const visX1 = glyphX + glyphObj.xMax * fontSizeMult;
                const visY1 = glyphY + glyphObj.yMax * fontSizeMult;
                if (visX0 < visibleBounds[0]) visibleBounds[0] = visX0;
                if (visY0 < visibleBounds[1]) visibleBounds[1] = visY0;
                if (visX1 > visibleBounds[2]) visibleBounds[2] = visX1;
                if (visY1 > visibleBounds[3]) visibleBounds[3] = visY1;
                if (idx % chunkedBoundsSize === 0) {
                  chunk = { start: idx, end: idx, rect: [INF, INF, -INF, -INF] };
                  chunkedBounds.push(chunk);
                }
                chunk.end++;
                const chunkRect = chunk.rect;
                if (visX0 < chunkRect[0]) chunkRect[0] = visX0;
                if (visY0 < chunkRect[1]) chunkRect[1] = visY0;
                if (visX1 > chunkRect[2]) chunkRect[2] = visX1;
                if (visY1 > chunkRect[3]) chunkRect[3] = visY1;
                glyphIds[idx] = glyphId;
                glyphFontIndices[idx] = fontIndex;
                if (colorRanges) {
                  const start = idx * 3;
                  glyphColors[start] = currentColor >> 16 & 255;
                  glyphColors[start + 1] = currentColor >> 8 & 255;
                  glyphColors[start + 2] = currentColor & 255;
                }
              }
            }
          }
        });
        if (caretPositions) {
          const ligCount = text.length - prevCharIndex;
          if (ligCount > 1) {
            fillLigatureCaretPositions(caretPositions, prevCharIndex, ligCount);
          }
        }
      }
      const fontData = [];
      metricsByFont.forEach(({ index, src, unitsPerEm, ascender, descender, lineHeight: lineHeight2, capHeight, xHeight }) => {
        fontData[index] = { src, unitsPerEm, ascender, descender, lineHeight: lineHeight2, capHeight, xHeight };
      });
      timings.typesetting = now2() - typesetStart;
      callback({
        glyphIds,
        //id for each glyph, specific to that glyph's font
        glyphFontIndices,
        //index into fontData for each glyph
        glyphPositions,
        //x,y of each glyph's origin in layout
        glyphData,
        //dict holding data about each glyph appearing in the text
        fontData,
        //data about each font used in the text
        caretPositions,
        //startX,endX,bottomY caret positions for each char
        // caretHeight, //height of cursor from bottom to top - todo per glyph?
        glyphColors,
        //color for each glyph, if color ranges supplied
        chunkedBounds,
        //total rects per (n=chunkedBoundsSize) consecutive glyphs
        fontSize,
        //calculated em height
        topBaseline: anchorYOffset + lines[0].baseline,
        //y coordinate of the top line's baseline
        blockBounds: [
          //bounds for the whole block of text, including vertical padding for lineHeight
          anchorXOffset,
          anchorYOffset - totalHeight,
          anchorXOffset + maxLineWidth,
          anchorYOffset
        ],
        visibleBounds,
        //total bounds of visible text paths, may be larger or smaller than blockBounds
        timings
      });
    });
  }
  function measure(args, callback) {
    typeset({ ...args, metricsOnly: true }, (result) => {
      const [x0, y0, x1, y1] = result.blockBounds;
      callback({
        width: x1 - x0,
        height: y1 - y0
      });
    });
  }
  function parsePercent(str) {
    let match = str.match(/^([\d.]+)%$/);
    let pct = match ? parseFloat(match[1]) : NaN;
    return isNaN(pct) ? 0 : pct / 100;
  }
  function fillLigatureCaretPositions(caretPositions, ligStartIndex, ligCount) {
    const ligStartX = caretPositions[ligStartIndex * 4];
    const ligEndX = caretPositions[ligStartIndex * 4 + 1];
    const ligBottom = caretPositions[ligStartIndex * 4 + 2];
    const ligTop = caretPositions[ligStartIndex * 4 + 3];
    const guessedAdvanceX = (ligEndX - ligStartX) / ligCount;
    for (let i = 0; i < ligCount; i++) {
      const startIndex = (ligStartIndex + i) * 4;
      caretPositions[startIndex] = ligStartX + guessedAdvanceX * i;
      caretPositions[startIndex + 1] = ligStartX + guessedAdvanceX * (i + 1);
      caretPositions[startIndex + 2] = ligBottom;
      caretPositions[startIndex + 3] = ligTop;
    }
  }
  function now2() {
    return (self.performance || Date).now();
  }
  function TextLine() {
    this.data = [];
  }
  const textLineProps = ["glyphObj", "x", "y", "width", "charIndex", "fontData"];
  TextLine.prototype = {
    width: 0,
    lineHeight: 0,
    baseline: 0,
    cap: 0,
    ex: 0,
    isSoftWrapped: false,
    get count() {
      return Math.ceil(this.data.length / textLineProps.length);
    },
    glyphAt(i) {
      let fly = TextLine.flyweight;
      fly.data = this.data;
      fly.index = i;
      return fly;
    },
    splitAt(i) {
      let newLine = new TextLine();
      newLine.data = this.data.splice(i * textLineProps.length);
      return newLine;
    }
  };
  TextLine.flyweight = textLineProps.reduce((obj, prop, i, all) => {
    Object.defineProperty(obj, prop, {
      get() {
        return this.data[this.index * textLineProps.length + i];
      },
      set(val) {
        this.data[this.index * textLineProps.length + i] = val;
      }
    });
    return obj;
  }, { data: null, index: 0 });
  return {
    typeset,
    measure
  };
}
const now = () => (self.performance || Date).now();
const mainThreadGenerator = /* @__PURE__ */ SDFGenerator();
let warned;
function generateSDF(width, height, path, viewBox, distance, exponent, canvas, x, y, channel, useWebGL = true) {
  if (!useWebGL) {
    return generateSDF_JS_Worker(width, height, path, viewBox, distance, exponent, canvas, x, y, channel);
  }
  return generateSDF_GL(width, height, path, viewBox, distance, exponent, canvas, x, y, channel).then(
    null,
    (err) => {
      if (!warned) {
        console.warn(`WebGL SDF generation failed, falling back to JS`, err);
        warned = true;
      }
      return generateSDF_JS_Worker(width, height, path, viewBox, distance, exponent, canvas, x, y, channel);
    }
  );
}
const queue = [];
const chunkTimeBudget = 5;
let timer = 0;
function nextChunk() {
  const start = now();
  while (queue.length && now() - start < chunkTimeBudget) {
    queue.shift()();
  }
  timer = queue.length ? setTimeout(nextChunk, 0) : 0;
}
const generateSDF_GL = (...args) => {
  return new Promise((resolve, reject) => {
    queue.push(() => {
      const start = now();
      try {
        mainThreadGenerator.webgl.generateIntoCanvas(...args);
        resolve({ timing: now() - start });
      } catch (err) {
        reject(err);
      }
    });
    if (!timer) {
      timer = setTimeout(nextChunk, 0);
    }
  });
};
const threadCount = 4;
const idleTimeout = 2e3;
const threads = {};
let callNum = 0;
function generateSDF_JS_Worker(width, height, path, viewBox, distance, exponent, canvas, x, y, channel) {
  const workerId = "TroikaTextSDFGenerator_JS_" + callNum++ % threadCount;
  let thread = threads[workerId];
  if (!thread) {
    thread = threads[workerId] = {
      workerModule: defineWorkerModule({
        name: workerId,
        workerId,
        dependencies: [
          SDFGenerator,
          now
        ],
        init(_createSDFGenerator, now2) {
          const generate = _createSDFGenerator().javascript.generate;
          return function(...args) {
            const start = now2();
            const textureData = generate(...args);
            return {
              textureData,
              timing: now2() - start
            };
          };
        },
        getTransferables(result) {
          return [result.textureData.buffer];
        }
      }),
      requests: 0,
      idleTimer: null
    };
  }
  thread.requests++;
  clearTimeout(thread.idleTimer);
  return thread.workerModule(width, height, path, viewBox, distance, exponent).then(({ textureData, timing }) => {
    const start = now();
    const imageData = new Uint8Array(textureData.length * 4);
    for (let i = 0; i < textureData.length; i++) {
      imageData[i * 4 + channel] = textureData[i];
    }
    mainThreadGenerator.webglUtils.renderImageData(canvas, imageData, x, y, width, height, 1 << 3 - channel);
    timing += now() - start;
    if (--thread.requests === 0) {
      thread.idleTimer = setTimeout(() => {
        terminateWorker(workerId);
      }, idleTimeout);
    }
    return { timing };
  });
}
function warmUpSDFCanvas(canvas) {
  if (!canvas._warm) {
    mainThreadGenerator.webgl.isSupported(canvas);
    canvas._warm = true;
  }
}
const resizeWebGLCanvasWithoutClearing = mainThreadGenerator.webglUtils.resizeWebGLCanvasWithoutClearing;
const CONFIG = {
  unicodeFontsURL: null,
  sdfGlyphSize: 64,
  sdfMargin: 1 / 16,
  sdfExponent: 9,
  textureWidth: 2048
};
const tempColor = /* @__PURE__ */ new Color();
function now$1() {
  return (self.performance || Date).now();
}
const atlases = /* @__PURE__ */ Object.create(null);
function getTextRenderInfo(args, callback) {
  args = assign({}, args);
  const totalStart = now$1();
  const fonts = [];
  if (args.font) {
    fonts.push({ label: "user", src: toAbsoluteURL(args.font) });
  }
  args.font = fonts;
  args.text = "" + args.text;
  args.sdfGlyphSize = args.sdfGlyphSize || CONFIG.sdfGlyphSize;
  args.unicodeFontsURL = args.unicodeFontsURL || CONFIG.unicodeFontsURL;
  if (args.colorRanges != null) {
    let colors = {};
    for (let key in args.colorRanges) {
      if (args.colorRanges.hasOwnProperty(key)) {
        let val = args.colorRanges[key];
        if (typeof val !== "number") {
          val = tempColor.set(val).getHex();
        }
        colors[key] = val;
      }
    }
    args.colorRanges = colors;
  }
  Object.freeze(args);
  const { textureWidth, sdfExponent } = CONFIG;
  const { sdfGlyphSize } = args;
  const glyphsPerRow = textureWidth / sdfGlyphSize * 4;
  let atlas = atlases[sdfGlyphSize];
  if (!atlas) {
    const canvas = document.createElement("canvas");
    canvas.width = textureWidth;
    canvas.height = sdfGlyphSize * 256 / glyphsPerRow;
    atlas = atlases[sdfGlyphSize] = {
      glyphCount: 0,
      sdfGlyphSize,
      sdfCanvas: canvas,
      sdfTexture: new Texture(
        canvas,
        void 0,
        void 0,
        void 0,
        LinearFilter,
        LinearFilter
      ),
      contextLost: false,
      glyphsByFont: /* @__PURE__ */ new Map()
    };
    atlas.sdfTexture.generateMipmaps = false;
    initContextLossHandling(atlas);
  }
  const { sdfTexture, sdfCanvas } = atlas;
  const typeset = typesetInWorker;
  typeset(args).then((result) => {
    const { glyphIds, glyphFontIndices, fontData, glyphPositions, fontSize, timings } = result;
    const neededSDFs = [];
    const glyphBounds = new Float32Array(glyphIds.length * 4);
    let boundsIdx = 0;
    let positionsIdx = 0;
    const quadsStart = now$1();
    const fontGlyphMaps = fontData.map((font) => {
      let map = atlas.glyphsByFont.get(font.src);
      if (!map) {
        atlas.glyphsByFont.set(font.src, map = /* @__PURE__ */ new Map());
      }
      return map;
    });
    glyphIds.forEach((glyphId, i) => {
      const fontIndex = glyphFontIndices[i];
      const { src: fontSrc, unitsPerEm } = fontData[fontIndex];
      let glyphInfo = fontGlyphMaps[fontIndex].get(glyphId);
      if (!glyphInfo) {
        const { path, pathBounds } = result.glyphData[fontSrc][glyphId];
        const fontUnitsMargin = Math.max(pathBounds[2] - pathBounds[0], pathBounds[3] - pathBounds[1]) / sdfGlyphSize * (CONFIG.sdfMargin * sdfGlyphSize + 0.5);
        const atlasIndex = atlas.glyphCount++;
        const sdfViewBox2 = [
          pathBounds[0] - fontUnitsMargin,
          pathBounds[1] - fontUnitsMargin,
          pathBounds[2] + fontUnitsMargin,
          pathBounds[3] + fontUnitsMargin
        ];
        fontGlyphMaps[fontIndex].set(glyphId, glyphInfo = { path, atlasIndex, sdfViewBox: sdfViewBox2 });
        neededSDFs.push(glyphInfo);
      }
      const { sdfViewBox } = glyphInfo;
      const posX = glyphPositions[positionsIdx++];
      const posY = glyphPositions[positionsIdx++];
      const fontSizeMult = fontSize / unitsPerEm;
      glyphBounds[boundsIdx++] = posX + sdfViewBox[0] * fontSizeMult;
      glyphBounds[boundsIdx++] = posY + sdfViewBox[1] * fontSizeMult;
      glyphBounds[boundsIdx++] = posX + sdfViewBox[2] * fontSizeMult;
      glyphBounds[boundsIdx++] = posY + sdfViewBox[3] * fontSizeMult;
      glyphIds[i] = glyphInfo.atlasIndex;
    });
    timings.quads = (timings.quads || 0) + (now$1() - quadsStart);
    const sdfStart = now$1();
    timings.sdf = {};
    const currentHeight = sdfCanvas.height;
    const neededRows = Math.ceil(atlas.glyphCount / glyphsPerRow);
    const neededHeight = Math.pow(2, Math.ceil(Math.log2(neededRows * sdfGlyphSize)));
    if (neededHeight > currentHeight) {
      console.info(`Increasing SDF texture size ${currentHeight}->${neededHeight}`);
      resizeWebGLCanvasWithoutClearing(sdfCanvas, textureWidth, neededHeight);
      sdfTexture.dispose();
    }
    Promise.all(neededSDFs.map(
      (glyphInfo) => generateGlyphSDF(glyphInfo, atlas, args.gpuAccelerateSDF).then(({ timing }) => {
        timings.sdf[glyphInfo.atlasIndex] = timing;
      })
    )).then(() => {
      if (neededSDFs.length && !atlas.contextLost) {
        safariPre15Workaround(atlas);
        sdfTexture.needsUpdate = true;
      }
      timings.sdfTotal = now$1() - sdfStart;
      timings.total = now$1() - totalStart;
      callback(Object.freeze({
        parameters: args,
        sdfTexture,
        sdfGlyphSize,
        sdfExponent,
        glyphBounds,
        glyphAtlasIndices: glyphIds,
        glyphColors: result.glyphColors,
        caretPositions: result.caretPositions,
        chunkedBounds: result.chunkedBounds,
        ascender: result.ascender,
        descender: result.descender,
        lineHeight: result.lineHeight,
        capHeight: result.capHeight,
        xHeight: result.xHeight,
        topBaseline: result.topBaseline,
        blockBounds: result.blockBounds,
        visibleBounds: result.visibleBounds,
        timings: result.timings
      }));
    });
  });
  Promise.resolve().then(() => {
    if (!atlas.contextLost) {
      warmUpSDFCanvas(sdfCanvas);
    }
  });
}
function generateGlyphSDF({ path, atlasIndex, sdfViewBox }, { sdfGlyphSize, sdfCanvas, contextLost }, useGPU) {
  if (contextLost) {
    return Promise.resolve({ timing: -1 });
  }
  const { textureWidth, sdfExponent } = CONFIG;
  const maxDist = Math.max(sdfViewBox[2] - sdfViewBox[0], sdfViewBox[3] - sdfViewBox[1]);
  const squareIndex = Math.floor(atlasIndex / 4);
  const x = squareIndex % (textureWidth / sdfGlyphSize) * sdfGlyphSize;
  const y = Math.floor(squareIndex / (textureWidth / sdfGlyphSize)) * sdfGlyphSize;
  const channel = atlasIndex % 4;
  return generateSDF(sdfGlyphSize, sdfGlyphSize, path, sdfViewBox, maxDist, sdfExponent, sdfCanvas, x, y, channel, useGPU);
}
function initContextLossHandling(atlas) {
  const canvas = atlas.sdfCanvas;
  canvas.addEventListener("webglcontextlost", (event) => {
    console.log("Context Lost", event);
    event.preventDefault();
    atlas.contextLost = true;
  });
  canvas.addEventListener("webglcontextrestored", (event) => {
    console.log("Context Restored", event);
    atlas.contextLost = false;
    const promises = [];
    atlas.glyphsByFont.forEach((glyphMap) => {
      glyphMap.forEach((glyph) => {
        promises.push(generateGlyphSDF(glyph, atlas, true));
      });
    });
    Promise.all(promises).then(() => {
      safariPre15Workaround(atlas);
      atlas.sdfTexture.needsUpdate = true;
    });
  });
}
function preloadFont({ font, characters, sdfGlyphSize }, callback) {
  let text = Array.isArray(characters) ? characters.join("\n") : "" + characters;
  getTextRenderInfo({ font, sdfGlyphSize, text }, callback);
}
function assign(toObj, fromObj) {
  for (let key in fromObj) {
    if (fromObj.hasOwnProperty(key)) {
      toObj[key] = fromObj[key];
    }
  }
  return toObj;
}
let linkEl;
function toAbsoluteURL(path) {
  if (!linkEl) {
    linkEl = typeof document === "undefined" ? {} : document.createElement("a");
  }
  linkEl.href = path;
  return linkEl.href;
}
function safariPre15Workaround(atlas) {
  if (typeof createImageBitmap !== "function") {
    console.info("Safari<15: applying SDF canvas workaround");
    const { sdfCanvas, sdfTexture } = atlas;
    const { width, height } = sdfCanvas;
    const gl = atlas.sdfCanvas.getContext("webgl");
    let pixels = sdfTexture.image.data;
    if (!pixels || pixels.length !== width * height * 4) {
      pixels = new Uint8Array(width * height * 4);
      sdfTexture.image = { width, height, data: pixels };
      sdfTexture.flipY = false;
      sdfTexture.isDataTexture = true;
    }
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  }
}
const typesetterWorkerModule = /* @__PURE__ */ defineWorkerModule({
  name: "Typesetter",
  dependencies: [
    createTypesetter,
    fontResolverWorkerModule,
    bidiFactory
  ],
  init(createTypesetter2, fontResolver, bidiFactory2) {
    return createTypesetter2(fontResolver, bidiFactory2());
  }
});
const typesetInWorker = /* @__PURE__ */ defineWorkerModule({
  name: "Typesetter",
  dependencies: [
    typesetterWorkerModule
  ],
  init(typesetter) {
    return function(args) {
      return new Promise((resolve) => {
        typesetter.typeset(args, resolve);
      });
    };
  },
  getTransferables(result) {
    const transferables = [];
    for (let p in result) {
      if (result[p] && result[p].buffer) {
        transferables.push(result[p].buffer);
      }
    }
    return transferables;
  }
});
typesetInWorker.onMainThread;
const templateGeometries = {};
function getTemplateGeometry(detail) {
  let geom = templateGeometries[detail];
  if (!geom) {
    geom = templateGeometries[detail] = new PlaneGeometry(1, 1, detail, detail).translate(0.5, 0.5, 0);
  }
  return geom;
}
const glyphBoundsAttrName = "aTroikaGlyphBounds";
const glyphIndexAttrName = "aTroikaGlyphIndex";
const glyphColorAttrName = "aTroikaGlyphColor";
class GlyphsGeometry extends InstancedBufferGeometry {
  constructor() {
    super();
    this.detail = 1;
    this.curveRadius = 0;
    this.groups = [
      { start: 0, count: Infinity, materialIndex: 0 },
      { start: 0, count: Infinity, materialIndex: 1 }
    ];
    this.boundingSphere = new Sphere();
    this.boundingBox = new Box3();
  }
  computeBoundingSphere() {
  }
  computeBoundingBox() {
  }
  set detail(detail) {
    if (detail !== this._detail) {
      this._detail = detail;
      if (typeof detail !== "number" || detail < 1) {
        detail = 1;
      }
      let tpl = getTemplateGeometry(detail);
      ["position", "normal", "uv"].forEach((attr) => {
        this.attributes[attr] = tpl.attributes[attr].clone();
      });
      this.setIndex(tpl.getIndex().clone());
    }
  }
  get detail() {
    return this._detail;
  }
  set curveRadius(r) {
    if (r !== this._curveRadius) {
      this._curveRadius = r;
      this._updateBounds();
    }
  }
  get curveRadius() {
    return this._curveRadius;
  }
  /**
   * Update the geometry for a new set of glyphs.
   * @param {Float32Array} glyphBounds - An array holding the planar bounds for all glyphs
   *        to be rendered, 4 entries for each glyph: x1,x2,y1,y1
   * @param {Float32Array} glyphAtlasIndices - An array holding the index of each glyph within
   *        the SDF atlas texture.
   * @param {Array} blockBounds - An array holding the [minX, minY, maxX, maxY] across all glyphs
   * @param {Array} [chunkedBounds] - An array of objects describing bounds for each chunk of N
   *        consecutive glyphs: `{start:N, end:N, rect:[minX, minY, maxX, maxY]}`. This can be
   *        used with `applyClipRect` to choose an optimized `instanceCount`.
   * @param {Uint8Array} [glyphColors] - An array holding r,g,b values for each glyph.
   */
  updateGlyphs(glyphBounds, glyphAtlasIndices, blockBounds, chunkedBounds, glyphColors) {
    this.updateAttributeData(glyphBoundsAttrName, glyphBounds, 4);
    this.updateAttributeData(glyphIndexAttrName, glyphAtlasIndices, 1);
    this.updateAttributeData(glyphColorAttrName, glyphColors, 3);
    this._blockBounds = blockBounds;
    this._chunkedBounds = chunkedBounds;
    this.instanceCount = glyphAtlasIndices.length;
    this._updateBounds();
  }
  _updateBounds() {
    const bounds = this._blockBounds;
    if (bounds) {
      const { curveRadius, boundingBox: bbox } = this;
      if (curveRadius) {
        const { PI, floor, min, max, sin, cos } = Math;
        const halfPi = PI / 2;
        const twoPi = PI * 2;
        const absR = Math.abs(curveRadius);
        const leftAngle = bounds[0] / absR;
        const rightAngle = bounds[2] / absR;
        const minX = floor((leftAngle + halfPi) / twoPi) !== floor((rightAngle + halfPi) / twoPi) ? -absR : min(sin(leftAngle) * absR, sin(rightAngle) * absR);
        const maxX = floor((leftAngle - halfPi) / twoPi) !== floor((rightAngle - halfPi) / twoPi) ? absR : max(sin(leftAngle) * absR, sin(rightAngle) * absR);
        const maxZ = floor((leftAngle + PI) / twoPi) !== floor((rightAngle + PI) / twoPi) ? absR * 2 : max(absR - cos(leftAngle) * absR, absR - cos(rightAngle) * absR);
        bbox.min.set(minX, bounds[1], curveRadius < 0 ? -maxZ : 0);
        bbox.max.set(maxX, bounds[3], curveRadius < 0 ? 0 : maxZ);
      } else {
        bbox.min.set(bounds[0], bounds[1], 0);
        bbox.max.set(bounds[2], bounds[3], 0);
      }
      bbox.getBoundingSphere(this.boundingSphere);
    }
  }
  /**
   * Given a clipping rect, and the chunkedBounds from the last updateGlyphs call, choose the lowest
   * `instanceCount` that will show all glyphs within the clipped view. This is an optimization
   * for long blocks of text that are clipped, to skip vertex shader evaluation for glyphs that would
   * be clipped anyway.
   *
   * Note that since `drawElementsInstanced[ANGLE]` only accepts an instance count and not a starting
   * offset, this optimization becomes less effective as the clipRect moves closer to the end of the
   * text block. We could fix that by switching from instancing to a full geometry with a drawRange,
   * but at the expense of much larger attribute buffers (see classdoc above.)
   *
   * @param {Vector4} clipRect
   */
  applyClipRect(clipRect) {
    let count = this.getAttribute(glyphIndexAttrName).count;
    let chunks = this._chunkedBounds;
    if (chunks) {
      for (let i = chunks.length; i--; ) {
        count = chunks[i].end;
        let rect = chunks[i].rect;
        if (rect[1] < clipRect.w && rect[3] > clipRect.y && rect[0] < clipRect.z && rect[2] > clipRect.x) {
          break;
        }
      }
    }
    this.instanceCount = count;
  }
  /**
   * Utility for updating instance attributes with automatic resizing
   */
  updateAttributeData(attrName, newArray, itemSize) {
    const attr = this.getAttribute(attrName);
    if (newArray) {
      if (attr && attr.array.length === newArray.length) {
        attr.array.set(newArray);
        attr.needsUpdate = true;
      } else {
        this.setAttribute(attrName, new InstancedBufferAttribute(newArray, itemSize));
        delete this._maxInstanceCount;
        this.dispose();
      }
    } else if (attr) {
      this.deleteAttribute(attrName);
    }
  }
}
const VERTEX_DEFS = `
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform vec4 uTroikaTotalBounds;
uniform vec4 uTroikaClipRect;
uniform mat3 uTroikaOrient;
uniform bool uTroikaUseGlyphColors;
uniform float uTroikaEdgeOffset;
uniform float uTroikaBlurRadius;
uniform vec2 uTroikaPositionOffset;
uniform float uTroikaCurveRadius;
attribute vec4 aTroikaGlyphBounds;
attribute float aTroikaGlyphIndex;
attribute vec3 aTroikaGlyphColor;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec3 vTroikaGlyphColor;
varying vec2 vTroikaGlyphDimensions;
`;
const VERTEX_TRANSFORM = `
vec4 bounds = aTroikaGlyphBounds;
bounds.xz += uTroikaPositionOffset.x;
bounds.yw -= uTroikaPositionOffset.y;

vec4 outlineBounds = vec4(
  bounds.xy - uTroikaEdgeOffset - uTroikaBlurRadius,
  bounds.zw + uTroikaEdgeOffset + uTroikaBlurRadius
);
vec4 clippedBounds = vec4(
  clamp(outlineBounds.xy, uTroikaClipRect.xy, uTroikaClipRect.zw),
  clamp(outlineBounds.zw, uTroikaClipRect.xy, uTroikaClipRect.zw)
);

vec2 clippedXY = (mix(clippedBounds.xy, clippedBounds.zw, position.xy) - bounds.xy) / (bounds.zw - bounds.xy);

position.xy = mix(bounds.xy, bounds.zw, clippedXY);

uv = (position.xy - uTroikaTotalBounds.xy) / (uTroikaTotalBounds.zw - uTroikaTotalBounds.xy);

float rad = uTroikaCurveRadius;
if (rad != 0.0) {
  float angle = position.x / rad;
  position.xz = vec2(sin(angle) * rad, rad - cos(angle) * rad);
  normal.xz = vec2(sin(angle), cos(angle));
}
  
position = uTroikaOrient * position;
normal = uTroikaOrient * normal;

vTroikaGlyphUV = clippedXY.xy;
vTroikaGlyphDimensions = vec2(bounds[2] - bounds[0], bounds[3] - bounds[1]);

${""}
float txCols = uTroikaSDFTextureSize.x / uTroikaSDFGlyphSize;
vec2 txUvPerSquare = uTroikaSDFGlyphSize / uTroikaSDFTextureSize;
vec2 txStartUV = txUvPerSquare * vec2(
  mod(floor(aTroikaGlyphIndex / 4.0), txCols),
  floor(floor(aTroikaGlyphIndex / 4.0) / txCols)
);
vTroikaTextureUVBounds = vec4(txStartUV, vec2(txStartUV) + txUvPerSquare);
vTroikaTextureChannel = mod(aTroikaGlyphIndex, 4.0);
`;
const FRAGMENT_DEFS = `
uniform sampler2D uTroikaSDFTexture;
uniform vec2 uTroikaSDFTextureSize;
uniform float uTroikaSDFGlyphSize;
uniform float uTroikaSDFExponent;
uniform float uTroikaEdgeOffset;
uniform float uTroikaFillOpacity;
uniform float uTroikaBlurRadius;
uniform vec3 uTroikaStrokeColor;
uniform float uTroikaStrokeWidth;
uniform float uTroikaStrokeOpacity;
uniform bool uTroikaSDFDebug;
varying vec2 vTroikaGlyphUV;
varying vec4 vTroikaTextureUVBounds;
varying float vTroikaTextureChannel;
varying vec2 vTroikaGlyphDimensions;

float troikaSdfValueToSignedDistance(float alpha) {
  // Inverse of exponential encoding in webgl-sdf-generator
  ${""}
  float maxDimension = max(vTroikaGlyphDimensions.x, vTroikaGlyphDimensions.y);
  float absDist = (1.0 - pow(2.0 * (alpha > 0.5 ? 1.0 - alpha : alpha), 1.0 / uTroikaSDFExponent)) * maxDimension;
  float signedDist = absDist * (alpha > 0.5 ? -1.0 : 1.0);
  return signedDist;
}

float troikaGlyphUvToSdfValue(vec2 glyphUV) {
  vec2 textureUV = mix(vTroikaTextureUVBounds.xy, vTroikaTextureUVBounds.zw, glyphUV);
  vec4 rgba = texture2D(uTroikaSDFTexture, textureUV);
  float ch = floor(vTroikaTextureChannel + 0.5); //NOTE: can't use round() in WebGL1
  return ch == 0.0 ? rgba.r : ch == 1.0 ? rgba.g : ch == 2.0 ? rgba.b : rgba.a;
}

float troikaGlyphUvToDistance(vec2 uv) {
  return troikaSdfValueToSignedDistance(troikaGlyphUvToSdfValue(uv));
}

float troikaGetAADist() {
  ${""}
  #if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return length(fwidth(vTroikaGlyphUV * vTroikaGlyphDimensions)) * 0.5;
  #else
  return vTroikaGlyphDimensions.x / 64.0;
  #endif
}

float troikaGetFragDistValue() {
  vec2 clampedGlyphUV = clamp(vTroikaGlyphUV, 0.5 / uTroikaSDFGlyphSize, 1.0 - 0.5 / uTroikaSDFGlyphSize);
  float distance = troikaGlyphUvToDistance(clampedGlyphUV);
 
  // Extrapolate distance when outside bounds:
  distance += clampedGlyphUV == vTroikaGlyphUV ? 0.0 : 
    length((vTroikaGlyphUV - clampedGlyphUV) * vTroikaGlyphDimensions);

  ${""}

  return distance;
}

float troikaGetEdgeAlpha(float distance, float distanceOffset, float aaDist) {
  #if defined(IS_DEPTH_MATERIAL) || defined(IS_DISTANCE_MATERIAL)
  float alpha = step(-distanceOffset, -distance);
  #else

  float alpha = smoothstep(
    distanceOffset + aaDist,
    distanceOffset - aaDist,
    distance
  );
  #endif

  return alpha;
}
`;
const FRAGMENT_TRANSFORM = `
float aaDist = troikaGetAADist();
float fragDistance = troikaGetFragDistValue();
float edgeAlpha = uTroikaSDFDebug ?
  troikaGlyphUvToSdfValue(vTroikaGlyphUV) :
  troikaGetEdgeAlpha(fragDistance, uTroikaEdgeOffset, max(aaDist, uTroikaBlurRadius));

#if !defined(IS_DEPTH_MATERIAL) && !defined(IS_DISTANCE_MATERIAL)
vec4 fillRGBA = gl_FragColor;
fillRGBA.a *= uTroikaFillOpacity;
vec4 strokeRGBA = uTroikaStrokeWidth == 0.0 ? fillRGBA : vec4(uTroikaStrokeColor, uTroikaStrokeOpacity);
if (fillRGBA.a == 0.0) fillRGBA.rgb = strokeRGBA.rgb;
gl_FragColor = mix(fillRGBA, strokeRGBA, smoothstep(
  -uTroikaStrokeWidth - aaDist,
  -uTroikaStrokeWidth + aaDist,
  fragDistance
));
gl_FragColor.a *= edgeAlpha;
#endif

if (edgeAlpha == 0.0) {
  discard;
}
`;
function createTextDerivedMaterial(baseMaterial) {
  const textMaterial = createDerivedMaterial(baseMaterial, {
    chained: true,
    extensions: {
      derivatives: true
    },
    uniforms: {
      uTroikaSDFTexture: { value: null },
      uTroikaSDFTextureSize: { value: new Vector2() },
      uTroikaSDFGlyphSize: { value: 0 },
      uTroikaSDFExponent: { value: 0 },
      uTroikaTotalBounds: { value: new Vector4(0, 0, 0, 0) },
      uTroikaClipRect: { value: new Vector4(0, 0, 0, 0) },
      uTroikaEdgeOffset: { value: 0 },
      uTroikaFillOpacity: { value: 1 },
      uTroikaPositionOffset: { value: new Vector2() },
      uTroikaCurveRadius: { value: 0 },
      uTroikaBlurRadius: { value: 0 },
      uTroikaStrokeWidth: { value: 0 },
      uTroikaStrokeColor: { value: new Color() },
      uTroikaStrokeOpacity: { value: 1 },
      uTroikaOrient: { value: new Matrix3() },
      uTroikaUseGlyphColors: { value: true },
      uTroikaSDFDebug: { value: false }
    },
    vertexDefs: VERTEX_DEFS,
    vertexTransform: VERTEX_TRANSFORM,
    fragmentDefs: FRAGMENT_DEFS,
    fragmentColorTransform: FRAGMENT_TRANSFORM,
    customRewriter({ vertexShader, fragmentShader }) {
      let uDiffuseRE = /\buniform\s+vec3\s+diffuse\b/;
      if (uDiffuseRE.test(fragmentShader)) {
        fragmentShader = fragmentShader.replace(uDiffuseRE, "varying vec3 vTroikaGlyphColor").replace(/\bdiffuse\b/g, "vTroikaGlyphColor");
        if (!uDiffuseRE.test(vertexShader)) {
          vertexShader = vertexShader.replace(
            voidMainRegExp,
            "uniform vec3 diffuse;\n$&\nvTroikaGlyphColor = uTroikaUseGlyphColors ? aTroikaGlyphColor / 255.0 : diffuse;\n"
          );
        }
      }
      return { vertexShader, fragmentShader };
    }
  });
  textMaterial.transparent = true;
  textMaterial.forceSinglePass = true;
  Object.defineProperties(textMaterial, {
    isTroikaTextMaterial: { value: true },
    // WebGLShadowMap reverses the side of the shadow material by default, which fails
    // for planes, so here we force the `shadowSide` to always match the main side.
    shadowSide: {
      get() {
        return this.side;
      },
      set() {
      }
    }
  });
  return textMaterial;
}
const defaultMaterial = /* @__PURE__ */ new MeshBasicMaterial({
  color: 16777215,
  side: DoubleSide,
  transparent: true
});
const defaultStrokeColor = 8421504;
const tempMat4 = /* @__PURE__ */ new Matrix4();
const tempVec3a = /* @__PURE__ */ new Vector3();
const tempVec3b = /* @__PURE__ */ new Vector3();
const tempArray = [];
const origin = /* @__PURE__ */ new Vector3();
const defaultOrient = "+x+y";
function first(o) {
  return Array.isArray(o) ? o[0] : o;
}
let getFlatRaycastMesh = () => {
  const mesh = new Mesh(
    new PlaneGeometry(1, 1),
    defaultMaterial
  );
  getFlatRaycastMesh = () => mesh;
  return mesh;
};
let getCurvedRaycastMesh = () => {
  const mesh = new Mesh(
    new PlaneGeometry(1, 1, 32, 1),
    defaultMaterial
  );
  getCurvedRaycastMesh = () => mesh;
  return mesh;
};
const syncStartEvent = { type: "syncstart" };
const syncCompleteEvent = { type: "synccomplete" };
const SYNCABLE_PROPS = [
  "font",
  "fontSize",
  "fontStyle",
  "fontWeight",
  "lang",
  "letterSpacing",
  "lineHeight",
  "maxWidth",
  "overflowWrap",
  "text",
  "direction",
  "textAlign",
  "textIndent",
  "whiteSpace",
  "anchorX",
  "anchorY",
  "colorRanges",
  "sdfGlyphSize"
];
const COPYABLE_PROPS = SYNCABLE_PROPS.concat(
  "material",
  "color",
  "depthOffset",
  "clipRect",
  "curveRadius",
  "orientation",
  "glyphGeometryDetail"
);
let Text$1 = class Text extends Mesh {
  constructor() {
    const geometry = new GlyphsGeometry();
    super(geometry, null);
    this.text = "";
    this.anchorX = 0;
    this.anchorY = 0;
    this.curveRadius = 0;
    this.direction = "auto";
    this.font = null;
    this.unicodeFontsURL = null;
    this.fontSize = 0.1;
    this.fontWeight = "normal";
    this.fontStyle = "normal";
    this.lang = null;
    this.letterSpacing = 0;
    this.lineHeight = "normal";
    this.maxWidth = Infinity;
    this.overflowWrap = "normal";
    this.textAlign = "left";
    this.textIndent = 0;
    this.whiteSpace = "normal";
    this.material = null;
    this.color = null;
    this.colorRanges = null;
    this.outlineWidth = 0;
    this.outlineColor = 0;
    this.outlineOpacity = 1;
    this.outlineBlur = 0;
    this.outlineOffsetX = 0;
    this.outlineOffsetY = 0;
    this.strokeWidth = 0;
    this.strokeColor = defaultStrokeColor;
    this.strokeOpacity = 1;
    this.fillOpacity = 1;
    this.depthOffset = 0;
    this.clipRect = null;
    this.orientation = defaultOrient;
    this.glyphGeometryDetail = 1;
    this.sdfGlyphSize = null;
    this.gpuAccelerateSDF = true;
    this.debugSDF = false;
  }
  /**
   * Updates the text rendering according to the current text-related configuration properties.
   * This is an async process, so you can pass in a callback function to be executed when it
   * finishes.
   * @param {function} [callback]
   */
  sync(callback) {
    if (this._needsSync) {
      this._needsSync = false;
      if (this._isSyncing) {
        (this._queuedSyncs || (this._queuedSyncs = [])).push(callback);
      } else {
        this._isSyncing = true;
        this.dispatchEvent(syncStartEvent);
        getTextRenderInfo({
          text: this.text,
          font: this.font,
          lang: this.lang,
          fontSize: this.fontSize || 0.1,
          fontWeight: this.fontWeight || "normal",
          fontStyle: this.fontStyle || "normal",
          letterSpacing: this.letterSpacing || 0,
          lineHeight: this.lineHeight || "normal",
          maxWidth: this.maxWidth,
          direction: this.direction || "auto",
          textAlign: this.textAlign,
          textIndent: this.textIndent,
          whiteSpace: this.whiteSpace,
          overflowWrap: this.overflowWrap,
          anchorX: this.anchorX,
          anchorY: this.anchorY,
          colorRanges: this.colorRanges,
          includeCaretPositions: true,
          //TODO parameterize
          sdfGlyphSize: this.sdfGlyphSize,
          gpuAccelerateSDF: this.gpuAccelerateSDF,
          unicodeFontsURL: this.unicodeFontsURL
        }, (textRenderInfo) => {
          this._isSyncing = false;
          this._textRenderInfo = textRenderInfo;
          this.geometry.updateGlyphs(
            textRenderInfo.glyphBounds,
            textRenderInfo.glyphAtlasIndices,
            textRenderInfo.blockBounds,
            textRenderInfo.chunkedBounds,
            textRenderInfo.glyphColors
          );
          const queued = this._queuedSyncs;
          if (queued) {
            this._queuedSyncs = null;
            this._needsSync = true;
            this.sync(() => {
              queued.forEach((fn) => fn && fn());
            });
          }
          this.dispatchEvent(syncCompleteEvent);
          if (callback) {
            callback();
          }
        });
      }
    }
  }
  /**
   * Initiate a sync if needed - note it won't complete until next frame at the
   * earliest so if possible it's a good idea to call sync() manually as soon as
   * all the properties have been set.
   * @override
   */
  onBeforeRender(renderer, scene, camera, geometry, material, group) {
    this.sync();
    if (material.isTroikaTextMaterial) {
      this._prepareForRender(material);
    }
  }
  /**
   * Shortcut to dispose the geometry specific to this instance.
   * Note: we don't also dispose the derived material here because if anything else is
   * sharing the same base material it will result in a pause next frame as the program
   * is recompiled. Instead users can dispose the base material manually, like normal,
   * and we'll also dispose the derived material at that time.
   */
  dispose() {
    this.geometry.dispose();
  }
  /**
   * @property {TroikaTextRenderInfo|null} textRenderInfo
   * @readonly
   * The current processed rendering data for this TextMesh, returned by the TextBuilder after
   * a `sync()` call. This will be `null` initially, and may be stale for a short period until
   * the asynchrous `sync()` process completes.
   */
  get textRenderInfo() {
    return this._textRenderInfo || null;
  }
  /**
   * Create the text derived material from the base material. Can be overridden to use a custom
   * derived material.
   */
  createDerivedMaterial(baseMaterial) {
    return createTextDerivedMaterial(baseMaterial);
  }
  // Handler for automatically wrapping the base material with our upgrades. We do the wrapping
  // lazily on _read_ rather than write to avoid unnecessary wrapping on transient values.
  get material() {
    let derivedMaterial = this._derivedMaterial;
    const baseMaterial = this._baseMaterial || this._defaultMaterial || (this._defaultMaterial = defaultMaterial.clone());
    if (!derivedMaterial || !derivedMaterial.isDerivedFrom(baseMaterial)) {
      derivedMaterial = this._derivedMaterial = this.createDerivedMaterial(baseMaterial);
      baseMaterial.addEventListener("dispose", function onDispose() {
        baseMaterial.removeEventListener("dispose", onDispose);
        derivedMaterial.dispose();
      });
    }
    if (this.hasOutline()) {
      let outlineMaterial = derivedMaterial._outlineMtl;
      if (!outlineMaterial) {
        outlineMaterial = derivedMaterial._outlineMtl = Object.create(derivedMaterial, {
          id: { value: derivedMaterial.id + 0.1 }
        });
        outlineMaterial.isTextOutlineMaterial = true;
        outlineMaterial.depthWrite = false;
        outlineMaterial.map = null;
        derivedMaterial.addEventListener("dispose", function onDispose() {
          derivedMaterial.removeEventListener("dispose", onDispose);
          outlineMaterial.dispose();
        });
      }
      return [
        outlineMaterial,
        derivedMaterial
      ];
    } else {
      return derivedMaterial;
    }
  }
  set material(baseMaterial) {
    if (baseMaterial && baseMaterial.isTroikaTextMaterial) {
      this._derivedMaterial = baseMaterial;
      this._baseMaterial = baseMaterial.baseMaterial;
    } else {
      this._baseMaterial = baseMaterial;
    }
  }
  hasOutline() {
    return !!(this.outlineWidth || this.outlineBlur || this.outlineOffsetX || this.outlineOffsetY);
  }
  get glyphGeometryDetail() {
    return this.geometry.detail;
  }
  set glyphGeometryDetail(detail) {
    this.geometry.detail = detail;
  }
  get curveRadius() {
    return this.geometry.curveRadius;
  }
  set curveRadius(r) {
    this.geometry.curveRadius = r;
  }
  // Create and update material for shadows upon request:
  get customDepthMaterial() {
    return first(this.material).getDepthMaterial();
  }
  set customDepthMaterial(m) {
  }
  get customDistanceMaterial() {
    return first(this.material).getDistanceMaterial();
  }
  set customDistanceMaterial(m) {
  }
  _prepareForRender(material) {
    const isOutline = material.isTextOutlineMaterial;
    const uniforms = material.uniforms;
    const textInfo = this.textRenderInfo;
    if (textInfo) {
      const { sdfTexture, blockBounds } = textInfo;
      uniforms.uTroikaSDFTexture.value = sdfTexture;
      uniforms.uTroikaSDFTextureSize.value.set(sdfTexture.image.width, sdfTexture.image.height);
      uniforms.uTroikaSDFGlyphSize.value = textInfo.sdfGlyphSize;
      uniforms.uTroikaSDFExponent.value = textInfo.sdfExponent;
      uniforms.uTroikaTotalBounds.value.fromArray(blockBounds);
      uniforms.uTroikaUseGlyphColors.value = !isOutline && !!textInfo.glyphColors;
      let distanceOffset = 0;
      let blurRadius = 0;
      let strokeWidth = 0;
      let fillOpacity;
      let strokeOpacity;
      let strokeColor;
      let offsetX = 0;
      let offsetY = 0;
      if (isOutline) {
        let { outlineWidth, outlineOffsetX, outlineOffsetY, outlineBlur, outlineOpacity } = this;
        distanceOffset = this._parsePercent(outlineWidth) || 0;
        blurRadius = Math.max(0, this._parsePercent(outlineBlur) || 0);
        fillOpacity = outlineOpacity;
        offsetX = this._parsePercent(outlineOffsetX) || 0;
        offsetY = this._parsePercent(outlineOffsetY) || 0;
      } else {
        strokeWidth = Math.max(0, this._parsePercent(this.strokeWidth) || 0);
        if (strokeWidth) {
          strokeColor = this.strokeColor;
          uniforms.uTroikaStrokeColor.value.set(strokeColor == null ? defaultStrokeColor : strokeColor);
          strokeOpacity = this.strokeOpacity;
          if (strokeOpacity == null) strokeOpacity = 1;
        }
        fillOpacity = this.fillOpacity;
      }
      uniforms.uTroikaEdgeOffset.value = distanceOffset;
      uniforms.uTroikaPositionOffset.value.set(offsetX, offsetY);
      uniforms.uTroikaBlurRadius.value = blurRadius;
      uniforms.uTroikaStrokeWidth.value = strokeWidth;
      uniforms.uTroikaStrokeOpacity.value = strokeOpacity;
      uniforms.uTroikaFillOpacity.value = fillOpacity == null ? 1 : fillOpacity;
      uniforms.uTroikaCurveRadius.value = this.curveRadius || 0;
      let clipRect = this.clipRect;
      if (clipRect && Array.isArray(clipRect) && clipRect.length === 4) {
        uniforms.uTroikaClipRect.value.fromArray(clipRect);
      } else {
        const pad = (this.fontSize || 0.1) * 100;
        uniforms.uTroikaClipRect.value.set(
          blockBounds[0] - pad,
          blockBounds[1] - pad,
          blockBounds[2] + pad,
          blockBounds[3] + pad
        );
      }
      this.geometry.applyClipRect(uniforms.uTroikaClipRect.value);
    }
    uniforms.uTroikaSDFDebug.value = !!this.debugSDF;
    material.polygonOffset = !!this.depthOffset;
    material.polygonOffsetFactor = material.polygonOffsetUnits = this.depthOffset || 0;
    const color = isOutline ? this.outlineColor || 0 : this.color;
    if (color == null) {
      delete material.color;
    } else {
      const colorObj = material.hasOwnProperty("color") ? material.color : material.color = new Color();
      if (color !== colorObj._input || typeof color === "object") {
        colorObj.set(colorObj._input = color);
      }
    }
    let orient = this.orientation || defaultOrient;
    if (orient !== material._orientation) {
      let rotMat = uniforms.uTroikaOrient.value;
      orient = orient.replace(/[^-+xyz]/g, "");
      let match = orient !== defaultOrient && orient.match(/^([-+])([xyz])([-+])([xyz])$/);
      if (match) {
        let [, hSign, hAxis, vSign, vAxis] = match;
        tempVec3a.set(0, 0, 0)[hAxis] = hSign === "-" ? 1 : -1;
        tempVec3b.set(0, 0, 0)[vAxis] = vSign === "-" ? -1 : 1;
        tempMat4.lookAt(origin, tempVec3a.cross(tempVec3b), tempVec3b);
        rotMat.setFromMatrix4(tempMat4);
      } else {
        rotMat.identity();
      }
      material._orientation = orient;
    }
  }
  _parsePercent(value) {
    if (typeof value === "string") {
      let match = value.match(/^(-?[\d.]+)%$/);
      let pct = match ? parseFloat(match[1]) : NaN;
      value = (isNaN(pct) ? 0 : pct / 100) * this.fontSize;
    }
    return value;
  }
  /**
   * Translate a point in local space to an x/y in the text plane.
   */
  localPositionToTextCoords(position, target = new Vector2()) {
    target.copy(position);
    const r = this.curveRadius;
    if (r) {
      target.x = Math.atan2(position.x, Math.abs(r) - Math.abs(position.z)) * Math.abs(r);
    }
    return target;
  }
  /**
   * Translate a point in world space to an x/y in the text plane.
   */
  worldPositionToTextCoords(position, target = new Vector2()) {
    tempVec3a.copy(position);
    return this.localPositionToTextCoords(this.worldToLocal(tempVec3a), target);
  }
  /**
   * @override Custom raycasting to test against the whole text block's max rectangular bounds
   * TODO is there any reason to make this more granular, like within individual line or glyph rects?
   */
  raycast(raycaster, intersects) {
    const { textRenderInfo, curveRadius } = this;
    if (textRenderInfo) {
      const bounds = textRenderInfo.blockBounds;
      const raycastMesh = curveRadius ? getCurvedRaycastMesh() : getFlatRaycastMesh();
      const geom = raycastMesh.geometry;
      const { position, uv } = geom.attributes;
      for (let i = 0; i < uv.count; i++) {
        let x = bounds[0] + uv.getX(i) * (bounds[2] - bounds[0]);
        const y = bounds[1] + uv.getY(i) * (bounds[3] - bounds[1]);
        let z = 0;
        if (curveRadius) {
          z = curveRadius - Math.cos(x / curveRadius) * curveRadius;
          x = Math.sin(x / curveRadius) * curveRadius;
        }
        position.setXYZ(i, x, y, z);
      }
      geom.boundingSphere = this.geometry.boundingSphere;
      geom.boundingBox = this.geometry.boundingBox;
      raycastMesh.matrixWorld = this.matrixWorld;
      raycastMesh.material.side = this.material.side;
      tempArray.length = 0;
      raycastMesh.raycast(raycaster, tempArray);
      for (let i = 0; i < tempArray.length; i++) {
        tempArray[i].object = this;
        intersects.push(tempArray[i]);
      }
    }
  }
  copy(source) {
    const geom = this.geometry;
    super.copy(source);
    this.geometry = geom;
    COPYABLE_PROPS.forEach((prop) => {
      this[prop] = source[prop];
    });
    return this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
};
SYNCABLE_PROPS.forEach((prop) => {
  const privateKey = "_private_" + prop;
  Object.defineProperty(Text$1.prototype, prop, {
    get() {
      return this[privateKey];
    },
    set(value) {
      if (value !== this[privateKey]) {
        this[privateKey] = value;
        this._needsSync = true;
      }
    }
  });
});
new Box3();
new Color();
const Text2 = /* @__PURE__ */ reactExports.forwardRef(({
  sdfGlyphSize = 64,
  anchorX = "center",
  anchorY = "middle",
  font,
  fontSize = 1,
  children,
  characters,
  onSync,
  ...props
}, ref) => {
  const invalidate = useThree(({
    invalidate: invalidate2
  }) => invalidate2);
  const [troikaMesh] = reactExports.useState(() => new Text$1());
  const [nodes, text] = reactExports.useMemo(() => {
    const n = [];
    let t = "";
    reactExports.Children.forEach(children, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        t += child;
      } else {
        n.push(child);
      }
    });
    return [n, t];
  }, [children]);
  suspend(() => new Promise((res) => preloadFont({
    font,
    characters
  }, res)), ["troika-text", font, characters]);
  reactExports.useLayoutEffect(() => void troikaMesh.sync(() => {
    invalidate();
    if (onSync) onSync(troikaMesh);
  }));
  reactExports.useEffect(() => {
    return () => troikaMesh.dispose();
  }, [troikaMesh]);
  return /* @__PURE__ */ reactExports.createElement("primitive", _extends({
    object: troikaMesh,
    ref,
    font,
    text,
    anchorX,
    anchorY,
    fontSize,
    sdfGlyphSize
  }, props), nodes);
});
const Edges = /* @__PURE__ */ reactExports.forwardRef(({
  threshold = 15,
  geometry: explicitGeometry,
  ...props
}, fref) => {
  const ref = reactExports.useRef(null);
  reactExports.useImperativeHandle(fref, () => ref.current, []);
  const tmpPoints = reactExports.useMemo(() => [0, 0, 0, 1, 0, 0], []);
  const memoizedGeometry = reactExports.useRef(null);
  const memoizedThreshold = reactExports.useRef(null);
  reactExports.useLayoutEffect(() => {
    const parent = ref.current.parent;
    const geometry = explicitGeometry !== null && explicitGeometry !== void 0 ? explicitGeometry : parent == null ? void 0 : parent.geometry;
    if (!geometry) return;
    const cached = memoizedGeometry.current === geometry && memoizedThreshold.current === threshold;
    if (cached) return;
    memoizedGeometry.current = geometry;
    memoizedThreshold.current = threshold;
    const points = new EdgesGeometry(geometry, threshold).attributes.position.array;
    ref.current.geometry.setPositions(points);
    ref.current.geometry.attributes.instanceStart.needsUpdate = true;
    ref.current.geometry.attributes.instanceEnd.needsUpdate = true;
    ref.current.computeLineDistances();
  });
  return /* @__PURE__ */ reactExports.createElement(Line, _extends({
    segments: true,
    points: tmpPoints,
    ref,
    raycast: () => null
  }, props));
});
const WALL_X_OUTER$2 = 3.5;
const WALL_X_INNER$2 = 1.7;
const CorridorWalls = ({ zStart = 10, length = 80, doorPositions = [], zClip = 1e5 }) => {
  const corridorHeight = 3.5;
  const floorTexture = useTexture("./textures/corridor/kawalekpodlogi.webp");
  floorTexture.wrapS = floorTexture.wrapT = ClampToEdgeWrapping;
  const baseboardTexture = useTexture("./textures/corridor/texturadoprogow.webp");
  baseboardTexture.wrapS = baseboardTexture.wrapT = RepeatWrapping;
  baseboardTexture.colorSpace = SRGBColorSpace;
  const wallTexture = useTexture("./textures/corridor/wall_texture.webp");
  wallTexture.wrapS = wallTexture.wrapT = RepeatWrapping;
  const ceilingTexture = useTexture("./textures/corridor/ceiling_texture.webp");
  ceilingTexture.wrapS = ceilingTexture.wrapT = RepeatWrapping;
  const effectiveStart = Math.min(zStart, zClip);
  const effectiveLength = effectiveStart - (zStart - length);
  if (effectiveLength <= 0) return null;
  const BASEBOARD_DOOR_MARGIN = 0.5;
  const generateWallSegments = (side) => {
    const segments = [];
    const isLeft = side === "left";
    const baseX = isLeft ? -WALL_X_OUTER$2 : WALL_X_OUTER$2;
    const innerX = isLeft ? -WALL_X_INNER$2 : WALL_X_INNER$2;
    let currentZ = effectiveStart;
    const endZ = effectiveStart - effectiveLength;
    const sideDoors = doorPositions.filter((d) => d.side === side).sort((a, b) => b.relativeZ - a.relativeZ);
    sideDoors.forEach((door) => {
      const doorZ = zStart + door.relativeZ;
      const doorStartZ = doorZ + 2;
      const doorEndZ = doorZ - 2;
      if (doorStartZ > currentZ) return;
      if (doorEndZ < endZ) return;
      if (currentZ > doorStartZ) {
        const segLength = currentZ - doorStartZ;
        const segCenterZ = currentZ - segLength / 2;
        segments.push({
          type: "filler",
          position: [baseX, 0, segCenterZ],
          rotation: [0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0],
          width: segLength,
          isLeft,
          // Ten segment kończy się przy drzwiach (od strony niższego Z)
          trimLowZ: true
        });
      }
      const dx = innerX - baseX;
      const dz = doorEndZ - doorStartZ;
      const dist = Math.sqrt(dx * dx + dz * dz);
      const midX = (baseX + innerX) / 2;
      const midZ = (doorStartZ + doorEndZ) / 2;
      const baseRotation = -Math.atan2(dz, dx);
      const finalRotation = isLeft ? baseRotation : baseRotation + Math.PI;
      segments.push({
        type: "door",
        position: [midX, 0, midZ],
        rotationY: finalRotation,
        width: dist,
        side
        // For dynamic tilt direction
      });
      const connWidth = Math.abs(baseX - innerX);
      const connX = (innerX + baseX) / 2;
      segments.push({
        type: "connector",
        position: [connX, 0, doorEndZ],
        rotation: [0, 0, 0],
        // Plane facing +Z.
        // If Face +Z, and we view from +Z, we see it.
        // We want it facing -Z (Away).
        // So Rotation Y = PI.
        rotationY: Math.PI,
        width: connWidth
      });
      currentZ = doorEndZ;
    });
    if (currentZ > endZ) {
      const segLength = currentZ - endZ;
      const segCenterZ = currentZ - segLength / 2;
      segments.push({
        type: "filler",
        position: [baseX, 0, segCenterZ],
        rotation: [0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0],
        width: segLength,
        isLeft,
        // Ten segment zaczyna się zaraz po drzwiach (od strony wyższego Z)
        trimHighZ: currentZ !== effectiveStart
      });
    }
    return segments;
  };
  const leftSegments = reactExports.useMemo(() => generateWallSegments("left"), [effectiveStart, effectiveLength, doorPositions]);
  const rightSegments = reactExports.useMemo(() => generateWallSegments("right"), [effectiveStart, effectiveLength, doorPositions]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { children: [
    (() => {
      const TILE_LENGTH = 10;
      const CENTER_WIDTH = 5;
      const SIDE_WIDTH = 1;
      const FLOOR_START_OFFSET = 2;
      const uvFraction = SIDE_WIDTH / CENTER_WIDTH;
      const leftSideTexture = floorTexture.clone();
      leftSideTexture.needsUpdate = true;
      leftSideTexture.repeat.set(1, uvFraction);
      leftSideTexture.offset.set(0, 0);
      const rightSideTexture = floorTexture.clone();
      rightSideTexture.needsUpdate = true;
      rightSideTexture.repeat.set(1, uvFraction);
      rightSideTexture.offset.set(0, 1 - uvFraction);
      const tiles = [];
      const floorY = -corridorHeight / 2;
      const segmentEndZ = effectiveStart - effectiveLength;
      const firstTileIndex = Math.floor(effectiveStart / TILE_LENGTH);
      let tileZ = firstTileIndex * TILE_LENGTH - TILE_LENGTH / 2 + FLOOR_START_OFFSET;
      while (tileZ + TILE_LENGTH / 2 > segmentEndZ) {
        const globalTileIndex = Math.round(tileZ / TILE_LENGTH);
        const isMirrored = Math.abs(globalTileIndex) % 2 === 1;
        tiles.push(
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [0, floorY, tileZ],
              rotation: [-Math.PI / 2, 0, Math.PI / 2 + (isMirrored ? Math.PI : 0)],
              scale: [isMirrored ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [TILE_LENGTH, CENTER_WIDTH] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: floorTexture,
                    side: DoubleSide,
                    roughness: 1,
                    metalness: 0
                  }
                )
              ]
            },
            `floor-center-${tileZ.toFixed(1)}`
          )
        );
        tiles.push(
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [-3, floorY, tileZ],
              rotation: [-Math.PI / 2, 0, Math.PI / 2 + (isMirrored ? Math.PI : 0)],
              scale: [isMirrored ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [TILE_LENGTH, SIDE_WIDTH] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: leftSideTexture,
                    side: DoubleSide,
                    roughness: 1,
                    metalness: 0
                  }
                )
              ]
            },
            `floor-left-${tileZ.toFixed(1)}`
          )
        );
        tiles.push(
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [CENTER_WIDTH / 2 + SIDE_WIDTH / 2, floorY, tileZ],
              rotation: [-Math.PI / 2, 0, Math.PI / 2 + (isMirrored ? Math.PI : 0)],
              scale: [isMirrored ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [TILE_LENGTH, SIDE_WIDTH] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: rightSideTexture,
                    side: DoubleSide,
                    roughness: 1,
                    metalness: 0
                  }
                )
              ]
            },
            `floor-right-${tileZ.toFixed(1)}`
          )
        );
        tileZ -= TILE_LENGTH;
      }
      return tiles;
    })(),
    (() => {
      const tileLength = 10;
      const tileWidth = 7;
      const tiles = [];
      const ceilingY = corridorHeight / 2;
      const segmentEndZ = effectiveStart - effectiveLength;
      const CEILING_START_OFFSET = 2;
      const firstTileIndex = Math.floor(effectiveStart / tileLength);
      let tileZ = firstTileIndex * tileLength - tileLength / 2 + CEILING_START_OFFSET;
      while (tileZ + tileLength / 2 > segmentEndZ) {
        const globalTileIndex = Math.round(tileZ / tileLength);
        const isMirrored = Math.abs(globalTileIndex) % 2 === 1;
        tiles.push(
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [0, ceilingY, tileZ],
              rotation: [Math.PI / 2, 0, isMirrored ? Math.PI : 0],
              scale: [isMirrored ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [tileWidth, tileLength] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: ceilingTexture,
                    "map-repeat": [tileWidth / 2, tileLength / 2],
                    side: DoubleSide,
                    roughness: 1,
                    metalness: 0
                  }
                )
              ]
            },
            `ceiling-tile-${tileZ.toFixed(1)}`
          )
        );
        tileZ -= tileLength;
      }
      return tiles;
    })(),
    [...leftSegments, ...rightSegments].filter((seg) => seg.type === "filler").map((seg, i) => {
      const segTexture = wallTexture.clone();
      segTexture.needsUpdate = true;
      segTexture.repeat.set(seg.width / 2, corridorHeight / 2);
      const bbTexture = baseboardTexture.clone();
      bbTexture.needsUpdate = true;
      bbTexture.wrapS = bbTexture.wrapT = RepeatWrapping;
      bbTexture.rotation = 0;
      bbTexture.offset.set(0, 0);
      const NATURAL_TILE_W2 = 1582 / 94 * 0.15;
      bbTexture.repeat.set(seg.width / NATURAL_TILE_W2, 1);
      const bbMarginHighZ = seg.trimHighZ ? BASEBOARD_DOOR_MARGIN : 0;
      const bbMarginLowZ = seg.trimLowZ ? BASEBOARD_DOOR_MARGIN : 0;
      const bbWidth = seg.width - bbMarginHighZ - bbMarginLowZ;
      let bbOffsetX;
      if (seg.isLeft) {
        bbOffsetX = (bbMarginLowZ - bbMarginHighZ) / 2;
      } else {
        bbOffsetX = (bbMarginHighZ - bbMarginLowZ) / 2;
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: seg.position, rotation: seg.rotation || [0, seg.rotationY, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [seg.width, corridorHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: segTexture,
              roughness: 1,
              metalness: 0
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [bbOffsetX, -corridorHeight / 2 + 0.075, 0.01], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [bbWidth, 0.15] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: bbTexture,
              roughness: 0.8,
              side: DoubleSide
            }
          )
        ] })
      ] }, i);
    })
  ] });
};
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, descriptor.key, descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  return Constructor;
}
var gsap, _coreInitted, _win, _doc, _docEl, _body, _isTouch, _pointerType, ScrollTrigger, _root, _normalizer, _eventTypes, _context, _getGSAP = function _getGSAP2() {
  return gsap || typeof window !== "undefined" && (gsap = window.gsap) && gsap.registerPlugin && gsap;
}, _startup = 1, _observers = [], _scrollers = [], _proxies = [], _getTime = Date.now, _bridge = function _bridge2(name, value) {
  return value;
}, _integrate = function _integrate2() {
  var core = ScrollTrigger.core, data = core.bridge || {}, scrollers = core._scrollers, proxies = core._proxies;
  scrollers.push.apply(scrollers, _scrollers);
  proxies.push.apply(proxies, _proxies);
  _scrollers = scrollers;
  _proxies = proxies;
  _bridge = function _bridge3(name, value) {
    return data[name](value);
  };
}, _getProxyProp = function _getProxyProp2(element, property) {
  return ~_proxies.indexOf(element) && _proxies[_proxies.indexOf(element) + 1][property];
}, _isViewport = function _isViewport2(el) {
  return !!~_root.indexOf(el);
}, _addListener = function _addListener2(element, type, func, passive, capture) {
  return element.addEventListener(type, func, {
    passive: passive !== false,
    capture: !!capture
  });
}, _removeListener = function _removeListener2(element, type, func, capture) {
  return element.removeEventListener(type, func, !!capture);
}, _scrollLeft = "scrollLeft", _scrollTop = "scrollTop", _onScroll = function _onScroll2() {
  return _normalizer && _normalizer.isPressed || _scrollers.cache++;
}, _scrollCacheFunc = function _scrollCacheFunc2(f, doNotCache) {
  var cachingFunc = function cachingFunc2(value) {
    if (value || value === 0) {
      _startup && (_win.history.scrollRestoration = "manual");
      var isNormalizing = _normalizer && _normalizer.isPressed;
      value = cachingFunc2.v = Math.round(value) || (_normalizer && _normalizer.iOS ? 1 : 0);
      f(value);
      cachingFunc2.cacheID = _scrollers.cache;
      isNormalizing && _bridge("ss", value);
    } else if (doNotCache || _scrollers.cache !== cachingFunc2.cacheID || _bridge("ref")) {
      cachingFunc2.cacheID = _scrollers.cache;
      cachingFunc2.v = f();
    }
    return cachingFunc2.v + cachingFunc2.offset;
  };
  cachingFunc.offset = 0;
  return f && cachingFunc;
}, _horizontal = {
  s: _scrollLeft,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: _scrollCacheFunc(function(value) {
    return arguments.length ? _win.scrollTo(value, _vertical.sc()) : _win.pageXOffset || _doc[_scrollLeft] || _docEl[_scrollLeft] || _body[_scrollLeft] || 0;
  })
}, _vertical = {
  s: _scrollTop,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: _horizontal,
  sc: _scrollCacheFunc(function(value) {
    return arguments.length ? _win.scrollTo(_horizontal.sc(), value) : _win.pageYOffset || _doc[_scrollTop] || _docEl[_scrollTop] || _body[_scrollTop] || 0;
  })
}, _getTarget = function _getTarget2(t, self2) {
  return (self2 && self2._ctx && self2._ctx.selector || gsap.utils.toArray)(t)[0] || (typeof t === "string" && gsap.config().nullTargetWarn !== false ? console.warn("Element not found:", t) : null);
}, _isWithin = function _isWithin2(element, list) {
  var i = list.length;
  while (i--) {
    if (list[i] === element || list[i].contains(element)) {
      return true;
    }
  }
  return false;
}, _getScrollFunc = function _getScrollFunc2(element, _ref) {
  var s = _ref.s, sc = _ref.sc;
  _isViewport(element) && (element = _doc.scrollingElement || _docEl);
  var i = _scrollers.indexOf(element), offset = sc === _vertical.sc ? 1 : 2;
  !~i && (i = _scrollers.push(element) - 1);
  _scrollers[i + offset] || _addListener(element, "scroll", _onScroll);
  var prev = _scrollers[i + offset], func = prev || (_scrollers[i + offset] = _scrollCacheFunc(_getProxyProp(element, s), true) || (_isViewport(element) ? sc : _scrollCacheFunc(function(value) {
    return arguments.length ? element[s] = value : element[s];
  })));
  func.target = element;
  prev || (func.smooth = gsap.getProperty(element, "scrollBehavior") === "smooth");
  return func;
}, _getVelocityProp = function _getVelocityProp2(value, minTimeRefresh, useDelta) {
  var v1 = value, v2 = value, t1 = _getTime(), t2 = t1, min = minTimeRefresh, dropToZeroTime = Math.max(500, min * 3), update = function update2(value2, force) {
    var t = _getTime();
    if (force || t - t1 > min) {
      v2 = v1;
      v1 = value2;
      t2 = t1;
      t1 = t;
    } else {
      v1 += value2;
    }
  }, reset = function reset2() {
    v2 = v1 = 0;
    t2 = t1 = 0;
  }, getVelocity = function getVelocity2(latestValue) {
    var tOld = t2, vOld = v2, t = _getTime();
    (latestValue || latestValue === 0) && latestValue !== v1 && update(latestValue);
    return t1 === t2 || t - t2 > dropToZeroTime ? 0 : (v1 + vOld) / (t - tOld) * 1e3;
  };
  return {
    update,
    reset,
    getVelocity
  };
}, _getEvent = function _getEvent2(e, preventDefault) {
  preventDefault && !e._gsapAllow && e.preventDefault();
  return e.changedTouches ? e.changedTouches[0] : e;
}, _getAbsoluteMax = function _getAbsoluteMax2(a) {
  var max = Math.max.apply(Math, a), min = Math.min.apply(Math, a);
  return Math.abs(max) >= Math.abs(min) ? max : min;
}, _setScrollTrigger = function _setScrollTrigger2() {
  ScrollTrigger = gsap.core.globals().ScrollTrigger;
  ScrollTrigger && ScrollTrigger.core && _integrate();
}, _initCore = function _initCore2(core) {
  gsap = core || _getGSAP();
  if (!_coreInitted && gsap && typeof document !== "undefined" && document.body) {
    _win = window;
    _doc = document;
    _docEl = _doc.documentElement;
    _body = _doc.body;
    _root = [_win, _doc, _docEl, _body];
    gsap.utils.clamp;
    _context = gsap.core.context || function() {
    };
    _pointerType = "onpointerenter" in _body ? "pointer" : "mouse";
    _isTouch = Observer.isTouch = _win.matchMedia && _win.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in _win || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0;
    _eventTypes = Observer.eventTypes = ("ontouchstart" in _docEl ? "touchstart,touchmove,touchcancel,touchend" : !("onpointerdown" in _docEl) ? "mousedown,mousemove,mouseup,mouseup" : "pointerdown,pointermove,pointercancel,pointerup").split(",");
    setTimeout(function() {
      return _startup = 0;
    }, 500);
    _setScrollTrigger();
    _coreInitted = 1;
  }
  return _coreInitted;
};
_horizontal.op = _vertical;
_scrollers.cache = 0;
var Observer = /* @__PURE__ */ (function() {
  function Observer2(vars) {
    this.init(vars);
  }
  var _proto = Observer2.prototype;
  _proto.init = function init(vars) {
    _coreInitted || _initCore(gsap) || console.warn("Please gsap.registerPlugin(Observer)");
    ScrollTrigger || _setScrollTrigger();
    var tolerance = vars.tolerance, dragMinimum = vars.dragMinimum, type = vars.type, target = vars.target, lineHeight = vars.lineHeight, debounce = vars.debounce, preventDefault = vars.preventDefault, onStop = vars.onStop, onStopDelay = vars.onStopDelay, ignore = vars.ignore, wheelSpeed = vars.wheelSpeed, event = vars.event, onDragStart = vars.onDragStart, onDragEnd = vars.onDragEnd, onDrag = vars.onDrag, onPress = vars.onPress, onRelease = vars.onRelease, onRight = vars.onRight, onLeft = vars.onLeft, onUp = vars.onUp, onDown = vars.onDown, onChangeX = vars.onChangeX, onChangeY = vars.onChangeY, onChange = vars.onChange, onToggleX = vars.onToggleX, onToggleY = vars.onToggleY, onHover = vars.onHover, onHoverEnd = vars.onHoverEnd, onMove = vars.onMove, ignoreCheck = vars.ignoreCheck, isNormalizer = vars.isNormalizer, onGestureStart = vars.onGestureStart, onGestureEnd = vars.onGestureEnd, onWheel = vars.onWheel, onEnable = vars.onEnable, onDisable = vars.onDisable, onClick = vars.onClick, scrollSpeed = vars.scrollSpeed, capture = vars.capture, allowClicks = vars.allowClicks, lockAxis = vars.lockAxis, onLockAxis = vars.onLockAxis;
    this.target = target = _getTarget(target) || _docEl;
    this.vars = vars;
    ignore && (ignore = gsap.utils.toArray(ignore));
    tolerance = tolerance || 1e-9;
    dragMinimum = dragMinimum || 0;
    wheelSpeed = wheelSpeed || 1;
    scrollSpeed = scrollSpeed || 1;
    type = type || "wheel,touch,pointer";
    debounce = debounce !== false;
    lineHeight || (lineHeight = parseFloat(_win.getComputedStyle(_body).lineHeight) || 22);
    var id, onStopDelayedCall, dragged, moved, wheeled, locked, axis, self2 = this, prevDeltaX = 0, prevDeltaY = 0, passive = vars.passive || !preventDefault && vars.passive !== false, scrollFuncX = _getScrollFunc(target, _horizontal), scrollFuncY = _getScrollFunc(target, _vertical), scrollX = scrollFuncX(), scrollY = scrollFuncY(), limitToTouch = ~type.indexOf("touch") && !~type.indexOf("pointer") && _eventTypes[0] === "pointerdown", isViewport = _isViewport(target), ownerDoc = target.ownerDocument || _doc, deltaX = [0, 0, 0], deltaY = [0, 0, 0], onClickTime = 0, clickCapture = function clickCapture2() {
      return onClickTime = _getTime();
    }, _ignoreCheck = function _ignoreCheck2(e, isPointerOrTouch) {
      return (self2.event = e) && ignore && _isWithin(e.target, ignore) || isPointerOrTouch && limitToTouch && e.pointerType !== "touch" || ignoreCheck && ignoreCheck(e, isPointerOrTouch);
    }, onStopFunc = function onStopFunc2() {
      self2._vx.reset();
      self2._vy.reset();
      onStopDelayedCall.pause();
      onStop && onStop(self2);
    }, update = function update2() {
      var dx = self2.deltaX = _getAbsoluteMax(deltaX), dy = self2.deltaY = _getAbsoluteMax(deltaY), changedX = Math.abs(dx) >= tolerance, changedY = Math.abs(dy) >= tolerance;
      onChange && (changedX || changedY) && onChange(self2, dx, dy, deltaX, deltaY);
      if (changedX) {
        onRight && self2.deltaX > 0 && onRight(self2);
        onLeft && self2.deltaX < 0 && onLeft(self2);
        onChangeX && onChangeX(self2);
        onToggleX && self2.deltaX < 0 !== prevDeltaX < 0 && onToggleX(self2);
        prevDeltaX = self2.deltaX;
        deltaX[0] = deltaX[1] = deltaX[2] = 0;
      }
      if (changedY) {
        onDown && self2.deltaY > 0 && onDown(self2);
        onUp && self2.deltaY < 0 && onUp(self2);
        onChangeY && onChangeY(self2);
        onToggleY && self2.deltaY < 0 !== prevDeltaY < 0 && onToggleY(self2);
        prevDeltaY = self2.deltaY;
        deltaY[0] = deltaY[1] = deltaY[2] = 0;
      }
      if (moved || dragged) {
        onMove && onMove(self2);
        if (dragged) {
          onDragStart && dragged === 1 && onDragStart(self2);
          onDrag && onDrag(self2);
          dragged = 0;
        }
        moved = false;
      }
      locked && !(locked = false) && onLockAxis && onLockAxis(self2);
      if (wheeled) {
        onWheel(self2);
        wheeled = false;
      }
      id = 0;
    }, onDelta = function onDelta2(x, y, index) {
      deltaX[index] += x;
      deltaY[index] += y;
      self2._vx.update(x);
      self2._vy.update(y);
      debounce ? id || (id = requestAnimationFrame(update)) : update();
    }, onTouchOrPointerDelta = function onTouchOrPointerDelta2(x, y) {
      if (lockAxis && !axis) {
        self2.axis = axis = Math.abs(x) > Math.abs(y) ? "x" : "y";
        locked = true;
      }
      if (axis !== "y") {
        deltaX[2] += x;
        self2._vx.update(x, true);
      }
      if (axis !== "x") {
        deltaY[2] += y;
        self2._vy.update(y, true);
      }
      debounce ? id || (id = requestAnimationFrame(update)) : update();
    }, _onDrag = function _onDrag2(e) {
      if (_ignoreCheck(e, 1)) {
        return;
      }
      e = _getEvent(e, preventDefault);
      var x = e.clientX, y = e.clientY, dx = x - self2.x, dy = y - self2.y, isDragging = self2.isDragging;
      self2.x = x;
      self2.y = y;
      if (isDragging || (dx || dy) && (Math.abs(self2.startX - x) >= dragMinimum || Math.abs(self2.startY - y) >= dragMinimum)) {
        dragged || (dragged = isDragging ? 2 : 1);
        isDragging || (self2.isDragging = true);
        onTouchOrPointerDelta(dx, dy);
      }
    }, _onPress = self2.onPress = function(e) {
      if (_ignoreCheck(e, 1) || e && e.button) {
        return;
      }
      self2.axis = axis = null;
      onStopDelayedCall.pause();
      self2.isPressed = true;
      e = _getEvent(e);
      prevDeltaX = prevDeltaY = 0;
      self2.startX = self2.x = e.clientX;
      self2.startY = self2.y = e.clientY;
      self2._vx.reset();
      self2._vy.reset();
      _addListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, passive, true);
      self2.deltaX = self2.deltaY = 0;
      onPress && onPress(self2);
    }, _onRelease = self2.onRelease = function(e) {
      if (_ignoreCheck(e, 1)) {
        return;
      }
      _removeListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, true);
      var isTrackingDrag = !isNaN(self2.y - self2.startY), wasDragging = self2.isDragging, isDragNotClick = wasDragging && (Math.abs(self2.x - self2.startX) > 3 || Math.abs(self2.y - self2.startY) > 3), eventData = _getEvent(e);
      if (!isDragNotClick && isTrackingDrag) {
        self2._vx.reset();
        self2._vy.reset();
        if (preventDefault && allowClicks) {
          gsap.delayedCall(0.08, function() {
            if (_getTime() - onClickTime > 300 && !e.defaultPrevented) {
              if (e.target.click) {
                e.target.click();
              } else if (ownerDoc.createEvent) {
                var syntheticEvent = ownerDoc.createEvent("MouseEvents");
                syntheticEvent.initMouseEvent("click", true, true, _win, 1, eventData.screenX, eventData.screenY, eventData.clientX, eventData.clientY, false, false, false, false, 0, null);
                e.target.dispatchEvent(syntheticEvent);
              }
            }
          });
        }
      }
      self2.isDragging = self2.isGesturing = self2.isPressed = false;
      onStop && wasDragging && !isNormalizer && onStopDelayedCall.restart(true);
      dragged && update();
      onDragEnd && wasDragging && onDragEnd(self2);
      onRelease && onRelease(self2, isDragNotClick);
    }, _onGestureStart = function _onGestureStart2(e) {
      return e.touches && e.touches.length > 1 && (self2.isGesturing = true) && onGestureStart(e, self2.isDragging);
    }, _onGestureEnd = function _onGestureEnd2() {
      return (self2.isGesturing = false) || onGestureEnd(self2);
    }, onScroll = function onScroll2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      var x = scrollFuncX(), y = scrollFuncY();
      onDelta((x - scrollX) * scrollSpeed, (y - scrollY) * scrollSpeed, 1);
      scrollX = x;
      scrollY = y;
      onStop && onStopDelayedCall.restart(true);
    }, _onWheel = function _onWheel2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      e = _getEvent(e, preventDefault);
      onWheel && (wheeled = true);
      var multiplier = (e.deltaMode === 1 ? lineHeight : e.deltaMode === 2 ? _win.innerHeight : 1) * wheelSpeed;
      onDelta(e.deltaX * multiplier, e.deltaY * multiplier, 0);
      onStop && !isNormalizer && onStopDelayedCall.restart(true);
    }, _onMove = function _onMove2(e) {
      if (_ignoreCheck(e)) {
        return;
      }
      var x = e.clientX, y = e.clientY, dx = x - self2.x, dy = y - self2.y;
      self2.x = x;
      self2.y = y;
      moved = true;
      onStop && onStopDelayedCall.restart(true);
      (dx || dy) && onTouchOrPointerDelta(dx, dy);
    }, _onHover = function _onHover2(e) {
      self2.event = e;
      onHover(self2);
    }, _onHoverEnd = function _onHoverEnd2(e) {
      self2.event = e;
      onHoverEnd(self2);
    }, _onClick = function _onClick2(e) {
      return _ignoreCheck(e) || _getEvent(e, preventDefault) && onClick(self2);
    };
    onStopDelayedCall = self2._dc = gsap.delayedCall(onStopDelay || 0.25, onStopFunc).pause();
    self2.deltaX = self2.deltaY = 0;
    self2._vx = _getVelocityProp(0, 50);
    self2._vy = _getVelocityProp(0, 50);
    self2.scrollX = scrollFuncX;
    self2.scrollY = scrollFuncY;
    self2.isDragging = self2.isGesturing = self2.isPressed = false;
    _context(this);
    self2.enable = function(e) {
      if (!self2.isEnabled) {
        _addListener(isViewport ? ownerDoc : target, "scroll", _onScroll);
        type.indexOf("scroll") >= 0 && _addListener(isViewport ? ownerDoc : target, "scroll", onScroll, passive, capture);
        type.indexOf("wheel") >= 0 && _addListener(target, "wheel", _onWheel, passive, capture);
        if (type.indexOf("touch") >= 0 && _isTouch || type.indexOf("pointer") >= 0) {
          _addListener(target, _eventTypes[0], _onPress, passive, capture);
          _addListener(ownerDoc, _eventTypes[2], _onRelease);
          _addListener(ownerDoc, _eventTypes[3], _onRelease);
          allowClicks && _addListener(target, "click", clickCapture, true, true);
          onClick && _addListener(target, "click", _onClick);
          onGestureStart && _addListener(ownerDoc, "gesturestart", _onGestureStart);
          onGestureEnd && _addListener(ownerDoc, "gestureend", _onGestureEnd);
          onHover && _addListener(target, _pointerType + "enter", _onHover);
          onHoverEnd && _addListener(target, _pointerType + "leave", _onHoverEnd);
          onMove && _addListener(target, _pointerType + "move", _onMove);
        }
        self2.isEnabled = true;
        self2.isDragging = self2.isGesturing = self2.isPressed = moved = dragged = false;
        self2._vx.reset();
        self2._vy.reset();
        scrollX = scrollFuncX();
        scrollY = scrollFuncY();
        e && e.type && _onPress(e);
        onEnable && onEnable(self2);
      }
      return self2;
    };
    self2.disable = function() {
      if (self2.isEnabled) {
        _observers.filter(function(o) {
          return o !== self2 && _isViewport(o.target);
        }).length || _removeListener(isViewport ? ownerDoc : target, "scroll", _onScroll);
        if (self2.isPressed) {
          self2._vx.reset();
          self2._vy.reset();
          _removeListener(isNormalizer ? target : ownerDoc, _eventTypes[1], _onDrag, true);
        }
        _removeListener(isViewport ? ownerDoc : target, "scroll", onScroll, capture);
        _removeListener(target, "wheel", _onWheel, capture);
        _removeListener(target, _eventTypes[0], _onPress, capture);
        _removeListener(ownerDoc, _eventTypes[2], _onRelease);
        _removeListener(ownerDoc, _eventTypes[3], _onRelease);
        _removeListener(target, "click", clickCapture, true);
        _removeListener(target, "click", _onClick);
        _removeListener(ownerDoc, "gesturestart", _onGestureStart);
        _removeListener(ownerDoc, "gestureend", _onGestureEnd);
        _removeListener(target, _pointerType + "enter", _onHover);
        _removeListener(target, _pointerType + "leave", _onHoverEnd);
        _removeListener(target, _pointerType + "move", _onMove);
        self2.isEnabled = self2.isPressed = self2.isDragging = false;
        onDisable && onDisable(self2);
      }
    };
    self2.kill = self2.revert = function() {
      self2.disable();
      var i = _observers.indexOf(self2);
      i >= 0 && _observers.splice(i, 1);
      _normalizer === self2 && (_normalizer = 0);
    };
    _observers.push(self2);
    isNormalizer && _isViewport(target) && (_normalizer = self2);
    self2.enable(event);
  };
  _createClass(Observer2, [{
    key: "velocityX",
    get: function get() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function get() {
      return this._vy.getVelocity();
    }
  }]);
  return Observer2;
})();
Observer.version = "3.14.2";
Observer.create = function(vars) {
  return new Observer(vars);
};
Observer.register = _initCore;
Observer.getAll = function() {
  return _observers.slice();
};
Observer.getById = function(id) {
  return _observers.filter(function(o) {
    return o.vars.id === id;
  })[0];
};
_getGSAP() && gsap.registerPlugin(Observer);
const PaperMaterial = reactExports.forwardRef(({ color = "#e0e0e0", roughness = 0.6, map, side = DoubleSide, paintProgress, roomOrigin, ...props }, ref) => {
  const materialRef = reactExports.useRef();
  const onBeforeCompile = reactExports.useMemo(() => (shader) => {
    shader.uniforms.uBend = { value: 0 };
    shader.uniforms.uTime = { value: 0 };
    shader.uniforms.uWindStrength = { value: 0 };
    shader.uniforms.mapBack = { value: null };
    shader.uniforms.mapPainted = { value: null };
    shader.uniforms.mapPainted = { value: null };
    shader.uniforms.uProgress = { value: 0 };
    shader.uniforms.uPaintProgress = paintProgress || { value: 1 };
    shader.uniforms.uRoomOrigin = roomOrigin || { value: new Vector3(0, 0, 0) };
    shader.vertexShader = `
            uniform float uBend;
            uniform float uTime;
            uniform float uWindStrength;
            varying vec3 vWorldPositionColor;
        ` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <begin_vertex>",
      `
            #include <begin_vertex>
            
            vWorldPositionColor = (modelMatrix * vec4(position, 1.0)).xyz;
            // Simple parabolic bend
            float bendAmount = pow(transformed.y, 2.0) * uBend;
            transformed.z += bendAmount;

            // Add subtle flutter inspired by wind
            // Base flutter + Extra Wind Strength on hover
            float totalWind = 0.02 + uWindStrength; 
            // SLOWER FLUTTER: Reduced speed (uTime * 2.0) and frequency (y * 2.0)
            float flutter = sin(uTime * 2.0 + transformed.y * 2.0) * totalWind * (1.0 + abs(uBend * 3.0));
            transformed.z += flutter;
            `
    );
    shader.fragmentShader = `
            uniform sampler2D mapBack;
            uniform sampler2D mapPainted;
            uniform float uProgress;
            uniform float uPaintProgress;
            uniform vec3 uRoomOrigin;
            varying vec3 vWorldPositionColor;

            float revealRand(vec2 n) { 
                return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
            }

            float revealNoise(vec2 p){
                vec2 ip = floor(p);
                vec2 u = fract(p);
                u = u*u*(3.0-2.0*u);
                float res = mix(
                    mix(revealRand(ip),revealRand(ip+vec2(1.0,0.0)),u.x),
                    mix(revealRand(ip+vec2(0.0,1.0)),revealRand(ip+vec2(1.0,1.0)),u.x),u.y);
                return res*res;
            }
        ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
            #ifdef USE_MAP
                vec4 texColor = texture2D( map, vMapUv );

                // --- Added Brush Reveal Logic ---
                if (gl_FrontFacing && uProgress > 0.001) {
                    vec4 paintedColor = texture2D(mapPainted, vMapUv);
                    float rn = revealNoise(vMapUv * 15.0) * 0.15;
                    float maskValue = (1.0 - vMapUv.y) + rn;
                    float threshold = uProgress * 1.5;
                    if (maskValue < threshold) {
                        texColor = paintedColor;
                    }
                }
                
                // Flip Y UV to turn it upside down as requested
                // And keep X standard (vMapUv.x) to create a mirror effect (since back view naturally mirrors)
                vec2 backUv = vec2(vMapUv.x, 1.0 - vMapUv.y);
                vec4 backColor = texture2D( mapBack, backUv );
                
                vec4 sampledDiffuseColor = gl_FrontFacing ? texColor : backColor;
                
                diffuseColor *= sampledDiffuseColor;
                
                // Slight brightness boost for readability
                diffuseColor.rgb *= 1.4;
            #endif
            `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      `
            #include <dithering_fragment>

            // === KIERUNEK ZAMALOWYWANIA ===
            // Compute position relative to room origin so the effect works
            // regardless of which corridor segment (chunk) the room is in
            vec3 localPos = vWorldPositionColor - uRoomOrigin;

            // dirX = -1.0 (głąb pokoju), dirZ = kąt (0.0 to prosto po osi X)
            // Ustaw takie same wartości jak w usePaintMaterial.js dla spójności!
            float dirX = -1.0;
            float dirZ = 0.1; 
            vec3 revealDir = normalize(vec3(dirX, 0.0, dirZ));

            // Mapowanie postępu na odległość wzdłuż wektora
            float startDist = -5.0; 
            float endDist = 55.0;
            float targetDist = mix(startDist, endDist, uPaintProgress);
            
            // Odległość pixela wzdłuż wybranego kierunku (relative to room origin)
            float distFromPlane = targetDist - dot(localPos, revealDir);
            
            // Szum (próbkowanie w płaszczyźnie prostopadłej do X, czyli YZ)
            // Use localPos for noise too so the pattern is consistent
            float n = revealNoise(localPos.yz * 2.0) * 2.0;
            float n2 = revealNoise(localPos.yz * 8.0) * 0.5;
            float combinedNoise = n + n2;

            // Modulacja granicy szumem
            float boundary = distFromPlane + combinedNoise;

            // Give a generous margin before discarding to allow a ragged edge
            if (boundary < 0.0) {
                discard;
            }

            // Create a glowing "wet paint" edge
            float glow = smoothstep(2.0, 0.0, boundary);
            
            // Brighten edge to look like fresh digital paint
            if (uPaintProgress < 0.999 && boundary < 2.0) {
                gl_FragColor.rgb += vec3(glow * 0.4, glow * 0.5, glow * 0.7);
            }
            `
    );
    materialRef.current.userData.shader = shader;
    if (props.mapBack && shader.uniforms.mapBack) {
      shader.uniforms.mapBack.value = props.mapBack;
    }
    if (props.mapPainted && shader.uniforms.mapPainted) {
      shader.uniforms.mapPainted.value = props.mapPainted;
    }
  }, [props.mapBack, props.mapPainted]);
  reactExports.useImperativeHandle(ref, () => ({
    // Getter/Setter for bend
    set bend(value) {
      if (materialRef.current?.userData?.shader) {
        materialRef.current.userData.shader.uniforms.uBend.value = value;
      }
    },
    get bend() {
      return materialRef.current?.userData?.shader?.uniforms.uBend.value || 0;
    },
    // Getter/Setter for windStrength
    set windStrength(value) {
      if (materialRef.current?.userData?.shader) {
        materialRef.current.userData.shader.uniforms.uWindStrength.value = value;
      }
    },
    get windStrength() {
      return materialRef.current?.userData?.shader?.uniforms.uWindStrength.value || 0;
    },
    // Getter/Setter for uProgress
    set uProgress(value) {
      if (materialRef.current?.userData?.shader) {
        materialRef.current.userData.shader.uniforms.uProgress.value = value;
      }
    },
    get uProgress() {
      return materialRef.current?.userData?.shader?.uniforms.uProgress.value || 0;
    },
    // We can also expose the raw material if needed
    material: materialRef.current
  }), []);
  useFrame((state) => {
    if (materialRef.current?.userData?.shader) {
      materialRef.current.userData.shader.uniforms.uTime.value = state.clock.getElapsedTime();
      if (shaderHasUniform(materialRef.current.userData.shader, "mapBack")) {
        materialRef.current.userData.shader.uniforms.mapBack.value = props.mapBack || null;
      }
      if (shaderHasUniform(materialRef.current.userData.shader, "mapPainted")) {
        materialRef.current.userData.shader.uniforms.mapPainted.value = props.mapPainted || null;
      }
    }
  });
  const shaderHasUniform = (shader, name) => shader.uniforms && shader.uniforms[name];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "meshBasicMaterial",
    {
      ref: materialRef,
      map,
      color,
      roughness,
      side,
      onBeforeCompile,
      needsUpdate: true,
      ...props
    }
  );
});
const CLOUD_TEXTURES$1 = ["./textures/gallery/cloud1.webp", "./textures/gallery/cloud2.webp", "./textures/gallery/cloud3.webp"];
const GalleryClouds = ({ count = 12, seed = 42, rotationOffset = [0, -Math.PI / 3, 0] }) => {
  const startX = 40;
  const endX = -40;
  const totalDistance = startX - endX;
  const clouds = reactExports.useMemo(() => {
    const items = [];
    const random = seededRandom$1(seed);
    for (let i = 0; i < count; i++) {
      const y = 6 + random() * 8;
      const z = -5 - random() * 30;
      const driftSpeed = 0.1 + random() * 0.15;
      const initialOffset = i / count * totalDistance + random() * 3;
      const initialX = startX - initialOffset % (totalDistance + 10) + 5;
      items.push({
        id: i,
        position: [initialX, y, z],
        // Pozycja już przeliczona!
        scale: 0.5 + random() * 1.2,
        opacity: 0.4 + random() * 0.3,
        textureIndex: Math.floor(random() * CLOUD_TEXTURES$1.length),
        driftSpeed,
        initialOffset
        // Zapamiętaj offset do animacji
      });
    }
    return items;
  }, [count, seed]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: clouds.map((cloud) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    StaticCloud,
    {
      position: cloud.position,
      scale: cloud.scale,
      opacity: cloud.opacity,
      textureIndex: cloud.textureIndex,
      driftSpeed: cloud.driftSpeed,
      initialOffset: cloud.initialOffset,
      rotationOffset
    },
    cloud.id
  )) });
};
const StaticCloud = ({ position, scale, opacity, textureIndex, driftSpeed, initialOffset, rotationOffset }) => {
  const meshRef = reactExports.useRef();
  const basePosition = reactExports.useRef(position);
  const startX = 40;
  const endX = -40;
  const totalDistance = startX - endX;
  const texture = useLoader(TextureLoader, CLOUD_TEXTURES$1[textureIndex]);
  const aspectRatio = texture.image.width / texture.image.height;
  const width = 2.5 * scale;
  const height = width / aspectRatio;
  useFrame(({ camera, clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    const progress = (time * driftSpeed + initialOffset) % (totalDistance + 10) - 5;
    const currentX = startX - progress;
    meshRef.current.position.x = currentX;
    meshRef.current.position.y = basePosition.current[1];
    meshRef.current.position.z = basePosition.current[2];
    const offsetRotation = new Euler(rotationOffset[0], rotationOffset[1], rotationOffset[2]);
    const offsetQuaternion = new Quaternion().setFromEuler(offsetRotation);
    meshRef.current.quaternion.copy(camera.quaternion).multiply(offsetQuaternion);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: meshRef, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#e0e0e0",
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
        side: DoubleSide
      }
    )
  ] });
};
function seededRandom$1(seed) {
  let s = seed;
  return function() {
    s = Math.sin(s * 9999) * 1e4;
    return s - Math.floor(s);
  };
}
const usePaintMaterial = (options = {}) => {
  const {
    dirX = -1,
    dirY = 0,
    dirZ = 0.1,
    startDist = -5,
    endDist = 55,
    noiseAxes = "yz"
  } = options;
  const uniformsData = reactExports.useMemo(() => ({
    uPaintProgress: { value: 0 },
    uRoomOrigin: { value: new Vector3(0, 0, 0) }
  }), []);
  const noiseComponent1 = noiseAxes === "xz" ? "localPos.xz" : noiseAxes === "xy" ? "localPos.xy" : "localPos.yz";
  const noiseComponent2 = noiseComponent1;
  const onBeforeCompile = reactExports.useMemo(() => (shader) => {
    shader.uniforms.uPaintProgress = uniformsData.uPaintProgress;
    shader.uniforms.uRoomOrigin = uniformsData.uRoomOrigin;
    shader.vertexShader = `
            varying vec3 vWorldPositionColor;
            ${shader.vertexShader}
        `;
    shader.vertexShader = shader.vertexShader.replace(
      "#include <worldpos_vertex>",
      `
            #include <worldpos_vertex>
            vWorldPositionColor = (modelMatrix * vec4(position, 1.0)).xyz;
            `
    );
    shader.fragmentShader = `
            uniform float uPaintProgress;
            uniform vec3 uRoomOrigin;
            varying vec3 vWorldPositionColor;
            ${shader.fragmentShader}
        `;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      `
            #include <common>

            // Simple 2D noise
            float paintHash(vec2 p) {
                return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
            }
            float paintNoise(vec2 x) {
                vec2 i = floor(x); vec2 f = fract(x);
                float a = paintHash(i);
                float b = paintHash(i + vec2(1.0, 0.0));
                float c = paintHash(i + vec2(0.0, 1.0));
                float d = paintHash(i + vec2(1.0, 1.0));
                vec2 u = f * f * (3.0 - 2.0 * f);
                return mix(a, b, u.x) + (c - a)* u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
            }
            `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      `
            #include <dithering_fragment>

            // === KIERUNEK ZAMALOWYWANIA ===
            // Compute position relative to room origin so the effect works
            // regardless of which corridor segment (chunk) the room is in
            vec3 localPos = vWorldPositionColor - uRoomOrigin;

            vec3 revealDir = normalize(vec3(${dirX.toFixed(1)}, ${dirY.toFixed(1)}, ${dirZ.toFixed(1)}));

            // Mapowanie postępu na odległość wzdłuż wektora
            float startDist = ${startDist.toFixed(1)}; 
            float endDist = ${endDist.toFixed(1)};
            float targetDist = mix(startDist, endDist, uPaintProgress);
            
            // Odległość pixela wzdłuż wybranego kierunku (relative to room origin)
            float distFromPlane = targetDist - dot(localPos, revealDir);
            
            // Szum — noise sampling axes configured per room
            float n = paintNoise(${noiseComponent1} * 2.0) * 2.0;
            float n2 = paintNoise(${noiseComponent2} * 8.0) * 0.5;
            float combinedNoise = n + n2;

            // Modulacja granicy szumem
            float boundary = distFromPlane + combinedNoise;

            // Give a generous margin before discarding to allow a ragged edge
            if (boundary < 0.0) {
                discard;
            }

            // Create a glowing "wet paint" edge
            float glow = smoothstep(2.0, 0.0, boundary);
            
            // Brighten edge to look like fresh digital paint
            if (uPaintProgress < 0.999 && boundary < 2.0) {
                gl_FragColor.rgb += vec3(glow * 0.4, glow * 0.5, glow * 0.7);
            }
            `
    );
  }, [uniformsData]);
  const animatePaint = (delay = 0, duration = 2.5) => {
    gsapWithCSS.to(uniformsData.uPaintProgress, {
      value: 1,
      duration,
      delay,
      ease: "power2.inOut",
      overwrite: "auto"
    });
  };
  const resetPaint = () => {
    uniformsData.uPaintProgress.value = 0;
  };
  const updateRoomOrigin = (groupRef) => {
    if (groupRef?.current) {
      groupRef.current.getWorldPosition(uniformsData.uRoomOrigin.value);
    }
  };
  return {
    onBeforeCompile,
    uniformsData,
    animatePaint,
    resetPaint,
    updateRoomOrigin,
    transparent: true,
    needsUpdate: true
  };
};
const PLATFORM_CONFIG = {
  github: { color: "#324146", accentColor: "#dd8057", icon: "GH", label: "GitHub", shape: "monitor" }
};
const CONTENT_DATA = [
  {
    id: "multiverse",
    title: "MULTIVERSE",
    device: "monitor",
    description: "Change the odds of a meeting, then trace the lives that cross on a star map.",
    stack: ["js", "html", "css"]
  },
  {
    id: "she-life",
    title: "SHE LIFE",
    device: "tv",
    description: "A chat companion with a lifetime of one million tokens. Every reply spends a little more.",
    stack: ["js", "node", "css"]
  },
  {
    id: "sticker",
    title: "STICKER",
    device: "tv",
    description: "Seal a note with a password, add a picture and choose when the message disappears.",
    stack: ["php", "js", "css"]
  },
  {
    id: "portfolio",
    title: "PORTFOLIO",
    device: "phone",
    description: "My flat sketchbook. Tear through paper with a WebGL transition to turn the page.",
    stack: ["js", "gl", "css"]
  }
].map((project) => ({
  ...project,
  platform: "github",
  url: `https://github.com/0x101008/${project.id}`,
  frontTexture: `./textures/studio/${project.id}.webp`,
  paintedFrontTexture: `./textures/studio/${project.id}_painted.webp`
}));
gsapWithCSS.registerPlugin(Observer);
const _tempScale$1 = new Vector3();
const AUDIO_SETTINGS$3 = {
  volume: 0.6,
  distance: 2,
  rolloff: 1.5
};
const GALLERY_INTERACTION_AUDIO_SETTINGS = {
  volume: 0.6,
  // Volume for the paper clicking sound
  distance: 2,
  // Reference distance for spatial audio before it starts dropping off
  rolloff: 2
  // How fast the sound fades away (exponential)
};
const activeProjects = CONTENT_DATA.map(({ id, title, description, url, stack }) => ({
  id,
  title,
  description,
  url,
  front: `./textures/gallery/${id}.webp`,
  painted: `./textures/gallery/${id}_painted.webp`,
  techStack: stack.map((tag) => `./textures/gallery/${tag}.webp`)
}));
const badges = [...new Set(activeProjects.flatMap((project) => project.techStack))];
const PROJECT_COUNT = activeProjects.length * 3;
const GAP = 2.5;
const BIRD_WIDTH = 0.49;
const BIRD_HEIGHT = 0.35;
const RIGHT_CROP_AMOUNT = 0.2;
const GalleryRoom = ({ showRoom, onReady, isExiting, isWarmup }) => {
  const { openOverlay, isTeleporting } = useScene();
  const { showTutorial, unlockAchievement, hidePopup } = useAchievements();
  const { globalVolume, isMuted } = useAudio();
  const effectiveVolume = isMuted ? 0 : AUDIO_SETTINGS$3.volume * globalVolume;
  const audioRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (audioRef.current && audioRef.current.setVolume) {
      audioRef.current.setVolume(effectiveVolume);
    }
  }, [effectiveVolume]);
  const groupRef = reactExports.useRef();
  const [scrollOffset, setScrollOffset] = reactExports.useState(0);
  const targetScroll = reactExports.useRef(0);
  const currentScroll = reactExports.useRef(0);
  const [selectedCard, setSelectedCard] = reactExports.useState(null);
  const [globalIsAnimating, setGlobalIsAnimating] = reactExports.useState(false);
  const cardRefs = reactExports.useRef([]);
  reactExports.useEffect(() => {
    if (isExiting || isTeleporting) {
      hidePopup();
    }
  }, [isExiting, isTeleporting, hidePopup]);
  const { onBeforeCompile, animatePaint, resetPaint, uniformsData, updateRoomOrigin } = usePaintMaterial();
  const [isTransitioning, setIsTransitioning] = reactExports.useState(false);
  const wasTeleportedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (isTeleporting) wasTeleportedRef.current = true;
  }, [isTeleporting]);
  reactExports.useEffect(() => {
    if (showRoom && !isWarmup) {
      if (wasTeleportedRef.current || isTeleporting) {
        uniformsData.uPaintProgress.value = 1;
        setIsTransitioning(false);
      } else {
        setIsTransitioning(true);
        resetPaint();
        animatePaint(0.2, 2.5);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 2700);
      }
    } else {
      uniformsData.uPaintProgress.value = 1;
    }
  }, [showRoom, isWarmup, isTeleporting]);
  const handleCardClick = async (clickedIndex) => {
    if (globalIsAnimating || isTransitioning) return;
    unlockAchievement("gallery_inspect");
    if (selectedCard === clickedIndex) {
      setGlobalIsAnimating(true);
      await cardRefs.current[clickedIndex].closeCard();
      setSelectedCard(null);
      setGlobalIsAnimating(false);
    } else if (selectedCard !== null) {
      setGlobalIsAnimating(true);
      await cardRefs.current[selectedCard].closeCard();
      setSelectedCard(null);
      await cardRefs.current[clickedIndex].openCard();
      setSelectedCard(clickedIndex);
      setGlobalIsAnimating(false);
    } else {
      setGlobalIsAnimating(true);
      await cardRefs.current[clickedIndex].openCard();
      setSelectedCard(clickedIndex);
      setGlobalIsAnimating(false);
    }
  };
  const hasSignaledReady = reactExports.useRef(false);
  const frameCount = reactExports.useRef(0);
  const FRAMES_TO_WAIT = 5;
  useFrame(() => {
    updateRoomOrigin(groupRef);
    if (hasSignaledReady.current) return;
    frameCount.current++;
    if (frameCount.current >= FRAMES_TO_WAIT) {
      hasSignaledReady.current = true;
      onReady?.();
      setTimeout(() => {
        if (!isWarmup) showTutorial("gallery_inspect");
      }, 2e3);
    }
  });
  const RAILING_HEIGHT = 1.25;
  const [canHover, setCanHover] = reactExports.useState(() => typeof window !== "undefined" ? window.matchMedia("(hover: hover)").matches : true);
  reactExports.useEffect(() => {
    const mq = window.matchMedia("(hover: hover)");
    const handleHoverChange = (e) => setCanHover(e.matches);
    mq.addEventListener("change", handleHoverChange);
    return () => mq.removeEventListener("change", handleHoverChange);
  }, []);
  const textureUrls = activeProjects.map((p) => p.front);
  const projectTextures = useTexture(textureUrls);
  const paintedUrls = activeProjects.map((p) => canHover && p.painted ? p.painted : p.front);
  const paintedTextures = useTexture(paintedUrls);
  const backTextureRaw = useTexture(canHover ? "./textures/gallery/tylkartki_painted.webp" : "./textures/gallery/tylkartki.webp");
  const overlayTextureRaw = useTexture(canHover ? "./textures/gallery/przyciskdotylukartki_painted.webp" : "./textures/gallery/przyciskdotylukartki.webp");
  useTexture(badges);
  const projects = reactExports.useMemo(() => {
    return Array.from({ length: PROJECT_COUNT }).map((_, i) => {
      const projectIndex = i % activeProjects.length;
      const projectData = activeProjects[projectIndex];
      const frontTex = projectTextures[projectIndex];
      const paintedTex = paintedTextures[projectIndex];
      if (frontTex) {
        frontTex.colorSpace = SRGBColorSpace;
      }
      if (paintedTex) {
        paintedTex.colorSpace = SRGBColorSpace;
      }
      if (backTextureRaw) {
        backTextureRaw.colorSpace = SRGBColorSpace;
      }
      if (overlayTextureRaw) {
        overlayTextureRaw.colorSpace = SRGBColorSpace;
      }
      return {
        ...projectData,
        index: i,
        frontTexture: frontTex,
        paintedTexture: paintedTex !== frontTex && canHover ? paintedTex : null,
        backTexture: backTextureRaw,
        buttonTexture: overlayTextureRaw
      };
    });
  }, [projectTextures, paintedTextures, canHover, backTextureRaw, overlayTextureRaw]);
  const scrollToIndex = (index, onComplete) => {
    const totalWidth = PROJECT_COUNT * GAP;
    const targetScrollValue = index * GAP;
    const currentScrollValue = currentScroll.current;
    let diff = targetScrollValue - currentScrollValue;
    const halfWidth = totalWidth / 2;
    while (diff > halfWidth) diff -= totalWidth;
    while (diff < -halfWidth) diff += totalWidth;
    const finalTarget = currentScrollValue + diff;
    gsapWithCSS.to(targetScroll, {
      current: finalTarget,
      duration: 0.5,
      ease: "power2.inOut"
    });
    gsapWithCSS.to(currentScroll, {
      current: finalTarget,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete
    });
  };
  const lastTouchX = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const scrollObserver = Observer.create({
      target: window,
      type: "wheel,touch,pointer",
      wheelSpeed: -1,
      onWheel: (e) => {
        if (!showRoom || selectedCard !== null || globalIsAnimating || isTransitioning) return;
        const orig = e.event;
        orig.preventDefault();
        targetScroll.current += orig.deltaY * 5e-3;
      },
      onPress: (e) => {
        if (!showRoom || selectedCard !== null || globalIsAnimating || isTransitioning) return;
        const orig = e.event;
        if (orig.touches && orig.touches.length === 1) {
          lastTouchX.current = orig.touches[0].clientX;
        }
      },
      onDrag: (e) => {
        if (!showRoom || selectedCard !== null || globalIsAnimating || isTransitioning) return;
        const orig = e.event;
        if (orig.touches && orig.touches.length === 1) {
          const deltaX = lastTouchX.current - orig.touches[0].clientX;
          lastTouchX.current = orig.touches[0].clientX;
          targetScroll.current += deltaX * 8e-3;
        }
      }
    });
    return () => scrollObserver.kill();
  }, [showRoom, selectedCard, globalIsAnimating]);
  useFrame((state, delta) => {
    currentScroll.current = MathUtils.lerp(currentScroll.current, targetScroll.current, delta * 5);
  });
  const floorTexture = useTexture("./textures/gallery/floor.webp");
  const railingTexture = useTexture("./textures/gallery/railing.webp");
  const housesTexture = useTexture("./textures/gallery/domki.webp");
  const cityTexture = useTexture("./textures/gallery/miastotlo.webp");
  const birdTexture = useTexture("./textures/gallery/bird_gray.webp");
  const clothespinTexture = useTexture("./textures/gallery/klamerka.webp");
  reactExports.useEffect(() => {
    if (floorTexture) {
      floorTexture.wrapS = MirroredRepeatWrapping;
      floorTexture.wrapT = MirroredRepeatWrapping;
      floorTexture.repeat.set(0.5, 0.5 * 1.835);
      floorTexture.needsUpdate = true;
    }
    if (railingTexture) {
      railingTexture.wrapS = railingTexture.wrapT = RepeatWrapping;
      railingTexture.repeat.set(7, 1);
      railingTexture.needsUpdate = true;
    }
  }, [floorTexture, railingTexture]);
  const materials = reactExports.useMemo(() => {
    const floorMat = new MeshBasicMaterial({
      map: floorTexture,
      color: "#e0e0e0",
      side: DoubleSide
    });
    floorMat.onBeforeCompile = onBeforeCompile;
    floorMat.transparent = true;
    floorMat.needsUpdate = true;
    const ropeMat = new MeshBasicMaterial({ color: "#666666" });
    ropeMat.onBeforeCompile = onBeforeCompile;
    ropeMat.transparent = true;
    ropeMat.needsUpdate = true;
    const thresholdMat = new MeshBasicMaterial({
      color: "#e0e0e0",
      map: (() => {
        const t = new TextureLoader().load("./textures/corridor/texturadoprogow.webp");
        t.colorSpace = SRGBColorSpace;
        t.wrapS = t.wrapT = RepeatWrapping;
        t.repeat.set(15 / 2.524, 1);
        return t;
      })(),
      side: DoubleSide
    });
    thresholdMat.onBeforeCompile = onBeforeCompile;
    thresholdMat.transparent = true;
    thresholdMat.needsUpdate = true;
    return {
      floor: floorMat,
      rope: ropeMat,
      threshold: thresholdMat
    };
  }, [floorTexture, onBeforeCompile]);
  const curve = reactExports.useMemo(() => {
    return new CatmullRomCurve3([
      new Vector3(-16, 3.5, -6),
      new Vector3(-8, 2.5, -4.5),
      new Vector3(0, 1.8, -3),
      new Vector3(8, 2.5, -4.5),
      new Vector3(16, 3.5, -6)
    ]);
  }, []);
  const ropeGeometry = reactExports.useMemo(() => {
    return new TubeGeometry(curve, 64, 0.015, 8, false);
  }, [curve]);
  const floorShape = reactExports.useMemo(() => {
    const shape = new Shape();
    shape.moveTo(-1.1, -2);
    shape.lineTo(1.1, -2);
    shape.lineTo(7.5, 4);
    shape.lineTo(-7.5, 4);
    shape.lineTo(-1.1, -2);
    return shape;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, children: [
    !isWarmup && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: audioRef,
        url: "./sounds/szummiasta.mp3",
        distanceModel: "exponential",
        refDistance: AUDIO_SETTINGS$3.distance,
        rolloffFactor: AUDIO_SETTINGS$3.rolloff,
        loop: true,
        autoplay: true,
        volume: effectiveVolume
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, -0.7, -2], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          rotation: [-Math.PI / 2, 0, 0],
          position: [0, 0, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("shapeGeometry", { args: [floorShape] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("primitive", { object: materials.floor })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("line", { rotation: [-Math.PI / 2, 0, 0], position: [0, 0.01, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("bufferGeometry", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "float32BufferAttribute",
          {
            attach: "attributes-position",
            count: 2,
            array: new Float32Array([7.5, 4, 0, -7.5, 4, 0]),
            itemSize: 3
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("lineBasicMaterial", { color: "#999999", onBeforeCompile, transparent: true, needsUpdate: true })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, RAILING_HEIGHT / 2, -3.9], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [20, RAILING_HEIGHT] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: railingTexture,
            transparent: true,
            side: DoubleSide,
            alphaTest: 0.1,
            onBeforeCompile,
            customProgramCacheKey: () => "railing-paint"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [0, 0.01, -3.9],
          rotation: [-Math.PI / 2, 0, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [15, 0.15] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("primitive", { object: materials.threshold })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 1.6, -4], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("mesh", { geometry: ropeGeometry, material: materials.rope }),
        projects.map((project, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProjectCard,
          {
            index: i,
            ref: (el) => cardRefs.current[i] = el,
            project,
            clothespinTexture,
            total: PROJECT_COUNT,
            currentScroll,
            materials,
            curve,
            isSelected: selectedCard === i,
            scrollToIndex,
            onClick: handleCardClick,
            isMobile: !canHover,
            isTransitioning,
            paintProgress: uniformsData.uPaintProgress,
            roomOrigin: uniformsData.uRoomOrigin
          },
          i
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, -1, -9], scale: [1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [15, 15 / 2.357] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: housesTexture,
            transparent: true,
            alphaTest: 0.1,
            side: DoubleSide,
            onBeforeCompile
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-15, -1, -9], scale: [-1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [15, 15 / 2.357] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: housesTexture,
            transparent: true,
            alphaTest: 0.1,
            side: DoubleSide,
            onBeforeCompile
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        RightSideHouses,
        {
          texture: housesTexture,
          baseWidth: 15,
          baseHeight: 15 / 2.357,
          cropAmount: RIGHT_CROP_AMOUNT
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 3.4, -17], scale: [1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [30, 30 / 2.357] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: cityTexture,
            transparent: true,
            alphaTest: 0.1,
            side: DoubleSide,
            onBeforeCompile
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-30, 3.4, -17], scale: [-1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [30, 30 / 2.357] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: cityTexture,
            transparent: true,
            alphaTest: 0.1,
            side: DoubleSide,
            onBeforeCompile
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [30, 3.4, -17], scale: [-1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [30, 30 / 2.357] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: cityTexture,
            transparent: true,
            alphaTest: 0.1,
            side: DoubleSide,
            onBeforeCompile
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FlyingBird, { texture: birdTexture }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryClouds, { count: 65, seed: 123 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 5, -20], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("sphereGeometry", { args: [40, 32, 32] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#f0f0f0", side: BackSide, transparent: true, opacity: 0.5, onBeforeCompile })
      ] })
    ] })
  ] });
};
const FlyingBird = ({ texture }) => {
  const birdRef = reactExports.useRef();
  const startX = -25;
  const endX = 25;
  const speed = 2.5;
  const velocityY = reactExports.useRef(0);
  const gravity = -12;
  const jumpStrength = 5.5;
  const jumpInterval = reactExports.useRef(0);
  useFrame((state, delta) => {
    if (!birdRef.current) return;
    const safeDelta = Math.min(delta, 0.05);
    birdRef.current.position.x += speed * safeDelta;
    if (birdRef.current.position.x > endX) {
      birdRef.current.position.x = startX;
      birdRef.current.position.y = 4.5;
      velocityY.current = 0;
      jumpInterval.current = 0;
      birdRef.current.rotation.z = 0;
    }
    velocityY.current += gravity * safeDelta;
    birdRef.current.position.y += velocityY.current * safeDelta;
    jumpInterval.current -= safeDelta;
    if (jumpInterval.current <= 0 || birdRef.current.position.y < 3.2) {
      velocityY.current = jumpStrength;
      jumpInterval.current = 0.9 + Math.random() * 0.3;
    }
    if (birdRef.current.position.y < 3) {
      birdRef.current.position.y = 3;
      velocityY.current = jumpStrength;
    }
    if (birdRef.current.position.y > 6.5) {
      birdRef.current.position.y = 6.5;
      velocityY.current = 0;
    }
    const targetRotationZ = MathUtils.clamp(velocityY.current * 0.05, -Math.PI / 6, Math.PI / 8);
    birdRef.current.rotation.z = MathUtils.lerp(birdRef.current.rotation.z, targetRotationZ, safeDelta * 8);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: birdRef, position: [startX, 4.5, -10], scale: [BIRD_WIDTH, BIRD_HEIGHT, 1], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.5, 1.5] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#e0e0e0",
        map: texture,
        transparent: true,
        alphaTest: 0.1,
        side: DoubleSide
      }
    )
  ] });
};
const ProjectCard = reactExports.memo(reactExports.forwardRef(({ index, project, clothespinTexture, currentScroll, materials, curve, isSelected, scrollToIndex, onClick, isMobile, isTransitioning, paintProgress, roomOrigin }, ref) => {
  const cardRef = reactExports.useRef();
  const paperRef = reactExports.useRef();
  const materialRef = reactExports.useRef();
  const textRef = reactExports.useRef();
  const buttonGroupRef = reactExports.useRef();
  const detailsGroupRef = reactExports.useRef();
  const techStackGroupRef = reactExports.useRef();
  const detailsTextRef1 = reactExports.useRef();
  const detailsTextRef2 = reactExports.useRef();
  const techTextRef = reactExports.useRef();
  const openTextRef = reactExports.useRef();
  const [hovered, setHovered] = reactExports.useState(false);
  const [btnHovered, setBtnHovered] = reactExports.useState(false);
  const [isAnimating, setIsAnimating] = reactExports.useState(false);
  const [isScrolling, setIsScrolling] = reactExports.useState(false);
  const swaySpeed = reactExports.useRef(Math.random() * 0.2 + 0.3);
  const swayOffset = reactExports.useRef(Math.random() * 100);
  const paperAudioRef = reactExports.useRef();
  const { globalVolume, isMuted } = useAudio();
  const playPaperSound = () => {
    if (paperAudioRef.current) {
      const vol = isMuted ? 0 : GALLERY_INTERACTION_AUDIO_SETTINGS.volume * globalVolume;
      paperAudioRef.current.setVolume(vol);
      if (paperAudioRef.current.isPlaying) paperAudioRef.current.stop();
      paperAudioRef.current.play();
    }
  };
  reactExports.useImperativeHandle(ref, () => ({
    closeCard: () => {
      return new Promise((resolve) => {
        setIsAnimating(true);
        playPaperSound();
        const timeline = gsapWithCSS.timeline({
          onComplete: () => {
            setIsAnimating(false);
            resolve();
            if (project.paintedTexture && materialRef.current) {
              gsapWithCSS.to(materialRef.current, {
                uProgress: 0,
                duration: 0.5,
                ease: "power2.out",
                overwrite: "auto"
              });
            }
          }
        });
        const localBaseY = -1.1;
        timeline.to(paperRef.current.position, {
          y: localBaseY + 0.6,
          x: 0,
          z: 1,
          duration: 0.35,
          ease: "power2.in"
        });
        timeline.to(paperRef.current.rotation, {
          x: 0.5,
          z: -0.05,
          y: 0,
          duration: 0.35,
          ease: "power2.in"
        }, "<");
        if (materialRef.current) {
          timeline.to(materialRef.current, {
            bend: 0.6,
            duration: 0.3,
            ease: "power2.in"
          }, "<");
        }
        timeline.to(paperRef.current.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.3,
          ease: "sine.inOut"
        }, "<");
        timeline.to(paperRef.current.position, {
          y: localBaseY,
          x: 0,
          z: 0,
          duration: 0.25,
          ease: "power3.out"
        });
        timeline.to(paperRef.current.rotation, {
          x: 0,
          y: 0,
          z: 0,
          duration: 0.25,
          ease: "power3.out"
        }, "<");
        if (materialRef.current) {
          timeline.to(materialRef.current, {
            bend: 0,
            duration: 0.3,
            ease: "power2.out"
          }, "<");
        }
      });
    },
    openCard: () => {
      return new Promise((resolve) => {
        setIsScrolling(true);
        scrollToIndex(index, () => {
          setIsScrolling(false);
          setIsAnimating(true);
          playPaperSound();
          const isMobile2 = window.innerWidth < 768;
          const targetX_World = 0;
          const targetY_World = isMobile2 ? -0.2 : 0.1;
          const targetZ_World = isMobile2 ? 0.5 : 1.5;
          const parentPos = cardRef.current.position;
          const targetX = targetX_World - parentPos.x;
          const targetY = targetY_World - parentPos.y;
          const targetZ = targetZ_World - parentPos.z;
          const timeline = gsapWithCSS.timeline({
            onComplete: () => {
              setIsAnimating(false);
              resolve();
            }
          });
          timeline.to(cardRef.current.rotation, {
            x: 0,
            y: 0,
            z: 0,
            duration: 0.3,
            ease: "power2.out"
          }, 0);
          if (materialRef.current) materialRef.current.bend = 0;
          const localBaseY = -1.1;
          timeline.to(paperRef.current.position, {
            y: localBaseY - 0.5,
            duration: 0.15,
            ease: "power2.out"
          });
          timeline.to(paperRef.current.rotation, {
            x: 0.5,
            z: -0.05,
            duration: 0.15,
            ease: "power2.out"
          }, "<");
          if (materialRef.current) {
            timeline.to(materialRef.current, {
              bend: 0.8,
              duration: 0.15,
              ease: "power2.out"
            }, "<");
            if (project.paintedTexture) {
              gsapWithCSS.to(materialRef.current, {
                uProgress: 1,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto"
              });
            }
          }
          timeline.to(paperRef.current.position, {
            y: localBaseY + 1.5,
            x: targetX * 0.2,
            z: targetZ * 0.2,
            duration: 0.4,
            ease: "power1.out"
          });
          timeline.to(paperRef.current.rotation, {
            x: Math.PI * 0.8,
            z: 0.05,
            y: -0.02,
            duration: 0.4,
            ease: "power1.inOut"
          }, "<");
          if (materialRef.current) {
            timeline.to(materialRef.current, {
              bend: -0.3,
              duration: 0.4,
              ease: "power1.inOut"
            }, "<");
          }
          timeline.to(paperRef.current.position, {
            y: targetY,
            x: targetX,
            z: targetZ,
            duration: 0.4,
            ease: "power3.out"
          });
          timeline.to(paperRef.current.rotation, {
            x: Math.PI,
            y: 0,
            z: 0,
            duration: 0.4,
            ease: "power3.out"
          }, "<");
          if (materialRef.current) {
            timeline.to(materialRef.current, {
              bend: 0,
              duration: 0.5,
              ease: "power2.out"
            }, "<");
          }
          timeline.to(paperRef.current.scale, {
            x: 1.1,
            y: 1.1,
            z: 1.1,
            duration: 0.3,
            ease: "sine.out"
          }, "-=0.4");
        });
      });
    }
  }));
  const handleClick = (e) => {
    e.stopPropagation();
    if (onClick) onClick(index);
  };
  reactExports.useEffect(() => {
    if (btnHovered && isSelected) {
      document.body.style.cursor = "pointer";
    } else if (hovered && !isSelected) {
      document.body.style.cursor = "pointer";
    } else {
      document.body.style.cursor = "auto";
    }
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, isSelected, btnHovered]);
  useFrame((state) => {
    if (!cardRef.current) return;
    if (textRef.current && paintProgress) {
      const p = paintProgress.value;
      const expectedOpacity = p >= 1 ? 1 : MathUtils.clamp((p - 0.3) * 2, 0, 1);
      if (textRef.current.fillOpacity !== expectedOpacity) {
        const applyOpacity = (ref2) => {
          if (ref2.current) {
            ref2.current.fillOpacity = expectedOpacity;
            if (ref2.current.material) {
              ref2.current.material.opacity = expectedOpacity;
              ref2.current.material.transparent = true;
            }
          }
        };
        applyOpacity(textRef);
        applyOpacity(detailsTextRef1);
        applyOpacity(detailsTextRef2);
        applyOpacity(techTextRef);
        applyOpacity(openTextRef);
      }
    }
    if (textRef.current && materialRef.current) {
      const y = textRef.current.position.y;
      const uBend = materialRef.current.bend;
      const uWindStrength = materialRef.current.windStrength || 0;
      const uTime = state.clock.getElapsedTime();
      const bendAmount = Math.pow(y, 2) * uBend;
      const totalWind = 0.02 + uWindStrength;
      const flutter = Math.sin(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      textRef.current.position.z = bendAmount + flutter + 0.02;
      const dz_dy = 2 * y * uBend + 2 * Math.cos(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      textRef.current.rotation.x = Math.atan(dz_dy);
    }
    if (buttonGroupRef.current && materialRef.current) {
      const y = buttonGroupRef.current.position.y;
      const uBend = materialRef.current.bend;
      const uWindStrength = materialRef.current.windStrength || 0;
      const uTime = state.clock.getElapsedTime();
      const bendAmount = Math.pow(y, 2) * uBend;
      const totalWind = 0.02 + uWindStrength;
      const flutter = Math.sin(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      buttonGroupRef.current.position.z = bendAmount + flutter - 0.03;
      const dz_dy = 2 * y * uBend + 2 * Math.cos(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      buttonGroupRef.current.rotation.x = Math.PI + Math.atan(dz_dy);
      const targetScale = btnHovered ? 1.08 : 1;
      buttonGroupRef.current.scale.lerp(_tempScale$1.set(targetScale, targetScale, 1), 0.15);
    }
    if (detailsGroupRef.current && materialRef.current) {
      const y = detailsGroupRef.current.position.y;
      const uBend = materialRef.current.bend;
      const uWindStrength = materialRef.current.windStrength || 0;
      const uTime = state.clock.getElapsedTime();
      const bendAmount = Math.pow(y, 2) * uBend;
      const totalWind = 0.02 + uWindStrength;
      const flutter = Math.sin(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      detailsGroupRef.current.position.z = bendAmount + flutter - 0.03;
      const dz_dy = 2 * y * uBend + 2 * Math.cos(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      detailsGroupRef.current.rotation.x = Math.PI + Math.atan(dz_dy);
    }
    if (techStackGroupRef.current && materialRef.current) {
      const y = techStackGroupRef.current.position.y;
      const uBend = materialRef.current.bend;
      const uWindStrength = materialRef.current.windStrength || 0;
      const uTime = state.clock.getElapsedTime();
      const bendAmount = Math.pow(y, 2) * uBend;
      const totalWind = 0.02 + uWindStrength;
      const flutter = Math.sin(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      techStackGroupRef.current.position.z = bendAmount + flutter - 0.03;
      const dz_dy = 2 * y * uBend + 2 * Math.cos(uTime * 2 + y * 2) * totalWind * (1 + Math.abs(uBend * 3));
      techStackGroupRef.current.rotation.x = Math.PI + Math.atan(dz_dy);
    }
    if (isAnimating || isSelected) return;
    const totalWidth = PROJECT_COUNT * GAP;
    let rawX = index * GAP - currentScroll.current;
    const halfWidth = totalWidth / 2;
    let displayX = ((rawX + halfWidth) % totalWidth + totalWidth) % totalWidth - halfWidth;
    const u = (displayX + 16) / 32;
    const safeU = MathUtils.clamp(u, 0, 1);
    const pointOnCurve = curve.getPointAt(safeU);
    cardRef.current.position.set(pointOnCurve.x, pointOnCurve.y, pointOnCurve.z);
    const time = state.clock.getElapsedTime();
    const wind = Math.sin(time * swaySpeed.current + swayOffset.current) * 0.05;
    cardRef.current.rotation.z = wind;
    cardRef.current.rotation.x = 0;
    const dist = Math.abs(displayX);
    const scale = MathUtils.clamp(1 - dist / 50, 0.7, 1);
    cardRef.current.scale.setScalar(scale);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "group",
    {
      ref: cardRef,
      onClick: handleClick,
      onPointerEnter: (e) => {
        if (isMobile || isTransitioning) return;
        e.stopPropagation();
        setHovered(true);
        if (materialRef.current && project.paintedTexture && !isSelected) {
          gsapWithCSS.to(materialRef.current, {
            uProgress: 1,
            duration: 0.8,
            ease: "power2.out",
            overwrite: "auto"
          });
        }
      },
      onPointerLeave: (e) => {
        if (isMobile || isTransitioning) return;
        e.stopPropagation();
        setHovered(false);
        if (materialRef.current && project.paintedTexture && !isSelected) {
          gsapWithCSS.to(materialRef.current, {
            uProgress: 0,
            duration: 0.5,
            ease: "power2.out",
            overwrite: "auto"
          });
        }
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, -0.08, 0.15], rotation: [0, 0, Math.PI], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.3, 0.2] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#ffffff",
              map: clothespinTexture,
              transparent: true,
              alphaTest: 0.1,
              side: DoubleSide
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "group",
          {
            ref: paperRef,
            position: [0, -1.1, 0],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.5, 2, 16, 16] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  PaperMaterial,
                  {
                    ref: materialRef,
                    color: "#ffffff",
                    map: project.frontTexture,
                    mapBack: project.backTexture,
                    mapPainted: project.paintedTexture,
                    side: DoubleSide,
                    roughness: 0.6,
                    paintProgress,
                    roomOrigin
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "group",
                {
                  ref: buttonGroupRef,
                  position: [0, 0.75, 0],
                  rotation: [Math.PI, 0, 0],
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.2, 1.2 / 3.613] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "meshBasicMaterial",
                        {
                          color: "#ffffff",
                          map: project.buttonTexture,
                          transparent: true,
                          alphaTest: 0.05
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Text2,
                      {
                        ref: openTextRef,
                        position: [0, 0, 0.01],
                        fontSize: 0.11,
                        color: btnHovered ? "#333333" : "#1c1c1c",
                        font: "./fonts/CabinSketch-Bold.sub.ttf",
                        anchorX: "center",
                        anchorY: "middle",
                        fillOpacity: 0,
                        children: "OPEN PROJECT"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "mesh",
                      {
                        position: [0, 0, 0.02],
                        onClick: (e) => {
                          if (isSelected && !isTransitioning) {
                            e.stopPropagation();
                            window.open(project.url, "_blank", "noopener,noreferrer");
                          }
                        },
                        onPointerEnter: (e) => {
                          if (isSelected && !isTransitioning) {
                            e.stopPropagation();
                            setBtnHovered(true);
                          }
                        },
                        onPointerLeave: (e) => {
                          if (isSelected && !isTransitioning) {
                            e.stopPropagation();
                          }
                          setBtnHovered(false);
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.2, 1.2 / 3.613] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", transparent: true, opacity: 0 })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "group",
                {
                  ref: detailsGroupRef,
                  position: [0, -0.5, 0],
                  rotation: [Math.PI, 0, 0],
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Text2,
                      {
                        ref: detailsTextRef1,
                        position: [0, 0.28, 0.01],
                        fontSize: 0.1,
                        color: "#1c1c1c",
                        font: "./fonts/CabinSketch-Bold.sub.ttf",
                        anchorX: "center",
                        anchorY: "middle",
                        fillOpacity: 0,
                        children: "PROJECT DETAILS:"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Text2,
                      {
                        ref: detailsTextRef2,
                        position: [0, 0.2, 0.01],
                        fontSize: 0.06,
                        color: "#333333",
                        font: "./fonts/CabinSketch-Bold.sub.ttf",
                        anchorX: "center",
                        anchorY: "top",
                        maxWidth: 1.1,
                        lineHeight: 1.4,
                        textAlign: "center",
                        fillOpacity: 0,
                        children: project.description
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "group",
                {
                  ref: techStackGroupRef,
                  position: [0, 0.3, 0],
                  rotation: [Math.PI, 0, 0],
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Text2,
                      {
                        ref: techTextRef,
                        position: [0, 0.15, 0.01],
                        fontSize: 0.08,
                        color: "#1c1c1c",
                        font: "./fonts/CabinSketch-Bold.sub.ttf",
                        anchorX: "center",
                        anchorY: "middle",
                        fillOpacity: 0,
                        children: "TECH STACK"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -0.05, 0.01], children: project.techStack && project.techStack.map((logoPath, idx) => {
                      const spacing = 0.3;
                      const startX = -((project.techStack.length - 1) * spacing) / 2;
                      const xPos = startX + idx * spacing;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(TechStackLogo, { path: logoPath, position: [xPos, 0, 0] }, idx);
                    }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Text2,
                {
                  ref: textRef,
                  position: [0, 0.7, 0],
                  fontSize: 0.16,
                  color: "#1c1c1c",
                  font: "./fonts/CabinSketch-Bold.sub.ttf",
                  anchorX: "center",
                  anchorY: "middle",
                  fillOpacity: 0,
                  children: project.title
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                PositionalAudio,
                {
                  ref: paperAudioRef,
                  url: "./sounds/papersound.mp3",
                  distanceModel: "exponential",
                  rolloffFactor: GALLERY_INTERACTION_AUDIO_SETTINGS.rolloff,
                  refDistance: GALLERY_INTERACTION_AUDIO_SETTINGS.distance,
                  loop: false
                }
              )
            ]
          }
        )
      ]
    }
  );
}));
const RightSideHouses = ({ texture, baseWidth, baseHeight, cropAmount }) => {
  const croppedTexture = reactExports.useMemo(() => {
    const t = texture.clone();
    t.offset.x = cropAmount;
    t.repeat.x = 1 - cropAmount;
    t.needsUpdate = true;
    return t;
  }, [texture, cropAmount]);
  const newWidth = baseWidth * (1 - cropAmount);
  const newX = 7.5 + newWidth / 2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [newX, -1, -9], scale: [-1, 1, 1], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [newWidth, baseHeight] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#e0e0e0",
        map: croppedTexture,
        transparent: true,
        alphaTest: 0.1,
        side: DoubleSide
      }
    )
  ] });
};
const TechStackLogo = ({ path, position }) => {
  const texture = useTexture(path);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.17, 0.17] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#ffffff",
        map: texture,
        transparent: true
      }
    )
  ] });
};
const PARTICLE_COUNT = 60;
const VERTICAL_SPREAD = 25;
const BASE_OPACITY = 0.18;
const LOOP_BOTTOM = -15;
const LOOP_TOP = 15;
const LOOP_HEIGHT = LOOP_TOP - LOOP_BOTTOM;
const SYMBOLS = [
  // Code brackets - larger
  { text: "{/}", size: 0.8, weight: 2 },
  { text: "</>", size: 0.8, weight: 2 },
  { text: "{ }", size: 0.7, weight: 1 },
  { text: "{ . }", size: 0.7, weight: 1 },
  // Operators & punctuation - medium
  { text: ";", size: 0.5, weight: 3 },
  { text: "::", size: 0.4, weight: 2 },
  { text: "=>", size: 0.5, weight: 2 },
  { text: "//", size: 0.5, weight: 2 },
  { text: "&&", size: 0.4, weight: 1 },
  // Binary - small scattered
  { text: "0", size: 0.3, weight: 4 },
  { text: "1", size: 0.3, weight: 4 },
  { text: "01", size: 0.35, weight: 3 },
  { text: "0101", size: 0.4, weight: 2 },
  { text: "00", size: 0.35, weight: 2 },
  // Arrows & misc
  { text: "^", size: 0.4, weight: 2 },
  { text: ">", size: 0.4, weight: 1 },
  { text: "<", size: 0.4, weight: 1 },
  { text: "x", size: 0.3, weight: 2 },
  { text: ".", size: 0.25, weight: 3 },
  { text: "o", size: 0.3, weight: 2 },
  // Pixel-like patterns
  { text: "##\n#", size: 0.25, weight: 2 },
  { text: "# #\n #", size: 0.25, weight: 1 },
  { text: "###", size: 0.2, weight: 2 }
];
const getRandomSymbol = () => {
  const totalWeight = SYMBOLS.reduce((sum, s) => sum + s.weight, 0);
  let random = Math.random() * totalWeight;
  for (const symbol of SYMBOLS) {
    random -= symbol.weight;
    if (random <= 0) return symbol;
  }
  return SYMBOLS[0];
};
const generateParticles = () => {
  const particles = [];
  const X_SPREAD = 50;
  const Z_MIN = -4;
  const Z_MAX = -8;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const symbol = getRandomSymbol();
    const x = (Math.random() - 0.5) * X_SPREAD;
    const y = (Math.random() - 0.5) * VERTICAL_SPREAD;
    const z = Z_MIN + Math.random() * (Z_MAX - Z_MIN);
    particles.push({
      id: i,
      symbol,
      position: new Vector3(x, y, z),
      // Initial position
      initialX: x,
      // Store for logic
      z,
      // Store for logic
      initialY: y,
      rotation: Math.random() * Math.PI * 2,
      driftSpeed: 0.1 + Math.random() * 0.2,
      rotationSpeed: (Math.random() - 0.5) * 0.3,
      parallaxFactor: 0.3 + Math.random() * 0.7,
      phaseOffset: Math.random() * Math.PI * 2,
      opacity: BASE_OPACITY * (0.5 + Math.random() * 0.5)
    });
  }
  return particles;
};
const FloatingCodeParticles = ({ towerRotationRef, fallOffsetRef }) => {
  const particles = reactExports.useMemo(() => generateParticles(), []);
  const meshRefs = reactExports.useRef([]);
  const smoothRotation = reactExports.useRef(0);
  const particleYOffsets = reactExports.useRef(particles.map(() => 0));
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const towerRotation = towerRotationRef?.current || 0;
    const fallVelocity = fallOffsetRef?.current || 0;
    smoothRotation.current = MathUtils.lerp(smoothRotation.current, towerRotation, 0.08);
    const WRAP_WIDTH = 50;
    const HALF_WIDTH = WRAP_WIDTH / 2;
    particles.forEach((particle, index) => {
      const mesh = meshRefs.current[index];
      if (!mesh) return;
      particleYOffsets.current[index] -= fallVelocity * delta * particle.parallaxFactor * 1.5;
      const floatY = Math.sin(time * particle.driftSpeed + particle.phaseOffset) * 0.3;
      let finalY = particle.initialY + particleYOffsets.current[index] + floatY;
      while (finalY < LOOP_BOTTOM) {
        particleYOffsets.current[index] += LOOP_HEIGHT;
        finalY += LOOP_HEIGHT;
      }
      while (finalY > LOOP_TOP) {
        particleYOffsets.current[index] -= LOOP_HEIGHT;
        finalY -= LOOP_HEIGHT;
      }
      mesh.position.y = finalY;
      const rotationOffset = smoothRotation.current * 5;
      let finalX = particle.initialX + rotationOffset * particle.parallaxFactor;
      finalX = ((finalX + HALF_WIDTH) % WRAP_WIDTH + WRAP_WIDTH) % WRAP_WIDTH - HALF_WIDTH;
      mesh.position.x = finalX;
      mesh.position.z = particle.z;
      mesh.rotation.z = particle.rotation + time * particle.rotationSpeed;
    });
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, 0, -10], children: particles.map((particle, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Text2,
    {
      ref: (el) => {
        meshRefs.current[index] = el;
      },
      position: particle.position,
      fontSize: particle.symbol.size,
      color: "#1a1a1a",
      anchorX: "center",
      anchorY: "middle",
      fillOpacity: particle.opacity,
      font: "./fonts/CabinSketch-Bold.sub.ttf",
      children: particle.symbol.text
    },
    particle.id
  )) });
};
class RevealMaterial extends MeshBasicMaterial {
  constructor(params = {}) {
    super(params);
    this._uProgress = 0;
    this._shader = null;
    this._paintProgress = null;
    this._roomOrigin = null;
    this._paintConfig = {
      dirX: 0,
      dirY: -1,
      dirZ: 0,
      startDist: -25,
      endDist: 25,
      noiseAxes: "xz"
    };
  }
  get uProgress() {
    return this._uProgress;
  }
  set uProgress(v) {
    this._uProgress = v;
    if (this._shader) {
      this._shader.uniforms.uProgress.value = v;
    }
  }
  get paintUniforms() {
    return { uPaintProgress: this._paintProgress, uRoomOrigin: this._roomOrigin };
  }
  set paintUniforms(v) {
    if (!v) return;
    this._paintProgress = v.uPaintProgress;
    this._roomOrigin = v.uRoomOrigin;
  }
  get paintConfig() {
    return this._paintConfig;
  }
  set paintConfig(v) {
    if (!v) return;
    this._paintConfig = { ...this._paintConfig, ...v };
  }
  // Ensure Three.js doesn't reuse a cached standard shader program
  customProgramCacheKey() {
    return this._paintProgress ? "RevealMaterial_v3_paint" : "RevealMaterial_v3";
  }
  onBeforeCompile(shader) {
    this._shader = shader;
    shader.uniforms.uProgress = { value: this._uProgress };
    const hasPaint = !!this._paintProgress;
    if (hasPaint) {
      shader.uniforms.uPaintProgress = this._paintProgress;
      shader.uniforms.uRoomOrigin = this._roomOrigin;
    }
    if (hasPaint) {
      shader.vertexShader = `
                varying vec3 vWorldPositionColor;
                ${shader.vertexShader}
            `;
      shader.vertexShader = shader.vertexShader.replace(
        "#include <worldpos_vertex>",
        `
                #include <worldpos_vertex>
                vWorldPositionColor = (modelMatrix * vec4(position, 1.0)).xyz;
                `
      );
    }
    const paintUniformsStr = hasPaint ? `
            uniform float uPaintProgress;
            uniform vec3 uRoomOrigin;
            varying vec3 vWorldPositionColor;
        ` : "";
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      /* glsl */
      `#include <common>
            uniform float uProgress;
            ${paintUniformsStr}

            float revealRand(vec2 n) { 
                return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
            }

            float revealNoise(vec2 p){
                vec2 ip = floor(p);
                vec2 u = fract(p);
                u = u*u*(3.0-2.0*u);
                float res = mix(
                    mix(revealRand(ip),revealRand(ip+vec2(1.0,0.0)),u.x),
                    mix(revealRand(ip+vec2(0.0,1.0)),revealRand(ip+vec2(1.0,1.0)),u.x),u.y);
                return res*res;
            }
            `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      /* glsl */
      `#include <alphatest_fragment>

            // Brush-stroke reveal: progressively discard pixels from bottom to top
            if (uProgress > 0.001) {
                float rn = revealNoise(vMapUv * 15.0) * 0.15;
                float maskValue = (1.0 - vMapUv.y) + rn;
                float threshold = uProgress * 1.5;
                if (maskValue < threshold) discard;
            }
            `
    );
    if (hasPaint) {
      const noiseComp = this._paintConfig.noiseAxes === "xz" ? "localPos.xz" : this._paintConfig.noiseAxes === "xy" ? "localPos.xy" : "localPos.yz";
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <dithering_fragment>",
        /* glsl */
        `#include <dithering_fragment>

                // === PAINT TRANSITION ===
                vec3 localPos = vWorldPositionColor - uRoomOrigin;
                vec3 revealDir = normalize(vec3(${this._paintConfig.dirX.toFixed(1)}, ${this._paintConfig.dirY.toFixed(1)}, ${this._paintConfig.dirZ.toFixed(1)}));
                
                float pStartDist = ${this._paintConfig.startDist.toFixed(1)};
                float pEndDist = ${this._paintConfig.endDist.toFixed(1)};
                float pTargetDist = mix(pStartDist, pEndDist, uPaintProgress);
                float pDistFromPlane = pTargetDist - dot(localPos, revealDir);
                
                float pn = revealNoise(${noiseComp} * 2.0) * 2.0;
                float pn2 = revealNoise(${noiseComp} * 8.0) * 0.5;
                float pBoundary = pDistFromPlane + pn + pn2;
                
                if (pBoundary < 0.0) {
                    discard;
                }
                
                if (uPaintProgress < 0.999 && pBoundary < 2.0) {
                    float pGlow = smoothstep(2.0, 0.0, pBoundary);
                    gl_FragColor.rgb += vec3(pGlow * 0.4, pGlow * 0.5, pGlow * 0.7);
                }
                `
      );
    }
  }
}
extend({ RevealMaterial });
const isTouchDevice = () => {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
};
const STUDIO_PAINT_CONFIG = {
  dirX: 0,
  dirY: -1,
  // Kierunek: od góry (-1) do dołu
  dirZ: 0,
  startDist: -10,
  // Początek fali
  endDist: 10,
  // Koniec fali
  noiseAxes: "xz"
  // Płaszczyzna szumu
};
const AUDIO_SETTINGS$2 = {
  volume: 1,
  distance: 2,
  rolloff: 1
};
const CAMERA_Y_OFFSET = -6;
const CAMERA_ZOOM_DISTANCE = 3;
const CAMERA_PAN_RIGHT = 1;
const TOWER_RADIUS = 2.2;
const MONITORS_PER_RING = 4;
const FALL_SPEED = 0.3;
const TOWER_HEIGHT = 12;
const VERTICAL_SPACING = 2.5;
const TOWER_Y_START = -5;
const TOWER_Z_START = -10;
const StudioRoom = ({ showRoom, onReady, isExiting, isWarmup }) => {
  const groupRef = reactExports.useRef();
  const towerRef = reactExports.useRef();
  const { camera, size } = useThree();
  const responsiveParams = reactExports.useMemo(() => {
    const isMobile = size.width < 768;
    const isTablet = size.width < 1024 && size.width >= 768;
    return {
      zoomDistance: isMobile ? 2 : isTablet ? 3 : CAMERA_ZOOM_DISTANCE,
      panRight: isMobile ? 0 : isTablet ? 0.5 : Math.max(0.3, size.width / 1920 * CAMERA_PAN_RIGHT),
      panDown: isMobile ? 9.7 : 0,
      // Positive = camera DOWN = monitor at TOP
      yOffset: isMobile ? 2.5 : isTablet ? -3 : CAMERA_Y_OFFSET,
      towerRadius: isMobile ? 1.5 : isTablet ? 1.8 : TOWER_RADIUS,
      isMobile
      // Pass through boolean
    };
  }, [size.width]);
  const originalCameraY = reactExports.useRef(null);
  const originalCameraZ = reactExports.useRef(null);
  const originalCameraX = reactExports.useRef(null);
  const isDraggingRef = reactExports.useRef(false);
  const lastXRef = reactExports.useRef(0);
  const dragDistance = reactExports.useRef(0);
  const rotationVelocity = reactExports.useRef(0);
  const autoRotationSpeed = reactExports.useRef(0.12);
  const DRAG_SENSITIVITY = 8e-3;
  const FRICTION = 0.98;
  const fallSpeed = reactExports.useRef(FALL_SPEED);
  const BASE_FALL_SPEED = FALL_SPEED;
  const SCROLL_SENSITIVITY = 6e-3;
  const SWIPE_SENSITIVITY = 5e-3;
  const SPEED_DECAY = 0.985;
  const [selectedMonitor, setSelectedMonitor] = reactExports.useState(null);
  const [isAnimating, setIsAnimating] = reactExports.useState(false);
  const { openOverlay, overlayContent, isTeleporting } = useScene();
  const { showTutorial, unlockAchievement, hidePopup } = useAchievements();
  const { globalVolume, isMuted } = useAudio();
  const effectiveVolume = isMuted ? 0 : AUDIO_SETTINGS$2.volume * globalVolume;
  const activeContent = CONTENT_DATA;
  const audioRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (audioRef.current && audioRef.current.setVolume) {
      audioRef.current.setVolume(effectiveVolume);
    }
  }, [effectiveVolume]);
  reactExports.useEffect(() => {
    if (isExiting || isTeleporting) {
      hidePopup();
    }
  }, [isExiting, isTeleporting, hidePopup]);
  const { onBeforeCompile: paintOnBeforeCompile, animatePaint, resetPaint, uniformsData: paintUniforms, updateRoomOrigin } = usePaintMaterial(STUDIO_PAINT_CONFIG);
  const [isTransitioning, setIsTransitioning] = reactExports.useState(false);
  const wasTeleportedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (isTeleporting) wasTeleportedRef.current = true;
  }, [isTeleporting]);
  reactExports.useEffect(() => {
    if (showRoom && !isWarmup) {
      if (wasTeleportedRef.current || isTeleporting) {
        paintUniforms.uPaintProgress.value = 1;
        setIsTransitioning(false);
      } else {
        setIsTransitioning(true);
        resetPaint();
        animatePaint(0.2, 2.5);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 2700);
      }
    } else {
      paintUniforms.uPaintProgress.value = 1;
    }
  }, [showRoom, isWarmup, isTeleporting]);
  const monitorOffsets = reactExports.useRef([]);
  const monitorRefs = reactExports.useRef([]);
  const particleTowerRotation = reactExports.useRef(0);
  const particleFallOffset = reactExports.useRef(0);
  const hasSignaledReady = reactExports.useRef(false);
  const frameCount = reactExports.useRef(0);
  const FRAMES_TO_WAIT = 5;
  useFrame(() => {
    updateRoomOrigin(groupRef);
    if (hasSignaledReady.current) return;
    frameCount.current++;
    if (frameCount.current >= FRAMES_TO_WAIT) {
      hasSignaledReady.current = true;
      onReady?.();
      if (!isWarmup) setTimeout(() => showTutorial("studio_interact"), 2e3);
    }
  });
  const monitorData = reactExports.useMemo(() => {
    const items = [];
    let shuffledContent = [...activeContent].sort(() => 0.5 - Math.random());
    if (shuffledContent.length > 0) {
      while (shuffledContent.length < 48) {
        shuffledContent = [...shuffledContent, ...[...activeContent].sort(() => 0.5 - Math.random())];
      }
    }
    const totalMonitors = shuffledContent.length;
    const ringsNeeded = Math.ceil(totalMonitors / MONITORS_PER_RING);
    let contentIndex = 0;
    const currentRadius = responsiveParams.towerRadius;
    for (let ring = 0; ring < ringsNeeded && contentIndex < shuffledContent.length; ring++) {
      const angleStep = Math.PI * 2 / MONITORS_PER_RING;
      const angleOffset = ring % 2 === 0 ? 0 : angleStep / 2;
      for (let i = 0; i < MONITORS_PER_RING && contentIndex < shuffledContent.length; i++) {
        const contentItem = shuffledContent[contentIndex];
        const platform = PLATFORM_CONFIG[contentItem.platform] || {
          shape: contentItem.device || "monitor",
          color: "#ffffff",
          accentColor: "#cccccc",
          icon: "🌐",
          label: contentItem.platform || "Web"
        };
        const angle = i * angleStep + angleOffset;
        const x = Math.cos(angle) * currentRadius;
        const z = Math.sin(angle) * currentRadius;
        const baseY = ring * VERTICAL_SPACING;
        const yJitter = (Math.sin(contentIndex * 1.7) + Math.cos(contentIndex * 2.3)) * 0.4;
        const finalY = baseY + yJitter;
        let width, height, depth;
        const deviceShape = contentItem.device || platform.shape || "monitor";
        switch (deviceShape) {
          case "tv":
            width = 1.6;
            height = 1.187;
            depth = 1;
            break;
          case "monitor":
            width = 1.6;
            height = 1;
            depth = 0.15;
            break;
          case "phone":
            width = 0.6;
            height = 1.139;
            depth = 0.1;
            break;
          default:
            width = 1.4;
            height = 1;
            depth = 0.6;
        }
        items.push({
          ...contentItem,
          index: contentIndex,
          x,
          baseY: finalY,
          // Staggered Y position
          z,
          width,
          height,
          depth,
          angle,
          rot: -angle + Math.PI / 2,
          platformConfig: platform,
          isLatest: false
        });
        contentIndex++;
      }
    }
    monitorOffsets.current = items.map(() => 0);
    const minBaseY = items.length > 0 ? Math.min(...items.map((m) => m.baseY)) : 0;
    const maxBaseY = items.length > 0 ? Math.max(...items.map((m) => m.baseY)) : 0;
    const totalHeight2 = Math.max(VERTICAL_SPACING * 3, maxBaseY - minBaseY + VERTICAL_SPACING);
    return { items, totalHeight: totalHeight2 };
  }, [responsiveParams.towerRadius, activeContent]);
  const monitors = monitorData.items;
  const totalHeight = monitorData.totalHeight;
  const lastYRef = reactExports.useRef(0);
  const handlePointerDown = (e) => {
    if (isAnimating) return;
    e.stopPropagation();
    isDraggingRef.current = true;
    lastXRef.current = e.clientX;
    lastYRef.current = e.clientY;
    dragDistance.current = 0;
    rotationVelocity.current = 0;
    document.body.style.cursor = "grabbing";
  };
  const handlePointerUp = reactExports.useCallback(() => {
    isDraggingRef.current = false;
    document.body.style.cursor = "auto";
  }, []);
  const handlePointerMove = reactExports.useCallback((e) => {
    if (!isDraggingRef.current || !towerRef.current || isAnimating) return;
    const clientX = e.clientX || e.touches && e.touches[0]?.clientX;
    const clientY = e.clientY || e.touches && e.touches[0]?.clientY;
    if (!clientX || !clientY) return;
    const deltaX = clientX - lastXRef.current;
    const deltaY = clientY - lastYRef.current;
    lastXRef.current = clientX;
    lastYRef.current = clientY;
    dragDistance.current += Math.abs(deltaX) + Math.abs(deltaY);
    if (Math.abs(deltaX) > 1) {
      autoRotationSpeed.current = Math.sign(deltaX) * 0.12;
    }
    rotationVelocity.current = deltaX * DRAG_SENSITIVITY;
    towerRef.current.rotation.y += rotationVelocity.current;
    fallSpeed.current += deltaY * SWIPE_SENSITIVITY;
    unlockAchievement("studio_interact");
  }, [isAnimating, unlockAchievement]);
  reactExports.useEffect(() => {
    const handleWheel = (e) => {
      fallSpeed.current += e.deltaY * SCROLL_SENSITIVITY;
      unlockAchievement("studio_interact");
    };
    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, [unlockAchievement]);
  reactExports.useEffect(() => {
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("touchend", handlePointerUp);
    window.addEventListener("touchmove", handlePointerMove);
    return () => {
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
      window.removeEventListener("touchmove", handlePointerMove);
    };
  }, [handlePointerUp, handlePointerMove]);
  const handleMonitorClick = reactExports.useCallback((item) => {
    if (dragDistance.current > 5 || isAnimating || !towerRef.current) return;
    setIsAnimating(true);
    setSelectedMonitor(item);
    rotationVelocity.current = 0;
    unlockAchievement("studio_interact");
    const monitorFacingRotation = item.rot;
    let targetRotation = -monitorFacingRotation;
    let currentRotation = towerRef.current.rotation.y % (Math.PI * 2);
    if (currentRotation < 0) currentRotation += Math.PI * 2;
    while (targetRotation < 0) targetRotation += Math.PI * 2;
    targetRotation = targetRotation % (Math.PI * 2);
    let delta = targetRotation - currentRotation;
    if (delta > Math.PI) delta -= Math.PI * 2;
    if (delta < -Math.PI) delta += Math.PI * 2;
    const finalRotation = towerRef.current.rotation.y + delta;
    gsapWithCSS.to(towerRef.current.rotation, {
      y: finalRotation,
      duration: 0.8,
      ease: "power2.inOut",
      onComplete: () => {
        if (originalCameraY.current === null) {
          originalCameraY.current = camera.position.y;
        }
        const monitorCurrentY = item.baseY + (monitorOffsets.current[item.index] || 0);
        const monitorWorldY = -1.2 + monitorCurrentY + responsiveParams.yOffset;
        if (originalCameraZ.current === null) {
          originalCameraZ.current = camera.position.z;
          originalCameraX.current = camera.position.x;
        }
        const forward = new Vector3();
        camera.getWorldDirection(forward);
        const up = new Vector3(0, 1, 0);
        const right = new Vector3();
        right.crossVectors(forward, up).normalize();
        const zoomDist = responsiveParams.zoomDistance;
        const panRight = responsiveParams.panRight;
        const panDown = responsiveParams.panDown;
        const targetX = camera.position.x + forward.x * zoomDist + right.x * panRight;
        const targetZ = camera.position.z + forward.z * zoomDist + right.z * panRight;
        const targetY = monitorWorldY - panDown;
        gsapWithCSS.to(camera.position, {
          x: targetX,
          y: targetY,
          z: targetZ,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: () => {
            setIsAnimating(false);
            openOverlay(item);
          }
        });
      }
    });
  }, [isAnimating, camera, responsiveParams, openOverlay]);
  const prevOverlayContent = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (prevOverlayContent.current && !overlayContent && selectedMonitor && !isAnimating) {
      handleReturnCamera();
    }
    prevOverlayContent.current = overlayContent;
  }, [overlayContent, selectedMonitor, isAnimating]);
  const handleReturnCamera = reactExports.useCallback(() => {
    setIsAnimating(true);
    if (originalCameraX.current !== null && originalCameraY.current !== null && originalCameraZ.current !== null) {
      gsapWithCSS.to(camera.position, {
        x: originalCameraX.current,
        y: originalCameraY.current,
        z: originalCameraZ.current,
        duration: 0.8,
        ease: "power2.inOut",
        onComplete: () => {
          setIsAnimating(false);
          setSelectedMonitor(null);
        }
      });
    } else {
      setIsAnimating(false);
      setSelectedMonitor(null);
    }
  }, [camera]);
  useFrame((state, delta) => {
    if (!towerRef.current) return;
    if (!isDraggingRef.current && !isAnimating && !selectedMonitor) {
      towerRef.current.rotation.y += autoRotationSpeed.current * delta + rotationVelocity.current;
      rotationVelocity.current *= FRICTION;
      const targetDrift = fallSpeed.current > 0 ? BASE_FALL_SPEED : -BASE_FALL_SPEED;
      fallSpeed.current = MathUtils.lerp(fallSpeed.current, targetDrift, 1 - SPEED_DECAY);
      monitors.forEach((monitor, index) => {
        monitorOffsets.current[index] -= fallSpeed.current * delta;
        const currentY = monitor.baseY + monitorOffsets.current[index];
        if (currentY < -10 && fallSpeed.current > 0) {
          monitorOffsets.current[index] += totalHeight;
        } else if (currentY > totalHeight - 10 && fallSpeed.current < 0) {
          monitorOffsets.current[index] -= totalHeight;
        }
        const ref = monitorRefs.current[index];
        if (ref) {
          ref.position.y = monitor.baseY + monitorOffsets.current[index];
        }
      });
      particleTowerRotation.current = towerRef.current.rotation.y;
      particleFallOffset.current = fallSpeed.current;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, -1.2, 0], children: [
    !isWarmup && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: audioRef,
        url: "./sounds/szummonitorow.mp3",
        distanceModel: "exponential",
        refDistance: AUDIO_SETTINGS$2.distance,
        rolloffFactor: AUDIO_SETTINGS$2.rolloff,
        loop: true,
        autoplay: true,
        volume: effectiveVolume
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "group",
      {
        ref: towerRef,
        position: [0, TOWER_Y_START, TOWER_Z_START],
        onPointerDown: handlePointerDown,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { visible: false, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("cylinderGeometry", { args: [responsiveParams.towerRadius + 0.5, responsiveParams.towerRadius + 0.5, TOWER_HEIGHT * 1.5, 16] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0" })
          ] }),
          monitors.map((item, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            MonitorBlock,
            {
              item,
              index,
              meshRef: (el) => {
                monitorRefs.current[index] = el;
              },
              isSelected: selectedMonitor?.id === item.id,
              onMonitorClick: handleMonitorClick,
              disabled: isAnimating,
              paintOnBeforeCompile,
              paintUniforms
            },
            `${item.id}-${index}`
          ))
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FloatingCodeParticles,
      {
        towerRotationRef: particleTowerRotation,
        fallOffsetRef: particleFallOffset
      }
    )
  ] });
};
const MonitorBlock = reactExports.memo(({ item, meshRef, isSelected, onMonitorClick, disabled, paintOnBeforeCompile, paintUniforms }) => {
  const paintedBoxRef = reactExports.useRef();
  const hideDelayRef = reactExports.useRef();
  const matRef0 = reactExports.useRef();
  const matRef1 = reactExports.useRef();
  const matRef2 = reactExports.useRef();
  const matRef3 = reactExports.useRef();
  const matRef4 = reactExports.useRef();
  const matRef5 = reactExports.useRef();
  const matRefs = [matRef0, matRef1, matRef2, matRef3, matRef4, matRef5];
  const deviceShape = item.device || PLATFORM_CONFIG[item.platform]?.shape || "monitor";
  const isBlogMonitor = deviceShape === "monitor";
  const isTvMonitor = deviceShape === "tv";
  const isPhoneMonitor = deviceShape === "phone";
  const frontTextureUrl = item.frontTexture || (isBlogMonitor ? "./textures/studio/monitor_front.webp" : isTvMonitor ? "./textures/studio/tv_front.webp" : "./textures/studio/phone_front.webp");
  const isTouch = isTouchDevice();
  const dummyTex = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const paintedFrontTextureUrl = isTouch ? dummyTex : item.paintedFrontTexture || (isBlogMonitor ? "./textures/studio/monitor_front_painted.webp" : isTvMonitor ? "./textures/studio/tv_front_painted.webp" : "./textures/studio/phone_front_painted.webp");
  const frontTex = useLoader(TextureLoader, frontTextureUrl);
  const frontPaintedTex = useLoader(TextureLoader, paintedFrontTextureUrl);
  const monitorBack = useLoader(TextureLoader, "./textures/studio/monitor_back.webp");
  const monitorTop = useLoader(TextureLoader, "./textures/studio/monitor_top.webp");
  const monitorBottom = useLoader(TextureLoader, "./textures/studio/monitor_bottom.webp");
  const monitorLeft = useLoader(TextureLoader, "./textures/studio/monitor_left.webp");
  const monitorRight = useLoader(TextureLoader, "./textures/studio/monitor_right.webp");
  const monitorBackPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/monitor_back_painted.webp");
  const monitorTopPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/monitor_top_painted.webp");
  const monitorBottomPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/monitor_bottom_painted.webp");
  const monitorLeftPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/monitor_left_painted.webp");
  const monitorRightPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/monitor_right_painted.webp");
  const tvBack = useLoader(TextureLoader, "./textures/studio/tv_back.webp");
  const tvTop = useLoader(TextureLoader, "./textures/studio/tv_top.webp");
  const tvBottom = useLoader(TextureLoader, "./textures/studio/tv_bottom.webp");
  const tvSide = useLoader(TextureLoader, "./textures/studio/tv_side.webp");
  const tvBackPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/tv_back_painted.webp");
  const tvTopPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/tv_top_painted.webp");
  const tvBottomPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/tv_bottom_painted.webp");
  const tvSidePainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/tv_side_painted.webp");
  const phoneBack = useLoader(TextureLoader, "./textures/studio/phone_back.webp");
  const phoneSide = useLoader(TextureLoader, "./textures/studio/phone_side.webp");
  const phoneBackPainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/phone_back_painted.webp");
  const phoneSidePainted = useLoader(TextureLoader, isTouch ? dummyTex : "./textures/studio/phone_side_painted.webp");
  const faceConfig = reactExports.useMemo(() => {
    if (isBlogMonitor) {
      return [
        { sketch: monitorRight, painted: monitorRightPainted },
        // +X
        { sketch: monitorLeft, painted: monitorLeftPainted },
        // -X
        { sketch: monitorTop, painted: monitorTopPainted },
        // +Y
        { sketch: monitorBottom, painted: monitorBottomPainted },
        // -Y
        { sketch: frontTex, painted: frontPaintedTex },
        // +Z front
        { sketch: monitorBack, painted: monitorBackPainted }
        // -Z
      ];
    } else if (isTvMonitor) {
      return [
        { sketch: tvSide, painted: tvSidePainted },
        // +X
        { sketch: tvSide, painted: tvSidePainted },
        // -X
        { sketch: tvTop, painted: tvTopPainted },
        // +Y
        { sketch: tvBottom, painted: tvBottomPainted },
        // -Y
        { sketch: frontTex, painted: frontPaintedTex },
        // +Z front
        { sketch: tvBack, painted: tvBackPainted }
        // -Z
      ];
    } else if (isPhoneMonitor) {
      return [
        { sketch: phoneSide, painted: phoneSidePainted },
        // +X
        { sketch: phoneSide, painted: phoneSidePainted },
        // -X
        { sketch: phoneSide, painted: phoneSidePainted },
        // +Y
        { sketch: phoneSide, painted: phoneSidePainted },
        // -Y
        { sketch: frontTex, painted: frontPaintedTex },
        // +Z front
        { sketch: phoneBack, painted: phoneBackPainted }
        // -Z
      ];
    }
    return null;
  }, [
    isBlogMonitor,
    isTvMonitor,
    isPhoneMonitor,
    frontTex,
    frontPaintedTex,
    monitorBack,
    monitorTop,
    monitorBottom,
    monitorLeft,
    monitorRight,
    monitorBackPainted,
    monitorTopPainted,
    monitorBottomPainted,
    monitorLeftPainted,
    monitorRightPainted,
    tvBack,
    tvTop,
    tvBottom,
    tvSide,
    tvBackPainted,
    tvTopPainted,
    tvBottomPainted,
    tvSidePainted,
    phoneBack,
    phoneSide,
    phoneBackPainted,
    phoneSidePainted
  ]);
  const paintedMaterials = reactExports.useMemo(() => {
    if (!faceConfig) return null;
    return faceConfig.map((f) => {
      const mat = new MeshBasicMaterial({
        color: "#e0e0e0",
        map: f.painted || f.sketch
        // Use sketch as fallback if no painted version
      });
      if (paintOnBeforeCompile) {
        mat.onBeforeCompile = paintOnBeforeCompile;
        mat.customProgramCacheKey = () => "paintOnBeforeCompile_studio_painted";
        mat.transparent = true;
        mat.needsUpdate = true;
      }
      return mat;
    });
  }, [faceConfig, paintOnBeforeCompile]);
  const sketchMaterials = reactExports.useMemo(() => {
    if (!faceConfig) return null;
    return faceConfig.map((f) => {
      if (f.painted) return null;
      const mat = new MeshBasicMaterial({ color: "#e0e0e0", map: f.sketch });
      if (paintOnBeforeCompile) {
        mat.onBeforeCompile = paintOnBeforeCompile;
        mat.customProgramCacheKey = () => "paintOnBeforeCompile_studio_sketch";
        mat.transparent = true;
        mat.needsUpdate = true;
      }
      return mat;
    });
  }, [faceConfig, paintOnBeforeCompile]);
  const isHoveredRef = reactExports.useRef(false);
  const updatePaintState = reactExports.useCallback(() => {
    if (!faceConfig) return;
    const shouldPaint = !isTouch && (isHoveredRef.current || isSelected);
    const targetProgress = shouldPaint ? 1 : 0;
    const duration = shouldPaint ? 0.8 : 0.5;
    matRefs.forEach((ref) => {
      if (ref.current) {
        gsapWithCSS.to(ref.current, {
          uProgress: targetProgress,
          duration,
          ease: "power2.out",
          overwrite: true
        });
      }
    });
    if (shouldPaint) {
      if (hideDelayRef.current) hideDelayRef.current.kill();
      if (paintedBoxRef.current) paintedBoxRef.current.visible = true;
    } else {
      const delay = hideDelayRef.current === void 0 ? 0.05 : duration + 0.05;
      hideDelayRef.current = gsapWithCSS.delayedCall(delay, () => {
        if (paintedBoxRef.current) paintedBoxRef.current.visible = false;
      });
    }
  }, [faceConfig, isSelected, isTouch]);
  reactExports.useEffect(() => {
    updatePaintState();
  }, [isSelected, updatePaintState]);
  if (!faceConfig) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: meshRef, position: [item.x, item.baseY, item.z], rotation: [0, item.rot, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { frustumCulled: false, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [item.width, item.height, item.depth] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: item.platformConfig.color })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "group",
    {
      ref: meshRef,
      position: [item.x, item.baseY, item.z],
      rotation: [0, item.rot, 0],
      onPointerOver: (e) => {
        if (disabled) return;
        e.stopPropagation();
        isHoveredRef.current = true;
        updatePaintState();
        document.body.style.cursor = "pointer";
      },
      onPointerOut: () => {
        isHoveredRef.current = false;
        updatePaintState();
        document.body.style.cursor = "auto";
      },
      onPointerUp: (e) => {
        if (disabled) return;
        e.stopPropagation();
        onMonitorClick(item);
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: paintedBoxRef, visible: true, frustumCulled: false, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [item.width, item.height, item.depth] }),
          paintedMaterials.map((mat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("primitive", { attach: `material-${i}`, object: mat }, `p${i}`))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { frustumCulled: false, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [item.width, item.height, item.depth] }),
          faceConfig.map((face, i) => {
            if (face.painted) {
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "revealMaterial",
                {
                  color: "#e0e0e0",
                  ref: matRefs[i],
                  attach: `material-${i}`,
                  map: face.sketch,
                  transparent: true,
                  alphaTest: 0.1,
                  paintUniforms,
                  paintConfig: STUDIO_PAINT_CONFIG,
                  uProgress: 0
                },
                `s${i}`
              );
            } else {
              return /* @__PURE__ */ jsxRuntimeExports.jsx("primitive", { attach: `material-${i}`, object: sketchMaterials[i] }, `s${i}`);
            }
          })
        ] })
      ]
    }
  );
});
const PaperAirplane = ({ position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, color = "#f5f5f5" }) => {
  const meshRef = reactExports.useRef();
  const geometry = reactExports.useMemo(() => {
    const geo = new BufferGeometry();
    const vertices = new Float32Array([
      // === MAIN BODY (Top surface) ===
      // Nose tip
      0,
      0,
      -1.5,
      // 0: Front tip
      // Wing tips (wide)
      -1.2,
      0.05,
      0.3,
      // 1: Left wing tip
      1.2,
      0.05,
      0.3,
      // 2: Right wing tip
      // Body fold line (center crease, slightly raised)
      0,
      0.15,
      -0.5,
      // 3: Front of fold
      0,
      0.12,
      0.5,
      // 4: Back of fold
      // Tail
      -0.3,
      0.08,
      0.8,
      // 5: Left tail
      0.3,
      0.08,
      0.8,
      // 6: Right tail
      0,
      0.1,
      0.6,
      // 7: Tail center (top)
      // === UNDERSIDE (Bottom vertices - mirror but slightly lower) ===
      0,
      -0.02,
      -1.5,
      // 8: Nose bottom
      -1.2,
      -0.02,
      0.3,
      // 9: Left wing bottom
      1.2,
      -0.02,
      0.3,
      // 10: Right wing bottom
      0,
      0,
      0.5
      // 11: Tail center bottom
    ]);
    const indices = [
      // === TOP SURFACE ===
      // Left wing (nose to wing tip to fold)
      0,
      1,
      3,
      1,
      4,
      3,
      1,
      5,
      4,
      5,
      7,
      4,
      // Right wing (nose to fold to wing tip)
      0,
      3,
      2,
      3,
      4,
      2,
      4,
      6,
      2,
      4,
      7,
      6,
      // === BOTTOM SURFACE ===
      // Left underside
      8,
      11,
      9,
      // Right underside  
      8,
      10,
      11,
      // === SIDE CONNECTIONS (edges) ===
      // Left edge
      0,
      8,
      1,
      8,
      9,
      1,
      1,
      9,
      5,
      // Right edge
      0,
      2,
      8,
      8,
      2,
      10,
      2,
      6,
      10,
      // Back edge
      5,
      9,
      11,
      5,
      11,
      7,
      6,
      7,
      11,
      6,
      11,
      10
    ];
    geo.setAttribute("position", new BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position, rotation, scale, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: meshRef, geometry, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color,
          side: DoubleSide
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Edges,
        {
          linewidth: 2,
          threshold: 15,
          color: "#888888"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("line", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("bufferGeometry", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "bufferAttribute",
        {
          attach: "attributes-position",
          count: 4,
          itemSize: 3,
          array: new Float32Array([
            0,
            0,
            -1.5,
            0,
            0.15,
            -0.5,
            0,
            0.12,
            0.5,
            0,
            0.1,
            0.6
          ])
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("lineBasicMaterial", { color: "#888888", linewidth: 2 })
    ] })
  ] });
};
const CHUNK_LENGTH$1 = 40;
const CHUNK_WIDTH = 20;
const CHUNK_HEIGHT = 12;
const CORRIDOR_CLIP_Z = -8;
const ROOM_Z = -25;
const CLOUD_TEXTURES = [
  "./textures/clouds/1131c3eb-dfae-423f-924b-ff39d8ccd6dc.webp",
  "./textures/clouds/254b8ec8-d6f7-4275-956f-7bab65b2ce2d.webp",
  "./textures/clouds/2cc88dd1-483c-466d-b07e-f8308c61ccbe.webp",
  "./textures/clouds/5606fcc0-3252-447d-a58a-7bcbac73229a.webp",
  "./textures/clouds/7882dc72-3d01-41fb-ac0e-d07b0184ebc1.webp",
  "./textures/clouds/9b2ca72f-7bd0-473b-ba6e-dd9e0eb79d35.webp",
  "./textures/clouds/c83293c6-d90c-4a32-8d9d-5ac9af7e2296.webp",
  "./textures/clouds/f6e358bc-d27c-41dd-95f4-6787a835c41e.webp"
];
const SkyChunk = ({ chunkIndex = 0, seed = 0, scrollProgressRef }) => {
  const zOffset = -(chunkIndex * CHUNK_LENGTH$1) - 15;
  const clouds = reactExports.useMemo(() => {
    const items = [];
    const random = seededRandom(seed + chunkIndex * 1e3);
    const cloudCount = 15 + Math.floor(random() * 8);
    for (let i = 0; i < cloudCount; i++) {
      const x = (random() - 0.5) * CHUNK_WIDTH;
      const y = (random() - 0.5) * CHUNK_HEIGHT;
      const z = zOffset - random() * CHUNK_LENGTH$1;
      items.push({
        id: `${chunkIndex}-${i}`,
        position: [x, y, z],
        scale: 0.8 + random() * 1.5,
        baseOpacity: 0.5 + random() * 0.4,
        textureIndex: Math.floor(random() * CLOUD_TEXTURES.length),
        // Animation properties - unique per cloud
        driftSpeed: 0.3 + random() * 0.4,
        // How fast it sways
        driftAmount: 0.5 + random() * 1,
        // How far it sways (X)
        bobAmount: 0.1 + random() * 0.2,
        // Vertical bob amount
        timeOffset: random() * Math.PI * 2
        // Phase offset so clouds don't sync
      });
    }
    return items;
  }, [chunkIndex, seed, zOffset]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: clouds.map((cloud) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Cloud,
    {
      position: cloud.position,
      scale: cloud.scale,
      baseOpacity: cloud.baseOpacity,
      textureIndex: cloud.textureIndex,
      driftSpeed: cloud.driftSpeed,
      driftAmount: cloud.driftAmount,
      bobAmount: cloud.bobAmount,
      timeOffset: cloud.timeOffset,
      scrollProgressRef
    },
    cloud.id
  )) });
};
const Cloud = ({
  position,
  scale,
  baseOpacity,
  textureIndex,
  driftSpeed = 0.5,
  driftAmount = 0.8,
  bobAmount = 0.15,
  timeOffset = 0,
  scrollProgressRef
}) => {
  const meshRef = reactExports.useRef();
  const materialRef = reactExports.useRef();
  const { camera } = useThree();
  const basePosition = reactExports.useRef(position);
  const texture = useLoader(TextureLoader, CLOUD_TEXTURES[textureIndex]);
  const legacyCloudAspects = {
    "1131c3eb-dfae-423f-924b-ff39d8ccd6dc.webp": 1.894,
    "254b8ec8-d6f7-4275-956f-7bab65b2ce2d.webp": 2.459,
    "2cc88dd1-483c-466d-b07e-f8308c61ccbe.webp": 3.577,
    "5606fcc0-3252-447d-a58a-7bcbac73229a.webp": 1.794,
    "7882dc72-3d01-41fb-ac0e-d07b0184ebc1.webp": 1.997,
    "9b2ca72f-7bd0-473b-ba6e-dd9e0eb79d35.webp": 1.905,
    "c83293c6-d90c-4a32-8d9d-5ac9af7e2296.webp": 3,
    "f6e358bc-d27c-41dd-95f4-6787a835c41e.webp": 1.875
  };
  const cloudFile = CLOUD_TEXTURES[textureIndex].split("/").pop();
  const aspectRatio = legacyCloudAspects[cloudFile] || 1.8;
  const width = 3 * scale;
  const height = width / aspectRatio;
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime;
    const scrollProgress = scrollProgressRef?.current || 0;
    const cloudLocalZ = basePosition.current[2];
    const worldZ = ROOM_Z + scrollProgress + cloudLocalZ;
    const evasionStart = -60;
    const evasionEnd = -10;
    let evasionFactor = 0;
    if (worldZ > evasionStart && worldZ < evasionEnd) {
      evasionFactor = (worldZ - evasionStart) / (evasionEnd - evasionStart);
      evasionFactor = evasionFactor * evasionFactor * (3 - 2 * evasionFactor);
    } else if (worldZ >= evasionEnd) {
      evasionFactor = 1;
    }
    const dirX = basePosition.current[0] >= 0 ? 1 : -1;
    const maxEvasion = 15;
    const evasionX = evasionFactor * maxEvasion * dirX;
    const driftX = Math.sin(time * driftSpeed + timeOffset) * driftAmount;
    const driftY = Math.sin(time * driftSpeed * 0.7 + timeOffset + 1.5) * bobAmount;
    meshRef.current.position.x = basePosition.current[0] + driftX + evasionX;
    meshRef.current.position.y = basePosition.current[1] + driftY;
    meshRef.current.position.z = basePosition.current[2];
    if (materialRef.current) {
      materialRef.current.opacity = worldZ > CORRIDOR_CLIP_Z ? 0 : baseOpacity;
    }
    const offsetRotation = new Euler(0, -Math.PI / 3, 0);
    const offsetQuaternion = new Quaternion().setFromEuler(offsetRotation);
    meshRef.current.quaternion.copy(camera.quaternion).multiply(offsetQuaternion);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: meshRef, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#e0e0e0",
        ref: materialRef,
        map: texture,
        transparent: true,
        opacity: baseOpacity,
        depthWrite: false,
        side: DoubleSide
      }
    )
  ] });
};
function seededRandom(seed) {
  let s = seed;
  return function() {
    s = Math.sin(s * 9999) * 1e4;
    return s - Math.floor(s);
  };
}
class RevealBasicMaterial extends MeshBasicMaterial {
  constructor(params = {}) {
    super(params);
    this._uProgress = 0;
    this._shader = null;
  }
  get uProgress() {
    return this._uProgress;
  }
  set uProgress(v) {
    this._uProgress = v;
    if (this._shader) {
      this._shader.uniforms.uProgress.value = v;
    }
  }
  customProgramCacheKey() {
    return "RevealBasicMaterial_v1";
  }
  onBeforeCompile(shader) {
    this._shader = shader;
    shader.uniforms.uProgress = { value: this._uProgress };
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      /* glsl */
      `#include <common>
            uniform float uProgress;

            float revealRand(vec2 n) { 
                return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
            }

            float revealNoise(vec2 p){
                vec2 ip = floor(p);
                vec2 u = fract(p);
                u = u*u*(3.0-2.0*u);
                float res = mix(
                    mix(revealRand(ip),revealRand(ip+vec2(1.0,0.0)),u.x),
                    mix(revealRand(ip+vec2(0.0,1.0)),revealRand(ip+vec2(1.0,1.0)),u.x),u.y);
                return res*res;
            }
            `
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <alphatest_fragment>",
      /* glsl */
      `#include <alphatest_fragment>

            // Brush-stroke reveal: progressively discard pixels from bottom to top
            if (uProgress > 0.001) {
                float rn = revealNoise(vMapUv * 15.0) * 0.15;
                float maskValue = (1.0 - vMapUv.y) + rn;
                float threshold = uProgress * 1.5;
                if (maskValue < threshold) discard;
            }
            `
    );
  }
}
extend({ RevealBasicMaterial });
const _tempVec3 = new Vector3();
const BALLOON_AUDIO_SETTINGS = {
  volume: 1,
  distance: 2,
  rolloff: 2
};
const ProjectButton = ({ onClick, texture, paintedTexture, width, height, position, onHoverChange }) => {
  const isTouch = isTouchDevice();
  const meshRef = reactExports.useRef();
  const buttonRevealRef = reactExports.useRef();
  const paintedRef = reactExports.useRef();
  const hideDelayRef = reactExports.useRef();
  const [hovered, setHovered] = reactExports.useState(false);
  useFrame((state, delta) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.05 : 1;
      const lerpFactor = 10 * delta;
      meshRef.current.scale.x = MathUtils.lerp(meshRef.current.scale.x, targetScale, lerpFactor);
      meshRef.current.scale.y = MathUtils.lerp(meshRef.current.scale.y, targetScale, lerpFactor);
      meshRef.current.scale.z = MathUtils.lerp(meshRef.current.scale.z, targetScale, lerpFactor);
    }
  });
  const handlePointerOver = () => {
    if (isTouch) return;
    setHovered(true);
    document.body.style.cursor = "pointer";
    onHoverChange?.(true);
    if (buttonRevealRef.current) {
      gsapWithCSS.to(buttonRevealRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (hideDelayRef.current) hideDelayRef.current.kill();
    if (paintedRef.current) {
      paintedRef.current.visible = true;
      if (paintedRef.current.material) paintedRef.current.material.opacity = 1;
    }
  };
  const handlePointerOut = () => {
    if (isTouch) return;
    setHovered(false);
    document.body.style.cursor = "auto";
    onHoverChange?.(false);
    if (buttonRevealRef.current) {
      gsapWithCSS.to(buttonRevealRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    hideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
      if (paintedRef.current && paintedRef.current.material) {
        paintedRef.current.material.opacity = 0;
      }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: meshRef, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: paintedRef, position: [0, 0, -1e-3], visible: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: paintedTexture,
          transparent: true,
          opacity: 0,
          side: DoubleSide,
          alphaTest: 0.5,
          depthWrite: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        onClick,
        onPointerOver: handlePointerOver,
        onPointerOut: handlePointerOut,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "revealBasicMaterial",
            {
              ref: buttonRevealRef,
              map: texture,
              transparent: true,
              side: DoubleSide,
              alphaTest: 0.1,
              depthWrite: false,
              uProgress: 0
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 0, 0.05],
        fontSize: 0.25,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Bold.sub.ttf",
        children: "VIEW"
      }
    )
  ] });
};
const STORY_CYCLE_LENGTH = 160;
const MILESTONE_CORRIDOR_CLIP_Z = -8;
const InfiniteSkyManager = ({ scrollProgressRef }) => {
  const [activeChunks, setActiveChunks] = reactExports.useState([-1, 0, 1, 2]);
  const [activeStoryCycles, setActiveStoryCycles] = reactExports.useState([-1, 0, 1]);
  const worldRef = reactExports.useRef();
  const getCurrentChunk = (worldZ) => {
    return Math.floor(worldZ / CHUNK_LENGTH$1);
  };
  const getCurrentStoryCycle = (worldZ) => {
    return Math.floor(worldZ / STORY_CYCLE_LENGTH);
  };
  useFrame(() => {
    if (!worldRef.current) return;
    const scrollProgress = scrollProgressRef?.current || 0;
    worldRef.current.position.z = scrollProgress;
    const currentChunk = getCurrentChunk(scrollProgress);
    const shouldBeActiveChunks = [
      currentChunk - 1,
      currentChunk,
      currentChunk + 1,
      currentChunk + 2
    ];
    const chunksNeedUpdate = shouldBeActiveChunks.some((c) => !activeChunks.includes(c)) || activeChunks.some((c) => !shouldBeActiveChunks.includes(c));
    if (chunksNeedUpdate) {
      setActiveChunks(shouldBeActiveChunks);
    }
    const currentStoryCycle = getCurrentStoryCycle(scrollProgress);
    const shouldBeActiveCycles = [
      currentStoryCycle - 1,
      currentStoryCycle,
      currentStoryCycle + 1
    ];
    const cyclesNeedUpdate = shouldBeActiveCycles.some((c) => !activeStoryCycles.includes(c)) || activeStoryCycles.some((c) => !shouldBeActiveCycles.includes(c));
    if (cyclesNeedUpdate) {
      setActiveStoryCycles(shouldBeActiveCycles);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: worldRef, children: [
    activeChunks.map((chunkIndex) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      SkyChunk,
      {
        chunkIndex,
        seed: 42,
        scrollProgressRef
      },
      `sky-chunk-${chunkIndex}`
    )),
    activeStoryCycles.map((cycleIndex) => /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        IntroMilestone,
        {
          z: -(cycleIndex * STORY_CYCLE_LENGTH + 15),
          scrollProgressRef
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectsMilestone,
        {
          z: -(cycleIndex * STORY_CYCLE_LENGTH + 55),
          scrollProgressRef
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        JourneyMilestone,
        {
          z: -(cycleIndex * STORY_CYCLE_LENGTH + 95),
          scrollProgressRef
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SkillsMilestone,
        {
          z: -(cycleIndex * STORY_CYCLE_LENGTH + 135),
          scrollProgressRef
        }
      )
    ] }, `story-cycle-${cycleIndex}`))
  ] });
};
const IntroMilestone = ({ z, scrollProgressRef }) => {
  const avatarTexture = useLoader(TextureLoader, "./textures/about/awatarnachmurce.webp");
  const { camera, viewport } = useThree();
  isTouchDevice();
  const groupRef = reactExports.useRef();
  const titleRef = reactExports.useRef();
  const brandRef = reactExports.useRef();
  const avatarRef = reactExports.useRef();
  const motto1Ref = reactExports.useRef();
  const motto2Ref = reactExports.useRef();
  const baseY = 2;
  const legacyAspectRatio = 2816 / 1536;
  const avatarWidth = 6;
  const avatarHeight = avatarWidth / legacyAspectRatio;
  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    const scrollProgress = scrollProgressRef?.current || 0;
    const worldZ = ROOM_Z + scrollProgress + z;
    groupRef.current.visible = worldZ < MILESTONE_CORRIDOR_CLIP_Z;
    if (!groupRef.current.visible) return;
    const distanceZ = z + scrollProgress - 55;
    const spreadStart = -70;
    const spreadEnd = -50;
    let spreadFactor = 0;
    if (distanceZ > spreadStart && distanceZ < spreadEnd) {
      spreadFactor = (distanceZ - spreadStart) / (spreadEnd - spreadStart);
      spreadFactor = Math.min(1, Math.max(0, spreadFactor));
      spreadFactor = spreadFactor * spreadFactor;
    } else if (distanceZ >= spreadEnd) {
      spreadFactor = 1;
    }
    const maxSpread = 15;
    if (titleRef.current) {
      titleRef.current.position.x = -spreadFactor * maxSpread * 0.8;
    }
    if (brandRef.current) {
      brandRef.current.position.x = spreadFactor * maxSpread * 0.6;
    }
    if (avatarRef.current) {
      avatarRef.current.position.y = baseY + Math.sin(time * 0.8) * 0.15 + spreadFactor * 3;
      avatarRef.current.position.x = -spreadFactor * maxSpread * 0.3;
    }
    if (motto1Ref.current) {
      motto1Ref.current.position.x = spreadFactor * maxSpread * 0.7;
    }
    if (motto2Ref.current) {
      motto2Ref.current.position.x = -spreadFactor * maxSpread * 0.5;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, 0, z], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: titleRef,
        position: [0, 5, 0.1],
        fontSize: 0.8,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/RubikScribble-Regular.sub.ttf",
        children: "0x101008"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: brandRef,
        position: [0, 4.3, 0.1],
        fontSize: 0.45,
        color: "#4a4a4a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Regular.sub.ttf",
        children: "github.com/0x101008"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: avatarRef, position: [0, baseY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [avatarWidth, avatarHeight] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: avatarTexture,
          transparent: true,
          side: DoubleSide,
          depthWrite: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: motto1Ref,
        position: [0, 0, 0.1],
        fontSize: 0.32,
        color: "#555555",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Regular.sub.ttf",
        fontStyle: "italic",
        children: "I build small tools,"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: motto2Ref,
        position: [0, -0.5, 0],
        fontSize: 0.32,
        color: "#555555",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Regular.sub.ttf",
        fontStyle: "italic",
        children: "AI stories and 3D spaces."
      }
    )
  ] });
};
const ProjectsMilestone = ({ z, scrollProgressRef }) => {
  const { camera, viewport } = useThree();
  const isTouch = isTouchDevice();
  const groupRef = reactExports.useRef();
  const sotyRef = reactExports.useRef();
  const sotdRef = reactExports.useRef();
  const sotmRef = reactExports.useRef();
  const sotdCardRevealRef = reactExports.useRef();
  const sotdCardPaintedRef = reactExports.useRef();
  const sotdHideDelayRef = reactExports.useRef();
  const sotmCardRevealRef = reactExports.useRef();
  const sotmCardPaintedRef = reactExports.useRef();
  const sotmHideDelayRef = reactExports.useRef();
  const sotyCardRevealRef = reactExports.useRef();
  const sotyCardPaintedRef = reactExports.useRef();
  const sotyHideDelayRef = reactExports.useRef();
  const sotyTexture = useLoader(TextureLoader, "./textures/about/SOTY.webp");
  const sotdTexture = useLoader(TextureLoader, "./textures/about/SOTD.webp");
  const sotmTexture = useLoader(TextureLoader, "./textures/about/SOTM.webp");
  const sotyPaintedTexture = useLoader(TextureLoader, isTouch ? "./textures/about/SOTY.webp" : "./textures/about/SOTY_painted.webp");
  const sotdPaintedTexture = useLoader(TextureLoader, isTouch ? "./textures/about/SOTD.webp" : "./textures/about/SOTD_painted.webp");
  const sotmPaintedTexture = useLoader(TextureLoader, isTouch ? "./textures/about/SOTM.webp" : "./textures/about/SOTM_painted.webp");
  const buttonTexture = useLoader(TextureLoader, "./textures/about/button.webp");
  const buttonPaintedTexture = useLoader(TextureLoader, isTouch ? "./textures/about/button.webp" : "./textures/about/button_painted.webp");
  sotyTexture.colorSpace = SRGBColorSpace;
  sotdTexture.colorSpace = SRGBColorSpace;
  sotmTexture.colorSpace = SRGBColorSpace;
  sotyPaintedTexture.colorSpace = SRGBColorSpace;
  sotdPaintedTexture.colorSpace = SRGBColorSpace;
  sotmPaintedTexture.colorSpace = SRGBColorSpace;
  buttonTexture.colorSpace = SRGBColorSpace;
  buttonPaintedTexture.colorSpace = SRGBColorSpace;
  const cardLegacyAspect = 2400 / 1760;
  const buttonLegacyAspect = 894 / 208;
  const cardHeight = 2.5;
  const buttonHeight = 0.35;
  const buttonWidth = buttonHeight * buttonLegacyAspect;
  const buttonY = -cardHeight / 2 - buttonHeight / 2 + 0.5;
  const makeCardHoverHandler = (revealRef, paintedRef, hideDelayRef) => (isHovered) => {
    if (isTouch) return;
    if (isHovered) {
      if (revealRef.current) {
        gsapWithCSS.to(revealRef.current, {
          uProgress: 1,
          duration: 0.8,
          ease: "power2.out",
          overwrite: true
        });
      }
      if (hideDelayRef.current) hideDelayRef.current.kill();
      if (paintedRef.current) {
        paintedRef.current.visible = true;
        if (paintedRef.current.material) paintedRef.current.material.opacity = 1;
      }
    } else {
      if (revealRef.current) {
        gsapWithCSS.to(revealRef.current, {
          uProgress: 0,
          duration: 0.5,
          ease: "power2.out",
          overwrite: true
        });
      }
      hideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
        if (paintedRef.current && paintedRef.current.material) {
          paintedRef.current.material.opacity = 0;
        }
      });
    }
  };
  useFrame((state) => {
    if (!groupRef.current) return;
    const scrollProgress = scrollProgressRef?.current || 0;
    const worldZ = ROOM_Z + scrollProgress + z;
    groupRef.current.visible = worldZ < MILESTONE_CORRIDOR_CLIP_Z;
    if (!groupRef.current.visible) return;
    const distanceZ = z + scrollProgress - 55;
    const revealStart = -120;
    const revealEnd = -50;
    let revealFactor = 0;
    if (distanceZ > revealStart && distanceZ < revealEnd) {
      revealFactor = (distanceZ - revealStart) / (revealEnd - revealStart);
      revealFactor = Math.min(1, Math.max(0, revealFactor));
      revealFactor = revealFactor * revealFactor;
    } else if (distanceZ >= revealEnd) {
      revealFactor = 1;
    }
    const sotyStart = -80;
    const sotyEnd = -20;
    let sotyFactor = 0;
    if (distanceZ > sotyStart && distanceZ < sotyEnd) {
      sotyFactor = (distanceZ - sotyStart) / (sotyEnd - sotyStart);
      sotyFactor = Math.min(1, Math.max(0, sotyFactor));
      sotyFactor = 1 - Math.pow(1 - sotyFactor, 2);
    } else if (distanceZ >= sotyEnd) {
      sotyFactor = 1;
    }
    const spreadX = 5;
    if (sotdRef.current) {
      sotdRef.current.position.x = -revealFactor * spreadX;
    }
    if (sotmRef.current) {
      sotmRef.current.position.x = revealFactor * spreadX;
    }
    if (sotyRef.current) {
      sotyRef.current.position.y = 0.5 + sotyFactor * 2.5;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, 2, z], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 4, 0],
        fontSize: 1.2,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/RubikScribble-Regular.sub.ttf",
        children: "PROJECTS"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: sotdRef, position: [0, 0.5, -0.5], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: sotdCardPaintedRef, position: [0, 0, -1e-3], visible: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: sotdPaintedTexture,
            transparent: true,
            opacity: 0,
            side: DoubleSide,
            alphaTest: 0.5
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "revealBasicMaterial",
          {
            ref: sotdCardRevealRef,
            map: sotdTexture,
            transparent: true,
            side: DoubleSide,
            uProgress: 0
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectButton,
        {
          onClick: (e) => {
            e.stopPropagation();
            window.open("https://github.com/0x101008/sticker", "_blank", "noopener,noreferrer");
          },
          texture: buttonTexture,
          paintedTexture: buttonPaintedTexture,
          width: buttonWidth,
          height: buttonHeight,
          position: [0, buttonY, 0.05],
          onHoverChange: makeCardHoverHandler(sotdCardRevealRef, sotdCardPaintedRef, sotdHideDelayRef)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [0, 0.95, 0.01],
          fontSize: 0.45,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "STICKER"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [-0.05, 0, 0.01],
          fontSize: 0.8,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "01"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: sotmRef, position: [0, 0.5, -0.2], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: sotmCardPaintedRef, position: [0, 0, -1e-3], visible: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: sotmPaintedTexture,
            transparent: true,
            opacity: 0,
            side: DoubleSide,
            alphaTest: 0.5
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "revealBasicMaterial",
          {
            ref: sotmCardRevealRef,
            map: sotmTexture,
            transparent: true,
            side: DoubleSide,
            uProgress: 0
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectButton,
        {
          onClick: (e) => {
            e.stopPropagation();
            window.open("https://github.com/0x101008/she-life", "_blank", "noopener,noreferrer");
          },
          texture: buttonTexture,
          paintedTexture: buttonPaintedTexture,
          width: buttonWidth,
          height: buttonHeight,
          position: [0, buttonY, 0.05],
          onHoverChange: makeCardHoverHandler(sotmCardRevealRef, sotmCardPaintedRef, sotmHideDelayRef)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [0, 0.95, 0.01],
          fontSize: 0.45,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "SHE-LIFE"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [-0.05, 0, 0.01],
          fontSize: 0.8,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "02"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: sotyRef, position: [0, 0.5, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: sotyCardPaintedRef, position: [0, 0, -1e-3], visible: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: sotyPaintedTexture,
            transparent: true,
            opacity: 0,
            side: DoubleSide,
            alphaTest: 0.5
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [cardHeight * cardLegacyAspect, cardHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "revealBasicMaterial",
          {
            ref: sotyCardRevealRef,
            map: sotyTexture,
            transparent: true,
            side: DoubleSide
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectButton,
        {
          onClick: (e) => {
            e.stopPropagation();
            window.open("https://github.com/0x101008/portfolio-3d", "_blank", "noopener,noreferrer");
          },
          texture: buttonTexture,
          paintedTexture: buttonPaintedTexture,
          width: buttonWidth,
          height: buttonHeight,
          position: [0, buttonY, 0.05],
          onHoverChange: makeCardHoverHandler(sotyCardRevealRef, sotyCardPaintedRef, sotyHideDelayRef)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [0, 0.95, 0.01],
          fontSize: 0.45,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "3D"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [-0.05, 0, 0.01],
          fontSize: 0.8,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "03"
        }
      )
    ] })
  ] });
};
const JourneyMilestone = ({ z, scrollProgressRef }) => {
  const { camera, viewport } = useThree();
  isTouchDevice();
  const groupRef = reactExports.useRef();
  const uoRef = reactExports.useRef();
  const freelanceRef = reactExports.useRef();
  const uoTexture = useLoader(TextureLoader, "./textures/about/uowyspa.webp");
  const freelanceTexture = useLoader(TextureLoader, "./textures/about/freelancewyspa.webp");
  uoTexture.colorSpace = SRGBColorSpace;
  freelanceTexture.colorSpace = SRGBColorSpace;
  const islandLegacyAspect = 2816 / 1536;
  const uoAspect = islandLegacyAspect;
  const freelanceAspect = islandLegacyAspect;
  const islandHeight = 4.5;
  useFrame((state) => {
    if (!groupRef.current) return;
    const scrollProgress = scrollProgressRef?.current || 0;
    const worldZ = ROOM_Z + scrollProgress + z;
    groupRef.current.visible = worldZ < MILESTONE_CORRIDOR_CLIP_Z;
    if (!groupRef.current.visible) return;
    const time = state.clock.elapsedTime;
    const distanceZ = z + scrollProgress - 55;
    const revealStart = -100;
    const revealEnd = -20;
    let revealFactor = 0;
    if (distanceZ > revealStart && distanceZ < revealEnd) {
      revealFactor = (distanceZ - revealStart) / (revealEnd - revealStart);
      revealFactor = Math.min(1, Math.max(0, revealFactor));
      revealFactor = 1 - Math.pow(1 - revealFactor, 2);
    } else if (distanceZ >= revealEnd) {
      revealFactor = 1;
    }
    if (uoRef.current) {
      const startY = -2;
      const endY = 1.5;
      const currentBaseY = startY + revealFactor * (endY - startY);
      uoRef.current.position.y = currentBaseY + Math.sin(time * 0.5) * 0.2;
      uoRef.current.rotation.z = Math.sin(time * 0.3) * 0.05;
    }
    if (freelanceRef.current) {
      const startY = -1;
      const endY = 2.5;
      const currentBaseY = startY + revealFactor * (endY - startY);
      freelanceRef.current.position.y = currentBaseY + Math.sin(time * 0.4 + 2) * 0.25;
      freelanceRef.current.rotation.z = Math.sin(time * 0.2 + 1) * -0.05;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, 0, z], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 5, 0.3],
        fontSize: 1.2,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/RubikScribble-Regular.sub.ttf",
        children: "TWO WORLDS"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 4.2, 0.3],
        fontSize: 0.35,
        color: "#555555",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Regular.sub.ttf",
        children: "Two experiments in storytelling"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: uoRef, position: [-3.5, -1, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [islandHeight * uoAspect, islandHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: uoTexture,
            transparent: true,
            side: DoubleSide
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [0.1, -0.85, 0.1],
          fontSize: 0.4,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "MULTIVERSE"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: freelanceRef, position: [3.5, -2, 0.5], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [islandHeight * freelanceAspect, islandHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: freelanceTexture,
            transparent: true,
            side: DoubleSide
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Text2,
        {
          position: [0, -0.65, 0.1],
          fontSize: 0.5,
          color: "#1a1a1a",
          anchorX: "center",
          anchorY: "middle",
          font: "./fonts/CabinSketch-Bold.sub.ttf",
          children: "SHE-LIFE"
        }
      )
    ] })
  ] });
};
const BALLOON_CONFIG = [
  // Large balloons (main skills) - front and center
  { texture: "./textures/about/reactduzybalon.webp", paintedTexture: "./textures/about/reactduzybalon_painted.webp", label: "WebGL", size: "large", x: -2.5, y: 2, z: 0.3, phase: 0 },
  { texture: "./textures/about/threejsduzybalon.webp", paintedTexture: "./textures/about/threejsduzybalon_painted.webp", label: "Three.js", size: "large", x: 2.5, y: 2.5, z: 0.2, phase: 1.5 },
  { texture: "./textures/about/GSAPduzybalon.webp", paintedTexture: "./textures/about/GSAPduzybalon_painted.webp", label: "PHP", size: "large", x: 0, y: 3, z: 0.5, phase: 3 },
  // Medium balloons - scattered around
  { texture: "./textures/about/JSSREDNIBALON.webp", paintedTexture: "./textures/about/JSSREDNIBALON_painted.webp", label: "JavaScript", size: "medium", x: -4, y: 1, z: -0.3, phase: 0.8 },
  { texture: "./textures/about/csssrednibalon.webp", paintedTexture: "./textures/about/csssrednibalon_painted.webp", label: "CSS", size: "medium", x: 4, y: 1.5, z: -0.2, phase: 2.2 },
  { texture: "./textures/about/nextjssrednibalon.webp", paintedTexture: "./textures/about/nextjssrednibalon_painted.webp", label: "JSON", size: "medium", x: 0, y: 0.5, z: -0.4, phase: 4 },
  // Small balloons - background accents
  { texture: "./textures/about/htmlmalybalon.webp", paintedTexture: "./textures/about/htmlmalybalon_painted.webp", label: "HTML", size: "small", x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
  { texture: "./textures/about/gitmalybalon.webp", paintedTexture: "./textures/about/gitmalybalon_painted.webp", label: "Git", size: "small", x: 5.5, y: 3, z: -0.7, phase: 2.8 },
  { texture: "./textures/about/figmamalybalon.webp", paintedTexture: "./textures/about/figmamalybalon_painted.webp", label: "SVG", size: "small", x: -3, y: 4.5, z: -0.5, phase: 3.5 },
  { texture: "./textures/about/firebasemalybalon.webp", paintedTexture: "./textures/about/firebasemalybalon_painted.webp", label: "AI", size: "small", x: 3.5, y: 4, z: -0.6, phase: 4.5 }
];
const SIZE_MULTIPLIERS = {
  large: 3,
  medium: 2.2,
  small: 1.6
};
const SkillBalloon = ({ config, revealFactorRef, spreadFactorRef, timeRef }) => {
  const { viewport } = useThree();
  const isTouch = isTouchDevice();
  const texture = useLoader(TextureLoader, config.texture);
  const paintedTextureUrl = isTouch ? config.texture : config.paintedTexture;
  const paintedTexture = useLoader(TextureLoader, paintedTextureUrl);
  texture.colorSpace = SRGBColorSpace;
  paintedTexture.colorSpace = SRGBColorSpace;
  const [isPopping, setIsPopping] = reactExports.useState(false);
  const [hovered, setHovered] = reactExports.useState(false);
  const [isFadingOutText, setIsFadingOutText] = reactExports.useState(false);
  const popRef = reactExports.useRef(0);
  const textFadeRef = reactExports.useRef(1);
  const respawnOffsetRef = reactExports.useRef(0);
  reactExports.useRef();
  const balloonRevealRef = reactExports.useRef();
  const paintedMeshRef = reactExports.useRef();
  const paintedMatRef = reactExports.useRef();
  const hideDelayRef = reactExports.useRef();
  const textRef = reactExports.useRef();
  const balloonAudioRef = reactExports.useRef();
  const { globalVolume, isMuted } = useAudio();
  const playBalloonSound = () => {
    if (balloonAudioRef.current) {
      const vol = isMuted ? 0 : BALLOON_AUDIO_SETTINGS.volume * globalVolume;
      balloonAudioRef.current.setVolume(vol);
      if (balloonAudioRef.current.isPlaying) balloonAudioRef.current.stop();
      balloonAudioRef.current.play();
    }
  };
  const legacyAspects = {
    "reactduzybalon.webp": 736 / 1447,
    "threejsduzybalon.webp": 1141 / 1964,
    "GSAPduzybalon.webp": 1,
    // GSAP balloon is square
    "default_small_medium": 631 / 1482
    // Common ratio for others
  };
  const filename = config.texture.split("/").pop();
  const aspect = legacyAspects[filename] || legacyAspects["default_small_medium"];
  const baseHeight = SIZE_MULTIPLIERS[config.size];
  const outerGroupRef = reactExports.useRef();
  const innerGroupRef = reactExports.useRef();
  const targetScale = reactExports.useRef(1);
  const currentScale = reactExports.useRef(1);
  const targetMagnet = reactExports.useRef({ x: 0, y: 0 });
  const currentMagnet = reactExports.useRef({ x: 0, y: 0 });
  const positionScale = isTouch ? 0.5 : 1;
  const spreadScale = isTouch ? 0.4 : 1;
  const sizeScale = isTouch ? 0.85 : 1;
  reactExports.useEffect(() => {
    if (hovered && !isPopping) {
      document.body.style.cursor = "pointer";
    } else {
      document.body.style.cursor = "auto";
    }
  }, [hovered, isPopping]);
  reactExports.useEffect(() => {
    if (isPopping) {
      const timer2 = setTimeout(() => {
        setIsFadingOutText(true);
      }, 3e3);
      return () => clearTimeout(timer2);
    }
  }, [isPopping]);
  const handlePointerOver = (e) => {
    if (isTouch) return;
    e.stopPropagation();
    if (!isPopping) setHovered(true);
    if (balloonRevealRef.current) {
      gsapWithCSS.to(balloonRevealRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (hideDelayRef.current) hideDelayRef.current.kill();
    if (paintedMeshRef.current) paintedMeshRef.current.visible = true;
    if (paintedMatRef.current) paintedMatRef.current.opacity = 1;
  };
  const handlePointerOut = (e) => {
    if (isTouch) return;
    e.stopPropagation();
    setHovered(false);
    if (balloonRevealRef.current) {
      gsapWithCSS.to(balloonRevealRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    hideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
      if (paintedMatRef.current) paintedMatRef.current.opacity = 0;
    });
  };
  useFrame((state, delta) => {
    if (hovered && !isPopping) {
      targetScale.current = 1.05;
    } else {
      targetScale.current = 1;
      targetMagnet.current.x = 0;
      targetMagnet.current.y = 0;
    }
    currentScale.current = MathUtils.lerp(currentScale.current, targetScale.current, 8 * delta);
    currentMagnet.current.x = MathUtils.lerp(currentMagnet.current.x, targetMagnet.current.x, 8 * delta);
    currentMagnet.current.y = MathUtils.lerp(currentMagnet.current.y, targetMagnet.current.y, 8 * delta);
    if (isPopping) {
      popRef.current = MathUtils.lerp(popRef.current, 1, 2.5 * delta);
      if (hideDelayRef.current) hideDelayRef.current.kill();
      if (balloonRevealRef.current) {
        balloonRevealRef.current.uProgress = 0;
      }
    }
    if (isFadingOutText) {
      textFadeRef.current = MathUtils.lerp(textFadeRef.current, 0, 2 * delta);
      if (textFadeRef.current < 0.05) {
        setIsPopping(false);
        setHovered(false);
        setIsFadingOutText(false);
        popRef.current = 0;
        textFadeRef.current = 1;
        respawnOffsetRef.current = -12;
        if (outerGroupRef.current) {
          outerGroupRef.current.position.y -= 12;
        }
        if (balloonRevealRef.current) balloonRevealRef.current.opacity = 1;
        if (textRef.current) textRef.current.fillOpacity = 0;
        if (balloonRevealRef.current) balloonRevealRef.current.uProgress = 0;
        if (paintedMatRef.current) paintedMatRef.current.opacity = 0;
        if (paintedMeshRef.current) paintedMeshRef.current.visible = false;
      }
    }
    if (respawnOffsetRef.current < -0.01) {
      respawnOffsetRef.current = MathUtils.lerp(respawnOffsetRef.current, 0, 1.5 * delta);
    }
    if (balloonRevealRef.current && isPopping) {
      balloonRevealRef.current.opacity = 1 - popRef.current;
    }
    if (paintedMatRef.current && isPopping) {
      paintedMatRef.current.opacity = 1 - popRef.current;
    }
    if (textRef.current && isPopping) {
      textRef.current.fillOpacity = popRef.current * textFadeRef.current;
      textRef.current.outlineOpacity = popRef.current * textFadeRef.current;
    }
  });
  const baseX = config.x * positionScale;
  useFrame(() => {
    if (!outerGroupRef.current) return;
    const time = timeRef.current;
    const revealFactor = revealFactorRef.current;
    const spreadFactor = spreadFactorRef.current;
    const floatY = Math.sin(time * 0.6 + config.phase) * 0.3;
    const floatX = Math.sin(time * 0.4 + config.phase * 0.7) * 0.15;
    const rotation = Math.sin(time * 0.3 + config.phase) * 0.08;
    const startY = config.y - 8;
    const endY = config.y;
    const currentY = startY + revealFactor * (endY - startY) + floatY + respawnOffsetRef.current;
    let scale = revealFactor * sizeScale;
    const popScaleEffect = currentScale.current + popRef.current * 0.4;
    scale *= popScaleEffect;
    const maxSpread = 15 * spreadScale;
    let spreadX = 0;
    if (config.x < -0.5) {
      spreadX = -spreadFactor * maxSpread * (0.5 + Math.abs(config.x) / 6);
    } else if (config.x > 0.5) {
      spreadX = spreadFactor * maxSpread * (0.5 + Math.abs(config.x) / 6);
    } else {
      spreadX = config.phase > 3.5 ? spreadFactor * maxSpread * 0.8 : -spreadFactor * maxSpread * 0.8;
    }
    outerGroupRef.current.position.set(baseX + floatX + spreadX, currentY, config.z);
    outerGroupRef.current.rotation.z = rotation;
    const s = Math.max(1e-3, scale);
    outerGroupRef.current.scale.set(s, s, s);
    if (innerGroupRef.current) {
      innerGroupRef.current.position.set(currentMagnet.current.x, currentMagnet.current.y, 0);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "group",
    {
      ref: outerGroupRef,
      position: [baseX, config.y - 8, config.z],
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: innerGroupRef, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: paintedMeshRef, visible: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [baseHeight * aspect, baseHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              ref: paintedMatRef,
              map: paintedTexture,
              transparent: true,
              opacity: 0,
              side: DoubleSide,
              alphaTest: 0.5,
              depthWrite: false
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "mesh",
          {
            position: [0, 0, 1e-3],
            onClick: (e) => {
              e.stopPropagation();
              if (!isPopping) {
                setIsPopping(true);
                playBalloonSound();
              }
            },
            onPointerOver: handlePointerOver,
            onPointerOut: handlePointerOut,
            onPointerMove: (e) => {
              if (hovered && !isPopping && outerGroupRef.current) {
                outerGroupRef.current.getWorldPosition(_tempVec3);
                targetMagnet.current.x = (e.point.x - _tempVec3.x) * 0.15;
                targetMagnet.current.y = (e.point.y - _tempVec3.y) * 0.15;
              }
            },
            visible: popRef.current < 0.99,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [baseHeight * aspect, baseHeight] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "revealBasicMaterial",
                {
                  ref: balloonRevealRef,
                  map: texture,
                  transparent: true,
                  side: DoubleSide,
                  depthWrite: false,
                  uProgress: 0
                }
              )
            ]
          }
        ),
        isPopping && textFadeRef.current > 0.01 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Text2,
          {
            ref: textRef,
            position: [0, 0, 0.1],
            fontSize: baseHeight * 0.4,
            color: "#1a1a1a",
            anchorX: "center",
            anchorY: "middle",
            font: "./fonts/RubikScribble-Regular.sub.ttf",
            fillOpacity: 0,
            outlineWidth: 0.02,
            outlineColor: "#fff",
            outlineOpacity: 0,
            children: config.label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          PositionalAudio,
          {
            ref: balloonAudioRef,
            url: "./sounds/baloonpoop.mp3",
            distanceModel: "exponential",
            rolloffFactor: BALLOON_AUDIO_SETTINGS.rolloff,
            refDistance: BALLOON_AUDIO_SETTINGS.distance,
            loop: false
          }
        )
      ] })
    }
  );
};
const SkillsMilestone = ({ z, scrollProgressRef }) => {
  const { camera, viewport } = useThree();
  isTouchDevice();
  const groupRef = reactExports.useRef();
  const revealFactorRef = reactExports.useRef(0);
  const spreadFactorRef = reactExports.useRef(0);
  const timeRef = reactExports.useRef(0);
  useFrame((state) => {
    if (!groupRef.current) return;
    const scrollProgress = scrollProgressRef?.current || 0;
    const worldZ = ROOM_Z + scrollProgress + z;
    groupRef.current.visible = worldZ < MILESTONE_CORRIDOR_CLIP_Z;
    if (!groupRef.current.visible) return;
    timeRef.current = state.clock.elapsedTime;
    const distanceZ = z + scrollProgress - 55;
    const revealStart = -100;
    const revealEnd = -25;
    let newRevealFactor = 0;
    if (distanceZ > revealStart && distanceZ < revealEnd) {
      newRevealFactor = (distanceZ - revealStart) / (revealEnd - revealStart);
      newRevealFactor = Math.min(1, Math.max(0, newRevealFactor));
      newRevealFactor = 1 - Math.pow(1 - newRevealFactor, 3);
    } else if (distanceZ >= revealEnd) {
      newRevealFactor = 1;
    }
    revealFactorRef.current = newRevealFactor;
    const spreadStart = -70;
    const spreadEnd = -40;
    let newSpreadFactor = 0;
    if (distanceZ > spreadStart && distanceZ < spreadEnd) {
      newSpreadFactor = (distanceZ - spreadStart) / (spreadEnd - spreadStart);
      newSpreadFactor = Math.min(1, Math.max(0, newSpreadFactor));
      newSpreadFactor = newSpreadFactor * newSpreadFactor;
    } else if (distanceZ >= spreadEnd) {
      newSpreadFactor = 1;
    }
    spreadFactorRef.current = newSpreadFactor;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, 0, z], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 6, 0.5],
        fontSize: 1.2,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/RubikScribble-Regular.sub.ttf",
        children: "TOOLBOX"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        position: [0, 5.2, 0.5],
        fontSize: 0.35,
        color: "#555555",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Regular.sub.ttf",
        children: "Web tools and formats"
      }
    ),
    BALLOON_CONFIG.map((config, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      SkillBalloon,
      {
        config,
        revealFactorRef,
        spreadFactorRef,
        timeRef
      },
      index
    ))
  ] });
};
const CHUNK_LENGTH = 40;
const AUDIO_SETTINGS$1 = {
  volume: 2.5,
  distance: 2,
  rolloff: 0.8
};
const AboutRoom = ({ showRoom, onReady, isExiting, isWarmup }) => {
  const { camera } = useThree();
  const { isTeleporting, overlayContent } = useScene();
  const { showTutorial, unlockAchievement, hidePopup } = useAchievements();
  const { globalVolume, isMuted } = useAudio();
  const effectiveVolume = isMuted ? 0 : AUDIO_SETTINGS$1.volume * globalVolume;
  const audioRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (audioRef.current && audioRef.current.setVolume) {
      audioRef.current.setVolume(effectiveVolume);
    }
  }, [effectiveVolume]);
  const overlayRef = reactExports.useRef(overlayContent);
  reactExports.useEffect(() => {
    overlayRef.current = overlayContent;
  }, [overlayContent]);
  reactExports.useEffect(() => {
    if (isExiting || isTeleporting) {
      hidePopup();
    }
  }, [isExiting, isTeleporting, hidePopup]);
  const hasSignaledReady = reactExports.useRef(false);
  const frameCount = reactExports.useRef(0);
  const FRAMES_TO_WAIT = 25;
  const scrollPosition = reactExports.useRef(0);
  const scrollVelocity = reactExports.useRef(0);
  const baseCameraRotation = reactExports.useRef({ x: 0, y: 0, z: 0 });
  const isFlightActive = reactExports.useRef(false);
  const currentBank = reactExports.useRef(0);
  const currentPitch = reactExports.useRef(0);
  const roomRef = reactExports.useRef();
  const airplaneGroupRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (isTeleporting) {
      currentBank.current = 0;
      currentPitch.current = 0;
      isFlightActive.current = false;
      baseCameraRotation.current = { x: 0, y: 0, z: 0 };
      scrollPosition.current = 0;
      scrollVelocity.current = 0;
    }
  }, [isTeleporting]);
  useFrame((state, delta) => {
    if (!hasSignaledReady.current) {
      if (roomRef.current) {
        roomRef.current.traverse((child) => {
          if (child.isMesh) child.frustumCulled = false;
        });
      }
      frameCount.current++;
      if (frameCount.current >= FRAMES_TO_WAIT) {
        if (roomRef.current) {
          roomRef.current.traverse((child) => {
            if (child.isMesh) child.frustumCulled = true;
          });
        }
        hasSignaledReady.current = true;
        onReady?.();
        if (!isTeleporting && !isExiting) {
          if (!isWarmup) setTimeout(() => showTutorial("about_fly"), 2e3);
        }
      }
    }
    if (isTeleporting) {
      return;
    }
    scrollPosition.current += scrollVelocity.current * delta * 60;
    scrollVelocity.current *= 0.95;
    if (Math.abs(scrollVelocity.current) < 1e-3) {
      scrollVelocity.current = 0;
    }
    if (scrollPosition.current > 15) {
      unlockAchievement("about_fly");
    }
    if (isExiting) {
      return;
    }
    if (!isFlightActive.current && scrollPosition.current > 0.5) {
      isFlightActive.current = true;
      baseCameraRotation.current = {
        x: camera.rotation.x,
        y: camera.rotation.y,
        z: camera.rotation.z
      };
    }
    if (isFlightActive.current) {
      const chunkProgress = scrollPosition.current % CHUNK_LENGTH / CHUNK_LENGTH;
      let bankAngle = Math.sin(chunkProgress * Math.PI * 2) * 0.12;
      let pitchAngle = Math.sin(chunkProgress * Math.PI * 4) * 0.05;
      const flightProgress = Math.min(1, (scrollPosition.current - 0.5) / 5);
      bankAngle *= flightProgress;
      pitchAngle *= flightProgress;
      const lerpSpeed = 1 - Math.pow(0.02, delta);
      currentBank.current = MathUtils.lerp(currentBank.current, bankAngle, lerpSpeed);
      currentPitch.current = MathUtils.lerp(currentPitch.current, pitchAngle, lerpSpeed);
      camera.rotation.x = baseCameraRotation.current.x + currentPitch.current;
      camera.rotation.z = baseCameraRotation.current.z + currentBank.current;
    } else {
      currentBank.current = 0;
      currentPitch.current = 0;
    }
    if (airplaneGroupRef.current) {
      airplaneGroupRef.current.rotation.x = currentPitch.current * 3 + 0.1;
      airplaneGroupRef.current.rotation.z = -currentBank.current * 2;
    }
  });
  reactExports.useEffect(() => {
    const handleWheel = (e) => {
      if (overlayRef.current) return;
      scrollVelocity.current += e.deltaY * 2e-3;
    };
    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);
  const lastTouchY = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const handleTouchStart = (e) => {
      if (e.touches.length === 1) {
        lastTouchY.current = e.touches[0].clientY;
      }
    };
    const handleTouchMove = (e) => {
      if (overlayRef.current) return;
      if (e.touches.length === 1) {
        const deltaY = lastTouchY.current - e.touches[0].clientY;
        lastTouchY.current = e.touches[0].clientY;
        scrollVelocity.current += deltaY * 5e-3;
      }
    };
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: roomRef, position: [0, 0, -25], children: [
    !isWarmup && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: audioRef,
        url: "./sounds/szumwiatru.mp3",
        distanceModel: "exponential",
        refDistance: AUDIO_SETTINGS$1.distance,
        rolloffFactor: AUDIO_SETTINGS$1.rolloff,
        loop: true,
        autoplay: true,
        volume: effectiveVolume
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: airplaneGroupRef, position: [0, -0.3, 1], children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaperAirplane,
      {
        scale: 0.8,
        color: "#faf8f5"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(InfiniteSkyManager, { scrollProgressRef: scrollPosition }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, -200], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [300, 150] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#87CEEB", side: DoubleSide })
    ] })
  ] });
};
const _tempScale = new Vector3();
const SocialBarrel = ({ position, rotation = [0, 0, 0], texturePath, label, onClick, scale = [2.12, 2.3], paintOnBeforeCompile, paintUniforms }) => {
  const meshRef = reactExports.useRef();
  const materialRef = reactExports.useRef();
  const paintedRef = reactExports.useRef();
  const hideDelayRef = reactExports.useRef();
  const texture = useTexture(texturePath);
  const isTouch = isTouchDevice();
  const paintedTexturePath = isTouch ? texturePath : texturePath.replace(".png", "_painted.png").replace(".webp", "_painted.webp");
  const texturePainted = useTexture(paintedTexturePath);
  const textRef = reactExports.useRef();
  const [hovered, setHovered] = reactExports.useState(false);
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const phaseOffset = position[0] * 0.5;
      meshRef.current.position.y = position[1] + Math.sin(time * 0.8 + phaseOffset) * 0.15;
      meshRef.current.position.x = position[0] + Math.sin(time * 0.4 + phaseOffset) * 0.2;
      meshRef.current.rotation.z = rotation[2] + Math.sin(time * 0.6 + phaseOffset) * 0.05;
      const targetScale = hovered ? 1.1 : 1;
      meshRef.current.scale.lerp(_tempScale.set(targetScale, targetScale, 1), 0.1);
      if (paintUniforms && textRef.current) {
        const localPos = meshRef.current.position;
        const revealDir = new Vector3(1, 0, -0.1).normalize();
        const pStartDist = -5;
        const pEndDist = 55;
        const pTargetDist = MathUtils.lerp(pStartDist, pEndDist, paintUniforms.uPaintProgress.value);
        const pDistFromPlane = pTargetDist - localPos.dot(revealDir);
        textRef.current.fillOpacity = MathUtils.clamp(pDistFromPlane, 0, 1);
      }
    }
  });
  const handlePointerOver = () => {
    if (isTouch) return;
    document.body.style.cursor = "pointer";
    setHovered(true);
    if (materialRef.current) {
      gsapWithCSS.to(materialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (hideDelayRef.current) hideDelayRef.current.kill();
    if (paintedRef.current) paintedRef.current.visible = true;
  };
  const handlePointerOut = () => {
    if (isTouch) return;
    document.body.style.cursor = "auto";
    setHovered(false);
    if (materialRef.current) {
      gsapWithCSS.to(materialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    hideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
      if (paintedRef.current) paintedRef.current.visible = false;
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "group",
    {
      ref: meshRef,
      position,
      rotation,
      onClick: (e) => {
        e.stopPropagation();
        onClick && onClick();
      },
      onPointerOver: handlePointerOver,
      onPointerOut: handlePointerOut,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: paintedRef, position: [0, 0, -1e-3], visible: false, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: scale }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: texturePainted,
              transparent: true,
              alphaTest: 0.5,
              side: DoubleSide,
              onBeforeCompile: paintOnBeforeCompile,
              needsUpdate: !!paintOnBeforeCompile
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, 0], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: scale }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "revealMaterial",
            {
              color: "#e0e0e0",
              ref: materialRef,
              map: texture,
              transparent: true,
              alphaTest: 0.1,
              uProgress: 0,
              paintUniforms,
              paintConfig: { dirX: 1, dirY: 0, dirZ: -0.1, startDist: -5, endDist: 55, noiseAxes: "yz" }
            }
          )
        ] }),
        label && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Text2,
          {
            ref: textRef,
            position: [0, scale[1] * 0.26, 0.05],
            rotation: [0, 0, 0.03],
            fontSize: scale[0] * 0.14,
            font: "./fonts/CabinSketch-Bold.sub.ttf",
            color: "#111111",
            fillOpacity: paintUniforms ? 0 : 1,
            anchorX: "center",
            anchorY: "middle",
            children: label
          }
        )
      ]
    }
  );
};
const WAVE_LAYERS = 4;
const AUDIO_SETTINGS = {
  volume: 2,
  distance: 2,
  // Dystans, od którego dźwięk zaczyna cichnąć (refDistance)
  rolloff: 1.2
  // Szybkość cichnięcia (rolloffFactor)
};
const LATARNIA_SETTINGS = {
  // Pozycja: [lewo/prawo (X), góra/dół (Y), tył/przód (Z)]
  position: [-10, 5, -20],
  // Rotacja: [przechył w przód/tył (X), obrót w lewo/prawo (Y), obrót na boki (Z)]
  rotation: [0, 0.1, 0],
  // Wielkość: [szerokość, wysokość]
  scale: [4.49, 5]
  // Legacy ratio 1102/1225
};
const STATEK_SETTINGS = {
  // Pozycja: [lewo/prawo (X), góra/dół (Y), tył/przód (Z)]
  position: [0, 1.6, -15],
  // Rotacja: [przechył w przód/tył (X), obrót w lewo/prawo (Y), obrót na boki (Z)]
  rotation: [0, -0.2, 0],
  // Wielkość: [szerokość, wysokość]
  scale: [3.35, 1.3]
  // Legacy ratio 2525/978
};
const CAMERA_SETTINGS = {
  // Animation speed
  lerpSpeed: 2.5
};
const PHASE = {
  ENTERING: "entering"
};
const ContactRoom = ({ showRoom, onReady, isExiting, isWarmup }) => {
  const { camera } = useThree();
  const { isTeleporting } = useScene();
  const { showTutorial, unlockAchievement, hidePopup } = useAchievements();
  const { globalVolume, isMuted } = useAudio();
  const effectiveVolume = isMuted ? 0 : AUDIO_SETTINGS.volume * globalVolume;
  const audioRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (audioRef.current && audioRef.current.setVolume) {
      audioRef.current.setVolume(effectiveVolume);
    }
  }, [effectiveVolume]);
  reactExports.useEffect(() => {
    if (isExiting || isTeleporting) {
      hidePopup();
    }
  }, [isExiting, isTeleporting, hidePopup]);
  const seaTexture = useTexture("./textures/contact/faletopdown.webp");
  const moloTexture = useTexture("./textures/contact/molo.webp");
  const latarniaTexture = useTexture("./textures/contact/latarnia.webp");
  const statekTexture = useTexture("./textures/contact/statek.webp");
  reactExports.useEffect(() => {
    if (seaTexture) {
      seaTexture.wrapS = seaTexture.wrapT = MirroredRepeatWrapping;
      seaTexture.repeat.set(6, 4);
      seaTexture.needsUpdate = true;
    }
    if (moloTexture) {
      moloTexture.wrapS = moloTexture.wrapT = RepeatWrapping;
      moloTexture.center.set(0.5, 0.5);
      moloTexture.rotation = Math.PI / 2;
      moloTexture.repeat.set(1, 1);
      moloTexture.needsUpdate = true;
    }
  }, [seaTexture, moloTexture]);
  reactExports.useEffect(() => {
    camera.rotation.reorder("YXZ");
    return () => {
      camera.rotation.reorder("XYZ");
    };
  }, [camera]);
  const groupRef = reactExports.useRef();
  const { onBeforeCompile, animatePaint, resetPaint, uniformsData, updateRoomOrigin } = usePaintMaterial({
    dirX: 1,
    // Opposite to Gallery (right side door)
    dirY: 0,
    dirZ: -0.1,
    // Slight angle matching mirrored direction
    startDist: -5,
    endDist: 55,
    noiseAxes: "yz"
  });
  const [isTransitioning, setIsTransitioning] = reactExports.useState(false);
  const wasTeleportedRef = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (isTeleporting) wasTeleportedRef.current = true;
  }, [isTeleporting]);
  reactExports.useEffect(() => {
    if (showRoom && !isWarmup) {
      if (wasTeleportedRef.current || isTeleporting) {
        uniformsData.uPaintProgress.value = 1;
        setIsTransitioning(false);
      } else {
        setIsTransitioning(true);
        resetPaint();
        animatePaint(0.2, 2.5);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 2700);
      }
    } else {
      uniformsData.uPaintProgress.value = 1;
    }
  }, [showRoom, isWarmup, isTeleporting]);
  const hasSignaledReady = reactExports.useRef(false);
  const frameCount = reactExports.useRef(0);
  const FRAMES_TO_WAIT = 5;
  const [currentPhase, setCurrentPhase] = reactExports.useState(PHASE.ENTERING);
  const [showSelection, setShowSelection] = reactExports.useState(true);
  const hasAnimatedDown = reactExports.useRef(false);
  const hasExitTriggered = reactExports.useRef(false);
  if (isExiting && !hasExitTriggered.current) {
    hasExitTriggered.current = true;
  }
  const waveRefs = reactExports.useRef([]);
  const statekRef = reactExports.useRef();
  const targetRotX = reactExports.useRef(0);
  const targetRotY = reactExports.useRef(0);
  const targetRotZ = reactExports.useRef(0);
  reactExports.useEffect(() => {
    if (isTeleporting) {
      hasAnimatedDown.current = false;
      hasExitTriggered.current = false;
      targetRotX.current = 0;
      targetRotY.current = 0;
      targetRotZ.current = 0;
      setCurrentPhase(PHASE.ENTERING);
      setShowSelection(true);
    }
  }, [isTeleporting]);
  reactExports.useEffect(() => {
    if (hasSignaledReady.current && !hasAnimatedDown.current && showRoom) ;
    if (!showRoom) {
      hasExitTriggered.current = false;
      if (hasAnimatedDown.current) {
        hasAnimatedDown.current = false;
        setCurrentPhase(PHASE.ENTERING);
        targetRotX.current = 0;
        targetRotZ.current = 0;
        setShowSelection(true);
      }
    }
  }, [hasSignaledReady.current, showRoom, camera]);
  useFrame((state, delta) => {
    updateRoomOrigin(groupRef);
    if (!hasSignaledReady.current) {
      frameCount.current++;
      if (frameCount.current >= FRAMES_TO_WAIT) {
        hasSignaledReady.current = true;
        onReady?.();
      }
    }
    if (hasAnimatedDown.current && !isExiting && !hasExitTriggered.current) {
      const safeDelta = Math.min(delta, 0.033);
      const lerpSpeed = safeDelta * CAMERA_SETTINGS.lerpSpeed;
      camera.rotation.x = MathUtils.lerp(camera.rotation.x, targetRotX.current, lerpSpeed);
      camera.rotation.y = MathUtils.lerp(camera.rotation.y, targetRotY.current, lerpSpeed);
      camera.rotation.z = MathUtils.lerp(camera.rotation.z, targetRotZ.current, lerpSpeed);
    }
    const time = state.clock.getElapsedTime();
    waveRefs.current.forEach((ref, i) => {
      if (ref) {
        const speed = 0.8 + i * 0.15;
        const amplitude = 0.15 - i * 0.02;
        const offset = i * 0.5;
        ref.position.y = Math.sin(time * speed + offset) * amplitude;
      }
    });
    if (statekRef.current) {
      const bobSpeed = 0.8;
      const bobAmplitude = 0.3;
      statekRef.current.position.y = STATEK_SETTINGS.position[1] + Math.sin(time * bobSpeed) * bobAmplitude;
      const sailSpeed = 0.04;
      const sailAmplitude = 12;
      statekRef.current.position.x = STATEK_SETTINGS.position[0] + Math.sin(time * sailSpeed) * sailAmplitude;
      const rollAmplitude = 0.05;
      statekRef.current.rotation.z = Math.sin(time * bobSpeed * 1.2) * rollAmplitude;
    }
  });
  const [isMobile, setIsMobile] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1e3);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [0, -0.7, -5], children: [
    !isWarmup && /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: audioRef,
        url: "./sounds/szummorza.mp3",
        distanceModel: "exponential",
        refDistance: AUDIO_SETTINGS.distance,
        rolloffFactor: AUDIO_SETTINGS.rolloff,
        loop: true,
        autoplay: true,
        volume: effectiveVolume
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryClouds, { count: 45, seed: 88, rotationOffset: [0, 1, 0] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -1, -8], children: Array.from({ length: WAVE_LAYERS }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        ref: (el) => waveRefs.current[i] = el,
        position: [0, -i * 0.1, -i * 8],
        rotation: [-Math.PI / 2.5, 0, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [80, 30] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              map: seaTexture,
              color: "#ffffff",
              transparent: true,
              opacity: 1 - i * 0.1,
              side: DoubleSide,
              toneMapped: false,
              onBeforeCompile
            }
          )
        ]
      },
      i
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SocialBarrel,
      {
        position: isMobile ? [-1.2, 0.5, -10] : [-3, 0.5, -10],
        rotation: [0, 0.2, 0],
        texturePath: "./textures/contact/beczka.webp",
        label: "3D",
        onClick: () => window.open("https://github.com/0x101008/portfolio-3d", "_blank", "noopener,noreferrer"),
        paintOnBeforeCompile: onBeforeCompile,
        paintUniforms: uniformsData
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SocialBarrel,
      {
        position: isMobile ? [-1.5, -0.3, -7] : [-5, -0.3, -8],
        rotation: [0, 0.3, 0],
        texturePath: "./textures/contact/beczka.webp",
        label: "STICKER",
        onClick: () => window.open("https://github.com/0x101008/sticker", "_blank", "noopener,noreferrer"),
        paintOnBeforeCompile: onBeforeCompile,
        paintUniforms: uniformsData
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SocialBarrel,
      {
        position: isMobile ? [1.2, 0.5, -10] : [3, 0.5, -10],
        rotation: [0, -0.2, 0],
        texturePath: "./textures/contact/beczka.webp",
        label: "MULTIVERSE",
        onClick: () => window.open("https://github.com/0x101008/multiverse", "_blank", "noopener,noreferrer"),
        paintOnBeforeCompile: onBeforeCompile,
        paintUniforms: uniformsData
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SocialBarrel,
      {
        position: isMobile ? [1.5, -0.3, -7] : [5, -0.3, -8],
        rotation: [0, -0.3, 0],
        texturePath: "./textures/contact/beczka.webp",
        label: "SHE-LIFE",
        onClick: () => window.open("https://github.com/0x101008/she-life", "_blank", "noopener,noreferrer"),
        paintOnBeforeCompile: onBeforeCompile,
        paintUniforms: uniformsData
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SocialBarrel,
      {
        position: isMobile ? [0, -0.7, -6] : [0, -0.7, -7],
        rotation: [0, 0, 0],
        texturePath: "./textures/contact/beczka.webp",
        label: "GITHUB",
        onClick: () => window.open("https://github.com/0x101008", "_blank", "noopener,noreferrer"),
        paintOnBeforeCompile: onBeforeCompile,
        paintUniforms: uniformsData
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [0, 0.05, 1.8],
        rotation: [-Math.PI / 2, 0, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [2.5, 7] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              map: moloTexture,
              color: "#e0e0e0",
              roughness: 0.8,
              side: DoubleSide,
              transparent: true,
              onBeforeCompile
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: LATARNIA_SETTINGS.position,
        rotation: LATARNIA_SETTINGS.rotation,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: LATARNIA_SETTINGS.scale }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: latarniaTexture,
              transparent: true,
              alphaTest: 0.5,
              side: DoubleSide,
              onBeforeCompile
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        ref: statekRef,
        position: STATEK_SETTINGS.position,
        rotation: STATEK_SETTINGS.rotation,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: STATEK_SETTINGS.scale }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: statekTexture,
              transparent: true,
              alphaTest: 0.5,
              side: DoubleSide,
              onBeforeCompile
            }
          )
        ]
      }
    )
  ] });
};
const ROOM_CONFIG = {
  corridorWidth: 2.2,
  // Wider "vestibule" feeling
  corridorHeight: 2.4,
  // frameHeight - 0.1
  corridorDepth: 2,
  // Shorter - quick transition
  roomWidth: 30,
  roomHeight: 20,
  roomDepth: 25
};
const SUBTITLES = {
  "THE GALLERY": "Explore my creative projects",
  "THE STUDIO": "Watch behind the scenes",
  "DEV DIARY": "My development journey",
  "LET'S CONNECT": "Get in touch with me"
};
const NATURAL_TILE_W = 1582 / 94 * 0.15;
const RoomInterior = reactExports.memo(({ label, showRoom, onReady, isExiting }) => {
  const { corridorWidth, corridorHeight, corridorDepth, roomWidth, roomHeight, roomDepth } = ROOM_CONFIG;
  const roomZ = -corridorDepth - roomDepth / 2;
  const floorTexSrc = useTexture("./textures/corridor/kawalekpodlogi.webp");
  const wallTexSrc = useTexture("./textures/corridor/wall_texture.webp");
  const ceilingTexSrc = useTexture("./textures/corridor/ceiling_texture.webp");
  const bbTexSrc = useTexture("./textures/corridor/texturadoprogow.webp");
  const materials = reactExports.useMemo(() => {
    const floorTex = floorTexSrc.clone();
    floorTex.needsUpdate = true;
    floorTex.wrapS = floorTex.wrapT = RepeatWrapping;
    floorTex.repeat.set(corridorDepth / 2.5, corridorWidth / 2.5);
    const wallTexL = wallTexSrc.clone();
    wallTexL.needsUpdate = true;
    wallTexL.wrapS = wallTexL.wrapT = RepeatWrapping;
    wallTexL.repeat.set(corridorDepth / 2, corridorHeight / 2);
    const wallTexR = wallTexSrc.clone();
    wallTexR.needsUpdate = true;
    wallTexR.wrapS = wallTexR.wrapT = RepeatWrapping;
    wallTexR.repeat.set(corridorDepth / 2, corridorHeight / 2);
    const ceilTex = ceilingTexSrc.clone();
    ceilTex.needsUpdate = true;
    ceilTex.wrapS = ceilTex.wrapT = RepeatWrapping;
    ceilTex.repeat.set(corridorDepth / 2.5, corridorWidth / 2.5);
    const bbLeft = bbTexSrc.clone();
    bbLeft.needsUpdate = true;
    bbLeft.wrapS = bbLeft.wrapT = RepeatWrapping;
    bbLeft.repeat.set(corridorDepth / NATURAL_TILE_W, 1);
    const bbRight = bbTexSrc.clone();
    bbRight.needsUpdate = true;
    bbRight.wrapS = bbRight.wrapT = RepeatWrapping;
    bbRight.repeat.set(corridorDepth / NATURAL_TILE_W, 1);
    return {
      corridorFloor: new MeshBasicMaterial({ color: "#e0e0e0", map: floorTex, side: DoubleSide }),
      corridorWallL: new MeshBasicMaterial({ color: "#e0e0e0", map: wallTexL, side: DoubleSide }),
      corridorWallR: new MeshBasicMaterial({ color: "#e0e0e0", map: wallTexR, side: DoubleSide }),
      corridorCeiling: new MeshBasicMaterial({ color: "#e0e0e0", map: ceilTex, side: DoubleSide }),
      bbLeft: new MeshBasicMaterial({ color: "#e0e0e0", map: bbLeft, side: DoubleSide }),
      bbRight: new MeshBasicMaterial({ color: "#e0e0e0", map: bbRight, side: DoubleSide }),
      threshold: new MeshBasicMaterial({
        color: "#e0e0e0",
        map: (() => {
          const t = bbTexSrc.clone();
          t.needsUpdate = true;
          t.wrapS = t.wrapT = RepeatWrapping;
          t.repeat.set(corridorWidth / NATURAL_TILE_W, 1);
          return t;
        })(),
        side: DoubleSide
      }),
      // Room materials (keep flat for rooms that have their own content)
      roomFloor: new MeshBasicMaterial({ color: "#e5e5e5", side: DoubleSide }),
      roomCeiling: new MeshBasicMaterial({ color: "#fafafa", side: DoubleSide }),
      roomWall: new MeshBasicMaterial({ color: "#f0f0f0", side: DoubleSide }),
      roomBackWall: new MeshBasicMaterial({ color: "#f5f5f5", side: DoubleSide })
    };
  }, [floorTexSrc, wallTexSrc, ceilingTexSrc, bbTexSrc]);
  const geometries = reactExports.useMemo(() => ({
    corridorSideWall: new PlaneGeometry(corridorDepth, corridorHeight),
    corridorFloorCeiling: new PlaneGeometry(corridorWidth, corridorDepth),
    corridorBaseboard: new PlaneGeometry(corridorDepth, 0.15),
    threshold: new PlaneGeometry(corridorWidth, 0.15),
    roomFloorCeiling: new PlaneGeometry(roomWidth, roomDepth),
    roomSideWall: new PlaneGeometry(roomDepth, roomHeight),
    roomBackWall: new PlaneGeometry(roomWidth, roomHeight)
  }), []);
  const isGallery = label === "THE GALLERY";
  reactExports.useEffect(() => {
    if (showRoom && !["THE GALLERY", "THE STUDIO", "THE ABOUT", "LET'S CONNECT"].includes(label)) {
      onReady?.();
    }
  }, [showRoom, label, onReady]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, -0.149, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [-corridorWidth / 2, 0, -1],
        rotation: [0, Math.PI / 2, 0],
        geometry: geometries.corridorSideWall,
        material: materials.corridorWallL
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [corridorWidth / 2, 0, -1],
        rotation: [0, -Math.PI / 2, 0],
        geometry: geometries.corridorSideWall,
        material: materials.corridorWallR
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [0, -corridorHeight / 2, -1],
        rotation: [-Math.PI / 2, 0, 0],
        geometry: geometries.corridorFloorCeiling,
        material: materials.corridorFloor
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [0, corridorHeight / 2, -1],
        rotation: [Math.PI / 2, 0, 0],
        geometry: geometries.corridorFloorCeiling,
        material: materials.corridorCeiling
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [-corridorWidth / 2 + 0.01, -corridorHeight / 2 + 0.075, -1],
        rotation: [0, Math.PI / 2, 0],
        geometry: geometries.corridorBaseboard,
        material: materials.bbLeft
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [corridorWidth / 2 - 0.01, -corridorHeight / 2 + 0.075, -1],
        rotation: [0, -Math.PI / 2, 0],
        geometry: geometries.corridorBaseboard,
        material: materials.bbRight
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "mesh",
      {
        position: [0, -corridorHeight / 2 + 5e-3, -corridorDepth],
        rotation: [-Math.PI / 2, 0, 0],
        geometry: geometries.threshold,
        material: materials.threshold
      }
    ),
    showRoom && /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: isGallery ? (
      // === NEW GALLERY ROOM ===
      // Positioned at the end of the corridor
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -0.5, -corridorDepth], children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryRoom, { showRoom, onReady, isExiting }) }) })
    ) : label === "THE STUDIO" ? (
      // === NEW STUDIO ROOM ===
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -0.5, -corridorDepth], children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudioRoom, { showRoom, onReady, isExiting }) }) })
    ) : label === "THE ABOUT" ? (
      // === NEW ABOUT ROOM ===
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -0.5, -corridorDepth], children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AboutRoom, { showRoom, onReady, isExiting }) }) })
    ) : label === "LET'S CONNECT" ? (
      // === NEW CONTACT ROOM ===
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [0, -0.5, -corridorDepth], children: /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactRoom, { showRoom, onReady, isExiting }) }) })
    ) : (
      // === DEFAULT GENERIC ROOM (For other sections) ===
      /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, roomHeight / 2 - corridorHeight / 2, roomZ], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "mesh",
          {
            position: [0, -roomHeight / 2, 0],
            rotation: [-Math.PI / 2, 0, 0],
            geometry: geometries.roomFloorCeiling,
            material: materials.roomFloor
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "gridHelper",
          {
            args: [Math.min(roomWidth, roomDepth), 20, "#cccccc", "#dddddd"],
            position: [0, -roomHeight / 2 + 0.01, 0]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "mesh",
          {
            position: [0, roomHeight / 2, 0],
            rotation: [Math.PI / 2, 0, 0],
            geometry: geometries.roomFloorCeiling,
            material: materials.roomCeiling
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "mesh",
          {
            position: [0, 0, -roomDepth / 2],
            geometry: geometries.roomBackWall,
            material: materials.roomBackWall
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "mesh",
          {
            position: [-roomWidth / 2, 0, 0],
            rotation: [0, Math.PI / 2, 0],
            geometry: geometries.roomSideWall,
            material: materials.roomWall
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "mesh",
          {
            position: [roomWidth / 2, 0, 0],
            rotation: [0, -Math.PI / 2, 0],
            geometry: geometries.roomSideWall,
            material: materials.roomWall
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Text2,
          {
            position: [0, 2, -roomDepth / 2 + 2],
            fontSize: 4,
            color: "#1a1a1a",
            anchorX: "center",
            anchorY: "middle",
            maxWidth: roomWidth * 0.8,
            textAlign: "center",
            children: label
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Text2,
          {
            position: [0, -1, -roomDepth / 2 + 2],
            fontSize: 0.8,
            color: "#666666",
            anchorX: "center",
            anchorY: "middle",
            maxWidth: roomWidth * 0.7,
            textAlign: "center",
            children: SUBTITLES[label] || ""
          }
        )
      ] })
    ) })
  ] });
});
RoomInterior.displayName = "RoomInterior";
const WALL_X_OUTER$1 = 3.5;
const WALL_X_INNER$1 = 1.7;
const DOOR_Z_SPAN$1 = 4;
const CORRIDOR_HEIGHT = 3.5;
const DOOR_AUDIO_SETTINGS = {
  hoverVolume: 0.8,
  // Volume for "uchyleniedrzwi" (hovering the door)
  openVolume: 0.2,
  // Volume for "otwarciedrzwi" (opening the door fully)
  closeVolume: 0.2,
  // Volume when door closes (playing same sound reversed/again)
  distance: 3,
  // Reference distance for spatial audio before it starts dropping off
  rolloff: 2,
  // How fast the sound fades away (exponential)
  closeDelay: 0.5
  // Seconds to wait before playing the close door sound
};
const WALL_DX = WALL_X_OUTER$1 - WALL_X_INNER$1;
const WALL_DZ = DOOR_Z_SPAN$1;
const WALL_LENGTH = Math.sqrt(WALL_DX * WALL_DX + WALL_DZ * WALL_DZ);
const BASE_WALL_ANGLE = Math.atan2(WALL_DX, WALL_DZ);
const DOOR_LOOK_ANGLE = Math.PI * 0.334;
const DOOR_ALIGN_X = 1.2;
const DOOR_TEXTURES = {
  "THE GALLERY": "./textures/corridor/doors/drzwiprojekty.webp",
  "THE STUDIO": "./textures/corridor/doors/drzwisocial.webp",
  "THE ABOUT": "./textures/corridor/doors/drzwiabout.webp",
  "LET'S CONNECT": "./textures/corridor/doors/drzwikontakt.webp"
};
const DOOR_PAINTED_TEXTURES = {
  "THE GALLERY": "./textures/corridor/doors/drzwiprojekty_painted.webp",
  "THE STUDIO": "./textures/corridor/doors/drzwisocial_painted.webp",
  "THE ABOUT": "./textures/corridor/doors/drzwiabout_painted.webp",
  "LET'S CONNECT": "./textures/corridor/doors/drzwikontakt_painted.webp"
};
const DoorSection = ({
  position,
  // [x, y, z] - center of the wall segment
  side = "left",
  label,
  roomId,
  // ID for context updates (gallery, studio, etc)
  icon,
  onEnter,
  autoCloseDelay = 3e3,
  enterDistance = 8,
  // Default fly-through distance
  setCameraOverride,
  // Function to take control of camera from hook
  segmentIndex
}) => {
  const groupRef = reactExports.useRef();
  const doorRef = reactExports.useRef();
  const handleRef = reactExports.useRef();
  const doorMaterialRef = reactExports.useRef();
  const handleMaterialRef = reactExports.useRef();
  const handlePaintedRef = reactExports.useRef();
  const doorPaintedRef = reactExports.useRef();
  const handleHideDelayRef = reactExports.useRef();
  const [isHovered, setIsHovered] = reactExports.useState(false);
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [isAnimating, setIsAnimating] = reactExports.useState(false);
  const isNearRef = reactExports.useRef(false);
  const [isInsideRoom, setIsInsideRoom] = reactExports.useState(false);
  const [isTiltLocked, setIsTiltLocked] = reactExports.useState(false);
  const [shouldRenderRoom, setShouldRenderRoom] = reactExports.useState(false);
  const [roomReady, setRoomReady] = reactExports.useState(false);
  const { camera } = useThree();
  const closeTimerRef = reactExports.useRef(null);
  const loadTimeoutRef = reactExports.useRef(null);
  const {
    currentRoom,
    // We need to know if the global room changed (teleportation)
    exitRequested,
    clearExitRequest,
    exitRoom: contextExitRoom,
    enterRoom,
    pendingDoorClick,
    isTeleporting,
    isFastTeleport,
    signalRoomReady,
    teleportPhase
    // We need this to delay reset until curtain is closed
  } = useScene();
  const { unlockAchievement } = useAchievements();
  const { globalVolume, isMuted } = useAudio();
  const hoverAudioRef = reactExports.useRef();
  const openAudioRef = reactExports.useRef();
  const closeAudioRef = reactExports.useRef();
  const doorId = reactExports.useMemo(() => {
    if (roomId) return roomId;
    if (label === "THE GALLERY") return "gallery";
    if (label === "THE STUDIO") return "studio";
    if (label === "THE ABOUT") return "about";
    if (label === "LET'S CONNECT") return "contact";
    return null;
  }, [label, roomId]);
  reactExports.useEffect(() => {
    const isSegment0 = segmentIndex === 0;
    if (pendingDoorClick && pendingDoorClick === doorId && isSegment0 && !isOpen && !isAnimating) {
      handleClick({ stopPropagation: () => {
      }, isTeleport: true });
    }
  }, [pendingDoorClick, doorId, segmentIndex, isOpen, isAnimating]);
  reactExports.useEffect(() => {
    if (isTeleporting && teleportPhase === "teleporting" && isInsideRoom && currentRoom === doorId) {
      setIsOpen(false);
      setIsInsideRoom(false);
      setIsAnimating(false);
      setShouldRenderRoom(false);
      setIsTiltLocked(false);
      setRoomReady(false);
      roomReadyRef.current = false;
      if (doorRef.current) doorRef.current.rotation.y = 0;
      if (handleRef.current) handleRef.current.rotation.z = 0;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    }
  }, [isTeleporting, teleportPhase, isInsideRoom, currentRoom, doorId, label, setCameraOverride]);
  const savedCameraState = reactExports.useRef({ x: 0, y: 0, z: 0, rotationX: 0, rotationY: 0, rotationZ: 0 });
  const doorAlignedState = reactExports.useRef({ x: 0, y: 0, z: 0, rotationY: 0 });
  const roomEntryState = reactExports.useRef({ x: 0, y: 0, z: 0, rotationY: 0 });
  const currentTilt = reactExports.useRef(0);
  const originalWallTexture = useTexture("./textures/corridor/wall_texture.webp");
  const wallTexture = reactExports.useMemo(() => {
    const tex = originalWallTexture.clone();
    tex.needsUpdate = true;
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.repeat.set(0.5, 0.5);
    tex.offset.set(0.5, 0.5);
    return tex;
  }, [originalWallTexture]);
  const doorTexturePath = DOOR_TEXTURES[label] || DOOR_TEXTURES["THE GALLERY"];
  const doorTexture = useTexture(doorTexturePath);
  const isTouch = isTouchDevice();
  const dummyTex = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const doorPaintedTexturePath = DOOR_PAINTED_TEXTURES[label] || DOOR_PAINTED_TEXTURES["THE GALLERY"];
  const doorPaintedTexture = useTexture(isTouch ? dummyTex : doorPaintedTexturePath);
  const frameTexture = useTexture("./textures/corridor/doors/ramkasingledoors.webp");
  const handleTexture = useTexture("./textures/corridor/doors/klamkadodrzwi.webp");
  const handlePaintedTexture = useTexture(isTouch ? dummyTex : "./textures/corridor/doors/klamkadodrzwi_painted.webp");
  const doorBackTexture = useTexture("./textures/corridor/doors/backsingledoors.webp");
  const arrowTexture = useTexture("./textures/corridor/strzalka.webp");
  const baseboardTexture = useTexture("./textures/corridor/texturadoprogow.webp");
  baseboardTexture.wrapS = baseboardTexture.wrapT = RepeatWrapping;
  baseboardTexture.colorSpace = SRGBColorSpace;
  const doorBoardWidth = (WALL_LENGTH - 1.1) / 2;
  const NATURAL_TILE_W2 = 1582 / 94 * 0.15;
  const doorBbTexLeft = reactExports.useMemo(() => {
    const tex = baseboardTexture.clone();
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.rotation = 0;
    tex.offset.set(0, 0);
    tex.needsUpdate = true;
    tex.repeat.set(doorBoardWidth / NATURAL_TILE_W2, 1);
    return tex;
  }, [baseboardTexture]);
  const doorBbTexRight = reactExports.useMemo(() => {
    const tex = baseboardTexture.clone();
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.rotation = 0;
    tex.offset.set(0, 0);
    tex.needsUpdate = true;
    tex.repeat.set(doorBoardWidth / NATURAL_TILE_W2, 1);
    return tex;
  }, [baseboardTexture]);
  const doorRatio = label === "THE STUDIO" ? 0.388 : 0.376;
  const doorHeight = 2.5;
  const doorWidth = doorHeight * doorRatio * 1.12;
  const frameHeight = 2.5;
  const frameWidth = frameHeight * 0.5;
  const holeWidth = doorWidth - 0.03;
  const holeHeight = doorHeight - 0.1;
  const holeOffsetY = -0.55;
  const wallWithHoleGeometry = reactExports.useMemo(() => {
    const wallShape = new Shape();
    const halfW = WALL_LENGTH / 2;
    const halfH = CORRIDOR_HEIGHT / 2;
    wallShape.moveTo(-halfW, -halfH);
    wallShape.lineTo(halfW, -halfH);
    wallShape.lineTo(halfW, halfH);
    wallShape.lineTo(-halfW, halfH);
    wallShape.lineTo(-halfW, -halfH);
    const holePath = new Path();
    const holeHalfW = holeWidth / 2;
    const holeHalfH = holeHeight / 2;
    const holeY = holeOffsetY;
    holePath.moveTo(-holeHalfW, holeY - holeHalfH);
    holePath.lineTo(holeHalfW, holeY - holeHalfH);
    holePath.lineTo(holeHalfW, holeY + holeHalfH);
    holePath.lineTo(-holeHalfW, holeY + holeHalfH);
    holePath.lineTo(-holeHalfW, holeY + holeHalfH);
    holePath.lineTo(-holeHalfW, holeY - holeHalfH);
    wallShape.holes.push(holePath);
    return new ShapeGeometry(wallShape);
  }, [holeWidth, holeHeight, holeOffsetY]);
  const BASE_ROTATION = Math.PI / 2;
  const BASE_TILT = 0.02;
  const MAX_TILT = BASE_WALL_ANGLE + 0.1;
  const TILT_START = 15;
  const TILT_PEAK = 3;
  const pivotX = side === "left" ? -WALL_X_OUTER$1 : WALL_X_OUTER$1;
  const wallOffsetX = side === "left" ? WALL_LENGTH / 2 : -WALL_LENGTH / 2;
  const compileFramesRef = reactExports.useRef(0);
  useFrame(() => {
    if (compileFramesRef.current < 2) {
      compileFramesRef.current++;
      if (compileFramesRef.current === 2) {
        if (!isHovered && !isOpen) {
          if (doorPaintedRef.current) doorPaintedRef.current.visible = false;
          if (handlePaintedRef.current) handlePaintedRef.current.visible = false;
        }
      }
    }
    if (!groupRef.current) return;
    let targetTilt = BASE_TILT;
    if (isTiltLocked) {
      targetTilt = MAX_TILT;
    } else {
      const distance = Math.abs(camera.position.z - position[2]);
      isNearRef.current = distance < 8;
      if (distance < TILT_START && distance > TILT_PEAK) {
        const t = (TILT_START - distance) / (TILT_START - TILT_PEAK);
        const easedT = t * (2 - t);
        targetTilt = BASE_TILT + (MAX_TILT - BASE_TILT) * easedT;
      } else if (distance <= TILT_PEAK) {
        targetTilt = MAX_TILT;
      }
    }
    currentTilt.current = MathUtils.lerp(currentTilt.current, targetTilt, 0.06);
    const baseDir = side === "left" ? 1 : -1;
    const tiltDir = side === "left" ? -1 : 1;
    const currentRotation = BASE_ROTATION * baseDir + currentTilt.current * tiltDir;
    groupRef.current.rotation.y = currentRotation;
    const absSinAngle = Math.abs(Math.sin(currentRotation));
    let exactScale = 1;
    if (absSinAngle > 0.1) {
      exactScale = (DOOR_Z_SPAN$1 - 0.01) / (WALL_LENGTH * absSinAngle);
    }
    const currentScale = MathUtils.clamp(exactScale, 0.8, 1.1);
    groupRef.current.scale.set(currentScale, 1, 1);
  });
  reactExports.useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (loadTimeoutRef.current) clearTimeout(loadTimeoutRef.current);
    };
  }, []);
  const handleClick = reactExports.useCallback((e) => {
    e?.stopPropagation?.();
    const isTeleport = e?.isTeleport || false;
    if (isAnimating) return;
    if (isOpen) {
      closeDoor();
      return;
    }
    document.body.style.cursor = "auto";
    setIsAnimating(true);
    setCameraOverride?.(true);
    setIsTiltLocked(true);
    savedCameraState.current = {
      x: camera.position.x,
      y: camera.position.y,
      z: camera.position.z,
      rotationX: camera.rotation.x,
      rotationY: camera.rotation.y,
      rotationZ: camera.rotation.z
    };
    if (e && e.isTeleport) {
      const corridorGlanceY = side === "left" ? 0.15 : -0.15;
      savedCameraState.current = {
        x: 0,
        y: 0.2,
        // Correct height matching useInfiniteCamera
        z: position[2] + 4,
        // 4 meters back from the door Z
        rotationX: 0,
        rotationY: corridorGlanceY,
        // Natural corridor glance, not intense door stare
        rotationZ: 0
      };
    }
    const useFastMode = isTeleport && isFastTeleport;
    const alignDuration = useFastMode ? 0.01 : 1;
    const doorWorldPos = new Vector3();
    groupRef.current.getWorldPosition(doorWorldPos);
    const cameraTargetZ = doorWorldPos.z;
    const cameraTargetX = side === "left" ? DOOR_ALIGN_X : -DOOR_ALIGN_X;
    let parentRotationY = 0;
    if (camera.parent) {
      const parentWorldQuat = new Quaternion();
      camera.parent.getWorldQuaternion(parentWorldQuat);
      const parentEuler = new Euler().setFromQuaternion(parentWorldQuat, "YXZ");
      parentRotationY = parentEuler.y;
    }
    const worldTargetRotationY = side === "left" ? DOOR_LOOK_ANGLE : -DOOR_LOOK_ANGLE;
    const targetRotationY = worldTargetRotationY - parentRotationY;
    const startRotationY = camera.rotation.y;
    const rotationProxy = { y: startRotationY };
    gsapWithCSS.to(camera.position, {
      x: cameraTargetX,
      z: cameraTargetZ,
      duration: alignDuration,
      ease: useFastMode ? "none" : "power2.inOut"
    });
    gsapWithCSS.to(rotationProxy, {
      y: targetRotationY,
      duration: alignDuration,
      ease: useFastMode ? "none" : "power2.inOut",
      onUpdate: () => {
        camera.rotation.y = rotationProxy.y;
      },
      onComplete: () => {
        doorAlignedState.current = {
          x: camera.position.x,
          y: camera.position.y,
          z: camera.position.z,
          rotationY: camera.rotation.y
        };
        setShouldRenderRoom(true);
        loadTimeoutRef.current = setTimeout(() => {
          if (!roomReadyRef.current) {
            console.warn(`[DoorSection ${label}] Room load timeout - forcing open`);
            roomReadyRef.current = true;
            setRoomReady(true);
            openDoor(useFastMode);
          }
        }, 8e3);
      }
    });
  }, [camera, side, isOpen, isAnimating, setCameraOverride, isFastTeleport]);
  const openDoor = reactExports.useCallback((fastMode = false) => {
    if (!doorRef.current) return;
    setIsOpen(true);
    const openAngle = side === "left" ? Math.PI * 0.6 : -Math.PI * 0.6;
    if (!fastMode && openAudioRef.current) {
      const vol = isMuted ? 0 : DOOR_AUDIO_SETTINGS.openVolume * globalVolume;
      openAudioRef.current.setVolume(vol);
      if (openAudioRef.current.isPlaying) openAudioRef.current.stop();
      openAudioRef.current.play();
    }
    const handleDuration = fastMode ? 0.01 : 0.15;
    const doorDuration = fastMode ? 0.01 : 0.7;
    const flyDuration = fastMode ? 0.01 : 1.5;
    if (handleRef.current) {
      gsapWithCSS.to(handleRef.current.rotation, {
        z: side === "left" ? 0.4 : -0.4,
        duration: handleDuration,
        ease: fastMode ? "none" : "power2.out"
      });
    }
    gsapWithCSS.to(doorRef.current.rotation, {
      y: openAngle,
      duration: doorDuration,
      ease: fastMode ? "none" : "power2.out",
      onComplete: () => {
        const direction = new Vector3();
        camera.getWorldDirection(direction);
        const flyDistance = enterDistance;
        const targetX = camera.position.x + direction.x * flyDistance;
        const targetZ = camera.position.z + direction.z * flyDistance;
        gsapWithCSS.to(camera.position, {
          x: targetX,
          z: targetZ,
          duration: flyDuration,
          ease: fastMode ? "none" : "power2.inOut",
          onComplete: () => {
            roomEntryState.current = {
              x: camera.position.x,
              y: camera.position.y,
              z: camera.position.z,
              rotationY: camera.rotation.y
            };
            setIsAnimating(false);
            setIsInsideRoom(true);
            setTimeout(() => {
              enterRoom(doorId);
              onEnter?.();
              if (fastMode) {
                signalRoomReady();
              }
            }, 250);
          }
        });
      }
    });
  }, [side, onEnter, camera, enterRoom, doorId, signalRoomReady]);
  const roomReadyRef = reactExports.useRef(false);
  const handleRoomReady = reactExports.useCallback(() => {
    if (roomReadyRef.current) return;
    if (loadTimeoutRef.current) clearTimeout(loadTimeoutRef.current);
    roomReadyRef.current = true;
    setRoomReady(true);
    openDoor(isFastTeleport);
  }, [openDoor, isFastTeleport]);
  const exitRoom = reactExports.useCallback(() => {
    if (!isInsideRoom || isAnimating) return;
    setIsAnimating(true);
    const saved = savedCameraState.current;
    const aligned = doorAlignedState.current;
    const startRotation = {
      x: camera.rotation.x,
      y: camera.rotation.y,
      z: camera.rotation.z
    };
    const step1RotationProxy = { ...startRotation };
    gsapWithCSS.to(camera.position, {
      x: aligned.x,
      y: aligned.y,
      z: aligned.z,
      duration: 1.5,
      ease: "power2.inOut"
    });
    gsapWithCSS.to(step1RotationProxy, {
      x: 0,
      // Level pitch
      y: aligned.rotationY,
      // Face door
      z: 0,
      // Level bank
      duration: 1.5,
      ease: "power2.inOut",
      onUpdate: () => {
        camera.rotation.set(step1RotationProxy.x, step1RotationProxy.y, step1RotationProxy.z);
      },
      onComplete: () => {
        gsapWithCSS.to(camera.position, {
          x: saved.x,
          y: saved.y,
          z: saved.z,
          duration: 1,
          ease: "power2.inOut"
        });
        const step2RotationProxy = {
          x: camera.rotation.x,
          y: camera.rotation.y,
          z: camera.rotation.z
        };
        gsapWithCSS.to(step2RotationProxy, {
          x: saved.rotationX,
          y: saved.rotationY,
          z: saved.rotationZ,
          duration: 1,
          ease: "power2.inOut",
          onUpdate: () => {
            camera.rotation.set(step2RotationProxy.x, step2RotationProxy.y, step2RotationProxy.z);
          },
          onComplete: () => {
            camera.rotation.set(saved.rotationX, saved.rotationY, saved.rotationZ);
            requestAnimationFrame(() => {
              closeDoor(() => {
                setIsInsideRoom(false);
                setIsAnimating(false);
                setIsTiltLocked(false);
                setRoomReady(false);
                roomReadyRef.current = false;
                setShouldRenderRoom(false);
                contextExitRoom();
                setCameraOverride?.(false);
              });
            });
          }
        });
      }
    });
  }, [isInsideRoom, isAnimating, camera, setCameraOverride, contextExitRoom]);
  reactExports.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isInsideRoom && !isAnimating) {
        exitRoom();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInsideRoom, isAnimating, exitRoom]);
  reactExports.useEffect(() => {
    if (exitRequested && isInsideRoom && !isAnimating) {
      exitRoom();
    }
  }, [exitRequested, isInsideRoom, isAnimating, exitRoom]);
  const closeDoor = reactExports.useCallback((onDoorClosed) => {
    if (!doorRef.current || !isOpen) return;
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (loadTimeoutRef.current) clearTimeout(loadTimeoutRef.current);
    setIsAnimating(true);
    if (closeAudioRef.current) {
      setTimeout(() => {
        const vol = isMuted ? 0 : DOOR_AUDIO_SETTINGS.closeVolume * globalVolume;
        if (closeAudioRef.current) {
          closeAudioRef.current.setVolume(vol);
          if (closeAudioRef.current.isPlaying) closeAudioRef.current.stop();
          closeAudioRef.current.play();
        }
      }, DOOR_AUDIO_SETTINGS.closeDelay * 1e3);
    }
    if (handleRef.current) {
      gsapWithCSS.to(handleRef.current.rotation, {
        z: 0,
        duration: 0.2,
        ease: "power2.out"
      });
    }
    if (doorMaterialRef.current) {
      gsapWithCSS.to(doorMaterialRef.current, {
        uProgress: 0,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleMaterialRef.current) {
      gsapWithCSS.to(handleMaterialRef.current, {
        uProgress: 0,
        duration: 0.6,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleHideDelayRef.current) handleHideDelayRef.current.kill();
    handleHideDelayRef.current = gsapWithCSS.delayedCall(0.65, () => {
      if (handlePaintedRef.current) handlePaintedRef.current.visible = false;
      if (doorPaintedRef.current) doorPaintedRef.current.visible = false;
    });
    gsapWithCSS.to(doorRef.current.rotation, {
      y: 0,
      duration: 0.6,
      ease: "power2.in",
      onComplete: () => {
        setIsOpen(false);
        setIsAnimating(false);
        onDoorClosed?.();
      }
    });
  }, [isOpen]);
  const handlePointerEnter = () => {
    if (isOpen || isAnimating) return;
    setIsHovered(true);
    document.body.style.cursor = "pointer";
    if (hoverAudioRef.current && !isHovered) {
      const vol = isMuted ? 0 : DOOR_AUDIO_SETTINGS.hoverVolume * globalVolume;
      hoverAudioRef.current.setVolume(vol);
      if (hoverAudioRef.current.isPlaying) hoverAudioRef.current.stop();
      if (hoverAudioRef.current.context.state === "running") {
        hoverAudioRef.current.play();
      }
    }
    if (doorRef.current) {
      gsapWithCSS.to(doorRef.current.rotation, {
        y: side === "left" ? 0.15 : -0.15,
        duration: 0.3,
        ease: "power2.out"
      });
    }
    if (handleRef.current) {
      gsapWithCSS.to(handleRef.current.rotation, {
        z: side === "left" ? 0.1 : -0.1,
        duration: 0.2,
        ease: "power2.out"
      });
    }
    if (doorMaterialRef.current) {
      gsapWithCSS.to(doorMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleMaterialRef.current) {
      gsapWithCSS.to(handleMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleHideDelayRef.current) handleHideDelayRef.current.kill();
    if (handlePaintedRef.current) handlePaintedRef.current.visible = true;
    if (doorPaintedRef.current) doorPaintedRef.current.visible = true;
  };
  const handlePointerLeave = () => {
    if (isOpen || isAnimating) return;
    setIsHovered(false);
    document.body.style.cursor = "auto";
    if (hoverAudioRef.current && hoverAudioRef.current.isPlaying) {
      hoverAudioRef.current.stop();
    }
    if (doorRef.current) {
      gsapWithCSS.to(doorRef.current.rotation, {
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    }
    if (handleRef.current) {
      gsapWithCSS.to(handleRef.current.rotation, {
        z: 0,
        duration: 0.2,
        ease: "power2.out"
      });
    }
    if (doorMaterialRef.current) {
      gsapWithCSS.to(doorMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleMaterialRef.current) {
      gsapWithCSS.to(handleMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    handleHideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
      if (handlePaintedRef.current) handlePaintedRef.current.visible = false;
      if (doorPaintedRef.current) doorPaintedRef.current.visible = false;
    });
  };
  const doorPivotX = side === "left" ? -doorWidth / 2 : doorWidth / 2;
  const doorMeshX = side === "left" ? doorWidth / 2 : -doorWidth / 2;
  const signTextureUrl = "./textures/corridor/pustatabliczka.webp";
  const signTexture = useTexture(signTextureUrl);
  return (
    // Outer group at pivot position (outer edge of wall)
    /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [pivotX, position[1], position[2]], children: /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("mesh", { position: [wallOffsetX, 0, 0], geometry: wallWithHoleGeometry, children: /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: wallTexture, roughness: 1, metalness: 0, side: DoubleSide }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [wallOffsetX - 1.1, 0, 0.02],
          rotation: [0, 0, 0],
          scale: [0.5, 0.5, 1],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1, 0.5] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: arrowTexture,
                transparent: true,
                alphaTest: 0.1,
                side: DoubleSide,
                roughness: 0.8
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [wallOffsetX + 1.1, -0.3, 0.02],
          rotation: [0, 0, 0],
          scale: [-0.5, 0.5, 1],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1, 0.5] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: arrowTexture,
                transparent: true,
                alphaTest: 0.1,
                side: DoubleSide,
                roughness: 0.8
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [wallOffsetX - 1.4, -CORRIDOR_HEIGHT / 2 + 0.075, 0.02], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorBoardWidth, 0.15] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBbTexLeft,
            roughness: 0.8,
            side: DoubleSide
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [wallOffsetX + 1.4, -CORRIDOR_HEIGHT / 2 + 0.075, 0.02], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorBoardWidth, 0.15] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBbTexRight,
            roughness: 0.8,
            side: DoubleSide
          }
        )
      ] }),
      (() => {
        const THRESH_W = 1.1;
        const THRESH_D = 0.15;
        const threshTex = baseboardTexture.clone();
        threshTex.needsUpdate = true;
        threshTex.wrapS = threshTex.wrapT = RepeatWrapping;
        threshTex.rotation = 0;
        threshTex.offset.set(0, 0);
        threshTex.repeat.set(THRESH_W / NATURAL_TILE_W2, 1);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "mesh",
          {
            position: [wallOffsetX, -CORRIDOR_HEIGHT / 2 + 5e-3, 0.02],
            rotation: [-Math.PI / 2, 0, 0],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [THRESH_W, THRESH_D] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "meshBasicMaterial",
                {
                  color: "#e0e0e0",
                  map: threshTex,
                  roughness: 0.9,
                  metalness: 0,
                  side: DoubleSide
                }
              )
            ]
          }
        );
      })(),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [wallOffsetX, -0.4, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, doorHeight / 2 + 0.45, 0.08], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.3, 0.65] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: signTexture,
                transparent: true,
                alphaTest: 0.1,
                roughness: 0.8
              }
            )
          ] }),
          label === "THE GALLERY" && /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, 0.01], children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Text2,
              {
                font: "./fonts/CabinSketch-Bold.sub.ttf",
                fontSize: 0.215,
                color: "#111111",
                anchorX: "center",
                anchorY: "bottom",
                position: [0, -0.02, 0],
                children: "THE"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Text2,
              {
                font: "./fonts/CabinSketch-Bold.sub.ttf",
                fontSize: 0.215,
                color: "#111111",
                anchorX: "center",
                anchorY: "top",
                position: [0, 0.02, 0],
                children: "GALLERY"
              }
            )
          ] }),
          label === "THE STUDIO" && /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, 0.01], children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Text2,
              {
                font: "./fonts/CabinSketch-Bold.sub.ttf",
                fontSize: 0.215,
                color: "#111111",
                anchorX: "center",
                anchorY: "bottom",
                position: [0, -0.02, 0],
                children: "THE"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Text2,
              {
                font: "./fonts/CabinSketch-Bold.sub.ttf",
                fontSize: 0.215,
                color: "#111111",
                anchorX: "center",
                anchorY: "top",
                position: [0, 0.03, 0],
                children: "STUDIO"
              }
            )
          ] }),
          label === "THE ABOUT" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Text2,
            {
              font: "./fonts/CabinSketch-Bold.sub.ttf",
              fontSize: 0.26,
              color: "#111111",
              anchorX: "center",
              anchorY: "middle",
              position: [0, 0, 0.01],
              children: "ABOUT"
            }
          ),
          label === "LET'S CONNECT" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Text2,
            {
              font: "./fonts/CabinSketch-Bold.sub.ttf",
              fontSize: 0.215,
              color: "#111111",
              anchorX: "center",
              anchorY: "middle",
              position: [0, 0, 0.01],
              children: "CONTACT"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, -0.1, 0.04], scale: [side === "right" ? -1 : 1, 1, 1], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frameWidth, frameHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: frameTexture,
              transparent: true,
              alphaTest: 0.1,
              roughness: 0.9
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          RoomInterior,
          {
            label,
            showRoom: shouldRenderRoom,
            onReady: handleRoomReady,
            isExiting: isInsideRoom && isAnimating
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: doorRef, position: [doorPivotX, 0, 0.01], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [doorMeshX, -0.2, 5e-3],
              onClick: handleClick,
              onPointerEnter: handlePointerEnter,
              onPointerLeave: handlePointerLeave,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", transparent: true, opacity: 0, depthWrite: false })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              ref: doorPaintedRef,
              position: [doorMeshX, -0.2, -1e-3],
              scale: [side === "right" && label !== "THE STUDIO" ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: doorPaintedTexture,
                    transparent: true,
                    alphaTest: 0.5,
                    roughness: 0.8
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [doorMeshX, -0.2, 0],
              scale: [side === "right" && label !== "THE STUDIO" ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "revealMaterial",
                  {
                    color: "#e0e0e0",
                    ref: doorMaterialRef,
                    map: doorTexture,
                    transparent: true,
                    alphaTest: 0.1,
                    roughness: 0.8,
                    uProgress: 0
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "mesh",
            {
              position: [doorMeshX, -0.2, -0.01],
              rotation: [0, Math.PI, 0],
              scale: [side === "right" ? -1 : 1, 1, 1],
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "meshBasicMaterial",
                  {
                    color: "#e0e0e0",
                    map: doorBackTexture,
                    transparent: true,
                    alphaTest: 0.1,
                    roughness: 0.8,
                    side: DoubleSide
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: handleRef, position: [doorMeshX + (side === "left" ? 0.45 : -0.45), -0.29, 0.03], children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: handlePaintedRef, position: [side === "left" ? -0.5 : 0.5, 0.14, -1e-3], scale: [side === "right" ? -1 : 1, 1, 1], children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "meshBasicMaterial",
                {
                  color: "#e0e0e0",
                  map: handlePaintedTexture,
                  transparent: true,
                  alphaTest: 0.5,
                  depthWrite: false
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [side === "left" ? -0.5 : 0.5, 0.14, 0], scale: [side === "right" ? -1 : 1, 1, 1], children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "revealMaterial",
                {
                  color: "#e0e0e0",
                  ref: handleMaterialRef,
                  map: handleTexture,
                  transparent: true,
                  alphaTest: 0.1,
                  depthWrite: false,
                  uProgress: 0
                }
              )
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PositionalAudio,
        {
          ref: hoverAudioRef,
          url: "./sounds/uchyleniedrzwi.mp3",
          distanceModel: "exponential",
          rolloffFactor: DOOR_AUDIO_SETTINGS.rolloff,
          refDistance: DOOR_AUDIO_SETTINGS.distance,
          loop: false
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PositionalAudio,
        {
          ref: openAudioRef,
          url: "./sounds/otwarciedrzwi.mp3",
          distanceModel: "exponential",
          rolloffFactor: DOOR_AUDIO_SETTINGS.rolloff,
          refDistance: DOOR_AUDIO_SETTINGS.distance,
          loop: false
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PositionalAudio,
        {
          ref: closeAudioRef,
          url: "./sounds/zamknieciedrzwi.mp3",
          distanceModel: "exponential",
          rolloffFactor: DOOR_AUDIO_SETTINGS.rolloff,
          refDistance: DOOR_AUDIO_SETTINGS.distance,
          loop: false
        }
      )
    ] }) })
  );
};
const SEGMENT_DOOR_AUDIO_SETTINGS = {
  openVolume: 0.15,
  // Volume for "otwarciedrzwi"
  closeVolume: 0.15,
  // Volume for "zamknieciedrzwi"
  distance: 4,
  // Reference distance for spatial audio
  rolloff: 2,
  // Dropoff factor
  closeDelay: 0.5
  // Seconds to wait before playing close sound
};
const SegmentDoors = ({
  position = [0, 0, 0],
  corridorHeight = 3.5,
  corridorWidth = 7
}) => {
  const leftDoorRef = reactExports.useRef();
  const rightDoorRef = reactExports.useRef();
  const leftHandleRef = reactExports.useRef();
  const rightHandleRef = reactExports.useRef();
  const isOpenRef = reactExports.useRef(false);
  const openAudioRef = reactExports.useRef();
  const closeAudioRef = reactExports.useRef();
  const closeAudioTimeoutRef = reactExports.useRef(null);
  const { camera } = useThree();
  const { globalVolume, isMuted } = useAudio();
  const frameTexture = useTexture("./textures/corridor/doors/frame_sketch.webp");
  const doorLeftTexture = useTexture("./textures/corridor/doors/doorrleft.webp");
  const doorRightTexture = useTexture("./textures/corridor/doors/dorright.webp");
  const handleLeftTexture = useTexture("./textures/corridor/doors/handle_left_sketch.webp");
  const handleRightTexture = useTexture("./textures/corridor/doors/handle_right_sketch.webp");
  const doorBackTexture = useTexture("./textures/corridor/doors/door_back.webp");
  const edgeTexture = useTexture("./textures/corridor/doors/pien.webp");
  const wallTexture = useTexture("./textures/corridor/wall_texture.webp");
  wallTexture.wrapS = wallTexture.wrapT = RepeatWrapping;
  const baseboardTexSrc = useTexture("./textures/corridor/texturadoprogow.webp");
  const NATURAL_TILE_W2 = 1582 / 94 * 0.15;
  const doorHeight = 2.4;
  const doorWidth = doorHeight * 0.391;
  const doorOpeningWidth = doorWidth * 2;
  const wallThickness = 0.12;
  const frameWidth = doorOpeningWidth + 0.16;
  const frameHeight = frameWidth * (1 / 0.818);
  const floorY = -corridorHeight / 2;
  const doorBottomY = floorY;
  const doorCenterY = doorBottomY + doorHeight / 2;
  const frameCenterY = doorBottomY + frameHeight / 2;
  const wallCenterY = floorY + corridorHeight / 2;
  const topWallHeight = corridorHeight - doorHeight;
  const topWallCenterY = doorBottomY + doorHeight + topWallHeight / 2;
  const sideWallWidth = (corridorWidth - doorOpeningWidth) / 2;
  const openDistance = 12;
  const closeDistance = 18;
  useFrame(() => {
    if (!leftDoorRef.current || !rightDoorRef.current) return;
    const distanceZ = Math.abs(camera.position.z - position[2]);
    const distanceX = Math.abs(camera.position.x - position[0]);
    if (distanceZ < openDistance && distanceX < 0.8 && !isOpenRef.current) {
      isOpenRef.current = true;
      if (closeAudioTimeoutRef.current) clearTimeout(closeAudioTimeoutRef.current);
      if (openAudioRef.current) {
        const vol = isMuted ? 0 : SEGMENT_DOOR_AUDIO_SETTINGS.openVolume * globalVolume;
        openAudioRef.current.setVolume(vol);
        if (openAudioRef.current.isPlaying) openAudioRef.current.stop();
        openAudioRef.current.play();
      }
      if (leftHandleRef.current) {
        gsapWithCSS.to(leftHandleRef.current.rotation, { z: 0.4, duration: 0.15, ease: "power2.out" });
      }
      if (rightHandleRef.current) {
        gsapWithCSS.to(rightHandleRef.current.rotation, { z: -0.4, duration: 0.15, ease: "power2.out" });
      }
      gsapWithCSS.to(leftDoorRef.current.rotation, { y: -Math.PI * 0.55, duration: 0.9, ease: "power2.out", delay: 0.1 });
      gsapWithCSS.to(rightDoorRef.current.rotation, { y: Math.PI * 0.55, duration: 0.9, ease: "power2.out", delay: 0.1 });
    }
    if ((distanceZ > closeDistance || distanceX > 1.5) && isOpenRef.current) {
      isOpenRef.current = false;
      if (closeAudioRef.current) {
        closeAudioTimeoutRef.current = setTimeout(() => {
          const vol = isMuted ? 0 : SEGMENT_DOOR_AUDIO_SETTINGS.closeVolume * globalVolume;
          if (closeAudioRef.current) {
            closeAudioRef.current.setVolume(vol);
            if (closeAudioRef.current.isPlaying) closeAudioRef.current.stop();
            closeAudioRef.current.play();
          }
        }, SEGMENT_DOOR_AUDIO_SETTINGS.closeDelay * 1e3);
      }
      gsapWithCSS.to(leftDoorRef.current.rotation, { y: 0, duration: 0.7, ease: "power2.in" });
      gsapWithCSS.to(rightDoorRef.current.rotation, { y: 0, duration: 0.7, ease: "power2.in" });
      if (leftHandleRef.current) {
        gsapWithCSS.to(leftHandleRef.current.rotation, { z: 0, duration: 0.2, ease: "power2.out", delay: 0.5 });
      }
      if (rightHandleRef.current) {
        gsapWithCSS.to(rightHandleRef.current.rotation, { z: 0, duration: 0.2, ease: "power2.out", delay: 0.5 });
      }
    }
  });
  const whileTrueTexture = useTexture("./textures/corridor/decorations/while_true_loop.webp");
  const coffeeTexture = useTexture("./textures/corridor/decorations/coffee_debug.webp");
  const ideaTexture = useTexture("./textures/corridor/decorations/idea_process.webp");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [position[0], 0, position[2]], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-(doorOpeningWidth / 2 + sideWallWidth / 2), wallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [sideWallWidth, corridorHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: wallTexture, roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [-(doorOpeningWidth / 2 + sideWallWidth / 2), wallCenterY, 0.07],
        rotation: [0, 0, 0.05],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.2, 1.2 / 0.402] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: ideaTexture,
              transparent: true,
              roughness: 0.9,
              alphaTest: 0.1
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorOpeningWidth / 2 + sideWallWidth / 2, wallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [sideWallWidth, corridorHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: wallTexture, roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [doorOpeningWidth / 2 + sideWallWidth / 2, wallCenterY, 0.08],
        rotation: [0, 0, -0.05],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [2.2, 2.2 / 1.833] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: coffeeTexture,
              transparent: true,
              roughness: 0.9,
              alphaTest: 0.1
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, topWallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorOpeningWidth, topWallHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: wallTexture, roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, topWallCenterY, 0.07], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.4, 1.4 / 1.833] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: whileTrueTexture,
          transparent: true,
          roughness: 0.9,
          alphaTest: 0.1
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, frameCenterY, 0.09], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frameWidth, frameHeight] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: frameTexture,
          transparent: true,
          alphaTest: 0.1,
          roughness: 0.9,
          depthWrite: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: leftDoorRef, position: [-doorWidth, doorCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.06], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorWidth, doorHeight, 0.04] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: edgeTexture, roughness: 0.9 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.09], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorLeftTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.03], rotation: [0, Math.PI, 0], scale: [-1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBackTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8,
            side: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: leftHandleRef, position: [doorWidth / 2 + 0.357, -0.099, 0.1], children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.357, 0.099, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: handleLeftTexture,
            transparent: true,
            alphaTest: 0.5,
            depthWrite: false
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: rightDoorRef, position: [doorWidth, doorCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.06], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorWidth, doorHeight, 0.04] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: edgeTexture, roughness: 0.9 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.09], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorRightTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.03], rotation: [0, Math.PI, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBackTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: rightHandleRef, position: [-doorWidth / 2 - 0.357, -0.099, 0.1], children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0.357, 0.099, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: handleRightTexture,
            transparent: true,
            alphaTest: 0.5,
            depthWrite: false
          }
        )
      ] }) })
    ] }),
    (() => {
      const THRESHOLD_DEPTH = 0.15;
      const THRESHOLD_WIDTH = frameWidth + 0.1;
      const threshTex = baseboardTexSrc.clone();
      threshTex.needsUpdate = true;
      threshTex.wrapS = threshTex.wrapT = RepeatWrapping;
      threshTex.rotation = 0;
      threshTex.offset.set(0, 0);
      threshTex.repeat.set(THRESHOLD_WIDTH / NATURAL_TILE_W2, 1);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [0, floorY + 5e-3, 0],
          rotation: [-Math.PI / 2, 0, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [THRESHOLD_WIDTH, THRESHOLD_DEPTH] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: threshTex,
                roughness: 0.9,
                metalness: 0,
                side: DoubleSide
              }
            )
          ]
        }
      );
    })(),
    (() => {
      const bbTex = baseboardTexSrc.clone();
      bbTex.wrapS = bbTex.wrapT = RepeatWrapping;
      bbTex.rotation = 0;
      bbTex.offset.set(0, 0);
      bbTex.needsUpdate = true;
      bbTex.repeat.set(sideWallWidth / NATURAL_TILE_W2, 1);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-(doorOpeningWidth / 2 + sideWallWidth / 2), floorY + 0.075, wallThickness / 2 + 0.01], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [sideWallWidth, 0.15] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: bbTex, roughness: 0.8, side: DoubleSide })
      ] });
    })(),
    (() => {
      const bbTex = baseboardTexSrc.clone();
      bbTex.wrapS = bbTex.wrapT = RepeatWrapping;
      bbTex.rotation = 0;
      bbTex.offset.set(0, 0);
      bbTex.needsUpdate = true;
      bbTex.repeat.set(sideWallWidth / NATURAL_TILE_W2, 1);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorOpeningWidth / 2 + sideWallWidth / 2, floorY + 0.075, wallThickness / 2 + 0.01], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [sideWallWidth, 0.15] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: bbTex, roughness: 0.8, side: DoubleSide })
      ] });
    })(),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: openAudioRef,
        url: "./sounds/otwarciedrzwi.mp3",
        distanceModel: "exponential",
        rolloffFactor: SEGMENT_DOOR_AUDIO_SETTINGS.rolloff,
        refDistance: SEGMENT_DOOR_AUDIO_SETTINGS.distance,
        loop: false
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PositionalAudio,
      {
        ref: closeAudioRef,
        url: "./sounds/zamknieciedrzwi.mp3",
        distanceModel: "exponential",
        rolloffFactor: SEGMENT_DOOR_AUDIO_SETTINGS.rolloff,
        refDistance: SEGMENT_DOOR_AUDIO_SETTINGS.distance,
        loop: false
      }
    )
  ] });
};
const Avatar = ({ position = [10, -20, 30] }) => {
  const meshRef = reactExports.useRef();
  const groupRef = reactExports.useRef();
  const [dimensions, setDimensions] = reactExports.useState({ width: 1.2, height: 2.4 });
  const { camera } = useThree();
  const dodgeX = reactExports.useRef(0);
  const targetDodgeX = reactExports.useRef(0);
  const worldPosVec = reactExports.useRef(new Vector3());
  const TOTAL_FRAMES = 9;
  const framePaths = Array.from({ length: TOTAL_FRAMES }, (_, i) => `/portfolio-3d/textures/corridor/avatar_anim/${i + 1}.webp`);
  const textures = useTexture(framePaths);
  const currentFrame = reactExports.useRef(0);
  const isReversing = reactExports.useRef(false);
  const frameTimer = reactExports.useRef(0);
  reactExports.useEffect(() => {
    textures.forEach((tex) => tex.colorSpace = SRGBColorSpace);
    if (textures[0] && textures[0].image) {
      const aspectRatio = textures[0].image.width / textures[0].image.height;
      const baseHeight = 2.3;
      setDimensions({
        width: baseHeight * aspectRatio,
        height: baseHeight
      });
    }
    if (meshRef.current && textures[currentFrame.current]) {
      meshRef.current.material.map = textures[currentFrame.current];
      meshRef.current.material.needsUpdate = true;
    }
  }, [textures]);
  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current) return;
    groupRef.current.getWorldPosition(worldPosVec.current);
    const distance = camera.position.z - worldPosVec.current.z;
    const DODGE_START = 3;
    const DODGE_PEAK = 0;
    const DODGE_END = -2;
    const DODGE_AMOUNT = -1.5;
    if (distance > DODGE_PEAK && distance < DODGE_START) {
      const t = (DODGE_START - distance) / (DODGE_START - DODGE_PEAK);
      targetDodgeX.current = DODGE_AMOUNT * easeOutQuad$1(t);
    } else if (distance <= DODGE_PEAK && distance > DODGE_END) {
      const t = (distance - DODGE_END) / (DODGE_PEAK - DODGE_END);
      targetDodgeX.current = DODGE_AMOUNT * easeOutQuad$1(t);
    } else {
      targetDodgeX.current = 0;
    }
    dodgeX.current = MathUtils.lerp(dodgeX.current, targetDodgeX.current, 0.08);
    groupRef.current.position.x = position[0] + dodgeX.current;
    groupRef.current.position.y = position[1];
    const FPS = 20;
    const frameDuration = 1 / FPS;
    frameTimer.current += delta;
    if (frameTimer.current >= frameDuration) {
      frameTimer.current = 0;
      if (currentFrame.current >= TOTAL_FRAMES - 1) {
        isReversing.current = true;
      } else if (currentFrame.current <= 0) {
        isReversing.current = false;
      }
      if (isReversing.current) {
        currentFrame.current -= 1;
      } else {
        currentFrame.current += 1;
      }
      const safeIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, currentFrame.current));
      meshRef.current.material.map = textures[safeIndex];
      meshRef.current.material.needsUpdate = true;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: groupRef, position, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: meshRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [dimensions.width, dimensions.height] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "meshBasicMaterial",
      {
        color: "#ffffff",
        transparent: true,
        side: DoubleSide,
        depthWrite: false
      }
    )
  ] }) });
};
const easeOutQuad$1 = (t) => t * (2 - t);
const RUBIK_SCRIBBLE_URL = "./fonts/RubikScribble-Regular.sub.ttf";
const CABIN_SKETCH_URL$1 = "./fonts/CabinSketch-Regular.sub.ttf";
const HeroText = ({ position = [0, 0.3, 0] }) => {
  const groupRef = reactExports.useRef();
  const letterRefs = reactExports.useRef([]);
  const taglineRefs = reactExports.useRef([]);
  const { camera } = useThree();
  const [scale, setScale] = reactExports.useState(1);
  reactExports.useEffect(() => {
    const updateScale = () => {
      const width = window.innerWidth;
      const minWidth = 320;
      const maxWidth = 1200;
      const minScale = 0.65;
      const maxScale = 1;
      const clampedWidth = Math.max(minWidth, Math.min(maxWidth, width));
      const t = (clampedWidth - minWidth) / (maxWidth - minWidth);
      setScale(minScale + t * (maxScale - minScale));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);
  const splitAmount = reactExports.useRef(0);
  const targetSplit = reactExports.useRef(0);
  const floatY = reactExports.useRef(0);
  const worldPosVec = reactExports.useRef(new Vector3());
  const letters = reactExports.useMemo(() => [
    { char: "F", baseX: -0.95, splitDir: -1.6, delay: 0 },
    { char: "O", baseX: -0.32, splitDir: -0.6, delay: 0 },
    { char: "L", baseX: 0.32, splitDir: 0.6, delay: 0 },
    { char: "D", baseX: 0.95, splitDir: 1.8, delay: 0 }
  ], []);
  const taglineWords = reactExports.useMemo(() => [
    { text: "<", baseX: -0.68, splitDir: -1.5, delay: 0 },
    { text: "paper", baseX: -0.34, splitDir: -0.8, delay: 0 },
    { text: "workshop", baseX: 0.32, splitDir: 0.8, delay: 0 },
    { text: "/>", baseX: 0.76, splitDir: 1.5, delay: 0 }
  ], []);
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    groupRef.current.getWorldPosition(worldPosVec.current);
    const distance = camera.position.z - worldPosVec.current.z;
    const SPLIT_START = 3;
    const SPLIT_PEAK = 0;
    const SPLIT_END = -2;
    const SPLIT_AMOUNT = 0.9;
    if (distance > SPLIT_PEAK && distance < SPLIT_START) {
      const t = (SPLIT_START - distance) / (SPLIT_START - SPLIT_PEAK);
      targetSplit.current = SPLIT_AMOUNT * easeOutQuad(t);
    } else if (distance <= SPLIT_PEAK && distance > SPLIT_END) {
      const t = (distance - SPLIT_END) / (SPLIT_PEAK - SPLIT_END);
      targetSplit.current = SPLIT_AMOUNT * easeOutQuad(t);
    } else {
      targetSplit.current = 0;
    }
    splitAmount.current = MathUtils.lerp(splitAmount.current, targetSplit.current, 0.08);
    letterRefs.current.forEach((ref, i) => {
      if (ref) {
        if (ref.material) ref.material.opacity = 1;
        ref.scale.setScalar(1);
        const letter = letters[i];
        ref.position.x = letter.baseX + letter.splitDir * splitAmount.current;
        ref.position.y = 0.2 + Math.sin(time * 0.7 + i * 0.5) * 0.015;
        ref.rotation.z = Math.sin(time * 0.5 + i) * 0.02 * (1 + splitAmount.current);
      }
    });
    taglineRefs.current.forEach((ref, i) => {
      if (ref) {
        if (ref.material) ref.material.opacity = 1;
        const word = taglineWords[i];
        ref.position.x = word.baseX + word.splitDir * splitAmount.current * 0.6;
        ref.position.y = -0.45 + Math.sin(time * 0.6 + i * 0.3) * 8e-3;
      }
    });
    floatY.current = Math.sin(time * 0.5) * 0.02;
    groupRef.current.position.y = position[1] + floatY.current;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position, scale: [scale, scale, 1], children: [
    letters.map((letter, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: (el) => letterRefs.current[i] = el,
        position: [letter.baseX, 0.2, 0],
        fontSize: 0.82,
        font: RUBIK_SCRIBBLE_URL,
        color: "#ffffff",
        outlineWidth: 0.012,
        outlineColor: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        letterSpacing: 0,
        children: letter.char
      },
      letter.char
    )),
    taglineWords.map((word, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: (el) => taglineRefs.current[i] = el,
        position: [word.baseX, -0.55, 0.3],
        fontSize: 0.16,
        font: CABIN_SKETCH_URL$1,
        color: "#555555",
        anchorX: "center",
        anchorY: "middle",
        letterSpacing: 0.04,
        children: word.text
      },
      word.text
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmallStar, { position: [-1.2, 0.55, 0], scale: 0.07 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmallStar, { position: [1.25, 0.45, 0], scale: 0.05 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmallStar, { position: [-1, -0.6, 0], scale: 0.04 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SmallStar, { position: [1.1, -0.55, 0], scale: 0.035 })
  ] });
};
const easeOutQuad = (t) => t * (2 - t);
const SmallStar = ({ position, scale = 0.1 }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position, scale, children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { rotation: [0, 0, i * Math.PI / 4], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1, 0.12] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#333", transparent: true, opacity: 0.6, side: 2 })
  ] }, i)) });
};
const Doodles = () => {
  const groupRef = reactExports.useRef();
  const { tier } = usePerformance();
  const isLowTier = tier === "LOW";
  const textures = useTexture({
    paperBall: "./textures/corridor/decorations/paper_ball.webp",
    paperAirplane: "./textures/corridor/decorations/paper_airplane.webp",
    pencil: "./textures/corridor/decorations/pencil.webp",
    coffeeCup: "./textures/corridor/decorations/coffee_cup.webp"
  });
  Object.values(textures).forEach((tex) => {
    tex.colorSpace = SRGBColorSpace;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SketchElement,
      {
        texture: textures.paperAirplane,
        position: [0.5, 0.8, 0.3],
        scale: 0.55,
        rotationSpeed: 0.15,
        floatSpeed: 0.7,
        floatAmount: 0.04
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SketchElement,
      {
        texture: textures.paperBall,
        position: [-0.9, -0.7, 0.4],
        scale: 0.4,
        rotationSpeed: 0.4,
        floatSpeed: 0.5,
        floatAmount: 0.02
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SketchElement,
      {
        texture: textures.paperBall,
        position: [-1.3, 0.5, -0.2],
        scale: 0.3,
        rotationSpeed: -0.3,
        floatSpeed: 0.6,
        floatAmount: 0.03
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SketchElement,
      {
        texture: textures.pencil,
        position: [0.7, -0.8, 0.5],
        scale: 0.5,
        rotationSpeed: 0.1,
        floatSpeed: 0.4,
        floatAmount: 0.02,
        initialRotation: -0.4
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SketchElement,
      {
        texture: textures.coffeeCup,
        position: [1.2, 0.6, -0.1],
        scale: 0.35,
        rotationSpeed: 0.05,
        floatSpeed: 0.35,
        floatAmount: 0.025
      }
    ),
    !isLowTier && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStar, { position: [-1.5, 1.2, 0], scale: 0.1, speed: 0.4 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStar, { position: [1.6, 0.8, -0.5], scale: 0.08, speed: 0.5 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStar, { position: [-1.2, 0.1, 0.5], scale: 0.06, speed: 0.3 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedStar, { position: [1.3, 1.4, -1], scale: 0.07, speed: 0.6 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DoodleCircle, { position: [1.2, -0.2, 0.2], scale: 0.05 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(DoodleCircle, { position: [-1.3, 1, 0.3], scale: 0.04 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Squiggle, { position: [-1.6, 0.5, -0.3], rotation: 0.2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Squiggle, { position: [1.4, 0.3, 0.2], rotation: -0.3 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ThoughtBubble, { position: [0.9, 0.7, 0.5] })
    ] })
  ] });
};
const SketchElement = ({
  texture,
  position,
  scale = 0.3,
  rotationSpeed = 0.1,
  floatSpeed = 0.5,
  floatAmount = 0.03,
  initialRotation = 0
}) => {
  const ref = reactExports.useRef();
  const [dimensions, setDimensions] = reactExports.useState({ width: 1, height: 1 });
  reactExports.useEffect(() => {
    if (texture.image) {
      const aspectRatio = texture.image.width / texture.image.height;
      setDimensions({
        width: scale * aspectRatio,
        height: scale
      });
    }
  }, [texture, scale]);
  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(time * floatSpeed + position[0]) * floatAmount;
    ref.current.rotation.z = initialRotation + Math.sin(time * rotationSpeed) * 0.1;
    const pulse = 1 + Math.sin(time * 1.5 + position[0] * 2) * 0.03;
    ref.current.scale.setScalar(pulse);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0.01, -0.01, -0.01], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [dimensions.width, dimensions.height] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: texture,
          transparent: true,
          opacity: 0.15,
          side: DoubleSide,
          depthWrite: false,
          alphaTest: 0.5
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [dimensions.width, dimensions.height] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: texture,
          transparent: true,
          side: DoubleSide,
          depthWrite: false,
          alphaTest: 0.5
        }
      )
    ] })
  ] });
};
const AnimatedStar = ({ position, scale = 0.1, speed = 0.5 }) => {
  const ref = reactExports.useRef();
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.rotation.z = time * speed;
      ref.current.position.y = position[1] + Math.sin(time * 0.8 + position[0]) * 0.03;
      ref.current.scale.setScalar(scale * (1 + Math.sin(time * 2) * 0.15));
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref, position, scale, children: [0, 1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { rotation: [0, 0, i * Math.PI / 4], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1, 0.12] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#2a2a2a", transparent: true, opacity: 0.7, side: 2 })
  ] }, i)) });
};
const Squiggle = ({ position, rotation = 0 }) => {
  const ref = reactExports.useRef();
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.position.x = position[0] + Math.sin(time * 0.5) * 0.02;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref, position, rotation: [0, 0, rotation], children: [0, 1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [i * 0.07, Math.sin(i * 1.5) * 0.035, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("circleGeometry", { args: [0.015, 8] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#444", transparent: true, opacity: 0.5 })
  ] }, i)) });
};
const DoodleCircle = ({ position, scale = 0.08 }) => {
  const ref = reactExports.useRef();
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      const pulse = 1 + Math.sin(time * 2) * 0.1;
      ref.current.scale.setScalar(scale * pulse);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("ringGeometry", { args: [0.6, 1, 12] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#333", transparent: true, opacity: 0.4, side: 2 })
  ] });
};
const ThoughtBubble = ({ position }) => {
  const ref = reactExports.useRef();
  const contentRef = reactExports.useRef();
  useFrame((state) => {
    if (ref.current) {
      const time = state.clock.elapsedTime;
      ref.current.position.y = position[1] + Math.sin(time * 0.6) * 0.02;
    }
    if (contentRef.current) {
      const pulse = 0.8 + Math.sin(state.clock.elapsedTime * 3) * 0.2;
      contentRef.current.material.opacity = pulse;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref, position, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circleGeometry", { args: [0.12, 16] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#fff" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("ringGeometry", { args: [0.11, 0.13, 16] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#333" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.1, -0.1, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("circleGeometry", { args: [0.035, 8] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#fff" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.1, -0.1, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("ringGeometry", { args: [0.03, 0.04, 8] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#333" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: contentRef, position: [0, 0, 0.01], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.05, 0.06] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#111111", transparent: true, opacity: 0.9 })
    ] })
  ] });
};
const tempPos = new Vector3();
const tempRot = new Quaternion();
const tempScale = new Vector3();
const tempCamDir = new Vector3();
const tempEuler = new Euler();
const tempQuat = new Quaternion();
const CABIN_SKETCH_URL = "./fonts/CabinSketch-Regular.sub.ttf";
const PictureContent = ({ imagePath, imagePaintedPath, width, height, isPainted }) => {
  const texture = useTexture(imagePath);
  const paintedTexture = useTexture(imagePaintedPath || imagePath);
  const materialRef = reactExports.useRef();
  reactExports.useEffect(() => {
    if (!materialRef.current || !imagePaintedPath) return;
    if (isPainted) {
      gsapWithCSS.to(materialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    } else {
      gsapWithCSS.to(materialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
  }, [isPainted, imagePaintedPath]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, 0.01], children: [
    " ",
    imagePaintedPath && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, -1e-3], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: paintedTexture,
          transparent: true,
          alphaTest: 0.5,
          side: DoubleSide,
          roughness: 0.9
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [width, height] }),
      imagePaintedPath ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "revealMaterial",
        {
          color: "#e0e0e0",
          ref: materialRef,
          map: texture,
          transparent: true,
          alphaTest: 0.1,
          side: DoubleSide,
          roughness: 0.9,
          uProgress: 0
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: texture,
          transparent: true,
          alphaTest: 0.1,
          side: DoubleSide,
          roughness: 0.5
        }
      )
    ] })
  ] });
};
const InspectableFrame = ({ frame, wallX, frameTexture, framePaintedTexture, CABIN_SKETCH_URL: CABIN_SKETCH_URL2, setCameraOverride }) => {
  const { camera, viewport } = useThree();
  const groupRef = reactExports.useRef();
  const frameMaterialRef = reactExports.useRef();
  const framePaintedRef = reactExports.useRef();
  const compileFramesRef = reactExports.useRef(0);
  const hideDelayRef = reactExports.useRef();
  const originalPos = reactExports.useMemo(() => new Vector3(
    frame.side === "left" ? -wallX + (frame.offsetFromWall || 0) : wallX - (frame.offsetFromWall || 0),
    frame.y,
    frame.z
  ), [frame, wallX]);
  const originalRot = reactExports.useMemo(() => new Euler(
    0,
    frame.side === "left" ? Math.PI / 2 : -Math.PI / 2,
    0
  ), [frame.side]);
  const [isHovered, setIsHovered] = reactExports.useState(false);
  const [isInspected, setIsInspected] = reactExports.useState(false);
  const isTouch = reactExports.useMemo(() => isTouchDevice(), []);
  const isMobile = viewport.width < 5 || viewport.aspect < 0.8 || isTouch;
  reactExports.useEffect(() => {
    return () => {
      if (isInspected) {
        if (setCameraOverride) setCameraOverride(false);
        window.dispatchEvent(new CustomEvent("inspectChange", { detail: false }));
      }
    };
  }, [isInspected, setCameraOverride]);
  reactExports.useEffect(() => {
    if (isHovered && !isMobile) document.body.style.cursor = "pointer";
    else document.body.style.cursor = "auto";
  }, [isHovered, isMobile]);
  reactExports.useEffect(() => {
    if (!frameMaterialRef.current) return;
    const shouldBePainted = isHovered || isInspected;
    if (shouldBePainted) {
      if (hideDelayRef.current) hideDelayRef.current.kill();
      if (framePaintedRef.current) framePaintedRef.current.visible = true;
      gsapWithCSS.to(frameMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    } else {
      gsapWithCSS.to(frameMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
      hideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
        if (framePaintedRef.current) framePaintedRef.current.visible = false;
      });
    }
    return () => {
      if (hideDelayRef.current) hideDelayRef.current.kill();
    };
  }, [isHovered, isInspected]);
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (compileFramesRef.current < 2) {
      compileFramesRef.current++;
      if (compileFramesRef.current === 2) {
        if (!isHovered && !isInspected && framePaintedRef.current) {
          framePaintedRef.current.visible = false;
        }
      }
    }
    if (isInspected) {
      camera.getWorldDirection(tempCamDir);
      const baseDistance = 1.3;
      const aspectOffset = Math.max(0, 1.8 - viewport.aspect) * 1.5;
      const distance = Math.min(2.8, Math.max(1.5, baseDistance + aspectOffset));
      tempPos.copy(camera.position).add(tempCamDir.multiplyScalar(distance));
      tempRot.copy(camera.quaternion);
      const tiltX = -state.pointer.y * 0.3;
      const tiltY = state.pointer.x * 0.3;
      tempEuler.set(tiltX, tiltY, 0);
      tempQuat.setFromEuler(tempEuler);
      tempRot.multiply(tempQuat);
      tempScale.set(1.2, 1.2, 1.2);
    } else {
      tempPos.copy(originalPos);
      tempRot.setFromEuler(originalRot);
      tempScale.set(1, 1, 1);
    }
    const factor = delta * 6;
    groupRef.current.position.lerp(tempPos, factor);
    groupRef.current.quaternion.slerp(tempRot, factor);
    groupRef.current.scale.lerp(tempScale, factor);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "group",
    {
      ref: groupRef,
      position: originalPos,
      rotation: originalRot,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "mesh",
          {
            position: [0, 0, 0.05],
            onClick: (e) => {
              e.stopPropagation();
              if (isMobile) return;
              setIsInspected((prev) => {
                const next = !prev;
                if (setCameraOverride) setCameraOverride(next);
                window.dispatchEvent(new CustomEvent("inspectChange", { detail: next }));
                return next;
              });
              setIsHovered(false);
            },
            onPointerEnter: (e) => {
              e.stopPropagation();
              if (!isInspected && !isMobile) setIsHovered(true);
            },
            onPointerLeave: (e) => {
              e.stopPropagation();
              setIsHovered(false);
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frame.width, frame.height] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", transparent: true, opacity: 0, depthWrite: false })
            ]
          }
        ),
        !isTouch && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: framePaintedRef, position: [0, 0, -1e-3], scale: [0.98, 0.98, 1], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frame.width, frame.height] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: framePaintedTexture,
              transparent: true,
              alphaTest: 0.5,
              side: DoubleSide,
              roughness: 0.9
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, 0], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frame.width, frame.height] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "revealMaterial",
            {
              color: "#e0e0e0",
              ref: frameMaterialRef,
              map: frameTexture,
              transparent: true,
              alphaTest: 0.1,
              side: DoubleSide,
              roughness: 0.9,
              uProgress: 0
            }
          )
        ] }),
        frame.image && /* @__PURE__ */ jsxRuntimeExports.jsx(
          PictureContent,
          {
            imagePath: frame.image,
            imagePaintedPath: !isTouch ? frame.imagePainted : null,
            width: frame.imageWidth || frame.width * 0.7,
            height: frame.imageHeight || frame.height * 0.7,
            isPainted: isHovered || isInspected
          }
        ),
        frame.signature && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Text2,
          {
            position: [
              frame.signatureX !== void 0 ? frame.signatureX : frame.width / 2 - 0.1,
              frame.signatureY !== void 0 ? frame.signatureY : -frame.height / 2 + 0.15,
              0.02
            ],
            fontSize: frame.signatureSize || 0.12,
            font: CABIN_SKETCH_URL2,
            color: frame.signatureColor || "#333333",
            anchorX: "center",
            anchorY: "middle",
            children: frame.signature
          }
        )
      ]
    }
  );
};
const CorridorDecorations = ({ segmentLength, zOffset, corridorWidth = 4, corridorHeight = 3.5, zClip = 1e5, setCameraOverride }) => {
  const wallX = corridorWidth / 2 - 0.01;
  const floorY = -corridorHeight / 2;
  const ceilingY = corridorHeight / 2;
  const frameTexture = useTexture("./textures/corridor/ramkanazdjecieduza.webp");
  const framePaintedTexture = useTexture("./textures/corridor/ramkanazdjecieduza_painted.webp");
  const standingFrameTexture = useTexture("./textures/corridor/ramkanazdjeciemala.webp");
  const treeTexture = useTexture("./textures/corridor/drzewkowdoniczce.webp");
  const grateTexture = useTexture("./textures/corridor/kratkawentylacyjna.webp");
  const flowerTexture = useTexture("./textures/corridor/kwiatekwdoniczce.webp");
  const lampGrilleTexture = useTexture("./textures/corridor/kratanalampy.webp");
  const lampSideTexture = useTexture("./textures/corridor/bokilampy.webp");
  lampSideTexture.wrapS = lampSideTexture.wrapT = RepeatWrapping;
  lampSideTexture.repeat.set(1, 1);
  const lights = reactExports.useMemo(() => {
    const items = [];
    const LIGHT_SPACING = 15;
    const LIGHT_START_OFFSET = -5;
    const startZ = zOffset + LIGHT_START_OFFSET;
    const endZ = zOffset - segmentLength + 10;
    for (let z = startZ; z > endZ; z -= LIGHT_SPACING) {
      items.push({ z });
    }
    return items;
  }, [segmentLength, zOffset]);
  const frames = reactExports.useMemo(() => [
    {
      z: zOffset - 10,
      // Między startem a Gallery (relZ -5 do -15)
      side: "right",
      width: 2.5,
      // Szerokość ramki
      height: 2.5 / 1.785,
      // Legacy ratio 3200x1792
      y: 0.3,
      // Wysokość na ścianie
      id: "frame-1",
      // Custom setup for "rysuneknaobraz1.png"
      image: "./textures/corridor/rysuneknaobraz1.webp",
      imageWidth: 1.1,
      imageHeight: 1.1,
      offsetFromWall: 0.1
      // Przesunięcie bliżej środka korytarza (0.1 unit)
    },
    {
      z: zOffset - 25,
      // Między Gallery a Studio (relZ -20 do -30)
      side: "left",
      width: 2.5,
      height: 2.5 / 1.785,
      y: 0.2,
      id: "frame-2",
      image: "./textures/corridor/rysuneknaobrazek3.webp",
      imageWidth: 1.7,
      imageHeight: 1,
      offsetFromWall: 0.1
    },
    {
      z: zOffset - 40,
      // Między Studio a About (relZ -34 do -46)
      side: "right",
      width: 2.5,
      height: 2.5 / 1.785,
      y: 0.25,
      id: "frame-3",
      signature: "Every line starts\nwith a dot.",
      signatureX: 0,
      signatureY: 0,
      signatureSize: 0.12,
      signatureColor: "#333333"
    },
    {
      z: zOffset - 55,
      // Między About a Connect (relZ -50 do -60)
      side: "left",
      width: 2.5,
      height: 2.5 / 1.785,
      y: 0.35,
      id: "frame-4",
      signature: "A single fold\ncan make a wing.",
      signatureX: 0,
      signatureY: 0,
      signatureSize: 0.12,
      signatureColor: "#333333"
    }
  ], [zOffset]);
  const woodTexture = useTexture("./textures/corridor/texturadrewnadonozekbiurka.webp");
  const tableTopTexture = useTexture("./textures/corridor/gorastolika.webp");
  const cabinetFrontTexture = useTexture("./textures/corridor/szafkaprzod.webp");
  const cabinetRestTexture = useTexture("./textures/corridor/szafkaprzodgora.webp");
  const legTexture = reactExports.useMemo(() => {
    const tex = woodTexture.clone();
    tex.rotation = Math.PI / 2;
    tex.center.set(0.5, 0.5);
    return tex;
  }, [woodTexture]);
  const tableConfig = reactExports.useMemo(() => ({
    z: zOffset - 35,
    // Pozycja Z (strefa między Studio a About)
    width: 2,
    // Szerokość blatu (po obrocie: wzdłuż ściany)
    depth: 0.8,
    // Głębokość blatu (po obrocie: od ściany w korytarz)
    height: 1,
    // Wysokość całkowita
    legRadius: 0.08,
    // Grubość nóg
    topThickness: 0.08,
    // Grubość blatu
    x: -wallX + 0.42
    // Przy lewej ścianie (depth/2 + mały gap)
  }), [zOffset, wallX]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { children: [
    lights.filter((light) => light.z <= zClip).map((light, i) => {
      lampGrilleTexture.wrapS = lampGrilleTexture.wrapT = ClampToEdgeWrapping;
      lampSideTexture.wrapS = lampSideTexture.wrapT = ClampToEdgeWrapping;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, ceilingY, light.z], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, -0.03, 0], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [2, 0.06, 0.5] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { attach: "material-0", color: "#e8e8e8", roughness: 0.6 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { attach: "material-1", color: "#e8e8e8", roughness: 0.6 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { attach: "material-2", color: "#d0d0d0", roughness: 0.8 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              attach: "material-3",
              map: lampGrilleTexture,
              transparent: true,
              alphaTest: 0.1,
              side: DoubleSide,
              color: "#e0e0e0",
              roughness: 0.5
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-4", map: lampSideTexture, roughness: 0.6 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-5", map: lampSideTexture, roughness: 0.6 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "mesh",
          {
            position: [0, -0.059, 0],
            rotation: [-Math.PI / 2, 0, 0],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.9, 0.4] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "meshBasicMaterial",
                {
                  color: "#ffffff",
                  toneMapped: false,
                  side: DoubleSide
                }
              )
            ]
          }
        )
      ] }, `light-${i}`);
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [tableConfig.x, floorY, tableConfig.z], rotation: [0, Math.PI / 2, 0], children: [
      [
        [-tableConfig.width / 2 + 0.1, -tableConfig.depth / 2 + 0.1],
        [tableConfig.width / 2 - 0.1, -tableConfig.depth / 2 + 0.1],
        [-tableConfig.width / 2 + 0.1, tableConfig.depth / 2 - 0.1],
        [tableConfig.width / 2 - 0.1, tableConfig.depth / 2 - 0.1]
      ].map((pos, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [pos[0], tableConfig.height / 2, pos[1]], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [tableConfig.legRadius * 2, tableConfig.height, tableConfig.legRadius * 2] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: legTexture, roughness: 0.8 })
      ] }, `leg-${i}`)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, tableConfig.height + tableConfig.topThickness / 2, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [tableConfig.width, tableConfig.topThickness, tableConfig.depth] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-0", map: woodTexture }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-1", map: woodTexture }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-2", map: tableTopTexture, roughness: 0.5 }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { attach: "material-3", color: "#e0e0e0" }),
        "   ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-4", map: woodTexture }),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-5", map: woodTexture }),
        " "
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [0, tableConfig.height + tableConfig.topThickness + 0.2, 0],
          rotation: [0, -Math.PI / 4, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.3, 0.3 / 0.758] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: flowerTexture,
                transparent: true,
                alphaTest: 0.1,
                side: DoubleSide,
                roughness: 0.8
              }
            )
          ]
        }
      )
    ] }),
    frames.map((frame) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      InspectableFrame,
      {
        frame,
        wallX,
        frameTexture,
        framePaintedTexture,
        CABIN_SKETCH_URL,
        setCameraOverride
      },
      frame.id
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [wallX - 0.26, floorY + 0.5, zOffset - 51],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [0.5, 1, 1 * 0.8] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-0", map: cabinetRestTexture }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-1", map: cabinetFrontTexture }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-2", map: cabinetRestTexture }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-3", map: cabinetRestTexture }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-4", map: cabinetRestTexture }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", attach: "material-5", map: cabinetRestTexture })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [wallX - 0.26, floorY + 1 + 0.2, zOffset - 51],
        rotation: [0, -Math.PI / 2 + 0.2, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.3, 0.3 / 0.777] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: standingFrameTexture,
              transparent: true,
              alphaTest: 0.1,
              side: DoubleSide,
              roughness: 0.8
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [-wallX + 0.8, floorY + 1.5, zOffset - 58],
        rotation: [0, Math.PI / 4, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.8, 1.8 / 0.602] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: treeTexture,
              transparent: true,
              alphaTest: 0.1,
              side: DoubleSide,
              roughness: 0.8
            }
          )
        ]
      }
    ),
    frames.map((frame, i) => {
      const isFrameLeft = frame.side === "left";
      const grateSide = isFrameLeft ? "right" : "left";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [
            grateSide === "left" ? -wallX + 0.01 : wallX - 0.01,
            ceilingY - 0.6,
            // Wysoko, tak jak ta pierwsza
            frame.z
            // Ta sama pozycja Z co obrazu
          ],
          rotation: [0, grateSide === "left" ? Math.PI / 2 : -Math.PI / 2, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.8, 0.8 / 1.968] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "meshBasicMaterial",
              {
                color: "#e0e0e0",
                map: grateTexture,
                transparent: true,
                alphaTest: 0.1,
                side: DoubleSide,
                roughness: 0.8
              }
            )
          ]
        },
        `grate-${i}`
      );
    })
  ] });
};
const SEGMENT_LENGTH = 80;
const WALL_X_OUTER = 3.5;
const WALL_X_INNER = 1.7;
const DOOR_Z_SPAN = 4;
const WALL_ANGLE = Math.atan2(WALL_X_OUTER - WALL_X_INNER, DOOR_Z_SPAN);
const CorridorSegment = ({
  segmentIndex = 0,
  onDoorEnter,
  hideSegmentDoors = false,
  // Hide only SegmentDoors while keeping content preloaded
  zClip = 1e5,
  // Clipping plane (render everything with Z < zClip)
  setCameraOverride
  // Function to take over camera control
}) => {
  const zOffset = 10 - segmentIndex * SEGMENT_LENGTH;
  const doors = reactExports.useMemo(() => {
    const doorDefs = [
      {
        id: `gallery-${segmentIndex}`,
        roomId: "gallery",
        relativeZ: -18,
        side: "left",
        label: "THE GALLERY",
        icon: "◈",
        color: "#f5efe6"
      },
      {
        id: `studio-${segmentIndex}`,
        roomId: "studio",
        relativeZ: -32,
        side: "right",
        label: "THE STUDIO",
        icon: "▶",
        color: "#e6f5ef"
      },
      {
        id: `about-${segmentIndex}`,
        roomId: "about",
        relativeZ: -48,
        side: "left",
        label: "THE ABOUT",
        icon: "★",
        color: "#efe6f5",
        enterDistance: 25
        // Enter deep into the room (clouds are far back)
      },
      {
        id: `connect-${segmentIndex}`,
        roomId: "contact",
        relativeZ: -62,
        side: "right",
        label: "LET'S CONNECT",
        icon: "✉",
        color: "#f5e6e6"
      }
    ];
    return doorDefs.map((def) => {
      const xBase = (WALL_X_OUTER + WALL_X_INNER) / 2;
      const xPos = def.side === "left" ? -xBase : xBase;
      const baseRot = def.side === "left" ? Math.PI / 2 : -Math.PI / 2;
      const rotOffset = def.side === "left" ? -WALL_ANGLE : WALL_ANGLE;
      return {
        ...def,
        x: xPos,
        rotation: baseRot + rotOffset
      };
    });
  }, [segmentIndex]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CorridorWalls,
      {
        zStart: zOffset,
        length: SEGMENT_LENGTH,
        doorPositions: doors,
        zClip
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, 0, zOffset - 2], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(HeroText, { position: [0, 0.98, -0.5] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { position: [0, -0.61, -0.3] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Doodles, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Text2,
        {
          position: [1.7, 1.4, 0.3],
          fontSize: 0.12,
          color: "#ccc",
          anchorX: "center",
          children: [
            "#",
            segmentIndex
          ]
        }
      )
    ] }),
    !hideSegmentDoors && doors.map((door) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      DoorSection,
      {
        position: [
          door.x,
          0,
          zOffset + door.relativeZ + 2
        ],
        side: door.side,
        label: door.label,
        roomId: door.roomId,
        icon: door.icon,
        color: door.color,
        enterDistance: door.enterDistance,
        onEnter: () => onDoorEnter?.(door.roomId),
        setCameraOverride,
        segmentIndex
      },
      door.id
    )),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      CorridorDecorations,
      {
        segmentLength: SEGMENT_LENGTH,
        zOffset,
        corridorWidth: WALL_X_OUTER * 2,
        corridorHeight: 3.5,
        zClip,
        setCameraOverride
      }
    ),
    !hideSegmentDoors && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SegmentDoors,
      {
        position: [0, 0, zOffset - SEGMENT_LENGTH + 5],
        corridorHeight: 3.5
      }
    )
  ] });
};
const MemoizedCorridorSegment = reactExports.memo(CorridorSegment);
const SegmentVisibilityWrapper = ({ children, segmentIndex }) => {
  const groupRef = reactExports.useRef();
  const { camera } = useThree();
  const startZ = 10 - segmentIndex * SEGMENT_LENGTH;
  const endZ = startZ - SEGMENT_LENGTH;
  useFrame(() => {
    if (!groupRef.current) return;
    const isBehindCamera = camera.position.z < endZ - 5;
    const isFarAhead = camera.position.z > startZ + 30;
    const isVisible = !(isBehindCamera || isFarAhead);
    if (groupRef.current.visible !== isVisible) {
      groupRef.current.visible = isVisible;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: groupRef, children });
};
const InfiniteCorridorManager = ({
  onDoorEnter,
  hideDoorsForSegments = [],
  // Segments that should hide their SegmentDoors
  clipSegmentNeg1 = false,
  // Whether to clip segment -1 at EntranceDoors
  setCameraOverride
  // Function to take over camera control
}) => {
  const { camera } = useThree();
  const [activeSegments, setActiveSegments] = reactExports.useState([0, 1]);
  const getSegmentFromZ = reactExports.useCallback((z) => {
    return Math.floor((10 - z) / SEGMENT_LENGTH);
  }, []);
  useFrame(() => {
    const currentSegment = getSegmentFromZ(camera.position.z);
    const shouldBeActive = [
      currentSegment - 1,
      currentSegment,
      currentSegment + 1
    ];
    const needsUpdate = shouldBeActive.some((seg) => !activeSegments.includes(seg)) || activeSegments.some((seg) => !shouldBeActive.includes(seg));
    if (needsUpdate) {
      setActiveSegments(shouldBeActive);
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: activeSegments.map((segmentIndex) => /* @__PURE__ */ jsxRuntimeExports.jsx(SegmentVisibilityWrapper, { segmentIndex, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    MemoizedCorridorSegment,
    {
      segmentIndex,
      onDoorEnter,
      hideSegmentDoors: hideDoorsForSegments.includes(segmentIndex),
      zClip: clipSegmentNeg1 && segmentIndex === -1 ? 22 : 1e5,
      setCameraOverride
    },
    `segment-${segmentIndex}`
  ) }, `seg-wrap-${segmentIndex}`)) });
};
const FONT_URL = "./fonts/inter-400.ttf";
const EntranceDoors = ({
  position = [0, 0, 22],
  onComplete,
  corridorHeight = 8,
  // Taller wall
  corridorWidth = 15
  // Wider wall
}) => {
  const leftDoorRef = reactExports.useRef();
  const rightDoorRef = reactExports.useRef();
  const leftHandleRef = reactExports.useRef();
  const rightHandleRef = reactExports.useRef();
  const rightDoorMaterialRef = reactExports.useRef();
  const leftDoorMaterialRef = reactExports.useRef();
  const leftHandleMaterialRef = reactExports.useRef();
  const rightHandleMaterialRef = reactExports.useRef();
  const leftHandlePaintedRef = reactExports.useRef();
  const rightHandlePaintedRef = reactExports.useRef();
  const groupRef = reactExports.useRef();
  const [isOpen, setIsOpen] = reactExports.useState(false);
  const [isHovered, setIsHovered] = reactExports.useState(false);
  const [isAnimating, setIsAnimating] = reactExports.useState(false);
  const [isWindowHovered, setIsWindowHovered] = reactExports.useState(false);
  const windowAvatarRef = reactExports.useRef();
  const { camera } = useThree();
  const { unlockAchievement } = useAchievements();
  const [isMobile, setIsMobile] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setIsMobile(isTouchDevice() || window.innerWidth < 1e3);
  }, []);
  const isMobileDevice = typeof window !== "undefined" && (isTouchDevice() || window.innerWidth < 1e3);
  const dummyTex = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  const frameTexture = useTexture("./textures/doors/frame_sketch.webp");
  const doorLeftTexture = useTexture("./textures/doors/door_left_sketch.webp");
  const doorRightTexture = useTexture("./textures/doors/door_right_sketch.webp");
  const doorRightPaintedTexture = useTexture(isMobileDevice ? dummyTex : "./textures/doors/door_right_painted.webp");
  const doorLeftPaintedTexture = useTexture(isMobileDevice ? dummyTex : "./textures/doors/door_left_painted.webp");
  const handleLeftTexture = useTexture("./textures/doors/handle_left_sketch.webp");
  const handleLeftPaintedTexture = useTexture(isMobileDevice ? dummyTex : "./textures/doors/handle_left_painted.webp");
  const handleRightTexture = useTexture("./textures/doors/handle_right_sketch.webp");
  const handleRightPaintedTexture = useTexture(isMobileDevice ? dummyTex : "./textures/doors/handle_right_painted.webp");
  const doorBackTexture = useTexture(isMobileDevice ? "./textures/doors/door_back.webp" : "./textures/doors/door_back_left_sketch.webp");
  const edgeTexture = useTexture(isMobileDevice ? "./textures/doors/pien_sketch.webp" : "./textures/doors/pien.webp");
  const bricksTexture = useTexture("./textures/entrance/wall_bricks_2.webp");
  const stonePathTexture = useTexture("./textures/entrance/stone-path.webp");
  const catFrontBodyTexture = useTexture("./textures/entrance/cat_front_body.webp");
  const windowSketchTexture = useTexture("./textures/entrance/window_sketch.webp");
  const avatarWindowTexture = useTexture("./textures/entrance/avatar_window.webp");
  const treeTexture = useTexture("./textures/entrance/tree_sketch.webp");
  const mouseTexture = useTexture("./textures/entrance/mouse_hanging.webp");
  const potTexture = useTexture("./textures/entrance/pot_with_duck.webp");
  const bugTexture = useTexture("./textures/entrance/bug_sketch.webp");
  const inkSplashTexture = useTexture("./images/ink-splash.webp");
  const speechBubbleTexture = useTexture("./textures/entrance/speech_bubble.webp");
  const leftPupilRef = reactExports.useRef();
  const rightPupilRef = reactExports.useRef();
  const catGroupRef = reactExports.useRef();
  const bugRef = reactExports.useRef();
  const [isBugClicked, setIsBugClicked] = reactExports.useState(false);
  const [textVisible, setTextVisible] = reactExports.useState(false);
  const [clipProgress, setClipProgress] = reactExports.useState(0);
  const inkSplashRef = reactExports.useRef();
  const handleHideDelayRef = reactExports.useRef();
  const bugFixedTextRef = reactExports.useRef();
  const bugClickPos = reactExports.useRef({ x: 0, y: 0 });
  const [isDuckSpeaking, setIsDuckSpeaking] = reactExports.useState(false);
  const [duckQuote, setDuckQuote] = reactExports.useState("");
  const speechBubbleRef = reactExports.useRef();
  const duckQuotes = [
    "Have you tried console.log()?",
    "Did you clear the cache?",
    "It works on my machine! 🤷",
    "Have you turned it off and on again?",
    "Maybe it's a CSS issue?",
    "Check for missing semicolons!",
    "Did you read the error message?",
    "Have you tried Stack Overflow?",
    "Is it plugged in?",
    "Works in production! 🚀"
  ];
  const handleBugClick = (e) => {
    e.stopPropagation();
    if (isBugClicked) return;
    if (bugRef.current) {
      bugClickPos.current = {
        x: bugRef.current.position.x,
        y: bugRef.current.position.y
      };
    }
    setIsBugClicked(true);
    document.body.style.cursor = "auto";
    if (inkSplashRef.current) {
      inkSplashRef.current.position.x = bugClickPos.current.x;
      inkSplashRef.current.position.y = bugClickPos.current.y;
      inkSplashRef.current.scale.set(0, 0, 0);
      inkSplashRef.current.material.opacity = 1;
      gsapWithCSS.to(inkSplashRef.current.scale, {
        x: 0.8,
        y: 0.8,
        z: 1,
        duration: 0.4,
        ease: "back.out(1.7)"
      });
    }
    setTextVisible(true);
    setClipProgress(0);
    if (bugFixedTextRef.current) {
      bugFixedTextRef.current.position.x = bugClickPos.current.x;
      bugFixedTextRef.current.position.y = bugClickPos.current.y;
    }
    gsapWithCSS.to({ progress: 0 }, {
      progress: 1,
      duration: 0.8,
      ease: "power1.inOut",
      onUpdate: function() {
        setClipProgress(this.targets()[0].progress);
      },
      onComplete: () => {
        setTimeout(() => {
          if (inkSplashRef.current) {
            gsapWithCSS.to(inkSplashRef.current.material, {
              opacity: 0,
              duration: 1,
              ease: "power2.out"
            });
          }
        }, 1500);
      }
    });
  };
  const handleDuckClick = (e) => {
    e.stopPropagation();
    if (isDuckSpeaking) return;
    const randomQuote = duckQuotes[Math.floor(Math.random() * duckQuotes.length)];
    setDuckQuote(randomQuote);
    setIsDuckSpeaking(true);
    if (speechBubbleRef.current) {
      speechBubbleRef.current.scale.set(0, 0, 0);
      gsapWithCSS.to(speechBubbleRef.current.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 0.3,
        ease: "back.out(1.7)"
      });
    }
    setTimeout(() => {
      if (speechBubbleRef.current) {
        gsapWithCSS.to(speechBubbleRef.current.scale, {
          x: 0,
          y: 0,
          z: 0,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => setIsDuckSpeaking(false)
        });
      } else {
        setIsDuckSpeaking(false);
      }
    }, 3e3);
  };
  const doorWidth = 0.94;
  const doorHeight = 2.4;
  const doorOpeningWidth = doorWidth * 2;
  const wallThickness = 0.07;
  const frameWidth = doorOpeningWidth + 0.16;
  const frameHeight = frameWidth * (877 / 718);
  const floorY = -1.75;
  const doorBottomY = floorY;
  const doorCenterY = doorBottomY + doorHeight / 2;
  const wallCenterY = floorY + corridorHeight / 2;
  const topWallHeight = corridorHeight - doorHeight;
  const topWallCenterY = doorBottomY + doorHeight + topWallHeight / 2;
  const sideWallWidth = (corridorWidth - doorOpeningWidth) / 2;
  const handleClick = (e) => {
    e.stopPropagation();
    if (isOpen || isAnimating) return;
    document.body.style.cursor = "auto";
    setIsOpen(true);
    setIsAnimating(true);
    playBackgroundMusic();
    unlockAchievement("corridor_enter");
    const tl = gsapWithCSS.timeline({
      onComplete: () => {
        onComplete?.();
      }
    });
    if (leftHandleRef.current) {
      tl.to(leftHandleRef.current.rotation, {
        z: 0.4,
        duration: 0.15,
        ease: "power2.out"
      }, 0);
    }
    if (rightHandleRef.current) {
      tl.to(rightHandleRef.current.rotation, {
        z: -0.4,
        duration: 0.15,
        ease: "power2.out"
      }, 0);
    }
    tl.to(leftDoorRef.current.rotation, {
      y: -Math.PI * 0.55,
      duration: 0.9,
      ease: "power2.out"
    }, 0.1);
    tl.to(rightDoorRef.current.rotation, {
      y: Math.PI * 0.55,
      duration: 0.9,
      ease: "power2.out"
    }, 0.1);
    tl.to(camera.position, {
      z: 11,
      // Closer stop point (was 11)
      y: 0.2,
      // Match hook's base Y position
      duration: 1.8,
      ease: "power2.inOut"
    }, 0.3);
  };
  const handlePointerEnter = () => {
    if (isOpen || isAnimating || isMobile) return;
    setIsHovered(true);
    document.body.style.cursor = "pointer";
    gsapWithCSS.to(leftDoorRef.current.rotation, {
      y: -0.08,
      duration: 0.3,
      ease: "power2.out",
      overwrite: true
    });
    gsapWithCSS.to(rightDoorRef.current.rotation, {
      y: 0.08,
      duration: 0.3,
      ease: "power2.out",
      overwrite: true
    });
    if (leftHandleRef.current) {
      gsapWithCSS.to(leftHandleRef.current.rotation, {
        z: 0.1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightHandleRef.current) {
      gsapWithCSS.to(rightHandleRef.current.rotation, {
        z: -0.1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightDoorMaterialRef.current) {
      gsapWithCSS.to(rightDoorMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (leftDoorMaterialRef.current) {
      gsapWithCSS.to(leftDoorMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (leftHandleMaterialRef.current) {
      gsapWithCSS.to(leftHandleMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightHandleMaterialRef.current) {
      gsapWithCSS.to(rightHandleMaterialRef.current, {
        uProgress: 1,
        duration: 0.8,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (handleHideDelayRef.current) handleHideDelayRef.current.kill();
    if (leftHandlePaintedRef.current) leftHandlePaintedRef.current.visible = true;
    if (rightHandlePaintedRef.current) rightHandlePaintedRef.current.visible = true;
  };
  const handlePointerLeave = () => {
    if (isOpen || isAnimating || isMobile) return;
    setIsHovered(false);
    document.body.style.cursor = "auto";
    gsapWithCSS.to(leftDoorRef.current.rotation, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: true
    });
    gsapWithCSS.to(rightDoorRef.current.rotation, {
      y: 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: true
    });
    if (leftHandleRef.current) {
      gsapWithCSS.to(leftHandleRef.current.rotation, {
        z: 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightHandleRef.current) {
      gsapWithCSS.to(rightHandleRef.current.rotation, {
        z: 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightDoorMaterialRef.current) {
      gsapWithCSS.to(rightDoorMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (leftDoorMaterialRef.current) {
      gsapWithCSS.to(leftDoorMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (leftHandleMaterialRef.current) {
      gsapWithCSS.to(leftHandleMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    if (rightHandleMaterialRef.current) {
      gsapWithCSS.to(rightHandleMaterialRef.current, {
        uProgress: 0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
    handleHideDelayRef.current = gsapWithCSS.delayedCall(0.55, () => {
      if (leftHandlePaintedRef.current) leftHandlePaintedRef.current.visible = false;
      if (rightHandlePaintedRef.current) rightHandlePaintedRef.current.visible = false;
    });
  };
  useFrame((state) => {
    if (!leftPupilRef.current || !rightPupilRef.current) return;
    const { x, y } = state.pointer;
    const MAX_EYE_MOVEMENT = 0.015;
    const targetX = x * MAX_EYE_MOVEMENT * 2;
    const targetY = y * MAX_EYE_MOVEMENT * 2;
    leftPupilRef.current.position.x = MathUtils.lerp(leftPupilRef.current.position.x, -0.075 + targetX, 0.1);
    leftPupilRef.current.position.y = MathUtils.lerp(leftPupilRef.current.position.y, 0.28 + targetY, 0.1);
    rightPupilRef.current.position.x = MathUtils.lerp(rightPupilRef.current.position.x, 0.043 + targetX, 0.1);
    rightPupilRef.current.position.y = MathUtils.lerp(rightPupilRef.current.position.y, 0.28 + targetY, 0.1);
  });
  const mousePivotRef = reactExports.useRef();
  useFrame(({ clock }) => {
    if (mousePivotRef.current) {
      mousePivotRef.current.rotation.x = Math.sin(clock.elapsedTime * 1.5) * 0.05;
    }
    if (bugRef.current) {
      const time = clock.elapsedTime;
      const xOffset = Math.sin(time * 0.8) * 0.3 + Math.sin(time * 1.5) * 0.1;
      const yOffset = Math.cos(time * 0.6) * 0.2 + Math.cos(time * 1.1) * 0.1;
      bugRef.current.position.x = 3 + xOffset;
      bugRef.current.position.y = floorY + 3.8 + yOffset;
      bugRef.current.rotation.z = Math.sin(time * 5) * 0.1 + Math.atan2(yOffset, xOffset) * 0.2;
    }
  });
  const handleWindowEnter = (e) => {
    e.stopPropagation();
    setIsWindowHovered(true);
    document.body.style.cursor = "pointer";
    if (windowAvatarRef.current) {
      gsapWithCSS.to(windowAvatarRef.current.position, {
        x: 2.5,
        duration: 0.5,
        ease: "back.out(1.7)",
        overwrite: true
      });
      gsapWithCSS.to(windowAvatarRef.current.rotation, {
        z: 0.1,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true
      });
    }
  };
  const handleWindowLeave = (e) => {
    e.stopPropagation();
    setIsWindowHovered(false);
    document.body.style.cursor = "auto";
    if (windowAvatarRef.current) {
      gsapWithCSS.to(windowAvatarRef.current.position, {
        x: 3.5,
        duration: 0.4,
        ease: "power2.in",
        overwrite: true
      });
      gsapWithCSS.to(windowAvatarRef.current.rotation, {
        z: 0,
        duration: 0.4,
        ease: "power2.in",
        overwrite: true
      });
    }
  };
  const frameCenterY = doorBottomY + frameHeight / 2;
  const facadeYOffset = -1.65;
  const pathWidth = frameWidth + 0.4;
  const pathLength = 5.62;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: groupRef, position: [position[0], 0, position[2]], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        position: [0, floorY + 0.02, pathLength / 2],
        rotation: [-Math.PI / 2, 0, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [pathWidth, pathLength] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: stonePathTexture,
              transparent: true
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-(doorOpeningWidth / 2 + sideWallWidth / 2), wallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [sideWallWidth, corridorHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorOpeningWidth / 2 + sideWallWidth / 2, wallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [sideWallWidth, corridorHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, topWallCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorOpeningWidth, topWallHeight, wallThickness] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", roughness: 0.95 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, wallCenterY + facadeYOffset + 1.65, 0.15], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [16, 8] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: bricksTexture,
          transparent: true,
          alphaTest: 0.01,
          roughness: 0.9
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, frameCenterY, 0.12], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [frameWidth, frameHeight] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "meshBasicMaterial",
        {
          color: "#e0e0e0",
          map: frameTexture,
          transparent: true,
          alphaTest: 0.1,
          roughness: 0.9,
          depthWrite: false
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: leftDoorRef, position: [-doorWidth, doorCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [doorWidth / 2, 0, 0.06],
          onClick: handleClick,
          onPointerEnter: handlePointerEnter,
          onPointerLeave: handlePointerLeave,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorWidth, doorHeight, 0.04] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: edgeTexture, roughness: 0.9 })
          ]
        }
      ),
      !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.088], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorLeftPaintedTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.09], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "revealMaterial",
          {
            color: "#e0e0e0",
            ref: leftDoorMaterialRef,
            map: doorLeftTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8,
            depthWrite: false,
            uProgress: 0
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [doorWidth / 2, 0, 0.03], rotation: [0, Math.PI, 0], scale: [-1, 1, 1], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBackTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8,
            side: 2
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: leftHandleRef, position: [doorWidth / 2 + 0.357, -0.099, 0.1], children: [
        !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: leftHandlePaintedRef, position: [-0.357, 0.09, -1e-3], visible: false, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: handleLeftPaintedTexture,
              transparent: true,
              alphaTest: 0.5,
              depthWrite: false
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.357, 0.099, 0], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "revealMaterial",
            {
              color: "#e0e0e0",
              ref: leftHandleMaterialRef,
              map: handleLeftTexture,
              transparent: true,
              alphaTest: 0.5,
              depthWrite: false,
              uProgress: 0
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: rightDoorRef, position: [doorWidth, doorCenterY, 0], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [-doorWidth / 2, 0, 0.06],
          onClick: handleClick,
          onPointerEnter: handlePointerEnter,
          onPointerLeave: handlePointerLeave,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("boxGeometry", { args: [doorWidth, doorHeight, 0.04] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: edgeTexture, roughness: 0.9 })
          ]
        }
      ),
      !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.088], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorRightPaintedTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.09], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "revealMaterial",
          {
            color: "#e0e0e0",
            ref: rightDoorMaterialRef,
            map: doorRightTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8,
            depthWrite: false,
            uProgress: 0
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-doorWidth / 2, 0, 0.03], rotation: [0, Math.PI, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: doorBackTexture,
            transparent: true,
            alphaTest: 0.5,
            roughness: 0.8
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ref: rightHandleRef, position: [-doorWidth / 2 - 0.357, -0.099, 0.1], children: [
        !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { ref: rightHandlePaintedRef, position: [0.357, 0.09, -1e-3], visible: false, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: handleRightPaintedTexture,
              transparent: true,
              alphaTest: 0.5,
              depthWrite: false
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0.357, 0.099, 0], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [doorWidth, doorHeight] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "revealMaterial",
            {
              color: "#e0e0e0",
              ref: rightHandleMaterialRef,
              map: handleRightTexture,
              transparent: true,
              alphaTest: 0.5,
              depthWrite: false,
              uProgress: 0
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        ref: windowAvatarRef,
        position: [3.5, 0, 0.04],
        rotation: [0, 0, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.5, 1.5] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: avatarWindowTexture,
              transparent: true
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "group",
      {
        position: [2.5, 0, 0.1],
        onPointerEnter: handleWindowEnter,
        onPointerLeave: handleWindowLeave,
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, 0.2], children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.5, 1.5] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: windowSketchTexture,
              transparent: true
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [2.5, floorY + 0.45, 0.4], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [3, 1.8] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: potTexture,
            transparent: true,
            alphaTest: 0.01,
            depthWrite: false
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          position: [0.38, 0.1, 0.01],
          onClick: handleDuckClick,
          onPointerEnter: () => {
            document.body.style.cursor = "pointer";
          },
          onPointerLeave: () => {
            document.body.style.cursor = "auto";
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.6, 0.6] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", transparent: true, opacity: 0 })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "group",
        {
          ref: speechBubbleRef,
          position: [0.9, 0.8, 0.1],
          scale: [0, 0, 0],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.8, 1.2] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "meshBasicMaterial",
                {
                  color: "#e0e0e0",
                  map: speechBubbleTexture,
                  transparent: true,
                  alphaTest: 0.01,
                  depthWrite: false
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Text2,
              {
                position: [0, 0.1, 0.01],
                fontSize: 0.07,
                color: "#1a1a1a",
                anchorX: "center",
                anchorY: "middle",
                font: FONT_URL,
                maxWidth: 1.4,
                textAlign: "center",
                visible: isDuckSpeaking,
                children: duckQuote || " "
              }
            )
          ]
        }
      )
    ] }),
    !isBugClicked && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        ref: bugRef,
        position: [2.5, floorY + 2.8, 0.16],
        onClick: handleBugClick,
        onPointerEnter: () => {
          document.body.style.cursor = "pointer";
        },
        onPointerLeave: () => {
          document.body.style.cursor = "auto";
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [0.4, 0.4] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: bugTexture,
              transparent: true,
              alphaTest: 0.01,
              depthWrite: false
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "mesh",
      {
        ref: inkSplashRef,
        position: [2.5, floorY + 2.8, 0.17],
        scale: [0, 0, 0],
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [2, 2] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "meshBasicMaterial",
            {
              color: "#e0e0e0",
              map: inkSplashTexture,
              transparent: true,
              alphaTest: 0.01,
              depthWrite: false
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Text2,
      {
        ref: bugFixedTextRef,
        position: [2.5, floorY + 2.8, 0.35],
        fontSize: 0.25,
        color: "#1a1a1a",
        anchorX: "center",
        anchorY: "middle",
        font: "./fonts/CabinSketch-Bold.sub.ttf",
        outlineWidth: 0.015,
        outlineColor: "#ffffff",
        clipRect: [-1, -0.5, -1 + clipProgress * 2.5, 0.5],
        children: "BUG FIXED!"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [-2.9, floorY + 2.7, 1], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [0, 0, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [6, 8] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: treeTexture,
            transparent: true,
            alphaTest: 0.01,
            depthWrite: false
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("group", { ref: mousePivotRef, position: [0.341, 0.02 - 0.456, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.351, 0.456, 0], children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [6, 8] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: mouseTexture,
            transparent: true,
            alphaTest: 0.01,
            depthWrite: false
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [-1.5, floorY + 0.6, 0.8], ref: catGroupRef, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [1.5, 1.5] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            color: "#e0e0e0",
            map: catFrontBodyTexture,
            transparent: true,
            alphaTest: 0.01,
            depthWrite: false
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          ref: leftPupilRef,
          position: [-0.063, 0.27, -0.02],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("circleGeometry", { args: [0.02, 32] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "black" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("group", { scale: [0.8, 1.2, 1] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "mesh",
        {
          ref: rightPupilRef,
          position: [0.0615, 0.27, -0.02],
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("circleGeometry", { args: [0.02, 32] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "black" })
          ]
        }
      )
    ] })
  ] });
};
const EmptyCorridor = ({ camera }) => {
  const corridorWidth = 25;
  const corridorHeight = 3.5;
  const [segmentBase, setSegmentBase] = reactExports.useState(0);
  const floorTexture = useTexture("./textures/entrance/floor_paper.webp");
  floorTexture.wrapS = floorTexture.wrapT = RepeatWrapping;
  floorTexture.repeat.set(6.6, 20);
  useFrame(() => {
    if (!camera) return;
    const segmentLength = 40;
    const newBase = Math.floor(camera.position.z / segmentLength) * segmentLength;
    if (newBase !== segmentBase) {
      setSegmentBase(newBase);
    }
  });
  const segments = reactExports.useMemo(() => {
    const result = [];
    for (let i = -2; i <= 2; i++) {
      result.push(segmentBase + i * 40);
    }
    return result;
  }, [segmentBase]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: segments.map((zStart) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    CorridorSegmentEmpty,
    {
      zStart,
      corridorWidth,
      corridorHeight,
      floorTexture
    },
    zStart
  )) });
};
const CorridorSegmentEmpty = ({ zStart, corridorWidth, corridorHeight, floorTexture }) => {
  const length = 40;
  const zCenter = zStart - length / 2;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("group", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "mesh",
    {
      position: [0, -2, zCenter],
      rotation: [-Math.PI / 2, 0, 0],
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [corridorWidth, length] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "meshBasicMaterial",
          {
            map: floorTexture,
            transparent: true,
            alphaTest: 0.1,
            roughness: 1,
            metalness: 0,
            color: "#e0e0e0"
          }
        )
      ]
    }
  ) });
};
const DOOR_POSITIONS_Z = {
  "gallery": -6,
  // 10 - 18 + 2
  "studio": -20,
  // 10 - 32 + 2
  "about": -36,
  // 10 - 48 + 2
  "contact": -50
  // 10 - 62 + 2
};
const TeleportRoom = reactExports.memo(() => {
  const {
    teleportTarget,
    teleportPhase,
    openTeleportTransition,
    completeTeleport,
    isFastTeleport,
    isTeleporting
  } = useScene();
  const { camera } = useThree();
  const hasPositioned = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (teleportPhase === "teleporting" && teleportTarget && !hasPositioned.current) {
      const doorZ = DOOR_POSITIONS_Z[teleportTarget];
      if (doorZ !== void 0) {
        const targetZ = doorZ + 8;
        camera.position.set(0, 0.2, targetZ);
        camera.rotation.set(0, 0, 0);
        hasPositioned.current = true;
        setTimeout(() => {
          if (isFastTeleport) {
            completeTeleport();
          } else {
            openTeleportTransition();
          }
        }, 50);
      }
    }
    if (!isTeleporting) {
      hasPositioned.current = false;
    }
  }, [teleportPhase, teleportTarget, isTeleporting, isFastTeleport, camera, openTeleportTransition, completeTeleport]);
  return null;
});
TeleportRoom.displayName = "TeleportRoom";
const RoomWarmup = ({ onWarmupComplete, isLowTier }) => {
  const [isDone, setIsDone] = reactExports.useState(false);
  const frameCount = reactExports.useRef(0);
  const completeFired = reactExports.useRef(false);
  const { gl, scene, camera } = useThree();
  const warmupStart = reactExports.useRef(performance.now());
  useFrame(() => {
    if (isDone || completeFired.current) return;
    if (!isSanityDataLoaded()) return;
    frameCount.current++;
    const targetFrames = isLowTier ? 1 : 3;
    if (frameCount.current >= targetFrames) {
      completeFired.current = true;
      const finishWarmup = () => {
        ((performance.now() - warmupStart.current) / 1e3).toFixed(2);
        requestAnimationFrame(() => {
          setIsDone(true);
          onWarmupComplete?.();
        });
      };
      if (isLowTier) {
        finishWarmup();
        return;
      }
      if (gl.compileAsync) {
        gl.compileAsync(scene, camera, scene).then(finishWarmup).catch((err) => {
          console.error("Async compilation failed, falling back to sync", err);
          gl.compile(scene, camera);
          finishWarmup();
        });
      } else {
        gl.compile(scene, camera);
        finishWarmup();
      }
    }
  });
  if (isDone) return null;
  if (isLowTier) return null;
  const noop = () => {
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { position: [0, -500, 0], children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [-20, 0, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsx(GalleryRoom, { showRoom: true, onReady: noop, isExiting: false, isWarmup: true }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [20, 0, 0], children: /* @__PURE__ */ jsxRuntimeExports.jsx(StudioRoom, { showRoom: true, onReady: noop, isExiting: false, isWarmup: true }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [-20, 0, -50], children: /* @__PURE__ */ jsxRuntimeExports.jsx(AboutRoom, { showRoom: true, onReady: noop, isExiting: false, isWarmup: true }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: null, children: /* @__PURE__ */ jsxRuntimeExports.jsx("group", { position: [20, 0, -50], children: /* @__PURE__ */ jsxRuntimeExports.jsx(ContactRoom, { showRoom: true, onReady: noop, isExiting: false, isWarmup: true }) }) })
  ] });
};
gsapWithCSS.registerPlugin(Observer);
const DOOR_POSITIONS = [
  { z: -18, side: "left" },
  { z: -32, side: "right" },
  { z: -48, side: "left" },
  { z: -62, side: "right" }
];
const useInfiniteCamera = ({
  segmentLength = 80,
  scrollSpeed = 0.02,
  parallaxIntensity = 0.3,
  smoothing = 0.035,
  // Lower = longer deceleration, smoother feel
  glanceIntensity = 0.15,
  scrollEnabled = true,
  parallaxEnabled = true
} = {}) => {
  const { camera } = useThree();
  const targetZ = reactExports.useRef(28);
  const currentZ = reactExports.useRef(28);
  const parallax = reactExports.useRef({ x: 0, y: 0 });
  const targetParallax = reactExports.useRef({ x: 0, y: 0 });
  const glanceOffset = reactExports.useRef(0);
  const targetGlance = reactExports.useRef(0);
  const currentSegment = reactExports.useRef(0);
  const scrollEnabledRef = reactExports.useRef(scrollEnabled);
  const parallaxEnabledRef = reactExports.useRef(parallaxEnabled);
  const justEnabled = reactExports.useRef(false);
  const { unlockAchievement } = useAchievements();
  const touchStart = reactExports.useRef({ x: 0, y: 0 });
  const swipeGlance = reactExports.useRef(0);
  const targetSwipeGlance = reactExports.useRef(0);
  const useGyroscope = reactExports.useRef(false);
  const cameraOverride = reactExports.useRef(false);
  const skipFrameAfterEnable = reactExports.useRef(false);
  const blendInFrames = reactExports.useRef(0);
  const savedRotation = reactExports.useRef({ x: 0, y: 0, z: 0 });
  const MAX_SWIPE_GLANCE = 0.26;
  const lastMousePos = reactExports.useRef({ x: 0, y: 0 });
  reactExports.useLayoutEffect(() => {
    const wasScrollEnabled = scrollEnabledRef.current;
    scrollEnabledRef.current = scrollEnabled;
    parallaxEnabledRef.current = parallaxEnabled;
    if (scrollEnabled && !wasScrollEnabled) {
      gsapWithCSS.killTweensOf(camera.position);
      gsapWithCSS.killTweensOf(camera.rotation);
      gsapWithCSS.killTweensOf(camera.savedState);
      justEnabled.current = true;
      savedRotation.current = {
        x: camera.rotation.x,
        y: camera.rotation.y,
        z: camera.rotation.z
      };
      blendInFrames.current = 30;
      targetZ.current = camera.position.z;
      currentZ.current = camera.position.z;
      if (!wasScrollEnabled) {
        parallax.current = { x: camera.position.x, y: camera.position.y - 0.2 };
        targetParallax.current = { x: camera.position.x, y: camera.position.y - 0.2 };
      }
      const initialGlance = calculateGlance(currentZ.current, Math.floor((10 - currentZ.current) / segmentLength));
      glanceOffset.current = initialGlance;
      targetGlance.current = initialGlance;
      swipeGlance.current = 0;
      targetSwipeGlance.current = 0;
      currentSegment.current = Math.floor((10 - currentZ.current) / segmentLength);
    }
  }, [scrollEnabled, parallaxEnabled, camera, parallaxIntensity]);
  const handleWheel = reactExports.useCallback((e) => {
    if (!scrollEnabledRef.current) return;
    e.preventDefault();
    const delta = e.deltaY * scrollSpeed;
    targetZ.current -= delta;
    unlockAchievement("corridor_explore");
  }, [scrollSpeed, unlockAchievement]);
  const handleKeyDown = reactExports.useCallback((e) => {
    if (!scrollEnabledRef.current) return;
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const keyScrollMap = {
      "ArrowDown": 100,
      "ArrowUp": -100,
      "PageDown": 400,
      "PageUp": -400,
      " ": 200
      // Spacebar
    };
    const delta = keyScrollMap[e.key];
    if (delta !== void 0) {
      e.preventDefault();
      targetZ.current -= delta * scrollSpeed;
      unlockAchievement("corridor_explore");
    }
    if (parallaxEnabledRef.current) {
      if (e.key === "ArrowLeft") {
        targetSwipeGlance.current = Math.max(-MAX_SWIPE_GLANCE, targetSwipeGlance.current - 0.08);
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        targetSwipeGlance.current = Math.min(MAX_SWIPE_GLANCE, targetSwipeGlance.current + 0.08);
        e.preventDefault();
      }
    }
  }, [scrollSpeed, MAX_SWIPE_GLANCE, unlockAchievement]);
  const handleMouseMove = reactExports.useCallback((e) => {
    const normalizedX = e.clientX / window.innerWidth * 2 - 1;
    const normalizedY = e.clientY / window.innerHeight * 2 - 1;
    lastMousePos.current = { x: normalizedX, y: normalizedY };
    if (!parallaxEnabledRef.current) return;
    targetParallax.current.x = normalizedX * parallaxIntensity;
    targetParallax.current.y = -normalizedY * parallaxIntensity * 0.5;
  }, [parallaxIntensity]);
  const handleTouchStart = reactExports.useCallback((e) => {
    touchStart.current.x = e.touches[0].clientX;
    touchStart.current.y = e.touches[0].clientY;
  }, []);
  const handleTouchMove = reactExports.useCallback((e) => {
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    if (scrollEnabledRef.current) {
      const deltaY = (touchStart.current.y - currentY) * scrollSpeed * 1.5;
      targetZ.current -= deltaY;
      unlockAchievement("corridor_explore");
    }
    if (parallaxEnabledRef.current) {
      const deltaX = (touchStart.current.x - currentX) * 3e-3;
      targetSwipeGlance.current += deltaX;
      targetSwipeGlance.current = Math.max(-MAX_SWIPE_GLANCE, Math.min(MAX_SWIPE_GLANCE, targetSwipeGlance.current));
    }
    touchStart.current.x = currentX;
    touchStart.current.y = currentY;
  }, [scrollSpeed, MAX_SWIPE_GLANCE]);
  const handleDeviceOrientation = reactExports.useCallback((e) => {
    if (!parallaxEnabledRef.current || !useGyroscope.current) return;
    if (e.gamma === null && e.beta === null) return;
    const gamma = e.gamma || 0;
    const beta = e.beta || 0;
    const clampedGamma = Math.max(-45, Math.min(45, gamma));
    const clampedBeta = Math.max(0, Math.min(90, beta)) - 45;
    targetParallax.current.x = clampedGamma / 45 * parallaxIntensity;
    targetParallax.current.y = -(clampedBeta / 45) * parallaxIntensity * 0.5;
  }, [parallaxIntensity]);
  const requestGyroscopePermission = reactExports.useCallback(async () => {
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      try {
        const permission = await DeviceOrientationEvent.requestPermission();
        if (permission === "granted") {
          useGyroscope.current = true;
          window.addEventListener("deviceorientation", handleDeviceOrientation);
        }
      } catch (error) {
      }
    } else {
      useGyroscope.current = true;
      window.addEventListener("deviceorientation", handleDeviceOrientation);
    }
  }, [handleDeviceOrientation]);
  reactExports.useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("keydown", handleKeyDown);
    const scrollObserver = Observer.create({
      target: window,
      type: "wheel,touch,pointer",
      onWheel: (e) => {
        handleWheel(e.event);
      },
      onPress: (e) => {
        if (e.event.touches && e.event.touches.length > 0) {
          handleTouchStart(e.event);
        }
      },
      onDrag: (e) => {
        if (e.event.touches && e.event.touches.length > 0) {
          handleTouchMove(e.event);
        }
      }
    });
    requestGyroscopePermission();
    return () => {
      scrollObserver.kill();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("deviceorientation", handleDeviceOrientation);
    };
  }, [handleWheel, handleMouseMove, handleKeyDown, handleTouchStart, handleTouchMove, handleDeviceOrientation, requestGyroscopePermission]);
  useFrame(() => {
    if (cameraOverride.current) {
      return;
    }
    if (skipFrameAfterEnable.current) {
      skipFrameAfterEnable.current = false;
      return;
    }
    const scrollActive = scrollEnabledRef.current;
    const parallaxActive = parallaxEnabledRef.current;
    if (!scrollActive && !parallaxActive) {
      return;
    }
    if (parallaxActive) {
      const parallaxSmoothing = justEnabled.current ? 0.02 : smoothing * 0.8;
      parallax.current.x = MathUtils.lerp(parallax.current.x, targetParallax.current.x, parallaxSmoothing);
      parallax.current.y = MathUtils.lerp(parallax.current.y, targetParallax.current.y, parallaxSmoothing);
      swipeGlance.current = MathUtils.lerp(swipeGlance.current, targetSwipeGlance.current, 0.08);
    }
    if (justEnabled.current && Math.abs(parallax.current.x - targetParallax.current.x) < 0.01) {
      justEnabled.current = false;
    }
    if (scrollActive) {
      currentZ.current = MathUtils.lerp(currentZ.current, targetZ.current, smoothing);
      targetGlance.current = calculateGlance(currentZ.current, currentSegment.current);
      const isReleasing = Math.abs(targetGlance.current) < Math.abs(glanceOffset.current);
      const lerpSpeed = isReleasing ? 0.08 : 0.03;
      glanceOffset.current = MathUtils.lerp(glanceOffset.current, targetGlance.current, lerpSpeed);
      camera.position.z = currentZ.current;
      camera.position.x = parallax.current.x;
      camera.position.y = 0.2 + parallax.current.y;
      const lookX = parallax.current.x * 0.3 + glanceOffset.current * 3 + swipeGlance.current * 4;
      if (blendInFrames.current > 0) {
        camera.lookAt(lookX, 0.13 + parallax.current.y, currentZ.current - 10);
        const targetRotation = {
          x: camera.rotation.x,
          y: camera.rotation.y,
          z: camera.rotation.z
        };
        const blendFactor = 1 - blendInFrames.current / 30;
        camera.rotation.x = MathUtils.lerp(savedRotation.current.x, targetRotation.x, blendFactor);
        camera.rotation.y = MathUtils.lerp(savedRotation.current.y, targetRotation.y, blendFactor);
        camera.rotation.z = MathUtils.lerp(savedRotation.current.z, targetRotation.z, blendFactor);
        blendInFrames.current--;
      } else {
        camera.lookAt(lookX, 0.13 + parallax.current.y, currentZ.current - 10);
      }
      const segment = Math.floor((10 - currentZ.current) / segmentLength);
      if (segment !== currentSegment.current) {
        currentSegment.current = segment;
      }
    } else if (parallaxActive) {
      camera.position.x = parallax.current.x;
      camera.position.y = 0.2 + parallax.current.y;
      const lookX = parallax.current.x * 0.3 + swipeGlance.current * 4;
      camera.lookAt(lookX, 0.13 + parallax.current.y, camera.position.z - 10);
    }
  });
  const calculateGlance = reactExports.useCallback((z, segment) => {
    const zOffset = 10 - segment * segmentLength;
    let bestStrength = 0;
    let bestDir = 0;
    const START_DIST = 15;
    const PEAK_DIST = 8;
    const END_DIST = -2;
    for (const door of DOOR_POSITIONS) {
      const doorGlobalZ = zOffset + door.z;
      const dist = z - doorGlobalZ;
      let strength = 0;
      if (dist > PEAK_DIST && dist < START_DIST) {
        strength = (START_DIST - dist) / (START_DIST - PEAK_DIST);
      } else if (dist <= PEAK_DIST && dist > END_DIST) {
        strength = (dist - END_DIST) / (PEAK_DIST - END_DIST);
      }
      if (strength > 0) {
        const easedStrength = strength * (2 - strength);
        const dir = door.side === "left" ? -1 : 1;
        if (easedStrength > bestStrength) {
          bestStrength = easedStrength;
          bestDir = dir;
        }
      }
    }
    return bestDir * bestStrength * glanceIntensity * 3.5;
  }, [segmentLength, glanceIntensity]);
  const setCameraOverride = reactExports.useCallback((active) => {
    cameraOverride.current = active;
    if (!active) {
      const z = camera.position.z;
      targetZ.current = z;
      currentZ.current = z;
      const initSegment = Math.floor((10 - z) / segmentLength);
      currentSegment.current = initSegment;
      parallax.current = { x: camera.position.x, y: camera.position.y - 0.2 };
      targetParallax.current = { x: camera.position.x, y: camera.position.y - 0.2 };
      const initialGlance = calculateGlance(z, initSegment);
      const currentRotationY = camera.rotation.y;
      const parallaxContribution = parallax.current.x * 0.3;
      const derivedGlance = (currentRotationY - parallaxContribution) / 3;
      const diff = Math.abs(derivedGlance - initialGlance);
      if (diff > 0.02) {
        glanceOffset.current = derivedGlance;
        targetGlance.current = initialGlance;
      } else {
        glanceOffset.current = initialGlance;
        targetGlance.current = initialGlance;
      }
      skipFrameAfterEnable.current = true;
      swipeGlance.current = 0;
      targetSwipeGlance.current = 0;
    }
  }, [camera, calculateGlance, segmentLength]);
  return {
    getCurrentSegment: () => currentSegment.current,
    getCameraZ: () => currentZ.current,
    setCameraOverride,
    // Allow external code to take over camera
    requestGyroscopePermission
    // Expose for UI button (iOS needs user interaction)
  };
};
const SignSystem = (props) => {
  const groupRef = reactExports.useRef();
  const signTexture = useTexture("./textures/entrance/sign.webp");
  const mountTexture = useTexture("./textures/entrance/belka.webp");
  const timeOffset = reactExports.useMemo(() => Math.random() * 100, []);
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.elapsedTime + timeOffset;
      const windSway = Math.sin(time * 2) * 0.05;
      groupRef.current.rotation.x = windSway;
      groupRef.current.rotation.y = 0;
    }
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("group", { ...props, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("mesh", { position: [-0.05, 2.05, 0.65], children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [2.7, 0.4] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("meshBasicMaterial", { color: "#e0e0e0", map: mountTexture, transparent: true, side: DoubleSide })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "group",
      {
        ref: groupRef,
        position: [0, 1.9, 0.6],
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "mesh",
          {
            position: [0, -0.5, 0],
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("planeGeometry", { args: [2, 1] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "meshBasicMaterial",
                {
                  color: "#e0e0e0",
                  map: signTexture,
                  transparent: true,
                  side: DoubleSide,
                  depthWrite: false
                }
              )
            ]
          }
        )
      }
    )
  ] });
};
const ENTRANCE_DOORS_Z = 22;
const Experience = ({ isLoaded, onSceneReady, performanceTier }) => {
  const { hasEntered, markEntered, enterRoom, isTeleporting, isInRoom, pendingDoorClick } = useScene();
  const { camera } = useThree();
  const { setCameraOverride } = useInfiniteCamera({
    segmentLength: 80,
    scrollSpeed: 0.025,
    parallaxIntensity: 0.4,
    smoothing: 0.06,
    scrollEnabled: hasEntered && !isTeleporting && !isInRoom,
    parallaxEnabled: hasEntered && !isTeleporting && !isInRoom
  });
  const handleEntranceComplete = reactExports.useCallback(() => {
    markEntered();
  }, [markEntered]);
  const handleDoorEnter = reactExports.useCallback((doorId) => {
    enterRoom(doorId);
  }, [enterRoom]);
  const isLowTier = performanceTier === "LOW";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(RoomWarmup, { onWarmupComplete: onSceneReady, isLowTier }),
    !hasEntered && /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyCorridor, { camera }),
    !hasEntered && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EntranceDoors,
      {
        position: [0, 0, ENTRANCE_DOORS_Z],
        onComplete: handleEntranceComplete
      }
    ),
    !hasEntered && /* @__PURE__ */ jsxRuntimeExports.jsx(SignSystem, { position: [0, 0, ENTRANCE_DOORS_Z] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      InfiniteCorridorManager,
      {
        onDoorEnter: handleDoorEnter,
        hideDoorsForSegments: hasEntered ? [] : [-1],
        clipSegmentNeg1: !hasEntered,
        setCameraOverride
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TeleportRoom, {})
  ] });
};
export {
  Experience as default
};
