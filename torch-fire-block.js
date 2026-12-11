// Asset: torch_fire_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted stone & wrought-iron brazier fire block with optional corner torches and forged cage grate.

export const meta = {
  id: 'torch_fire_block',
  name: 'Torch Fire Block',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'light_source', 'hazard_fire', 'customizable_colorway'],
  sceneTags: ['dungeon', 'torch', 'fire', 'brazier', 'block', 'lighting', 'trap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed fire pit for fire or status VFX emitters',
    top_stack: 'Top center above the brazier rim for floating runes or flame VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_basalt',
      options: ['dungeon_basalt', 'volcanic_obsidian', 'temple_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasCornerTorches: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasIronGrate: {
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
      label: 'Dungeon Torch Fire Block',
      values: {
        colorway: 'dungeon_basalt',
        accentColor: '',
        blockWidth: 0.96,
        hasCornerTorches: true,
        hasIronGrate: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Ember Plinth',
      values: {
        colorway: 'temple_sandstone',
        accentColor: '',
        blockWidth: 0.76,
        hasCornerTorches: false,
        hasIronGrate: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Obsidian Brazier Block',
      values: {
        colorway: 'volcanic_obsidian',
        accentColor: '',
        blockWidth: 1.20,
        hasCornerTorches: true,
        hasIronGrate: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Blue-Flame Block',
      values: {
        colorway: 'volcanic_obsidian',
        accentColor: '#00E5FF',
        blockWidth: 1.00,
        hasCornerTorches: true,
        hasIronGrate: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Caged Temple Fire Block',
      values: {
        colorway: 'temple_sandstone',
        accentColor: '#FF5A1F',
        blockWidth: 1.08,
        hasCornerTorches: false,
        hasIronGrate: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'dungeon_floor_brazier',
    'obsidian_rune_pillar',
    'iron_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_basalt', 'volcanic_obsidian', 'temple_sandstone'], 'dungeon_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.76, 1.20, 0.96);
  const hasCornerTorches = options.hasCornerTorches !== undefined ? Boolean(options.hasCornerTorches) : true;
  const hasIronGrate = options.hasIronGrate !== undefined ? Boolean(options.hasIronGrate) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasCornerTorches, hasIronGrate, nightMode, scale: scaleVal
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
    dungeon_basalt: {
      stone: '#666E7A',
      trimStone: '#505762',
      iron: '#343B44',
      brass: '#D4A24C',
      wood: '#7C4F2B',
      charcoal: '#2A2729',
      flame: '#FF9E2C',
      ember: '#FF5A1F'
    },
    volcanic_obsidian: {
      stone: '#3B3D47',
      trimStone: '#2B2D36',
      iron: '#262A32',
      brass: '#C98A3C',
      wood: '#5E3A24',
      charcoal: '#1E1B1F',
      flame: '#FF6B1A',
      ember: '#FF3B30'
    },
    temple_sandstone: {
      stone: '#B89B72',
      trimStone: '#997E58',
      iron: '#423E3B',
      brass: '#E2B44F',
      wood: '#8A5A32',
      charcoal: '#332C28',
      flame: '#FFB338',
      ember: '#FF6A24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_basalt;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockD = blockWidth * S;
  const plinthH = 0.14 * S;
  const plinthW = blockW + 0.10 * S;
  const plinthD = blockD + 0.10 * S;
  const blockH = 0.72 * S;
  const blockY = plinthH + blockH * 0.5 - 0.012 * S;
  const topY = blockY + blockH * 0.5;
  const pitBorder = 0.11 * S;
  const pitDepth = 0.24 * S;
  const pitFloorY = topY - pitDepth;
  const pitInnerHalf = blockW * 0.5 - pitBorder;
  const flameBaseY = pitFloorY + 0.065 * S;
  const grateApexY = topY + 0.34 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, blockW, blockD, blockH, blockY, topY,
    plinthH, plinthW, plinthD,
    pitBorder, pitDepth, pitFloorY, pitInnerHalf,
    flameBaseY, grateApexY, smoothVal
  });

  const matStone = makeMat('mat_block_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_block_trim_stone', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_torch_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matCharcoal = makeMat('mat_charcoal', 'stone_mineral', {
    color: pal.charcoal,
    roughness: 0.90,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex,
    roughness: 0.32,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF4CC',
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.75 : 0.75,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.75,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matFlameHalo = makeMat('mat_flame_halo', 'emissive_core', {
    color: flameHex,
    roughness: 0.18,
    metalness: 0.0,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.35 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_fire_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B272B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.28);
    ctx2d.quadraticCurveTo(cx + w * 0.22, cy - h * 0.02, cx + w * 0.14, cy + h * 0.20);
    ctx2d.quadraticCurveTo(cx, cy + h * 0.30, cx - w * 0.14, cy + h * 0.20);
    ctx2d.quadraticCurveTo(cx - w * 0.22, cy - h * 0.02, cx, cy - h * 0.28);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4CC';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.10);
    ctx2d.quadraticCurveTo(cx + w * 0.10, cy + h * 0.06, cx, cy + h * 0.18);
    ctx2d.quadraticCurveTo(cx - w * 0.10, cy + h * 0.06, cx, cy - h * 0.10);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    roughness: 0.36,
    metalness: 0.22,
    clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_basalt;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_block_stone) matByName.mat_block_stone.color.set(p.stone);
    if (matByName.mat_block_trim_stone) matByName.mat_block_trim_stone.color.set(p.trimStone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_torch_wood) matByName.mat_torch_wood.color.set(p.wood);
    if (matByName.mat_charcoal) matByName.mat_charcoal.color.set(p.charcoal);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.45);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.45);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, fHex, 0.75);
      setNightEmissive(matByName.mat_flame_core, fHex, 1.75);
    }
    if (matByName.mat_flame_halo) {
      matByName.mat_flame_halo.color.set(fHex);
      setDayEmissive(matByName.mat_flame_halo, fHex, 0.55);
      setNightEmissive(matByName.mat_flame_halo, fHex, 1.35);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.022 * S,
    { segments: 2, smoothness: L.smoothVal, taper: 0.95 }
  ));
  const plinthMesh = markNamedPart(makeMesh('block_plinth', plinthGeo, matTrimStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.blockW, L.blockH, L.blockD, L.pitBorder, L.pitDepth, 0.020 * S,
    { upAxis: '+y' }
  ));
  const bodyMesh = markNamedPart(makeMesh('fire_block_body', bodyGeo, matStone));
  bodyMesh.position.set(0, L.blockY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const copingH = 0.048 * S;
  const copingThick = 0.095 * S;
  const copingGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.05 * S, copingH, copingThick, 0.012 * S, 2, L.smoothVal));
  const copingGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(copingThick, copingH - 0.008 * S, L.blockD - copingThick * 1.85, 0.012 * S, 2, L.smoothVal));
  for (const sz of [-1, 1]) {
    const railX = makeMesh(`top_coping_${sz > 0 ? 'f' : 'b'}`, copingGeoX, matTrimStone);
    railX.position.set(0, L.topY + copingH * 0.35, sz * (L.blockD * 0.5 - copingThick * 0.35));
    animGroup.add(railX);
  }
  for (const sx of [-1, 1]) {
    const railZ = makeMesh(`top_coping_${sx > 0 ? 'l' : 'r'}`, copingGeoZ, matTrimStone);
    railZ.position.set(sx * (L.blockW * 0.5 - copingThick * 0.35), L.topY + copingH * 0.32, 0);
    animGroup.add(railZ);
  }
  copingGeoX.dispose();
  copingGeoZ.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.blockH + 0.018 * S, 0.088 * S, 0.014 * S, 2, 2.6));
  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`corner_iron_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.blockW * 0.5 - 0.022 * S), L.blockY, sz * (L.blockD * 0.5 - 0.022 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [[1, L.blockY + L.blockH * 0.34], [2, L.blockY - L.blockH * 0.34]]) {
        const rivet = makeMesh(`corner_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.blockW * 0.5 - 0.010 * S), ry, sz * (L.blockD * 0.5 + 0.024 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const plaqueR = 0.165 * S;
  const plaquePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    plaquePts.push([Math.cos(a) * plaqueR, Math.sin(a) * plaqueR]);
  }
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.032 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const frontPlaque = markNamedPart(makeMesh('front_flame_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.blockY, L.blockD * 0.5 + 0.012 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('front_flame_crest', frontPlaque, matCrestDecal, [plaqueR * 1.48, plaqueR * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ventW = L.blockW * 0.44;
  const ventH = L.blockH * 0.42;
  const ventD = 0.044 * S;
  const ventGeo = bakeConvexEdgeHighlight(makeRecessedPanel(ventW, ventH, ventD, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }));
  const backVent = markNamedPart(makeMesh('back_draft_vent', ventGeo, matIron));
  backVent.position.set(0, L.blockY - 0.02 * S, -L.blockD * 0.5 - ventD * 0.5 + 0.008 * S);
  animGroup.add(backVent);
  ventGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(ventW - 0.075 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [li, ly] of [[1, -0.07], [2, 0.0], [3, 0.07]]) {
    const louver = makeMesh(`back_vent_louver_${li}`, louverGeo, matBrass);
    louver.position.set(0, L.blockY - 0.02 * S + ly * S, -L.blockD * 0.5 - 0.020 * S);
    louver.rotation.x = 0.32;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const backRing = makeMesh('back_draft_ring', new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 16), matBrass);
  backRing.position.set(0, L.blockY + L.blockH * 0.28, -L.blockD * 0.5 - 0.020 * S);
  animGroup.add(backRing);

  const slotFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.11 * S, L.blockD * 0.36, 0.008 * S, 1, 2.6));
  const slotEmberGeo = makeRoundedBox(0.018 * S, 0.048 * S, L.blockD * 0.26, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const slotFrame = makeMesh(`side_vent_frame_${sideTag}`, slotFrameGeo, matIron);
    slotFrame.position.set(sx * (L.blockW * 0.5 + 0.006 * S), L.blockY - 0.14 * S, 0);
    animGroup.add(slotFrame);

    const slotEmber = makeMesh(`side_ember_glow_${sideTag}`, slotEmberGeo, matEmber, false);
    slotEmber.position.set(sx * (L.blockW * 0.5 + 0.016 * S), L.blockY - 0.14 * S, 0);
    animGroup.add(slotEmber);
  }
  slotFrameGeo.dispose();
  slotEmberGeo.dispose();

  const emberBedGeo = makeSmoothBlob(L.pitInnerHalf * 0.78, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
  });
  const emberBed = markNamedPart(makeMesh('brazier_ember_bed', emberBedGeo, matEmber, false));
  emberBed.position.set(0, L.pitFloorY + 0.048 * S, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.065 * S, 0)));
  for (const [ci, cx, cz, sc] of [[1, -0.14, 0.10, 1.05], [2, 0.15, 0.09, 0.92], [3, -0.11, -0.14, 0.88], [4, 0.13, -0.12, 1.10]]) {
    const coal = makeMesh(`charcoal_chunk_${ci}`, coalGeo, matCharcoal);
    coal.position.set(cx * S, L.pitFloorY + 0.068 * S, cz * S);
    coal.scale.set(sc, sc * 0.68, sc * 0.92);
    coal.rotation.set(rand() * 0.4, ci * 1.1, rand() * 0.4);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.flameBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.6 }
  }));

  const rFlame = L.pitInnerHalf * 0.48;
  const flameH = 0.46 * S;
  const mainFlameGeo = makeLatheProfile([
    [0.0, 0.0],
    [rFlame * 0.72, 0.03 * S],
    [rFlame * 1.0, 0.12 * S],
    [rFlame * 0.86, 0.23 * S],
    [rFlame * 0.48, 0.34 * S],
    [rFlame * 0.16, 0.42 * S],
    [0.0, flameH]
  ], 14);
  const centralFlame = makeVolumetricShellPair('central_flame', mainFlameGeo, matFlameCore, matFlameHalo, {
    coreScale: 0.72,
    gltfSafeOpaqueCore: true
  });
  corePivot.add(centralFlame.group);
  mainFlameGeo.dispose();

  for (let fi = 0; fi < 3; fi++) {
    const ang = (fi / 3) * Math.PI * 2 + 0.35;
    const radBase = rFlame * 0.78;
    const lickPts = [
      [Math.cos(ang) * radBase, -0.02 * S, Math.sin(ang) * radBase],
      [Math.cos(ang + 0.25) * radBase * 1.15, 0.12 * S, Math.sin(ang + 0.25) * radBase * 1.15],
      [Math.cos(ang + 0.55) * radBase * 0.65, 0.26 * S, Math.sin(ang + 0.55) * radBase * 0.65],
      [Math.cos(ang + 0.75) * radBase * 0.18, 0.36 * S, Math.sin(ang + 0.75) * radBase * 0.18]
    ];
    const lickGeo = makeTaperedTube(lickPts, [0.044 * S, 0.036 * S, 0.020 * S, 0.004 * S], 10, 8);
    const lickMesh = makeMesh(`flame_lick_${fi + 1}`, lickGeo, matFlameCore, false);
    corePivot.add(lickMesh);
    lickGeo.dispose();
  }

  if (hasIronGrate) {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.0, 0.0],
      [0.034 * S, 0.0],
      [0.038 * S, 0.04 * S],
      [0.026 * S, 0.09 * S],
      [0.034 * S, 0.13 * S],
      [0.014 * S, 0.19 * S],
      [0.0, 0.23 * S]
    ], 10));
    const finialOff = L.blockW * 0.5 - 0.045 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const finial = makeMesh(`grate_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matIron);
        finial.position.set(sx * finialOff, L.topY + 0.02 * S, sz * finialOff);
        animGroup.add(finial);
      }
    }
    finialGeo.dispose();

    const archSpan = L.pitInnerHalf + 0.055 * S;
    const archPtsA = [
      [-archSpan, L.topY + 0.01 * S, -archSpan],
      [-archSpan * 0.68, L.topY + 0.22 * S, -archSpan * 0.68],
      [0, L.grateApexY, 0],
      [archSpan * 0.68, L.topY + 0.22 * S, archSpan * 0.68],
      [archSpan, L.topY + 0.01 * S, archSpan]
    ];
    const archPtsB = [
      [-archSpan, L.topY + 0.01 * S, archSpan],
      [-archSpan * 0.68, L.topY + 0.235 * S, archSpan * 0.68],
      [0, L.grateApexY + 0.018 * S, 0],
      [archSpan * 0.68, L.topY + 0.235 * S, -archSpan * 0.68],
      [archSpan, L.topY + 0.01 * S, -archSpan]
    ];
    const archGeoA = makeTaperedTube(archPtsA, 0.016 * S, 16, 8);
    const archGeoB = makeTaperedTube(archPtsB, 0.015 * S, 16, 8);
    animGroup.add(markNamedPart(makeMesh('brazier_grate_arch_1', archGeoA, matIron)));
    animGroup.add(makeMesh('brazier_grate_arch_2', archGeoB, matIron));
    archGeoA.dispose();
    archGeoB.dispose();

    const apexRing = makeMesh('brazier_grate_apex_ring', new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 16), matBrass);
    apexRing.rotation.x = Math.PI / 2;
    apexRing.position.set(0, L.grateApexY + 0.008 * S, 0);
    animGroup.add(apexRing);
  }

  if (hasCornerTorches) {
    const sconcePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.22 * S, 0.11 * S, 0.008 * S, 1, 2.6));
    const shaftGeo = makeLatheProfile([
      [0.0, -0.22 * S],
      [0.026 * S, -0.20 * S],
      [0.020 * S, -0.14 * S],
      [0.024 * S, 0.04 * S],
      [0.036 * S, 0.15 * S],
      [0.0, 0.16 * S]
    ], 10);
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0.0, 0.12 * S],
      [0.042 * S, 0.13 * S],
      [0.068 * S, 0.20 * S],
      [0.074 * S, 0.24 * S],
      [0.058 * S, 0.24 * S],
      [0.044 * S, 0.18 * S],
      [0.0, 0.17 * S]
    ], 12));
    const torchFlameGeo = makeLatheProfile([
      [0.0, 0.21 * S],
      [0.044 * S, 0.24 * S],
      [0.052 * S, 0.30 * S],
      [0.032 * S, 0.38 * S],
      [0.0, 0.45 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wallX = sx * (L.blockW * 0.5 + 0.008 * S);
      const mountY = L.blockY + 0.10 * S;

      const plate = makeMesh(`torch_sconce_plate_${sideTag}`, sconcePlateGeo, matIron);
      plate.position.set(wallX, mountY, 0);
      animGroup.add(plate);

      const torchPosX = sx * (L.blockW * 0.5 + 0.135 * S);
      const torchPosY = mountY + 0.04 * S;

      makeStrutBetween(
        `torch_bracket_upper_${sideTag}`,
        [wallX, mountY + 0.055 * S, 0],
        [torchPosX, torchPosY + 0.02 * S, 0],
        0.015 * S, matIron, { embed: 0.016 * S, parent: animGroup }
      );
      makeStrutBetween(
        `torch_bracket_lower_${sideTag}`,
        [wallX, mountY - 0.065 * S, 0],
        [torchPosX - sx * 0.035 * S, torchPosY - 0.11 * S, 0],
        0.013 * S, matIron, { embed: 0.016 * S, parent: animGroup }
      );

      const torchHolder = markNamedPart(mountPivotAtLocal(`torch_sconce_${sideTag}_pivot`, animGroup, [torchPosX, torchPosY, 0], {
        role: 'torch_mount',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-10, 10] }
      }));
      const torchTilt = new THREE.Group();
      torchTilt.name = `torch_tilt_${sideTag}`;
      torchTilt.rotation.z = -sx * 0.34;
      torchHolder.add(torchTilt);

      torchTilt.add(makeMesh(`torch_shaft_${sideTag}`, shaftGeo, matWood));
      torchTilt.add(makeMesh(`torch_cup_${sideTag}`, cupGeo, matBrass));
      torchTilt.add(makeMesh(`torch_flame_${sideTag}`, torchFlameGeo, matFlameCore, false));
    }
    sconcePlateGeo.dispose();
    shaftGeo.dispose();
    cupGeo.dispose();
    torchFlameGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.flameBaseY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, hasIronGrate ? L.grateApexY + 0.04 * S : L.topY + 0.48 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_torch_fire_block',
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