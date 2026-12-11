// Asset: stamp_pad_ink | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged enamel-metal stamp pad with recessed inked felt cushion, companion glass refill bottle & turned-wood hand stamp.
// Rig: hinge_mechanism (zeroed lid_pivot with preview open offset + sockets & analytical colliders).

export const meta = {
  id: 'stamp_pad_ink',
  name: 'Stamp Pad & Ink',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'interactive_prop'],
  sceneTags: ['stationery', 'office', 'stamp', 'ink', 'desk', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the inked felt cushion inside the open stamp pad for resting a rubber stamp or status VFX',
    top_stack: 'Top center of the closed hinged lid for stacking small stationery props or stamps',
    slot_1: 'Right-hand desk slot beside the ink pad case for a wooden hand stamp or desk tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_office',
      options: ['crimson_office', 'cobalt_bureau', 'emerald_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    deskKit: {
      type: 'select',
      group: 'structure',
      default: 'full_desk_set',
      options: ['pad_only', 'with_ink_bottle', 'full_desk_set']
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
      label: 'Crimson Archival Desk Set',
      values: { colorway: 'crimson_office', accentColor: '', padWidth: 0.38, deskKit: 'full_desk_set', openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Cobalt Pad',
      values: { colorway: 'cobalt_bureau', accentColor: '', padWidth: 0.26, deskKit: 'pad_only', openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Emerald Notary Set',
      values: { colorway: 'emerald_archive', accentColor: '', padWidth: 0.48, deskKit: 'full_desk_set', openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'UV Security Ink Station',
      values: { colorway: 'cobalt_bureau', accentColor: '#00E5FF', padWidth: 0.40, deskKit: 'with_ink_bottle', openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Wide Pad & Refill',
      values: { colorway: 'emerald_archive', accentColor: '#FF9E2C', padWidth: 0.44, deskKit: 'with_ink_bottle', openAmount: 0.0, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'vintage_desk_banker_lamp',
    'wooden_letter_tray',
    'brass_wax_seal_kit',
    'rotary_desk_stapler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_office', 'cobalt_bureau', 'emerald_archive'], 'crimson_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.26, 0.48, 0.38);
  const deskKit = pick(options.deskKit, ['pad_only', 'with_ink_bottle', 'full_desk_set'], 'full_desk_set');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, deskKit, openAmount, nightMode, scale: scaleVal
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
    crimson_office:  { caseHex: '#3A414A', inkHex: '#B82538', trimHex: '#D4A24C', rubberHex: '#2A2E35', woodHex: '#8E5A34', indicatorHex: '#FF4D6D', labelTint: '#FFF6E5' },
    cobalt_bureau:   { caseHex: '#465264', inkHex: '#2558B8', trimHex: '#B8C4D0', rubberHex: '#252A32', woodHex: '#7A4E2D', indicatorHex: '#00E5FF', labelTint: '#EEF5FB' },
    emerald_archive: { caseHex: '#2F463D', inkHex: '#247A4B', trimHex: '#D9A74A', rubberHex: '#272C2A', woodHex: '#9C6B3F', indicatorHex: '#4ADE80', labelTint: '#F7F1E1' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_office;
  const inkHex = resolveHex(accentColor, pal.inkHex);
  const indicatorHex = resolveHex(accentColor, pal.indicatorHex);

  const S = scaleVal;
  const baseW = padWidth * S;
  const baseD = padWidth * 0.68 * S;
  const baseH = 0.068 * S;
  const footH = 0.014 * S;
  const wallT = 0.024 * S;
  const padInnerW = baseW - wallT * 2 - 0.016 * S;
  const padInnerD = baseD - wallT * 2 - 0.016 * S;
  const cushionH = 0.030 * S;
  const cushionY = footH + baseH * 0.34 + cushionH * 0.5;
  const lidH = 0.024 * S;
  const archH = 0.018 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const frameW = baseW * 0.64;
  const frameD = baseD * 0.54;
  const frameH = 0.012 * S;
  const rBottle = 0.048 * S;
  const bottleH = 0.148 * S;
  const bottleX = -(baseW * 0.5 + rBottle + 0.042 * S);
  const bottleZ = -0.012 * S;
  const stampW = 0.105 * S;
  const stampD = 0.064 * S;
  const stampX = baseW * 0.5 + stampW * 0.5 + 0.044 * S;
  const stampZ = 0.016 * S;
  const hasInkBottle = deskKit === 'with_ink_bottle' || deskKit === 'full_desk_set';
  const hasHandStamp = deskKit === 'full_desk_set';

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallT,
    padInnerW, padInnerD, cushionH, cushionY,
    lidH, archH, lidHingeY, lidHingeZ,
    frameW, frameD, frameH,
    rBottle, bottleH, bottleX, bottleZ,
    stampW, stampD, stampX, stampZ,
    hasInkBottle, hasHandStamp
  });

  const matCase = makeMat('mat_pad_case', 'primary_surface', {
    color: pal.caseHex, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.60,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pad_trim', 'metal_hardware', {
    color: pal.trimHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubberHex, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matInkFelt = makeMat('mat_ink_felt', 'cloth_accent', {
    color: inkHex, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matInkGloss = makeMat('mat_ink_gloss', 'secondary_trim', {
    color: inkHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.72, clearcoatRoughness: 0.12
  });
  const matWood = makeMat('mat_stamp_wood', 'wood_natural', {
    color: pal.woodHex, roughness: 0.72, metalness: 0.03
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: '#DDEEF8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matIndicator = makeMat('mat_ink_indicator', 'emissive_core', {
    color: indicatorHex, roughness: 0.14, metalness: 0.12,
    emissive: indicatorHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: indicatorHex, dayEmissiveIntensity: 0.16,
    nightEmissive: indicatorHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_office;
    const iHex = rHex(applied.accentColor, p.inkHex);
    const indHex = rHex(applied.accentColor, p.indicatorHex);
    if (matByName.mat_pad_case) matByName.mat_pad_case.color.set(p.caseHex);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trimHex);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubberHex);
    if (matByName.mat_ink_felt) matByName.mat_ink_felt.color.set(iHex);
    if (matByName.mat_ink_gloss) matByName.mat_ink_gloss.color.set(iHex);
    if (matByName.mat_stamp_wood) matByName.mat_stamp_wood.color.set(p.woodHex);
    if (matByName.mat_ink_indicator) {
      matByName.mat_ink_indicator.color.set(indHex);
      setDayEmissive(matByName.mat_ink_indicator, indHex, 0.16);
      setNightEmissive(matByName.mat_ink_indicator, indHex, 1.4);
    }
  });

  // 1. Recessed Stamp Pad Base Tray (True Hollow Cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.68, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('stamp_pad_base', baseGeo, matCase));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Upper brass lip bezel with inner cutout
  const lipOuterX = L.baseW * 0.5 + 0.004 * S;
  const lipOuterZ = L.baseD * 0.5 + 0.004 * S;
  const lipInnerX = L.baseW * 0.5 - L.wallT + 0.002 * S;
  const lipInnerZ = L.baseD * 0.5 - L.wallT + 0.002 * S;
  const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-lipOuterX, -lipOuterZ], [lipOuterX, -lipOuterZ], [lipOuterX, lipOuterZ], [-lipOuterX, lipOuterZ]],
    0.009 * S, 0.003 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1,
      holes: [[[-lipInnerX, -lipInnerZ], [-lipInnerX, lipInnerZ], [lipInnerX, lipInnerZ], [lipInnerX, -lipInnerZ]]]
    }
  ));
  const lipMesh = markNamedPart(makeMesh('stamp_pad_bezel', lipGeo, matTrim));
  lipMesh.position.set(0, L.lidHingeY - 0.004 * S, 0);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  // 4 anti-slip rubber feet + 4 corner rivets
  const footGeo = makeRoundedBox(0.056 * S, L.footH, 0.056 * S, 0.008 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`pad_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.003 * S));
      animGroup.add(rivet);
    }

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, L.baseD * 0.68, 0.004 * S, 1, 2.5));
    const sideRail = makeMesh(`pad_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matTrim);
    sideRail.position.set(sx * (L.baseW * 0.5 + 0.003 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(sideRail);
    sideRailGeo.dispose();
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // Front thumb-catch clasp + localized glowing ink-status indicator pip
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const claspMesh = markNamedPart(makeMesh('pad_front_clasp', claspGeo, matTrim));
  claspMesh.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const latchTabGeo = makeRoundedBox(0.046 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const latchTab = makeMesh('pad_latch_tab', latchTabGeo, matRubber);
  latchTab.position.set(0, L.footH + L.baseH * 0.72, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(latchTab);
  latchTabGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const pipMesh = markNamedPart(makeMesh('pad_ink_indicator_pip', pipGeo, matIndicator, false));
  pipMesh.position.set(0, L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(pipMesh);
  pipGeo.dispose();

  // Rear hinge knuckles & central brass pin (back_34 detail)
  const rHingePin = 0.009 * S;
  const hingePinGeo = makeLatheProfile([
    [0, -L.baseW * 0.36], [rHingePin, -L.baseW * 0.36],
    [rHingePin, L.baseW * 0.36], [0, L.baseW * 0.36]
  ], lodSeg(12, 8));
  const hingePin = markNamedPart(makeMesh('pad_hinge_pin', hingePinGeo, matTrim));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.005 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  for (const [ki, kx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`pad_hinge_base_${ki}`, knuckleGeo, matCase);
    knuckle.position.set(kx, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 2. Inked Felt Cushion & Damp Ink Gloss Sheen inside Tray Cavity
  const cushionGeo = makeRoundedBox(L.padInnerW, L.cushionH, L.padInnerD, 0.010 * S, 2, 2.3);
  const cushionMesh = markNamedPart(makeMesh('ink_felt_cushion', cushionGeo, matInkFelt));
  cushionMesh.position.set(0, L.cushionY, 0);
  animGroup.add(cushionMesh);
  cushionGeo.dispose();

  const sheenGeo = makeRoundedBox(L.padInnerW - 0.018 * S, 0.007 * S, L.padInnerD - 0.018 * S, 0.003 * S, 2, 2.4);
  const sheenMesh = markNamedPart(makeMesh('ink_sheen_layer', sheenGeo, matInkGloss));
  sheenMesh.position.set(0, L.cushionY + L.cushionH * 0.5 + 0.001 * S, 0);
  animGroup.add(sheenMesh);
  sheenGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.052 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const clip = makeMesh(`ink_pad_retainer_${sx > 0 ? 'l' : 'r'}`, clipGeo, matTrim);
    clip.position.set(sx * (L.padInnerW * 0.5 - 0.002 * S), L.cushionY + L.cushionH * 0.32, 0);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Articulated Hinged Clamshell Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.75, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.014 * S
  });
  const lidMesh = markNamedPart(makeMesh('pad_lid_shell', lidGeo, matCase));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid inner airtight rubber gasket (visible when lid is open!)
  const gOutX = L.baseW * 0.5 - 0.016 * S;
  const gOutZ = L.baseD * 0.5 - 0.016 * S;
  const gInX = gOutX - 0.010 * S;
  const gInZ = gOutZ - 0.010 * S;
  const gasketGeo = makeBeveledExtrude(
    [[-gOutX, -gOutZ], [gOutX, -gOutZ], [gOutX, gOutZ], [-gOutX, gOutZ]],
    0.007 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1,
      holes: [[[-gInX, -gInZ], [-gInX, gInZ], [gInX, gInZ], [gInX, -gInZ]]]
    }
  );
  const gasketMesh = makeMesh('pad_lid_seal_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.004 * S, L.baseD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Lid top nameplate frame + archival badge decal
  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.004 * S, 1, 2.6));
  const frameMesh = markNamedPart(makeMesh('pad_lid_trim_frame', frameGeo, matTrim));
  frameMesh.position.set(0, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
  lidOffset.add(frameMesh);
  frameGeo.dispose();

  const matLidBadge = makeCanvasDecal('mat_lid_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelTint;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.caseHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.trimHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = inkHex;
    ctx2d.fillRect(46, 46, w - 92, 22);
    ctx2d.fillStyle = '#2A2E35';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 2 INK PAD', w * 0.5, h * 0.52, w - 96);
    ctx2d.fillStyle = inkHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ARCHIVAL PIGMENT', w * 0.5, h * 0.74, w - 96);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('pad_lid_decal', frameMesh, matLidBadge, [L.frameW * 0.88, L.frameD * 0.84], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Lid front finger-lift tab + lid-side hinge barrels
  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const liftTab = markNamedPart(makeMesh('pad_lid_lip_tab', liftTabGeo, matTrim));
  liftTab.position.set(0, 0.010 * S, L.baseD + 0.008 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const lidHingeGeo = makeRoundedBox(0.056 * S, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  const lidHingeCenter = makeMesh('pad_lid_hinge_center', lidHingeGeo, matCase);
  lidHingeCenter.position.set(0, 0.005 * S, -0.006 * S);
  lidOffset.add(lidHingeCenter);
  lidHingeGeo.dispose();

  // 4. Optional Companion Glass Ink Refill Bottle (Sum-of-Radii Spaced on -X)
  let bottleGroup = null;
  if (L.hasInkBottle) {
    bottleGroup = markNamedPart(makeGroup('ink_refill_bottle'));
    bottleGroup.position.set(L.bottleX, 0, L.bottleZ);
    animGroup.add(bottleGroup);

    const rB = L.rBottle;
    const hB = L.bottleH;
    const glassGeo = makeLatheProfile([
      [0, 0], [rB * 0.88, 0], [rB, 0.012 * S], [rB, hB * 0.58],
      [rB * 0.78, hB * 0.72], [rB * 0.44, hB * 0.82],
      [rB * 0.44, hB], [0, hB]
    ], lodSeg(18, 12));
    const glassMesh = markNamedPart(makeMesh('ink_bottle_glass', glassGeo, matGlass, false));
    bottleGroup.add(glassMesh);
    glassGeo.dispose();

    const rLiq = rB - 0.007 * S;
    const liqGeo = makeLatheProfile([
      [0, 0.008 * S], [rLiq * 0.86, 0.008 * S], [rLiq, 0.018 * S],
      [rLiq, hB * 0.54], [rLiq * 0.72, hB * 0.64], [0, hB * 0.64]
    ], lodSeg(16, 10));
    const liqMesh = makeMesh('ink_bottle_liquid', liqGeo, matInkGloss);
    bottleGroup.add(liqMesh);
    liqGeo.dispose();

    const rCollar = rB * 0.50;
    const collarGeo = makeLatheProfile([
      [0, hB * 0.84], [rCollar, hB * 0.84], [rCollar, hB * 0.94], [0, hB * 0.94]
    ], lodSeg(14, 10));
    const collarMesh = makeMesh('ink_bottle_collar', collarGeo, matTrim);
    bottleGroup.add(collarMesh);
    collarGeo.dispose();

    const rCap = rB * 0.52;
    const capGeo = makeLatheProfile([
      [0, hB * 0.92], [rCap, hB * 0.92], [rCap, hB * 1.12],
      [rCap * 0.84, hB * 1.16], [rCap * 0.28, hB * 1.18],
      [rCap * 0.14, hB * 1.32], [0, hB * 1.34]
    ], lodSeg(16, 10));
    const capMesh = markNamedPart(makeMesh('ink_bottle_cap', capGeo, matRubber));
    bottleGroup.add(capMesh);
    capGeo.dispose();

    const bPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)));
    const bPip = makeMesh('ink_bottle_pip', bPipGeo, matIndicator, false);
    bPip.position.set(0, hB * 1.03, rCap + 0.004 * S);
    bottleGroup.add(bPip);
    bPipGeo.dispose();

    const matBottleLabel = makeCanvasDecal('mat_bottle_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelTint;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trimHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = inkHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.32, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2A2E35';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('REFILL INK', w * 0.5, h * 0.62, w - 44);
      ctx2d.fillStyle = inkHex;
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('60 ML', w * 0.5, h * 0.82, w - 44);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.04 });
    mountSurfaceDecal('ink_bottle_label', glassMesh, matBottleLabel, [rB * 1.35, hB * 0.40], {
      face: '+z',
      offsetUV: [0, -0.018 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: bottleGroup
    });
  }

  // 5. Optional Companion Turned-Wood Rubber Hand Stamp (Sum-of-Radii Spaced on +X)
  let stampGroup = null;
  if (L.hasHandStamp) {
    stampGroup = markNamedPart(makeGroup('rubber_hand_stamp'));
    stampGroup.position.set(L.stampX, 0, L.stampZ);
    stampGroup.rotation.y = -0.18;
    animGroup.add(stampGroup);

    const dieH = 0.012 * S;
    const dieGeo = makeRoundedBox(L.stampW * 0.94, dieH, L.stampD * 0.94, 0.003 * S, 1, 2.4);
    const dieMesh = makeMesh('hand_stamp_rubber', dieGeo, matInkFelt);
    dieMesh.position.set(0, dieH * 0.5, 0);
    stampGroup.add(dieMesh);
    dieGeo.dispose();

    const blockH = 0.030 * S;
    const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stampW, blockH, L.stampD, 0.007 * S, 2, 2.5, 0.88));
    const blockMesh = markNamedPart(makeMesh('hand_stamp_mount', blockGeo, matWood));
    blockMesh.position.set(0, dieH + blockH * 0.5 - 0.002 * S, 0);
    stampGroup.add(blockMesh);
    blockGeo.dispose();

    const ferruleBaseY = dieH + blockH - 0.005 * S;
    const ferruleGeo = makeLatheProfile([
      [0, ferruleBaseY], [0.022 * S, ferruleBaseY],
      [0.018 * S, ferruleBaseY + 0.018 * S], [0, ferruleBaseY + 0.018 * S]
    ], lodSeg(14, 10));
    const ferruleMesh = makeMesh('hand_stamp_ferrule', ferruleGeo, matTrim);
    stampGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const handleBaseY = ferruleBaseY + 0.014 * S;
    const handleGeo = makeLatheProfile([
      [0, handleBaseY], [0.015 * S, handleBaseY],
      [0.012 * S, handleBaseY + 0.026 * S],
      [0.024 * S, handleBaseY + 0.056 * S],
      [0.028 * S, handleBaseY + 0.080 * S],
      [0.022 * S, handleBaseY + 0.098 * S],
      [0.010 * S, handleBaseY + 0.108 * S],
      [0, handleBaseY + 0.110 * S]
    ], lodSeg(16, 12));
    const handleMesh = markNamedPart(makeMesh('hand_stamp_handle', handleGeo, matWood));
    stampGroup.add(handleMesh);
    handleGeo.dispose();

    const capY = handleBaseY + 0.106 * S;
    const crownCapGeo = makeLatheProfile([
      [0, capY], [0.012 * S, capY], [0.010 * S, capY + 0.008 * S], [0, capY + 0.010 * S]
    ], lodSeg(12, 8));
    const crownCap = makeMesh('hand_stamp_cap_badge', crownCapGeo, matTrim);
    stampGroup.add(crownCap);
    crownCapGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cushionY + L.cushionH * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + L.frameH * 0.5, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stampX, 0, L.stampZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_stamp_pad_case',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_stamp_pad_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });
  if (bottleGroup) {
    addAutoCollider(bottleGroup, {
      name: 'col_ink_bottle',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (stampGroup) {
    addAutoCollider(stampGroup, {
      name: 'col_hand_stamp',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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