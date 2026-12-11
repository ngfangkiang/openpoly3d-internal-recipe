// Asset: castle_heart_altar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic ritual dais with carved pedestal, curved iron crown spires, and a levitating spinning Castle Heart crystal.
// Archetype: interactive_prop | RigClass: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'castle_heart_altar',
  name: 'Castle Heart Altar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_shrine', 'rotating_core', 'customizable_colorway'],
  sceneTags: ['dungeon', 'castle', 'altar', 'heart', 'gothic', 'shrine', 'magic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    heart_core_slot: 'Center of the levitating Castle Heart crystal for relic swaps or pulsing aura VFX',
    offering_slot: 'Front carved offering basin for blood essence, chalices, or ritual pickups',
    top_stack: 'Apex above the gothic crown for territory beacons or floating status sigils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gothic',
      options: ['crimson_gothic', 'obsidian_eclipse', 'sanctuary_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    spireCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasBraziers: {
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
      label: 'Crimson Castle Heart',
      values: { colorway: 'crimson_gothic', accentColor: '', altarHeight: 1.0, spireCount: 4, hasBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Waystone Altar',
      values: { colorway: 'obsidian_eclipse', accentColor: '', altarHeight: 0.85, spireCount: 3, hasBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Citadel Grand Heart',
      values: { colorway: 'sanctuary_gold', accentColor: '', altarHeight: 1.25, spireCount: 6, hasBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blood Moon Awakening',
      values: { colorway: 'crimson_gothic', accentColor: '#FF2A55', altarHeight: 1.05, spireCount: 5, hasBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Monolith Spire Shrine',
      values: { colorway: 'obsidian_eclipse', accentColor: '#00E5FF', altarHeight: 1.20, spireCount: 3, hasBraziers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'crimson_blood_chalice',
    'stone_gargoyle_pedestal',
    'ritual_grimoire_lectern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gothic', 'obsidian_eclipse', 'sanctuary_gold'], 'crimson_gothic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 0.80, 1.30, 1.0);
  const spireCount = clampInt(options.spireCount, 3, 6, 4);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, spireCount, hasBraziers, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_gothic:   { stone: '#686E7A', stoneDark: '#3E434E', iron: '#353B46', brass: '#D4A24C', velvet: '#8C2334', wax: '#EFE4CC', heart: '#E62248', flame: '#FF9E2C' },
    obsidian_eclipse: { stone: '#4B505C', stoneDark: '#2A2E38', iron: '#282E38', brass: '#9CA8B8', velvet: '#3D2B56', wax: '#D8DCE6', heart: '#00D8FF', flame: '#7C6BFF' },
    sanctuary_gold:   { stone: '#8B877E', stoneDark: '#5D5952', iron: '#48453E', brass: '#E2B44B', velvet: '#274E8A', wax: '#FFF5E1', heart: '#FF6B2B', flame: '#FFB833' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gothic;
  const heartHex = resolveHex(accentColor, pal.heart);

  const S = scaleVal;
  const H = altarHeight;
  const rPlinth1 = 0.88 * S;
  const hPlinth1 = 0.12 * S;
  const rPlinth2 = 0.60 * S;
  const hPlinth2 = 0.11 * S;
  const daisTopY = hPlinth1 + hPlinth2;
  const pedH = 0.86 * H * S;
  const pedTopY = daisTopY + pedH - 0.015 * S;
  const rPedBase = 0.27 * S;
  const heartY = pedTopY + 0.44 * H * S;
  const rHeart = 0.17 * S;
  const rRingInner = 0.27 * S;
  const rRingOuter = 0.36 * S;
  const rSpireBase = 0.48 * S;
  const spireTopY = heartY + 0.46 * H * S;
  const basinW = 0.30 * S;
  const basinH = 0.48 * H * S;
  const basinD = 0.24 * S;
  const basinZ = 0.42 * S;
  const basinTopY = daisTopY + basinH - 0.012 * S;
  const stelaW = 0.62 * S;
  const stelaH = (1.18 * H + 0.18) * S;
  const stelaD = 0.11 * S;
  const stelaZ = -0.68 * S;
  const rBrazier = 0.105 * S;
  const brazierH = 0.56 * H * S;

  const L = strictLayout({
    S, H, spireCount, hasBraziers,
    rPlinth1, hPlinth1, rPlinth2, hPlinth2, daisTopY,
    pedH, pedTopY, rPedBase, heartY, rHeart, rRingInner, rRingOuter,
    rSpireBase, spireTopY, basinW, basinH, basinD, basinZ, basinTopY,
    stelaW, stelaH, stelaD, stelaZ, rBrazier, brazierH
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.06,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_altar_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_altar_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matHeartCore = makeMat('mat_heart_core', 'emissive_core', {
    color: heartHex, roughness: 0.10, metalness: 0.18,
    emissive: heartHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: heartHex, dayEmissiveIntensity: 0.48,
    nightEmissive: heartHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matHeartAura = makeMat('mat_heart_aura', 'glass_clear', {
    color: heartHex, roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.24, depthWrite: false,
    emissive: heartHex, emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: heartHex, dayEmissiveIntensity: 0.22,
    nightEmissive: heartHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_altar_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.16, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.65 : 0.52,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.52,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gothic;
    const hHex = rHex(applied.accentColor, p.heart);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_velvet) matByName.mat_altar_velvet.color.set(p.velvet);
    if (matByName.mat_altar_wax) matByName.mat_altar_wax.color.set(p.wax);
    if (matByName.mat_heart_core) {
      matByName.mat_heart_core.color.set(hHex);
      setDayEmissive(matByName.mat_heart_core, hHex, 0.48);
      setNightEmissive(matByName.mat_heart_core, hHex, 1.85);
    }
    if (matByName.mat_heart_aura) {
      matByName.mat_heart_aura.color.set(hHex);
      setDayEmissive(matByName.mat_heart_aura, hHex, 0.22);
      setNightEmissive(matByName.mat_heart_aura, hHex, 0.95);
    }
    if (matByName.mat_altar_flame) {
      matByName.mat_altar_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_altar_flame, p.flame, 0.52);
      setNightEmissive(matByName.mat_altar_flame, p.flame, 1.65);
    }
  });

  // 1. Stepped Octagonal Stone Dais & Ceremonial Front Steps
  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const plinth1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth1), L.hPlinth1, 0.016 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinth1Mesh = markNamedPart(makeMesh('altar_dais_lower', plinth1Geo, matStone));
  plinth1Mesh.position.set(0, L.hPlinth1 * 0.5, 0);
  animGroup.add(plinth1Mesh);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rPlinth2), L.hPlinth2, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinth2Mesh = markNamedPart(makeMesh('altar_dais_upper', plinth2Geo, matStoneDark));
  plinth2Mesh.position.set(0, L.hPlinth1 + L.hPlinth2 * 0.5, 0);
  animGroup.add(plinth2Mesh);
  plinth2Geo.dispose();

  const step1H = L.hPlinth1 * 0.54;
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, step1H, 0.22 * S, 0.012 * S, 2, 2.5));
  const step1 = makeMesh('altar_step_lower', step1Geo, matStone);
  step1.position.set(0, step1H * 0.5, L.rPlinth1 * 0.92 + 0.08 * S);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2H = L.daisTopY * 0.78;
  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, step2H, 0.22 * S, 0.012 * S, 2, 2.5));
  const step2 = makeMesh('altar_step_upper', step2Geo, matStoneDark);
  step2.position.set(0, step2H * 0.5, L.rPlinth2 * 0.92 + 0.14 * S);
  animGroup.add(step2);
  step2Geo.dispose();

  // Top-down circular arcane floor sigil inlaid on Tier 2 dais
  const matFloorSigil = makeCanvasDecal('mat_altar_floor_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E62248';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.43, cy + Math.sin(a) * w * 0.43);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i <= 8; i++) {
      const a = (i * Math.PI) / 4;
      const r = i % 2 === 0 ? w * 0.34 : w * 0.22;
      if (i === 0) ctx2d.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      else ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    size: 256, clipCircle: true, roughness: 0.38, metalness: 0.35,
    dayEmissive: heartHex, dayEmissiveIntensity: 0.14,
    nightEmissive: heartHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });
  mountSurfaceDecal('altar_floor_sigil', plinth2Mesh, matFloorSigil, [L.rPlinth2 * 1.62, L.rPlinth2 * 1.62], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Central Sculpted Chalice Pedestal Column
  const pedProfile = [
    [0, 0],
    [L.rPedBase, 0],
    [L.rPedBase * 0.96, L.pedH * 0.08],
    [L.rPedBase * 0.78, L.pedH * 0.16],
    [L.rPedBase * 0.62, L.pedH * 0.28],
    [L.rPedBase * 0.52, L.pedH * 0.52],
    [L.rPedBase * 0.66, L.pedH * 0.74],
    [L.rPedBase * 0.94, L.pedH * 0.88],
    [L.rPedBase * 0.98, L.pedH * 0.96],
    [L.rPedBase * 0.76, L.pedH],
    [0, L.pedH * 0.92]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, lodSeg(16, 12), null, 38));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY - 0.015 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedCollarGeo = new THREE.TorusGeometry(L.rPedBase * 0.58, 0.024 * S, 8, lodSeg(18, 12));
  const pedCollar = makeMesh('altar_pedestal_collar', pedCollarGeo, matBrass);
  pedCollar.rotation.x = Math.PI / 2;
  pedCollar.position.set(0, L.daisTopY + L.pedH * 0.52, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  const pedRimGeo = new THREE.TorusGeometry(L.rPedBase * 0.92, 0.022 * S, 8, lodSeg(18, 12));
  const pedRim = makeMesh('altar_pedestal_rim', pedRimGeo, matBrass);
  pedRim.rotation.x = Math.PI / 2;
  pedRim.position.set(0, L.pedTopY - 0.02 * S, 0);
  animGroup.add(pedRim);
  pedRimGeo.dispose();

  const emitterGeo = makeFaceted(new THREE.CylinderGeometry(L.rPedBase * 0.68, L.rPedBase * 0.55, 0.03 * S, 8));
  const emitterMesh = makeMesh('altar_pedestal_pool', emitterGeo, matHeartCore, false);
  emitterMesh.position.set(0, L.pedTopY - 0.032 * S, 0);
  animGroup.add(emitterMesh);
  emitterGeo.dispose();

  // 3. Front Offering Lectern / Blood Basin (+Z)
  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.038 * S, 0.075 * S, 0.012 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('altar_offering_basin', basinGeo, matStoneDark));
  basinMesh.position.set(0, L.daisTopY + L.basinH * 0.5 - 0.012 * S, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolGeo = makeRoundedBox(L.basinW - 0.085 * S, 0.026 * S, L.basinD - 0.085 * S, 0.008 * S, 1, 2.4);
  const poolMesh = makeMesh('altar_offering_pool', poolGeo, matHeartCore, false);
  poolMesh.position.set(0, L.basinTopY - 0.036 * S, L.basinZ);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_altar_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E62248';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.72);
    ctx2d.bezierCurveTo(w * 0.22, h * 0.52, w * 0.24, h * 0.24, w * 0.5, h * 0.36);
    ctx2d.bezierCurveTo(w * 0.76, h * 0.24, w * 0.78, h * 0.52, w * 0.5, h * 0.72);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COR CASTELLI', w * 0.5, h * 0.88, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('altar_front_crest', basinMesh, matCrestDecal, [L.basinW * 0.72, L.basinH * 0.58], {
    face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Back Gothic Reliquary Stela (-Z, Back-3/4 Focal Polish)
  const stelaGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.stelaW, L.stelaH, L.stelaD, 0.075 * S, 0.042 * S, 0.014 * S, { upAxis: '-z' }));
  const stelaMesh = markNamedPart(makeMesh('altar_back_stela', stelaGeo, matStone));
  stelaMesh.position.set(0, L.hPlinth1 + L.stelaH * 0.5 - 0.015 * S, L.stelaZ);
  animGroup.add(stelaMesh);
  stelaGeo.dispose();

  const archCapPts = [
    [-L.stelaW * 0.52, 0],
    [L.stelaW * 0.52, 0],
    [L.stelaW * 0.36, 0.16 * S],
    [0, 0.28 * S],
    [-L.stelaW * 0.36, 0.16 * S]
  ];
  const archCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archCapPts, L.stelaD + 0.032 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const archCap = makeMesh('altar_stela_gable', archCapGeo, matStoneDark);
  archCap.position.set(0, L.hPlinth1 + L.stelaH - 0.02 * S, L.stelaZ);
  animGroup.add(archCap);
  archCapGeo.dispose();

  const stelaBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stelaW * 0.88, 0.036 * S, L.stelaD + 0.028 * S, 0.008 * S, 1, 2.6));
  for (const [bIdx, by] of [[1, 0.32], [2, 0.68]]) {
    const bar = makeMesh(`altar_stela_strap_${bIdx}`, stelaBarGeo, matIron);
    bar.position.set(0, L.hPlinth1 + L.stelaH * by, L.stelaZ);
    animGroup.add(bar);
  }
  stelaBarGeo.dispose();

  const stelaFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
  const stelaFinial = makeMesh('altar_stela_finial', stelaFinialGeo, matBrass);
  stelaFinial.scale.set(0.75, 1.55, 0.75);
  stelaFinial.position.set(0, L.hPlinth1 + L.stelaH + 0.31 * S, L.stelaZ);
  animGroup.add(stelaFinial);
  stelaFinialGeo.dispose();

  // 5. Curved Gothic Claw Spires (Parametric Structure Knob: spireCount = 3..6)
  const SPIRE_ANGLES_DEG = {
    3: [-115, 115, 180],
    4: [45, 135, 225, 315],
    5: [45, 112, 180, 248, 315],
    6: [38, 95, 148, 212, 265, 322]
  };
  const spireAngles = SPIRE_ANGLES_DEG[L.spireCount] || SPIRE_ANGLES_DEG[4];
  const spireBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.014 * S, 2, 2.5));
  const spireFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const spireCollarGeo = new THREE.TorusGeometry(0.044 * S, 0.013 * S, 6, 10);

  for (let i = 0; i < spireAngles.length; i++) {
    const rad = (spireAngles[i] * Math.PI) / 180;
    const dx = Math.sin(rad);
    const dz = Math.cos(rad);

    const sBase = makeMesh(`altar_spire_base_${i + 1}`, spireBaseGeo, matStoneDark);
    sBase.position.set(dx * L.rSpireBase, L.daisTopY + 0.055 * S, dz * L.rSpireBase);
    sBase.rotation.y = rad;
    animGroup.add(sBase);

    const pts = [
      [dx * L.rSpireBase, L.daisTopY + 0.08 * S, dz * L.rSpireBase],
      [dx * (L.rSpireBase + 0.08 * S), L.daisTopY + 0.42 * H * S, dz * (L.rSpireBase + 0.08 * S)],
      [dx * (L.rSpireBase + 0.11 * S), L.heartY - 0.06 * H * S, dz * (L.rSpireBase + 0.11 * S)],
      [dx * (L.rRingOuter + 0.12 * S), L.heartY + 0.24 * H * S, dz * (L.rRingOuter + 0.12 * S)],
      [dx * (L.rRingOuter + 0.07 * S), L.spireTopY, dz * (L.rRingOuter + 0.07 * S)]
    ];
    const clawGeo = makeTaperedTube(pts, [0.046 * S, 0.040 * S, 0.034 * S, 0.024 * S, 0.012 * S], lodSeg(16, 10), 8, {
      profile: 'rect', squareness: 0.72, capEnds: true
    });
    const claw = markNamedPart(makeMesh(`altar_spire_claw_${i + 1}`, clawGeo, matIron));
    animGroup.add(claw);
    clawGeo.dispose();

    const collar = makeMesh(`altar_spire_collar_${i + 1}`, spireCollarGeo, matBrass);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(dx * (L.rSpireBase + 0.07 * S), L.daisTopY + 0.36 * H * S, dz * (L.rSpireBase + 0.07 * S));
    animGroup.add(collar);

    const tip = makeMesh(`altar_spire_tip_${i + 1}`, spireFinialGeo, matBrass);
    tip.scale.set(0.75, 1.8, 0.75);
    tip.position.set(dx * (L.rRingOuter + 0.07 * S), L.spireTopY + 0.03 * S, dz * (L.rRingOuter + 0.07 * S));
    animGroup.add(tip);
  }
  spireBaseGeo.dispose();
  spireFinialGeo.dispose();
  spireCollarGeo.dispose();

  // 6. Asymmetric Storytelling Details (Candles on +X/+Z, Iron-Bound Grimoire on -X/+Z)
  const waxPoolGeo = makeRoundedBox(0.13 * S, 0.018 * S, 0.11 * S, 0.008 * S, 1, 2.2);
  const waxPool = makeMesh('altar_candle_pool', waxPoolGeo, matWax);
  waxPool.position.set(0.25 * S, L.daisTopY + 0.004 * S, 0.43 * S);
  animGroup.add(waxPool);
  waxPoolGeo.dispose();

  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
  for (const [ci, cx, cz, ch, cr] of [[1, 0.23, 0.44, 0.13, 0.024], [2, 0.28, 0.41, 0.09, 0.021]]) {
    const cGeo = makeLatheProfile([
      [0, 0], [cr * S, 0], [cr * 0.96 * S, ch * 0.85 * S], [cr * 0.82 * S, ch * S], [0, ch * 0.94 * S]
    ], 10);
    const candle = makeMesh(`altar_candle_${ci}`, cGeo, matWax);
    candle.position.set(cx * S, L.daisTopY - 0.006 * S, cz * S);
    candle.rotation.set((rand() - 0.5) * 0.05, rand() * 3.14, (rand() - 0.5) * 0.05);
    animGroup.add(candle);
    cGeo.dispose();

    const fl = makeMesh(`altar_candle_flame_${ci}`, flameGeo, matFlame, false);
    fl.scale.set(0.65, 1.55, 0.65);
    fl.position.set(cx * S, L.daisTopY + ch * S + 0.018 * S, cz * S);
    animGroup.add(fl);
  }

  const tomeCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.044 * S, 0.20 * S, 0.008 * S, 1, 2.5));
  const tome = markNamedPart(makeMesh('altar_ritual_tome', tomeCoverGeo, matVelvet));
  tome.position.set(-0.25 * S, L.daisTopY + 0.018 * S, 0.42 * S);
  tome.rotation.y = 0.42;
  animGroup.add(tome);
  tomeCoverGeo.dispose();

  const tomeClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.050 * S, 0.036 * S, 0.005 * S, 1, 2.6));
  const tomeClasp = makeMesh('altar_tome_clasp', tomeClaspGeo, matBrass);
  tomeClasp.position.set(-0.25 * S + Math.cos(0.42) * 0.072 * S, L.daisTopY + 0.018 * S, 0.42 * S - Math.sin(0.42) * 0.072 * S);
  tomeClasp.rotation.y = 0.42;
  animGroup.add(tomeClasp);
  tomeClaspGeo.dispose();

  // 7. Optional Corner Ritual Braziers (Structure Knob: hasBraziers)
  if (L.hasBraziers) {
    const bowlProfile = [
      [0, 0],
      [L.rBrazier * 0.34, 0],
      [L.rBrazier * 0.28, L.brazierH * 0.72],
      [L.rBrazier * 0.88, L.brazierH * 0.86],
      [L.rBrazier, L.brazierH],
      [L.rBrazier * 0.82, L.brazierH],
      [L.rBrazier * 0.62, L.brazierH * 0.86],
      [0, L.brazierH * 0.84]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, lodSeg(12, 10), null, 38));
    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.62, 1));
    const bigFlameGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.46, 0));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * 0.64 * S;
      const bz = 0.34 * S;
      const brazier = markNamedPart(makeMesh(`altar_brazier_${tag}`, brazierGeo, matIron));
      brazier.position.set(bx, L.hPlinth1 - 0.012 * S, bz);
      animGroup.add(brazier);

      const ember = makeMesh(`altar_brazier_ember_${tag}`, emberGeo, matFlame, false);
      ember.scale.set(1.0, 0.52, 1.0);
      ember.position.set(bx, L.hPlinth1 + L.brazierH * 0.88, bz);
      animGroup.add(ember);

      const bf = makeMesh(`altar_brazier_flame_${tag}`, bigFlameGeo, matFlame, false);
      bf.scale.set(0.72, 1.75, 0.72);
      bf.position.set(bx, L.hPlinth1 + L.brazierH * 1.04, bz);
      bf.rotation.y = sx * 0.5;
      animGroup.add(bf);
    }
    brazierGeo.dispose();
    emberGeo.dispose();
    bigFlameGeo.dispose();
  }
  flameGeo.dispose();

  // 8. Rotary Astrolabe Rings (ring_outer_pivot -> ring_inner_pivot)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.heartY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.65 }
  }));
  const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.22, 0, -0.14] });

  const outerRingGeo = new THREE.TorusGeometry(L.rRingOuter, 0.018 * S, 8, lodSeg(28, 18));
  const outerRingMesh = markNamedPart(makeMesh('altar_ring_outer', outerRingGeo, matBrass));
  outerRingMesh.rotation.x = Math.PI / 2;
  outerRingMesh.userData.allowFloat = true;
  ringOuterOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const stud = makeMesh(`altar_ring_stud_${i + 1}`, studGeo, matHeartCore, false);
    stud.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
    stud.userData.allowFloat = true;
    ringOuterOffset.add(stud);
  }
  studGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -22, spinAxis: 'y' }
  }));
  const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.46, 0, 0.38] });

  const innerRingGeo = new THREE.TorusGeometry(L.rRingInner, 0.013 * S, 8, lodSeg(24, 16));
  const innerRingMesh = markNamedPart(makeMesh('altar_ring_inner', innerRingGeo, matIron));
  innerRingMesh.rotation.x = Math.PI / 2;
  innerRingMesh.userData.allowFloat = true;
  ringInnerOffset.add(innerRingMesh);
  innerRingGeo.dispose();

  // 9. Levitating Castle Heart Crystal (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.heartY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.08, 0.08] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.9 }
  }));

  const heartPts = [
    [0, -L.rHeart * 1.15],
    [L.rHeart * 0.72, -L.rHeart * 0.35],
    [L.rHeart * 0.98, L.rHeart * 0.32],
    [L.rHeart * 0.62, L.rHeart * 0.88],
    [L.rHeart * 0.18, L.rHeart * 0.74],
    [0, L.rHeart * 0.42],
    [-L.rHeart * 0.18, L.rHeart * 0.74],
    [-L.rHeart * 0.62, L.rHeart * 0.88],
    [-L.rHeart * 0.98, L.rHeart * 0.32],
    [-L.rHeart * 0.72, -L.rHeart * 0.35]
  ];
  const heartGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(heartPts, L.rHeart * 0.68, 0.036 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  })));
  const heartPair = makeVolumetricShellPair('castle_heart_crystal', heartGeo, matHeartCore, matHeartAura, {
    coreScale: 0.86, gltfSafeOpaqueCore: true
  });
  heartPair.coreMesh.userData.allowFloat = true;
  heartPair.haloMesh.userData.allowFloat = true;
  corePivot.add(heartPair.group);
  heartGeo.dispose();

  // Gilded filigree heart-cage ribs cradling the Castle Heart
  for (const sz of [-1, 1]) {
    const ribPts = [
      [0, -L.rHeart * 1.18, 0],
      [0, -L.rHeart * 0.35, sz * L.rHeart * 0.56],
      [0, L.rHeart * 0.32, sz * L.rHeart * 0.58],
      [0, L.rHeart * 0.78, 0]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.011 * S, 0.011 * S, 0.014 * S], 12, 6, { capEnds: true });
    const rib = makeMesh(`castle_heart_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBrass);
    rib.userData.allowFloat = true;
    corePivot.add(rib);
    ribGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('heart_core_slot', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('offering_slot', animGroup, [0, L.basinTopY, L.basinZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.spireTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinth1Mesh, plinth2Mesh, pedMesh, basinMesh, stelaMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([ringOuterPivot, corePivot], {
    name: 'col_altar_heart',
    type: 'sphere',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}