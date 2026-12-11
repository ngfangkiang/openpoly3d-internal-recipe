// Asset: winged_sommelier_corkscrew | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Winged Rack-and-Pinion Corkscrew

export const meta = {
  id: 'winged_sommelier_corkscrew',
  name: 'Winged Sommelier Corkscrew',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['corkscrew', 'wine', 'sommelier', 'kitchen', 'barware', 'tool', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top showcase anchor above the turning ring for product callouts or telemetry badges',
    bottle_mount: 'Lower bell collar cavity aligned with the helical auger for bottle-neck seating'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'vintage_brass', 'obsidian_sommelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wingSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.04
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCork: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wingLift: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Showcase',
      values: { colorway: 'brushed_steel', accentColor: '', wingSpan: 0.48, hasDisplayStand: true, hasCork: true, wingLift: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Folded Opener',
      values: { colorway: 'obsidian_sommelier', accentColor: '', wingSpan: 0.38, hasDisplayStand: false, hasCork: false, wingLift: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vintage Brass',
      values: { colorway: 'vintage_brass', accentColor: '', wingSpan: 0.58, hasDisplayStand: true, hasCork: true, wingLift: 0.90, nightMode: false }
    },
    night_or_state: {
      label: 'Tasting Bar Night Mode',
      values: { colorway: 'obsidian_sommelier', accentColor: '#00E5FF', wingSpan: 0.46, hasDisplayStand: true, hasCork: false, wingLift: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Freestanding Cork Pull',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', wingSpan: 0.52, hasDisplayStand: false, hasCork: true, wingLift: 0.75, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_wine_bottle',
    'crystal_wine_decanter',
    'oak_tasting_flight_tray',
    'brass_bottle_stopper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'vintage_brass', 'obsidian_sommelier'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wingSpan = clamp(options.wingSpan, 0.38, 0.58, 0.48);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasCork = options.hasCork !== undefined ? Boolean(options.hasCork) : true;
  const wingLift = clamp(options.wingLift, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wingSpan, hasDisplayStand, hasCork, wingLift, nightMode
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C6D0DC', trim: '#D4A24C', grip: '#2A303A',
      wood: '#7C4D2B', cork: '#C9A472', wine: '#6A1B2E', glow: '#00E5FF'
    },
    vintage_brass: {
      metal: '#D4A24C', trim: '#B8C4D0', grip: '#5A3322',
      wood: '#5C3820', cork: '#C29B68', wine: '#581624', glow: '#FF9E2C'
    },
    obsidian_sommelier: {
      metal: '#3A414A', trim: '#E2B25C', grip: '#7A1F2B',
      wood: '#362D2A', cork: '#CEAA78', wine: '#781D34', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = 1.0;
  const footH = 0.024 * S;
  const plinthW = 0.66 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.50 * S;
  const baseY = hasDisplayStand ? (footH + plinthH + 0.008 * S) : 0;
  const rBellOuter = 0.185 * S;
  const rBellInner = 0.142 * S;
  const bellRingH = 0.084 * S;
  const gearY = baseY + 0.56 * S;
  const pivotX = 0.124 * S;
  const rNeck = 0.088 * S;
  const rGearOuter = 0.068 * S;
  const rGearInner = 0.050 * S;
  const rShaft = 0.030 * S;
  const rHelix = 0.040 * S;
  const rCorkBot = 0.058 * S;
  const rCorkTop = 0.065 * S;
  const corkH = 0.165 * S;
  const rackLiftY = wingLift * 0.155 * S;
  const restWingAng = 0.24;
  const liftWingAng = restWingAng + wingLift * 1.72;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, baseY,
    rBellOuter, rBellInner, bellRingH, gearY, pivotX,
    rNeck, rGearOuter, rGearInner, rShaft, rHelix,
    rCorkBot, rCorkTop, corkH, wingSpan: wingSpan * S,
    rackLiftY, restWingAng, liftWingAng
  });

  const matMetal = makeMat('mat_corkscrew_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.25
  });
  const matTrim = makeMat('mat_corkscrew_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_corkscrew_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.04,
    microKind: colorway === 'vintage_brass' ? 'leather' : 'knurled_grip'
  });
  const matWood = makeMat('mat_corkscrew_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matCork = makeMat('mat_corkscrew_cork', 'organic_skin', {
    color: pal.cork, roughness: 0.88, metalness: 0.01, microKind: 'cork'
  });
  const matWine = makeMat('mat_corkscrew_wine', 'cloth_accent', {
    color: pal.wine, roughness: 0.56, metalness: 0.04
  });
  const matGlow = makeMat('mat_corkscrew_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_corkscrew_metal) matByName.mat_corkscrew_metal.color.set(p.metal);
    if (matByName.mat_corkscrew_trim) matByName.mat_corkscrew_trim.color.set(p.trim);
    if (matByName.mat_corkscrew_grip) matByName.mat_corkscrew_grip.color.set(p.grip);
    if (matByName.mat_corkscrew_wood) matByName.mat_corkscrew_wood.color.set(p.wood);
    if (matByName.mat_corkscrew_cork) matByName.mat_corkscrew_cork.color.set(p.cork);
    if (matByName.mat_corkscrew_wine) matByName.mat_corkscrew_wine.color.set(p.wine);
    if (matByName.mat_corkscrew_glow) {
      matByName.mat_corkscrew_glow.color.set(gHex);
      setDayEmissive(matByName.mat_corkscrew_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_corkscrew_glow, gHex, 1.45);
    }
    if (matByName.mat_corkscrew_plaque_decal) {
      setDayEmissive(matByName.mat_corkscrew_plaque_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_corkscrew_plaque_decal, gHex, 1.15);
    }
  });

  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('corkscrew_plinth', plinthGeo, matWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`corkscrew_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rBellOuter + 0.036 * S, 0],
      [L.rBellOuter + 0.042 * S, 0.012 * S],
      [L.rBellOuter + 0.028 * S, 0.028 * S],
      [L.rBellOuter + 0.008 * S, 0.028 * S],
      [L.rBellOuter + 0.004 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 28);
    const cradle = markNamedPart(makeMesh('corkscrew_plinth_cradle', cradleGeo, matTrim));
    cradle.position.set(0, L.footH + L.plinthH - 0.004 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.072 * S, 0.034 * S, 0.009 * S, 2, 2.6));
    const plaqueHousing = markNamedPart(makeMesh('corkscrew_plaque_bezel', plaqueGeo, matTrim));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_corkscrew_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F6EFE2';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOMMELIER V1', w * 0.5, h * 0.40, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(w * 0.22, h * 0.68, w * 0.56, 12);
    }, {
      width: 512, height: 160, roughness: 0.30, metalness: 0.18,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('corkscrew_plaque_face', plaqueHousing, matPlaque, [0.24 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.046 * S, 0.020 * S, 0.006 * S, 2, 2.5));
    const rearPlate = makeMesh('corkscrew_plinth_rear_badge', rearPlateGeo, matTrim);
    mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);
    rearPlateGeo.dispose();
  }

  const bellRingGeo = makeLatheProfile([
    [L.rBellInner, 0.008 * S],
    [L.rBellInner + 0.010 * S, 0],
    [L.rBellOuter - 0.010 * S, 0],
    [L.rBellOuter, 0.012 * S],
    [L.rBellOuter - 0.006 * S, L.bellRingH * 0.55],
    [L.rBellOuter - 0.018 * S, L.bellRingH],
    [L.rBellInner + 0.008 * S, L.bellRingH],
    [L.rBellInner, L.bellRingH - 0.010 * S],
    [L.rBellInner, 0.008 * S]
  ], 28);
  const bellRing = markNamedPart(makeMesh('corkscrew_bell_ring', bellRingGeo, matMetal));
  bellRing.position.set(0, L.baseY, 0);
  animGroup.add(bellRing);
  bellRingGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rBellInner - 0.008 * S, 0.014 * S],
    [L.rBellInner + 0.004 * S, 0.014 * S],
    [L.rBellInner + 0.004 * S, 0.058 * S],
    [L.rBellInner - 0.008 * S, 0.058 * S],
    [L.rBellInner - 0.008 * S, 0.014 * S]
  ], 24);
  const bellGasket = makeMesh('corkscrew_bell_gasket', gasketGeo, matGrip);
  bellGasket.position.set(0, L.baseY, 0);
  animGroup.add(bellGasket);
  gasketGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillarPts = [
      [sx * (L.rBellOuter - 0.024 * S), L.baseY + L.bellRingH * 0.72, 0],
      [sx * (L.rBellOuter - 0.028 * S), L.baseY + 0.22 * S, 0],
      [sx * 0.135 * S, L.baseY + 0.39 * S, 0],
      [sx * 0.088 * S, L.gearY - 0.015 * S, 0]
    ];
    const pillarGeo = makeTaperedTube(pillarPts, [0.028 * S, 0.026 * S, 0.024 * S, 0.026 * S], 18, 10, {
      profile: 'rect', aspect: 1.45, widthHint: [0, 0, 1], capEnds: true
    });
    const pillar = markNamedPart(makeMesh(`corkscrew_frame_pillar_${tag}`, pillarGeo, matMetal));
    animGroup.add(pillar);
    pillarGeo.dispose();
  }

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const archPts = [
      [-0.146 * S, L.baseY + 0.14 * S, sz * 0.036 * S],
      [-0.088 * S, L.baseY + 0.175 * S, sz * 0.128 * S],
      [0, L.baseY + 0.195 * S, sz * 0.156 * S],
      [0.088 * S, L.baseY + 0.175 * S, sz * 0.128 * S],
      [0.146 * S, L.baseY + 0.14 * S, sz * 0.036 * S]
    ];
    const archGeo = makeTaperedTube(archPts, 0.015 * S, 16, 8, { profile: 'strap', aspect: 1.3, capEnds: true });
    const archMesh = makeMesh(`corkscrew_bell_arch_${tag}`, archGeo, matTrim);
    animGroup.add(archMesh);
    archGeo.dispose();
  }

  const neckGeo = makeLatheProfile([
    [0, -0.072 * S],
    [L.rNeck * 1.06, -0.072 * S],
    [L.rNeck * 1.12, -0.052 * S],
    [L.rNeck * 0.96, 0],
    [L.rNeck * 1.08, 0.068 * S],
    [L.rNeck * 0.88, 0.092 * S],
    [0, 0.092 * S]
  ], 24);
  const gearNeck = markNamedPart(makeMesh('corkscrew_gearbox_neck', neckGeo, matMetal));
  gearNeck.position.set(0, L.gearY, 0);
  animGroup.add(gearNeck);
  neckGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.142 * S, 0.026 * S, 0.012 * S, 2, 2.55));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const plateMeshes = {};
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const plate = markNamedPart(makeMesh(`corkscrew_gearbox_plate_${tag}`, plateGeo, matMetal));
    plate.position.set(0, L.gearY, sz * 0.056 * S);
    animGroup.add(plate);
    plateMeshes[tag] = plate;

    for (const sx of [-1, 1]) {
      const rivet = makeMesh(`corkscrew_gearbox_rivet_${tag}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
      rivet.position.set(sx * 0.068 * S, L.gearY + 0.044 * S, sz * 0.070 * S);
      animGroup.add(rivet);
    }
  }
  plateGeo.dispose();
  rivetGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_corkscrew_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, w * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F6EFE2';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1883', w * 0.5, h * 0.68, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('corkscrew_emblem_f', plateMeshes.f, matEmblem, [0.095 * S, 0.095 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('corkscrew_emblem_b', plateMeshes.b, matEmblem, [0.095 * S, 0.095 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const gearPts = makeCogPoints(12, L.rGearOuter, L.rGearInner, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.036 * S, 0.004 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const boltCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${tag}_pivot`, animGroup, [sx * L.pivotX, L.gearY, 0], {
      role: 'wing_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sx > 0 ? [-10, 115] : [-115, 10] },
      defaultOpenRatio: wingLift
    }));
    const leverOffset = makeOffsetGroup(leverPivot, `lever_${tag}_offset`, {
      rot: [0, 0, sx * L.liftWingAng]
    });

    const gearMesh = makeMesh(`corkscrew_gear_${tag}`, gearGeo, matTrim);
    leverOffset.add(gearMesh);

    const armPts = [
      [0, -0.02 * S, 0],
      [sx * 0.034 * S, -L.wingSpan * 0.34, 0],
      [sx * 0.056 * S, -L.wingSpan * 0.70, 0],
      [sx * 0.044 * S, -L.wingSpan, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.028 * S, 0.026 * S, 0.034 * S, 0.030 * S], 18, 10, {
      profile: 'rect', aspect: 1.35, widthHint: [0, 0, 1], capEnds: true
    });
    const armMesh = markNamedPart(makeMesh(`corkscrew_wing_arm_${tag}`, armGeo, matMetal));
    leverOffset.add(armMesh);
    armGeo.dispose();

    const gripPts = [
      [sx * 0.046 * S, -L.wingSpan * 0.46, 0],
      [sx * 0.058 * S, -L.wingSpan * 0.72, 0],
      [sx * 0.047 * S, -L.wingSpan * 0.96, 0]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.033 * S, 0.041 * S, 0.036 * S], 14, 10, {
      profile: 'rect', aspect: 1.35, widthHint: [0, 0, 1], capEnds: true
    });
    const gripMesh = makeMesh(`corkscrew_wing_grip_${tag}`, gripGeo, matGrip);
    leverOffset.add(gripMesh);
    gripGeo.dispose();

    const collarGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.088 * S, 0.008 * S, 2, 2.5);
    const collar = makeMesh(`corkscrew_wing_collar_${tag}`, collarGeo, matTrim);
    collar.position.set(sx * 0.044 * S, -L.wingSpan * 0.45, 0);
    leverOffset.add(collar);
    collarGeo.dispose();

    const capGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.082 * S, 0.016 * S, 2, 2.35);
    const cap = makeMesh(`corkscrew_wing_cap_${tag}`, capGeo, matTrim);
    cap.position.set(sx * 0.044 * S, -L.wingSpan - 0.012 * S, 0);
    leverOffset.add(cap);
    capGeo.dispose();

    for (const sz of [-1, 1]) {
      const capBolt = makeMesh(`corkscrew_pivot_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, boltCapGeo, matTrim);
      capBolt.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      capBolt.position.set(0, 0, sz * 0.062 * S);
      leverOffset.add(capBolt);
    }
  }
  gearGeo.dispose();
  boltCapGeo.dispose();

  const screwPivot = markNamedPart(mountPivotAtLocal('screw_pivot', animGroup, [0, L.gearY + 0.06 * S, 0], {
    role: 'rotary_screw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const screwOffset = makeOffsetGroup(screwPivot, 'screw_lift_offset', {
    pos: [0, L.rackLiftY, 0]
  });

  const shaftGeo = makeLatheProfile([
    [0, -0.21 * S],
    [L.rShaft * 0.85, -0.21 * S],
    [L.rShaft, -0.18 * S],
    [L.rShaft, 0.25 * S],
    [L.rShaft * 1.45, 0.27 * S],
    [L.rShaft * 1.45, 0.30 * S],
    [0, 0.30 * S]
  ], 18);
  const shaftMesh = markNamedPart(makeMesh('corkscrew_rack_shaft', shaftGeo, matMetal));
  screwOffset.add(shaftMesh);
  shaftGeo.dispose();

  const toothGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rShaft * 1.42, -0.011 * S],
    [L.rShaft * 1.50, 0], [L.rShaft * 1.42, 0.011 * S], [0, 0.011 * S]
  ], 16);
  for (let ti = 0; ti < 5; ti++) {
    const tooth = makeMesh(`corkscrew_rack_tooth_${ti + 1}`, toothGeo, matTrim);
    tooth.position.set(0, -0.11 * S + ti * 0.056 * S, 0);
    screwOffset.add(tooth);
  }
  toothGeo.dispose();

  const helixPts = [];
  const helixRadii = [];
  const helixSteps = 56;
  const helixTurns = 4.6;
  const helixTopY = -0.195 * S;
  const helixLen = 0.285 * S;
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const ang = t * helixTurns * Math.PI * 2;
    const tipTaper = t > 0.80 ? (1 - (t - 0.80) / 0.20) : 1.0;
    const rCur = L.rHelix * (0.18 + 0.82 * tipTaper);
    const x = i === 0 ? 0 : Math.cos(ang) * rCur;
    const z = i === 0 ? 0 : Math.sin(ang) * rCur;
    const y = helixTopY - t * helixLen;
    helixPts.push([x, y, z]);
    helixRadii.push(0.0115 * S * (0.35 + 0.65 * tipTaper));
  }
  const wormGeo = makeTaperedTube(helixPts, helixRadii, 56, 8, { profile: 'round', capEnds: true });
  const wormMesh = markNamedPart(makeMesh('corkscrew_helix_worm', wormGeo, matTrim));
  screwOffset.add(wormMesh);
  wormGeo.dispose();

  const handleCollarGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.062 * S, 0.022 * S],
    [0.056 * S, 0.056 * S], [0.042 * S, 0.068 * S], [0, 0.068 * S]
  ], 20);
  const handleCollar = makeMesh('corkscrew_handle_collar', handleCollarGeo, matTrim);
  handleCollar.position.set(0, 0.245 * S, 0);
  screwOffset.add(handleCollar);
  handleCollarGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(0.059 * S, 0.009 * S, 8, 22);
  const glowRing = makeMesh('corkscrew_handle_glow_ring', glowRingGeo, matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, 0.278 * S, 0);
  screwOffset.add(glowRing);
  glowRingGeo.dispose();

  const ringPts = [];
  const ringSegs = 28;
  const ringCy = 0.40 * S;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([Math.cos(a) * 0.142 * S, ringCy + Math.sin(a) * 0.095 * S, 0]);
  }
  const handleRingGeo = makeTaperedTube(ringPts, 0.024 * S, 32, 10, {
    profile: 'round', closed: true
  });
  const handleRing = markNamedPart(makeMesh('corkscrew_handle_ring', handleRingGeo, matMetal));
  screwOffset.add(handleRing);
  handleRingGeo.dispose();

  const thumbPadGeo = makeRoundedBox(0.058 * S, 0.092 * S, 0.058 * S, 0.020 * S, 2, 2.35);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`corkscrew_handle_grip_${sx > 0 ? 'l' : 'r'}`, thumbPadGeo, matGrip);
    pad.position.set(sx * 0.142 * S, ringCy, 0);
    screwOffset.add(pad);
  }
  thumbPadGeo.dispose();

  if (hasCork) {
    const corkY = -0.35 * S;
    const corkGeo = makeLatheProfile([
      [0, -L.corkH * 0.5],
      [L.rCorkBot * 0.88, -L.corkH * 0.5],
      [L.rCorkBot, -L.corkH * 0.42],
      [L.rCorkTop, L.corkH * 0.42],
      [L.rCorkTop * 0.88, L.corkH * 0.5],
      [0, L.corkH * 0.5]
    ], 22);
    const corkMesh = markNamedPart(makeMesh('corkscrew_wine_cork', corkGeo, matCork));
    corkMesh.position.set(0, corkY, 0);
    screwOffset.add(corkMesh);
    corkGeo.dispose();

    const stainGeo = makeLatheProfile([
      [0, 0],
      [L.rCorkBot * 0.90, 0],
      [L.rCorkBot + 0.002 * S, 0.012 * S],
      [L.rCorkBot + 0.003 * S, 0.034 * S],
      [0, 0.034 * S]
    ], 22);
    const stainCap = makeMesh('corkscrew_cork_stain_cap', stainGeo, matWine);
    stainCap.position.set(0, corkY - L.corkH * 0.5 - 0.001 * S, 0);
    screwOffset.add(stainCap);
    stainGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.gearY + 0.62 * S + L.rackLiftY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('bottle_mount', animGroup, [0, L.baseY + L.bellRingH * 0.4, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_corkscrew_main',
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