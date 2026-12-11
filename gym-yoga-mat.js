// Asset: gym_yoga_mat | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Vinyl Chibi Studio Fitness

export const meta = {
  id: 'gym_yoga_mat',
  name: 'Gym Yoga Mat',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'fitness_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'yoga', 'mat', 'wellness', 'studio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the yoga mat traction surface for props, blocks, or status rings',
    slot_1: 'Top of the yoga bolster pillow for resting towels or small studio pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_zen',
      options: ['sage_zen', 'coral_studio', 'midnight_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 1.76,
      min: 1.50,
      max: 2.00,
      step: 0.06
    },
    hasAccessoryKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCarryStrap: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sage Zen Studio Set',
      values: { colorway: 'sage_zen', accentColor: '', matLength: 1.76, hasAccessoryKit: true, hasCarryStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coral Mat',
      values: { colorway: 'coral_studio', accentColor: '', matLength: 1.50, hasAccessoryKit: false, hasCarryStrap: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro XL Midnight Station',
      values: { colorway: 'midnight_pro', accentColor: '', matLength: 2.00, hasAccessoryKit: true, hasCarryStrap: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Glow Session',
      values: { colorway: 'midnight_pro', accentColor: '#00E5FF', matLength: 1.82, hasAccessoryKit: true, hasCarryStrap: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Travel Strap Coral Mat',
      values: { colorway: 'coral_studio', accentColor: '#FF9E2C', matLength: 1.68, hasAccessoryKit: false, hasCarryStrap: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_rack',
    'gym_adjustable_bench',
    'gym_foam_roller_set',
    'gym_water_cooler_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_zen', 'coral_studio', 'midnight_pro'], 'sage_zen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 1.50, 2.00, 1.76);
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, matLength, hasAccessoryKit, hasCarryStrap, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sage_zen:     { mat: '#4F8A72', base: '#2B3532', cloth: '#E8DFCF', accent: '#D4A24C', cork: '#C89B6E', metal: '#C4CED8', glow: '#5EEAD4' },
    coral_studio: { mat: '#D96B5A', base: '#3A2B2E', cloth: '#FFF4E6', accent: '#3B8C5A', cork: '#CFA376', metal: '#D4A24C', glow: '#FF9E2C' },
    midnight_pro: { mat: '#324B6E', base: '#1E242E', cloth: '#D5DCE6', accent: '#2F6FD6', cork: '#B88B5E', metal: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_zen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const matW = 0.66 * S;
  const matD = matLength * S;
  const baseH = 0.010 * S;
  const topH = 0.014 * S;
  const matH = baseH + topH;
  const rBolster = 0.088 * S;
  const bolsterLen = matW * 0.80;
  const bolsterZ = -matD * 0.5 + 0.17 * S;
  const rPuck = 0.062 * S;
  const puckH = 0.030 * S;
  const blockW = 0.22 * S;
  const blockH = 0.095 * S;
  const blockD = 0.14 * S;
  const rBottle = 0.042 * S;
  const bottleH = 0.25 * S;
  const rTowel = 0.052 * S;
  const towelLen = 0.28 * S;

  const L = strictLayout({
    S, matW, matD, baseH, topH, matH,
    rBolster, bolsterLen, bolsterZ,
    rPuck, puckH, blockW, blockH, blockD,
    rBottle, bottleH, rTowel, towelLen
  });

  const matTop = makeMat('mat_yoga_top', 'primary_surface', {
    color: pal.mat, roughness: 0.78, metalness: 0.02, microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matBase = makeMat('mat_yoga_base', 'secondary_trim', {
    color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_yoga_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_yoga_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.46, metalness: 0.06, microKind: 'cloth_fold'
  });
  const matCork = makeMat('mat_yoga_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matMetal = makeMat('mat_yoga_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_yoga_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_zen;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_yoga_top) matByName.mat_yoga_top.color.set(p.mat);
    if (matByName.mat_yoga_base) matByName.mat_yoga_base.color.set(p.base);
    if (matByName.mat_yoga_cloth) matByName.mat_yoga_cloth.color.set(p.cloth);
    if (matByName.mat_yoga_accent) matByName.mat_yoga_accent.color.set(p.accent);
    if (matByName.mat_yoga_cork) matByName.mat_yoga_cork.color.set(p.cork);
    if (matByName.mat_yoga_metal) matByName.mat_yoga_metal.color.set(p.metal);
    if (matByName.mat_yoga_glow) {
      matByName.mat_yoga_glow.color.set(g);
      setDayEmissive(matByName.mat_yoga_glow, g, 0.22);
      setNightEmissive(matByName.mat_yoga_glow, g, 1.45);
    }
  });

  // Primary: Dual-layer non-slip rubber underlay + cushioned TPE mat top
  const underlayGeo = makeRoundedBox(L.matW, L.baseH, L.matD, 0.005 * S, 2, 2.4);
  const underlayMesh = markNamedPart(makeMesh('mat_underlay_base', underlayGeo, matBase));
  underlayMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(underlayMesh);
  underlayGeo.dispose();

  const topGeo = makeRoundedBox(L.matW - 0.016 * S, L.topH + 0.003 * S, L.matD - 0.016 * S, 0.007 * S, 2, 2.35);
  const topMesh = markNamedPart(makeMesh('mat_cushion_top', topGeo, matTop));
  topMesh.position.set(0, L.baseH + L.topH * 0.5 - 0.0015 * S, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  // Alignment guide & lotus emblem decal on unobstructed +Y mat center
  const matAlignDecal = makeCanvasDecal('mat_yoga_align_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 248, 232, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5, h - 42);
    ctx2d.moveTo(42, h * 0.5);
    ctx2d.lineTo(w - 42, h * 0.5);
    ctx2d.moveTo(64, h * 0.22);
    ctx2d.lineTo(w - 64, h * 0.22);
    ctx2d.moveTo(64, h * 0.78);
    ctx2d.lineTo(w - 64, h * 0.78);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * 24, h * 0.5 + Math.sin(a) * 24, 20, 9, a, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(255, 248, 232, 0.85)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ALIGN · BREATHE', w * 0.5, h - 54, w - 96);
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });
  mountSurfaceDecal('mat_alignment_decal', topMesh, matAlignDecal, [L.matW * 0.80, L.matD * 0.62], {
    face: '+y',
    offsetUV: [0, -0.15 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Secondary: 4 corner anchor grip pads, 2 side stitched piping rails, 2 brass hanging grommets, front brand badge
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.008 * S, 0.068 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tab = makeMesh(`mat_corner_tab_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tabGeo, matBase);
      tab.position.set(sx * (L.matW * 0.5 - 0.044 * S), L.matH + 0.001 * S, sz * (L.matD * 0.5 - 0.044 * S));
      animGroup.add(tab);
    }
    const pipeGeo = makeTaperedTube(
      [[sx * (L.matW * 0.5 - 0.011 * S), L.matH - 0.002 * S, -L.matD * 0.44], [sx * (L.matW * 0.5 - 0.011 * S), L.matH - 0.002 * S, L.matD * 0.44]],
      0.0045 * S, 6, 8
    );
    animGroup.add(makeMesh(`mat_side_piping_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matAccent));
    pipeGeo.dispose();

    const gromGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 16);
    const grom = makeMesh(`mat_hanging_grommet_${sx > 0 ? 'l' : 'r'}`, gromGeo, matMetal);
    grom.rotation.x = Math.PI * 0.5;
    grom.position.set(sx * (L.matW * 0.24), L.matH + 0.0015 * S, -L.matD * 0.5 + 0.042 * S);
    animGroup.add(grom);
    gromGeo.dispose();
  }
  tabGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.006 * S, 0.028 * S, 0.003 * S, 1, 2.5));
  const brandBadge = makeMesh('mat_brand_badge', badgeGeo, matMetal);
  brandBadge.position.set(L.matW * 0.24, L.matH + 0.002 * S, L.matD * 0.5 - 0.045 * S);
  animGroup.add(brandBadge);
  badgeGeo.dispose();

  // Secondary: Plump Yoga Bolster Cushion resting on rear (-Z) head end
  const bolsterY = L.matH + L.rBolster - 0.006 * S;
  const halfBL = L.bolsterLen * 0.5;
  const bolsterGeo = makeLatheProfile([
    [0, -halfBL],
    [L.rBolster * 0.72, -halfBL],
    [L.rBolster * 0.96, -halfBL + 0.032 * S],
    [L.rBolster, -halfBL * 0.45],
    [L.rBolster * 1.02, 0],
    [L.rBolster, halfBL * 0.45],
    [L.rBolster * 0.96, halfBL - 0.032 * S],
    [L.rBolster * 0.72, halfBL],
    [0, halfBL]
  ], 18);
  const bolsterBody = markNamedPart(makeMesh('yoga_bolster_body', bolsterGeo, matCloth));
  bolsterBody.rotation.z = -Math.PI * 0.5;
  bolsterBody.position.set(0, bolsterY, L.bolsterZ);
  animGroup.add(bolsterBody);
  bolsterGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [L.rBolster * 0.64, 0], [L.rBolster * 0.60, 0.010 * S], [0, 0.012 * S]], 14);
  const pipeRingGeo = new THREE.TorusGeometry(L.rBolster * 0.88, 0.0065 * S, 8, 20);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`bolster_cap_${tag}`, capGeo, matAccent);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (halfBL - 0.002 * S), bolsterY, L.bolsterZ);
    animGroup.add(cap);

    const ring = makeMesh(`bolster_piping_${tag}`, pipeRingGeo, matAccent);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (halfBL - 0.022 * S), bolsterY, L.bolsterZ);
    animGroup.add(ring);

    const handlePts = [
      [sx * (halfBL - 0.006 * S), bolsterY - 0.036 * S, L.bolsterZ],
      [sx * (halfBL + 0.028 * S), bolsterY - 0.018 * S, L.bolsterZ],
      [sx * (halfBL + 0.028 * S), bolsterY + 0.018 * S, L.bolsterZ],
      [sx * (halfBL - 0.006 * S), bolsterY + 0.036 * S, L.bolsterZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 10, 8, { profile: 'strap', aspect: 0.45 });
    animGroup.add(makeMesh(`bolster_handle_${tag}`, handleGeo, matAccent));
    handleGeo.dispose();
  }
  capGeo.dispose();
  pipeRingGeo.dispose();

  const rearTagGeo = makeRoundedBox(0.064 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const rearTag = makeMesh('bolster_rear_label', rearTagGeo, matAccent);
  rearTag.position.set(0, bolsterY + 0.010 * S, L.bolsterZ - L.rBolster + 0.002 * S);
  animGroup.add(rearTag);
  rearTagGeo.dispose();

  // Secondary: Smart Studio Timer Puck (front-left floor, localized <= 10% nightEmissive)
  const puckX = -L.matW * 0.5 - 0.135 * S;
  const puckZ = L.matD * 0.5 - 0.24 * S;
  const puckGeo = makeLatheProfile([
    [0, 0],
    [L.rPuck * 0.96, 0],
    [L.rPuck, 0.008 * S],
    [L.rPuck * 0.96, L.puckH - 0.005 * S],
    [L.rPuck * 0.88, L.puckH],
    [0, L.puckH]
  ], 18);
  const puckMesh = markNamedPart(makeMesh('studio_timer_puck', puckGeo, matMetal));
  puckMesh.position.set(puckX, 0, puckZ);
  animGroup.add(puckMesh);
  puckGeo.dispose();

  const puckLedGeo = new THREE.TorusGeometry(L.rPuck * 0.94, 0.0045 * S, 8, 24);
  const puckLed = makeMesh('studio_timer_led_ring', puckLedGeo, matGlow, false);
  puckLed.rotation.x = Math.PI * 0.5;
  puckLed.position.set(puckX, L.puckH * 0.58, puckZ);
  animGroup.add(puckLed);
  puckLedGeo.dispose();

  const puckGlassGeo = makeLatheProfile([[0, 0], [L.rPuck * 0.82, 0], [L.rPuck * 0.80, 0.005 * S], [0, 0.007 * S]], 16);
  const puckGlass = makeMesh('studio_timer_glass', puckGlassGeo, matGlass, false);
  puckGlass.position.set(puckX, L.puckH + 0.001 * S, puckZ);
  animGroup.add(puckGlass);
  puckGlassGeo.dispose();

  const matTimerDial = makeCanvasDecal('mat_studio_timer_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5EEAD4';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, -Math.PI * 0.5, Math.PI * 0.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('15:00', w * 0.5, h * 0.56, w * 0.72);
    ctx2d.fillStyle = '#A8B8C8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FLOW', w * 0.5, h * 0.74, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.12, clipCircle: true });
  mountSurfaceDecal('studio_timer_dial', puckMesh, matTimerDial, [L.rPuck * 1.56, L.rPuck * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Optional Structure 1: Yoga Accessory Kit (2 Cork Blocks + Insulated Steel Bottle + Rolled Towel)
  if (hasAccessoryKit) {
    const blkX = -L.matW * 0.5 - 0.16 * S;
    const blkZ = -L.matD * 0.5 + 0.30 * S;
    const blockGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.016 * S, 2, 2.3);
    const blockBot = markNamedPart(makeMesh('yoga_cork_block_bot', blockGeo, matCork));
    blockBot.position.set(blkX, L.blockH * 0.5, blkZ);
    blockBot.rotation.y = 0.06;
    const blockTop = markNamedPart(makeMesh('yoga_cork_block_top', blockGeo, matCork));
    blockTop.position.set(blkX + 0.008 * S, L.blockH * 1.5 - 0.002 * S, blkZ - 0.006 * S);
    blockTop.rotation.y = -0.14;
    animGroup.add(blockBot, blockTop);
    blockGeo.dispose();

    const botX = L.matW * 0.5 + 0.135 * S;
    const botZ = L.matD * 0.5 - 0.22 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 0.90, 0],
      [L.rBottle, 0.016 * S],
      [L.rBottle, L.bottleH * 0.72],
      [L.rBottle * 0.66, L.bottleH * 0.84],
      [L.rBottle * 0.66, L.bottleH * 0.90],
      [0, L.bottleH * 0.90]
    ], 16);
    const bottleMesh = markNamedPart(makeMesh('gym_water_bottle', bottleGeo, matMetal));
    bottleMesh.position.set(botX, 0, botZ);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const sleeveGeo = makeLatheProfile([
      [L.rBottle + 0.002 * S, L.bottleH * 0.18],
      [L.rBottle + 0.004 * S, L.bottleH * 0.20],
      [L.rBottle + 0.004 * S, L.bottleH * 0.56],
      [L.rBottle + 0.002 * S, L.bottleH * 0.58]
    ], 16);
    const sleeve = makeMesh('gym_bottle_sleeve', sleeveGeo, matBase);
    sleeve.position.set(botX, 0, botZ);
    animGroup.add(sleeve);
    sleeveGeo.dispose();

    const capBGeo = makeLatheProfile([
      [0, L.bottleH * 0.88],
      [L.rBottle * 0.72, L.bottleH * 0.88],
      [L.rBottle * 0.72, L.bottleH],
      [L.rBottle * 0.60, L.bottleH + 0.008 * S],
      [0, L.bottleH + 0.008 * S]
    ], 14);
    const bottleCap = makeMesh('gym_bottle_cap', capBGeo, matBase);
    bottleCap.position.set(botX, 0, botZ);
    animGroup.add(bottleCap);
    capBGeo.dispose();

    const bottleLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 14);
    const bottleLoop = makeMesh('gym_bottle_loop', bottleLoopGeo, matAccent);
    bottleLoop.position.set(botX, L.bottleH + 0.018 * S, botZ);
    animGroup.add(bottleLoop);
    bottleLoopGeo.dispose();

    const bottleLedGeo = new THREE.TorusGeometry(L.rBottle * 0.71, 0.0032 * S, 8, 18);
    const bottleLed = makeMesh('gym_bottle_led_ring', bottleLedGeo, matGlow, false);
    bottleLed.rotation.x = Math.PI * 0.5;
    bottleLed.position.set(botX, L.bottleH * 0.885, botZ);
    animGroup.add(bottleLed);
    bottleLedGeo.dispose();

    // Rolled Microfiber Gym Towel beside rear-right edge
    const twX = L.matW * 0.5 + 0.145 * S;
    const twZ = -L.matD * 0.5 + 0.32 * S;
    const halfTL = L.towelLen * 0.5;
    const towelGeo = makeLatheProfile([
      [0, -halfTL],
      [L.rTowel * 0.88, -halfTL],
      [L.rTowel, -halfTL + 0.018 * S],
      [L.rTowel * 1.03, 0],
      [L.rTowel, halfTL - 0.018 * S],
      [L.rTowel * 0.88, halfTL],
      [0, halfTL]
    ], 16);
    const towelMesh = markNamedPart(makeMesh('gym_rolled_towel', towelGeo, matCloth));
    towelMesh.rotation.x = Math.PI * 0.5;
    towelMesh.rotation.z = 0.08;
    towelMesh.position.set(twX, L.rTowel, twZ);
    animGroup.add(towelMesh);
    towelGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(L.rTowel * 1.02, 0.006 * S, 8, 18);
    const towelTie = makeMesh('gym_towel_tie', tieGeo, matAccent);
    towelTie.position.set(twX, L.rTowel, twZ);
    towelTie.rotation.y = -0.08;
    animGroup.add(towelTie);
    tieGeo.dispose();
  }

  // Optional Structure 2: Coiled Nylon Carry Strap + Anodized D-Rings & Buckle
  if (hasCarryStrap) {
    const stX = L.matW * 0.5 + 0.145 * S;
    const stZ = 0.06 * S;
    const strapPts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      strapPts.push([stX + Math.cos(a) * 0.078 * S, 0.014 * S, stZ + Math.sin(a) * 0.135 * S]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    const strapMesh = markNamedPart(makeMesh('yoga_carry_strap', strapGeo, matAccent));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 14);
    for (const [idx, dz] of [[1, -0.115 * S], [2, 0.115 * S]]) {
      const dRing = makeMesh(`carry_strap_ring_${idx}`, dRingGeo, matMetal);
      dRing.rotation.x = Math.PI * 0.5;
      dRing.position.set(stX, 0.018 * S, stZ + dz);
      animGroup.add(dRing);
    }
    dRingGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5));
    const buckle = makeMesh('carry_strap_buckle', buckleGeo, matMetal);
    buckle.position.set(stX + 0.076 * S, 0.016 * S, stZ);
    animGroup.add(buckle);
    buckleGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.matH, 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, bolsterY + L.rBolster, L.bolsterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([underlayMesh, topMesh], {
    name: 'col_yoga_mat_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bolsterBody, {
    name: 'col_yoga_bolster',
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