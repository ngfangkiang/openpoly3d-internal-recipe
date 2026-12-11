// Asset: observer_vision_ward | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted arcane sentinel ward with rune plinth, fluted totem shaft, configurable wing/prong frame, and gimbaling vision eye.
// Rig: static_diorama + core_pivot (energy_core) + optional ring_outer_pivot (vfx_spinner), day/night emissive decoupled.

export const meta = {
  id: 'observer_vision_ward',
  name: 'Observer Vision Ward',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'vision_beacon', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['ward', 'observer', 'vision', 'beacon', 'totem', 'arcane', 'moba', 'trigger', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the floating vision eye for aura rings, true-sight pulses, or reveal beams',
    top_stack: 'Crown apex above the ward frame for status icons or overhead ward timers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'radiant_sentinel',
      options: ['radiant_sentinel', 'dire_obsidian', 'arcane_elven']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.35,
      max: 2.05,
      step: 0.05
    },
    hasHaloRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingStyle: {
      type: 'select',
      group: 'structure',
      default: 'dual_wings',
      options: ['dual_wings', 'tri_prongs', 'crown_cage']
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
      label: 'Radiant Sentinel Ward',
      values: { colorway: 'radiant_sentinel', accentColor: '', wardHeight: 1.68, hasHaloRing: true, wingStyle: 'dual_wings', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Ward',
      values: { colorway: 'arcane_elven', accentColor: '', wardHeight: 1.35, hasHaloRing: false, wingStyle: 'tri_prongs', nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sanctuary Beacon',
      values: { colorway: 'radiant_sentinel', accentColor: '', wardHeight: 2.05, hasHaloRing: true, wingStyle: 'crown_cage', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nightwatch True-Sight',
      values: { colorway: 'dire_obsidian', accentColor: '#00E5FF', wardHeight: 1.75, hasHaloRing: true, wingStyle: 'dual_wings', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dire Crown Totem',
      values: { colorway: 'dire_obsidian', accentColor: '#FF9E2C', wardHeight: 1.55, hasHaloRing: false, wingStyle: 'crown_cage', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sentry_truesight_ward',
    'arcane_teleport_pad',
    'bounty_rune_pedestal',
    'healing_fountain_shrine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['radiant_sentinel', 'dire_obsidian', 'arcane_elven'], 'radiant_sentinel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wardHeight = clamp(options.wardHeight, 1.35, 2.05, 1.68);
  const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
  const wingStyle = pick(options.wingStyle, ['dual_wings', 'tri_prongs', 'crown_cage'], 'dual_wings');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wardHeight, hasHaloRing, wingStyle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    radiant_sentinel: {
      stone: '#727B88',
      iron: '#39404A',
      brass: '#D4A24C',
      wrap: '#785032',
      banner: '#2F6FD6',
      sclera: '#F6F2E8',
      glow: '#FFAE2B'
    },
    dire_obsidian: {
      stone: '#3D414C',
      iron: '#262A32',
      brass: '#B87B3E',
      wrap: '#5C2C34',
      banner: '#B53344',
      sclera: '#E6DCE2',
      glow: '#FF3B6B'
    },
    arcane_elven: {
      stone: '#B8C2CE',
      iron: '#536070',
      brass: '#DFC078',
      wrap: '#5A4A3A',
      banner: '#2E8660',
      sclera: '#F2FAFC',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.radiant_sentinel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = wardHeight * S;
  const plinthH = 0.14 * S;
  const stepH = 0.085 * S;
  const plinthTopY = plinthH + stepH;
  const rPlinth = 0.30 * S;
  const rStep = 0.215 * S;
  const rShaftBase = 0.105 * S;
  const rShaftMid = 0.072 * S;
  const rShaftTop = 0.095 * S;
  const cradleY = H * 0.64;
  const shaftBotY = plinthTopY - 0.02 * S;
  const shaftTopY = cradleY + 0.02 * S;
  const cradleH = 0.14 * S;
  const rCradleTop = 0.185 * S;
  const rEye = 0.148 * S;
  const eyeCenterY = cradleY + cradleH + rEye * 1.18;
  const rHalo = rEye * 1.88;
  const topCapY = eyeCenterY + (wingStyle === 'crown_cage' ? rEye * 2.15 : rEye * 1.75);

  const L = strictLayout({
    S, H, plinthH, stepH, plinthTopY,
    rPlinth, rStep, rShaftBase, rShaftMid, rShaftTop,
    cradleY, shaftBotY, shaftTopY, cradleH, rCradleTop,
    rEye, eyeCenterY, rHalo, topCapY
  });

  const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_ward_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_ward_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWrap = makeMat('mat_ward_wrap', 'wood_natural', {
    color: pal.wrap,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBanner = makeMat('mat_ward_banner', 'cloth_accent', {
    color: pal.banner,
    roughness: 0.82,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matSclera = makeMat('mat_ward_eye_sclera', 'primary_surface', {
    color: pal.sclera,
    roughness: 0.20,
    metalness: 0.08
  });
  const matPupil = makeMat('mat_ward_pupil', 'secondary_trim', {
    color: '#12161E',
    roughness: 0.12,
    metalness: 0.10
  });
  const matGlass = makeMat('mat_ward_glass', 'glass_clear', {
    color: '#D4F1FF',
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ward_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_ward_rune_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = w * 0.04;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - w * 0.26, cy);
    ctx2d.quadraticCurveTo(cx, cy - h * 0.22, cx + w * 0.26, cy);
    ctx2d.quadraticCurveTo(cx, cy + h * 0.22, cx - w * 0.26, cy);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.095, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.30,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.radiant_sentinel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
    if (matByName.mat_ward_iron) matByName.mat_ward_iron.color.set(p.iron);
    if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.brass);
    if (matByName.mat_ward_wrap) matByName.mat_ward_wrap.color.set(p.wrap);
    if (matByName.mat_ward_banner) matByName.mat_ward_banner.color.set(p.banner);
    if (matByName.mat_ward_eye_sclera) matByName.mat_ward_eye_sclera.color.set(p.sclera);
    if (matByName.mat_ward_emissive) {
      matByName.mat_ward_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_ward_emissive, gHex, 0.42);
      setNightEmissive(matByName.mat_ward_emissive, gHex, 1.65);
    }
    if (matByName.mat_ward_rune_decal) {
      setDayEmissive(matByName.mat_ward_rune_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_ward_rune_decal, gHex, 0.95);
    }
  });

  // 1. Grounded Octagonal Stone Plinth & Anchor Claws
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.25],
    [L.rPlinth * 0.90, L.plinthH * 0.85],
    [L.rPlinth * 0.82, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthBase = markNamedPart(makeMesh('ward_plinth_base', plinthGeo, matStone));
  plinthBase.rotation.y = Math.PI / 8;
  animGroup.add(plinthBase);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.008 * S],
    [L.rStep, L.plinthH - 0.008 * S],
    [L.rStep * 0.96, L.plinthH + L.stepH * 0.65],
    [L.rStep * 0.78, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthStep = markNamedPart(makeMesh('ward_plinth_step', stepGeo, matStone));
  plinthStep.rotation.y = Math.PI / 8;
  animGroup.add(plinthStep);
  stepGeo.dispose();

  const runeInlayGeo = new THREE.TorusGeometry(L.rStep * 0.84, 0.011 * S, 8, 24);
  const runeInlay = markNamedPart(makeMesh('ward_plinth_rune_ring', runeInlayGeo, matGlow, false));
  runeInlay.rotation.x = Math.PI * 0.5;
  runeInlay.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(runeInlay);
  runeInlayGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [0.145 * S, 0],
    [0.135 * S, 0.045 * S],
    [0.068 * S, 0.145 * S],
    [0, 0.22 * S]
  ], 0.044 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const rBolt = 0.014 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const claw = makeMesh(`ward_anchor_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(ca * (L.rStep * 0.52), 0.008 * S, sa * (L.rStep * 0.52));
    claw.rotation.y = Math.atan2(ca, sa);
    animGroup.add(claw);

    const bolt = makeMesh(`ward_plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(ca * (L.rPlinth * 0.78), L.plinthH * 0.62, sa * (L.rPlinth * 0.78));
    animGroup.add(bolt);
  }
  clawGeo.dispose();

  // Front & Back Medallion Bosses + Rune Decals
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.072 * S, -0.016 * S],
    [0.072 * S, 0.008 * S],
    [0.062 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16));
  for (const [sideTag, sz, rotX] of [['front', 1, Math.PI * 0.5], ['back', -1, -Math.PI * 0.5]]) {
    const boss = markNamedPart(makeMesh(`ward_medallion_${sideTag}`, bossGeo, matBrass));
    boss.position.set(0, L.plinthH * 0.56, sz * (L.rPlinth * 0.88));
    boss.rotation.x = rotX;
    animGroup.add(boss);

    mountSurfaceDecal(`ward_rune_sigil_${sideTag}`, boss, matRuneDecal, [0.105 * S, 0.105 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bossGeo.dispose();

  // 2. Sculpted Totem Shaft, Spiral Leather Wrap & Brass Collars
  const shaftSpan = L.shaftTopY - L.shaftBotY;
  const shaftGeo = makeLatheProfile([
    [0, L.shaftBotY],
    [L.rShaftBase * 1.12, L.shaftBotY],
    [L.rShaftBase, L.shaftBotY + shaftSpan * 0.12],
    [L.rShaftMid * 1.06, L.shaftBotY + shaftSpan * 0.42],
    [L.rShaftMid, L.shaftBotY + shaftSpan * 0.62],
    [L.rShaftTop * 0.92, L.shaftBotY + shaftSpan * 0.84],
    [L.rShaftTop * 1.18, L.shaftTopY],
    [0, L.shaftTopY]
  ], 12);
  const shaftMesh = markNamedPart(makeMesh('ward_totem_shaft', shaftGeo, matStone));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const wrapY0 = L.shaftBotY + shaftSpan * 0.24;
  const wrapY1 = L.shaftBotY + shaftSpan * 0.68;
  const evalShaftR = (y) => {
    const t = clamp((y - L.shaftBotY) / Math.max(0.01, shaftSpan), 0, 1, 0.5);
    return L.rShaftBase * (1 - t) * 0.35 + L.rShaftMid * 0.96 + (t > 0.6 ? (t - 0.6) * 0.045 * S : 0);
  };
  const wrapGeo = wrapRibbonOnSurface(evalShaftR, wrapY0, wrapY1, {
    turns: 4.5,
    samples: 44,
    thickness: 0.012 * S,
    width: 0.036 * S,
    embed: 0.002 * S,
    profile: 'strap'
  });
  const wrapMesh = markNamedPart(makeMesh('ward_shaft_wrap', wrapGeo, matWrap));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rShaftTop * 1.24, -0.026 * S],
    [L.rShaftTop * 1.32, -0.010 * S],
    [L.rShaftTop * 1.32, 0.010 * S],
    [L.rShaftTop * 1.24, 0.026 * S],
    [0, 0.026 * S]
  ], 16));
  const collarLowY = L.shaftBotY + shaftSpan * 0.18;
  const collarHighY = L.shaftBotY + shaftSpan * 0.78;

  for (const [cIdx, cy] of [[1, collarLowY], [2, collarHighY]]) {
    const collar = markNamedPart(makeMesh(`ward_brass_collar_${cIdx}`, collarGeo, matBrass));
    collar.position.set(0, cy, 0);
    animGroup.add(collar);

    for (let r = 0; r < 6; r++) {
      const ra = (r * Math.PI * 2) / 6;
      const riv = makeMesh(`ward_collar_${cIdx}_rivet_${r + 1}`, boltGeo, matIron);
      riv.scale.setScalar(0.75);
      riv.position.set(Math.cos(ra) * (L.rShaftTop * 1.31), cy, Math.sin(ra) * (L.rShaftTop * 1.31));
      animGroup.add(riv);
    }
  }
  collarGeo.dispose();
  boltGeo.dispose();

  // Hero Asymmetric Accents: +X Hanging Arcane Pennant & -X Brass Sight Scope
  const barY = collarHighY - 0.012 * S;
  const pennantBar = makeStrutBetween(
    'ward_pennant_rod',
    [L.rShaftTop * 0.7, barY, 0.01 * S],
    [L.rShaftTop * 2.15, barY - 0.018 * S, 0.02 * S],
    [0.011 * S, 0.008 * S],
    matBrass,
    { embedA: 0.015 * S, embedB: 0.004 * S, parent: animGroup }
  );
  markNamedPart(pennantBar);

  const pennantGeo = makeSubdividedSheet(0.105 * S, 0.30 * S, 0.007 * S, {
    segX: 4,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.35,
    curveZ: 0.022 * S,
    pleatAmp: 0.006 * S,
    pleatCount: 2,
    centered: false
  });
  const pennantMesh = markNamedPart(makeMesh('ward_arcane_pennant', pennantGeo, matBanner));
  pennantMesh.position.set(L.rShaftTop * 1.56, barY - 0.008 * S, 0.016 * S);
  pennantMesh.rotation.set(0.04, -0.18 + (rand() - 0.5) * 0.06, -0.05);
  pennantMesh.receiveShadow = false;
  animGroup.add(pennantMesh);
  pennantGeo.dispose();

  const scopeArm = makeStrutBetween(
    'ward_side_sensor_arm',
    [-L.rShaftTop * 0.72, collarLowY + 0.06 * S, 0.01 * S],
    [-L.rShaftTop * 1.58, collarLowY + 0.13 * S, 0.05 * S],
    [0.014 * S, 0.012 * S],
    matIron,
    { embedA: 0.015 * S, embedB: 0.012 * S, parent: animGroup }
  );
  markNamedPart(scopeArm);

  const scopeHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.088 * S, 0.012 * S, 2, 2.5));
  const scopeHousing = markNamedPart(makeMesh('ward_side_sensor_box', scopeHousingGeo, matBrass));
  scopeHousing.position.set(-L.rShaftTop * 1.62, collarLowY + 0.138 * S, 0.055 * S);
  scopeHousing.rotation.set(-0.12, -0.25, 0);
  animGroup.add(scopeHousing);
  scopeHousingGeo.dispose();

  const scopeLens = makeMesh('ward_side_sensor_lens', new THREE.SphereGeometry(0.021 * S, 10, 8), matGlow, false);
  scopeLens.scale.set(1, 1, 0.55);
  scopeLens.position.set(0, 0, 0.042 * S);
  scopeHousing.add(scopeLens);

  // 3. Flared Sentinel Cradle & Configurable Wing/Prong/Cage Frame
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cradleY],
    [L.rShaftTop * 1.15, L.cradleY],
    [L.rCradleTop * 0.76, L.cradleY + L.cradleH * 0.42],
    [L.rCradleTop, L.cradleY + L.cradleH],
    [L.rCradleTop * 0.82, L.cradleY + L.cradleH + 0.014 * S],
    [L.rCradleTop * 0.56, L.cradleY + L.cradleH * 0.65],
    [0, L.cradleY + L.cradleH * 0.58]
  ], 16));
  const cradleMesh = markNamedPart(makeMesh('ward_eye_cradle', cradleGeo, matBrass));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (let s = 0; s < 4; s++) {
    const sa = (s * Math.PI * 0.5) + Math.PI * 0.25;
    makeStrutBetween(
      `ward_cradle_strut_${s + 1}`,
      [Math.cos(sa) * (L.rShaftTop * 1.05), collarHighY, Math.sin(sa) * (L.rShaftTop * 1.05)],
      [Math.cos(sa) * (L.rCradleTop * 0.86), L.cradleY + L.cradleH * 0.75, Math.sin(sa) * (L.rCradleTop * 0.86)],
      [0.015 * S, 0.013 * S],
      matIron,
      { embedA: 0.016 * S, embedB: 0.016 * S, parent: animGroup }
    );
  }

  const cradleRimY = L.cradleY + L.cradleH * 0.78;
  if (wingStyle === 'dual_wings') {
    const wingOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.02 * S, -0.02 * S],
      [0.14 * S, 0.04 * S],
      [0.24 * S, 0.22 * S],
      [0.21 * S, 0.44 * S],
      [0.11 * S, 0.54 * S],
      [0.14 * S, 0.36 * S],
      [0.12 * S, 0.16 * S],
      [0.01 * S, 0.07 * S]
    ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const wingInnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.04 * S, 0.02 * S],
      [0.16 * S, 0.14 * S],
      [0.18 * S, 0.32 * S],
      [0.12 * S, 0.41 * S],
      [0.10 * S, 0.24 * S],
      [0.03 * S, 0.10 * S]
    ], 0.048 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const wingGroup = makeOffsetGroup(animGroup, `ward_wing_${sideTag}_frame`, {
        rot: [0, sx > 0 ? 0.18 : Math.PI - 0.18, 0],
        pos: [sx * (L.rCradleTop * 0.74), cradleRimY, -0.015 * S]
      });
      const wOuter = markNamedPart(makeMesh(`ward_wing_outer_${sideTag}`, wingOuterGeo, matIron));
      wingGroup.add(wOuter);
      const wInner = makeMesh(`ward_wing_trim_${sideTag}`, wingInnerGeo, matBrass);
      wInner.position.set(0.01 * S, 0.015 * S, 0);
      wingGroup.add(wInner);
    }
    wingOuterGeo.dispose();
    wingInnerGeo.dispose();

    const rearCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, 0],
      [0.048 * S, 0],
      [0.032 * S, 0.24 * S],
      [0, 0.34 * S],
      [-0.032 * S, 0.24 * S]
    ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const rearCrest = markNamedPart(makeMesh('ward_rear_crest', rearCrestGeo, matBrass));
    rearCrest.position.set(0, cradleRimY, -L.rCradleTop * 0.82);
    rearCrest.rotation.x = -0.22;
    animGroup.add(rearCrest);
    rearCrestGeo.dispose();
  } else if (wingStyle === 'tri_prongs') {
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    for (let p = 0; p < 3; p++) {
      const pa = (p * Math.PI * 2) / 3 + Math.PI * 0.5;
      const ca = Math.cos(pa);
      const sa = Math.sin(pa);
      const pts = [
        [ca * (L.rCradleTop * 0.72), cradleRimY - 0.02 * S, sa * (L.rCradleTop * 0.72)],
        [ca * (L.rEye * 1.62), L.eyeCenterY - L.rEye * 0.32, sa * (L.rEye * 1.62)],
        [ca * (L.rEye * 1.78), L.eyeCenterY + L.rEye * 0.55, sa * (L.rEye * 1.78)],
        [ca * (L.rEye * 1.34), L.eyeCenterY + L.rEye * 1.28, sa * (L.rEye * 1.34)]
      ];
      const prongGeo = makeTaperedTube(pts, [0.032 * S, 0.026 * S, 0.019 * S, 0.011 * S], 14, 8, {
        profile: 'd_trim',
        capEnds: true
      });
      const prong = markNamedPart(makeMesh(`ward_tri_prong_${p + 1}`, prongGeo, matIron));
      animGroup.add(prong);
      prongGeo.dispose();

      const tip = makeMesh(`ward_prong_shard_${p + 1}`, shardGeo, matGlow, false);
      tip.position.set(pts[3][0], pts[3][1] + 0.018 * S, pts[3][2]);
      tip.scale.set(0.85, 1.45, 0.85);
      animGroup.add(tip);
    }
    shardGeo.dispose();
  } else {
    const apexY = L.eyeCenterY + L.rEye * 1.72;
    for (let r = 0; r < 4; r++) {
      const ra = (r * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ra);
      const sa = Math.sin(ra);
      const ribPts = [
        [ca * (L.rCradleTop * 0.84), cradleRimY - 0.018 * S, sa * (L.rCradleTop * 0.84)],
        [ca * (L.rEye * 1.74), L.eyeCenterY - L.rEye * 0.12, sa * (L.rEye * 1.74)],
        [ca * (L.rEye * 1.66), L.eyeCenterY + L.rEye * 0.92, sa * (L.rEye * 1.66)],
        [ca * (0.045 * S), apexY, sa * (0.045 * S)]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.024 * S, 0.020 * S, 0.018 * S, 0.016 * S], 14, 8, {
        profile: 'rect',
        capEnds: true
      });
      const rib = markNamedPart(makeMesh(`ward_cage_rib_${r + 1}`, ribGeo, matBrass));
      animGroup.add(rib);
      ribGeo.dispose();
    }
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, apexY - 0.02 * S],
      [0.095 * S, apexY - 0.02 * S],
      [0.072 * S, apexY + 0.035 * S],
      [0.034 * S, apexY + 0.095 * S],
      [0, apexY + 0.18 * S]
    ], 8));
    const finial = markNamedPart(makeMesh('ward_crown_finial', finialGeo, matIron));
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 4. Floating Vision Eye Core (`core_pivot`) & Optional Orbiting Astrolabe Halo (`ring_outer_pivot`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.eyeCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 25], y: [-180, 180] },
    idleMotion: { bobAmpMeters: 0.026, bobHz: 0.85 }
  }));

  const eyeOrb = markNamedPart(makeMesh('ward_eye_sclera', new THREE.SphereGeometry(L.rEye, 18, 14), matSclera));
  eyeOrb.userData.allowFloat = true;
  corePivot.add(eyeOrb);

  // Armored brass upper/lower eyelid hoods framing the eye
  const lidGeo = new THREE.SphereGeometry(L.rEye * 1.07, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.34);
  const upperLid = markNamedPart(makeMesh('ward_eye_lid_upper', lidGeo, matBrass));
  upperLid.rotation.x = -0.22;
  upperLid.userData.allowFloat = true;
  corePivot.add(upperLid);

  const lowerLid = markNamedPart(makeMesh('ward_eye_lid_lower', lidGeo, matBrass));
  lowerLid.rotation.x = Math.PI + 0.22;
  lowerLid.userData.allowFloat = true;
  corePivot.add(lowerLid);
  lidGeo.dispose();

  // Front glowing iris, vertical slit pupil, and glossy cornea dome
  const irisGeo = new THREE.CylinderGeometry(L.rEye * 0.56, L.rEye * 0.56, 0.018 * S, 18);
  const irisMesh = markNamedPart(makeMesh('ward_eye_iris', irisGeo, matGlow, false));
  irisMesh.rotation.x = Math.PI * 0.5;
  irisMesh.position.set(0, 0, L.rEye * 0.84);
  irisMesh.userData.allowFloat = true;
  corePivot.add(irisMesh);
  irisGeo.dispose();

  const pupilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, L.rEye * 0.40],
    [L.rEye * 0.14, 0],
    [0, -L.rEye * 0.40],
    [-L.rEye * 0.14, 0]
  ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const pupilMesh = markNamedPart(makeMesh('ward_eye_pupil', pupilGeo, matPupil, false));
  pupilMesh.position.set(0, 0, L.rEye * 0.94);
  pupilMesh.userData.allowFloat = true;
  corePivot.add(pupilMesh);
  pupilGeo.dispose();

  const corneaGeo = new THREE.SphereGeometry(L.rEye * 0.64, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.46);
  const corneaMesh = markNamedPart(makeMesh('ward_eye_cornea', corneaGeo, matGlass, false));
  corneaMesh.rotation.x = Math.PI * 0.5;
  corneaMesh.position.set(0, 0, L.rEye * 0.56);
  corneaMesh.userData.allowFloat = true;
  corePivot.add(corneaMesh);
  corneaGeo.dispose();

  // Rear arcane focus bezel + glowing crystal for rich back-3/4 silhouette
  const rearBezel = makeMesh('ward_eye_rear_bezel', new THREE.TorusGeometry(L.rEye * 0.44, 0.016 * S, 8, 16), matIron);
  rearBezel.position.set(0, 0, -L.rEye * 0.88);
  rearBezel.userData.allowFloat = true;
  corePivot.add(rearBezel);

  const rearCrystal = makeMesh('ward_eye_rear_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matGlow, false);
  rearCrystal.position.set(0, 0, -L.rEye * 0.94);
  rearCrystal.userData.allowFloat = true;
  corePivot.add(rearCrystal);

  if (hasHaloRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.eyeCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.7 }
    }));
    const ringTilt = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.22, 0, -0.14] });

    const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.015 * S, 8, 28);
    const haloMesh = markNamedPart(makeMesh('ward_astrolabe_halo', haloGeo, matBrass));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.userData.allowFloat = true;
    ringTilt.add(haloMesh);
    haloGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    for (let k = 0; k < 4; k++) {
      const ka = k * Math.PI * 0.5;
      const pip = makeMesh(`ward_halo_rune_pip_${k + 1}`, pipGeo, matGlow, false);
      pip.position.set(Math.cos(ka) * L.rHalo, 0, Math.sin(ka) * L.rHalo);
      pip.userData.allowFloat = true;
      ringTilt.add(pip);
    }
    pipGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.topCapY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_ward_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}