// Asset: yellow_totem_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'yellow_totem_block',
  name: 'Yellow Totem Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'puzzle_trigger', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['totem', 'block', 'yellow', 'puzzle', 'temple', 'trigger', 'rune', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the totem cap or crown for stacking blocks, idols, or VFX beacons',
    slot_1: 'Front plinth offering ledge for trigger orbs, keys, or glowing status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sun_ochre',
      options: ['sun_ochre', 'amber_temple', 'jade_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownCrest: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sun Ochre Totem',
      values: { colorway: 'sun_ochre', accentColor: '', blockHeight: 1.04, hasSideWings: true, hasCrownCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pillar Block',
      values: { colorway: 'amber_temple', accentColor: '', blockHeight: 0.84, hasSideWings: false, hasCrownCrest: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Temple Monolith',
      values: { colorway: 'sun_ochre', accentColor: '#FF9E2C', blockHeight: 1.28, hasSideWings: true, hasCrownCrest: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Rune Totem',
      values: { colorway: 'jade_gold', accentColor: '#00E5FF', blockHeight: 1.12, hasSideWings: true, hasCrownCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wingless Crowned Idol',
      values: { colorway: 'amber_temple', accentColor: '#FF3B6B', blockHeight: 1.16, hasSideWings: false, hasCrownCrest: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'red_totem_block',
    'blue_totem_block',
    'stone_pressure_pedestal',
    'temple_rune_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sun_ochre', 'amber_temple', 'jade_gold'], 'sun_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.84, 1.28, 1.04);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasSideWings, hasCrownCrest, nightMode, scale: scaleVal
  });

  const profile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sun_ochre:    { yellow: '#F2C12E', trim: '#C26A27', bronze: '#D4A24C', basalt: '#3B3532', ivory: '#FFF5E1', core: '#FF9E2C' },
    amber_temple: { yellow: '#F5B82E', trim: '#9E472A', bronze: '#C7923E', basalt: '#342E2D', ivory: '#FBEED7', core: '#FF3B6B' },
    jade_gold:    { yellow: '#E6B935', trim: '#2E7D63', bronze: '#D6AE52', basalt: '#2E3836', ivory: '#F5F2E6', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sun_ochre;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const footH = 0.036 * S;
  const plinthH = 0.115 * S;
  const capH = 0.095 * S;
  const bodyW = 0.82 * S;
  const bodyD = 0.82 * S;
  const bodyH = Math.max(0.54 * S, blockHeight * S - footH - plinthH - capH);
  const plinthW = bodyW + 0.10 * S;
  const plinthD = bodyD + 0.10 * S;
  const capW = bodyW + 0.075 * S;
  const capD = bodyD + 0.075 * S;
  const plinthY = footH + plinthH * 0.5;
  const bodyY = footH + plinthH + bodyH * 0.5 - 0.012 * S;
  const capY = footH + plinthH + bodyH + capH * 0.5 - 0.024 * S;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const coreY = bodyY + bodyH * 0.30;
  const browY = bodyY + bodyH * 0.14;
  const eyeY = bodyY + bodyH * 0.02;
  const eyeX = bodyW * 0.21;
  const noseY = bodyY - bodyH * 0.07;
  const mouthY = bodyY - bodyH * 0.27;
  const crownTopY = capY + capH * 0.5 + (hasCrownCrest ? 0.19 * S : 0.018 * S);

  const L = strictLayout({
    S, footH, plinthH, capH, bodyW, bodyD, bodyH,
    plinthW, plinthD, capW, capD, plinthY, bodyY, capY,
    frontZ, backZ, coreY, browY, eyeY, eyeX, noseY, mouthY, crownTopY
  });

  const matYellow = makeMat('mat_totem_yellow', 'primary_surface', {
    color: pal.yellow, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: profile.weatheringPreset
  });
  const matTrim = makeMat('mat_totem_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: profile.weatheringPreset
  });
  const matBronze = makeMat('mat_totem_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBasalt = makeMat('mat_totem_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matIvory = makeMat('mat_totem_ivory', 'organic_skin', {
    color: pal.ivory, roughness: 0.44, metalness: 0.02
  });
  const matCore = makeMat('mat_totem_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sun_ochre;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_totem_yellow) matByName.mat_totem_yellow.color.set(p.yellow);
    if (matByName.mat_totem_trim) matByName.mat_totem_trim.color.set(p.trim);
    if (matByName.mat_totem_bronze) matByName.mat_totem_bronze.color.set(p.bronze);
    if (matByName.mat_totem_basalt) matByName.mat_totem_basalt.color.set(p.basalt);
    if (matByName.mat_totem_ivory) matByName.mat_totem_ivory.color.set(p.ivory);
    if (matByName.mat_totem_core) {
      matByName.mat_totem_core.color.set(cHex);
      setDayEmissive(matByName.mat_totem_core, cHex, 0.22);
      setNightEmissive(matByName.mat_totem_core, cHex, 1.45);
    }
  });

  // 1. Stepped Plinth & Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, 2.4, 0.96));
  const plinthMesh = markNamedPart(makeMesh('totem_plinth', plinthGeo, matBasalt));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.012 * S, 0.16 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`totem_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBronze);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.095 * S), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Primary Sculpted Yellow Totem Block
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.062 * S, 2, 2.35, 0.94));
  const bodyMesh = markNamedPart(makeMesh('totem_body', bodyGeo, matYellow));
  bodyMesh.position.set(0, L.bodyY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner Bronze Straps & Domed Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.bodyH * 0.88, 0.068 * S, 0.014 * S, 1, 2.8));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`totem_corner_${tag}`, cornerGeo, matBronze);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), L.bodyY, sz * (L.bodyD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`totem_rivet_${tag}`, rivetGeo, matBronze);
      rivetTop.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.bodyY + L.bodyH * 0.34, sz * (L.bodyD * 0.5 + 0.014 * S));
      animGroup.add(rivetTop);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Carved Front Totem Face (+Z)
  const faceFrameGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.80, 0.044 * S, 0.052 * S, 0.016 * S, 0.012 * S, { upAxis: '+z' });
  const faceFrame = markNamedPart(makeMesh('totem_face_frame', faceFrameGeo, matTrim));
  faceFrame.position.set(0, L.bodyY, L.frontZ + 0.008 * S);
  animGroup.add(faceFrame);
  faceFrameGeo.dispose();

  // Heavy Sculpted Chevron Brow
  const browPts = [
    [-L.bodyW * 0.34, 0.048 * S],
    [0, 0.014 * S],
    [L.bodyW * 0.34, 0.048 * S],
    [L.bodyW * 0.31, -0.026 * S],
    [0, -0.056 * S],
    [-L.bodyW * 0.31, -0.026 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.056 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('totem_brow_ridge', browGeo, matYellow));
  browMesh.position.set(0, L.browY, L.frontZ + 0.024 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  // Twin Glowing Totem Eyes inside Bronze Bezels
  const bezelPts = [
    [-0.088 * S, 0],
    [0, 0.068 * S],
    [0.088 * S, 0],
    [0, -0.062 * S]
  ];
  const eyeBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1
  }));
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const bezel = makeMesh(`totem_eye_bezel_${side}`, eyeBezelGeo, matBasalt);
    bezel.position.set(sx * L.eyeX, L.eyeY, L.frontZ + 0.018 * S);
    animGroup.add(bezel);

    const gem = makeMesh(`totem_eye_gem_${side}`, eyeGemGeo, matCore, false);
    gem.scale.set(1.15, 0.85, 0.65);
    gem.position.set(sx * L.eyeX, L.eyeY, L.frontZ + 0.038 * S);
    animGroup.add(gem);
  }
  eyeBezelGeo.dispose();
  eyeGemGeo.dispose();

  // Stepped Geometric Totem Nose
  const nosePts = [
    [-0.046 * S, 0.088 * S],
    [0.046 * S, 0.088 * S],
    [0.072 * S, -0.058 * S],
    [-0.072 * S, -0.058 * S]
  ];
  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.062 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const noseMesh = markNamedPart(makeMesh('totem_nose', noseGeo, matYellow));
  noseMesh.position.set(0, L.noseY, L.frontZ + 0.026 * S);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  // Carved Grinning Totem Mouth + Blocky Ivory Teeth
  const mouthW = L.bodyW * 0.54;
  const mouthH = 0.145 * S;
  const mouthGeo = makeRecessedPanel(mouthW, mouthH, 0.042 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
  const mouthMesh = markNamedPart(makeMesh('totem_mouth_recess', mouthGeo, matBasalt));
  mouthMesh.position.set(0, L.mouthY, L.frontZ + 0.018 * S);
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.036 * S, 0.010 * S, 1, 2.6));
  const toothOffsets = [-0.145 * S, -0.048 * S, 0.048 * S, 0.145 * S];
  for (const [tIdx, tx] of toothOffsets.entries()) {
    const tooth = makeMesh(`totem_tooth_${tIdx + 1}`, toothGeo, matIvory);
    tooth.position.set(tx, L.mouthY + (tIdx % 2 === 0 ? 0.010 * S : -0.010 * S), L.frontZ + 0.032 * S);
    tooth.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Forehead Energy Core (Mounted on core_pivot)
  const rCoreBezel = 0.062 * S;
  const coreBezelGeo = new THREE.TorusGeometry(rCoreBezel, 0.016 * S, 8, 14);
  const coreBezel = makeMesh('totem_core_bezel', coreBezelGeo, matBronze);
  coreBezel.position.set(0, L.coreY, L.frontZ + 0.026 * S);
  animGroup.add(coreBezel);
  coreBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.frontZ + 0.034 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.046 * S, 0)));
  const coreGem = markNamedPart(makeMesh('totem_core_gem', coreGemGeo, matCore, false));
  coreGem.scale.set(1.0, 1.0, 0.62);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 4. Optional Carved Side Ear-Wings (Structure Knob: hasSideWings)
  if (hasSideWings) {
    const wingPts = [
      [0, 0.19 * S],
      [0.14 * S, 0.22 * S],
      [0.18 * S, 0.08 * S],
      [0.13 * S, -0.02 * S],
      [0.17 * S, -0.14 * S],
      [0.11 * S, -0.22 * S],
      [0, -0.18 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.072 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.16 * S, 0.11 * S, 0.012 * S, 1, 2.8));
    const wingGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const wing = markNamedPart(makeMesh(`totem_side_wing_${side}`, wingGeo, matYellow));
      wing.scale.x = sx;
      wing.position.set(sx * (L.bodyW * 0.5 - 0.025 * S), L.bodyY + 0.03 * S, 0);
      animGroup.add(wing);

      const bracket = makeMesh(`totem_wing_bracket_${side}`, bracketGeo, matBronze);
      bracket.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyY + 0.03 * S, 0);
      animGroup.add(bracket);

      const wGem = makeMesh(`totem_wing_gem_${side}`, wingGemGeo, matCore, false);
      wGem.position.set(sx * (L.bodyW * 0.5 + 0.115 * S), L.bodyY + 0.07 * S, 0);
      animGroup.add(wGem);
    }
    wingGeo.dispose();
    bracketGeo.dispose();
    wingGemGeo.dispose();
  }

  // Side Carved Rune Decals (+X and -X)
  const matSideRuneDecal = makeCanvasDecal('mat_totem_side_rune', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4218';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(36, 36, w - 72, h - 72);
    ctx2d.fillStyle = '#7A4218';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.lineTo(w - 64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 58);
    ctx2d.lineTo(64, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F5C842';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.12 });

  const sideDecalY = hasSideWings ? -0.18 * S : 0;
  const sideDecalSize = hasSideWings ? 0.24 * S : 0.42 * S;
  mountSurfaceDecal('totem_side_decal_l', bodyMesh, matSideRuneDecal, [sideDecalSize, sideDecalSize], {
    face: '+x', offsetUV: [0, sideDecalY], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('totem_side_decal_r', bodyMesh, matSideRuneDecal, [sideDecalSize, sideDecalSize], {
    face: '-x', offsetUV: [0, sideDecalY], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Back Architectural Detail (-Z)
  const backPlaqueGeo = makeRecessedPanel(L.bodyW * 0.62, L.bodyH * 0.56, 0.038 * S, 0.042 * S, 0.014 * S, 0.010 * S, { upAxis: '-z' });
  const backPlaque = markNamedPart(makeMesh('totem_back_plaque', backPlaqueGeo, matTrim));
  backPlaque.position.set(0, L.bodyY, L.backZ - 0.008 * S);
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.048 * S, 0.034 * S, 0.010 * S, 1, 2.8));
  for (const [rIdx, ry] of [[1, L.bodyY + L.bodyH * 0.35], [2, L.bodyY - L.bodyH * 0.35]]) {
    const rib = makeMesh(`totem_back_rib_${rIdx}`, backRibGeo, matBronze);
    rib.position.set(0, ry, L.backZ - 0.006 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const matBackSunDecal = makeCanvasDecal('mat_totem_back_sun', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B3532';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C12E';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
      ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.22) * w * 0.20, h * 0.5 + Math.sin(a + 0.22) * h * 0.20);
      ctx2d.lineTo(w * 0.5 + Math.cos(a - 0.22) * w * 0.20, h * 0.5 + Math.sin(a - 0.22) * h * 0.20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });
  mountSurfaceDecal('totem_back_medallion', backPlaque, matBackSunDecal, [L.bodyW * 0.40, L.bodyW * 0.40], {
    face: '-z', shape: 'circle', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Top Cap Slab & Optional Sun-Crown Crest (Structure Knob: hasCrownCrest)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.024 * S, 2, 2.4, 1.04));
  const capMesh = markNamedPart(makeMesh('totem_cap_slab', capGeo, matTrim));
  capMesh.position.set(0, L.capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const rTopRing = L.capW * 0.28;
  const topRingGeo = new THREE.TorusGeometry(rTopRing, 0.022 * S, 8, 18);
  const topRing = makeMesh('totem_top_ring', topRingGeo, matBronze);
  topRing.rotation.x = Math.PI * 0.5;
  topRing.position.set(0, L.capY + L.capH * 0.5 + 0.004 * S, 0);
  animGroup.add(topRing);
  topRingGeo.dispose();

  if (hasCrownCrest) {
    const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.075 * S, L.bodyD * 0.56, 0.018 * S, 2, 2.4, 0.90));
    const crownBase = markNamedPart(makeMesh('totem_crown_tier', crownBaseGeo, matYellow));
    crownBase.position.set(0, L.capY + L.capH * 0.5 + 0.028 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const rayPts = [
      [-0.042 * S, 0],
      [-0.026 * S, 0.135 * S],
      [0, 0.165 * S],
      [0.026 * S, 0.135 * S],
      [0.042 * S, 0]
    ];
    const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rayPts, 0.036 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const rayConfigs = [
      { id: 'c', x: 0, rz: 0, sy: 1.08 },
      { id: 'l', x: 0.15 * S, rz: -0.24, sy: 0.88 },
      { id: 'r', x: -0.15 * S, rz: 0.24, sy: 0.88 }
    ];
    for (const rc of rayConfigs) {
      const ray = makeMesh(`totem_crown_ray_${rc.id}`, rayGeo, matBronze);
      ray.position.set(rc.x, L.capY + L.capH * 0.5 + 0.045 * S, 0);
      ray.rotation.z = rc.rz;
      ray.scale.y = rc.sy;
      animGroup.add(ray);
    }
    rayGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
    const finial = makeMesh('totem_crown_finial', finialGeo, matCore, false);
    finial.position.set(0, L.capY + L.capH * 0.5 + 0.145 * S, 0.028 * S);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH, L.plinthD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_totem_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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