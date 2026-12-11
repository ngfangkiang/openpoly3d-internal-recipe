// Asset: wooden_powder_keg | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Hero Barrel & Lit Fuse

export const meta = {
  id: 'wooden_powder_keg',
  name: 'Wooden Powder Keg',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'explosive_trigger', 'customizable_colorway'],
  sceneTags: ['powder', 'keg', 'barrel', 'explosive', 'debris', 'hazard', 'pirate', 'dungeon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top recessed head center for stacking small props, lanterns, or crates',
    slot_1: 'Tip of the braided hemp fuse for attaching dynamic spark, smoke, or flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_oak',
      options: ['crimson_oak', 'pirate_tar', 'brass_armory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kegHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.22,
      step: 0.05
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasRopeHarness: {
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
      label: 'Crimson Oak Keg',
      values: { colorway: 'crimson_oak', accentColor: '', kegHeight: 0.94, hoopCount: 4, hasRopeHarness: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Tarred Keg',
      values: { colorway: 'pirate_tar', accentColor: '', kegHeight: 0.72, hoopCount: 2, hasRopeHarness: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Armory Cask',
      values: { colorway: 'brass_armory', accentColor: '', kegHeight: 1.22, hoopCount: 6, hasRopeHarness: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Fuse Night Keg',
      values: { colorway: 'crimson_oak', accentColor: '#FF9E2C', kegHeight: 0.98, hoopCount: 4, hasRopeHarness: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heavy Ironbound Cask',
      values: { colorway: 'pirate_tar', accentColor: '#FF3B6B', kegHeight: 0.86, hoopCount: 6, hasRopeHarness: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_supply_crate',
    'dynamite_plunger_box',
    'cannonball_stack_rack',
    'flintlock_torch_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_oak', 'pirate_tar', 'brass_armory'], 'crimson_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kegHeight = clamp(options.kegHeight, 0.72, 1.22, 0.94);
  const rawHoops = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = rawHoops <= 2 ? 2 : (rawHoops >= 6 ? 6 : 4);
  const hasRopeHarness = options.hasRopeHarness !== undefined ? Boolean(options.hasRopeHarness) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kegHeight, hoopCount, hasRopeHarness, nightMode, scale: scaleVal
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
    crimson_oak:  { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', paint: '#C93B4B', rope: '#C9A875', cork: '#B88D5A', spark: '#FF9E2C' },
    pirate_tar:   { wood: '#664830', woodDark: '#473120', iron: '#2F353E', brass: '#B89048', paint: '#B8333E', rope: '#A68D66', cork: '#9E784B', spark: '#FF5E3A' },
    brass_armory: { wood: '#875731', woodDark: '#5C3A1E', iron: '#4B535E', brass: '#E2B44F', paint: '#2F6FD6', rope: '#D4B684', cork: '#C49A66', spark: '#FFAE34' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_oak;
  const sparkHex = resolveHex(accentColor, pal.spark);

  const S = scaleVal;
  const kegH = kegHeight * S;
  const rBelly = 0.345 * S * (0.86 + 0.14 * (kegHeight / 0.94));
  const rChime = rBelly * 0.785;
  const chimeLipH = 0.046 * S;
  const wallThick = 0.032 * S;
  const yTopHead = kegH - chimeLipH;
  const yBotHead = chimeLipH * 0.85;
  const hoopThick = 0.015 * S;
  const hoopH = 0.056 * S;
  const staveOut = 0.006 * S;
  const rBung = 0.056 * S;
  const rRivet = 0.011 * S;
  const rRope = 0.014 * S;
  const rRing = 0.044 * S;
  const rFuse = 0.011 * S;
  const rSpark = 0.026 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, kegH, rBelly, rChime, chimeLipH, wallThick, yTopHead, yBotHead,
    hoopThick, hoopH, staveOut, rBung, rRivet, rRope, rRing, rFuse, rSpark,
    hoopCount, hasRopeHarness, smoothness
  });

  const evalKegR = (y) => {
    const t = Math.max(0, Math.min(1, y / L.kegH));
    const u = (t - 0.5) * 2;
    return L.rBelly - (L.rBelly - L.rChime) * (u * u);
  };

  const matWood = makeMat('mat_keg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_keg_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_keg_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_keg_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPaint = makeMat('mat_keg_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
  });
  const matRope = makeMat('mat_keg_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_keg_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matEmber = makeMat('mat_keg_ember', 'emissive_core', {
    color: sparkHex, roughness: 0.14, metalness: 0.10,
    emissive: sparkHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: sparkHex, dayEmissiveIntensity: 0.24,
    nightEmissive: sparkHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_oak;
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_keg_wood) matByName.mat_keg_wood.color.set(p.wood);
    if (matByName.mat_keg_wood_dark) matByName.mat_keg_wood_dark.color.set(p.woodDark);
    if (matByName.mat_keg_iron) matByName.mat_keg_iron.color.set(p.iron);
    if (matByName.mat_keg_brass) matByName.mat_keg_brass.color.set(p.brass);
    if (matByName.mat_keg_paint) matByName.mat_keg_paint.color.set(p.paint);
    if (matByName.mat_keg_rope) matByName.mat_keg_rope.color.set(p.rope);
    if (matByName.mat_keg_cork) matByName.mat_keg_cork.color.set(p.cork);
    if (matByName.mat_keg_ember) {
      matByName.mat_keg_ember.color.set(sHex);
      setDayEmissive(matByName.mat_keg_ember, sHex, 0.24);
      setNightEmissive(matByName.mat_keg_ember, sHex, 1.65);
    }
  });

  // 1. Primary Watertight Barrel Core with Recessed Top & Bottom Chimes
  const corePts = [[0, L.yBotHead], [L.rChime - L.wallThick, L.yBotHead], [L.rChime - L.wallThick, 0], [L.rChime, 0]];
  const profileSteps = 10;
  for (let i = 1; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.kegH;
    corePts.push([evalKegR(y), y]);
  }
  corePts.push([L.rChime - L.wallThick, L.kegH], [L.rChime - L.wallThick, L.yTopHead], [0, L.yTopHead]);

  const kegBodyGeo = makeLatheProfile(corePts, 24, null, 38);
  const kegBody = markNamedPart(makeMesh('keg_body', kegBodyGeo, matWoodDark));
  animGroup.add(kegBody);
  kegBodyGeo.dispose();

  // 2. Sculpted Vertical Oak Staves Around Circumference (3D Seam Relief)
  const staveCount = 12;
  const staveSegs = 8;
  const staveHalfArcW = (Math.PI * L.rBelly / staveCount) * 0.84;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pts = [];
    const radii = [];
    const yJitter = (rand() - 0.5) * 0.004 * S;
    for (let j = 0; j <= staveSegs; j++) {
      const f = j / staveSegs;
      const y = 0.004 * S + f * (L.kegH - 0.008 * S) + yJitter;
      const rSurf = evalKegR(y) - 0.004 * S + L.staveOut;
      pts.push([ca * rSurf, Math.max(0.003 * S, Math.min(L.kegH - 0.003 * S, y)), sa * rSurf]);
      radii.push(staveHalfArcW * (rSurf / L.rBelly));
    }
    const staveGeo = makeTaperedTube(pts, radii, staveSegs, 6, {
      profile: 'rect',
      aspect: 0.24,
      normalHint: [ca, 0, sa],
      capEnds: true
    });
    const staveMat = (i % 3 === 0) ? matWoodDark : matWood;
    const staveMesh = makeMesh(`keg_stave_${i + 1}`, staveGeo, staveMat);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  // 3. Recessed Top Head Planks (Rich Top-Down Detail)
  const rInnerTop = L.rChime - L.wallThick - 0.004 * S;
  const plankCount = 5;
  const plankPitch = (rInnerTop * 1.92) / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const zOff = (i - (plankCount - 1) * 0.5) * plankPitch;
    const halfChord = Math.sqrt(Math.max(0.0004, rInnerTop * rInnerTop - zOff * zOff)) * 0.96;
    const plankW = Math.max(0.06 * S, halfChord * 2);
    const plankGeo = makeRoundedBox(plankW, 0.020 * S, plankPitch * 0.88, 0.004 * S, 1, L.smoothness);
    const plank = makeMesh(`keg_head_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(0, L.yTopHead + 0.004 * S + (rand() - 0.5) * 0.003 * S, zOff);
    animGroup.add(plank);
    plankGeo.dispose();
  }

  // Painted Hazard Band Ring on Upper Chime Lip
  const rBand = evalKegR(L.kegH - 0.022 * S) + L.staveOut + 0.003 * S;
  const paintBandGeo = makeLatheProfile([
    [rBand - 0.014 * S, L.kegH - 0.036 * S],
    [rBand, L.kegH - 0.036 * S],
    [rBand, L.kegH - 0.006 * S],
    [rBand - 0.014 * S, L.kegH - 0.006 * S],
    [rBand - 0.014 * S, L.kegH - 0.036 * S]
  ], 24, null, 35);
  const paintBand = markNamedPart(makeMesh('keg_hazard_rim', paintBandGeo, matPaint));
  animGroup.add(paintBand);
  paintBandGeo.dispose();

  // 4. Forged Iron Hoops, Splice Clasps & Chunky Domed Rivets
  const hoopFracsMap = {
    2: [0.14, 0.86],
    4: [0.11, 0.30, 0.70, 0.89],
    6: [0.09, 0.22, 0.34, 0.66, 0.78, 0.91]
  };
  const hoopFracs = hoopFracsMap[L.hoopCount] || hoopFracsMap[4];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.hoopH + 0.010 * S, 0.020 * S, 0.005 * S, 1, 2.8));

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const yc = hoopFracs[hIdx] * L.kegH;
    const y0 = yc - L.hoopH * 0.5;
    const y1 = yc + L.hoopH * 0.5;
    const r0 = evalKegR(y0) + L.staveOut;
    const r1 = evalKegR(y1) + L.staveOut;
    const bev = 0.005 * S;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [r0 - 0.010 * S, y0],
      [r0 + L.hoopThick - bev, y0],
      [r0 + L.hoopThick, y0 + bev],
      [r1 + L.hoopThick, y1 - bev],
      [r1 + L.hoopThick - bev, y1],
      [r1 - 0.010 * S, y1],
      [r0 - 0.010 * S, y0]
    ], 24, null, 35));
    const hoopMesh = markNamedPart(makeMesh(`keg_hoop_${hIdx + 1}`, hoopGeo, matIron));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rMid = evalKegR(yc) + L.staveOut + L.hoopThick;
    const spliceAng = (hIdx % 2 === 0 ? 1 : -1) * 0.48 + Math.PI * 0.5;
    const clasp = makeMesh(`keg_hoop_clasp_${hIdx + 1}`, claspGeo, matBrass);
    clasp.position.set(Math.cos(spliceAng) * (rMid + 0.002 * S), yc, Math.sin(spliceAng) * (rMid + 0.002 * S));
    clasp.rotation.y = -spliceAng + Math.PI * 0.5;
    animGroup.add(clasp);

    const rivetsPerHoop = 6;
    for (let rIdx = 0; rIdx < rivetsPerHoop; rIdx++) {
      const rAng = (rIdx / rivetsPerHoop) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetsPerHoop);
      const riv = makeMesh(`keg_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(rAng) * (rMid + 0.002 * S), yc, Math.sin(rAng) * (rMid + 0.002 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // 5. Brass Bung Collar, Tapered Cork Plug & Expressive Braided Fuse
  const bungX = 0.032 * S;
  const bungZ = 0.025 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBung * 1.38, 0],
    [L.rBung * 1.38, 0.018 * S],
    [L.rBung * 1.18, 0.028 * S],
    [L.rBung * 0.85, 0.028 * S],
    [0, 0.018 * S]
  ], 16, null, 35));
  const bungCollar = markNamedPart(makeMesh('keg_bung_collar', collarGeo, matBrass));
  bungCollar.position.set(bungX, L.yTopHead + 0.006 * S, bungZ);
  animGroup.add(bungCollar);
  collarGeo.dispose();

  const corkGeo = makeLatheProfile([
    [0, 0],
    [L.rBung * 0.82, 0],
    [L.rBung * 0.94, 0.052 * S],
    [L.rBung * 0.78, 0.064 * S],
    [0, 0.066 * S]
  ], 14, null, 35);
  const bungPlug = markNamedPart(makeMesh('keg_bung_plug', corkGeo, matCork));
  bungPlug.position.set(bungX, L.yTopHead + 0.016 * S, bungZ);
  animGroup.add(bungPlug);
  corkGeo.dispose();

  // Side Wax-Sealed Filler Plug on Upper Back-Right Stave (Back 3/4 Accent)
  const tapY = L.kegH * 0.56;
  const tapAng = -Math.PI * 0.78;
  const rTapHost = evalKegR(tapY) + L.staveOut;
  const tapGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.022 * S], [0.024 * S, 0.032 * S], [0, 0.034 * S]
  ], 12, null, 35);
  const sidePlug = markNamedPart(makeMesh('keg_side_wax_plug', tapGeo, matPaint));
  sidePlug.position.set(Math.cos(tapAng) * (rTapHost - 0.008 * S), tapY, Math.sin(tapAng) * (rTapHost - 0.008 * S));
  sidePlug.rotation.order = 'YXZ';
  sidePlug.rotation.set(0, -tapAng + Math.PI * 0.5, -Math.PI * 0.5);
  animGroup.add(sidePlug);
  tapGeo.dispose();

  // Braided Hemp Fuse & Core Pivot Spark
  const fuseBaseY = L.yTopHead + 0.072 * S;
  const fusePts = [
    [bungX, fuseBaseY - 0.012 * S, bungZ],
    [bungX + 0.018 * S, fuseBaseY + 0.075 * S, bungZ + 0.016 * S],
    [bungX + 0.072 * S, fuseBaseY + 0.145 * S, bungZ + 0.052 * S],
    [bungX + 0.132 * S, fuseBaseY + 0.172 * S, bungZ + 0.088 * S],
    [bungX + 0.176 * S, fuseBaseY + 0.148 * S, bungZ + 0.118 * S]
  ];
  const fuseGeo = makeTaperedTube(fusePts, [L.rFuse * 1.15, L.rFuse, L.rFuse * 0.96, L.rFuse * 0.92, L.rFuse * 0.85], 14, 8, {
    profile: 'round',
    capEnds: true
  });
  const fuseMesh = markNamedPart(makeMesh('keg_braided_fuse', fuseGeo, matRope));
  animGroup.add(fuseMesh);
  fuseGeo.dispose();

  const fuseTip = fusePts[fusePts.length - 1];
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, fuseTip, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 2.4 }
  }));

  const sparkCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpark, 0)));
  const sparkCore = markNamedPart(makeMesh('keg_fuse_spark', sparkCoreGeo, matEmber, false));
  corePivot.add(sparkCore);
  sparkCoreGeo.dispose();

  const sparkSpikesGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpark * 0.68, 0)));
  for (const [idx, ox, oy, oz] of [[1, 0.018, 0.014, 0.008], [2, -0.014, 0.018, -0.010], [3, 0.006, -0.016, 0.014]]) {
    const sp = makeMesh(`keg_fuse_ember_${idx}`, sparkSpikesGeo, matEmber, false);
    sp.position.set(ox * S, oy * S, oz * S);
    sp.rotation.set(idx * 0.6, idx * 0.9, idx * 0.4);
    corePivot.add(sp);
  }
  sparkSpikesGeo.dispose();

  // 6. Optional Cargo Rope Harness, Side Iron Rings, Tucked Bung Mallet & Floor Chocks
  if (L.hasRopeHarness) {
    for (const [rIdx, yFrac] of [[1, 0.205], [2, 0.795]]) {
      const yBand = yFrac * L.kegH;
      const rBandRope = evalKegR(yBand) + L.staveOut + L.rRope * 0.78;
      const ringPts = [];
      const nPts = 20;
      for (let i = 0; i < nPts; i++) {
        const a = (i / nPts) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rBandRope, yBand + Math.sin(a * 4) * 0.003 * S, Math.sin(a) * rBandRope]);
      }
      const ropeBandGeo = makeTaperedTube(ringPts, L.rRope, 24, 6, { closed: true, profile: 'round' });
      const ropeBand = markNamedPart(makeMesh(`keg_rope_cinch_${rIdx}`, ropeBandGeo, matRope));
      animGroup.add(ropeBand);
      ropeBandGeo.dispose();
    }

    const strapAngles = [0.96, -0.96, Math.PI - 0.96, -(Math.PI - 0.96)];
    for (let sIdx = 0; sIdx < strapAngles.length; sIdx++) {
      const sa = strapAngles[sIdx];
      const vPts = [];
      for (let j = 0; j <= 6; j++) {
        const y = (0.20 + (j / 6) * 0.60) * L.kegH;
        const rStrap = evalKegR(y) + L.staveOut + L.hoopThick + 0.006 * S;
        vPts.push([Math.cos(sa) * rStrap, y, Math.sin(sa) * rStrap]);
      }
      const vStrapGeo = makeTaperedTube(vPts, L.rRope * 0.85, 10, 6, { profile: 'strap', aspect: 0.55, capEnds: true });
      const vStrap = makeMesh(`keg_rope_strap_${sIdx + 1}`, vStrapGeo, matRope);
      animGroup.add(vStrap);
      vStrapGeo.dispose();
    }

    // Forged Side Carry Ring Brackets & Hanging Rings on ±X
    const handleY = L.kegH * 0.52;
    const rHandleHost = evalKegR(handleY) + L.staveOut;
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.072 * S, 0.006 * S, 1, 2.8));
    const ringLoopGeo = new THREE.TorusGeometry(L.rRing, 0.010 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const plate = makeMesh(`keg_handle_plate_${sideTag}`, mountPlateGeo, matIron);
      plate.position.set(sx * (rHandleHost + 0.005 * S), handleY, 0);
      animGroup.add(plate);

      const ring = markNamedPart(makeMesh(`keg_carry_ring_${sideTag}`, ringLoopGeo, matBrass));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sx * 0.22;
      ring.position.set(sx * (rHandleHost + 0.022 * S), handleY - L.rRing * 0.72, 0);
      animGroup.add(ring);
    }
    mountPlateGeo.dispose();
    ringLoopGeo.dispose();

    // Hero Asymmetric Accent: Wooden Bung Mallet tucked into +X/+Z upper rope cinch
    const malletAng = 0.64;
    const malletY = L.kegH * 0.68;
    const rMallet = evalKegR(malletY) + L.staveOut + L.rRope * 1.35;
    const malletHandleGeo = makeLatheProfile([
      [0, -0.11 * S], [0.011 * S, -0.11 * S], [0.013 * S, 0.06 * S], [0.015 * S, 0.11 * S], [0, 0.11 * S]
    ], 10, null, 35);
    const malletHandle = markNamedPart(makeMesh('keg_bung_mallet_handle', malletHandleGeo, matWood));
    malletHandle.position.set(Math.cos(malletAng) * rMallet, malletY, Math.sin(malletAng) * rMallet);
    malletHandle.rotation.set(0.14, -malletAng, -0.22);
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();

    const malletHeadGeo = makeRoundedBox(0.088 * S, 0.048 * S, 0.048 * S, 0.010 * S, 1, L.smoothness);
    const malletHead = markNamedPart(makeMesh('keg_bung_mallet_head', malletHeadGeo, matWoodDark));
    malletHead.position.set(
      Math.cos(malletAng) * (rMallet + 0.008 * S) + 0.018 * S,
      malletY + 0.105 * S,
      Math.sin(malletAng) * (rMallet + 0.008 * S) + 0.010 * S
    );
    malletHead.rotation.set(0.14, -malletAng + 0.3, -0.22);
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    // Pair of Floor Stabilizer Chock Wedges (Seated Flush at y = 0)
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.11 * S, 0], [0.02 * S, 0.056 * S], [0, 0.056 * S]],
      0.075 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const [cIdx, cAng] of [[1, 0.72], [2, Math.PI + 0.72]]) {
      const chock = makeMesh(`keg_floor_chock_${cIdx}`, chockGeo, matWoodDark);
      chock.position.set(Math.cos(cAng) * (L.rChime - 0.015 * S), 0, Math.sin(cAng) * (L.rChime - 0.015 * S));
      chock.rotation.y = -cAng;
      animGroup.add(chock);
    }
    chockGeo.dispose();
  }

  // 7. Front & Back Stencil Decals + Top Head Brand Mark
  const matFrontStencil = makeCanvasDecal('mat_keg_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.paint;
    ctx2d.fillRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    // Stylized Blast Star Icon
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.37;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rad = i % 2 === 0 ? 34 : 16;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POWDER', w * 0.5, h * 0.76, w - 88);
  }, { width: 256, height: 192, roughness: 0.62, metalness: 0.02 });

  const stencilH = Math.min(0.20 * L.kegH, 0.21 * S);
  const stencilW = stencilH * 1.38;
  mountSurfaceDecal('keg_front_stencil', kegBody, matFrontStencil, [stencilW, stencilH], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: L.staveOut + 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_keg_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 18);
    ctx2d.lineTo(w - 22, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 18);
    ctx2d.lineTo(22, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XXX', w * 0.5, h * 0.52, w - 96);
  }, { width: 256, height: 192, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('keg_back_stencil', kegBody, matBackStencil, [stencilW * 0.85, stencilH * 0.85], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: L.staveOut + 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.kegH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(kegBody, {
    name: 'col_keg_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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