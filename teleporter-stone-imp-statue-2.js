// Asset: teleporter_stone_imp_statue | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized carved stone imp teleporter shrine with runic octagonal pad, crouching imp clutching a levitating arcane core, and optional twin portal arch.
export const meta = {
  id: 'teleporter_stone_imp_statue',
  name: 'Teleporter Stone Imp Statue',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'teleporter_shrine', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['dungeon', 'teleporter', 'statue', 'imp', 'gargoyle', 'shrine', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    portal_core: 'Center of the levitating teleporter crystal for arcane warp or swirl VFX',
    offering_altar: 'Front plinth offering ledge for dungeon keys, relics, or small props',
    crown_vfx: 'Above the imp statue horns for waypoint beacons or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_basalt',
      options: ['mossy_basalt', 'obsidian_ember', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.05,
      step: 0.05
    },
    hasPortalArch: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    activePortal: {
      type: 'boolean',
      group: 'state',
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
      label: 'Mossy Basalt Teleporter',
      values: { colorway: 'mossy_basalt', accentColor: '', plinthHeight: 0.78, hasPortalArch: true, activePortal: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Waystone Imp',
      values: { colorway: 'sandstone_relic', accentColor: '', plinthHeight: 0.56, hasPortalArch: false, activePortal: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Gate',
      values: { colorway: 'obsidian_ember', accentColor: '', plinthHeight: 1.05, hasPortalArch: true, activePortal: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Arcane Shrine',
      values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', plinthHeight: 0.84, hasPortalArch: true, activePortal: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Dormant Relic Idol',
      values: { colorway: 'sandstone_relic', accentColor: '#FF9E2C', plinthHeight: 0.92, hasPortalArch: false, activePortal: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_rune_brazier',
    'stone_gargoyle_pillar',
    'arcane_waypoint_crystal',
    'mossy_dungeon_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_basalt', 'obsidian_ember', 'sandstone_relic'], 'mossy_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.56, 1.05, 0.78);
  const hasPortalArch = options.hasPortalArch !== undefined ? Boolean(options.hasPortalArch) : true;
  const activePortal = options.activePortal !== undefined ? Boolean(options.activePortal) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasPortalArch, activePortal, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_basalt:    { stone: '#6E7784', trim: '#4D5561', moss: '#4C8B48', brass: '#CFA04E', iron: '#383F48', glow: '#00E5FF', decalBg: '#27303C' },
    obsidian_ember:  { stone: '#404552', trim: '#292D36', moss: '#5A4A42', brass: '#D99B43', iron: '#2A2D33', glow: '#FF5E2B', decalBg: '#1D1F26' },
    sandstone_relic: { stone: '#B99A73', trim: '#8F714E', moss: '#5E8A4E', brass: '#D8AD54', iron: '#4B433B', glow: '#FF9E2C', decalBg: '#4A3B2A' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_basalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPad = 0.74 * S;
  const padH = 0.085 * S;
  const stepH = 0.095 * S;
  const rStep = 0.56 * S;
  const shaftW = 0.64 * S;
  const shaftD = 0.62 * S;
  const capH = 0.095 * S;
  const shaftH = Math.max(0.28 * S, plinthHeight * S - padH - stepH - capH);
  const plinthTopY = padH + stepH + shaftH + capH;
  const capW = shaftW * 1.12;
  const capD = shaftD * 1.12;
  const impBaseY = plinthTopY - 0.014 * S;
  const impTorsoY = impBaseY + 0.24 * S;
  const impHeadY = impTorsoY + 0.30 * S;
  const rCore = 0.105 * S;
  const coreY = impTorsoY + 0.07 * S + (activePortal ? 0.025 * S : 0);
  const coreZ = 0.30 * S;
  const rPortalRing = 0.52 * S;
  const portalCenterY = impHeadY + 0.14 * S;
  const portalCenterZ = -0.22 * S;
  const rEye = 0.036 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rPad, padH, stepH, rStep, shaftW, shaftD, shaftH, capH, plinthTopY,
    capW, capD, impBaseY, impTorsoY, impHeadY, rCore, coreY, coreZ,
    rPortalRing, portalCenterY, portalCenterZ, rEye, smoothK, hasPortalArch, activePortal
  });

  const dayEmInt = activePortal ? 0.62 : 0.12;
  const nightEmInt = activePortal ? 1.50 : 0.42;

  const matStone = makeMat('mat_imp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneTrim = makeMat('mat_imp_stone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matMoss = makeMat('mat_imp_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matBrass = makeMat('mat_imp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_imp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matCore = makeMat('mat_imp_rune_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? nightEmInt : dayEmInt,
    dayEmissive: glowHex, dayEmissiveIntensity: dayEmInt,
    nightEmissive: glowHex, nightEmissiveIntensity: nightEmInt,
    nightUseAccent: true
  });
  const matAura = makeMat('mat_imp_core_aura', 'glass_clear', {
    color: glowHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: activePortal ? 0.30 : 0.14,
    depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_basalt;
    const gHex = rHex(applied.accentColor, p.glow);
    const isAct = applied.activePortal !== undefined ? Boolean(applied.activePortal) : true;
    if (matByName.mat_imp_stone) matByName.mat_imp_stone.color.set(p.stone);
    if (matByName.mat_imp_stone_trim) matByName.mat_imp_stone_trim.color.set(p.trim);
    if (matByName.mat_imp_moss) matByName.mat_imp_moss.color.set(p.moss);
    if (matByName.mat_imp_brass) matByName.mat_imp_brass.color.set(p.brass);
    if (matByName.mat_imp_iron) matByName.mat_imp_iron.color.set(p.iron);
    if (matByName.mat_imp_core_aura) {
      matByName.mat_imp_core_aura.color.set(gHex);
      matByName.mat_imp_core_aura.opacity = isAct ? 0.30 : 0.14;
    }
    if (matByName.mat_imp_rune_core) {
      matByName.mat_imp_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_imp_rune_core, gHex, isAct ? 0.62 : 0.12);
      setNightEmissive(matByName.mat_imp_rune_core, gHex, isAct ? 1.50 : 0.42);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Primary Base: Octagonal Teleporter Pad, Stepped Plinth & Offering Ledge
  const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPad), L.padH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const padMesh = markNamedPart(makeMesh('teleporter_pad', padGeo, matStoneTrim));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const padRingGeo = makeLatheProfile([
    [L.rPad * 0.79, 0], [L.rPad * 0.87, 0], [L.rPad * 0.88, 0.018 * S],
    [L.rPad * 0.85, 0.026 * S], [L.rPad * 0.80, 0.026 * S], [L.rPad * 0.78, 0.014 * S], [L.rPad * 0.79, 0]
  ], 24);
  const padRing = makeMesh('teleporter_pad_brass_ring', padRingGeo, matBrass);
  padRing.position.set(0, L.padH - 0.008 * S, 0);
  animGroup.add(padRing);
  padRingGeo.dispose();

  const matPadRuneDecal = makeCanvasDecal('mat_pad_rune_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const x1 = cx + Math.cos(a) * w * 0.37;
      const y1 = cy + Math.sin(a) * h * 0.37;
      const x2 = cx + Math.cos(a) * w * 0.44;
      const y2 = cy + Math.sin(a) * h * 0.44;
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
      ctx2d.stroke();
      const ma = a + Math.PI / 8;
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(ma) * w * 0.405, cy + Math.sin(ma) * h * 0.405, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.25,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : (activePortal ? 0.45 : 0.08),
    dayEmissive: glowHex, dayEmissiveIntensity: activePortal ? 0.45 : 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('pad_rune_circle', padMesh, matPadRuneDecal, [L.rPad * 1.56, L.rPad * 1.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rStep), L.stepH + 0.015 * S, 0.014 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const stepMesh = markNamedPart(makeMesh('plinth_step', stepGeo, matStone));
  stepMesh.position.set(0, L.padH + L.stepH * 0.5 - 0.007 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH + 0.02 * S, L.shaftD, 0.032 * S, {
    segments: 2, smoothness: L.smoothK, taper: 0.88, taperAnchor: 'bottom'
  }));
  const shaftMesh = markNamedPart(makeMesh('plinth_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.padH + L.stepH + L.shaftH * 0.5 - 0.01 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.shaftH * 0.94, 0.085 * S, 0.014 * S, 2, L.smoothK));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`plinth_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matStoneTrim);
      rib.position.set(sx * (L.shaftW * 0.44), L.padH + L.stepH + L.shaftH * 0.47, sz * (L.shaftD * 0.44));
      rib.rotation.y = Math.PI * 0.25;
      animGroup.add(rib);

      const clampStud = makeMesh(`plinth_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      clampStud.position.set(sx * (L.capW * 0.44), L.plinthTopY - L.capH * 0.5, sz * (L.capD * 0.44));
      animGroup.add(clampStud);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH + 0.015 * S, L.capD, 0.024 * S, {
    segments: 2, smoothness: L.smoothK, taper: 1.04, taperAnchor: 'bottom'
  }));
  const capMesh = markNamedPart(makeMesh('plinth_cap', capGeo, matStoneTrim));
  capMesh.position.set(0, L.plinthTopY - L.capH * 0.5 - 0.005 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Front offering ledge (+Z) & Recessed Rune Tablet (+Z) + Rear Carved Seal (-Z)
  const altarStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.095 * S, 0.22 * S, 0.018 * S, 2, L.smoothK));
  const altarStep = markNamedPart(makeMesh('offering_ledge', altarStepGeo, matStoneTrim));
  altarStep.position.set(0, L.padH + L.stepH + 0.036 * S, L.shaftD * 0.5 + 0.075 * S);
  animGroup.add(altarStep);
  altarStepGeo.dispose();

  const frontFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, Math.min(0.26 * S, L.shaftH * 0.68), 0.048 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }));
  const frontFrame = makeMesh('plinth_front_tablet', frontFrameGeo, matStoneTrim);
  frontFrame.position.set(0, L.padH + L.stepH + L.shaftH * 0.56, L.shaftD * 0.48 + 0.018 * S);
  animGroup.add(frontFrame);

  const rearFrame = makeMesh('plinth_rear_tablet', frontFrameGeo, matStoneTrim);
  rearFrame.rotation.y = Math.PI;
  rearFrame.position.set(0, L.padH + L.stepH + L.shaftH * 0.54, -(L.shaftD * 0.48 + 0.018 * S));
  animGroup.add(rearFrame);
  frontFrameGeo.dispose();

  const matTabletDecal = makeCanvasDecal('mat_plinth_rune_tablet', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.74, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.26, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128, roughness: 0.36, metalness: 0.22,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : (activePortal ? 0.38 : 0.08),
    dayEmissive: glowHex, dayEmissiveIntensity: activePortal ? 0.38 : 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_front_rune_decal', frontFrame, matTabletDecal, [0.19 * S, Math.min(0.18 * S, L.shaftH * 0.46)], {
    face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const rearSealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  const rearSeal = makeMesh('plinth_rear_seal', rearSealGeo, matBrass);
  rearSeal.scale.set(1.0, 1.35, 0.35);
  rearSeal.position.set(0, L.padH + L.stepH + L.shaftH * 0.54, -(L.shaftD * 0.48 + 0.028 * S));
  animGroup.add(rearSeal);
  rearSealGeo.dispose();

  // Asymmetric Diorama Storytelling Accents: Moss tufts & Mini Waystone Shard
  const mossGeoA = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.2, scaleX: 1.4, scaleY: 0.48, scaleZ: 1.1, seed: 11 });
  const mossA = makeMesh('plinth_moss_l', mossGeoA, matMoss);
  mossA.position.set(L.rStep * 0.62, L.padH + L.stepH - 0.006 * S, -L.rStep * 0.38);
  mossA.rotation.set(0.04, 0.6, -0.05);
  animGroup.add(mossA);

  const mossB = makeMesh('plinth_moss_r', mossGeoA, matMoss);
  mossB.scale.set(0.75, 0.8, 0.75);
  mossB.position.set(-L.capW * 0.36, L.plinthTopY - 0.005 * S, L.capD * 0.32);
  mossB.rotation.set(-0.04, -0.9, 0.05);
  animGroup.add(mossB);
  mossGeoA.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.068 * S, 0.24 * S, 6)));
  const shardMesh = makeMesh('pad_waystone_shard', shardGeo, matStone);
  shardMesh.position.set(-L.rPad * 0.56, L.padH + 0.095 * S, L.rPad * 0.34);
  shardMesh.rotation.set(0.14, 0.45, 0.18);
  animGroup.add(shardMesh);
  shardGeo.dispose();

  // 2. Primary Hero Statue: Crouching Vinyl-Chibi Stone Imp
  const impTorsoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.17 * S], [0.11 * S, -0.16 * S], [0.19 * S, -0.07 * S],
    [0.18 * S, 0.06 * S], [0.14 * S, 0.15 * S], [0.09 * S, 0.20 * S], [0, 0.21 * S]
  ], 16, [1.06, 1.0, 0.94]));
  const impTorso = markNamedPart(makeMesh('imp_torso', impTorsoGeo, matStone));
  impTorso.position.set(0, L.impTorsoY, -0.02 * S);
  impTorso.rotation.x = 0.16;
  animGroup.add(impTorso);
  impTorsoGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.135 * S, 0.028 * S, 8, 16);
  const impCollar = markNamedPart(makeMesh('imp_brass_collar', collarGeo, matBrass));
  impCollar.rotation.set(Math.PI * 0.5 + 0.14, 0, 0);
  impCollar.position.set(0, L.impTorsoY + 0.145 * S, 0.01 * S);
  animGroup.add(impCollar);
  collarGeo.dispose();

  const pendantGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const impPendant = makeMesh('imp_collar_gem', pendantGeo, matCore, false);
  impPendant.scale.set(0.9, 1.25, 0.6);
  impPendant.position.set(0, L.impTorsoY + 0.115 * S, 0.155 * S);
  animGroup.add(impPendant);
  pendantGeo.dispose();

  // Crouching Legs & 3-Toed Clawed Feet gripping the Plinth Cap
  const thighGeo = makeSmoothBlob(0.105 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.88, scaleY: 1.18, scaleZ: 1.12, seed: 3 });
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.065 * S, 0.16 * S, 0.018 * S, 2, L.smoothK));
  const toeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.068 * S, 0.010 * S, 1, 2.4));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const thigh = makeMesh(`imp_thigh_${tag}`, thighGeo, matStone);
    thigh.position.set(sgn * 0.165 * S, L.impBaseY + 0.135 * S, 0.025 * S);
    thigh.rotation.set(-0.32, sgn * 0.28, sgn * 0.18);
    animGroup.add(thigh);

    const foot = makeMesh(`imp_foot_${tag}`, footGeo, matStoneTrim);
    foot.position.set(sgn * 0.185 * S, L.impBaseY + 0.036 * S, 0.085 * S);
    foot.rotation.y = sgn * 0.24;
    animGroup.add(foot);

    for (const [tIdx, tx] of [[1, -0.042], [2, 0], [3, 0.042]]) {
      const toe = makeMesh(`imp_toe_${tag}_${tIdx}`, toeGeo, matStone);
      toe.position.set(sgn * 0.185 * S + tx * S, L.impBaseY + 0.028 * S, 0.172 * S);
      toe.rotation.y = sgn * 0.24;
      animGroup.add(toe);
    }
  }
  thighGeo.dispose();
  footGeo.dispose();
  toeGeo.dispose();

  // Mischievous Oversized Stone Imp Head, Pointed Ears, Curling Horns & Glowing Eyes
  const headGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.185 * S, {
    wSeg: 14, hSeg: 10, amp: 0.055, freq: 2.2, scaleX: 1.14, scaleY: 0.94, scaleZ: 1.02, seed: 5
  }));
  const impHead = markNamedPart(makeMesh('imp_head', headGeo, matStone));
  impHead.position.set(0, L.impHeadY, 0.045 * S);
  impHead.rotation.x = 0.08;
  animGroup.add(impHead);
  headGeo.dispose();

  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.056 * S, 0.085 * S, 0.016 * S, 2, L.smoothK));
  const impBrow = makeMesh('imp_brow_ridge', browGeo, matStoneTrim);
  impBrow.position.set(0, L.impHeadY + 0.042 * S, 0.195 * S);
  impBrow.rotation.x = 0.18;
  animGroup.add(impBrow);
  browGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.25, seed: 9 }));
  const impNose = makeMesh('imp_nose', noseGeo, matStoneTrim);
  impNose.position.set(0, L.impHeadY - 0.018 * S, 0.228 * S);
  animGroup.add(impNose);
  noseGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.068 * S, 0.11 * S, 0.020 * S, 2, L.smoothK));
  const impJaw = makeMesh('imp_jaw', jawGeo, matStone);
  impJaw.position.set(0, L.impHeadY - 0.095 * S, 0.165 * S);
  animGroup.add(impJaw);
  jawGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rEye, 0)));
  const fangGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.042 * S, 5)));
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, -0.045 * S], [0.19 * S, 0.045 * S], [0.16 * S, 0.082 * S], [0, 0.052 * S]
  ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eye = makeMesh(`imp_eye_${tag}`, eyeGeo, matCore, false);
    eye.scale.set(1.15, 0.72, 0.65);
    eye.position.set(sgn * 0.072 * S, L.impHeadY + 0.002 * S, 0.212 * S);
    eye.rotation.z = sgn * 0.24;
    animGroup.add(eye);

    const fang = makeMesh(`imp_fang_${tag}`, fangGeo, matStoneTrim);
    fang.position.set(sgn * 0.052 * S, L.impHeadY - 0.068 * S, 0.216 * S);
    fang.rotation.x = 0.15;
    animGroup.add(fang);

    const ear = makeMesh(`imp_ear_${tag}`, earGeo, matStone);
    ear.position.set(sgn * 0.165 * S, L.impHeadY + 0.025 * S, 0.03 * S);
    ear.rotation.set(0.08, sgn > 0 ? -0.32 : Math.PI + 0.32, sgn * 0.08);
    animGroup.add(ear);

    const hornPts = [
      [sgn * 0.095 * S, L.impHeadY + 0.115 * S, 0.095 * S],
      [sgn * 0.165 * S, L.impHeadY + 0.225 * S, 0.065 * S],
      [sgn * 0.205 * S, L.impHeadY + 0.295 * S, -0.025 * S],
      [sgn * 0.155 * S, L.impHeadY + 0.345 * S, -0.105 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, [0.054 * S, 0.044 * S, 0.030 * S, 0.012 * S], 12, 8));
    const horn = markNamedPart(makeMesh(`imp_horn_${tag}`, hornGeo, matStoneTrim));
    animGroup.add(horn);
    hornGeo.dispose();
  }
  eyeGeo.dispose();
  fangGeo.dispose();
  earGeo.dispose();

  // Hero Asymmetry: Antique Brass Horn Band on Left Horn
  const hornBandGeo = new THREE.TorusGeometry(0.046 * S, 0.011 * S, 8, 12);
  const hornBandL = makeMesh('imp_horn_band_l', hornBandGeo, matBrass);
  hornBandL.position.set(0.162 * S, L.impHeadY + 0.222 * S, 0.062 * S);
  hornBandL.rotation.set(0.65, 0.35, -0.45);
  animGroup.add(hornBandL);
  hornBandGeo.dispose();

  // Outstretched Sculpted Arms Cradling the Teleporter Core
  const handGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.095 * S, 0.020 * S, 2, L.smoothK));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * 0.16 * S, L.impTorsoY + 0.105 * S, 0.01 * S],
      [sgn * 0.235 * S, L.impTorsoY + 0.055 * S, 0.145 * S],
      [sgn * 0.165 * S, L.coreY - 0.01 * S, L.coreZ - 0.035 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.054 * S, 0.044 * S, 0.038 * S], 10, 8);
    const arm = makeMesh(`imp_arm_${tag}`, armGeo, matStone);
    animGroup.add(arm);
    armGeo.dispose();

    const hand = makeMesh(`imp_hand_${tag}`, handGeo, matStoneTrim);
    hand.position.set(sgn * 0.152 * S, L.coreY - 0.008 * S, L.coreZ - 0.015 * S);
    hand.rotation.set(0.12, sgn * -0.42, 0);
    animGroup.add(hand);
  }
  handGeo.dispose();

  // Sculpted Stone Bat Wings & Curled Spade Tail (Back-3/4 & Top-Down Hero Polish)
  const wingWebGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.04 * S], [0.16 * S, 0.22 * S], [0.34 * S, 0.27 * S],
    [0.31 * S, 0.11 * S], [0.22 * S, 0.02 * S], [0.14 * S, -0.07 * S], [0, -0.08 * S]
  ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`imp_wing_${tag}`, wingWebGeo, matStoneTrim));
    wing.position.set(sgn * 0.095 * S, L.impTorsoY + 0.085 * S, -0.145 * S);
    wing.rotation.set(-0.14, sgn > 0 ? -0.58 : Math.PI + 0.58, sgn * 0.08);
    animGroup.add(wing);
  }
  wingWebGeo.dispose();

  const tailPts = [
    [0, L.impBaseY + 0.095 * S, -0.14 * S],
    [0.14 * S, L.impBaseY + 0.055 * S, -0.24 * S],
    [0.24 * S, L.impBaseY + 0.042 * S, -0.12 * S],
    [0.26 * S, L.impBaseY + 0.055 * S, 0.04 * S]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.044 * S, 0.034 * S, 0.026 * S, 0.020 * S], 12, 8);
  const impTail = markNamedPart(makeMesh('imp_tail', tailGeo, matStone));
  animGroup.add(impTail);
  tailGeo.dispose();

  const spadeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.055 * S], [0.042 * S, 0], [0, -0.042 * S], [-0.042 * S, 0]
  ], 0.020 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const impTailSpade = makeMesh('imp_tail_spade', spadeGeo, matStoneTrim);
  impTailSpade.position.set(0.26 * S, L.impBaseY + 0.058 * S, 0.068 * S);
  impTailSpade.rotation.set(0.18, 0.25, 0);
  animGroup.add(impTailSpade);
  spadeGeo.dispose();

  // 3. Levitating Arcane Teleporter Core (Zeroed core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: activePortal ? 24 : 4, spinAxis: 'y', bobAmpMeters: activePortal ? 0.025 * S : 0.006 * S, bobHz: 0.85 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_state_offset', {
    rot: [0, activePortal ? 0.35 : 0, 0],
    pos: [0, activePortal ? 0.015 * S : 0, 0]
  });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreCrystal = markNamedPart(makeMesh('portal_core_crystal', crystalGeo, matCore, false));
  coreCrystal.scale.set(0.86, 1.38, 0.86);
  coreCrystal.userData.allowFloat = true;
  coreOffset.add(coreCrystal);
  crystalGeo.dispose();

  const auraGeo = new THREE.SphereGeometry(L.rCore * 1.28, 12, 10);
  const coreAura = makeMesh('portal_core_aura', auraGeo, matAura, false);
  coreAura.userData.allowFloat = true;
  coreOffset.add(coreAura);
  auraGeo.dispose();

  const gimbalGeo = new THREE.TorusGeometry(L.rCore * 1.46, 0.012 * S, 8, 20);
  const coreGimbal = makeMesh('portal_core_gimbal', gimbalGeo, matBrass);
  coreGimbal.rotation.set(Math.PI * 0.38, 0.22, 0);
  coreGimbal.userData.allowFloat = true;
  coreOffset.add(coreGimbal);
  gimbalGeo.dispose();

  // 4. Optional Structure Knob: Twin Stone Portal Arch & Spinning Rune Ring (hasPortalArch)
  if (L.hasPortalArch) {
    const capFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.11 * S, 0.012 * S, 1, 2.6));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const archPts = [
        [sgn * (L.capW * 0.42), L.plinthTopY - 0.03 * S, -L.capD * 0.32],
        [sgn * (L.rPortalRing + 0.14 * S), L.portalCenterY - 0.18 * S, L.portalCenterZ],
        [sgn * (L.rPortalRing + 0.11 * S), L.portalCenterY + 0.22 * S, L.portalCenterZ],
        [sgn * 0.24 * S, L.portalCenterY + L.rPortalRing + 0.14 * S, L.portalCenterZ + 0.04 * S]
      ];
      const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.088 * S, 0.076 * S, 0.066 * S, 0.048 * S], 14, 6, {
        profile: 'rect', squareness: 0.72
      }));
      const archArm = markNamedPart(makeMesh(`portal_arch_${tag}`, archGeo, matStone));
      animGroup.add(archArm);
      archGeo.dispose();

      const baseClamp = makeMesh(`portal_arch_clamp_${tag}`, clampGeo, matIron);
      baseClamp.position.set(sgn * (L.capW * 0.42), L.plinthTopY + 0.018 * S, -L.capD * 0.32);
      animGroup.add(baseClamp);

      const finial = makeMesh(`portal_arch_finial_${tag}`, capFinialGeo, matBrass);
      finial.position.set(sgn * 0.23 * S, L.portalCenterY + L.rPortalRing + 0.15 * S, L.portalCenterZ + 0.04 * S);
      finial.rotation.z = sgn * -0.52;
      animGroup.add(finial);
    }
    capFinialGeo.dispose();
    clampGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('portal_ring_pivot', animGroup, [0, L.portalCenterY, L.portalCenterZ], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: activePortal ? 14 : 0, spinAxis: 'z', bobAmpMeters: 0.018 * S, bobHz: 0.65 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'portal_ring_offset', {
      rot: [0, 0, activePortal ? 0.42 : 0]
    });

    const ringMainGeo = new THREE.TorusGeometry(L.rPortalRing, 0.032 * S, 8, 28);
    const ringMain = markNamedPart(makeMesh('portal_halo_ring', ringMainGeo, matBrass));
    ringMain.userData.allowFloat = true;
    ringOffset.add(ringMain);
    ringMainGeo.dispose();

    const runeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.052 * S, 0.010 * S, 1, 2.6));
    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const rx = Math.cos(a) * L.rPortalRing;
      const ry = Math.sin(a) * L.rPortalRing;
      const block = makeMesh(`portal_ring_keystone_${i + 1}`, runeBlockGeo, matStoneTrim);
      block.position.set(rx, ry, 0);
      block.rotation.z = a + Math.PI * 0.5 + (rand() - 0.5) * 0.04;
      block.userData.allowFloat = true;
      ringOffset.add(block);

      const rg = makeMesh(`portal_ring_rune_${i + 1}`, runeGemGeo, matCore, false);
      rg.position.set(rx, ry, 0.030 * S);
      rg.userData.allowFloat = true;
      ringOffset.add(rg);
    }
    runeBlockGeo.dispose();
    runeGemGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('portal_core', coreOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('offering_altar', animGroup, [0, L.padH + L.stepH + 0.084 * S, L.shaftD * 0.5 + 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('crown_vfx', animGroup, [0, L.impHeadY + 0.38 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([padMesh, stepMesh, shaftMesh, capMesh, altarStep], {
    name: 'col_teleporter_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([impTorso, impHead, impTail], {
    name: 'col_imp_statue',
    type: 'capsule',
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