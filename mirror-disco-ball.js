// Asset: mirror_disco_ball | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Motorized ceiling-hung faceted mirror disco ball with rotary spindle, chain drop, and optional pin-spot halo ring.
// Hardware: rotary_mechanism (rotor_pivot Y-spin 12 RPM) | PBR: mirror clearcoat + matte grout + day/night emissive.

export const meta = {
  id: 'mirror_disco_ball',
  name: 'Mirror Disco Ball',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'rotary_luminaire', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['disco', 'mirror_ball', 'lighting', 'lamp', 'party', 'club', 'stage', 'retro', 'rotary'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the spinning mirror ball for radial light-beam and sparkle VFX emitters',
    top_stack: 'Top center of the ceiling canopy plate for truss clamp or ceiling beam mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'gold_glam', 'cyber_holo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.40,
      max: 0.90,
      step: 0.05
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.18,
      max: 0.64,
      step: 0.04
    },
    hasSpotlightRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Club Silver',
      values: { colorway: 'classic_silver', accentColor: '', ballDiameter: 0.62, dropLength: 0.36, hasSpotlightRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lounge Ball',
      values: { colorway: 'classic_silver', accentColor: '', ballDiameter: 0.42, dropLength: 0.20, hasSpotlightRing: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ballroom Gold',
      values: { colorway: 'gold_glam', accentColor: '', ballDiameter: 0.86, dropLength: 0.56, hasSpotlightRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cyber Holo Night Club',
      values: { colorway: 'cyber_holo', accentColor: '#00E5FF', ballDiameter: 0.68, dropLength: 0.36, hasSpotlightRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long-Drop Gold Pendant',
      values: { colorway: 'gold_glam', accentColor: '#FF3B6B', ballDiameter: 0.74, dropLength: 0.52, hasSpotlightRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_pinspot_light',
    'retro_dj_turntable',
    'neon_club_sign',
    'velvet_rope_stanchion'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'gold_glam', 'cyber_holo'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.40, 0.90, 0.62);
  const dropLength = clamp(options.dropLength, 0.18, 0.64, 0.36);
  const hasSpotlightRing = options.hasSpotlightRing !== undefined ? Boolean(options.hasSpotlightRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, dropLength, hasSpotlightRing, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_silver: {
      mirrorBright: '#E8F0F8',
      mirrorMid: '#B9C8DA',
      grout: '#252A33',
      motorBody: '#353C48',
      hardware: '#C4D0DC',
      accent: '#00E5FF',
      spotlight: '#FFE8B0'
    },
    gold_glam: {
      mirrorBright: '#F6D365',
      mirrorMid: '#D4A24C',
      grout: '#2C2218',
      motorBody: '#3D2E22',
      hardware: '#E5B95C',
      accent: '#FF9E2C',
      spotlight: '#FFCF70'
    },
    cyber_holo: {
      mirrorBright: '#D8ECFF',
      mirrorMid: '#9B8CE8',
      grout: '#1C1D2B',
      motorBody: '#282C42',
      hardware: '#A8B8D0',
      accent: '#FF3B6B',
      spotlight: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const ledHex = resolveHex(accentColor, pal.accent);
  const spotHex = resolveHex(accentColor, pal.spotlight);

  const S = scaleVal;
  const rBall = (ballDiameter * 0.5) * S;
  const dropLen = dropLength * S;
  const capProtrude = 0.032 * S;
  const ballCenterY = rBall + capProtrude;
  const ballTopY = ballCenterY + rBall;
  const motorH = 0.145 * S;
  const rMotor = Math.max(0.105 * S, rBall * 0.34);
  const canopyH = 0.038 * S;
  const rCanopy = rMotor * 1.38;
  const motorBotY = ballTopY + dropLen;
  const motorMidY = motorBotY + motorH * 0.5;
  const canopyBotY = motorBotY + motorH;
  const canopyTopY = canopyBotY + canopyH;
  const rHaloRing = rBall * 0.88 + 0.06 * S;
  const haloRingY = motorBotY + motorH * 0.28;
  const rChainWire = 0.0085 * S;

  const L = strictLayout({
    S,
    rBall,
    dropLen,
    capProtrude,
    ballCenterY,
    ballTopY,
    motorH,
    rMotor,
    canopyH,
    rCanopy,
    motorBotY,
    motorMidY,
    canopyBotY,
    canopyTopY,
    rHaloRing,
    haloRingY,
    rChainWire,
    hasSpotlightRing
  });

  const matMirrorBright = makeMat('mat_disco_mirror_bright', 'glass_clear', {
    color: pal.mirrorBright,
    roughness: 0.10,
    metalness: 0.56,
    hdrMetalness: 0.92,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
    aoAxis: 'uniform'
  });
  const matMirrorMid = makeMat('mat_disco_mirror_mid', 'glass_clear', {
    color: pal.mirrorMid,
    roughness: 0.14,
    metalness: 0.52,
    hdrMetalness: 0.88,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10,
    aoAxis: 'uniform'
  });
  const matMirrorSparkle = makeMat('mat_disco_mirror_sparkle', 'emissive_core', {
    color: pal.mirrorBright,
    roughness: 0.10,
    metalness: 0.35,
    hdrMetalness: 0.72,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matGroutCore = makeMat('mat_disco_grout', 'secondary_trim', {
    color: pal.grout,
    roughness: 0.88,
    metalness: 0.04,
    aoAxis: 'uniform'
  });
  const matRubber = makeMat('mat_disco_rubber', 'secondary_trim', {
    color: '#22262E',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMotorBody = makeMat('mat_disco_motor_body', 'primary_surface', {
    color: pal.motorBody,
    roughness: 0.44,
    metalness: 0.18,
    hdrMetalness: 0.36,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_disco_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSpotLens = makeMat('mat_disco_spot_lens', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matLedCore = makeMat('mat_disco_led_core', 'emissive_core', {
    color: spotHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: spotHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: spotHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: spotHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const lHex = rHex(applied.accentColor, p.accent);
    const sHex = rHex(applied.accentColor, p.spotlight);
    if (matByName.mat_disco_mirror_bright) matByName.mat_disco_mirror_bright.color.set(p.mirrorBright);
    if (matByName.mat_disco_mirror_mid) matByName.mat_disco_mirror_mid.color.set(p.mirrorMid);
    if (matByName.mat_disco_grout) matByName.mat_disco_grout.color.set(p.grout);
    if (matByName.mat_disco_motor_body) matByName.mat_disco_motor_body.color.set(p.motorBody);
    if (matByName.mat_disco_hardware) matByName.mat_disco_hardware.color.set(p.hardware);
    if (matByName.mat_disco_mirror_sparkle) {
      matByName.mat_disco_mirror_sparkle.color.set(p.mirrorBright);
      setDayEmissive(matByName.mat_disco_mirror_sparkle, lHex, 0.14);
      setNightEmissive(matByName.mat_disco_mirror_sparkle, lHex, 1.25);
    }
    if (matByName.mat_disco_led_core) {
      matByName.mat_disco_led_core.color.set(sHex);
      setDayEmissive(matByName.mat_disco_led_core, sHex, 0.18);
      setNightEmissive(matByName.mat_disco_led_core, sHex, 1.45);
    }
  });

  function buildTileMosaicGeos(radius) {
    const buckets = [
      { pos: [], norm: [], uv: [] },
      { pos: [], norm: [], uv: [] },
      { pos: [], norm: [], uv: [] }
    ];
    const vN = new THREE.Vector3();
    const vT = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vUp = new THREE.Vector3(0, 1, 0);
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    const pC = new THREE.Vector3();
    const e1 = new THREE.Vector3();
    const e2 = new THREE.Vector3();
    const fn = new THREE.Vector3();

    const pushTri = (b, a, c, d, ua, va, uc, vc, ud, vd) => {
      e1.subVectors(c, a);
      e2.subVectors(d, a);
      fn.crossVectors(e1, e2).normalize();
      b.pos.push(a.x, a.y, a.z, c.x, c.y, c.z, d.x, d.y, d.z);
      b.norm.push(fn.x, fn.y, fn.z, fn.x, fn.y, fn.z, fn.x, fn.y, fn.z);
      b.uv.push(ua, va, uc, vc, ud, vd);
    };

    const pushQuad = (b, q0, q1, q2, q3) => {
      pushTri(b, q0, q1, q2, 0, 0, 1, 0, 1, 1);
      pushTri(b, q0, q2, q3, 0, 0, 1, 1, 0, 1);
    };

    const rings = 9;
    const maxLat = 1.18;
    const dLat = (maxLat * 2) / rings;
    const baseThick = 0.011 * S;
    const faceInset = 0.86;
    const gapFactor = 0.88;
    let tileCounter = 0;

    for (let ri = 0; ri < rings; ri++) {
      const lat = -maxLat + (ri + 0.5) * dLat;
      const cosLat = Math.cos(lat);
      const sinLat = Math.sin(lat);
      const circum = 2 * Math.PI * radius * cosLat;
      const tileH = radius * dLat * gapFactor;
      const cols = Math.max(8, Math.round(circum / (radius * dLat)));
      const dLon = (2 * Math.PI) / cols;
      const tileW = (circum / cols) * gapFactor;
      const halfW = tileW * 0.5;
      const halfH = tileH * 0.5;
      const lonOffset = (ri % 2) * (dLon * 0.5);

      for (let ci = 0; ci < cols; ci++) {
        tileCounter += 1;
        const lon = ci * dLon + lonOffset;
        vN.set(Math.sin(lon) * cosLat, sinLat, Math.cos(lon) * cosLat).normalize();
        vT.crossVectors(vUp, vN).normalize();
        vB.crossVectors(vN, vT).normalize();

        const jitter = (rand() - 0.5) * 0.0022 * S;
        const rInner = radius - baseThick;
        const rOuter = radius + 0.004 * S + jitter;

        const isSparkle = (tileCounter % 11 === 0) && (ri >= 1 && ri <= rings - 2);
        const bucketIdx = isSparkle ? 2 : ((ri + ci) % 2 === 0 ? 0 : 1);
        const bucket = buckets[bucketIdx];

        const cornersIn = [];
        const cornersOut = [];
        const signs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        for (const [sx, sy] of signs) {
          pA.copy(vN).multiplyScalar(rInner)
            .addScaledVector(vT, sx * halfW)
            .addScaledVector(vB, sy * halfH);
          cornersIn.push(pA.clone());

          pB.copy(vN).multiplyScalar(rOuter)
            .addScaledVector(vT, sx * halfW * faceInset)
            .addScaledVector(vB, sy * halfH * faceInset);
          cornersOut.push(pB.clone());
        }

        pushQuad(bucket, cornersOut[0], cornersOut[1], cornersOut[2], cornersOut[3]);
        pushQuad(bucket, cornersIn[0], cornersIn[1], cornersOut[1], cornersOut[0]);
        pushQuad(bucket, cornersIn[1], cornersIn[2], cornersOut[2], cornersOut[1]);
        pushQuad(bucket, cornersIn[2], cornersIn[3], cornersOut[3], cornersOut[2]);
        pushQuad(bucket, cornersIn[3], cornersIn[0], cornersOut[0], cornersOut[3]);
      }
    }

    return buckets.map((b) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(b.pos, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(b.norm, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(b.uv, 2));
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      return geo;
    });
  }

  // ---- Stationary Ceiling Canopy & Motor Housing ----
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 0.92, 0],
    [L.rCanopy, L.canopyH * 0.25],
    [L.rCanopy, L.canopyH * 0.82],
    [L.rCanopy * 0.92, L.canopyH],
    [0, L.canopyH]
  ], 24));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_plate', canopyGeo, matHardware));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const damperGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 1.08, 0],
    [L.rMotor * 1.12, 0.012 * S],
    [L.rMotor * 1.08, 0.022 * S],
    [0, 0.022 * S]
  ], 22);
  const damperMesh = makeMesh('motor_damper_gasket', damperGeo, matRubber);
  damperMesh.position.set(0, L.canopyBotY - 0.014 * S, 0);
  animGroup.add(damperMesh);
  damperGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`canopy_bolt_${bi + 1}`, boltGeo, matMotorBody);
    bolt.position.set(Math.cos(ang) * L.rCanopy * 0.78, L.canopyBotY - 0.004 * S, Math.sin(ang) * L.rCanopy * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.34, 0],
    [L.rMotor * 0.34, 0.024 * S],
    [L.rMotor * 0.26, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const topCollar = makeMesh('canopy_conduit_collar', topCollarGeo, matMotorBody);
  topCollar.position.set(0, L.canopyTopY - 0.006 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.52, 0],
    [L.rMotor * 0.62, L.motorH * 0.08],
    [L.rMotor * 0.96, L.motorH * 0.14],
    [L.rMotor, L.motorH * 0.24],
    [L.rMotor, L.motorH * 0.44],
    [L.rMotor * 0.94, L.motorH * 0.48],
    [L.rMotor, L.motorH * 0.54],
    [L.rMotor, L.motorH * 0.74],
    [L.rMotor * 0.94, L.motorH * 0.78],
    [L.rMotor, L.motorH * 0.84],
    [L.rMotor * 0.96, L.motorH * 0.96],
    [0, L.motorH]
  ], 24));
  const motorMesh = markNamedPart(makeMesh('motor_housing', motorGeo, matMotorBody));
  motorMesh.position.set(0, L.motorBotY, 0);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  const motorTrimRingGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 1.04, 0],
    [L.rMotor * 1.06, 0.014 * S],
    [L.rMotor * 1.04, 0.026 * S],
    [0, 0.026 * S]
  ], 24);
  const motorTrimRing = makeMesh('motor_lower_bezel', motorTrimRingGeo, matHardware);
  motorTrimRing.position.set(0, L.motorBotY + L.motorH * 0.12, 0);
  animGroup.add(motorTrimRing);
  motorTrimRingGeo.dispose();

  // Front control badge + glowing status LED + nameplate decal
  const badgeW = L.rMotor * 0.78;
  const badgeH = L.motorH * 0.42;
  const badgeD = 0.024 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, badgeD, 0.005 * S, 2, 2.5));
  const badgeMesh = markNamedPart(makeMesh('motor_control_plate', badgeGeo, matHardware));
  badgeMesh.position.set(0, L.motorMidY + 0.006 * S, L.rMotor - 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const statusLed = makeMesh('motor_status_led', statusLedGeo, matLedCore, false);
  statusLed.position.set(badgeW * 0.32, L.motorMidY + 0.006 * S, L.rMotor + badgeD * 0.5 - 0.001 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const matMotorLabel = makeCanvasDecal('mat_motor_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4D0DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RPM 12', 22, h * 0.52, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });
  mountSurfaceDecal('motor_front_decal', badgeMesh, matMotorLabel, [badgeW * 0.82, badgeH * 0.74], {
    face: '+z',
    offsetUV: [-badgeW * 0.05, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear power junction box & strain-relief cord loop (back_34 detail)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rMotor * 0.64, L.motorH * 0.46, 0.042 * S, 0.008 * S, 2, 2.6));
  const jboxMesh = markNamedPart(makeMesh('motor_rear_jbox', jboxGeo, matMotorBody));
  jboxMesh.position.set(0, L.motorMidY + 0.012 * S, -(L.rMotor + 0.006 * S));
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.motorMidY + 0.022 * S, -(L.rMotor + 0.022 * S)],
    [0, L.motorMidY + 0.046 * S, -(L.rMotor + 0.058 * S)],
    [0, L.canopyBotY + 0.006 * S, -(L.rCanopy * 0.78)],
    [0, L.canopyBotY + 0.018 * S, -(L.rCanopy * 0.56)]
  ], 0.008 * S, 14, 8);
  const cordMesh = makeMesh('motor_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // ---- Optional Pin-Spot Spotlight Halo Ring (Structure Knob) ----
  if (L.hasSpotlightRing) {
    const haloGeo = new THREE.TorusGeometry(L.rHaloRing, 0.015 * S, 10, 32);
    haloGeo.rotateX(Math.PI * 0.5);
    const haloMesh = markNamedPart(makeMesh('spotlight_halo_ring', haloGeo, matHardware));
    haloMesh.position.set(0, L.haloRingY, 0);
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const podBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.048 * S],
      [0.022 * S, -0.048 * S],
      [0.028 * S, -0.036 * S],
      [0.028 * S, 0.028 * S],
      [0.032 * S, 0.038 * S],
      [0.025 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 16));
    const podLensGeo = new THREE.SphereGeometry(0.023 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const podEmitGeo = new THREE.CylinderGeometry(0.019 * S, 0.019 * S, 0.008 * S, 12);

    const aimTarget = new THREE.Vector3(0, L.ballCenterY, 0);
    for (let si = 0; si < 4; si++) {
      const armAng = si * (Math.PI * 0.5);
      const ax = Math.cos(armAng);
      const az = Math.sin(armAng);
      makeStrutBetween(
        `spotlight_arm_${si + 1}`,
        [ax * (L.rMotor * 0.85), L.haloRingY + 0.014 * S, az * (L.rMotor * 0.85)],
        [ax * L.rHaloRing, L.haloRingY, az * L.rHaloRing],
        [0.012 * S, 0.009 * S],
        matMotorBody,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );

      const podAng = armAng + Math.PI * 0.25;
      const px = Math.cos(podAng) * L.rHaloRing;
      const pz = Math.sin(podAng) * L.rHaloRing;
      const podY = L.haloRingY - 0.038 * S;

      makeStrutBetween(
        `pinspot_yoke_${si + 1}`,
        [px, L.haloRingY, pz],
        [px * 0.96, podY + 0.012 * S, pz * 0.96],
        0.008 * S,
        matHardware,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );

      const podGroup = new THREE.Group();
      podGroup.name = `pinspot_pod_${si + 1}`;
      podGroup.position.set(px * 0.96, podY, pz * 0.96);
      const dirToBall = aimTarget.clone().sub(podGroup.position).normalize();
      podGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirToBall);

      const body = markNamedPart(makeMesh(`pinspot_body_${si + 1}`, podBodyGeo, matMotorBody));
      podGroup.add(body);

      const emitter = makeMesh(`pinspot_emitter_${si + 1}`, podEmitGeo, matLedCore, false);
      emitter.position.set(0, 0.036 * S, 0);
      podGroup.add(emitter);

      const lens = makeMesh(`pinspot_lens_${si + 1}`, podLensGeo, matSpotLens, false);
      lens.position.set(0, 0.038 * S, 0);
      podGroup.add(lens);

      animGroup.add(podGroup);
    }
    podBodyGeo.dispose();
    podLensGeo.dispose();
    podEmitGeo.dispose();
  }

  // ---- Rotary Assembly (rotor_pivot centered at ball center, Y-axis spin) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'rotary_luminaire',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  // Dark matte grout core sphere
  const coreGeo = new THREE.SphereGeometry(L.rBall - 0.008 * S, 24, 16);
  const coreMesh = markNamedPart(makeMesh('disco_grout_core', coreGeo, matGroutCore));
  rotorPivot.add(coreMesh);
  coreGeo.dispose();

  // Faceted raised mirror tile mosaic (3 material layers: bright, mid, localized sparkle)
  const [geoBright, geoMid, geoSparkle] = buildTileMosaicGeos(L.rBall);
  const tilesBright = markNamedPart(makeMesh('disco_tiles_bright', geoBright, matMirrorBright));
  const tilesMid = markNamedPart(makeMesh('disco_tiles_mid', geoMid, matMirrorMid));
  const tilesSparkle = markNamedPart(makeMesh('disco_tiles_sparkle', geoSparkle, matMirrorSparkle, false));
  rotorPivot.add(tilesBright, tilesMid, tilesSparkle);
  geoBright.dispose();
  geoMid.dispose();
  geoSparkle.dispose();

  // Top & bottom polar metallic crown caps
  const rCap = L.rBall * 0.42;
  const capBaseY = L.rBall * 0.89;
  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [rCap, -0.016 * S],
    [rCap * 1.03, 0.004 * S],
    [rCap * 0.84, 0.022 * S],
    [rCap * 0.42, 0.032 * S],
    [rCap * 0.34, 0.044 * S],
    [0, 0.044 * S]
  ], 24));
  const topCap = markNamedPart(makeMesh('disco_top_cap', topCapGeo, matHardware));
  topCap.position.set(0, capBaseY, 0);
  rotorPivot.add(topCap);
  topCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const rAng = (ri * Math.PI * 2) / 6;
    const riv = makeMesh(`disco_cap_rivet_${ri + 1}`, rivetGeo, matMotorBody);
    riv.position.set(Math.cos(rAng) * rCap * 0.72, capBaseY + 0.022 * S, Math.sin(rAng) * rCap * 0.72);
    rotorPivot.add(riv);
  }
  rivetGeo.dispose();

  const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [rCap * 0.22, -0.030 * S],
    [rCap * 0.34, -0.018 * S],
    [rCap * 0.88, -0.010 * S],
    [rCap * 1.02, 0.004 * S],
    [rCap, 0.018 * S],
    [0, 0.018 * S]
  ], 24));
  const botCap = markNamedPart(makeMesh('disco_bottom_cap', botCapGeo, matHardware));
  botCap.position.set(0, -capBaseY, 0);
  rotorPivot.add(botCap);
  botCapGeo.dispose();

  // Top hanging eyelet, suspension chain links, and motor drive spindle
  const eyeletY = L.rBall + 0.028 * S;
  const eyeletGeo = new THREE.TorusGeometry(0.024 * S, L.rChainWire, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('disco_top_eyelet', eyeletGeo, matHardware));
  eyeletMesh.position.set(0, eyeletY, 0);
  rotorPivot.add(eyeletMesh);
  eyeletGeo.dispose();

  const spindleTopLocalY = L.rBall + L.dropLen + 0.022 * S;
  const spindleGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.020 * S, -0.044 * S],
    [0.024 * S, -0.022 * S],
    [0.016 * S, -0.014 * S],
    [0.016 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const spindleMesh = markNamedPart(makeMesh('motor_drive_spindle', spindleGeo, matHardware));
  spindleMesh.position.set(0, spindleTopLocalY, 0);
  rotorPivot.add(spindleMesh);
  spindleGeo.dispose();

  const chainStartY = eyeletY + 0.020 * S;
  const chainEndY = spindleTopLocalY - 0.038 * S;
  const chainSpan = Math.max(0.05 * S, chainEndY - chainStartY);
  const linkPitch = 0.036 * S;
  const linkCount = Math.max(2, Math.round(chainSpan / linkPitch));
  const actualPitch = chainSpan / linkCount;
  const linkGeo = new THREE.TorusGeometry(actualPitch * 0.62, L.rChainWire * 0.92, 8, 14);
  linkGeo.scale(0.64, 1.0, 1.0);

  for (let li = 0; li < linkCount; li++) {
    const linkY = chainStartY + (li + 0.5) * actualPitch;
    const link = makeMesh(`suspension_chain_link_${li + 1}`, linkGeo, matHardware);
    link.position.set(0, linkY, 0);
    link.rotation.y = (li % 2 === 0) ? Math.PI * 0.5 : 0;
    rotorPivot.add(link);
  }
  linkGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('vfx_origin', rotorPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });

  addAutoCollider([coreMesh, tilesBright], {
    name: 'col_disco_sphere',
    type: 'sphere',
    parentNode: rotorPivot,
    layer: 'prop'
  });
  addAutoCollider([motorMesh, canopyMesh], {
    name: 'col_motor_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}