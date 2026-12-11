// Asset: broken_glass_shards_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'broken_glass_shards_pile',
  name: 'Broken Glass Shards Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_debris', 'destructible_scatter', 'customizable_colorway'],
  sceneTags: ['debris', 'glass', 'shards', 'broken', 'hazard', 'urban', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center crest of the debris pile for small props, clues, or status VFX',
    slot_1: 'Front-right scatter edge for impact dust or hazard warning VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tempered_clear',
      options: ['tempered_clear', 'emerald_bottle', 'amber_industrial', 'cobalt_stained']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.90,
      step: 0.04
    },
    shardDensity: {
      type: 'integer',
      group: 'structure',
      default: 14,
      min: 8,
      max: 20,
      step: 2
    },
    hasBrokenFrame: {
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
      label: 'Tempered Glass Spill',
      values: { colorway: 'tempered_clear', accentColor: '', pileRadius: 0.62, shardDensity: 14, hasBrokenFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bottle Scatter',
      values: { colorway: 'emerald_bottle', accentColor: '', pileRadius: 0.42, shardDensity: 8, hasBrokenFrame: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Shatter',
      values: { colorway: 'amber_industrial', accentColor: '', pileRadius: 0.90, shardDensity: 20, hasBrokenFrame: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Hazard Spill',
      values: { colorway: 'cobalt_stained', accentColor: '#00E5FF', pileRadius: 0.66, shardDensity: 16, hasBrokenFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Glass Scatter',
      values: { colorway: 'emerald_bottle', accentColor: '#FF9E2C', pileRadius: 0.74, shardDensity: 12, hasBrokenFrame: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'shattered_window_frame',
    'cracked_concrete_rubble',
    'broken_wooden_pallet',
    'bent_steel_rebar_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
    makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['tempered_clear', 'emerald_bottle', 'amber_industrial', 'cobalt_stained'],
    'tempered_clear'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.90, 0.62);
  const shardDensity = clampInt(options.shardDensity, 8, 20, 14);
  const hasBrokenFrame = options.hasBrokenFrame !== undefined ? Boolean(options.hasBrokenFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, shardDensity, hasBrokenFrame, nightMode, scale: scaleVal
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
    tempered_clear:   { glass: '#9FE2FA', crystal: '#CBEFFF', frame: '#4C5563', grit: '#6E7580', rubble: '#838B96', gasket: '#2D323B', beacon: '#FF9E2C' },
    emerald_bottle:   { glass: '#4CD98B', crystal: '#8CF0B8', frame: '#4B524E', grit: '#6A6E68', rubble: '#7E8279', gasket: '#2A2F2C', beacon: '#FF9E2C' },
    amber_industrial: { glass: '#F5B841', crystal: '#FFD882', frame: '#5C4D42', grit: '#736A60', rubble: '#8A8075', gasket: '#302B28', beacon: '#FF5252' },
    cobalt_stained:   { glass: '#4F9BFF', crystal: '#9AC6FF', frame: '#3C4659', grit: '#5E6675', rubble: '#737C8C', gasket: '#262C38', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tempered_clear;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const moundH = 0.088 * S;
  const frameLenA = rPile * 1.18;
  const frameLenB = rPile * 0.78;
  const frameW = 0.056 * S;
  const frameH = 0.044 * S;
  const rPuck = 0.054 * S;
  const puckH = 0.028 * S;

  const L = strictLayout({
    S, rPile, moundH, frameLenA, frameLenB, frameW, frameH, rPuck, puckH,
    shardDensity, hasBrokenFrame
  });

  const matGrit = makeMat('mat_debris_grit', 'stone_mineral', {
    color: pal.grit,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matRubble = makeMat('mat_debris_rubble', 'stone_mineral', {
    color: pal.rubble,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_frame_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFrame = makeMat('mat_frame_metal', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matCrystal = makeMat('mat_glass_crystal', 'primary_surface', {
    color: pal.crystal,
    roughness: 0.14,
    metalness: 0.22,
    clearcoat: 0.65,
    clearcoatRoughness: 0.10
  });
  const matGlass = makeMat('mat_glass_clear', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.72,
    side: THREE.FrontSide,
    depthWrite: false,
    clearcoat: 0.85,
    clearcoatRoughness: 0.08
  });
  const matBeacon = makeMat('mat_hazard_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tempered_clear;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_debris_grit) matByName.mat_debris_grit.color.set(p.grit);
    if (matByName.mat_debris_rubble) matByName.mat_debris_rubble.color.set(p.rubble);
    if (matByName.mat_frame_gasket) matByName.mat_frame_gasket.color.set(p.gasket);
    if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
    if (matByName.mat_glass_crystal) matByName.mat_glass_crystal.color.set(p.crystal);
    if (matByName.mat_glass_clear) matByName.mat_glass_clear.color.set(p.glass);
    if (matByName.mat_hazard_beacon) {
      matByName.mat_hazard_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hazard_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_hazard_beacon, bHex, 1.35);
    }
  });

  // 1. Primary Debris Grit Mound & Secondary Dust Aprons (flat-seated on y = 0)
  const mainMoundGeo = makeSmoothBlob(L.rPile * 0.66, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8, scaleX: 1.08, scaleY: 0.145, scaleZ: 0.94, seed: 11
  });
  mainMoundGeo.computeBoundingBox();
  const mainMoundMinY = mainMoundGeo.boundingBox.min.y;
  const mainMound = markNamedPart(makeMesh('debris_grit_mound', mainMoundGeo, matGrit));
  mainMound.position.set(0, -mainMoundMinY, 0);
  animGroup.add(mainMound);
  mainMoundGeo.dispose();

  const apronConfigs = [
    { name: 'debris_apron_fl', r: L.rPile * 0.44, x: -L.rPile * 0.28, z: L.rPile * 0.22, sx: 1.12, sy: 0.11, sz: 0.88, seed: 23 },
    { name: 'debris_apron_br', r: L.rPile * 0.46, x: L.rPile * 0.26, z: -L.rPile * 0.20, sx: 0.96, sy: 0.115, sz: 1.10, seed: 37 }
  ];
  for (const cfg of apronConfigs) {
    const g = makeSmoothBlob(cfg.r, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.1, scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: cfg.seed
    });
    g.computeBoundingBox();
    const m = makeMesh(cfg.name, g, matGrit);
    m.position.set(cfg.x, -g.boundingBox.min.y, cfg.z);
    animGroup.add(m);
    g.dispose();
  }

  // 2. Faceted Concrete Rubble Anchor Chunks & Crushed Glass Aggregate Pebbles
  const rubbleConfigs = [
    { name: 'rubble_chunk_1', r: 0.088 * S, x: -L.rPile * 0.22, z: -L.rPile * 0.14, sx: 1.25, sy: 0.52, sz: 0.92, ry: 0.45, seed: 41 },
    { name: 'rubble_chunk_2', r: 0.072 * S, x: L.rPile * 0.30, z: L.rPile * 0.08, sx: 1.10, sy: 0.48, sz: 1.18, ry: 1.85, seed: 53 },
    { name: 'rubble_chunk_3', r: 0.064 * S, x: -L.rPile * 0.05, z: L.rPile * 0.34, sx: 1.32, sy: 0.42, sz: 0.84, ry: -0.72, seed: 67 }
  ];
  for (const rc of rubbleConfigs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc.r, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: rc.sx, scaleY: rc.sy, scaleZ: rc.sz, seed: rc.seed
    })));
    rGeo.computeBoundingBox();
    const rMesh = markNamedPart(makeMesh(rc.name, rGeo, matRubble));
    rMesh.position.set(rc.x, -rGeo.boundingBox.min.y + 0.004 * S, rc.z);
    rMesh.rotation.y = rc.ry;
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)));
  const pebbleCoords = [
    [-0.44, 0.30, 0.9], [0.46, -0.26, 1.1], [-0.14, -0.46, 0.85], [0.18, 0.48, 1.0]
  ];
  for (const [pIdx, [px, pz, pSc]] of pebbleCoords.entries()) {
    const pMesh = makeMesh(`glass_crumb_${pIdx + 1}`, pebbleGeo, pIdx % 2 === 0 ? matCrystal : matRubble);
    pMesh.scale.set(pSc * 1.25, pSc * 0.55, pSc * 0.95);
    pMesh.position.set(px * L.rPile, 0.015 * S * pSc, pz * L.rPile);
    pMesh.rotation.set(0.12 * (pIdx - 1), pIdx * 1.15, 0.08 * pIdx);
    animGroup.add(pMesh);
  }
  pebbleGeo.dispose();

  // 3. Sculpted Jagged Glass Shards (mix of translucent beveled panes & opaque faceted crystal)
  const shardTemplates = [
    [[-0.085, -0.045], [0.095, -0.032], [0.048, 0.135], [-0.052, 0.082]],
    [[-0.110, -0.052], [0.072, -0.060], [0.105, 0.045], [0.015, 0.125], [-0.078, 0.055]],
    [[-0.068, -0.065], [0.082, -0.028], [0.030, 0.150], [-0.045, 0.060]],
    [[-0.100, -0.038], [0.110, -0.048], [0.065, 0.075], [-0.020, 0.095], [-0.092, 0.035]],
    [[-0.076, -0.050], [0.088, -0.055], [0.095, 0.025], [-0.012, 0.115], [-0.068, 0.045]]
  ];

  const goldenAngle = 2.3999632;
  const tmpVec = new THREE.Vector3();
  const tmpEuler = new THREE.Euler(0, 0, 0, 'XYZ');

  for (let i = 0; i < L.shardDensity; i++) {
    const tNorm = i / Math.max(1, L.shardDensity - 1);
    const isHero = i < 5;
    const isMedium = i >= 5 && i < Math.floor(L.shardDensity * 0.72);
    const ptsRaw = shardTemplates[i % shardTemplates.length];

    const sizeMult = isHero
      ? (1.18 - i * 0.055) * (L.rPile / 0.62)
      : isMedium
        ? (0.86 - (i % 4) * 0.06) * (L.rPile / 0.62)
        : (0.62 + (rand() - 0.5) * 0.16) * (L.rPile / 0.62);

    const pts2D = ptsRaw.map(([x, y]) => [x * sizeMult, y * sizeMult]);
    const thick = (isHero ? 0.014 : 0.010) * S;
    const bevel = (isHero ? 0.0038 : 0.0028) * S;

    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, thick, bevel, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelSegments: 1,
      bevelHighlight: 0.24
    }));

    const radDist = isHero
      ? (0.10 + i * 0.065) * L.rPile
      : isMedium
        ? (0.34 + tNorm * 0.36) * L.rPile
        : (0.58 + tNorm * 0.30) * L.rPile;

    const theta = i * goldenAngle + (rand() - 0.5) * 0.35;
    const sx = Math.cos(theta) * radDist;
    const sz = Math.sin(theta) * radDist;

    // Hero shards angle upward from center mound; outer shards lie nearly flat on apron
    const rx = isHero
      ? (0.42 + (rand() - 0.5) * 0.38) * (i % 2 === 0 ? 1 : -1)
      : isMedium
        ? (1.02 + (rand() - 0.5) * 0.32)
        : (1.36 + (rand() - 0.5) * 0.18);
    const ry = theta + (rand() - 0.5) * 0.9;
    const rz = (rand() - 0.5) * (isHero ? 0.55 : 0.38);

    // Exact rotated minimum Y check to prevent any shard from poking below y = 0
    tmpEuler.set(rx, ry, rz, 'XYZ');
    let minLocalY = Infinity;
    for (const [px, py] of pts2D) {
      for (const pz of [-thick * 0.5, thick * 0.5]) {
        tmpVec.set(px, py, pz).applyEuler(tmpEuler);
        if (tmpVec.y < minLocalY) minLocalY = tmpVec.y;
      }
    }

    const moundSurfaceEst = L.moundH * Math.max(0.18, 1.0 - (radDist / L.rPile) * 0.78);
    const floorSafeY = -minLocalY + 0.006 * S;
    const targetEmbedY = isHero ? (moundSurfaceEst * 0.55 - minLocalY * 0.45) : floorSafeY;
    const sy = Math.max(floorSafeY, Math.min(targetEmbedY, moundSurfaceEst + 0.045 * S));

    const useCrystal = (i % 3 === 1);
    const shardMat = useCrystal ? matCrystal : matGlass;
    const shardMesh = makeMesh(`glass_shard_${i + 1}`, shardGeo, shardMat, useCrystal);
    if (isHero) markNamedPart(shardMesh);
    shardMesh.position.set(sx, sy, sz);
    shardMesh.rotation.set(rx, ry, rz);
    animGroup.add(shardMesh);
    shardGeo.dispose();
  }

  // 4. Optional Broken Industrial Window Frame Assembly (Structure Knob)
  if (L.hasBrokenFrame) {
    const frameGroup = new THREE.Group();
    frameGroup.name = 'broken_window_frame_grp';
    frameGroup.position.set(-L.rPile * 0.16, L.frameH * 0.5 + 0.012 * S, -L.rPile * 0.12);
    frameGroup.rotation.set(0.06, 0.48, -0.05);
    animGroup.add(frameGroup);

    const barAGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameLenA, L.frameH, L.frameW, 0.008 * S, 1, 2.6));
    const barAMesh = markNamedPart(makeMesh('frame_mullion_main', barAGeo, matFrame));
    barAMesh.position.set(0, 0, 0);
    frameGroup.add(barAMesh);
    barAGeo.dispose();

    const barBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameLenB, 0.008 * S, 1, 2.6));
    const barBMesh = markNamedPart(makeMesh('frame_mullion_cross', barBGeo, matFrame));
    barBMesh.position.set(-L.frameLenA * 0.5 + L.frameW * 0.5, 0, L.frameLenB * 0.5 - L.frameW * 0.5);
    frameGroup.add(barBMesh);
    barBGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 1.45, L.frameH + 0.012 * S, L.frameW * 1.45, 0.008 * S, 1, 2.8));
    const bracketMesh = makeMesh('frame_corner_bracket', bracketGeo, matFrame);
    bracketMesh.position.set(-L.frameLenA * 0.5 + L.frameW * 0.55, 0.002 * S, L.frameW * 0.06);
    frameGroup.add(bracketMesh);
    bracketGeo.dispose();

    const rRivet = 0.0085 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rivetPosList = [
      [-L.frameLenA * 0.5 + L.frameW * 0.25, L.frameH * 0.5 + 0.007 * S, -L.frameW * 0.25],
      [-L.frameLenA * 0.5 + L.frameW * 0.85, L.frameH * 0.5 + 0.007 * S, L.frameW * 0.35],
      [L.frameLenA * 0.34, L.frameH * 0.5 + 0.002 * S, 0]
    ];
    for (const [rIdx, [rxp, ryp, rzp]] of rivetPosList.entries()) {
      const rv = makeMesh(`frame_rivet_${rIdx + 1}`, rivetGeo, matFrame);
      rv.position.set(rxp, ryp, rzp);
      frameGroup.add(rv);
    }
    rivetGeo.dispose();

    // Torn rubber glazing gasket peeling off the snapped frame end
    const gasketPts = [
      [L.frameLenA * 0.18, L.frameH * 0.42, L.frameW * 0.38],
      [L.frameLenA * 0.44, L.frameH * 0.48, L.frameW * 0.44],
      [L.frameLenA * 0.56, L.frameH * 0.18, L.frameW * 0.88],
      [L.frameLenA * 0.62, -L.frameH * 0.28, L.frameW * 1.55]
    ];
    const gasketGeo = makeTaperedTube(gasketPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.65 });
    const gasketMesh = markNamedPart(makeMesh('frame_rubber_gasket', gasketGeo, matGasket));
    frameGroup.add(gasketMesh);
    gasketGeo.dispose();

    // Remaining jagged glass stub wedged inside the L-corner of the frame
    const stubPts = [
      [0, 0], [L.frameLenA * 0.36, 0], [L.frameLenA * 0.22, L.frameLenB * 0.28], [0, L.frameLenB * 0.42]
    ];
    const stubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stubPts, 0.011 * S, 0.0025 * S, {
      axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1, bevelHighlight: 0.22
    }));
    const stubMesh = markNamedPart(makeMesh('frame_wedged_pane', stubGeo, matGlass, false));
    stubMesh.position.set(-L.frameLenA * 0.5 + L.frameW * 0.72, 0.004 * S, L.frameW * 0.32);
    frameGroup.add(stubMesh);
    stubGeo.dispose();

    // Industrial yellow/black caution decal on top face of main mullion bar
    const matHazardDecal = makeCanvasDecal('mat_hazard_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5B82E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2229';
      for (let sx = -h; sx < w + h; sx += 26) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 12, 0);
        ctx2d.lineTo(sx - 6, h);
        ctx2d.lineTo(sx - 18, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E2229';
      ctx2d.fillRect(24, 18, w - 48, h - 36);
      ctx2d.strokeStyle = '#F5B82E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(26, 20, w - 52, h - 40);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION GLASS', w * 0.5, h * 0.51, w - 64);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.10 });

    mountSurfaceDecal('frame_hazard_stencil', barAMesh, matHazardDecal, [L.frameLenA * 0.36, L.frameW * 0.72], {
      face: '+y',
      offsetUV: [L.frameLenA * 0.14, 0],
      surfaceOffset: 0.0045 * S,
      parent: frameGroup
    });
  }

  // 5. Industrial Safety Reflector Beacon Puck (focal affordance & nightMode glow)
  const puckX = L.rPile * 0.48;
  const puckZ = L.rPile * 0.44;
  const puckBasePairs = [
    [0, 0],
    [L.rPuck, 0],
    [L.rPuck * 0.96, L.puckH * 0.55],
    [L.rPuck * 0.76, L.puckH],
    [0, L.puckH]
  ];
  const puckBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(puckBasePairs, 12));
  const puckBase = markNamedPart(makeMesh('hazard_puck_base', puckBaseGeo, matGasket));
  puckBase.position.set(puckX, 0, puckZ);
  animGroup.add(puckBase);
  puckBaseGeo.dispose();

  const puckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPuck * 1.18, L.puckH * 0.42, L.rPuck * 1.18, 0.006 * S, 1, 2.8));
  const puckCollar = makeMesh('hazard_puck_collar', puckCollarGeo, matFrame);
  puckCollar.position.set(puckX, L.puckH * 0.92, puckZ);
  puckCollar.rotation.y = Math.PI * 0.25;
  animGroup.add(puckCollar);
  puckCollarGeo.dispose();

  const puckLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rPuck * 0.42, 0)));
  const puckLens = markNamedPart(makeMesh('hazard_puck_lens', puckLensGeo, matBeacon, false));
  puckLens.scale.set(1.0, 0.58, 1.0);
  puckLens.position.set(puckX, L.puckH * 1.15, puckZ);
  animGroup.add(puckLens);
  puckLensGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.moundH + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [puckX, L.puckH + 0.02 * S, puckZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_glass_shards_pile',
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