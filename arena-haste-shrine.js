// Asset: arena_haste_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered octagonal arena haste shrine with sculpted wind-wing pylons, carved rune pad, and dual rotating arcane gyro rings around a levitating speed crystal.
// Rig: rotary_mechanism (rotor_pivot + ring_outer_pivot + ring_inner_pivot + float_pivot -> core_pivot) | Zeroed Rest Pose.

export const meta = {
  id: 'arena_haste_shrine',
  name: 'Arena Haste Shrine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_buff_shrine', 'rotary_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'shrine', 'haste', 'speed', 'buff', 'trigger', 'rune', 'crystal', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Center of the levitating haste crystal for wind aura, speed trail, or activation burst VFX',
    top_stack: 'Center of the octagonal rune altar pad for alternate relic or buff orb placement',
    slot_1: 'Attached to the spinning core_pivot for orbiting status runes or buff icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'zephyr_marble',
      options: ['zephyr_marble', 'obsidian_volt', 'sunforged_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.6,
      max: 2.5,
      step: 0.1
    },
    pylonStyle: {
      type: 'select',
      group: 'structure',
      default: 'twin_winged',
      options: ['twin_winged', 'quad_sanctum', 'open_altar']
    },
    hasGyroRings: {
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
      label: 'Zephyr Winged Shrine',
      values: {
        colorway: 'zephyr_marble',
        accentColor: '',
        shrineHeight: 2.0,
        pylonStyle: 'twin_winged',
        hasGyroRings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sunforged Altar',
      values: {
        colorway: 'sunforged_sand',
        accentColor: '',
        shrineHeight: 1.6,
        pylonStyle: 'open_altar',
        hasGyroRings: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Quad Sanctum',
      values: {
        colorway: 'zephyr_marble',
        accentColor: '#FF9E2C',
        shrineHeight: 2.5,
        pylonStyle: 'quad_sanctum',
        hasGyroRings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Obsidian Volt Overdrive',
      values: {
        colorway: 'obsidian_volt',
        accentColor: '#00E5FF',
        shrineHeight: 2.1,
        pylonStyle: 'quad_sanctum',
        hasGyroRings: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Emerald Gale Pylons',
      values: {
        colorway: 'sunforged_sand',
        accentColor: '#3FB950',
        shrineHeight: 2.2,
        pylonStyle: 'twin_winged',
        hasGyroRings: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_healing_fountain',
    'arena_damage_obelisk',
    'arena_jump_pad',
    'arena_banner_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['zephyr_marble', 'obsidian_volt', 'sunforged_sand'], 'zephyr_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.6, 2.5, 2.0);
  const pylonStyle = pick(options.pylonStyle, ['twin_winged', 'quad_sanctum', 'open_altar'], 'twin_winged');
  const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pylonStyle, hasGyroRings, nightMode, scale: scaleVal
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
    zephyr_marble: {
      stone: '#8C96A4',
      slate: '#4F5968',
      brass: '#D4A24C',
      iron: '#3A424E',
      glow: '#00E5FF',
      glass: '#8FD3F4'
    },
    obsidian_volt: {
      stone: '#484E5A',
      slate: '#2E333D',
      brass: '#C99646',
      iron: '#262B34',
      glow: '#00E5FF',
      glass: '#7AD7F0'
    },
    sunforged_sand: {
      stone: '#B99A70',
      slate: '#6E553B',
      brass: '#E0AC48',
      iron: '#453A30',
      glow: '#FF9E2C',
      glass: '#FFE2A8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.zephyr_marble;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const plinthBaseH = 0.16 * S;
  const plinthMidH = 0.14 * S;
  const plinthCapH = 0.10 * S;
  const plinthTopY = plinthBaseH + plinthMidH + plinthCapH;
  const rPlinth = 0.86 * S;
  const rMid = 0.68 * S;
  const rCap = 0.54 * S;
  const rPad = 0.40 * S;
  const coreY = plinthTopY + (totalH - plinthTopY) * 0.54;
  const coreH = Math.min(0.62 * S, (totalH - plinthTopY) * 0.44);
  const rCore = 0.145 * S;
  const rRotor = 0.25 * S;
  const rInnerRing = 0.36 * S;
  const rOuterRing = 0.49 * S;
  const pylonTopY = totalH - 0.08 * S;
  const pylonBaseY = plinthBaseH + plinthMidH - 0.02 * S;
  const pylonSpanX = 0.58 * S;
  const rObelisk = 0.12 * S;
  const rRivet = 0.015 * S;

  const L = strictLayout({
    S, totalH, plinthBaseH, plinthMidH, plinthCapH, plinthTopY,
    rPlinth, rMid, rCap, rPad,
    coreY, coreH, rCore, rRotor, rInnerRing, rOuterRing,
    pylonTopY, pylonBaseY, pylonSpanX, rObelisk, rRivet
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_shrine_slate', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_shrine_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    renderOrder: 6
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const makeOctagonPoints = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matRunePadDecal = makeCanvasDecal('mat_shrine_rune_pad_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A313C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * rad * 0.85, cy + Math.sin(a) * rad * 0.85);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#E8C268';
      ctx2d.beginPath();
      ctx2d.moveTo(0, -14);
      ctx2d.lineTo(9, 6);
      ctx2d.lineTo(0, 12);
      ctx2d.lineTo(-9, 6);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 16;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const dy of [-58, 0, 58]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 72, cy + dy + 28);
      ctx2d.lineTo(cx, cy + dy - 30);
      ctx2d.lineTo(cx + 72, cy + dy + 28);
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_shrine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    for (const dx of [-58, 0, 58]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + dx - 22, h * 0.72);
      ctx2d.lineTo(w * 0.5 + dx, h * 0.28);
      ctx2d.lineTo(w * 0.5 + dx + 22, h * 0.72);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.32,
    metalness: 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.zephyr_marble;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_slate) matByName.mat_shrine_slate.color.set(p.slate);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_glass) matByName.mat_shrine_glass.color.set(p.glass);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(gHex);
      setDayEmissive(matByName.mat_shrine_core, gHex, 0.42);
      setNightEmissive(matByName.mat_shrine_core, gHex, 1.55);
    }
    if (matByName.mat_shrine_rune_pad_decal) {
      setDayEmissive(matByName.mat_shrine_rune_pad_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_shrine_rune_pad_decal, gHex, 1.15);
    }
    if (matByName.mat_shrine_plaque_decal) {
      setDayEmissive(matByName.mat_shrine_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_shrine_plaque_decal, gHex, 0.95);
    }
  });

  const plinthColliders = [];

  // 1. Primary Tiered Octagonal Stone Plinth
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPoints(L.rPlinth), L.plinthBaseH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const plinthBase = markNamedPart(makeMesh('shrine_plinth_base', baseGeo, matStone));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthColliders.push(plinthBase);
  baseGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPoints(L.rMid), L.plinthMidH + 0.015 * S, 0.018 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const plinthMid = markNamedPart(makeMesh('shrine_plinth_mid', midGeo, matSlate));
  plinthMid.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthMid);
  plinthColliders.push(plinthMid);
  midGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPoints(L.rCap), L.plinthCapH + 0.015 * S, 0.016 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  }));
  const plinthCap = markNamedPart(makeMesh('shrine_plinth_cap', capGeo, matStone));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthMidH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthColliders.push(plinthCap);
  capGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 1.12, 0],
    [L.rPad * 1.12, 0.018 * S],
    [L.rPad * 1.04, 0.038 * S],
    [L.rPad * 0.96, 0.038 * S],
    [L.rPad * 0.94, 0.026 * S],
    [0, 0.026 * S]
  ], 24);
  const altarBezel = markNamedPart(makeMesh('shrine_altar_bezel', bezelGeo, matBrass));
  altarBezel.position.set(0, L.plinthTopY - 0.010 * S, 0);
  animGroup.add(altarBezel);
  bezelGeo.dispose();

  const padDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.92, 0],
    [L.rPad * 0.92, 0.022 * S],
    [0, 0.022 * S]
  ], 24);
  const runePadMesh = markNamedPart(makeMesh('shrine_rune_pad', padDiscGeo, matSlate));
  runePadMesh.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(runePadMesh);
  padDiscGeo.dispose();

  mountSurfaceDecal('shrine_rune_pad_sigil', runePadMesh, matRunePadDecal, [L.rPad * 1.66, L.rPad * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front & Rear Carved Rune Plaques (4-view front + back detail)
  const plaqueFrameW = 0.34 * S;
  const plaqueFrameH = 0.13 * S;
  const plaqueFrameD = 0.045 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    plaqueFrameW, plaqueFrameH, plaqueFrameD, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }
  ));
  const plaqueBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    plaqueFrameW, plaqueFrameH, plaqueFrameD, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }
  ));

  const frontPlaqueZ = L.rPlinth * Math.cos(Math.PI / 8) - 0.008 * S;
  const frontPlaque = markNamedPart(makeMesh('shrine_plaque_front', plaqueFrameGeo, matBrass));
  frontPlaque.position.set(0, L.plinthBaseH * 0.56, frontPlaqueZ);
  animGroup.add(frontPlaque);

  const backPlaque = markNamedPart(makeMesh('shrine_plaque_back', plaqueBackGeo, matBrass));
  backPlaque.position.set(0, L.plinthBaseH * 0.56, -frontPlaqueZ);
  animGroup.add(backPlaque);
  plaqueFrameGeo.dispose();
  plaqueBackGeo.dispose();

  mountSurfaceDecal('shrine_plaque_front_decal', frontPlaque, matPlaqueDecal, [plaqueFrameW * 0.80, plaqueFrameH * 0.72], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('shrine_plaque_back_decal', backPlaque, matPlaqueDecal, [plaqueFrameW * 0.80, plaqueFrameH * 0.72], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4 Diagonal Corner Anchor Blocks, Faceted Energy Shards & Iron Struts
  const cornerStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rObelisk * 1.45, 0.24 * S, L.rObelisk * 1.45, 0.018 * S, 2, 2.35, 0.86));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rObelisk * 1.56, 0.042 * S, L.rObelisk * 1.56, 0.010 * S, 1, 2.8));
  const cornerShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const dist = L.rPlinth * 0.82;
    const cx = Math.cos(ang) * dist;
    const cz = Math.sin(ang) * dist;

    const cStone = makeMesh(`shrine_corner_bollard_${i + 1}`, cornerStoneGeo, matSlate);
    cStone.position.set(cx, 0.12 * S, cz);
    cStone.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(cStone);

    const cCap = makeMesh(`shrine_corner_cap_${i + 1}`, cornerCapGeo, matBrass);
    cCap.position.set(cx, 0.24 * S, cz);
    cCap.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(cCap);

    const shard = makeMesh(`shrine_corner_shard_${i + 1}`, cornerShardGeo, matCore, false);
    shard.position.set(cx, 0.285 * S, cz);
    shard.scale.set(0.85, 1.35, 0.85);
    animGroup.add(shard);

    const rivet = makeMesh(`shrine_corner_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (dist + L.rObelisk * 0.72), 0.18 * S, Math.sin(ang) * (dist + L.rObelisk * 0.72));
    animGroup.add(rivet);

    makeStrutBetween(
      `shrine_corner_strut_${i + 1}`,
      [cx * 0.88, 0.20 * S, cz * 0.88],
      [Math.cos(ang) * (L.rCap * 0.84), L.plinthTopY - 0.03 * S, Math.sin(ang) * (L.rCap * 0.84)],
      [0.024 * S, 0.018 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }
  cornerStoneGeo.dispose();
  cornerCapGeo.dispose();
  cornerShardGeo.dispose();
  rivetGeo.dispose();

  // 2. Structure Knob Branch: Pylons & Swept Wind-Wing Fins
  const wingFinPts = [
    [0.0, 0.0],
    [0.14 * S, 0.06 * S],
    [0.24 * S, 0.26 * S],
    [0.34 * S, 0.56 * S],
    [0.16 * S, 0.44 * S],
    [0.06 * S, 0.24 * S],
    [-0.02 * S, 0.08 * S]
  ];
  const wingFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingFinPts, 0.044 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));

  if (pylonStyle === 'twin_winged' || pylonStyle === 'quad_sanctum') {
    const pylonH = Math.max(0.85 * S, L.pylonTopY - L.pylonBaseY);
    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, pylonH, 0.22 * S, 0.024 * S, 2, 2.3, 0.78));
    const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.065 * S, 0.26 * S, 0.012 * S, 1, 2.8));
    const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));

    const pylonSpecs = pylonStyle === 'quad_sanctum'
      ? [
          { tag: 'l', x: L.pylonSpanX, z: 0, rotY: 0 },
          { tag: 'r', x: -L.pylonSpanX, z: 0, rotY: Math.PI },
          { tag: 'f', x: 0, z: L.pylonSpanX, rotY: -Math.PI * 0.5 },
          { tag: 'b', x: 0, z: -L.pylonSpanX, rotY: Math.PI * 0.5 }
        ]
      : [
          { tag: 'l', x: L.pylonSpanX, z: 0, rotY: 0 },
          { tag: 'r', x: -L.pylonSpanX, z: 0, rotY: Math.PI }
        ];

    for (const ps of pylonSpecs) {
      const pylonGroup = new THREE.Group();
      pylonGroup.name = `shrine_pylon_group_${ps.tag}`;
      pylonGroup.position.set(ps.x, L.pylonBaseY, ps.z);
      pylonGroup.rotation.y = ps.rotY;
      animGroup.add(pylonGroup);

      const shaft = markNamedPart(makeMesh(`shrine_pylon_${ps.tag}`, pylonShaftGeo, matStone));
      shaft.position.set(0, pylonH * 0.5, 0);
      pylonGroup.add(shaft);
      plinthColliders.push(shaft);

      const collarLow = makeMesh(`shrine_pylon_collar_low_${ps.tag}`, pylonCollarGeo, matBrass);
      collarLow.position.set(0, 0.14 * S, 0);
      pylonGroup.add(collarLow);

      const collarHigh = makeMesh(`shrine_pylon_collar_high_${ps.tag}`, pylonCollarGeo, matBrass);
      collarHigh.position.set(0, pylonH * 0.82, 0);
      collarHigh.scale.set(0.88, 1.0, 0.88);
      pylonGroup.add(collarHigh);

      const wingFin = makeMesh(`shrine_pylon_wing_${ps.tag}`, wingFinGeo, matBrass);
      wingFin.position.set(0.05 * S, pylonH * 0.52, 0);
      pylonGroup.add(wingFin);

      const tipCrystal = makeMesh(`shrine_pylon_tip_${ps.tag}`, pylonTipGeo, matCore, false);
      tipCrystal.position.set(0, pylonH + 0.055 * S, 0);
      tipCrystal.scale.set(0.8, 1.4, 0.8);
      pylonGroup.add(tipCrystal);

      makeStrutBetween(
        `shrine_pylon_brace_${ps.tag}`,
        [ps.x * 0.94, L.plinthBaseH + 0.05 * S, ps.z * 0.94],
        [ps.x * 0.98, L.pylonBaseY + 0.24 * S, ps.z * 0.98],
        [0.030 * S, 0.024 * S],
        matIron,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }

    if (pylonStyle === 'quad_sanctum') {
      const archCrownY = L.pylonBaseY + pylonH * 0.88;
      const archRingGeo = new THREE.TorusGeometry(L.pylonSpanX, 0.026 * S, 10, 32);
      const archCrown = markNamedPart(makeMesh('shrine_sanctum_crown_ring', archRingGeo, matBrass));
      archCrown.rotation.x = Math.PI * 0.5;
      archCrown.position.set(0, archCrownY, 0);
      animGroup.add(archCrown);
      archRingGeo.dispose();
    }

    pylonShaftGeo.dispose();
    pylonCollarGeo.dispose();
    pylonTipGeo.dispose();
  } else {
    // Open Altar variant: 4 low swept wind-vane pedestals framing the open rune circle
    const lowPylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.14 * S, 0.018 * S, 2, 2.35, 0.82));
    for (const [tag, x, z, rotY] of [['l', L.rCap * 0.96, 0, 0], ['r', -L.rCap * 0.96, 0, Math.PI]]) {
      const lowP = markNamedPart(makeMesh(`shrine_altar_fin_base_${tag}`, lowPylonGeo, matStone));
      lowP.position.set(x, L.plinthBaseH + L.plinthMidH + 0.15 * S, z);
      animGroup.add(lowP);

      const lowWing = makeMesh(`shrine_altar_wing_${tag}`, wingFinGeo, matBrass);
      lowWing.position.set(x, L.plinthTopY + 0.06 * S, z);
      lowWing.rotation.y = rotY;
      lowWing.scale.set(0.72, 0.72, 0.72);
      animGroup.add(lowWing);
    }
    lowPylonGeo.dispose();
  }
  wingFinGeo.dispose();

  // 3. Rotary Mechanism Hierarchy (Zeroed Rest Pose)
  // A) Always-active orbital wind-vane rotor beneath the core crystal
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreY - L.coreH * 0.36, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 1.0 }
  }));

  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.016 * S, 8, 24);
  const rotorRing = makeMesh('shrine_rotor_ring', rotorRingGeo, matBrass, false);
  rotorRing.rotation.x = Math.PI * 0.5;
  rotorRing.userData.allowFloat = true;
  rotorPivot.add(rotorRing);
  rotorRingGeo.dispose();

  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, -0.025 * S], [0, 0.055 * S], [0.048 * S, -0.025 * S], [0, 0.006 * S]],
    0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const vane = makeMesh(`shrine_rotor_chevron_${i + 1}`, chevronGeo, matCore, false);
    vane.position.set(Math.cos(a) * L.rRotor, 0, Math.sin(a) * L.rRotor);
    vane.rotation.y = -a;
    vane.userData.allowFloat = true;
    rotorPivot.add(vane);
  }
  chevronGeo.dispose();

  // B) Optional Dual Concentric Arcane Gyro Rings (hasGyroRings structure knob)
  if (hasGyroRings) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
    }));
    const outerTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_tilt_offset', { rot: [0.22, 0, 0.18] });

    const outerBandGeo = new THREE.TorusGeometry(L.rOuterRing, 0.020 * S, 10, 32);
    const outerBand = markNamedPart(makeMesh('shrine_gyro_outer_band', outerBandGeo, matBrass, false));
    outerBand.rotation.x = Math.PI * 0.5;
    outerBand.userData.allowFloat = true;
    outerTiltOffset.add(outerBand);
    outerBandGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.008 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const ox = Math.cos(a) * L.rOuterRing;
      const oz = Math.sin(a) * L.rOuterRing;

      const clampNode = makeMesh(`shrine_gyro_outer_clamp_${i + 1}`, clampGeo, matIron, false);
      clampNode.position.set(ox, 0, oz);
      clampNode.rotation.y = -a;
      clampNode.userData.allowFloat = true;
      outerTiltOffset.add(clampNode);

      const pip = makeMesh(`shrine_gyro_outer_pip_${i + 1}`, pipGeo, matCore, false);
      pip.position.set(Math.cos(a) * (L.rOuterRing + 0.036 * S), 0, Math.sin(a) * (L.rOuterRing + 0.036 * S));
      pip.userData.allowFloat = true;
      outerTiltOffset.add(pip);
    }
    clampGeo.dispose();
    pipGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 26, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 1.0 }
    }));
    const innerTiltOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [-0.42, 0, -0.30] });

    const innerBandGeo = new THREE.TorusGeometry(L.rInnerRing, 0.015 * S, 8, 28);
    const innerBand = markNamedPart(makeMesh('shrine_gyro_inner_band', innerBandGeo, matBrass, false));
    innerBand.rotation.x = Math.PI * 0.5;
    innerBand.userData.allowFloat = true;
    innerTiltOffset.add(innerBand);
    innerBandGeo.dispose();

    const finletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.022 * S], [0.095 * S, 0], [0, 0.022 * S], [-0.022 * S, 0]],
      0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    for (const [idx, sgn] of [[1, 1], [2, -1]]) {
      const finlet = makeMesh(`shrine_gyro_inner_fin_${idx}`, finletGeo, matBrass, false);
      finlet.position.set(sgn * (L.rInnerRing + 0.028 * S), 0, 0);
      finlet.rotation.y = sgn > 0 ? 0 : Math.PI;
      finlet.userData.allowFloat = true;
      innerTiltOffset.add(finlet);
    }
    finletGeo.dispose();
  }

  // C) Prismatic Float Bob Pivot -> Energy Core Pivot (Hero Faceted Haste Crystal)
  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.coreY, 0], {
    role: 'float_bob',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.07 * S, 0.07 * S] }
  }));

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 1.2 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.5],
    [L.rCore * 0.55, -L.coreH * 0.24],
    [L.rCore, 0],
    [L.rCore * 0.65, L.coreH * 0.28],
    [0, L.coreH * 0.5]
  ], 6)));
  const coreCrystal = markNamedPart(makeMesh('shrine_haste_crystal', crystalGeo, matCore, false));
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  const sheathGeo = makeFaceted(makeLatheProfile([
    [0, -L.coreH * 0.56],
    [L.rCore * 0.68, -L.coreH * 0.26],
    [L.rCore * 1.18, 0],
    [L.rCore * 0.78, L.coreH * 0.30],
    [0, L.coreH * 0.56]
  ], 6));
  const coreSheath = makeMesh('shrine_haste_crystal_sheath', sheathGeo, matGlass, false);
  coreSheath.userData.allowFloat = true;
  corePivot.add(coreSheath);
  sheathGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(L.rCore * 1.12, 0.018 * S, 8, 18);
  const coreWaist = markNamedPart(makeMesh('shrine_core_waist_ring', waistRingGeo, matBrass, false));
  coreWaist.rotation.x = Math.PI * 0.5;
  coreWaist.userData.allowFloat = true;
  corePivot.add(coreWaist);
  waistRingGeo.dispose();

  const coreWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.02 * S],
    [0.11 * S, 0.02 * S],
    [0.18 * S, 0.14 * S],
    [0.09 * S, 0.10 * S],
    [0.02 * S, 0.03 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const cWing = makeMesh(`shrine_core_wing_${sideTag}`, coreWingGeo, matBrass, false);
    cWing.position.set(sgn * (L.rCore * 1.05), 0, 0);
    cWing.rotation.y = sgn > 0 ? 0 : Math.PI;
    cWing.userData.allowFloat = true;
    corePivot.add(cWing);
  }
  coreWingGeo.dispose();

  // 4. Sockets & Analytical Colliders
  addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(plinthColliders, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_shrine_core',
    type: 'sphere',
    parentNode: corePivot,
    center: [0, 0, 0],
    radius: L.rCore * 2.1,
    layer: 'mechanism'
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