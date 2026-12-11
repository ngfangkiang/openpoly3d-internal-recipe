// Asset: ink_stamp_pad | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged enamel-and-brass archival ink stamp pad with cushioned felt ink tray and optional turned-wood rubber stamp.
// Rig: hinge_mechanism (lid_pivot at upper-rear rim, Zeroed Rest Pose via lid_open_offset) | alignMode: bottom-only.

export const meta = {
  id: 'ink_stamp_pad',
  name: 'Ink Stamp Pad',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_desk', 'openable_container', 'stationery_tool', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'stationery', 'ink', 'stamp', 'desk', 'prop', 'archival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ink-soaked felt cushion for pressing rubber stamps',
    top_stack: 'Top center of the closed stamp pad lid for stacking small desk props',
    slot_1: 'Adjacent desk resting spot for a rubber stamp or archival ink dropper'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_navy',
      options: ['classic_navy', 'crimson_clerk', 'emerald_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.34,
      step: 0.02
    },
    hasRubberStamp: {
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
      label: 'Classic Navy Pad & Stamp',
      values: { colorway: 'classic_navy', accentColor: '', padWidth: 0.26, hasRubberStamp: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Pocket Tin',
      values: { colorway: 'emerald_archive', accentColor: '', padWidth: 0.20, hasRubberStamp: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Desk Set',
      values: { colorway: 'crimson_clerk', accentColor: '', padWidth: 0.34, hasRubberStamp: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'UV Security Ink Mode',
      values: { colorway: 'classic_navy', accentColor: '#00E5FF', padWidth: 0.28, hasRubberStamp: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Pad Only',
      values: { colorway: 'crimson_clerk', accentColor: '#FF9E2C', padWidth: 0.30, hasRubberStamp: false, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_brass_desk_lamp',
    'rotary_dial_telephone',
    'mechanical_desk_typewriter',
    'archival_ink_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_navy', 'crimson_clerk', 'emerald_archive'], 'classic_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.20, 0.34, 0.26);
  const hasRubberStamp = options.hasRubberStamp !== undefined ? Boolean(options.hasRubberStamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasRubberStamp, openAmount, nightMode, scale: scaleVal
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
    classic_navy:    { enamel: '#2C4A6E', trim: '#2E343D', brass: '#D4A24C', ink: '#1D3566', wood: '#9C6B3F', rubber: '#4B2A2D', glow: '#00E5FF' },
    crimson_clerk:   { enamel: '#8E2B34', trim: '#322D30', brass: '#DFB158', ink: '#A82032', wood: '#7D4E2A', rubber: '#3B282A', glow: '#FF9E2C' },
    emerald_archive: { enamel: '#2B5B47', trim: '#2B3330', brass: '#C99B49', ink: '#1F6E4A', wood: '#8C5C34', rubber: '#3A322E', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_navy;
  const inkHex = resolveHex(accentColor, pal.ink);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = padWidth * S;
  const baseD = padWidth * 0.66 * S;
  const footH = 0.007 * S;
  const baseH = 0.032 * S;
  const wallT = 0.013 * S;
  const cavityDepth = baseH * 0.74;
  const feltW = baseW - wallT * 2 - 0.008 * S;
  const feltD = baseD - wallT * 2 - 0.008 * S;
  const feltH = cavityDepth + 0.005 * S;
  const lidW = baseW + 0.006 * S;
  const lidD = baseD + 0.006 * S;
  const lidH = 0.020 * S;
  const embossH = 0.007 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHinge = 0.0065 * S;
  const rRivet = 0.0042 * S;
  const openRad = openAmount * (102 * Math.PI / 180);

  const stampBaseW = 0.088 * S;
  const stampBaseD = 0.056 * S;
  const dieH = 0.008 * S;
  const foamH = 0.006 * S;
  const woodMountH = 0.018 * S;
  const handleH = 0.082 * S;
  const rHandle = 0.019 * S;
  const stampX = baseW * 0.5 + stampBaseW * 0.5 + 0.032 * S;
  const stampZ = 0.012 * S;

  const L = strictLayout({
    S, baseW, baseD, footH, baseH, wallT, cavityDepth,
    feltW, feltD, feltH, lidW, lidD, lidH, embossH,
    lidHingeY, lidHingeZ, rHinge, rRivet, openRad,
    stampBaseW, stampBaseD, dieH, foamH, woodMountH, handleH, rHandle, stampX, stampZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matEnamel = makeMat('mat_case_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_felt_ink', 'cloth_accent', {
    color: inkHex, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_wood_handle', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_rubber_die', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matIndicator = makeMat('mat_uv_indicator', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_navy;
    const iHex = rHex(applied.accentColor, p.ink);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_case_enamel) matByName.mat_case_enamel.color.set(p.enamel);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_felt_ink) matByName.mat_felt_ink.color.set(iHex);
    if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.wood);
    if (matByName.mat_rubber_die) matByName.mat_rubber_die.color.set(p.rubber);
    if (matByName.mat_uv_indicator) {
      matByName.mat_uv_indicator.color.set(gHex);
      setDayEmissive(matByName.mat_uv_indicator, gHex, 0.16);
      setNightEmissive(matByName.mat_uv_indicator, gHex, 1.35);
    }
  });

  const baseTrayGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.006 * S, { upAxis: '+y' });
  const baseTray = markNamedPart(makeMesh('pad_base_tray', baseTrayGeo, matEnamel));
  baseTray.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseTray);
  baseTrayGeo.dispose();

  const footGeo = makeRoundedBox(0.028 * S, L.footH + 0.003 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.baseH * 0.88, 0.018 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.022 * S), (L.footH + 0.003 * S) * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(foot);

      const corner = makeMesh(`pad_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.005 * S), L.footH + L.baseH * 0.48, sz * (L.baseD * 0.5 - 0.005 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const foamSubGeo = makeRoundedBox(L.feltW + 0.003 * S, 0.008 * S, L.feltD + 0.003 * S, 0.003 * S, 1, 2.4);
  const foamSub = makeMesh('pad_foam_sub', foamSubGeo, matTrim);
  foamSub.position.set(0, L.footH + (L.baseH - L.cavityDepth) + 0.004 * S, 0);
  animGroup.add(foamSub);
  foamSubGeo.dispose();

  const feltGeo = makeRoundedBox(L.feltW, L.feltH, L.feltD, 0.007 * S, 2, 2.25);
  const feltMesh = markNamedPart(makeMesh('pad_felt_cushion', feltGeo, matFelt));
  feltMesh.position.set(0, L.footH + (L.baseH - L.cavityDepth) + 0.005 * S + L.feltH * 0.5, 0);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const matFeltDecal = makeCanvasDecal('mat_felt_impression_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 22, w - 52, h - 44);
    ctx2d.strokeStyle = 'rgba(0, 0, 0, 0.24)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(42, 34, w - 84, h - 68);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVAL', w * 0.5, h * 0.5, w - 108);
  }, { width: 256, height: 160, roughness: 0.90, metalness: 0.0 });
  mountSurfaceDecal('pad_felt_stamp_mark', feltMesh, matFeltDecal, [L.feltW * 0.82, L.feltD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const catchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.011 * S], [0.026 * S, 0.011 * S], [0.020 * S, -0.011 * S], [-0.020 * S, -0.011 * S]],
    0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const catchPlate = markNamedPart(makeMesh('pad_front_catch', catchGeo, matBrass));
  catchPlate.position.set(0, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(catchPlate);
  catchGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const claspJewel = markNamedPart(makeMesh('pad_clasp_jewel', jewelGeo, matIndicator, false));
  claspJewel.position.set(0, L.footH + L.baseH * 0.58, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(claspJewel);
  jewelGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.026 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hTag, hx] of [['l', -L.baseW * 0.28], ['r', L.baseW * 0.28]]) {
    const knuckle = makeMesh(`pad_hinge_base_${hTag}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(L.rHinge * 0.58, L.rHinge * 0.58, L.baseW * 0.72, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = markNamedPart(makeMesh('pad_hinge_pin', hingePinGeo, matTrim));
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.003 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, L.wallT * 0.85, L.lidH * 0.62, 0.005 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('pad_lid_shell', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.lidW - 0.016 * S, 0.005 * S, L.lidD - 0.016 * S, 0.007 * S, 0.004 * S, 0.0015 * S, { upAxis: '-y' });
  const gasketMesh = makeMesh('pad_lid_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, 0.0035 * S, L.lidD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const embossGeo = makeRoundedBox(L.lidW - 0.024 * S, L.embossH, L.lidD - 0.024 * S, 0.005 * S, 2, smooth);
  const embossMesh = markNamedPart(makeMesh('pad_lid_emboss', embossGeo, matEnamel));
  embossMesh.position.set(0, L.lidH + L.embossH * 0.45, L.lidD * 0.5);
  lidOffset.add(embossMesh);
  embossGeo.dispose();

  const matLidLabel = makeCanvasDecal('mat_lid_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2B30';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C99B49';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INK STAMP PAD', w * 0.5, h * 0.40, w - 80);
    ctx2d.fillStyle = '#8E2B34';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('NO. 04 · ARCHIVAL QUICK-DRY', w * 0.5, h * 0.68, w - 90);
  }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });
  mountSurfaceDecal('pad_lid_label', embossMesh, matLidLabel, [(L.lidW - 0.044 * S), (L.lidD - 0.044 * S)], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const liftTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0.006 * S], [0.032 * S, 0.006 * S], [0.026 * S, -0.006 * S], [-0.026 * S, -0.006 * S]],
    0.016 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const liftTab = markNamedPart(makeMesh('pad_lid_lift_tab', liftTabGeo, matBrass));
  liftTab.position.set(0, 0.005 * S, L.lidD + 0.006 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const lidHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  for (const [hTag, hx] of [['l', -L.baseW * 0.16], ['r', L.baseW * 0.16]]) {
    const strap = makeMesh(`pad_lid_hinge_${hTag}`, lidHingeGeo, matBrass);
    strap.position.set(hx, 0.005 * S, 0.004 * S);
    lidOffset.add(strap);

    const rivet = makeMesh(`pad_lid_rivet_${hTag}`, rivetGeo, matBrass);
    rivet.position.set(hx, L.lidH + 0.001 * S, 0.016 * S);
    lidOffset.add(rivet);
  }
  lidHingeGeo.dispose();
  rivetGeo.dispose();

  if (hasRubberStamp) {
    const stampGroup = markNamedPart(makeGroup('rubber_stamp_assembly'));
    stampGroup.position.set(L.stampX, 0, L.stampZ);
    stampGroup.rotation.y = -0.14;
    animGroup.add(stampGroup);

    const dieGeo = makeRoundedBox(L.stampBaseW - 0.006 * S, L.dieH, L.stampBaseD - 0.006 * S, 0.002 * S, 1, 2.4);
    const dieMesh = markNamedPart(makeMesh('stamp_rubber_die', dieGeo, matRubber));
    dieMesh.position.set(0, L.dieH * 0.5, 0);
    stampGroup.add(dieMesh);
    dieGeo.dispose();

    const cushionGeo = makeRoundedBox(L.stampBaseW - 0.003 * S, L.foamH, L.stampBaseD - 0.003 * S, 0.002 * S, 1, 2.4);
    const cushionMesh = makeMesh('stamp_cushion_layer', cushionGeo, matTrim);
    cushionMesh.position.set(0, L.dieH + L.foamH * 0.5, 0);
    stampGroup.add(cushionMesh);
    cushionGeo.dispose();

    const mountGeo = makeRoundedBox(L.stampBaseW, L.woodMountH, L.stampBaseD, 0.005 * S, 2, 2.35, 0.88);
    const mountMesh = markNamedPart(makeMesh('stamp_wood_mount', mountGeo, matWood));
    mountMesh.position.set(0, L.dieH + L.foamH + L.woodMountH * 0.5, 0);
    stampGroup.add(mountMesh);
    mountGeo.dispose();

    const tackGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const tackMesh = makeMesh('stamp_index_tack', tackGeo, matBrass);
    tackMesh.position.set(0, L.dieH + L.foamH + L.woodMountH * 0.52, L.stampBaseD * 0.48);
    stampGroup.add(tackMesh);
    tackGeo.dispose();

    const ferruleY = L.dieH + L.foamH + L.woodMountH - 0.002 * S;
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.68, 0],
      [L.rHandle * 0.72, 0.004 * S],
      [L.rHandle * 0.56, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const ferruleMesh = makeMesh('stamp_ferrule', ferruleGeo, matBrass);
    ferruleMesh.position.set(0, ferruleY, 0);
    stampGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [L.rHandle * 0.52, 0],
      [L.rHandle * 0.44, L.handleH * 0.28],
      [L.rHandle * 0.62, L.handleH * 0.52],
      [L.rHandle * 1.02, L.handleH * 0.76],
      [L.rHandle * 0.94, L.handleH * 0.92],
      [L.rHandle * 0.52, L.handleH * 0.99],
      [0, L.handleH]
    ], 16);
    const handleMesh = markNamedPart(makeMesh('stamp_turned_handle', handleGeo, matWood));
    handleMesh.position.set(0, ferruleY + 0.009 * S, 0);
    stampGroup.add(handleMesh);
    handleGeo.dispose();

    addAutoCollider(stampGroup, {
      name: 'col_rubber_stamp',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.embossH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stampX, 0, L.stampZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(baseTray, {
    name: 'col_stamp_pad_base',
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