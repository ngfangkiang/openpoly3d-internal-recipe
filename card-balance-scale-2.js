// Asset: card_balance_scale | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tabletop card-game balance scale with zeroed fulcrum hinge, gravity-leveled hanging pans, and card/weight loads.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'card_balance_scale',
  name: 'Card Balance Scale',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'kinetic_trigger', 'scoring_balance', 'customizable_colorway'],
  sceneTags: ['card', 'balance', 'scale', 'tabletop', 'trigger', 'brass', 'prop', 'roguelike'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hanging scale pan center for placing playing cards, coins, or weight tokens',
    slot_2: 'Right hanging scale pan center for placing playing cards, coins, or weight tokens',
    top_stack: 'Front recessed velvet plinth tray for spare weights, dice, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'arcane_obsidian', 'gilded_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    hasCardLoads: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    balanceTilt: {
      type: 'number',
      group: 'state',
      default: -0.35,
      min: -1.0,
      max: 1.0,
      step: 0.05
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
      label: 'Royal Brass Scale',
      values: { colorway: 'royal_brass', accentColor: '', beamSpan: 0.76, hasCardLoads: true, balanceTilt: -0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tavern Scale',
      values: { colorway: 'gilded_tavern', accentColor: '', beamSpan: 0.62, hasCardLoads: false, balanceTilt: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand High-Stakes Balance',
      values: { colorway: 'royal_brass', accentColor: '#FFCA3A', beamSpan: 0.94, hasCardLoads: true, balanceTilt: 0.75, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Night Scale',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', beamSpan: 0.80, hasCardLoads: true, balanceTilt: -0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Arbiter Scale',
      values: { colorway: 'arcane_obsidian', accentColor: '#FF3B6B', beamSpan: 0.86, hasCardLoads: false, balanceTilt: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_card_deck_box',
    'brass_turn_bell',
    'tabletop_dice_tray',
    'arcane_hourglass_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'arcane_obsidian', 'gilded_tavern'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamSpan = clamp(options.beamSpan, 0.62, 0.94, 0.76);
  const hasCardLoads = options.hasCardLoads !== undefined ? Boolean(options.hasCardLoads) : true;
  const balanceTilt = clamp(options.balanceTilt, -1.0, 1.0, -0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamSpan, hasCardLoads, balanceTilt, nightMode, scale: scaleVal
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
    royal_brass: {
      wood: '#7A4728',
      brass: '#D4A24C',
      iron: '#3A414A',
      velvet: '#A83242',
      card: '#F5ECD8',
      gem: '#FF9E2C'
    },
    arcane_obsidian: {
      wood: '#3E3645',
      brass: '#B8C4D0',
      iron: '#282E38',
      velvet: '#334C8A',
      card: '#EDE7DC',
      gem: '#00E5FF'
    },
    gilded_tavern: {
      wood: '#9C6B3F',
      brass: '#E2B44B',
      iron: '#4C3C2F',
      velvet: '#2E784B',
      card: '#FFF6E5',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.026 * S;
  const baseLowerH = 0.056 * S;
  const baseUpperH = 0.036 * S;
  const baseW = 0.42 * S;
  const baseD = 0.28 * S;
  const plinthTopY = footH + baseLowerH + baseUpperH;
  const pillarBaseY = plinthTopY - 0.012 * S;
  const fulcrumY = 0.66 * S;
  const pillarH = fulcrumY - pillarBaseY - 0.042 * S;
  const beamHalfW = beamSpan * 0.5 * S;
  const beamHookY = -0.012 * S;
  const chainDrop = 0.24 * S;
  const rPan = 0.132 * S;
  const panDepth = 0.028 * S;
  const rChain = rPan * 0.86;
  const maxTiltRad = 0.26;
  const tiltRad = balanceTilt * maxTiltRad;
  const cardW = 0.105 * S;
  const cardH = 0.148 * S;
  const cardThick = 0.006 * S;

  const L = strictLayout({
    S, footH, baseLowerH, baseUpperH, baseW, baseD, plinthTopY,
    pillarBaseY, fulcrumY, pillarH, beamHalfW, beamHookY,
    chainDrop, rPan, panDepth, rChain, maxTiltRad, tiltRad,
    cardW, cardH, cardThick
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const matWood = makeMat('mat_scale_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_scale_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_scale_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCard = makeMat('mat_scale_card', 'primary_surface', {
    color: pal.card, roughness: 0.62, metalness: 0.02, microKind: 'cloth'
  });
  const matGem = makeMat('mat_scale_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_scale_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#F2CA6B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIBRA', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#20242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let i = -4; i <= 4; i++) {
      const a = -Math.PI * 0.5 + i * 0.22;
      const r0 = i === 0 ? rad * 0.52 : rad * 0.66;
      const r1 = rad * 0.88;
      ctx2d.strokeStyle = i === 0 ? '#FFCA3A' : '#E6D6B8';
      ctx2d.lineWidth = i === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.25, clipCircle: true,
    emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.05,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.05,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matCardFrontDecal = makeCanvasDecal('mat_scale_card_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#B83344';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.74, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.lineTo(w * 0.26, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A221B';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('V', 26, 22, 60);
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('V', w - 26, h - 22, 60);
  }, { width: 256, height: 352, roughness: 0.55, metalness: 0.08 });

  const matCardBackDecal = makeCanvasDecal('mat_scale_card_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A5E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#E8C56E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.stroke();
  }, { width: 256, height: 352, roughness: 0.52, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_scale_wood) matByName.mat_scale_wood.color.set(p.wood);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_iron) matByName.mat_scale_iron.color.set(p.iron);
    if (matByName.mat_scale_velvet) matByName.mat_scale_velvet.color.set(p.velvet);
    if (matByName.mat_scale_card) matByName.mat_scale_card.color.set(p.card);
    if (matByName.mat_scale_gem) {
      matByName.mat_scale_gem.color.set(gHex);
      setDayEmissive(matByName.mat_scale_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_scale_gem, gHex, 1.35);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, gHex, 0.05);
      setNightEmissive(matByName.mat_scale_dial_decal, gHex, 0.55);
    }
  });

  // ---- Primary Base Plinth & Hardware ----
  const baseLowerGeo = makeRoundedBox(L.baseW, L.baseLowerH, L.baseD, 0.015 * S, 2, smooth, 0.94);
  const baseLowerMesh = markNamedPart(makeMesh('scale_base_lower', baseLowerGeo, matWood));
  baseLowerMesh.position.set(0, L.footH + L.baseLowerH * 0.5, 0);
  animGroup.add(baseLowerMesh);
  baseLowerGeo.dispose();

  const baseUpperGeo = makeRecessedPanel(
    L.baseW * 0.86, L.baseUpperH, L.baseD * 0.84,
    0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }
  );
  const baseUpperMesh = markNamedPart(makeMesh('scale_base_upper', baseUpperGeo, matWood));
  baseUpperMesh.position.set(0, L.footH + L.baseLowerH + L.baseUpperH * 0.5 - 0.002 * S, 0);
  animGroup.add(baseUpperMesh);
  baseUpperGeo.dispose();

  const velvetInlayGeo = makeRoundedBox(L.baseW * 0.72, 0.010 * S, L.baseD * 0.64, 0.004 * S, 1, 2.4);
  const velvetInlay = markNamedPart(makeMesh('scale_base_velvet', velvetInlayGeo, matVelvet));
  velvetInlay.position.set(0, L.plinthTopY - 0.010 * S, 0);
  animGroup.add(velvetInlay);
  velvetInlayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.028 * S, 0.008 * S],
    [0.030 * S, 0.018 * S], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14, null, 35);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseLowerH * 0.88, 0.036 * S, 0.007 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`scale_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`scale_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseLowerH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`scale_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseLowerH * 0.52, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  mountSurfaceDecal('scale_front_plaque', baseLowerMesh, matPlaqueDecal, [0.16 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('scale_back_plaque', baseLowerMesh, matPlaqueDecal, [0.16 * S, 0.042 * S], {
    face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // ---- Central Turned Pillar & Fulcrum Yoke ----
  const pH = L.pillarH;
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.068 * S, 0.018 * S],
    [0.054 * S, 0.036 * S],
    [0.040 * S, 0.060 * S],
    [0.048 * S, pH * 0.22],
    [0.034 * S, pH * 0.34],
    [0.025 * S, pH * 0.72],
    [0.038 * S, pH * 0.84],
    [0.028 * S, pH * 0.92],
    [0.046 * S, pH],
    [0, pH]
  ], 18, null, 38);
  const pillarMesh = markNamedPart(makeMesh('scale_pillar', pillarGeo, matBrass));
  pillarMesh.position.set(0, L.pillarBaseY, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.054 * S, 0], [0.058 * S, 0.010 * S],
    [0.052 * S, 0.022 * S], [0, 0.022 * S]
  ], 16, null, 35);
  const midCollar = makeMesh('scale_pillar_collar', collarGeo, matIron);
  midCollar.position.set(0, L.pillarBaseY + pH * 0.20, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const yokePts = [
    [-0.044 * S, -0.052 * S], [0.044 * S, -0.052 * S],
    [0.056 * S, 0.004 * S], [0.046 * S, 0.062 * S],
    [0.020 * S, 0.092 * S], [-0.020 * S, 0.092 * S],
    [-0.046 * S, 0.062 * S], [-0.056 * S, 0.004 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.038 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('scale_fulcrum_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.fulcrumY, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const dialDiskGeo = makeLatheProfile([
    [0, -0.014 * S], [0.044 * S, -0.014 * S],
    [0.048 * S, -0.008 * S], [0.048 * S, 0.008 * S],
    [0.044 * S, 0.014 * S], [0, 0.014 * S]
  ], 18, null, 35);
  const dialDisk = markNamedPart(makeMesh('scale_dial_bezel', dialDiskGeo, matBrass));
  dialDisk.rotation.x = Math.PI * 0.5;
  dialDisk.position.set(0, L.fulcrumY + 0.048 * S, 0);
  animGroup.add(dialDisk);
  dialDiskGeo.dispose();

  mountSurfaceDecal('scale_dial_front', dialDisk, matDialDecal, [0.078 * S, 0.078 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('scale_dial_back', dialDisk, matDialDecal, [0.078 * S, 0.078 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const finialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.014 * S],
    [0.014 * S, 0.036 * S], [0.020 * S, 0.056 * S],
    [0.008 * S, 0.088 * S], [0, 0.094 * S]
  ], 14, null, 35);
  const finialMesh = markNamedPart(makeMesh('scale_crown_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.fulcrumY + 0.084 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const crownGem = markNamedPart(makeMesh('scale_crown_gem', crownGemGeo, matGem, false));
  crownGem.position.set(0, L.fulcrumY + 0.136 * S, 0);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // ---- Articulated Balance Beam (lever_pivot -> lever_tilt_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'balance_beam',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] },
    defaultOpenRatio: (balanceTilt + 1) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [0, 0, L.tiltRad] });

  const bW = L.beamHalfW;
  const beamPts = [
    [-bW - 0.020 * S, -0.008 * S],
    [-bW * 0.86, 0.012 * S],
    [-bW * 0.36, 0.016 * S],
    [-0.048 * S, 0.032 * S],
    [0.048 * S, 0.032 * S],
    [bW * 0.36, 0.016 * S],
    [bW * 0.86, 0.012 * S],
    [bW + 0.020 * S, -0.008 * S],
    [bW - 0.004 * S, -0.022 * S],
    [bW * 0.45, -0.012 * S],
    [0.042 * S, -0.026 * S],
    [-0.042 * S, -0.026 * S],
    [-bW * 0.45, -0.012 * S],
    [-bW + 0.004 * S, -0.022 * S]
  ];
  const beamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beamPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const beamMesh = markNamedPart(makeMesh('scale_balance_beam', beamGeo, matBrass));
  beamMesh.position.set(0, 0, 0.022 * S);
  leverOffset.add(beamMesh);
  beamGeo.dispose();

  const beamBackMesh = makeMesh('scale_balance_beam_back', beamGeo, matBrass);
  beamBackMesh.position.set(0, 0, -0.022 * S);
  leverOffset.add(beamBackMesh);

  const hubPinGeo = makeLatheProfile([
    [0, -0.044 * S], [0.022 * S, -0.044 * S], [0.026 * S, -0.034 * S],
    [0.026 * S, 0.034 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 14, null, 35);
  const hubPin = markNamedPart(makeMesh('scale_fulcrum_pin', hubPinGeo, matBrass));
  hubPin.rotation.x = Math.PI * 0.5;
  leverOffset.add(hubPin);
  hubPinGeo.dispose();

  const hubGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  for (const sz of [1, -1]) {
    const hGem = makeMesh(`scale_hub_gem_${sz > 0 ? 'f' : 'b'}`, hubGemGeo, matGem, false);
    hGem.position.set(0, 0, sz * 0.046 * S);
    leverOffset.add(hGem);
  }
  hubGemGeo.dispose();

  const needlePts = [
    [-0.010 * S, 0.010 * S], [0.010 * S, 0.010 * S],
    [0.004 * S, 0.082 * S], [0, 0.094 * S], [-0.004 * S, 0.082 * S]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.008 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const pointerNeedle = markNamedPart(makeMesh('scale_pointer_needle', needleGeo, matIron));
  pointerNeedle.position.set(0, 0, 0.024 * S);
  leverOffset.add(pointerNeedle);
  needleGeo.dispose();

  // ---- Gravity-Leveled Hanging Pans (pan_l_pivot & pan_r_pivot) ----
  const hookRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const shackleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.018 * S, -0.016 * S],
    [0.011 * S, 0.006 * S], [0, 0.006 * S]
  ], 12, null, 35);
  const panGeo = makeLatheProfile([
    [0, -L.panDepth],
    [L.rPan * 0.45, -L.panDepth],
    [L.rPan * 0.80, -L.panDepth * 0.65],
    [L.rPan * 0.96, -0.004 * S],
    [L.rPan * 1.03, 0.006 * S],
    [L.rPan * 0.96, 0.010 * S],
    [L.rPan * 0.88, 0.002 * S],
    [L.rPan * 0.72, -L.panDepth * 0.48],
    [L.rPan * 0.40, -L.panDepth * 0.72],
    [0, -L.panDepth * 0.72]
  ], 22, null, 38);
  const panFeltGeo = makeLatheProfile([
    [0, -L.panDepth * 0.70],
    [L.rPan * 0.72, -L.panDepth * 0.70],
    [L.rPan * 0.72, -L.panDepth * 0.56],
    [0, -L.panDepth * 0.56]
  ], 18, null, 35);
  const eyeletGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  const panHosts = {};
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;

    const hookBridge = makeStrutBetween(
      `scale_tip_bar_${side}`,
      [sgn * L.beamHalfW, L.beamHookY + 0.012 * S, -0.024 * S],
      [sgn * L.beamHalfW, L.beamHookY + 0.012 * S, 0.024 * S],
      0.008 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: leverOffset }
    );
    void hookBridge;

    const hookRing = makeMesh(`scale_hook_ring_${side}`, hookRingGeo, matBrass);
    hookRing.rotation.y = Math.PI * 0.5;
    hookRing.position.set(sgn * L.beamHalfW, L.beamHookY, 0);
    leverOffset.add(hookRing);

    const panPivot = markNamedPart(mountPivotAtLocal(`pan_${side}_pivot`, leverOffset, [sgn * L.beamHalfW, L.beamHookY, 0], {
      role: 'scale_pan_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-25, 25] }
    }));
    const panOffset = makeOffsetGroup(panPivot, `pan_${side}_level_offset`, { rot: [0, 0, -L.tiltRad] });
    panHosts[side] = panOffset;

    const shackle = makeMesh(`scale_shackle_${side}`, shackleGeo, matBrass);
    shackle.position.set(0, -0.006 * S, 0);
    panOffset.add(shackle);

    const panMesh = markNamedPart(makeMesh(`scale_pan_${side}`, panGeo, matBrass));
    panMesh.position.set(0, -L.chainDrop, 0);
    panOffset.add(panMesh);

    const panFelt = makeMesh(`scale_pan_felt_${side}`, panFeltGeo, matVelvet);
    panFelt.position.set(0, -L.chainDrop + 0.002 * S, 0);
    panOffset.add(panFelt);

    for (let c = 0; c < 3; c++) {
      const ang = (c * Math.PI * 2) / 3 + Math.PI / 6;
      const cx = Math.cos(ang) * L.rChain;
      const cz = Math.sin(ang) * L.rChain;
      makeStrutBetween(
        `scale_chain_${side}_${c + 1}`,
        [cx * 0.12, -0.024 * S, cz * 0.12],
        [cx, -L.chainDrop + 0.004 * S, cz],
        0.0045 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: panOffset }
      );
      const eye = makeMesh(`scale_eyelet_${side}_${c + 1}`, eyeletGeo, matBrass);
      eye.position.set(cx, -L.chainDrop + 0.006 * S, cz);
      panOffset.add(eye);
    }
  }
  hookRingGeo.dispose();
  shackleGeo.dispose();
  panGeo.dispose();
  panFeltGeo.dispose();
  eyeletGeo.dispose();

  // ---- Structure Knob: Playing Cards & Calibration Weights ----
  const panFloorY = -L.chainDrop - L.panDepth * 0.56 + 0.002 * S;
  if (hasCardLoads) {
    const cardGeo = makeRoundedBox(L.cardW, L.cardThick, L.cardH, 0.0025 * S, 1, 2.5);
    const leftCards = [
      { dx: -0.008 * S, dz: 0.006 * S, ry: -0.22 },
      { dx: 0.006 * S, dz: -0.004 * S, ry: 0.08 },
      { dx: 0.0, dz: 0.0, ry: 0.28 }
    ];
    let topCardL = null;
    for (const [idx, cfg] of leftCards.entries()) {
      const cardMesh = makeMesh(`scale_card_l_${idx + 1}`, cardGeo, matCard);
      cardMesh.position.set(cfg.dx, panFloorY + L.cardThick * 0.5 + idx * (L.cardThick + 0.0015 * S), cfg.dz);
      cardMesh.rotation.y = cfg.ry;
      panHosts.l.add(cardMesh);
      if (idx === leftCards.length - 1) topCardL = cardMesh;
    }
    if (topCardL) {
      mountSurfaceDecal('scale_card_l_face', topCardL, matCardFrontDecal, [L.cardW * 0.92, L.cardH * 0.92], {
        face: '+y', surfaceOffset: 0.0025 * S, parent: panHosts.l
      });
    }

    const cardR = makeMesh('scale_card_r_1', cardGeo, matCard);
    cardR.position.set(-0.016 * S, panFloorY + L.cardThick * 0.5, 0.008 * S);
    cardR.rotation.y = -0.18;
    panHosts.r.add(cardR);
    mountSurfaceDecal('scale_card_r_back', cardR, matCardBackDecal, [L.cardW * 0.92, L.cardH * 0.92], {
      face: '+y', surfaceOffset: 0.0025 * S, parent: panHosts.r
    });
    cardGeo.dispose();

    const weightGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S],
      [0.018 * S, 0.036 * S], [0.010 * S, 0.044 * S],
      [0.014 * S, 0.054 * S], [0.008 * S, 0.062 * S], [0, 0.062 * S]
    ], 14, null, 35);
    const weightR1 = markNamedPart(makeMesh('scale_weight_r_1', weightGeo, matBrass));
    weightR1.position.set(0.036 * S, panFloorY + L.cardThick * 0.6, -0.024 * S);
    panHosts.r.add(weightR1);

    const weightSmallGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.017 * S, 0.006 * S],
      [0.013 * S, 0.026 * S], [0.008 * S, 0.034 * S],
      [0.010 * S, 0.042 * S], [0, 0.046 * S]
    ], 12, null, 35);
    const weightR2 = makeMesh('scale_weight_r_2', weightSmallGeo, matIron);
    weightR2.position.set(0.042 * S, panFloorY + L.cardThick * 0.6, 0.032 * S);
    panHosts.r.add(weightR2);

    const tokenGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const tokenGemR = makeMesh('scale_token_gem_r', tokenGemGeo, matGem, false);
    tokenGemR.position.set(-0.024 * S, panFloorY + L.cardThick + 0.015 * S, -0.018 * S);
    tokenGemR.rotation.set(0.35, 0.6, 0.2);
    panHosts.r.add(tokenGemR);
    tokenGemGeo.dispose();

    // Asymmetric spare weights on the wooden base velvet tray
    const spareW1 = makeMesh('scale_spare_weight_1', weightGeo, matBrass);
    spareW1.position.set(-L.baseW * 0.28, L.plinthTopY - 0.006 * S, L.baseD * 0.16);
    animGroup.add(spareW1);

    const spareW2 = makeMesh('scale_spare_weight_2', weightSmallGeo, matIron);
    spareW2.position.set(-L.baseW * 0.18, L.plinthTopY - 0.006 * S, L.baseD * 0.22);
    animGroup.add(spareW2);

    weightGeo.dispose();
    weightSmallGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('slot_1', panHosts.l, [0, panFloorY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', panHosts.r, [0, panFloorY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.baseW * 0.22, L.plinthTopY - 0.005 * S, L.baseD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseLowerMesh, {
    name: 'col_scale_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pillarMesh, {
    name: 'col_scale_pillar',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(beamMesh, {
    name: 'col_scale_beam',
    type: 'box',
    parentNode: leverOffset,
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