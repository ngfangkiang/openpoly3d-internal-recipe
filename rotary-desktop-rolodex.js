// Asset: rotary_desktop_rolodex | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lid_pivot + rotor_pivot)
// Mid-century rotary desktop card file with knurled knobs, tabbed cards, and hinged acrylic dust cover

export const meta = {
  id: 'rotary_desktop_rolodex',
  name: 'Rotary Desktop Rolodex',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'rotary_spindle', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'desk', 'rolodex', 'rotary', 'contacts', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Card drum bay center for index cards, memo slips, or status signifiers',
    top_stack: 'Top crown of the closed acrylic dust cover for small desk trinkets',
    slot_1: 'Front apron tray slot for pens, paperclips, or small stationery props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midcentury_olive',
      options: ['midcentury_olive', 'executive_walnut', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.38,
      step: 0.02
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mid-Century Olive Rolodex',
      values: { colorway: 'midcentury_olive', accentColor: '', drumWidth: 0.28, hasPenTray: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Closed File',
      values: { colorway: 'retro_cream', accentColor: '', drumWidth: 0.22, hasPenTray: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Executive Walnut Wide File',
      values: { colorway: 'executive_walnut', accentColor: '', drumWidth: 0.38, hasPenTray: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Desk Index',
      values: { colorway: 'midcentury_olive', accentColor: '#FF9E2C', drumWidth: 0.30, hasPenTray: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Wide Directory',
      values: { colorway: 'executive_walnut', accentColor: '#00E5FF', drumWidth: 0.34, hasPenTray: false, openAmount: 0.20, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'brass_bankers_desk_lamp',
    'mechanical_desk_calculator',
    'retro_cassette_dictaphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midcentury_olive', 'executive_walnut', 'retro_cream'], 'midcentury_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.22, 0.38, 0.28);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, hasPenTray, openAmount, nightMode, scale: scaleVal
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
    midcentury_olive: {
      body: '#4F6452', trim: '#2B3036', brass: '#D4A24C', chrome: '#C2CCD6',
      card: '#F7F0DC', tabA: '#D95B43', tabB: '#2F6FD6', glass: '#A7C6D4', glow: '#FF9E2C'
    },
    executive_walnut: {
      body: '#6E4726', trim: '#262322', brass: '#E0B254', chrome: '#B8C4D0',
      card: '#FBF4E4', tabA: '#C93B4B', tabB: '#3B8C5A', glass: '#B5C5CE', glow: '#FF9E2C'
    },
    retro_cream: {
      body: '#E3DAC6', trim: '#3D4249', brass: '#CFA04E', chrome: '#C7D1DB',
      card: '#FFFDF7', tabA: '#E07A3F', tabB: '#3B82A6', glass: '#9FC9DC', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.midcentury_olive;
  const glowHex = resolveHex(accentColor, pal.glow);
  const tabAHex = resolveHex(accentColor, pal.tabA);

  const S = scaleVal;
  const drumW = drumWidth * S;
  const cheekThick = 0.024 * S;
  const baseW = drumW + 0.096 * S;
  const baseD = 0.292 * S;
  const footH = 0.014 * S;
  const baseH = 0.064 * S;
  const baseTopY = footH + baseH;
  const wellDepth = 0.046 * S;
  const wellFloorY = baseTopY - wellDepth;
  const rHub = 0.020 * S;
  const cardLen = 0.068 * S;
  const tabProtrude = 0.011 * S;
  const rCardOuter = rHub + cardLen;
  const rCardMax = rCardOuter + tabProtrude;
  const axleY = wellFloorY + rCardMax + 0.014 * S;
  const axleZ = -0.012 * S;
  const cheekTopY = axleY + 0.018 * S;
  const cheekH = cheekTopY - baseTopY;
  const cheekX = drumW * 0.5 + cheekThick * 0.5 + 0.010 * S;
  const lidHingeY = cheekTopY;
  const lidHingeZ = -0.126 * S;
  const lidW = drumW + 0.018 * S;
  const lidD = 0.232 * S;
  const lidH = 0.038 * S;
  const lidArchH = 0.072 * S;
  const lidWallThick = 0.009 * S;
  const rKnob = 0.031 * S;
  const knobLen = 0.030 * S;
  const rAxle = 0.0085 * S;
  const rFoot = 0.022 * S;
  const cardCount = 20;

  const L = strictLayout({
    S, drumW, cheekThick, baseW, baseD, footH, baseH, baseTopY, wellDepth, wellFloorY,
    rHub, cardLen, tabProtrude, rCardOuter, rCardMax, axleY, axleZ,
    cheekTopY, cheekH, cheekX, lidHingeY, lidHingeZ, lidW, lidD, lidH, lidArchH, lidWallThick,
    rKnob, knobLen, rAxle, rFoot, cardCount
  });

  const bodyMicro = colorway === 'executive_walnut' ? 'wood' : 'panel_lines';
  const bodyRough = colorway === 'executive_walnut' ? 0.68 : 0.44;
  const matBody = makeMat('mat_rolodex_body', colorway === 'executive_walnut' ? 'wood_natural' : 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: colorway === 'executive_walnut' ? 0.03 : 0.08,
    microTexture: true, microKind: bodyMicro, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rolodex_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matChrome = makeMat('mat_rolodex_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rolodex_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_rolodex_card', 'cloth_accent', {
    color: pal.card, roughness: 0.88, metalness: 0.0
  });
  const matTabA = makeMat('mat_rolodex_tab_a', 'cloth_accent', {
    color: tabAHex, roughness: 0.66, metalness: 0.02
  });
  const matTabB = makeMat('mat_rolodex_tab_b', 'cloth_accent', {
    color: pal.tabB, roughness: 0.66, metalness: 0.02
  });
  const matGlass = makeMat('mat_rolodex_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rolodex_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midcentury_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    const tAHex = rHex(applied.accentColor, p.tabA);
    if (matByName.mat_rolodex_body) matByName.mat_rolodex_body.color.set(p.body);
    if (matByName.mat_rolodex_trim) matByName.mat_rolodex_trim.color.set(p.trim);
    if (matByName.mat_rolodex_chrome) matByName.mat_rolodex_chrome.color.set(p.chrome);
    if (matByName.mat_rolodex_brass) matByName.mat_rolodex_brass.color.set(p.brass);
    if (matByName.mat_rolodex_card) matByName.mat_rolodex_card.color.set(p.card);
    if (matByName.mat_rolodex_tab_a) matByName.mat_rolodex_tab_a.color.set(tAHex);
    if (matByName.mat_rolodex_tab_b) matByName.mat_rolodex_tab_b.color.set(p.tabB);
    if (matByName.mat_rolodex_glass) matByName.mat_rolodex_glass.color.set(p.glass);
    if (matByName.mat_rolodex_glow) {
      matByName.mat_rolodex_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rolodex_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_rolodex_glow, gHex, 1.40);
    }
  });

  // 1. Weighted Base & Non-Slip Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, 0.030 * S, L.wellDepth, 0.011 * S, { upAxis: '+y' }
  ));
  const baseMesh = markNamedPart(makeMesh('rolodex_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rolodex_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Side Cradle Cheeks, Bearing Bosses & Rivets
  const cheekPts = [
    [-0.128 * S, -0.012 * S],
    [0.106 * S, -0.012 * S],
    [0.098 * S, L.cheekH * 0.72],
    [0.052 * S, L.cheekH],
    [-0.076 * S, L.cheekH],
    [-0.122 * S, L.cheekH * 0.78]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const bossGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.010 * S],
    [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 16);
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`rolodex_cheek_${tag}`, cheekGeo, matBody));
    cheek.position.set(sx * L.cheekX, L.baseTopY, 0);
    animGroup.add(cheek);

    const boss = makeMesh(`rolodex_bearing_boss_${tag}`, bossGeo, matChrome);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.cheekX + L.cheekThick * 0.45), L.axleY, L.axleZ);
    animGroup.add(boss);

    for (const [rTag, rz] of [['f', 0.072 * S], ['b', -0.092 * S]]) {
      const rivet = makeMesh(`rolodex_cheek_rivet_${tag}_${rTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.001 * S), L.baseTopY + L.cheekH * 0.34, rz);
      animGroup.add(rivet);
    }
  }
  cheekGeo.dispose();
  bossGeo.dispose();
  rivetGeo.dispose();

  // 3. Front Nameplate, Pilot Jewel Indicator & Rear Spec Plate + Hinge Knuckles
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.5));
  const badgeMesh = markNamedPart(makeMesh('rolodex_front_badge', badgeGeo, matBrass));
  badgeMesh.position.set(0, L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_rolodex_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24221F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7E7C0';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROLODEX', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('rolodex_front_badge_decal', badgeMesh, matBadgeDecal, [0.104 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.007 * S], [0.0075 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const jewelBezel = makeMesh('rolodex_pilot_bezel', jewelBezelGeo, matBrass);
  jewelBezel.rotation.x = Math.PI * 0.5;
  jewelBezel.position.set(L.baseW * 0.34, L.footH + L.baseH * 0.52, L.baseD * 0.5 - 0.001 * S);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const pilotJewel = markNamedPart(makeMesh('rolodex_pilot_jewel', new THREE.SphereGeometry(0.0062 * S, 10, 8), matGlow, false));
  pilotJewel.position.set(L.baseW * 0.34, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.0075 * S);
  animGroup.add(pilotJewel);

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.034 * S, 0.010 * S, 0.003 * S, 2, 2.5));
  const rearPlate = markNamedPart(makeMesh('rolodex_rear_spec_plate', rearPlateGeo, matChrome));
  rearPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rolodex_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3036';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL RX-500', w * 0.5, h * 0.42, w - 20);
    ctx2d.font = '14px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('ROTARY INDEX • PAT. 62', w * 0.5, h * 0.72, w - 20);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.30 });
  mountSurfaceDecal('rolodex_rear_spec_decal', rearPlate, matSpecDecal, [0.098 * S, 0.028 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.0085 * S, -0.018 * S], [0.0085 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const [hTag, hx] of [['l', L.lidW * 0.32], ['r', -L.lidW * 0.32]]) {
    const knuckle = makeMesh(`rolodex_hinge_knuckle_${hTag}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 4. Optional Front Pen Tray & Vintage Brass Ballpoint Pen (Structure Knob)
  if (hasPenTray) {
    const trayW = L.drumW * 0.86;
    const trayD = 0.036 * S;
    const trayH = 0.016 * S;
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      trayW, trayH, trayD, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('rolodex_pen_tray', trayGeo, matTrim));
    trayMesh.position.set(0, L.baseTopY + trayH * 0.30, L.baseD * 0.5 - trayD * 0.55);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const penLen = trayW * 0.82;
    const rPen = 0.0052 * S;
    const penBarrelGeo = makeLatheProfile([
      [0, -penLen * 0.5], [rPen * 0.72, -penLen * 0.48], [rPen, -penLen * 0.38],
      [rPen, penLen * 0.34], [rPen * 0.55, penLen * 0.46], [0, penLen * 0.5]
    ], 12);
    const penBarrel = markNamedPart(makeMesh('rolodex_desk_pen', penBarrelGeo, matBrass));
    penBarrel.rotation.z = -Math.PI * 0.5;
    penBarrel.position.set(-0.006 * S, L.baseTopY + trayH * 0.30 + rPen * 0.95, L.baseD * 0.5 - trayD * 0.55);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penBandGeo = makeLatheProfile([
      [0, -0.012 * S], [rPen * 1.12, -0.012 * S], [rPen * 1.12, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const penBand = makeMesh('rolodex_pen_grip_ring', penBandGeo, matChrome);
    penBand.rotation.z = -Math.PI * 0.5;
    penBand.position.set(0.010 * S, L.baseTopY + trayH * 0.30 + rPen * 0.95, L.baseD * 0.5 - trayD * 0.55);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const clipGeo = makeRoundedBox(0.032 * S, 0.003 * S, 0.0035 * S, 0.001 * S, 1, 2.4);
    const penClip = makeMesh('rolodex_pen_clip', clipGeo, matChrome);
    penClip.position.set(-penLen * 0.24, L.baseTopY + trayH * 0.30 + rPen * 2.05, L.baseD * 0.5 - trayD * 0.55);
    animGroup.add(penClip);
    clipGeo.dispose();
  }

  // 5. Rotary Card Drum & Knurled Side Knobs (rotor_pivot centered on axle)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'rotary_spindle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

  const axleSpan = (L.cheekX + L.cheekThick * 0.5 + L.knobLen * 0.45) * 2;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan * 0.5], [L.rAxle, -axleSpan * 0.5], [L.rAxle, axleSpan * 0.5], [0, axleSpan * 0.5]
  ], 14);
  const axleMesh = markNamedPart(makeMesh('rolodex_axle_shaft', axleGeo, matChrome));
  axleMesh.rotation.z = -Math.PI * 0.5;
  rotorOffset.add(axleMesh);
  axleGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -L.drumW * 0.49], [L.rHub, -L.drumW * 0.49], [L.rHub, L.drumW * 0.49], [0, L.drumW * 0.49]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('rolodex_drum_hub', hubGeo, matTrim));
  hubMesh.rotation.z = -Math.PI * 0.5;
  rotorOffset.add(hubMesh);
  hubGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rHub * 1.48, -0.004 * S], [L.rHub * 1.48, 0.004 * S], [0, 0.004 * S]
  ], 18);
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`rolodex_hub_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
    flange.rotation.z = -Math.PI * 0.5;
    flange.position.set(sx * (L.drumW * 0.48), 0, 0);
    rotorOffset.add(flange);
  }
  flangeGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.72, 0], [L.rKnob, 0.005 * S],
    [L.rKnob * 0.96, L.knobLen * 0.45], [L.rKnob, L.knobLen * 0.55],
    [L.rKnob * 0.94, L.knobLen * 0.88], [L.rKnob * 0.75, L.knobLen], [0, L.knobLen]
  ], 18);
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.56, 0], [L.rKnob * 0.52, 0.004 * S], [0, 0.004 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knobBaseX = sx * (L.cheekX + L.cheekThick * 0.5 + 0.005 * S);
    const knob = markNamedPart(makeMesh(`rolodex_knob_${tag}`, knobGeo, matTrim));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(knobBaseX, 0, 0);
    rotorOffset.add(knob);

    const cap = makeMesh(`rolodex_knob_cap_${tag}`, knobCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(knobBaseX + sx * (L.knobLen - 0.001 * S), 0, 0);
    rotorOffset.add(cap);
  }
  knobGeo.dispose();
  knobCapGeo.dispose();

  // Radial Contact Cards + Staggered Color-Coded Alphabetical Divider Tabs
  const cardW = L.drumW * 0.92;
  const cardThick = 0.0028 * S;
  const cardGeo = makeRoundedBox(cardW, L.cardLen, cardThick, 0.0012 * S, 1, 2.2);
  const tabW = cardW * 0.19;
  const tabGeo = makeRoundedBox(tabW, L.tabProtrude + 0.006 * S, cardThick * 1.15, 0.0012 * S, 1, 2.2);

  let heroCardMesh = null;
  const heroCardIdx = 2; // Positioned at ~+36 deg forward-upward for clear front_34 & top_down readability
  let tabCounter = 0;

  for (let i = 0; i < L.cardCount; i++) {
    const ang = (i / L.cardCount) * Math.PI * 2;
    const isDivider = (i % 4 === 0);
    const cMat = isDivider ? (tabCounter % 2 === 0 ? matTabA : matTabB) : matCard;
    const cardMesh = makeMesh(`rolodex_card_${i + 1}`, cardGeo, cMat);
    const midR = L.rHub + L.cardLen * 0.5 - 0.004 * S;
    cardMesh.position.set(0, Math.cos(ang) * midR, Math.sin(ang) * midR);
    cardMesh.rotation.x = ang;
    rotorOffset.add(cardMesh);

    if (i === heroCardIdx) {
      heroCardMesh = markNamedPart(cardMesh);
    }

    if (isDivider) {
      const slotFrac = -0.38 + (tabCounter / 4) * 0.76;
      const tabMesh = makeMesh(`rolodex_tab_${tabCounter + 1}`, tabGeo, cMat);
      const tabR = L.rHub + L.cardLen + L.tabProtrude * 0.45 - 0.004 * S;
      tabMesh.position.set(slotFrac * cardW, Math.cos(ang) * tabR, Math.sin(ang) * tabR);
      tabMesh.rotation.x = ang;
      rotorOffset.add(tabMesh);
      tabCounter++;
    }
  }
  cardGeo.dispose();
  tabGeo.dispose();

  if (heroCardMesh) {
    const matCardDecal = makeCanvasDecal('mat_rolodex_contact_card', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FCF7E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(18, 62, w - 36, 5);
      ctx2d.fillStyle = '#7AA6C2';
      for (let ly = 112; ly <= 262; ly += 50) {
        ctx2d.fillRect(18, ly, w - 36, 2);
      }
      ctx2d.fillStyle = '#232830';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('MERCER, ARTHUR', 24, 46, w - 120);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('M-04', w - 24, 46, 90);
      ctx2d.fillStyle = '#2F3842';
      ctx2d.font = '22px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TEL:  555-0148  EXT. 42', 24, 102, w - 48);
      ctx2d.fillText('DEPT: ARCHIVES & PRESS', 24, 152, w - 48);
      ctx2d.fillText('BLDG: NORTH ANNEX 4F', 24, 202, w - 48);
      ctx2d.fillText('NOTE: CALL BEFORE NOON', 24, 252, w - 48);
    }, { width: 512, height: 320, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('rolodex_hero_card_decal', heroCardMesh, matCardDecal, [cardW * 0.90, L.cardLen * 0.84], {
      face: '+z', surfaceOffset: 0.0022 * S, parent: heroCardMesh
    });
  }

  // 6. Hinged Smoked-Acrylic Vaulted Dust Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.98, L.lidH, L.lidD, L.lidD * 0.98, L.lidArchH, {
    hollow: true, wallThickness: L.lidWallThick
  });
  const lidMesh = markNamedPart(makeMesh('rolodex_acrylic_cover', lidGeo, matGlass, false));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.011 * S, 0.011 * S, L.lidH + 0.003 * S, L.lidD + 0.004 * S, L.lidD + 0.004 * S, L.lidArchH + 0.003 * S,
    { hollow: true, wallThickness: 0.008 * S }
  ));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`rolodex_cover_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matChrome);
    rib.position.set(sx * (L.lidW * 0.5 - 0.004 * S), L.lidH * 0.5, L.lidD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.34, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4));
  const lidHandle = markNamedPart(makeMesh('rolodex_cover_handle', handleGeo, matBrass));
  lidHandle.position.set(0, 0.010 * S, L.lidD + 0.007 * S);
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  // 7. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.axleY + 0.02 * S, L.axleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.baseTopY + 0.012 * S, L.baseD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_rolodex_body',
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