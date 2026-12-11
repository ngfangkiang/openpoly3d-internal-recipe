// Asset: poker_chip_carousel | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase + rotary carousel pivot

export const meta = {
  id: 'poker_chip_carousel',
  name: 'Poker Chip Carousel',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'rotatable_prop', 'tabletop_game', 'customizable_colorway'],
  sceneTags: ['poker', 'casino', 'boardgame', 'chips', 'carousel', 'tabletop', 'wood', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the poker chip carousel on a gaming table'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_club',
      options: ['mahogany_club', 'emerald_monte_carlo', 'obsidian_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 10,
      step: 2
    },
    chipFillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.35,
      max: 1.00,
      step: 0.05
    },
    hasCardDeckRack: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mahogany Club Carousel',
      values: { colorway: 'mahogany_club', accentColor: '', slotCount: 8, chipFillRatio: 0.80, hasCardDeckRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 6-Bay Caddy',
      values: { colorway: 'emerald_monte_carlo', accentColor: '', slotCount: 6, chipFillRatio: 0.45, hasCardDeckRack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 10-Bay High Roller',
      values: { colorway: 'obsidian_vip', accentColor: '', slotCount: 10, chipFillRatio: 1.00, hasCardDeckRack: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'VIP Lounge Glow',
      values: { colorway: 'obsidian_vip', accentColor: '#00E5FF', slotCount: 8, chipFillRatio: 0.85, hasCardDeckRack: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open 6-Bay Tournament',
      values: { colorway: 'mahogany_club', accentColor: '#FF9E2C', slotCount: 6, chipFillRatio: 0.95, hasCardDeckRack: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'poker_playing_card_deck',
    'casino_dealer_button',
    'velvet_dice_tray',
    'brass_chip_rake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_club', 'emerald_monte_carlo', 'obsidian_vip'], 'mahogany_club');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawSlots = clampInt(options.slotCount, 6, 10, 8);
  const slotCount = rawSlots % 2 === 0 ? rawSlots : rawSlots - 1;
  const chipFillRatio = clamp(options.chipFillRatio, 0.35, 1.00, 0.80);
  const hasCardDeckRack = options.hasCardDeckRack !== undefined ? Boolean(options.hasCardDeckRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, slotCount, chipFillRatio, hasCardDeckRack, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    mahogany_club: {
      wood: '#7A3E24',
      woodDark: '#4F2616',
      felt: '#266B45',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      cardBack: '#9E2335',
      plaqueBg: '#2C1910'
    },
    emerald_monte_carlo: {
      wood: '#8E5A34',
      woodDark: '#5E391F',
      felt: '#1F5C4A',
      brass: '#E0B454',
      glow: '#3FB950',
      cardBack: '#1D4D8F',
      plaqueBg: '#162C24'
    },
    obsidian_vip: {
      wood: '#333842',
      woodDark: '#20242B',
      felt: '#7A2032',
      brass: '#C9D2DC',
      glow: '#00E5FF',
      cardBack: '#262B36',
      plaqueBg: '#181B22'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_club;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rChip = 0.031 * S;
  const dividerThick = 0.012 * S;
  const minRingR = (2 * rChip + dividerThick + 0.013 * S) / (2 * Math.sin(Math.PI / slotCount));
  const rChipRing = Math.max(0.118 * S, minRingR);
  const rCarousel = rChipRing + rChip + 0.022 * S;
  const rCore = Math.max(0.068 * S, rChipRing - rChip - 0.011 * S);
  const rPedestal = rCarousel * 0.84;
  const footH = 0.008 * S;
  const baseH = 0.036 * S;
  const rotorY = footH + baseH + 0.004 * S;
  const platterH = 0.028 * S;
  const drumH = 0.152 * S;
  const maxStackH = drumH - platterH - 0.014 * S;
  const stackH = Math.max(0.034 * S, maxStackH * chipFillRatio);
  const handleH = 0.132 * S;
  const rHandleTube = 0.0075 * S;

  const L = strictLayout({
    S, slotCount, rChip, dividerThick, rChipRing, rCarousel, rCore, rPedestal,
    footH, baseH, rotorY, platterH, drumH, maxStackH, stackH, handleH, rHandleTube
  });

  const matWood = makeMat('mat_carousel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.04, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_carousel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matFelt = makeMat('mat_carousel_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_carousel_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_carousel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_carousel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matCardEdge = makeMat('mat_card_edge', 'secondary_trim', {
    color: '#F4EFE4', roughness: 0.52, metalness: 0.02
  });

  const CHIP_SPEC = [
    { name: 'red',   body: '#C93B4B', edge: '#FFF6E5', label: '$5'   },
    { name: 'blue',  body: '#2F6FD6', edge: '#FFF6E5', label: '$10'  },
    { name: 'green', body: '#2E8B57', edge: '#F5D061', label: '$25'  },
    { name: 'black', body: '#2E333B', edge: '#D4A24C', label: '$100' },
    { name: 'ivory', body: '#EDE4D3', edge: '#C93B4B', label: '$500' }
  ];
  const chipMats = CHIP_SPEC.map((spec) => makeMat(`mat_chip_${spec.name}`, 'primary_surface', {
    color: spec.body, roughness: 0.40, metalness: 0.05
  }));
  const chipDecalMats = CHIP_SPEC.map((spec) => makeCanvasDecal(`mat_chip_decal_${spec.name}`, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = spec.body;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = spec.edge;
    ctx2d.lineWidth = w * 0.11;
    for (let k = 0; k < 6; k++) {
      const a0 = (k * Math.PI) / 3 - 0.16;
      const a1 = a0 + 0.32;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.89, a0, a1);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = spec.edge;
    ctx2d.lineWidth = w * 0.025;
    ctx2d.setLineDash([8, 6]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = spec.body;
    ctx2d.lineWidth = w * 0.024;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.47, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = spec.body;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(spec.label, cx, cy + 2, w * 0.42);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.04, clipCircle: true }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_club;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_carousel_wood) matByName.mat_carousel_wood.color.set(p.wood);
    if (matByName.mat_carousel_wood_dark) matByName.mat_carousel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_carousel_felt) matByName.mat_carousel_felt.color.set(p.felt);
    if (matByName.mat_carousel_brass) matByName.mat_carousel_brass.color.set(p.brass);
    if (matByName.mat_carousel_glow) {
      matByName.mat_carousel_glow.color.set(g);
      setDayEmissive(matByName.mat_carousel_glow, g, 0.14);
      setNightEmissive(matByName.mat_carousel_glow, g, 1.40);
    }
  });

  // 1. Stationary Lazy-Susan Pedestal Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, L.footH * 0.65], [0.016 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`carousel_rubber_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rPedestal * 0.72, 0, Math.sin(ang) * L.rPedestal * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, L.footH],
    [L.rPedestal * 0.96, L.footH],
    [L.rPedestal, L.footH + L.baseH * 0.28],
    [L.rPedestal * 0.94, L.footH + L.baseH * 0.65],
    [L.rPedestal * 0.84, L.footH + L.baseH * 0.84],
    [L.rPedestal * 0.84, L.footH + L.baseH],
    [0, L.footH + L.baseH]
  ], 24);
  const pedMesh = markNamedPart(makeMesh('carousel_pedestal_base', pedGeo, matWoodDark));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH + L.baseH - 0.004 * S],
    [L.rPedestal * 0.74, L.footH + L.baseH - 0.004 * S],
    [L.rPedestal * 0.76, L.footH + L.baseH + 0.006 * S],
    [0, L.footH + L.baseH + 0.006 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('carousel_bearing_ring', bearingGeo, matBrass)));
  bearingGeo.dispose();

  const ledGeo = makeLatheProfile([
    [L.rPedestal * 0.82, L.footH + L.baseH * 0.74],
    [L.rPedestal * 0.88, L.footH + L.baseH * 0.74],
    [L.rPedestal * 0.88, L.footH + L.baseH * 0.92],
    [L.rPedestal * 0.82, L.footH + L.baseH * 0.92]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('carousel_led_ring', ledGeo, matGlow, false)));
  ledGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('carousel_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.42, L.rPedestal * 0.96);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_carousel_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5D68B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL CLUB', w * 0.5, h * 0.5 + 1, w - 26);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.30, transparent: false });
  mountSurfaceDecal('carousel_plaque_label', plaqueMesh, matPlaqueDecal, [0.078 * S, 0.017 * S], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 2. Rotating Carousel Drum Pivot
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'carousel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rCarousel * 0.92, 0],
    [L.rCarousel, L.platterH * 0.35],
    [L.rCarousel, L.platterH * 0.82],
    [L.rCarousel * 0.96, L.platterH],
    [0, L.platterH]
  ], 28);
  rotorPivot.add(markNamedPart(makeMesh('carousel_platter_base', platterGeo, matWood)));
  platterGeo.dispose();

  const feltGeo = makeLatheProfile([
    [0, L.platterH - 0.002 * S],
    [L.rCarousel - 0.016 * S, L.platterH - 0.002 * S],
    [L.rCarousel - 0.018 * S, L.platterH + 0.004 * S],
    [0, L.platterH + 0.004 * S]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('carousel_felt_inlay', feltGeo, matFelt)));
  feltGeo.dispose();

  const brassRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCarousel * 0.985, L.platterH * 0.24],
    [L.rCarousel + 0.007 * S, L.platterH * 0.38],
    [L.rCarousel + 0.007 * S, L.platterH * 0.78],
    [L.rCarousel * 0.985, L.platterH * 0.92]
  ], 28));
  rotorPivot.add(markNamedPart(makeMesh('carousel_brass_rim', brassRimGeo, matBrass)));
  brassRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, L.platterH - 0.006 * S],
    [L.rCore * 1.06, L.platterH - 0.006 * S],
    [L.rCore, L.platterH + 0.016 * S],
    [L.rCore * 0.96, L.drumH - 0.018 * S],
    [L.rCore * 1.04, L.drumH - 0.006 * S],
    [L.rCore * 0.98, L.drumH],
    [0, L.drumH]
  ], 20);
  rotorPivot.add(markNamedPart(makeMesh('carousel_center_hub', hubGeo, matWood)));
  hubGeo.dispose();

  const hubBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCore * 0.95, L.drumH * 0.56],
    [L.rCore * 1.05, L.drumH * 0.58],
    [L.rCore * 1.05, L.drumH * 0.67],
    [L.rCore * 0.95, L.drumH * 0.69]
  ], 20));
  rotorPivot.add(makeMesh('carousel_hub_brass_band', hubBandGeo, matBrass));
  hubBandGeo.dispose();

  // 3. Radial Divider Fins & Outer Retaining Clips
  const finLen = L.rCarousel - L.rCore - 0.004 * S;
  const finH = L.drumH - L.platterH - 0.008 * S;
  const finGeo = makeBeveledExtrude([
    [0, 0],
    [finLen, 0],
    [finLen, finH * 0.74],
    [finLen * 0.62, finH * 0.96],
    [0, finH]
  ], L.dividerThick, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (let i = 0; i < L.slotCount; i++) {
    const finAng = ((i + 0.5) * Math.PI * 2) / L.slotCount;
    const finPivot = new THREE.Group();
    finPivot.rotation.y = finAng;
    const finMesh = makeMesh(`carousel_divider_${i + 1}`, finGeo, matWoodDark);
    finMesh.position.set(L.rCore - 0.006 * S, L.platterH, 0);
    finPivot.add(finMesh);
    rotorPivot.add(finPivot);

    const bayAng = (i * Math.PI * 2) / L.slotCount;
    const cx = Math.cos(bayAng);
    const sz = Math.sin(bayAng);

    const clip = makeMesh(`carousel_bay_clip_${i + 1}`, clipGeo, matBrass);
    clip.position.set(cx * (L.rCarousel - 0.008 * S), L.platterH + 0.014 * S, sz * (L.rCarousel - 0.008 * S));
    clip.rotation.y = -bayAng + Math.PI * 0.5;
    rotorPivot.add(clip);

    const stud = makeMesh(`carousel_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(finAng) * (L.rCarousel + 0.006 * S), L.platterH * 0.56, Math.sin(finAng) * (L.rCarousel + 0.006 * S));
    rotorPivot.add(stud);
  }
  finGeo.dispose();
  clipGeo.dispose();
  studGeo.dispose();

  // 4. Ribbed Poker Chip Stacks & Top Hero Chip Decals
  const topChipH = 0.0075 * S;
  const bodyStackH = Math.max(0.022 * S, L.stackH - topChipH);
  const grooveCount = Math.max(4, Math.round(bodyStackH / (0.0078 * S)));
  const stackPairs = [[0, 0], [L.rChip, 0]];
  for (let g = 0; g < grooveCount; g++) {
    const y0 = (g / grooveCount) * bodyStackH;
    const yMid = ((g + 0.5) / grooveCount) * bodyStackH;
    const y1 = ((g + 1) / grooveCount) * bodyStackH;
    stackPairs.push([L.rChip, y0 + 0.0012 * S]);
    stackPairs.push([L.rChip * 0.94, yMid]);
    stackPairs.push([L.rChip, y1 - 0.0012 * S]);
  }
  stackPairs.push([L.rChip, bodyStackH], [0, bodyStackH]);
  const chipStackGeo = makeLatheProfile(stackPairs, 16);

  const topChipGeo = makeLatheProfile([
    [0, 0],
    [L.rChip * 0.96, 0],
    [L.rChip, topChipH * 0.25],
    [L.rChip, topChipH * 0.78],
    [L.rChip * 0.96, topChipH],
    [0, topChipH]
  ], 16);

  const chipFloorY = L.platterH + 0.003 * S;
  for (let i = 0; i < L.slotCount; i++) {
    const colorIdx = i % CHIP_SPEC.length;
    const bayAng = (i * Math.PI * 2) / L.slotCount;
    const bx = Math.cos(bayAng) * L.rChipRing;
    const bz = Math.sin(bayAng) * L.rChipRing;
    const jitterX = (rand() - 0.5) * 0.003 * S;
    const jitterZ = (rand() - 0.5) * 0.003 * S;

    const stackMesh = makeMesh(`chip_stack_${i + 1}`, chipStackGeo, chipMats[colorIdx]);
    stackMesh.position.set(bx, chipFloorY, bz);
    rotorPivot.add(stackMesh);

    const topChip = makeMesh(`chip_top_${i + 1}`, topChipGeo, chipMats[colorIdx]);
    topChip.position.set(bx + jitterX, chipFloorY + bodyStackH - 0.0005 * S, bz + jitterZ);
    topChip.rotation.y = rand() * Math.PI * 2;
    rotorPivot.add(topChip);

    const decalSize = L.rChip * 1.82;
    mountSurfaceDecal(`chip_top_decal_${i + 1}`, topChip, chipDecalMats[colorIdx], [decalSize, decalSize], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0018 * S,
      parent: rotorPivot
    });
  }
  chipStackGeo.dispose();
  topChipGeo.dispose();

  // 5. Central Brass Carry Handle Arch + Turned Wood Grip + Finial Gem
  const handleSpanHalf = L.rCore * 0.74;
  const archPts = [];
  const archSegs = 12;
  for (let k = 0; k <= archSegs; k++) {
    const t = k / archSegs;
    const ang = Math.PI * (1 - t);
    const x = Math.cos(ang) * handleSpanHalf;
    const y = L.drumH - 0.008 * S + Math.sin(ang) * L.handleH;
    archPts.push([x, y, 0]);
  }
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, L.rHandleTube, 18, 10));
  rotorPivot.add(markNamedPart(makeMesh('carousel_handle_arch', archGeo, matBrass)));
  archGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 12));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const kn = makeMesh(`carousel_handle_knuckle_${sideTag}`, knuckleGeo, matBrass);
    kn.position.set(sx * handleSpanHalf, L.drumH - 0.004 * S, 0);
    rotorPivot.add(kn);
  }
  knuckleGeo.dispose();

  const gripLen = handleSpanHalf * 1.05;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.011 * S, -gripLen * 0.5],
    [0.0145 * S, -gripLen * 0.25],
    [0.0155 * S, 0],
    [0.0145 * S, gripLen * 0.25],
    [0.011 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('carousel_handle_grip', gripGeo, matWoodDark));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.drumH - 0.008 * S + L.handleH, 0);
  rotorPivot.add(gripMesh);
  gripGeo.dispose();

  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.008 * S, 0.012 * S], [0, 0.012 * S]
  ], 10));
  const finialBase = makeMesh('carousel_finial_bezel', finialBaseGeo, matBrass);
  finialBase.position.set(0, L.drumH - 0.008 * S + L.handleH + 0.012 * S, 0);
  rotorPivot.add(finialBase);
  finialBaseGeo.dispose();

  const finialGem = markNamedPart(makeMesh(
    'carousel_finial_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))),
    matGlow,
    false
  ));
  finialGem.position.set(0, L.drumH - 0.008 * S + L.handleH + 0.028 * S, 0);
  rotorPivot.add(finialGem);

  // 6. Optional Twin Playing Card Deck Rack
  if (hasCardDeckRack) {
    const cardW = 0.054 * S;
    const cardH = 0.078 * S;
    const cardD = 0.017 * S;
    const deckGeo = makeRoundedBox(cardW, cardH, cardD, 0.003 * S, 1, 2.6);
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW + 0.010 * S, 0.016 * S, cardD + 0.008 * S, 0.003 * S, 1, 2.8));

    const matCardBack = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF9EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.cardBack;
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      ctx2d.fillStyle = '#E6B84C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.28);
      ctx2d.lineTo(w * 0.68, h * 0.5);
      ctx2d.lineTo(w * 0.5, h * 0.72);
      ctx2d.lineTo(w * 0.32, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.cardBack;
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('A', w * 0.5, h * 0.5 + 1, w * 0.28);
    }, { width: 128, height: 192, roughness: 0.34, metalness: 0.04, transparent: false });

    const deckOffsetZ = 0.024 * S;
    for (const [dIdx, sz] of [[1, 1], [2, -1]]) {
      const cradle = makeMesh(`card_cradle_${dIdx}`, trayGeo, matBrass);
      cradle.position.set(0, L.drumH + 0.005 * S, sz * deckOffsetZ);
      rotorPivot.add(cradle);

      const deck = markNamedPart(makeMesh(`playing_card_deck_${dIdx}`, deckGeo, matCardEdge));
      deck.position.set(0, L.drumH + cardH * 0.5 + 0.004 * S, sz * deckOffsetZ);
      rotorPivot.add(deck);

      mountSurfaceDecal(`card_deck_face_${dIdx}`, deck, matCardBack, [cardW * 0.92, cardH * 0.92], {
        face: sz > 0 ? '+z' : '-z',
        surfaceOffset: 0.0022 * S,
        parent: rotorPivot
      });
    }
    deckGeo.dispose();
    trayGeo.dispose();
  }

  // 7. Sockets & Colliders
  addSocket('pickup_center', animGroup, [0, L.rotorY + L.drumH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(pedMesh, {
    name: 'col_carousel_base',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_carousel_drum',
    type: 'capsule',
    axis: 'y',
    parentNode: rotorPivot,
    layer: 'pickup'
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