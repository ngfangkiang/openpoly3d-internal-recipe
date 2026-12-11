// Asset: life_preserver_ring | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Stylized maritime life preserver ring with reflective bands, braided grab-line, optional strobe beacon & dock cradle.

export const meta = {
  id: 'life_preserver_ring',
  name: 'Life Preserver Ring',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'safety_equipment', 'customizable_colorway'],
  sceneTags: ['harbor', 'nautical', 'lifebuoy', 'rescue', 'fishing', 'dock', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    center_hole: 'Center opening of the life preserver ring for hanging on dock hooks or boat rails',
    beacon_clip: 'Side grab-line becket clip anchor for rescue strobes, whistles, or small tools',
    top_stack: 'Top rim anchor for hanging lanyards, signal flags, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coast_guard',
      options: ['coast_guard', 'harbor_navy', 'vintage_cork']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.98,
      step: 0.04
    },
    hasDockStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStrobeBeacon: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Coast Guard Harbor Lifebuoy',
      values: { colorway: 'coast_guard', accentColor: '', ringDiameter: 0.76, hasDockStand: true, hasStrobeBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vintage Cork Ring',
      values: { colorway: 'vintage_cork', accentColor: '', ringDiameter: 0.58, hasDockStand: false, hasStrobeBeacon: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Navy Pier Lifebuoy',
      values: { colorway: 'harbor_navy', accentColor: '', ringDiameter: 0.96, hasDockStand: true, hasStrobeBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Rescue Strobe Active',
      values: { colorway: 'coast_guard', accentColor: '#FF9E2C', ringDiameter: 0.78, hasDockStand: true, hasStrobeBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Rescue Ring',
      values: { colorway: 'harbor_navy', accentColor: '#00E5FF', ringDiameter: 0.84, hasDockStand: false, hasStrobeBeacon: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dock_bollard',
    'harbor_lantern_post',
    'coiled_nautical_rope',
    'wooden_tackle_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coast_guard', 'harbor_navy', 'vintage_cork'], 'coast_guard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringDiameter = clamp(options.ringDiameter, 0.58, 0.98, 0.76);
  const hasDockStand = options.hasDockStand !== undefined ? Boolean(options.hasDockStand) : true;
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringDiameter, hasDockStand, hasStrobeBeacon, nightMode, scale: scaleVal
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
    coast_guard:  { ring: '#E04B2A', band: '#F7F3EA', strap: '#B8341B', rope: '#D8C49B', wood: '#8E623B', brass: '#D4A24C', iron: '#363E47', strobe: '#FF9E2C', plaqueBg: '#23303E' },
    harbor_navy:  { ring: '#F4F1EA', band: '#28538A', strap: '#1E3C66', rope: '#E2D4B4', wood: '#7B5434', brass: '#DCAD56', iron: '#2E3642', strobe: '#00E5FF', plaqueBg: '#1B2D48' },
    vintage_cork: { ring: '#D9A76A', band: '#C93B4B', strap: '#5A3A22', rope: '#C8B082', wood: '#6E4726', brass: '#C79642', iron: '#3D3834', strobe: '#FF9E2C', plaqueBg: '#3A281A' }
  };
  const pal = PALETTES[colorway] || PALETTES.coast_guard;
  const strobeHex = resolveHex(accentColor, pal.strobe);

  const S = scaleVal;
  const rOuter = ringDiameter * 0.5 * S;
  const rTube = clamp(ringDiameter * 0.118, 0.072, 0.114, 0.090) * S;
  const rMajor = rOuter - rTube;
  const rInner = rMajor - rTube;
  const rRope = 0.0145 * S;
  const rRivet = 0.011 * S;
  const standBaseH = 0.068 * S;
  const standW = Math.max(0.62 * S, rOuter * 1.68);
  const standD = 0.30 * S;
  const ringCenterY = hasDockStand ? (standBaseH + rOuter + 0.022 * S) : rOuter;
  const smoothVal = clamp(roleProfile.smoothness || 2.35, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, rOuter, rTube, rMajor, rInner, rRope, rRivet,
    standBaseH, standW, standD, ringCenterY, smoothVal,
    hasDockStand, hasStrobeBeacon
  });

  const matRing = makeMat('mat_lifebuoy_ring', 'primary_surface', {
    color: pal.ring,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: colorway === 'vintage_cork' ? 'cork' : 'cloth_fold',
    normalScale: 0.28,
    weathering: 'subtle'
  });
  const matBand = makeMat('mat_lifebuoy_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.28,
    metalness: 0.10,
    weathering: 'subtle'
  });
  const matStrap = makeMat('mat_lifebuoy_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.32
  });
  const matRope = makeMat('mat_lifebuoy_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.45
  });
  const matWood = makeMat('mat_dock_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_strobe_housing', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_strobe_lens', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matStrobe = makeMat('mat_strobe_core', 'emissive_core', {
    color: strobeHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: strobeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: strobeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: strobeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coast_guard;
    const sHex = rHex(applied.accentColor, p.strobe);
    if (matByName.mat_lifebuoy_ring) matByName.mat_lifebuoy_ring.color.set(p.ring);
    if (matByName.mat_lifebuoy_band) matByName.mat_lifebuoy_band.color.set(p.band);
    if (matByName.mat_lifebuoy_strap) matByName.mat_lifebuoy_strap.color.set(p.strap);
    if (matByName.mat_lifebuoy_rope) matByName.mat_lifebuoy_rope.color.set(p.rope);
    if (matByName.mat_dock_wood) matByName.mat_dock_wood.color.set(p.wood);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_strobe_housing) matByName.mat_strobe_housing.color.set(p.iron);
    if (matByName.mat_strobe_core) {
      matByName.mat_strobe_core.color.set(sHex);
      setDayEmissive(matByName.mat_strobe_core, sHex, 0.20);
      setNightEmissive(matByName.mat_strobe_core, sHex, 1.55);
    }
  });

  // 1. Primary Hero Torus Body + Inner Seam Bead
  const ringPts = [];
  const ringSteps = lodSeg(36, 24);
  for (let i = 0; i < ringSteps; i++) {
    const a = (i / ringSteps) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rMajor, L.ringCenterY + Math.sin(a) * L.rMajor, 0]);
  }
  const ringGeo = makeTaperedTube(ringPts, L.rTube, lodSeg(40, 24), lodSeg(18, 12), {
    closed: true,
    profile: 'round'
  });
  const ringMesh = markNamedPart(makeMesh('ring_body', ringGeo, matRing));
  animGroup.add(ringMesh);
  ringGeo.dispose();

  const seamPts = [];
  const seamSteps = lodSeg(28, 18);
  const rSeamLoop = L.rInner + 0.005 * S;
  for (let i = 0; i < seamSteps; i++) {
    const a = (i / seamSteps) * Math.PI * 2;
    seamPts.push([Math.cos(a) * rSeamLoop, L.ringCenterY + Math.sin(a) * rSeamLoop, 0]);
  }
  const seamGeo = makeTaperedTube(seamPts, 0.013 * S, lodSeg(32, 20), 8, {
    closed: true,
    profile: 'round'
  });
  const seamMesh = markNamedPart(makeMesh('ring_inner_seam', seamGeo, matBand));
  animGroup.add(seamMesh);
  seamGeo.dispose();

  // 2. Four Quartered Reflective Bands + Becket Straps + Brass Eyebolts & Front/Back Rivets
  const becketAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  const eyeboltGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  becketAngles.forEach((ang, idx) => {
    const n = idx + 1;
    const bandArcPts = [];
    const bandHalfSpan = 0.23;
    for (let j = 0; j <= 6; j++) {
      const a = ang - bandHalfSpan + (j / 6) * (bandHalfSpan * 2);
      bandArcPts.push([Math.cos(a) * L.rMajor, L.ringCenterY + Math.sin(a) * L.rMajor, 0]);
    }
    const bandGeo = makeTaperedTube(bandArcPts, L.rTube + 0.007 * S, 10, lodSeg(16, 10), {
      profile: 'round',
      capEnds: true
    });
    const bandMesh = markNamedPart(makeMesh(`ring_band_${n}`, bandGeo, matBand));
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const strapArcPts = [];
    const strapHalfSpan = 0.088;
    for (let j = 0; j <= 4; j++) {
      const a = ang - strapHalfSpan + (j / 4) * (strapHalfSpan * 2);
      strapArcPts.push([Math.cos(a) * L.rMajor, L.ringCenterY + Math.sin(a) * L.rMajor, 0]);
    }
    const strapGeo = makeTaperedTube(strapArcPts, L.rTube + 0.013 * S, 6, lodSeg(14, 10), {
      profile: 'round',
      capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh(`ring_becket_${n}`, strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const cx = Math.cos(ang);
    const sy = Math.sin(ang);
    const eyeMesh = makeMesh(`ring_eyebolt_${n}`, eyeboltGeo, matBrass);
    eyeMesh.position.set(cx * (L.rOuter + 0.012 * S), L.ringCenterY + sy * (L.rOuter + 0.012 * S), 0);
    eyeMesh.rotation.z = ang;
    eyeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeMesh);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const rivet = makeMesh(`ring_rivet_${zTag}_${n}`, rivetGeo, matBrass);
      rivet.position.set(cx * L.rMajor, L.ringCenterY + sy * L.rMajor, sz * (L.rTube + 0.014 * S));
      animGroup.add(rivet);
    }
  });
  eyeboltGeo.dispose();
  rivetGeo.dispose();

  // 3. Four Braided Perimeter Grab-Line Rope Arcs (Catenary Loops)
  for (let i = 0; i < 4; i++) {
    const a0 = becketAngles[i];
    const a1 = becketAngles[(i + 1) % 4] + (i === 3 ? Math.PI * 2 : 0);
    const ropePts = [];
    const segs = 8;
    for (let j = 0; j <= segs; j++) {
      const t = j / segs;
      const a = a0 + (a1 - a0) * t;
      const arch = Math.sin(t * Math.PI);
      const rRad = L.rOuter + 0.014 * S + arch * (0.056 * S);
      const sagY = -arch * 0.012 * S;
      const waveZ = Math.sin(t * Math.PI * 2) * (0.004 * S) * (rand() > 0.5 ? 1 : -1);
      const px = Math.cos(a) * rRad;
      let py = L.ringCenterY + Math.sin(a) * rRad + sagY;
      if (!L.hasDockStand && py < L.rRope + 0.006 * S) {
        py = L.rRope + 0.006 * S;
      }
      ropePts.push([px, py, waveZ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, lodSeg(14, 10), 8, {
      profile: 'round',
      capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh(`grab_rope_${i + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // 4. Front & Back Maritime Stencil Plaques (Top Rim @ 90 deg)
  const matRingDecal = makeCanvasDecal('mat_ring_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESCUE 01', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.14 });

  const plaqueW = 0.17 * S;
  const plaqueH = 0.062 * S;
  const plaqueD = 0.020 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.007 * S, 1, 2.8));
  for (const [tag, sz, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`ring_plaque_${tag}`, plaqueGeo, matBrass));
    plaque.position.set(0, L.ringCenterY + L.rMajor, sz * (L.rTube - 0.001 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`ring_stencil_${tag}`, plaque, matRingDecal, [plaqueW * 0.88, plaqueH * 0.80], {
      face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  plaqueGeo.dispose();

  // 5. Optional Water-Activated Rescue Strobe Beacon (Right-Lower Becket Asymmetry)
  if (L.hasStrobeBeacon) {
    const anchorAng = becketAngles[3]; // 315 deg (+X, -Y)
    const ax = Math.cos(anchorAng) * (L.rOuter + 0.015 * S);
    const ay = L.ringCenterY + Math.sin(anchorAng) * (L.rOuter + 0.015 * S);
    const bx = ax + 0.045 * S;
    const by = Math.max(0.115 * S, ay - 0.095 * S);
    const bz = 0.025 * S;

    const lanyardPts = [
      [ax, ay, 0],
      [ax + 0.028 * S, ay - 0.032 * S, 0.014 * S],
      [bx, by + 0.064 * S, bz]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0075 * S, 10, 6, { profile: 'round', capEnds: true });
    const lanyardMesh = markNamedPart(makeMesh('strobe_lanyard', lanyardGeo, matRope));
    animGroup.add(lanyardMesh);
    lanyardGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 10);
    const shackleMesh = makeMesh('strobe_shackle', shackleGeo, matBrass);
    shackleMesh.position.set(bx, by + 0.068 * S, bz);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const bodyGeo = makeLatheProfile([
      [0, -0.056 * S],
      [0.022 * S, -0.056 * S],
      [0.032 * S, -0.044 * S],
      [0.034 * S, 0.016 * S],
      [0.028 * S, 0.024 * S],
      [0, 0.024 * S]
    ], lodSeg(16, 10));
    const strobeBody = markNamedPart(makeMesh('strobe_body', bodyGeo, matIron));
    strobeBody.position.set(bx, by, bz);
    animGroup.add(strobeBody);
    bodyGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0.012 * S],
      [0.038 * S, 0.012 * S],
      [0.038 * S, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(16, 10));
    const strobeCollar = makeMesh('strobe_collar', collarGeo, matBrass);
    strobeCollar.position.set(bx, by, bz);
    animGroup.add(strobeCollar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0.024 * S],
      [0.030 * S, 0.024 * S],
      [0.029 * S, 0.050 * S],
      [0.020 * S, 0.064 * S],
      [0, 0.068 * S]
    ], lodSeg(16, 10));
    const strobeLens = markNamedPart(makeMesh('strobe_lens', lensGeo, matGlass, false));
    strobeLens.position.set(bx, by, bz);
    animGroup.add(strobeLens);
    lensGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [bx, by + 0.045 * S, bz], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
    const coreMesh = makeMesh('strobe_led_core', coreGeo, matStrobe, false);
    corePivot.add(coreMesh);
    coreGeo.dispose();
  }

  // 6. Optional Weathered Oak Harbor Dock Cradle + Brass Brackets + Mooring Cleat & Coiled Throw-Rope
  if (L.hasDockStand) {
    const plinthGeo = makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.016 * S, 2, L.smoothVal, 0.94);
    const plinthMesh = markNamedPart(makeMesh('dock_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.standBaseH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const chockW = 0.088 * S;
    const chockH = 0.125 * S;
    const chockD = 0.21 * S;
    const chockPts = [
      [-chockW * 0.5, 0],
      [chockW * 0.42, chockH],
      [-chockW * 0.25, chockH * 0.72],
      [-chockW * 0.5, chockH * 0.48]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, chockD, 0.010 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, chockD + 0.022 * S, 0.008 * S, 1, 2.8));
    const boltGeo = new THREE.SphereGeometry(0.009 * S, 6, 5);
    const chockOffsetX = L.rOuter * 0.42;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const chock = markNamedPart(makeMesh(`dock_chock_${sideTag}`, chockGeo, matWood));
      chock.position.set(sx * chockOffsetX, L.standBaseH - 0.010 * S, 0);
      if (sx < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);

      const bracket = makeMesh(`dock_bracket_${sideTag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (chockOffsetX + chockW * 0.36), L.standBaseH + 0.022 * S, 0);
      animGroup.add(bracket);

      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`dock_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
        bolt.position.set(sx * (chockOffsetX + chockW * 0.38), L.standBaseH + 0.028 * S, sz * (chockD * 0.5 + 0.010 * S));
        animGroup.add(bolt);
      }
    }
    chockGeo.dispose();
    bracketGeo.dispose();
    boltGeo.dispose();

    // Brass Mooring Cleat + Coiled Throw-Rope on Left End (-X)
    const cleatX = -(L.standW * 0.39);
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.8));
    const cleatBase = markNamedPart(makeMesh('dock_cleat_base', cleatBaseGeo, matBrass));
    cleatBase.position.set(cleatX, L.standBaseH + 0.008 * S, 0.055 * S);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const hornPts = [
      [-0.062 * S, 0.018 * S],
      [0.062 * S, 0.018 * S],
      [0.042 * S, 0.004 * S],
      [0.018 * S, 0.004 * S],
      [0.014 * S, -0.020 * S],
      [-0.014 * S, -0.020 * S],
      [-0.018 * S, 0.004 * S],
      [-0.042 * S, 0.004 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.022 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const cleatHorn = markNamedPart(makeMesh('dock_cleat_horn', hornGeo, matBrass));
    cleatHorn.position.set(cleatX, L.standBaseH + 0.036 * S, 0.055 * S);
    animGroup.add(cleatHorn);
    hornGeo.dispose();

    for (let k = 0; k < 3; k++) {
      const coilPts = [];
      const rCoil = (0.056 - k * 0.006) * S;
      const yCoil = L.standBaseH + 0.008 * S + k * (0.016 * S);
      for (let j = 0; j < 18; j++) {
        const a = (j / 18) * Math.PI * 2;
        coilPts.push([cleatX + Math.cos(a) * rCoil, yCoil, -0.048 * S + Math.sin(a) * (rCoil * 0.82)]);
      }
      const coilGeo = makeTaperedTube(coilPts, 0.0105 * S, 18, 7, { closed: true, profile: 'round' });
      const coilMesh = makeMesh(`throw_rope_coil_${k + 1}`, coilGeo, matRope);
      animGroup.add(coilMesh);
      coilGeo.dispose();
    }

    // Front Maritime Dock Plaque Decal
    const matDockDecal = makeCanvasDecal('mat_dock_plaque_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
        bgColor: pal.plaqueBg,
        primaryColor: pal.brass,
        accentColor: '#FFF6E5'
      });
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(w * 0.30, h * 0.18, w * 0.64, h * 0.64);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIER 04 SAFETY', w * 0.62, h * 0.52, w * 0.58);
    }, { width: 256, height: 96, roughness: 0.34, metalness: 0.16 });

    mountSurfaceDecal('dock_front_plaque', plinthMesh, matDockDecal, [0.22 * S, 0.050 * S], {
      face: '+z',
      offsetUV: [0.02 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('center_hole', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('beacon_clip', animGroup, [
    Math.cos(becketAngles[3]) * (L.rOuter + 0.02 * S),
    L.ringCenterY + Math.sin(becketAngles[3]) * (L.rOuter + 0.02 * S),
    0
  ], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.ringCenterY + L.rOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(ringMesh, {
    name: 'col_lifebuoy_ring',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasDockStand) {
    addAutoCollider(animGroup, {
      name: 'col_lifebuoy_assembly',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: L.hasDockStand ? 'bottom-only' : 'auto-bottom',
    rigMetrics: {}
  });
}