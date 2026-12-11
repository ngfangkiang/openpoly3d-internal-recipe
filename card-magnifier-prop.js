// Asset: card_magnifier_prop | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated tabletop card magnifier prop with recessed velvet tray, hinged optical lens arm, and night inspection ring.

export const meta = {
  id: 'card_magnifier_prop',
  name: 'Card Magnifier Prop',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'inspectable_prop', 'customizable_colorway'],
  sceneTags: ['card', 'magnifier', 'prop', 'optical', 'tabletop', 'retro', 'detective', 'boardgame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed velvet card tray for placing trading cards, clues, or small tokens',
    top_stack: 'Upper brass lens housing crest for stacking markers or status VFX',
    slot_1: 'Right plinth accessory dock for spare loupes, dice, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'ivory_chrome', 'obsidian_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.02
    },
    hasCardAndClips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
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
      label: 'Walnut & Brass Magnifier',
      values: { colorway: 'walnut_brass', accentColor: '', trayWidth: 0.56, hasCardAndClips: true, openAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Tray',
      values: { colorway: 'ivory_chrome', accentColor: '', trayWidth: 0.44, hasCardAndClips: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Curator Station',
      values: { colorway: 'obsidian_copper', accentColor: '', trayWidth: 0.72, hasCardAndClips: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated UV Inspector',
      values: { colorway: 'obsidian_copper', accentColor: '#00E5FF', trayWidth: 0.58, hasCardAndClips: true, openAmount: 0.35, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Wide Archival Deck',
      values: { colorway: 'ivory_chrome', accentColor: '#FF9E2C', trayWidth: 0.66, hasCardAndClips: false, openAmount: 0.80, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'vintage_card_deck_box',
    'brass_tabletop_lamp',
    'velvet_dice_tray',
    'antique_pocket_compass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'ivory_chrome', 'obsidian_copper'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.44, 0.72, 0.56);
  const hasCardAndClips = options.hasCardAndClips !== undefined ? Boolean(options.hasCardAndClips) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasCardAndClips, openAmount, nightMode, scale: scaleVal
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
    walnut_brass:    { wood: '#7E4E2D', velvet: '#274C3E', hardware: '#D4A24C', iron: '#3A414A', knob: '#B53844', glass: '#B8E8FA', glow: '#FF9E2C' },
    ivory_chrome:    { wood: '#E5DCCB', velvet: '#2B4A78', hardware: '#B8C4D0', iron: '#4B5563', knob: '#D95B43', glass: '#CBEFFF', glow: '#00E5FF' },
    obsidian_copper: { wood: '#353A44', velvet: '#5A2636', hardware: '#C87D55', iron: '#252932', knob: '#D4A24C', glass: '#AEE6F8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = trayWidth * S;
  const baseD = Math.max(0.46, trayWidth * 0.86) * S;
  const baseH = 0.088 * S;
  const footH = 0.026 * S;
  const baseBottomY = footH - 0.005 * S;
  const baseTopY = baseBottomY + baseH;
  const rimBorder = 0.052 * S;
  const recessDepth = baseH * 0.46;
  const trayFloorY = baseTopY - recessDepth;
  const trayInnerW = baseW - rimBorder * 2;
  const trayInnerD = baseD - rimBorder * 2;
  const hingeZ = -baseD * 0.42;
  const hingeY = baseTopY + 0.048 * S;
  const hingeHalfW = Math.min(baseW * 0.24, 0.14 * S);
  const rLensOuter = Math.min(trayInnerW, trayInnerD) * 0.39;
  const rLensInner = rLensOuter * 0.78;
  const rLens = rLensInner + 0.010 * S;
  const lensHoverY = 0.175 * S;
  const lensZLocal = -hingeZ;
  const rFoot = 0.024 * S;
  const rPin = 0.013 * S;
  const rLoupe = 0.036 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, baseBottomY, baseTopY,
    rimBorder, recessDepth, trayFloorY, trayInnerW, trayInnerD,
    hingeZ, hingeY, hingeHalfW,
    rLensOuter, rLensInner, rLens, lensHoverY, lensZLocal,
    rFoot, rPin, rLoupe
  });

  const matWood = makeMat('mat_magnifier_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_magnifier_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_magnifier_brass', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_magnifier_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.82
  });
  const matKnob = makeMat('mat_magnifier_knob', 'primary_surface', {
    color: pal.knob,
    roughness: 0.32,
    metalness: 0.06
  });
  const matGlass = makeMat('mat_magnifier_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_magnifier_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCardBody = makeMat('mat_card_stock', 'primary_surface', {
    color: '#F5EFE0',
    roughness: 0.52,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_magnifier_wood) matByName.mat_magnifier_wood.color.set(p.wood);
    if (matByName.mat_magnifier_velvet) matByName.mat_magnifier_velvet.color.set(p.velvet);
    if (matByName.mat_magnifier_brass) matByName.mat_magnifier_brass.color.set(p.hardware);
    if (matByName.mat_magnifier_iron) matByName.mat_magnifier_iron.color.set(p.iron);
    if (matByName.mat_magnifier_knob) matByName.mat_magnifier_knob.color.set(p.knob);
    if (matByName.mat_magnifier_glass) matByName.mat_magnifier_glass.color.set(p.glass);
    if (matByName.mat_magnifier_glow) {
      matByName.mat_magnifier_glow.color.set(gHex);
      setDayEmissive(matByName.mat_magnifier_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_magnifier_glow, gHex, 1.45);
    }
  });

  // 1. Base Plinth, Feet & Recessed Velvet Tray
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.rimBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('magnifier_base', baseGeo, matWood));
  baseMesh.position.set(0, L.baseBottomY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.82, L.footH * 0.78],
    [L.rFoot * 0.92, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], lodSeg(14, 10));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const corner = makeMesh(`base_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.baseBottomY + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`corner_rivet_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.baseTopY + 0.006 * S, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(rivetTop);

      const rivetSide = makeMesh(`corner_rivet_side_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivetSide.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.baseBottomY + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivetSide);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const velvetH = 0.008 * S;
  const velvetGeo = makeRoundedBox(L.trayInnerW - 0.006 * S, velvetH, L.trayInnerD - 0.006 * S, 0.003 * S, 1, 2.2);
  const velvetMesh = markNamedPart(makeMesh('velvet_tray_mat', velvetGeo, matVelvet));
  velvetMesh.position.set(0, L.trayFloorY + velvetH * 0.5 - 0.001 * S, 0);
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Front Brass Nameplate & Optical Scale Decal
  const plateW = Math.min(L.baseW * 0.46, 0.24 * S);
  const plateH = L.baseH * 0.52;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.016 * S, 0.004 * S, 1, 2.4));
  const plateMesh = markNamedPart(makeMesh('front_nameplate', plateGeo, matBrass));
  plateMesh.position.set(0, L.baseBottomY + L.baseH * 0.5, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_optic_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DF99';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTIC 4X · MM', w * 0.5, h * 0.38, w - 28);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 12; i++) {
      const x = 22 + (i / 12) * (w - 44);
      const tickH = i % 3 === 0 ? 14 : 8;
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 10);
      ctx2d.lineTo(x, h - 10 - tickH);
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('front_scale_decal', plateMesh, matScaleDecal, [plateW * 0.88, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Rear Counterweight & Power Switch (back_34 detail)
  const counterW = L.hingeHalfW * 2.25;
  const counterH = L.baseH * 0.68;
  const counterD = 0.044 * S;
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(counterW, counterH, counterD, 0.008 * S, 1, 2.4));
  const counterMesh = markNamedPart(makeMesh('rear_counterweight', counterGeo, matIron));
  counterMesh.position.set(0, L.baseBottomY + L.baseH * 0.48, -L.baseD * 0.5 - counterD * 0.36);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.011 * S, 0.016 * S],
    [0.013 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const rearSwitch = makeMesh('rear_power_dial', dialGeo, matBrass);
  rearSwitch.rotation.x = -Math.PI * 0.5;
  rearSwitch.position.set(counterW * 0.34, L.baseBottomY + L.baseH * 0.52, -L.baseD * 0.5 - counterD * 0.72);
  animGroup.add(rearSwitch);
  dialGeo.dispose();

  // 2. Optional Displayed Foil Game Card, Brass Clips & Side Pocket Loupe
  if (hasCardAndClips) {
    const cardW = L.trayInnerW * 0.58;
    const cardD = L.trayInnerD * 0.76;
    const cardH = 0.006 * S;
    const cardTopY = L.trayFloorY + velvetH + cardH;

    const cardGeo = makeRoundedBox(cardW, cardH, cardD, 0.002 * S, 1, 2.0);
    const cardMesh = markNamedPart(makeMesh('displayed_game_card', cardGeo, matCardBody));
    cardMesh.position.set(-0.018 * S, L.trayFloorY + velvetH + cardH * 0.5 - 0.001 * S, 0.008 * S);
    cardMesh.rotation.y = 0.045;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const matCardDecal = makeCanvasDecal('mat_game_card_face', (ctx2d, w, h) => {
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#1D2942');
      grad.addColorStop(0.5, '#2E436E');
      grad.addColorStop(1, '#192238');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(16, 16, w - 32, h - 32);
      ctx2d.strokeStyle = '#7ED6DF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(30, 30, w - 60, h - 60);
      // Central crystal diamond emblem
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.72, h * 0.46);
      ctx2d.lineTo(w * 0.5, h * 0.70);
      ctx2d.lineTo(w * 0.28, h * 0.46);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.30);
      ctx2d.lineTo(w * 0.62, h * 0.46);
      ctx2d.lineTo(w * 0.5, h * 0.62);
      ctx2d.lineTo(w * 0.38, h * 0.46);
      ctx2d.closePath();
      ctx2d.fill();
      // Header & footer banners
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARCANA IX', w * 0.5, h * 0.13, w - 90);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('ATK 8 · DEF 6', w * 0.5, h * 0.83, w - 90);
      // Corner pips
      ctx2d.fillStyle = '#FF3B6B';
      ctx2d.beginPath();
      ctx2d.arc(62, 62, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.beginPath();
      ctx2d.arc(w - 62, h - 62, 18, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 384,
      roughness: 0.36,
      metalness: 0.14,
      dayEmissive: '#334466',
      dayEmissiveIntensity: 0.04,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 0.22
    });
    mountSurfaceDecal('card_face_decal', cardMesh, matCardDecal, [cardW * 0.92, cardD * 0.92], {
      face: '+y',
      surfaceOffset: 0.0022 * S,
      parent: animGroup
    });

    // Twin Spring Brass Card Clips anchored in inner rim
    const screwGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.011 * S, 0.008 * S],
      [0.006 * S, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(10, 8));
    for (const [ci, sx] of [[1, -1], [2, 1]]) {
      const anchorX = sx * (L.trayInnerW * 0.5 + 0.006 * S);
      const tipX = sx * (cardW * 0.44) - 0.018 * S;
      const clipZ = (sx > 0 ? -0.04 : 0.05) * S;
      const clipGeo = makeTaperedTube([
        [anchorX, L.baseTopY - 0.006 * S, clipZ],
        [sx * (L.trayInnerW * 0.45), L.baseTopY + 0.006 * S, clipZ],
        [tipX + sx * 0.03 * S, cardTopY + 0.010 * S, clipZ],
        [tipX, cardTopY + 0.002 * S, clipZ]
      ], [0.009 * S, 0.008 * S, 0.007 * S, 0.006 * S], 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
      const clipMesh = makeMesh(`card_spring_clip_${ci}`, clipGeo, matBrass);
      animGroup.add(clipMesh);
      clipGeo.dispose();

      const screw = makeMesh(`card_clip_screw_${ci}`, screwGeo, matBrass);
      screw.position.set(sx * (L.trayInnerW * 0.5 + 0.014 * S), L.baseTopY - 0.002 * S, clipZ);
      animGroup.add(screw);
    }
    screwGeo.dispose();

    // Compact Side Pocket Loupe resting on right plinth ledge (hero asymmetry)
    const loupeX = L.trayInnerW * 0.5 - L.rLoupe * 0.85;
    const loupeZ = L.trayInnerD * 0.5 - L.rLoupe * 0.95;
    const loupeH = 0.022 * S;
    const loupeRingPts = [];
    const loupeHolePts = [];
    const lSegs = lodSeg(18, 12);
    for (let i = 0; i < lSegs; i++) {
      const a = (i / lSegs) * Math.PI * 2;
      loupeRingPts.push([Math.cos(a) * L.rLoupe, Math.sin(a) * L.rLoupe]);
      loupeHolePts.push([Math.cos(a) * L.rLoupe * 0.68, Math.sin(a) * L.rLoupe * 0.68]);
    }
    const loupeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(loupeRingPts, loupeH, 0.003 * S, {
      axis: 'y', holes: [loupeHolePts], bevelSegments: 1
    }));
    const loupeBody = markNamedPart(makeMesh('side_pocket_loupe', loupeBodyGeo, matBrass));
    loupeBody.position.set(loupeX, L.trayFloorY + velvetH + loupeH * 0.5 - 0.001 * S, loupeZ);
    animGroup.add(loupeBody);
    loupeBodyGeo.dispose();

    const loupeLensGeo = makeLatheProfile([
      [0, -0.005 * S],
      [L.rLoupe * 0.52, -0.003 * S],
      [L.rLoupe * 0.74, 0],
      [L.rLoupe * 0.52, 0.005 * S],
      [0, 0.007 * S]
    ], lodSeg(16, 10));
    const loupeLens = makeMesh('side_loupe_glass', loupeLensGeo, matGlass, false);
    loupeLens.position.set(loupeX, L.trayFloorY + velvetH + loupeH * 0.58, loupeZ);
    animGroup.add(loupeLens);
    loupeLensGeo.dispose();
  }

  // 3. Rear Hinge Clevis Ears, Pin & Side Tension Lever
  const earShape = [
    [-0.028 * S, -0.016 * S],
    [0.028 * S, -0.016 * S],
    [0.022 * S, 0.056 * S],
    [0, 0.068 * S],
    [-0.022 * S, 0.056 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earShape, 0.022 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const [ei, sx] of [[1, -1], [2, 1]]) {
    const ear = makeMesh(`hinge_clevis_ear_${ei}`, earGeo, matBrass);
    ear.position.set(sx * L.hingeHalfW, L.baseTopY, L.hingeZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinLen = L.hingeHalfW * 2 + 0.052 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [L.rPin * 1.45, -pinLen * 0.5],
    [L.rPin * 1.45, -pinLen * 0.5 + 0.014 * S],
    [L.rPin, -pinLen * 0.5 + 0.014 * S],
    [L.rPin, pinLen * 0.5 - 0.014 * S],
    [L.rPin * 1.45, pinLen * 0.5 - 0.014 * S],
    [L.rPin * 1.45, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], lodSeg(14, 10));
  const pinMesh = markNamedPart(makeMesh('hinge_axle_pin', pinGeo, matIron));
  pinMesh.rotation.z = -Math.PI * 0.5;
  pinMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // Interactive Tension Lever on Left Clevis Ear
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.hingeHalfW + 0.028 * S), L.hingeY, L.hingeZ], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [-0.012 * S, 0.016 * S, 0.036 * S],
    [-0.016 * S, 0.028 * S, 0.082 * S]
  ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 8);
  const leverArm = makeMesh('tension_lever_arm', leverArmGeo, matBrass);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = markNamedPart(makeMesh('tension_lever_knob', new THREE.SphereGeometry(0.018 * S, 12, 10), matKnob));
  leverKnob.position.set(-0.016 * S, 0.028 * S, 0.086 * S);
  leverPivot.add(leverKnob);

  // 4. Hinged Articulated Magnifying Lens Arm (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const armSpanX = L.hingeHalfW * 0.62;
  const bezelAttachZ = L.lensZLocal - L.rLensOuter + 0.014 * S;
  const strutLiftY = L.lensHoverY;

  for (const [si, sx] of [[1, -1], [2, 1]]) {
    const strutGeo = makeTaperedTube([
      [sx * armSpanX, 0, 0],
      [sx * armSpanX, strutLiftY * 0.72, bezelAttachZ * 0.25],
      [sx * (armSpanX * 0.56), strutLiftY + 0.012 * S, bezelAttachZ * 0.68],
      [sx * (L.rLensOuter * 0.26), strutLiftY, bezelAttachZ]
    ], [0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S], lodSeg(16, 10), lodSeg(10, 8));
    const strutMesh = makeMesh(`lens_arm_strut_${si}`, strutGeo, matBrass);
    lidOffset.add(strutMesh);
    strutGeo.dispose();
  }

  makeStrutBetween(
    'lens_arm_crossbar',
    [-armSpanX, strutLiftY * 0.72, bezelAttachZ * 0.25],
    [armSpanX, strutLiftY * 0.72, bezelAttachZ * 0.25],
    0.009 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 10, parent: lidOffset }
  );

  // Knurled Focus Collar joining struts to lens bezel
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.014 * S],
    [0.019 * S, 0.022 * S],
    [0.024 * S, 0.032 * S],
    [0.018 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(14, 10));
  const collarMesh = markNamedPart(makeMesh('lens_focus_collar', collarGeo, matIron));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, strutLiftY, bezelAttachZ - 0.034 * S);
  lidOffset.add(collarMesh);
  collarGeo.dispose();

  // Sculpted Hollow Circular Brass Lens Bezel
  const bezelH = 0.034 * S;
  const bSegs = lodSeg(32, 20);
  const outerRingPts = [];
  const innerHolePts = [];
  for (let i = 0; i < bSegs; i++) {
    const a = (i / bSegs) * Math.PI * 2;
    outerRingPts.push([Math.cos(a) * L.rLensOuter, Math.sin(a) * L.rLensOuter]);
    innerHolePts.push([Math.cos(a) * L.rLensInner, Math.sin(a) * L.rLensInner]);
  }
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, bezelH, 0.006 * S, {
    axis: 'y', holes: [innerHolePts], bevelSegments: 2
  }));
  const bezelMesh = markNamedPart(makeMesh('magnifier_lens_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, strutLiftY, L.lensZLocal);
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  // Illuminated Underside Optical Inspection Ring (nightMode glow)
  const ledRingGeo = new THREE.TorusGeometry(L.rLensInner + 0.007 * S, 0.0065 * S, 8, lodSeg(28, 18));
  const ledRing = markNamedPart(makeMesh('lens_inspection_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, strutLiftY - bezelH * 0.48, L.lensZLocal);
  lidOffset.add(ledRing);
  ledRingGeo.dispose();

  // Biconvex Crystal Magnifying Lens (Watertight Lathe)
  const lensThickHalf = 0.022 * S;
  const lensGeo = makeLatheProfile([
    [0, -lensThickHalf],
    [L.rLens * 0.42, -lensThickHalf * 0.86],
    [L.rLens * 0.78, -lensThickHalf * 0.45],
    [L.rLens, 0],
    [L.rLens * 0.78, lensThickHalf * 0.45],
    [L.rLens * 0.42, lensThickHalf * 0.86],
    [0, lensThickHalf]
  ], lodSeg(28, 18));
  const lensMesh = markNamedPart(makeMesh('magnifier_lens_glass', lensGeo, matGlass, false));
  lensMesh.position.set(0, strutLiftY, L.lensZLocal);
  lidOffset.add(lensMesh);
  lensGeo.dispose();

  // 4 Retaining Clamps around Bezel Perimeter + Front Lift Tab with Indicator Gem
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, bezelH + 0.010 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cl = makeMesh(`bezel_clamp_${i + 1}`, clampGeo, matIron);
    cl.position.set(
      Math.cos(ang) * (L.rLensOuter - 0.003 * S),
      strutLiftY,
      L.lensZLocal + Math.sin(ang) * (L.rLensOuter - 0.003 * S)
    );
    cl.rotation.y = -ang;
    lidOffset.add(cl);
  }
  clampGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.030 * S, -0.012 * S],
    [0.030 * S, -0.012 * S],
    [0.022 * S, 0.034 * S],
    [-0.022 * S, 0.034 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const liftTab = markNamedPart(makeMesh('lens_front_lift_tab', tabGeo, matBrass));
  liftTab.position.set(0, strutLiftY, L.lensZLocal + L.rLensOuter + 0.006 * S);
  lidOffset.add(liftTab);
  tabGeo.dispose();

  const tabGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const tabGem = makeMesh('lens_tab_indicator_gem', tabGemGeo, matGlow, false);
  tabGem.position.set(0, strutLiftY + 0.014 * S, L.lensZLocal + L.rLensOuter + 0.018 * S);
  lidOffset.add(tabGem);
  tabGemGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + velvetH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, strutLiftY + bezelH * 0.5 + 0.008 * S, L.lensZLocal], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayInnerW * 0.5 - L.rLoupe * 0.85, L.trayFloorY + velvetH + 0.006 * S, L.trayInnerD * 0.5 - L.rLoupe * 0.95], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_magnifier_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bezelMesh, {
    name: 'col_magnifier_lens_arm',
    type: 'box',
    parentNode: lidOffset,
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