// Asset: mirror_of_night | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing arcane underworld mirror with hinged celestial shutter doors, glowing astral glass, and ritual altar plinth.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot, core_pivot) | Align: bottom-only

export const meta = {
  id: 'mirror_of_night',
  name: 'Mirror of Night',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_shutter', 'arcane_scrying', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arcane', 'mirror', 'night', 'gothic', 'altar', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center of the front altar plinth ledge for ritual offerings, relics, or tomes',
    interior_socket: 'Center of the scrying mirror glass plane for portal or reflection VFX',
    top_stack: 'Apex above the crescent moon crown for floating arcane sigils or wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nyx_obsidian',
      options: ['nyx_obsidian', 'silver_eclipse', 'blood_moon_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mirrorHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.65,
      step: 0.05
    },
    hasSideSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    candleCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Nyx Underworld Mirror',
      values: { colorway: 'nyx_obsidian', accentColor: '', mirrorHeight: 2.15, hasSideSconces: true, candleCount: 3, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Sealed Crypt Mirror',
      values: { colorway: 'silver_eclipse', accentColor: '', mirrorHeight: 1.70, hasSideSconces: false, candleCount: 0, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Eclipse Altar',
      values: { colorway: 'blood_moon_crypt', accentColor: '', mirrorHeight: 2.60, hasSideSconces: true, candleCount: 5, openAmount: 0.95, nightMode: false }
    },
    night_or_state: {
      label: 'Awakened Night Scrying',
      values: { colorway: 'nyx_obsidian', accentColor: '#00E5FF', mirrorHeight: 2.25, hasSideSconces: true, candleCount: 4, openAmount: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Silver Monolith',
      values: { colorway: 'silver_eclipse', accentColor: '#FF9E2C', mirrorHeight: 2.00, hasSideSconces: false, candleCount: 2, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'arcane_ritual_candelabra',
    'underworld_offering_brazier',
    'moonlit_grimoire_lectern',
    'obsidian_crypt_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nyx_obsidian', 'silver_eclipse', 'blood_moon_crypt'], 'nyx_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mirrorHeight = clamp(options.mirrorHeight, 1.70, 2.65, 2.15);
  const hasSideSconces = options.hasSideSconces !== undefined ? Boolean(options.hasSideSconces) : true;
  const candleCount = clampInt(options.candleCount, 0, 5, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mirrorHeight, hasSideSconces, candleCount, openAmount, nightMode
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
    nyx_obsidian: {
      stone: '#36344A',
      wood: '#482F3E',
      trim: '#D4A24C',
      iron: '#2B303B',
      glass: '#1A1436',
      cloth: '#8C2D4A',
      wax: '#EDE3CF',
      core: '#B84DFF',
      flame: '#FF9E2C'
    },
    silver_eclipse: {
      stone: '#4A5262',
      wood: '#2F3645',
      trim: '#C2CEDC',
      iron: '#242A33',
      glass: '#13223A',
      cloth: '#2E5B88',
      wax: '#E8EEF5',
      core: '#00E5FF',
      flame: '#6EE7FF'
    },
    blood_moon_crypt: {
      stone: '#3D2E33',
      wood: '#4F2622',
      trim: '#D99B4E',
      iron: '#2A2326',
      glass: '#2A111C',
      cloth: '#9E2A2B',
      wax: '#F2E2CC',
      core: '#FF3B6B',
      flame: '#FF7A2F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nyx_obsidian;
  const coreHex = resolveHex(accentColor, pal.core);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = mirrorHeight / 2.15;
  const footH = 0.055 * S;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.12 * S;
  const plinthW = 1.24 * S;
  const plinthD = 0.62 * S;
  const deckY = footH + plinthBotH + plinthTopH;

  const frameOuterHalfW = 0.44 * S;
  const frameInnerHalfW = 0.34 * S;
  const frameBaseY = deckY;
  const frameStraightH = 0.94 * S;
  const frameArchH = 0.42 * S;
  const frameD = 0.14 * S;
  const frameTopY = frameBaseY + frameStraightH + frameArchH;

  const pillarX = frameOuterHalfW + 0.058 * S;
  const pillarH = frameStraightH + 0.10 * S;
  const rPillar = 0.054 * S;

  const altarW = 0.96 * S;
  const altarH = 0.065 * S;
  const altarD = 0.22 * S;
  const altarZ = frameD * 0.5 + altarD * 0.46;
  const altarTopY = deckY + altarH;

  const mirrorBackZ = frameD * 0.5 + 0.008 * S;
  const mirrorGlassZ = mirrorBackZ + 0.018 * S;
  const mirrorCenterY = frameBaseY + (frameStraightH + frameArchH * 0.62) * 0.5;

  const doorHingeX = frameInnerHalfW + 0.016 * S;
  const doorHingeY = frameBaseY + 0.025 * S;
  const doorHingeZ = frameD * 0.5 + 0.072 * S;
  const doorW = doorHingeX - 0.006 * S;
  const doorH = frameStraightH - 0.03 * S;
  const doorThick = 0.032 * S;

  const coreY = frameTopY + 0.21 * S;
  const coreZ = 0.018 * S;
  const crownTopY = frameTopY + 0.42 * S;

  const L = strictLayout({
    S, footH, plinthBotH, plinthTopH, plinthW, plinthD, deckY,
    frameOuterHalfW, frameInnerHalfW, frameBaseY, frameStraightH, frameArchH, frameD, frameTopY,
    pillarX, pillarH, rPillar,
    altarW, altarH, altarD, altarZ, altarTopY,
    mirrorBackZ, mirrorGlassZ, mirrorCenterY,
    doorHingeX, doorHingeY, doorHingeZ, doorW, doorH, doorThick,
    coreY, coreZ, crownTopY
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_mirror_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.85, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_mirror_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mirror_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mirror_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.36,
    transparent: true, opacity: 0.34, depthWrite: false, renderOrder: 4
  });
  const matCloth = makeMat('mat_mirror_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_mirror_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.52, metalness: 0.02
  });
  const matCore = makeMat('mat_mirror_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_mirror_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matAstralDecal = makeCanvasDecal('mat_mirror_astral_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.44, w * 0.05, w * 0.5, h * 0.5, w * 0.62);
    grad.addColorStop(0.0, '#2B1D54');
    grad.addColorStop(0.45, '#181233');
    grad.addColorStop(1.0, '#0B091A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.58)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(184, 77, 255, 0.72)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6C27A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.095, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1C153B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.545, h * 0.445, w * 0.082, 0, Math.PI * 2);
    ctx2d.fill();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const sx = w * 0.5 + Math.cos(a) * w * 0.30;
      const sy = h * 0.46 + Math.sin(a) * w * 0.30;
      ctx2d.fillStyle = i % 2 === 0 ? '#D896FF' : '#F4D58D';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, i % 2 === 0 ? 7 : 5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.strokeStyle = 'rgba(216, 150, 255, 0.42)';
    ctx2d.lineWidth = 2;
    const starPts = [[0.22, 0.18], [0.78, 0.22], [0.24, 0.78], [0.76, 0.80], [0.50, 0.14], [0.50, 0.84]];
    for (const [ux, uy] of starPts) {
      const px = w * ux;
      const py = h * uy;
      ctx2d.beginPath();
      ctx2d.moveTo(px - 10, py);
      ctx2d.lineTo(px + 10, py);
      ctx2d.moveTo(px, py - 10);
      ctx2d.lineTo(px, py + 10);
      ctx2d.stroke();
    }
  }, {
    width: 512, height: 512, roughness: 0.18, metalness: 0.22,
    transparent: false,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matMedallionDecal = makeCanvasDecal('mat_mirror_back_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2638';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C06A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2A2638';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.58, h * 0.47, w * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nyx_obsidian;
    const cHex = rHex(applied.accentColor, p.core);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_mirror_stone) matByName.mat_mirror_stone.color.set(p.stone);
    if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
    if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
    if (matByName.mat_mirror_cloth) matByName.mat_mirror_cloth.color.set(p.cloth);
    if (matByName.mat_mirror_wax) matByName.mat_mirror_wax.color.set(p.wax);
    if (matByName.mat_mirror_core) {
      matByName.mat_mirror_core.color.set(cHex);
      setDayEmissive(matByName.mat_mirror_core, cHex, 0.28);
      setNightEmissive(matByName.mat_mirror_core, cHex, 1.55);
    }
    if (matByName.mat_mirror_flame) {
      matByName.mat_mirror_flame.color.set(fHex);
      setDayEmissive(matByName.mat_mirror_flame, fHex, 0.42);
      setNightEmissive(matByName.mat_mirror_flame, fHex, 1.65);
    }
    if (matByName.mat_mirror_astral_decal) {
      setDayEmissive(matByName.mat_mirror_astral_decal, cHex, 0.12);
      setNightEmissive(matByName.mat_mirror_astral_decal, cHex, 0.65);
    }
  });

  // 1. Stepped Pedestal Plinth & Carved Feet
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.022 * S, 2, smoothVal, 0.94));
  const plinthLower = markNamedPart(makeMesh('mirror_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, L.plinthTopH, L.plinthD * 0.84, 0.018 * S, 2, smoothVal, 0.95));
  const plinthUpper = markNamedPart(makeMesh('mirror_plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.91, 0.026 * S, L.plinthD * 0.88, 0.008 * S, 1, 2.8));
  const plinthTrim = makeMesh('mirror_plinth_trim', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.footH + L.plinthBotH + 0.004 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.012 * S, 0.14 * S, 0.018 * S, 2, 2.6, 0.86));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.095 * S), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Altar Offering Ledge
  const altarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW, L.altarH, L.altarD, 0.014 * S, 2, smoothVal, 1.04));
  const altarLedge = markNamedPart(makeMesh('mirror_altar_ledge', altarGeo, matStone));
  altarLedge.position.set(0, L.deckY + L.altarH * 0.5 - 0.004 * S, L.altarZ);
  animGroup.add(altarLedge);
  altarGeo.dispose();

  const altarTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.altarW + 0.018 * S, 0.018 * S, L.altarD + 0.014 * S, 0.006 * S, 1, 3.0));
  const altarTrim = makeMesh('mirror_altar_trim', altarTrimGeo, matTrim);
  altarTrim.position.set(0, L.altarTopY - 0.010 * S, L.altarZ);
  animGroup.add(altarTrim);
  altarTrimGeo.dispose();

  // 2. Gothic Arch Mirror Housing, Backing & Astral Glass
  const buildArchPolygon = (halfW, straightH, archH, segs = 12) => {
    const pts = [[-halfW, 0], [halfW, 0], [halfW, straightH]];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const ang = t * Math.PI;
      const x = Math.cos(ang) * halfW;
      const archCurve = Math.pow(Math.sin(ang), 0.78) * archH;
      pts.push([x, straightH + archCurve]);
    }
    pts.push([-halfW, straightH]);
    return pts;
  };

  const outerArchPts = buildArchPolygon(L.frameOuterHalfW, L.frameStraightH, L.frameArchH, lodSeg(14, 10));
  const innerArchPts = buildArchPolygon(L.frameInnerHalfW, L.frameStraightH - 0.02 * S, L.frameArchH - 0.075 * S, lodSeg(14, 10));

  const backPanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, L.frameD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const backPanel = markNamedPart(makeMesh('mirror_back_housing', backPanelGeo, matWood));
  backPanel.position.set(0, L.frameBaseY - 0.012 * S, 0);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const archBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerArchPts, 0.068 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2, holes: [innerArchPts]
  }));
  const archFrame = markNamedPart(makeMesh('mirror_arch_bezel', archBezelGeo, matStone));
  archFrame.position.set(0, L.frameBaseY - 0.012 * S, L.frameD * 0.5 + 0.022 * S);
  animGroup.add(archFrame);
  archBezelGeo.dispose();

  const innerTrimOuter = buildArchPolygon(L.frameInnerHalfW + 0.028 * S, L.frameStraightH - 0.012 * S, L.frameArchH - 0.048 * S, lodSeg(14, 10));
  const innerTrimInner = buildArchPolygon(L.frameInnerHalfW - 0.004 * S, L.frameStraightH - 0.024 * S, L.frameArchH - 0.080 * S, lodSeg(14, 10));
  const innerTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerTrimOuter, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [innerTrimInner]
  }));
  const innerTrim = makeMesh('mirror_inner_gold_trim', innerTrimGeo, matTrim);
  innerTrim.position.set(0, L.frameBaseY - 0.012 * S, L.frameD * 0.5 + 0.052 * S);
  animGroup.add(innerTrim);
  innerTrimGeo.dispose();

  const backingSlabW = L.frameInnerHalfW * 2.02;
  const backingSlabH = L.frameStraightH + L.frameArchH * 0.72;
  const backingSlabGeo = makeRoundedBox(backingSlabW, backingSlabH, 0.018 * S, 0.006 * S, 1, 2.2);
  const backingSlab = markNamedPart(makeMesh('mirror_astral_backing', backingSlabGeo, matIron));
  backingSlab.position.set(0, L.frameBaseY + backingSlabH * 0.5 + 0.015 * S, L.mirrorBackZ - 0.009 * S);
  animGroup.add(backingSlab);
  backingSlabGeo.dispose();

  mountSurfaceDecal('mirror_astral_face', backingSlab, matAstralDecal, [backingSlabW * 0.94, backingSlabH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeBeveledExtrude(innerArchPts, 0.010 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const glassPane = markNamedPart(makeMesh('mirror_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.frameBaseY - 0.010 * S, L.mirrorGlassZ);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 3. Twin Flanking Columns & Rear Stabilizing Buttresses
  const pillarProfile = [
    [0, 0], [L.rPillar * 1.48, 0], [L.rPillar * 1.45, 0.05 * S],
    [L.rPillar * 1.15, 0.09 * S], [L.rPillar * 0.96, 0.14 * S],
    [L.rPillar * 0.92, L.pillarH - 0.14 * S], [L.rPillar * 1.18, L.pillarH - 0.08 * S],
    [L.rPillar * 1.42, L.pillarH - 0.03 * S], [L.rPillar * 1.42, L.pillarH],
    [0, L.pillarH]
  ];
  const pillarGeo = makeLatheProfile(pillarProfile, lodSeg(14, 10));
  const collarGeo = new THREE.TorusGeometry(L.rPillar * 1.04, 0.013 * S, 8, lodSeg(14, 10));
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const buttressPts = [[0, 0], [0.22 * S, 0], [0.04 * S, 0.42 * S], [0, 0.42 * S]];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.064 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));

  const pillarL = markNamedPart(makeMesh('mirror_pillar_l', pillarGeo, matStone));
  pillarL.position.set(L.pillarX, L.deckY - 0.012 * S, 0.016 * S);
  animGroup.add(pillarL);

  const pillarR = markNamedPart(makeMesh('mirror_pillar_r', pillarGeo, matStone));
  pillarR.position.set(-L.pillarX, L.deckY - 0.012 * S, 0.016 * S);
  animGroup.add(pillarR);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ci, cyFrac] of [0.28, 0.68].entries()) {
      const collar = makeMesh(`pillar_collar_${tag}_${ci + 1}`, collarGeo, matTrim);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(sx * L.pillarX, L.deckY + L.pillarH * cyFrac, 0.016 * S);
      animGroup.add(collar);
    }

    const finial = makeMesh(`pillar_finial_${tag}`, finialGeo, matTrim);
    finial.scale.set(0.85, 1.45, 0.85);
    finial.position.set(sx * L.pillarX, L.deckY + L.pillarH + 0.055 * S, 0.016 * S);
    animGroup.add(finial);

    const buttress = makeMesh(`rear_buttress_${tag}`, buttressGeo, matStone);
    buttress.rotation.y = Math.PI;
    buttress.position.set(sx * (L.frameOuterHalfW * 0.64), L.deckY - 0.010 * S, -L.frameD * 0.42);
    animGroup.add(buttress);
  }
  pillarGeo.dispose(); collarGeo.dispose(); finialGeo.dispose(); buttressGeo.dispose();

  // Back-3/4 Mechanical & Ornamental Detail (Iron X-Straps, Medallion & Rivets)
  const backZ = -L.frameD * 0.5 - 0.012 * S;
  makeStrutBetween('back_strap_diag_1', [-L.frameOuterHalfW * 0.78, L.frameBaseY + 0.14 * S, backZ], [L.frameOuterHalfW * 0.78, L.frameBaseY + L.frameStraightH * 0.88, backZ], 0.018 * S, matIron, { parent: animGroup });
  makeStrutBetween('back_strap_diag_2', [L.frameOuterHalfW * 0.78, L.frameBaseY + 0.14 * S, backZ], [-L.frameOuterHalfW * 0.78, L.frameBaseY + L.frameStraightH * 0.88, backZ], 0.018 * S, matIron, { parent: animGroup });

  const rMedallion = 0.125 * S;
  const medallionGeo = makeLatheProfile([
    [0, 0], [rMedallion, 0], [rMedallion, 0.022 * S], [rMedallion * 0.88, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(16, 12));
  const backMedallion = markNamedPart(makeMesh('mirror_back_medallion', medallionGeo, matTrim));
  backMedallion.rotation.x = -Math.PI / 2;
  backMedallion.position.set(0, L.frameBaseY + L.frameStraightH * 0.52, -L.frameD * 0.5 - 0.008 * S);
  animGroup.add(backMedallion);
  medallionGeo.dispose();

  mountSurfaceDecal('mirror_back_sigil', backMedallion, matMedallionDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, rx, ry] of [
    [1, -L.frameOuterHalfW * 0.72, L.frameBaseY + 0.18 * S],
    [2, L.frameOuterHalfW * 0.72, L.frameBaseY + 0.18 * S],
    [3, -L.frameOuterHalfW * 0.72, L.frameBaseY + L.frameStraightH * 0.84],
    [4, L.frameOuterHalfW * 0.72, L.frameBaseY + L.frameStraightH * 0.84]
  ]) {
    const rivet = makeMesh(`back_rivet_${ri}`, rivetGeo, matTrim);
    rivet.position.set(rx, ry, backZ - 0.010 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Crescent Crown Finial & Core Energy Pivot
  const crescentPts = [];
  const cSegs = 14;
  const rOuterC = 0.21 * S;
  const rInnerC = 0.155 * S;
  for (let i = 0; i <= cSegs; i++) {
    const a = -Math.PI * 0.92 + (i / cSegs) * Math.PI * 1.84;
    crescentPts.push([Math.cos(a) * rOuterC, Math.sin(a) * rOuterC]);
  }
  for (let i = cSegs; i >= 0; i--) {
    const a = -Math.PI * 0.92 + (i / cSegs) * Math.PI * 1.84;
    crescentPts.push([Math.cos(a) * rInnerC, Math.sin(a) * rInnerC + 0.055 * S]);
  }
  const crescentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.042 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const crescentMesh = markNamedPart(makeMesh('crown_crescent_moon', crescentGeo, matTrim));
  crescentMesh.position.set(0, L.frameTopY + 0.17 * S, 0.018 * S);
  animGroup.add(crescentMesh);
  crescentGeo.dispose();

  const crownPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.09 * S, 0.095 * S, 0.014 * S, 2, 2.5, 0.78));
  const crownPed = makeMesh('crown_pedestal', crownPedGeo, matStone);
  crownPed.position.set(0, L.frameTopY + 0.015 * S, 0.016 * S);
  animGroup.add(crownPed);
  crownPedGeo.dispose();

  const wingPts = [[0, 0], [0.22 * S, 0.12 * S], [0.26 * S, 0.05 * S], [0.16 * S, -0.02 * S], [0.19 * S, -0.08 * S], [0.02 * S, -0.06 * S]];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const wing = makeMesh(`crown_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matIron);
    wing.position.set(sx * 0.14 * S, L.frameTopY + 0.03 * S, 0.016 * S);
    if (sx < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);
  }
  wingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.015, bobHz: 0.7 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreGem = markNamedPart(makeMesh('night_core_crystal', coreGeo, matCore, false));
  coreGem.scale.set(0.75, 1.48, 0.75);
  coreGem.userData.allowFloat = true;
  corePivot.add(coreGem);
  coreGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.095 * S, 0.008 * S, 8, lodSeg(18, 12));
  const coreRing = makeMesh('night_core_halo_ring', coreRingGeo, matTrim, false);
  coreRing.rotation.x = Math.PI * 0.35;
  coreRing.userData.allowFloat = true;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  // 5. Hinged Twin Celestial Shutter Doors (door_l_pivot / door_r_pivot)
  const buildShutterDoor = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const limitsY = side === 'l' ? [0, 125] : [-125, 0];
    const openRad = sgn * openAmount * 1.95;

    const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, openRad, 0] });

    const panelCenterX = -sgn * (L.doorW * 0.5);
    const panelCenterY = L.doorH * 0.5;
    const panelCenterZ = L.doorThick * 0.5;

    const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, smoothVal));
    const panelMesh = markNamedPart(makeMesh(`shutter_panel_${side}`, panelGeo, matWood));
    panelMesh.position.set(panelCenterX, panelCenterY, panelCenterZ);
    doorOffset.add(panelMesh);
    panelGeo.dispose();

    const frameOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.042 * S, L.doorH - 0.065 * S, 0.012 * S, 0.006 * S, 1, 2.8));
    const frontInset = makeMesh(`shutter_inset_front_${side}`, frameOuterGeo, matStone);
    frontInset.position.set(panelCenterX, panelCenterY, L.doorThick + 0.004 * S);
    doorOffset.add(frontInset);

    const backInset = makeMesh(`shutter_inset_back_${side}`, frameOuterGeo, matCloth);
    backInset.position.set(panelCenterX, panelCenterY, -0.004 * S);
    doorOffset.add(backInset);
    frameOuterGeo.dispose();

    const emblemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const emblem = makeMesh(`shutter_emblem_${side}`, emblemGeo, matTrim);
    emblem.scale.set(0.82, 1.35, 0.35);
    emblem.position.set(panelCenterX, panelCenterY + 0.08 * S, L.doorThick + 0.014 * S);
    doorOffset.add(emblem);
    emblemGeo.dispose();

    const hingeBarrelGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.075 * S, 8);
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.42, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    for (const [hi, hyFrac] of [0.20, 0.78].entries()) {
      const barrel = makeMesh(`shutter_hinge_${side}_${hi + 1}`, hingeBarrelGeo, matTrim);
      barrel.position.set(0, L.doorH * hyFrac, 0);
      doorOffset.add(barrel);

      const strap = makeMesh(`shutter_strap_${side}_${hi + 1}`, hingeStrapGeo, matIron);
      strap.position.set(-sgn * (L.doorW * 0.22), L.doorH * hyFrac, L.doorThick + 0.006 * S);
      doorOffset.add(strap);
    }
    hingeBarrelGeo.dispose(); hingeStrapGeo.dispose();

    const pullGeo = new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 12);
    const pullRing = makeMesh(`shutter_pull_${side}`, pullGeo, matTrim);
    pullRing.position.set(-sgn * (L.doorW - 0.055 * S), L.doorH * 0.48, L.doorThick + 0.016 * S);
    doorOffset.add(pullRing);
    pullGeo.dispose();

    return { doorPivot, doorOffset, panelMesh };
  };

  const doorL = buildShutterDoor('l');
  const doorR = buildShutterDoor('r');

  // 6. Optional Twin Flanking Arcane Lantern Sconces (Structure Knob)
  if (hasSideSconces) {
    const capGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.056 * S, 0.025 * S], [0.026 * S, 0.065 * S], [0, 0.085 * S]
    ], lodSeg(10, 8));
    const cupGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0.022 * S], [0.064 * S, 0.046 * S], [0, 0.046 * S]
    ], lodSeg(10, 8));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const mountY = L.deckY + L.pillarH * 0.64;
      const tipX = sx * (L.pillarX + 0.19 * S);
      const tipY = mountY + 0.05 * S;
      const tipZ = 0.06 * S;

      const armPts = [
        [sx * (L.pillarX + L.rPillar * 0.55), mountY - 0.04 * S, 0.016 * S],
        [sx * (L.pillarX + 0.11 * S), mountY - 0.09 * S, 0.04 * S],
        [tipX, tipY - 0.02 * S, tipZ]
      ];
      const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.015 * S, 0.013 * S], 10, 8);
      const armMesh = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
      animGroup.add(armMesh);
      armGeo.dispose();

      const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matTrim);
      cup.position.set(tipX, tipY - 0.035 * S, tipZ);
      animGroup.add(cup);

      const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
      flame.scale.set(0.76, 1.48, 0.76);
      flame.position.set(tipX, tipY + 0.048 * S, tipZ);
      animGroup.add(flame);

      const cap = makeMesh(`sconce_cap_${tag}`, capGeo, matIron);
      cap.position.set(tipX, tipY + 0.105 * S, tipZ);
      animGroup.add(cap);

      makeStrutBetween(`sconce_rod_${tag}_a`, [tipX + 0.045 * S, tipY + 0.006 * S, tipZ], [tipX + 0.045 * S, tipY + 0.112 * S, tipZ], 0.006 * S, matTrim, { parent: animGroup });
      makeStrutBetween(`sconce_rod_${tag}_b`, [tipX - 0.045 * S, tipY + 0.006 * S, tipZ], [tipX - 0.045 * S, tipY + 0.112 * S, tipZ], 0.006 * S, matTrim, { parent: animGroup });
    }
    capGeo.dispose(); cupGeo.dispose(); flameGeo.dispose();
  }

  // 7. Asymmetric Hero Details: Stacked Grimoire Tomes + Ritual Candles (Structure Knob)
  const tomeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.135 * S, 0.007 * S, 1, 2.8));
  const tomeBot = markNamedPart(makeMesh('altar_tome_bottom', tomeBaseGeo, matCloth));
  tomeBot.position.set(L.altarW * 0.34, L.altarTopY + 0.018 * S, L.altarZ + 0.012 * S);
  tomeBot.rotation.y = 0.24;
  animGroup.add(tomeBot);

  const tomeTop = makeMesh('altar_tome_top', tomeBaseGeo, matWood);
  tomeTop.scale.set(0.84, 0.85, 0.86);
  tomeTop.position.set(L.altarW * 0.33, L.altarTopY + 0.056 * S, L.altarZ + 0.010 * S);
  tomeTop.rotation.y = -0.18;
  animGroup.add(tomeTop);
  tomeBaseGeo.dispose();

  if (candleCount > 0) {
    const candleSpecs = [
      { x: -0.34, z: 0.02, h: 0.15, r: 0.026 },
      { x: -0.25, z: -0.02, h: 0.105, r: 0.022 },
      { x: 0.16, z: 0.03, h: 0.125, r: 0.024 },
      { x: -0.39, z: -0.03, h: 0.085, r: 0.020 },
      { x: 0.23, z: -0.025, h: 0.095, r: 0.021 }
    ];
    const flameTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));

    for (let i = 0; i < candleCount; i++) {
      const sp = candleSpecs[i];
      const rCandle = sp.r * S;
      const hCandle = sp.h * S;
      const cGeo = makeLatheProfile([
        [0, 0], [rCandle * 1.15, 0], [rCandle * 1.04, hCandle * 0.25],
        [rCandle, hCandle * 0.92], [rCandle * 0.88, hCandle], [0, hCandle]
      ], 10);
      const candle = makeMesh(`altar_candle_${i + 1}`, cGeo, matWax);
      candle.position.set(sp.x * S, L.altarTopY - 0.004 * S, L.altarZ + sp.z * S);
      candle.rotation.z = (rand() - 0.5) * 0.06;
      animGroup.add(candle);
      cGeo.dispose();

      const cFlame = makeMesh(`altar_candle_flame_${i + 1}`, flameTipGeo, matFlame, false);
      cFlame.scale.set(0.68, 1.55, 0.68);
      cFlame.position.set(sp.x * S, L.altarTopY + hCandle + 0.016 * S, L.altarZ + sp.z * S);
      animGroup.add(cFlame);
    }
    flameTipGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.altarTopY, L.altarZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.mirrorCenterY, L.mirrorGlassZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthLower, {
    name: 'col_mirror_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pillarL, pillarR, archFrame, backPanel], {
    name: 'col_mirror_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorL.panelMesh, {
    name: 'col_shutter_l',
    type: 'box',
    parentNode: doorL.doorOffset,
    layer: 'prop'
  });
  addAutoCollider(doorR.panelMesh, {
    name: 'col_shutter_r',
    type: 'box',
    parentNode: doorR.doorOffset,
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