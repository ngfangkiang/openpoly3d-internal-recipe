// Asset: rolodex_rotary_card | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mid-century rotary desktop card file with articulated card drum, ribbed side knobs,
// A-Z divider tabs, recessed front pen tray, and day/night index reading lamp.

export const meta = {
  id: 'rolodex_rotary_card',
  name: 'Rolodex Rotary Card File',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_tabletop', 'rotary_mechanism', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'rolodex', 'desk', 'rotary', 'cards', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    card_slot: 'Active front contact card slot rotating with the drum spindle',
    top_stack: 'Upper rear frame crest for mounting a small desk charm or sticky note',
    pen_slot: 'Front base trough for resting a pen or small office tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midcentury_teal',
      options: ['midcentury_teal', 'executive_walnut', 'classic_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    cardCount: {
      type: 'number',
      group: 'structure',
      default: 24,
      min: 14,
      max: 32,
      step: 2
    },
    hasDeskTrayAndTabs: {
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mid-Century Teal Rolodex',
      values: { colorway: 'midcentury_teal', accentColor: '', drumWidth: 0.24, cardCount: 24, hasDeskTrayAndTabs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Desk File',
      values: { colorway: 'classic_ivory', accentColor: '', drumWidth: 0.18, cardCount: 16, hasDeskTrayAndTabs: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Executive Walnut Master File',
      values: { colorway: 'executive_walnut', accentColor: '', drumWidth: 0.32, cardCount: 32, hasDeskTrayAndTabs: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Lit Rolodex',
      values: { colorway: 'midcentury_teal', accentColor: '#FF9E2C', drumWidth: 0.26, cardCount: 26, hasDeskTrayAndTabs: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Card Wheel',
      values: { colorway: 'executive_walnut', accentColor: '#00E5FF', drumWidth: 0.30, cardCount: 20, hasDeskTrayAndTabs: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'brass_bankers_desk_lamp',
    'mechanical_desk_typewriter',
    'retro_flip_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midcentury_teal', 'executive_walnut', 'classic_ivory'], 'midcentury_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumWidth = clamp(options.drumWidth, 0.18, 0.32, 0.24);
  const cardCount = clampInt(options.cardCount, 14, 32, 24);
  const hasDeskTrayAndTabs = options.hasDeskTrayAndTabs !== undefined ? Boolean(options.hasDeskTrayAndTabs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumWidth, cardCount, hasDeskTrayAndTabs, nightMode, scale: scaleVal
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
    midcentury_teal:  { body: '#3B7A75', trim: '#2E343B', metal: '#C2CCD6', brass: '#D4A24C', card: '#FFF6E5', tabA: '#E06D53', tabB: '#E2B44B', lamp: '#FF9E2C' },
    executive_walnut: { body: '#5C3B24', trim: '#262423', metal: '#B8C2CC', brass: '#DFAD52', card: '#FAF1DC', tabA: '#C94A4A', tabB: '#4E8C6F', lamp: '#FFB347' },
    classic_ivory:    { body: '#E6DEC8', trim: '#3D4249', metal: '#C6D0DA', brass: '#C99742', card: '#FFFDF7', tabA: '#4A82B5', tabB: '#D97B48', lamp: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.midcentury_teal;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const drumW = drumWidth * S;
  const uprightThick = 0.024 * S;
  const sideGap = 0.014 * S;
  const frameOuterW = drumW + (uprightThick + sideGap) * 2;
  const baseW = frameOuterW + 0.028 * S;
  const baseD = 0.24 * S;
  const footH = 0.014 * S;
  const baseH = 0.040 * S;
  const trayD = hasDeskTrayAndTabs ? 0.068 * S : 0;
  const axleY = footH + baseH + 0.122 * S;
  const axleZ = -0.012 * S;
  const uprightX = drumW * 0.5 + sideGap + uprightThick * 0.5;
  const rAxle = 0.011 * S;
  const rHub = 0.028 * S;
  const rRail = 0.036 * S;
  const rKnob = 0.036 * S;
  const rCollar = 0.024 * S;
  const cardW = drumW * 0.88;
  const cardH = 0.082 * S;
  const cardThick = 0.0028 * S;
  const rCardBase = 0.033 * S;
  const rPen = 0.0065 * S;

  const L = strictLayout({
    S, drumW, uprightThick, sideGap, frameOuterW, baseW, baseD, footH, baseH, trayD,
    axleY, axleZ, uprightX, rAxle, rHub, rRail, rKnob, rCollar,
    cardW, cardH, cardThick, rCardBase, rPen, cardCount, hasDeskTrayAndTabs
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_rolodex_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, clearcoat: 0.24, clearcoatRoughness: 0.35
  });
  const matTrim = makeMat('mat_rolodex_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matMetal = makeMat('mat_rolodex_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rolodex_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCard = makeMat('mat_rolodex_card', 'cloth_accent', {
    color: pal.card, roughness: 0.84, metalness: 0.0
  });
  const matTabA = makeMat('mat_rolodex_tab_a', 'cloth_accent', {
    color: pal.tabA, roughness: 0.78, metalness: 0.0
  });
  const matTabB = makeMat('mat_rolodex_tab_b', 'cloth_accent', {
    color: pal.tabB, roughness: 0.78, metalness: 0.0
  });
  const matLamp = makeMat('mat_rolodex_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midcentury_teal;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_rolodex_body) matByName.mat_rolodex_body.color.set(p.body);
    if (matByName.mat_rolodex_trim) matByName.mat_rolodex_trim.color.set(p.trim);
    if (matByName.mat_rolodex_metal) matByName.mat_rolodex_metal.color.set(p.metal);
    if (matByName.mat_rolodex_brass) matByName.mat_rolodex_brass.color.set(p.brass);
    if (matByName.mat_rolodex_card) matByName.mat_rolodex_card.color.set(p.card);
    if (matByName.mat_rolodex_tab_a) matByName.mat_rolodex_tab_a.color.set(p.tabA);
    if (matByName.mat_rolodex_tab_b) matByName.mat_rolodex_tab_b.color.set(p.tabB);
    if (matByName.mat_rolodex_lamp) {
      matByName.mat_rolodex_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_rolodex_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_rolodex_lamp, lHex, 1.45);
    }
  });

  // 1. Weighted Pedestal Base & Non-Slip Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.010 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const baseMesh = markNamedPart(makeMesh('rolodex_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.020 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Base brass waist trim band (stepped proud by 0.006*S to avoid coplanar overlap)
  const baseTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.012 * S, 0.008 * S, L.baseD + 0.012 * S, 0.003 * S, 1, 2.5));
  const baseTrim = makeMesh('base_brass_trim', baseTrimGeo, matBrass);
  baseTrim.position.set(0, L.footH + L.baseH * 0.28, 0);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  // 2. Sculpted A-Frame Side Uprights & Bearing Collars
  const upBotY = L.footH + L.baseH - 0.008 * S;
  const upTopY = L.axleY + 0.026 * S;
  const upPts = [
    [-L.baseD * 0.44, upBotY],
    [L.baseD * 0.42, upBotY],
    [L.baseD * 0.22, L.axleY - 0.018 * S],
    [L.axleZ + 0.028 * S, upTopY],
    [L.axleZ - 0.032 * S, upTopY],
    [-L.baseD * 0.34, L.axleY - 0.010 * S]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upPts, L.uprightThick, 0.005 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, 0.008 * S], [L.rCollar * 0.72, 0.014 * S], [0, 0.014 * S]
  ], 16));
  const rivetGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.008 * S, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const upMesh = markNamedPart(makeMesh(`frame_upright_${sideTag}`, uprightGeo, matBody));
    upMesh.position.set(sx * L.uprightX, 0, 0);
    animGroup.add(upMesh);

    const outerCollar = makeMesh(`bearing_collar_outer_${sideTag}`, collarGeo, matBrass);
    outerCollar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    outerCollar.position.set(sx * (L.uprightX + L.uprightThick * 0.5 - 0.003 * S), L.axleY, L.axleZ);
    animGroup.add(outerCollar);

    const innerCollar = makeMesh(`bearing_collar_inner_${sideTag}`, collarGeo, matMetal);
    innerCollar.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    innerCollar.position.set(sx * (L.uprightX - L.uprightThick * 0.5 + 0.003 * S), L.axleY, L.axleZ);
    animGroup.add(innerCollar);

    for (const [rIdx, rz] of [[1, L.baseD * 0.24], [2, -L.baseD * 0.26]]) {
      const bolt = makeMesh(`frame_bolt_${sideTag}_${rIdx}`, rivetGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.uprightX + L.uprightThick * 0.5 + 0.002 * S), L.footH + L.baseH + 0.024 * S, rz);
      animGroup.add(bolt);
    }
  }
  uprightGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // 3. Rear Structural Cross-Brace, Manufacturer Badge & Retro Index Reading Lamp
  const braceW = L.drumW + L.sideGap * 2 + 0.012 * S;
  const braceH = 0.044 * S;
  const braceD = 0.022 * S;
  const braceY = L.footH + L.baseH + 0.048 * S;
  const braceZ = -L.baseD * 0.35;
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceW, braceH, braceD, 0.005 * S, 1, 2.6));
  const braceMesh = markNamedPart(makeMesh('frame_rear_brace', braceGeo, matBody));
  braceMesh.position.set(0, braceY, braceZ);
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_rolodex_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROLODEX · 500', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('ROTARY FILE · EST. 1958', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35, transparent: false });

  mountSurfaceDecal('rear_nameplate_decal', braceMesh, matBadgeDecal, [Math.min(L.drumW * 0.62, 0.14 * S), 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Localized top-rear brass index lamp hood & emissive tube (<= 6% area)
  const lampW = L.drumW * 0.56;
  const lampHoodY = L.axleY + 0.022 * S;
  const lampHoodZ = L.axleZ - 0.028 * S;
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW + 0.018 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5));
  const lampHood = markNamedPart(makeMesh('index_lamp_hood', lampHoodGeo, matBrass));
  lampHood.position.set(0, lampHoodY, lampHoodZ);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampTubeGeo = makeRoundedBox(lampW, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const lampTube = markNamedPart(makeMesh('index_lamp_glow', lampTubeGeo, matLamp, false));
  lampTube.position.set(0, lampHoodY - 0.006 * S, lampHoodZ + 0.008 * S);
  animGroup.add(lampTube);
  lampTubeGeo.dispose();

  // 4. Optional Front Pen Tray, Resting Pen & Front Card Stop Bar
  if (L.hasDeskTrayAndTabs) {
    const trayW = L.baseW * 0.90;
    const trayH = 0.026 * S;
    const trayZ = L.baseD * 0.5 + L.trayD * 0.5 - 0.010 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, L.trayD, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('front_pen_tray', trayGeo, matBody));
    trayMesh.position.set(0, L.footH + trayH * 0.5, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayLinerGeo = makeRoundedBox(trayW - 0.028 * S, 0.004 * S, L.trayD - 0.028 * S, 0.0015 * S, 1, 2.2);
    const trayLiner = makeMesh('front_tray_liner', trayLinerGeo, matTrim);
    trayLiner.position.set(0, L.footH + trayH - 0.013 * S, trayZ);
    animGroup.add(trayLiner);
    trayLinerGeo.dispose();

    // Stylized retro desk pen resting cleanly inside the tray
    const penLen = Math.min(trayW * 0.72, 0.165 * S);
    const penGeo = makeLatheProfile([
      [0, -penLen * 0.5],
      [0.002 * S, -penLen * 0.44],
      [L.rPen * 0.85, -penLen * 0.34],
      [L.rPen, -penLen * 0.10],
      [L.rPen, penLen * 0.40],
      [L.rPen * 0.78, penLen * 0.48],
      [0, penLen * 0.5]
    ], 12);
    const penMesh = markNamedPart(makeMesh('desk_pen_body', penGeo, matTrim));
    penMesh.rotation.z = Math.PI * 0.5;
    penMesh.rotation.y = 0.05;
    penMesh.position.set(0.004 * S, L.footH + trayH - 0.007 * S + L.rPen * 0.45, trayZ + 0.002 * S);
    animGroup.add(penMesh);
    penGeo.dispose();

    const clipGeo = makeRoundedBox(0.042 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.4);
    const penClip = makeMesh('desk_pen_clip', clipGeo, matBrass);
    penClip.position.set(-penLen * 0.24, L.footH + trayH - 0.007 * S + L.rPen * 1.45, trayZ + 0.004 * S);
    animGroup.add(penClip);
    clipGeo.dispose();

    // Front brass card-stop rail
    const stopBarGeo = makeRoundedBox(L.drumW * 0.94, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.5);
    const stopBar = markNamedPart(makeMesh('front_card_stop_bar', stopBarGeo, matBrass));
    stopBar.position.set(0, L.footH + L.baseH + 0.014 * S, L.baseD * 0.36);
    animGroup.add(stopBar);
    stopBarGeo.dispose();
  }

  // 5. Rotary Card Drum Rig (`rotor_pivot` strictly zeroed rest pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'rotary_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'x' }
  }));

  // Continuous central steel axle shaft bridging both uprights and knobs
  const axleLen = L.frameOuterW + 0.058 * S;
  const axleGeo = new THREE.CylinderGeometry(L.rAxle, L.rAxle, axleLen, 14);
  const axleMesh = markNamedPart(makeMesh('rotor_axle_shaft', axleGeo, matMetal));
  axleMesh.rotation.z = Math.PI * 0.5;
  rotorPivot.add(axleMesh);
  axleGeo.dispose();

  // Inner anodized drum core + twin end flanges + twin chrome card-retention rails
  const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub, L.drumW * 0.94, 18);
  const hubMesh = markNamedPart(makeMesh('rotor_drum_hub', hubGeo, matTrim));
  hubMesh.rotation.z = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rHub + 0.011 * S, 0], [L.rHub + 0.011 * S, 0.007 * S], [L.rHub, 0.010 * S], [0, 0.010 * S]
  ], 18);
  const railRingGeo = new THREE.TorusGeometry(L.rRail, 0.0042 * S, 8, 24);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const flange = makeMesh(`drum_flange_${sideTag}`, flangeGeo, matMetal);
    flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    flange.position.set(sx * (L.drumW * 0.47 - 0.003 * S), 0, 0);
    rotorPivot.add(flange);

    const rail = makeMesh(`card_rail_${sideTag}`, railRingGeo, matMetal);
    rail.rotation.y = Math.PI * 0.5;
    rail.position.set(sx * L.drumW * 0.24, 0, 0);
    rotorPivot.add(rail);
  }
  flangeGeo.dispose();
  railRingGeo.dispose();

  // Twin Chunky Ribbed Turning Knobs on outer axle ends
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.58, 0],
    [L.rKnob * 0.65, 0.008 * S],
    [L.rKnob, 0.012 * S],
    [L.rKnob, 0.032 * S],
    [L.rKnob * 0.88, 0.038 * S],
    [L.rKnob * 0.46, 0.035 * S],
    [0, 0.037 * S]
  ], 18));
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.42, 0], [L.rKnob * 0.36, 0.005 * S], [0, 0.006 * S]
  ], 14);
  const knobRibGeo = makeRoundedBox(0.020 * S, 0.005 * S, 0.006 * S, 0.0018 * S, 1, 2.2);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const knobBaseX = sx * (L.frameOuterW * 0.5 + 0.006 * S);
    const knob = markNamedPart(makeMesh(`turning_knob_${sideTag}`, knobGeo, matTrim));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(knobBaseX, 0, 0);
    rotorPivot.add(knob);

    const cap = makeMesh(`knob_cap_${sideTag}`, knobCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(knobBaseX + sx * 0.035 * S, 0, 0);
    rotorPivot.add(cap);

    const ribCount = 8;
    for (let r = 0; r < ribCount; r++) {
      const ang = (r / ribCount) * Math.PI * 2;
      const rib = makeMesh(`knob_rib_${sideTag}_${r + 1}`, knobRibGeo, matBrass);
      rib.position.set(knobBaseX + sx * 0.022 * S, Math.cos(ang) * (L.rKnob + 0.001 * S), Math.sin(ang) * (L.rKnob + 0.001 * S));
      rib.rotation.x = ang;
      rotorPivot.add(rib);
    }
  }
  knobGeo.dispose();
  knobCapGeo.dispose();
  knobRibGeo.dispose();

  // 6. Radial Fanned Index Cards, Hero Contact Card Decal & A-Z Divider Tabs
  const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.0022 * S, 1, 2.4);
  const tabGeo = makeRoundedBox(L.cardW * 0.20, 0.015 * S, L.cardThick * 1.15, 0.002 * S, 1, 2.2);
  const heroCardIndex = 0;

  const matCardDecal = makeCanvasDecal('mat_rolodex_hero_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E06D53';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 56);
    ctx2d.lineTo(w - 16, 56);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#B8D4E3';
    ctx2d.lineWidth = 2;
    for (let y = 96; y <= 216; y += 30) {
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#252B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CHEN, ALEX — DESIGN', 24, 42, w - 48);

    ctx2d.fillStyle = '#3B4A5A';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('TEL: (555) 019-4820', 24, 88, w - 48);
    ctx2d.fillText('EXT: 402 · STUDIO B', 24, 118, w - 48);
    ctx2d.fillText('420 MIDCENTURY AVE', 24, 148, w - 48);
    ctx2d.fillStyle = '#C94A4A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRIORITY VENDOR · REV 4', 24, 178, w - 48);

    ctx2d.fillStyle = '#333A42';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, h - 18, 10, 0, Math.PI * 2);
    ctx2d.arc(w * 0.72, h - 18, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 256, roughness: 0.76, metalness: 0.0, transparent: false });

  const dividerStep = Math.max(3, Math.floor(L.cardCount / 6));
  let tabSlot = 0;

  for (let i = 0; i < L.cardCount; i++) {
    // Part the cards cleanly at the top-front viewing V-gap so the hero card faces the user
    const frac = i / L.cardCount;
    const vSpread = 0.42 + frac * (Math.PI * 2 - 0.56);
    const holder = makeGroup(`card_holder_${i + 1}`);
    holder.rotation.x = vSpread;
    rotorPivot.add(holder);

    const isDivider = L.hasDeskTrayAndTabs && i > 0 && (i % dividerStep === 0) && tabSlot < 6;
    const cardMat = isDivider ? (tabSlot % 2 === 0 ? matTabA : matTabB) : matCard;
    const cardMesh = makeMesh(`index_card_${i + 1}`, cardGeo, cardMat);
    cardMesh.position.set(0, L.rCardBase + L.cardH * 0.5, 0);
    holder.add(cardMesh);

    if (i === heroCardIndex) {
      markNamedPart(cardMesh);
      mountSurfaceDecal('hero_contact_card_decal', cardMesh, matCardDecal, [L.cardW * 0.90, L.cardH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0022 * S,
        parent: holder
      });
    }

    if (isDivider) {
      const tabX = (-0.36 + (tabSlot / 5) * 0.72) * L.cardW;
      const tabMesh = makeMesh(`index_tab_${tabSlot + 1}`, tabGeo, cardMat);
      tabMesh.position.set(tabX, L.rCardBase + L.cardH + 0.005 * S, 0);
      holder.add(tabMesh);
      tabSlot += 1;
    }
  }
  cardGeo.dispose();
  tabGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('card_slot', rotorPivot, [0, L.rCardBase + L.cardH * 0.65, 0.032 * S], [0.42, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.axleY + 0.030 * S, L.axleZ - 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pen_slot', animGroup, [0, L.footH + 0.024 * S, L.baseD * 0.5 + (L.hasDeskTrayAndTabs ? L.trayD * 0.45 : 0.015 * S)], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([baseMesh, braceMesh], {
    name: 'col_rolodex_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_rolodex_drum',
    type: 'box',
    parentNode: rotorPivot,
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