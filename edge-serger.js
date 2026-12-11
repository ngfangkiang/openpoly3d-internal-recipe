// Asset: edge_serger | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Overlock Edge Serger — Tabletop 2/3/4-thread serger with recessed looper bay,
// hinged access door, rotary handwheel, needle bar, telescopic thread mast & trim catcher.

export const meta = {
  id: 'edge_serger',
  name: 'Overlock Edge Serger',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'serger', 'overlock', 'tailoring', 'workshop', 'machine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed front looper bay for thread tweezers or oil bottle',
    top_stack: 'Top thread-guide crossbar for hanging clips or crafting status VFX',
    slot_1: 'Left throat plate sewing deck for fabric swatch or garment edge',
    slot_2: 'Rear spool deck center for auxiliary bobbin or pincushion'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_cream',
      options: ['atelier_cream', 'mint_craft', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 1
    },
    hasTrimCatcher: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier 4-Thread Serger',
      values: { colorway: 'atelier_cream', accentColor: '', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Thread Overlocker',
      values: { colorway: 'industrial_slate', accentColor: '', spoolCount: 2, hasTrimCatcher: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Studio Serger (Open)',
      values: { colorway: 'mint_craft', accentColor: '', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Late-Night Tailoring Lamp',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', spoolCount: 4, hasTrimCatcher: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '3-Thread Rolled Hem Setup',
      values: { colorway: 'mint_craft', accentColor: '#FF9E2C', spoolCount: 3, hasTrimCatcher: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tailor_shears_set',
    'wooden_thread_rack',
    'dressmaker_pincushion',
    'steam_garment_iron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_cream', 'mint_craft', 'industrial_slate'], 'atelier_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolCount = clampInt(options.spoolCount, 2, 4, 4);
  const hasTrimCatcher = options.hasTrimCatcher !== undefined ? Boolean(options.hasTrimCatcher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoolCount, hasTrimCatcher, openAmount, nightMode, scale: scaleVal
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
    atelier_cream:    { body: '#F4EFE4', trim: '#464D58', panel: '#E2DACB', accent: '#C93B4B', lamp: '#FFE7B3', catcher: '#A7D3E8' },
    mint_craft:       { body: '#CFE8DC', trim: '#394D4A', panel: '#B6D8C8', accent: '#2F6FD6', lamp: '#FFF0C4', catcher: '#9EE0D8' },
    industrial_slate: { body: '#6D7784', trim: '#2E343D', panel: '#57606D', accent: '#FF9E2C', lamp: '#D8F5FF', catcher: '#8FA8BD' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_cream;
  const accentHex = resolveHex(accentColor, pal.accent);
  const lampHex = resolveHex(accentColor, pal.lamp);
  const THREAD_COLORS = ['#D94654', '#2F6FD6', '#3B8C5A', '#E5A93B'];

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const footH = 0.022 * S;
  const baseW = 0.46 * S;
  const baseD = 0.30 * S;
  const deckH = 0.105 * S;
  const deckTopY = footH + deckH;
  const colW = 0.215 * S;
  const colH = 0.235 * S;
  const colD = 0.22 * S;
  const colX = baseW * 0.5 - colW * 0.5 - 0.008 * S;
  const colZ = 0.015 * S;
  const colTopY = deckTopY + colH;
  const headW = 0.235 * S;
  const headH = 0.128 * S;
  const headD = 0.175 * S;
  const headX = colX - colW * 0.5 - headW * 0.5 + 0.024 * S;
  const headY = colTopY - headH * 0.5 - 0.006 * S;
  const headBotY = headY - headH * 0.5;
  const headZ = colZ + 0.014 * S;
  const bayW = 0.24 * S;
  const bayH = 0.088 * S;
  const bayD = 0.072 * S;
  const bayX = 0.035 * S;
  const bayY = footH + deckH * 0.50;
  const bayFrontZ = baseD * 0.5 + 0.004 * S;
  const doorHingeX = bayX + bayW * 0.5;
  const spoolDeckW = 0.42 * S;
  const spoolDeckH = 0.044 * S;
  const spoolDeckD = 0.155 * S;
  const spoolDeckZ = -baseD * 0.5 - spoolDeckD * 0.34;
  const mastBaseX = 0.01 * S;
  const mastBaseZ = spoolDeckZ - spoolDeckD * 0.24;
  const mastTopY = footH + spoolDeckH + 0.37 * S;
  const rWheel = 0.062 * S;
  const wheelY = deckTopY + colH * 0.52;
  const wheelX = baseW * 0.5 + 0.032 * S;
  const needleX = headX - headW * 0.20;
  const needleZ = headZ + 0.022 * S;
  const L = strictLayout({
    S, smooth, footH, baseW, baseD, deckH, deckTopY,
    colW, colH, colD, colX, colZ, colTopY,
    headW, headH, headD, headX, headY, headBotY, headZ,
    bayW, bayH, bayD, bayX, bayY, bayFrontZ, doorHingeX,
    spoolDeckW, spoolDeckH, spoolDeckD, spoolDeckZ,
    mastBaseX, mastBaseZ, mastTopY,
    rWheel, wheelY, wheelX, needleX, needleZ, spoolCount
  });

  const matBody = makeMat('mat_serger_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.35
  });
  const matPanel = makeMat('mat_serger_panel', 'secondary_trim', {
    color: pal.panel, roughness: 0.50, metalness: 0.05
  });
  const matTrim = makeMat('mat_serger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08
  });
  const matRubber = makeMat('mat_serger_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_serger_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.38, metalness: 0.06
  });
  const matSteel = makeMat('mat_serger_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkSteel = makeMat('mat_serger_dark_steel', 'metal_hardware', {
    color: '#414954', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_serger_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCatcher = makeMat('mat_serger_catcher', 'glass_clear', {
    color: pal.catcher, roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLamp = makeMat('mat_serger_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matThreads = THREAD_COLORS.map((hex, idx) => makeMat(`mat_serger_thread_${idx + 1}`, 'cloth_accent', {
    color: hex, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_cream;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_serger_body) matByName.mat_serger_body.color.set(p.body);
    if (matByName.mat_serger_panel) matByName.mat_serger_panel.color.set(p.panel);
    if (matByName.mat_serger_trim) matByName.mat_serger_trim.color.set(p.trim);
    if (matByName.mat_serger_accent) matByName.mat_serger_accent.color.set(aHex);
    if (matByName.mat_serger_catcher) matByName.mat_serger_catcher.color.set(p.catcher);
    if (matByName.mat_serger_lamp) {
      matByName.mat_serger_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_serger_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_serger_lamp, lHex, 1.55);
    }
  });

  // 1. Primary Chassis: 4 Rubber Suction Feet + Lower Flatbed + Rear Spool Shelf + Upright Column + Needle Head
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.35],
    [rFoot * 0.72, L.footH * 0.85], [rFoot * 0.65, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const [fx, fz, tag] of [
    [-L.baseW * 0.40, L.baseD * 0.36, 'fl'],
    [L.baseW * 0.40, L.baseD * 0.36, 'fr'],
    [-L.baseW * 0.40, L.spoolDeckZ - L.spoolDeckD * 0.28, 'bl'],
    [L.baseW * 0.40, L.spoolDeckZ - L.spoolDeckD * 0.28, 'br']
  ]) {
    const foot = makeMesh(`serger_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Lower main flatbed deck (with recessed front looper bay mounted cleanly on +Z)
  const baseGeo = makeRoundedBox(L.baseW, L.deckH, L.baseD, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.97 });
  const baseMesh = markNamedPart(makeMesh('serger_flatbed_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.deckH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Left free-arm extension step
  const freeArmGeo = makeRoundedBox(0.11 * S, L.deckH * 0.84, L.baseD * 0.66, 0.014 * S, { segments: 2, smoothness: L.smooth });
  const freeArm = markNamedPart(makeMesh('serger_free_arm', freeArmGeo, matPanel));
  freeArm.position.set(-L.baseW * 0.5 - 0.026 * S, L.footH + L.deckH * 0.54, 0.012 * S);
  animGroup.add(freeArm);
  freeArmGeo.dispose();

  // Rear thread spool shelf
  const spoolDeckGeo = makeRoundedBox(L.spoolDeckW, L.spoolDeckH, L.spoolDeckD, 0.014 * S, { segments: 2, smoothness: L.smooth });
  const spoolDeck = markNamedPart(makeMesh('serger_spool_deck', spoolDeckGeo, matPanel));
  spoolDeck.position.set(0, L.footH + L.spoolDeckH * 0.5, L.spoolDeckZ);
  animGroup.add(spoolDeck);
  spoolDeckGeo.dispose();

  // Upright right-side motor column
  const colGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const colMesh = markNamedPart(makeMesh('serger_upright_column', colGeo, matBody));
  colMesh.position.set(L.colX, L.deckTopY + L.colH * 0.5 - 0.012 * S, L.colZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  // Upper overhanging needle head
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.95 });
  const headMesh = markNamedPart(makeMesh('serger_needle_head', headGeo, matBody));
  headMesh.position.set(L.headX, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Top contrast fascia cap bridging column and needle head
  const topCapGeo = makeRoundedBox(L.colW + L.headW - 0.045 * S, 0.022 * S, L.headD * 0.86, 0.008 * S, { segments: 2, smoothness: 2.5 });
  const topCap = makeMesh('serger_top_fascia', topCapGeo, matPanel);
  topCap.position.set((L.colX + L.headX) * 0.5 + 0.005 * S, L.colTopY - 0.004 * S, L.headZ - 0.004 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Sculpted top carry handle
  const handleGeo = makeTaperedTube([
    [L.colX + 0.04 * S, L.colTopY + 0.002 * S, L.colZ - 0.025 * S],
    [L.colX + 0.02 * S, L.colTopY + 0.048 * S, L.colZ - 0.025 * S],
    [L.headX + 0.03 * S, L.colTopY + 0.048 * S, L.colZ - 0.025 * S],
    [L.headX + 0.01 * S, L.colTopY + 0.002 * S, L.colZ - 0.025 * S]
  ], 0.011 * S, 16, 10, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const carryHandle = markNamedPart(makeMesh('serger_carry_handle', handleGeo, matTrim));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // 2. Recessed Front Looper Cavity + Internal Mechanical Loopers + Hinged Access Door (door_l_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.014 * S, 0.056 * S, 0.006 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('serger_looper_bay', bayGeo, matTrim));
  bayMesh.position.set(L.bayX, L.bayY, L.bayFrontZ - L.bayD * 0.5 + 0.008 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // Internal looper cam gear + upper/lower looper arms inside the hollow bay
  const camPts = makeCogPoints(10, 0.024 * S, 0.017 * S, 0.45);
  const camGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(camPts, 0.012 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const camMesh = makeMesh('serger_looper_cam', camGeo, matBrass);
  camMesh.position.set(L.bayX + 0.048 * S, L.bayY - 0.004 * S, L.bayFrontZ - 0.036 * S);
  animGroup.add(camMesh);
  camGeo.dispose();

  const looperUpperGeo = makeTaperedTube([
    [L.bayX + 0.035 * S, L.bayY - 0.018 * S, L.bayFrontZ - 0.032 * S],
    [L.bayX - 0.025 * S, L.bayY + 0.005 * S, L.bayFrontZ - 0.026 * S],
    [L.bayX - 0.088 * S, L.bayY + 0.022 * S, L.bayFrontZ - 0.022 * S]
  ], [0.007 * S, 0.005 * S, 0.003 * S], 12, 8);
  const looperUpper = makeMesh('serger_upper_looper', looperUpperGeo, matSteel);
  animGroup.add(looperUpper);
  looperUpperGeo.dispose();

  const looperLowerGeo = makeTaperedTube([
    [L.bayX + 0.022 * S, L.bayY - 0.024 * S, L.bayFrontZ - 0.028 * S],
    [L.bayX - 0.038 * S, L.bayY - 0.016 * S, L.bayFrontZ - 0.022 * S],
    [L.bayX - 0.082 * S, L.bayY - 0.004 * S, L.bayFrontZ - 0.018 * S]
  ], [0.006 * S, 0.0045 * S, 0.0028 * S], 12, 8);
  const looperLower = makeMesh('serger_lower_looper', looperLowerGeo, matDarkSteel);
  animGroup.add(looperLower);
  looperLowerGeo.dispose();

  const guidePinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.024 * S, 8);
  for (let gi = 0; gi < 3; gi++) {
    const pin = makeMesh(`serger_looper_guide_${gi + 1}`, guidePinGeo, matBrass);
    pin.rotation.x = Math.PI * 0.5;
    pin.position.set(L.bayX - 0.055 * S + gi * 0.042 * S, L.bayY - 0.022 * S, L.bayFrontZ - 0.024 * S);
    animGroup.add(pin);
  }
  guidePinGeo.dispose();

  // Hinged front looper cover door: hinge on +X edge, extends in -X, +Y rotation opens outward (+Z)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayY, L.bayFrontZ + 0.010 * S], {
    role: 'looper_cover_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.62, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.012 * S, L.bayH + 0.008 * S, 0.016 * S, 0.006 * S, { segments: 2, smoothness: 2.5 }));
  const doorMesh = markNamedPart(makeMesh('serger_looper_door', doorGeo, matBody));
  doorMesh.position.set(-L.bayW * 0.5, 0, 0.006 * S);
  doorLOffset.add(doorMesh);
  doorGeo.dispose();

  // Door thumb grip strip & hinge knuckle
  const doorGripGeo = makeRoundedBox(0.014 * S, L.bayH * 0.56, 0.010 * S, 0.004 * S, 1, 2.8);
  const doorGrip = makeMesh('serger_door_grip', doorGripGeo, matAccent);
  doorGrip.position.set(-L.bayW + 0.016 * S, 0, 0.014 * S);
  doorLOffset.add(doorGrip);
  doorGripGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.bayH * 0.65, 8);
  const hingeKnuckle = makeMesh('serger_door_hinge_knuckle', hingeKnuckleGeo, matSteel);
  hingeKnuckle.position.set(0, 0, 0.002 * S);
  doorLOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // Front branding badge on looper door + inner threading chart decal
  const matFrontBadge = makeCanvasDecal('mat_serger_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, 0, 18, h);
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SERGER 4D', 30, h * 0.40, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('OVERLOCK PRO', 30, h * 0.74, w - 44);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('serger_door_badge', doorMesh, matFrontBadge, [L.bayW * 0.64, L.bayH * 0.48], {
    face: '+z',
    offsetUV: [0.012 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  const matThreadChart = makeCanvasDecal('mat_serger_thread_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F5EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    for (let i = 0; i < 4; i++) {
      ctx2d.strokeStyle = THREAD_COLORS[i];
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(28 + i * 54, 18);
      ctx2d.bezierCurveTo(28 + i * 54, h * 0.55, 48 + i * 48, h * 0.48, 34 + i * 52, h - 18);
      ctx2d.stroke();
    }
  }, { width: 256, height: 112, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('serger_inner_thread_chart', doorMesh, matThreadChart, [L.bayW * 0.76, L.bayH * 0.64], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 3. Front Upper Column: Color-Coded Tension Dials (count driven by spoolCount)
  const dialSpacing = (L.colW * 0.76) / Math.max(2, L.spoolCount);
  const dialStartX = L.colX - dialSpacing * (L.spoolCount - 1) * 0.5;
  const rTension = 0.017 * S;
  const tensionWheelGeo = makeLatheProfile([
    [0, -0.008 * S], [rTension, -0.008 * S], [rTension * 1.04, 0],
    [rTension, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const slotBackGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.6);

  for (let i = 0; i < L.spoolCount; i++) {
    const dx = dialStartX + i * dialSpacing;
    const dy = L.deckTopY + L.colH * 0.54;
    const dz = L.colZ + L.colD * 0.5 + 0.002 * S;

    const slot = makeMesh(`serger_tension_slot_${i + 1}`, slotBackGeo, matTrim);
    slot.position.set(dx, dy, dz - 0.002 * S);
    animGroup.add(slot);

    const dial = makeMesh(`serger_tension_dial_${i + 1}`, tensionWheelGeo, matThreads[i % matThreads.length]);
    dial.rotation.z = Math.PI * 0.5;
    dial.position.set(dx, dy, dz + 0.006 * S);
    animGroup.add(dial);
  }
  tensionWheelGeo.dispose();
  slotBackGeo.dispose();

  // Tension scale bar decal above tension dials
  const matTensionScale = makeCanvasDecal('mat_serger_tension_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#323842';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('L  ·  R  ·  UL  ·  LL', w * 0.5, h * 0.5, w - 20);
  }, { width: 256, height: 56, roughness: 0.40, metalness: 0.10 });
  mountSurfaceDecal('serger_tension_label', colMesh, matTensionScale, [L.colW * 0.78, 0.028 * S], {
    face: '+z',
    offsetUV: [0, 0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Right Side (+X): Rotary Handwheel (handwheel_pivot) + Stitch Length & Differential Dials + Power Switch
  const axleBridge = makeStrutBetween(
    'serger_handwheel_axle',
    [L.colX + L.colW * 0.35, L.wheelY, L.colZ],
    [L.wheelX, L.wheelY, L.colZ],
    0.016 * S, matDarkSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(axleBridge);

  const handwheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.wheelX, L.wheelY, L.colZ], {
    role: 'handwheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const wheelGeo = makeLatheProfile([
    [0, -0.024 * S], [L.rWheel * 0.76, -0.024 * S], [L.rWheel, -0.016 * S],
    [L.rWheel, 0.016 * S], [L.rWheel * 0.82, 0.024 * S], [L.rWheel * 0.42, 0.022 * S],
    [L.rWheel * 0.36, 0.028 * S], [0, 0.028 * S]
  ], 20);
  const handwheelMesh = markNamedPart(makeMesh('serger_handwheel', wheelGeo, matTrim));
  handwheelMesh.rotation.z = -Math.PI * 0.5;
  handwheelPivot.add(handwheelMesh);
  wheelGeo.dispose();

  const gripTireGeo = new THREE.TorusGeometry(L.rWheel * 0.96, 0.008 * S, 8, 20);
  const gripTire = makeMesh('serger_handwheel_grip', gripTireGeo, matRubber);
  gripTire.rotation.y = Math.PI * 0.5;
  handwheelPivot.add(gripTire);
  gripTireGeo.dispose();

  const wheelCapGeo = new THREE.CylinderGeometry(L.rWheel * 0.34, L.rWheel * 0.34, 0.010 * S, 12);
  const wheelCap = makeMesh('serger_handwheel_cap', wheelCapGeo, matAccent);
  wheelCap.rotation.z = -Math.PI * 0.5;
  wheelCap.position.set(0.026 * S, 0, 0);
  handwheelPivot.add(wheelCap);
  wheelCapGeo.dispose();

  // Stitch length & differential feed dials on right side below handwheel
  const rDial = 0.020 * S;
  const sideDialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial * 0.94, 0.018 * S], [rDial * 0.76, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const matDialFace = makeCanvasDecal('mat_serger_dial_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F4F8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.24, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.32, metalness: 0.12 });

  for (const [dIdx, dz] of [[1, L.colZ + 0.048 * S], [2, L.colZ - 0.036 * S]]) {
    const dial = makeMesh(`serger_side_dial_${dIdx}`, sideDialGeo, matPanel);
    dial.rotation.z = -Math.PI * 0.5;
    dial.position.set(L.colX + L.colW * 0.5 - 0.004 * S, L.deckTopY + 0.048 * S, dz);
    animGroup.add(dial);

    mountSurfaceDecal(`serger_side_dial_decal_${dIdx}`, dial, matDialFace, [rDial * 1.45, rDial * 1.45], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  sideDialGeo.dispose();

  // Power rocker switch + glowing LED indicator on right lower base
  const switchFrameGeo = makeRoundedBox(0.016 * S, 0.034 * S, 0.026 * S, 0.003 * S, 1, 2.8);
  const switchFrame = makeMesh('serger_power_switch', switchFrameGeo, matAccent);
  switchFrame.position.set(L.baseW * 0.5 + 0.004 * S, L.footH + L.deckH * 0.52, -0.055 * S);
  animGroup.add(switchFrame);
  switchFrameGeo.dispose();

  const powerLedGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const powerLed = makeMesh('serger_power_led', powerLedGeo, matLamp, false);
  powerLed.position.set(L.baseW * 0.5 + 0.008 * S, L.footH + L.deckH * 0.74, -0.055 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  // 5. Left Sewing Zone (-X): Throat Plate, Feed Dogs, Cutting Knife, Needle Bar (prismatic_slide), Presser Foot & LED Work Lamp
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.010 * S, 0.165 * S, 0.003 * S, 1, 2.8));
  const throatPlate = markNamedPart(makeMesh('serger_throat_plate', plateGeo, matSteel));
  throatPlate.position.set(L.needleX + 0.012 * S, L.deckTopY + 0.004 * S, L.needleZ - 0.010 * S);
  animGroup.add(throatPlate);
  plateGeo.dispose();

  // Seam guide lines decal on throat plate
  const matSeamGuide = makeCanvasDecal('mat_serger_seam_guide', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 4;
    for (let i = 1; i <= 4; i++) {
      const gx = w * (0.24 + i * 0.14);
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 16);
      ctx2d.lineTo(gx, h - 16);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1/4  3/8  1/2', w * 0.58, h - 22, w * 0.76);
  }, { width: 192, height: 192, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('serger_seam_ruler', throatPlate, matSeamGuide, [0.11 * S, 0.12 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Upper & lower cutting knife blade beside presser foot
  const knifeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.008 * S, 0], [0.008 * S, 0], [0.006 * S, 0.032 * S], [-0.004 * S, 0.024 * S]
  ], 0.006 * S, 0.0015 * S, { axis: 'x', bevelSegments: 1 }));
  const knifeBlade = markNamedPart(makeMesh('serger_cutting_knife', knifeGeo, matDarkSteel));
  knifeBlade.position.set(L.needleX + 0.036 * S, L.deckTopY + 0.010 * S, L.needleZ + 0.018 * S);
  animGroup.add(knifeBlade);
  knifeGeo.dispose();

  // Needle bar prismatic slide pivot + twin needles
  const needleBarPivot = markNamedPart(mountPivotAtLocal('needle_bar_pivot', animGroup, [L.needleX, L.headBotY, L.needleZ], {
    role: 'needle_stroke',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.022 * S, 0.014 * S] }
  }));
  const needleShaftGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.056 * S, 8);
  const needleShaft = makeMesh('serger_needle_shaft', needleShaftGeo, matSteel);
  needleShaft.position.set(0, -0.012 * S, 0);
  needleBarPivot.add(needleShaft);
  needleShaftGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.8));
  const needleClamp = makeMesh('serger_needle_clamp', clampGeo, matDarkSteel);
  needleClamp.position.set(0, -0.038 * S, 0);
  needleBarPivot.add(needleClamp);
  clampGeo.dispose();

  const needleGeo = new THREE.CylinderGeometry(0.0016 * S, 0.0005 * S, 0.042 * S, 6);
  for (const [nIdx, nx] of [[1, -0.0045 * S], [2, 0.0045 * S]]) {
    const needle = makeMesh(`serger_needle_${nIdx}`, needleGeo, matSteel);
    needle.position.set(nx, -0.064 * S, 0);
    needleBarPivot.add(needle);
  }
  needleGeo.dispose();

  // Presser foot & shank resting above throat plate
  const footShank = makeStrutBetween(
    'serger_presser_shank',
    [L.needleX - 0.016 * S, L.headBotY + 0.012 * S, L.needleZ - 0.018 * S],
    [L.needleX - 0.012 * S, L.deckTopY + 0.022 * S, L.needleZ - 0.012 * S],
    0.005 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(footShank);

  const presserToeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.009 * S, 0.068 * S, 0.003 * S, 1, 2.6));
  const presserFoot = markNamedPart(makeMesh('serger_presser_foot', presserToeGeo, matSteel));
  presserFoot.position.set(L.needleX, L.deckTopY + 0.016 * S, L.needleZ + 0.004 * S);
  animGroup.add(presserFoot);
  presserToeGeo.dispose();

  // Under-head LED sewing work lamp
  const lampHousingGeo = makeRoundedBox(0.062 * S, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.8);
  const lampHousing = makeMesh('serger_lamp_housing', lampHousingGeo, matTrim);
  lampHousing.position.set(L.headX + 0.032 * S, L.headBotY + 0.002 * S, L.headZ - 0.004 * S);
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.050 * S, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const lampLens = markNamedPart(makeMesh('serger_work_lamp', lampLensGeo, matLamp, false));
  lampLens.position.set(L.headX + 0.032 * S, L.headBotY - 0.004 * S, L.headZ - 0.004 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 6. Optional Translucent Fabric Trim Catcher Bin (structure knob: hasTrimCatcher)
  if (hasTrimCatcher) {
    const binW = 0.145 * S;
    const binH = L.deckH * 0.86;
    const binD = 0.115 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.009 * S, binH * 0.78, 0.005 * S, { upAxis: '+y' });
    const trimBin = markNamedPart(makeMesh('serger_trim_catcher', binGeo, matCatcher, false));
    trimBin.position.set(-L.baseW * 0.34, L.footH + binH * 0.50, L.baseD * 0.5 + binD * 0.44);
    animGroup.add(trimBin);
    binGeo.dispose();

    // Stylized fabric scrap ribbons nestled inside the trim catcher
    const scrapGeo = makeTaperedTube([
      [-0.038 * S, 0, -0.018 * S],
      [-0.006 * S, 0.016 * S, 0.014 * S],
      [0.032 * S, 0.006 * S, -0.008 * S]
    ], 0.008 * S, 10, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] });
    for (const [si, sx, sy, sz, ry] of [
      [1, -0.012, 0.018, 0.006, 0.3],
      [2, 0.014, 0.024, -0.010, -0.8]
    ]) {
      const scrap = makeMesh(`serger_fabric_scrap_${si}`, scrapGeo, matThreads[si % matThreads.length]);
      scrap.position.set(-L.baseW * 0.34 + sx * S, L.footH + sy * S, L.baseD * 0.5 + binD * 0.44 + sz * S);
      scrap.rotation.y = ry;
      animGroup.add(scrap);
    }
    scrapGeo.dispose();
  }

  // 7. Rear Details (-Z): Presser Foot Lifter Lever (lever_pivot), Cooling Vents, Thread Spools & Telescopic Antenna Mast
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.headX - 0.015 * S, L.headY - 0.018 * S, L.headZ - L.headD * 0.5], {
    role: 'presser_foot_lifter',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.62, 0, 0] });
  const leverArmGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.8);
  const leverArm = makeMesh('serger_lifter_lever', leverArmGeo, matDarkSteel);
  leverArm.position.set(0, 0, -0.026 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverTipGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const leverTip = makeMesh('serger_lifter_tip', leverTipGeo, matAccent);
  leverTip.position.set(0, 0, -0.052 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // Rear cooling vent recess on upright column
  const ventGeo = makeRecessedPanel(0.115 * S, 0.095 * S, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, { face: '-z' });
  const rearVent = makeMesh('serger_rear_vent', ventGeo, matTrim);
  rearVent.position.set(L.colX, L.deckTopY + L.colH * 0.56, L.colZ - L.colD * 0.5 + 0.004 * S);
  animGroup.add(rearVent);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(0.088 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`serger_vent_louver_${li + 1}`, louverGeo, matPanel);
    louver.position.set(L.colX, L.deckTopY + L.colH * 0.44 + li * 0.019 * S, L.colZ - L.colD * 0.5 - 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear spec plate decal on -Z face
  const matRearPlate = makeCanvasDecal('mat_serger_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OP-4D · 1200 SPM', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('220-240V · 90W', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.35, metalness: 0.25 });
  mountSurfaceDecal('serger_rear_spec_plate', colMesh, matRearPlate, [0.11 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, -0.068 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Telescopic chrome thread antenna mast & top guide bar
  const rMast = 0.0065 * S;
  const mastBaseGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.015 * S, 0.022 * S], [rMast * 1.4, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const mastCollar = makeMesh('serger_mast_collar', mastBaseGeo, matDarkSteel);
  mastCollar.position.set(L.mastBaseX, L.footH + L.spoolDeckH - 0.006 * S, L.mastBaseZ);
  animGroup.add(mastCollar);
  mastBaseGeo.dispose();

  const mastLower = makeStrutBetween(
    'serger_antenna_mast_lower',
    [L.mastBaseX, L.footH + L.spoolDeckH, L.mastBaseZ],
    [L.mastBaseX, L.mastTopY - 0.14 * S, L.mastBaseZ],
    [rMast * 1.15, rMast], matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(mastLower);

  const mastUpper = makeStrutBetween(
    'serger_antenna_mast_upper',
    [L.mastBaseX, L.mastTopY - 0.15 * S, L.mastBaseZ],
    [L.mastBaseX, L.mastTopY, L.mastBaseZ],
    [rMast * 0.82, rMast * 0.72], matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(mastUpper);

  const barW = Math.max(0.20 * S, L.spoolCount * 0.088 * S);
  const guideBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const guideBar = markNamedPart(makeMesh('serger_thread_guide_bar', guideBarGeo, matTrim));
  guideBar.position.set(L.mastBaseX, L.mastTopY, L.mastBaseZ + 0.012 * S);
  animGroup.add(guideBar);
  guideBarGeo.dispose();

  // Rear thread cones + spool base cups + top guide loops (driven by spoolCount)
  const rSpoolBot = 0.036 * S;
  const rSpoolTop = 0.023 * S;
  const spoolH = 0.105 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0], [rSpoolBot, 0], [rSpoolBot * 0.98, 0.010 * S],
    [rSpoolTop * 1.04, spoolH * 0.90], [rSpoolTop * 0.65, spoolH], [0, spoolH]
  ], 16);
  const spoolCapGeo = makeLatheProfile([
    [0, 0], [rSpoolTop * 0.62, 0], [rSpoolTop * 0.54, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const spoolCupGeo = makeLatheProfile([
    [0, 0], [rSpoolBot * 1.08, 0], [rSpoolBot * 1.12, 0.012 * S], [rSpoolBot * 0.92, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const eyeletGeo = new THREE.TorusGeometry(0.008 * S, 0.0022 * S, 6, 12);

  const spoolSpan = Math.max(0.095 * S, (L.spoolDeckW - 0.10 * S) / Math.max(1, L.spoolCount - 1));
  const spoolStartX = -spoolSpan * (L.spoolCount - 1) * 0.5;
  const spoolY = L.footH + L.spoolDeckH - 0.004 * S;

  for (let i = 0; i < L.spoolCount; i++) {
    const sx = spoolStartX + i * spoolSpan;
    const sz = L.spoolDeckZ + 0.012 * S;

    const cup = makeMesh(`serger_spool_cup_${i + 1}`, spoolCupGeo, matRubber);
    cup.position.set(sx, spoolY, sz);
    animGroup.add(cup);

    const cone = markNamedPart(makeMesh(`serger_thread_cone_${i + 1}`, spoolGeo, matThreads[i % matThreads.length]));
    cone.position.set(sx, spoolY + 0.010 * S, sz);
    animGroup.add(cone);

    const coreCap = makeMesh(`serger_spool_core_${i + 1}`, spoolCapGeo, matPanel);
    coreCap.position.set(sx, spoolY + 0.010 * S + spoolH - 0.002 * S, sz);
    animGroup.add(coreCap);

    const eyelet = makeMesh(`serger_guide_eyelet_${i + 1}`, eyeletGeo, matBrass);
    eyelet.position.set(L.mastBaseX + (sx - L.mastBaseX) * 0.78, L.mastTopY - 0.012 * S, L.mastBaseZ + 0.024 * S);
    animGroup.add(eyelet);
  }
  spoolGeo.dispose();
  spoolCapGeo.dispose();
  spoolCupGeo.dispose();
  eyeletGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY - 0.010 * S, L.bayFrontZ - 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.mastBaseX, L.mastTopY + 0.012 * S, L.mastBaseZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.needleX, L.deckTopY + 0.010 * S, L.needleZ + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, L.footH + L.spoolDeckH, L.spoolDeckZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, colMesh, headMesh, spoolDeck], {
    name: 'col_serger_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastLower, mastUpper, guideBar], {
    name: 'col_serger_mast',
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