// Asset: camping_tackle_box | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Articulated camp tackle box with hollow vaulted lid, sliding organizer tray, and folding handle.

export const meta = {
  id: 'camping_tackle_box',
  name: 'Camping Tackle Box',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'fishing', 'tackle_box', 'outdoor', 'prop', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main lower compartment inside tackle box for lures, reels, or camp gear',
    slot_1: 'Left compartment slot for bobbers, bait, or small tool pickups',
    slot_2: 'Right compartment slot for hooks, sinkers, or compass pickups',
    top_stack: 'Top lid center for stacking a camp lantern, mug, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_green',
      options: ['ranger_green', 'vintage_cream', 'alpine_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasTackleTray: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Camp Tackle Box',
      values: { colorway: 'ranger_green', accentColor: '', boxWidth: 0.62, hasTackleTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Kit',
      values: { colorway: 'vintage_cream', accentColor: '', boxWidth: 0.48, hasTackleTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Angler Chest',
      values: { colorway: 'alpine_red', accentColor: '', boxWidth: 0.80, hasTackleTray: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Fishing Glow Kit',
      values: { colorway: 'ranger_green', accentColor: '#FF9E2C', boxWidth: 0.66, hasTackleTray: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Vintage Supply Box',
      values: { colorway: 'vintage_cream', accentColor: '#00E5FF', boxWidth: 0.72, hasTackleTray: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'telescopic_fishing_rod',
    'camp_brass_lantern',
    'folding_camp_stool',
    'insulated_camp_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_green', 'vintage_cream', 'alpine_red'], 'ranger_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.48, 0.80, 0.62);
  const hasTackleTray = options.hasTackleTray !== undefined ? Boolean(options.hasTackleTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTackleTray, openAmount, nightMode, scale: scaleVal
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
    ranger_green:  { body: '#3B7A57', lid: '#EAE0C8', leather: '#6B4428', rubber: '#333A42', steel: '#B8C4D0', brass: '#D4A24C', tray: '#E8DFC8', lure: '#E0483E', glow: '#FF9E2C' },
    vintage_cream: { body: '#E5D8BC', lid: '#C65638', leather: '#5E3D26', rubber: '#3B4048', steel: '#BCC7D2', brass: '#D4A24C', tray: '#D9CDB2', lure: '#2F6FD6', glow: '#00E5FF' },
    alpine_red:    { body: '#C43E3E', lid: '#313A44', leather: '#543522', rubber: '#262B31', steel: '#C2CCD6', brass: '#DEB052', tray: '#EAE2CE', lure: '#3FB950', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.25 * S;
  const baseD = 0.36 * S;
  const footH = 0.022 * S;
  const wallT = 0.030 * S;
  const lidH = 0.072 * S;
  const archH = 0.046 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const trayW = baseW - wallT * 2.55;
  const trayD = baseD - wallT * 2.55;
  const trayH = 0.068 * S;
  const trayBaseY = footH + baseH - trayH * 0.58;
  const latchOffsetX = baseW * 0.26;
  const handleSpan = Math.min(baseW * 0.42, 0.24 * S);
  const handleRise = 0.088 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, trayW, trayD, trayH, trayBaseY,
    latchOffsetX, handleSpan, handleRise, hasTackleTray
  });

  const matBody = makeMat('mat_tackle_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matLid = makeMat('mat_tackle_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.42, metalness: 0.05, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_tackle_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matRubber = makeMat('mat_tackle_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.4
  });
  const matSteel = makeMat('mat_tackle_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tackle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTray = makeMat('mat_tackle_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.54, metalness: 0.03, aoMode: 'warm'
  });
  const matLure = makeMat('mat_tackle_lure', 'cloth_accent', {
    color: pal.lure, roughness: 0.34, metalness: 0.08
  });
  const matGlass = makeMat('mat_tackle_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_tackle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tackle_body) matByName.mat_tackle_body.color.set(p.body);
    if (matByName.mat_tackle_lid) matByName.mat_tackle_lid.color.set(p.lid);
    if (matByName.mat_tackle_leather) matByName.mat_tackle_leather.color.set(p.leather);
    if (matByName.mat_tackle_rubber) matByName.mat_tackle_rubber.color.set(p.rubber);
    if (matByName.mat_tackle_steel) matByName.mat_tackle_steel.color.set(p.steel);
    if (matByName.mat_tackle_brass) matByName.mat_tackle_brass.color.set(p.brass);
    if (matByName.mat_tackle_tray) matByName.mat_tackle_tray.color.set(p.tray);
    if (matByName.mat_tackle_lure) matByName.mat_tackle_lure.color.set(p.lure);
    if (matByName.mat_tackle_glow) {
      matByName.mat_tackle_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tackle_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tackle_glow, gHex, 1.35);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tackle_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.009 * S, 2, 2.4));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.baseH - 0.016 * S, 0.034 * S, 0.009 * S, 2, 2.4));
  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tackle_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tackle_corner_${tag}`, cornerGeo, matRubber);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`tackle_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.006 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();

  const ribFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.062 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  for (const [rTag, rz] of [['f', L.baseD * 0.5 + 0.003 * S], ['b', -L.baseD * 0.5 - 0.003 * S]]) {
    const rib = makeMesh(`tackle_rib_${rTag}`, ribFrontGeo, matLid);
    rib.position.set(0, L.footH + L.baseH * 0.24, rz);
    animGroup.add(rib);
  }
  ribFrontGeo.dispose();

  const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, L.baseD - 0.062 * S, 0.006 * S, 1, 2.5));
  for (const [sTag, sx] of [['l', L.baseW * 0.5 + 0.003 * S], ['r', -L.baseW * 0.5 - 0.003 * S]]) {
    const rib = makeMesh(`tackle_rib_${sTag}`, ribSideGeo, matLid);
    rib.position.set(sx, L.footH + L.baseH * 0.24, 0);
    animGroup.add(rib);
  }
  ribSideGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.024 * S, 0.007 * S, 1, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.068 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  for (const [hTag, hx] of [['l', L.latchOffsetX], ['r', -L.latchOffsetX]]) {
    const knuckle = makeMesh(`tackle_hinge_${hTag}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`tackle_hinge_pin_${hTag}`, hingePinGeo, matBrass);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (const [cTag, cx] of [['l', L.latchOffsetX], ['r', -L.latchOffsetX]]) {
    const catchPlate = makeMesh(`tackle_catch_${cTag}`, catchGeo, matBrass);
    catchPlate.position.set(cx, L.lidHingeY - 0.030 * S, L.baseD * 0.5 + 0.006 * S);
    animGroup.add(catchPlate);
  }
  catchGeo.dispose();

  const beaconFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.4));
  const beaconFrame = markNamedPart(makeMesh('tackle_beacon_frame', beaconFrameGeo, matSteel));
  beaconFrame.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(beaconFrame);
  beaconFrameGeo.dispose();

  const beaconGlowGeo = makeRoundedBox(0.032 * S, 0.013 * S, 0.010 * S, 0.004 * S, 1, 2.2);
  const beaconGlow = markNamedPart(makeMesh('tackle_latch_indicator', beaconGlowGeo, matGlow, false));
  beaconGlow.position.set(0, L.lidHingeY - 0.028 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(beaconGlow);
  beaconGlowGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_tackle_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EAE0C8';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.36, 44, 16, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 36, h * 0.36);
    ctx2d.lineTo(w * 0.5 + 58, h * 0.22);
    ctx2d.lineTo(w * 0.5 + 58, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP TACKLE', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('tackle_front_badge', baseMesh, matBadgeDecal, [0.16 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.105 * S, 0.088 * S, 0.009 * S, 2, 2.3));
  const holsterMesh = markNamedPart(makeMesh('tackle_side_holster', holsterGeo, matLeather));
  holsterMesh.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.56, 0.025 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const plierHandleGeo = makeTaperedTube([[0, -0.045 * S, 0], [0, 0.048 * S, 0]], [0.008 * S, 0.010 * S], 6, 8);
  for (const [pIdx, pz] of [[1, 0.012 * S], [2, 0.038 * S]]) {
    const grip = makeMesh(`tackle_pliers_grip_${pIdx}`, plierHandleGeo, matLure);
    grip.position.set(-L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.72, pz);
    grip.rotation.x = pIdx === 1 ? -0.14 : 0.14;
    animGroup.add(grip);
  }
  plierHandleGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
  dRingGeo.rotateY(Math.PI / 2);
  const dRing = makeMesh('tackle_side_carabiner', dRingGeo, matBrass);
  dRing.position.set(-L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.60, -0.068 * S);
  animGroup.add(dRing);
  dRingGeo.dispose();

  const patchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.082 * S, 0.115 * S, 0.007 * S, 2, 2.3));
  const patchMesh = markNamedPart(makeMesh('tackle_side_patch', patchGeo, matLeather));
  patchMesh.position.set(L.baseW * 0.5 + 0.005 * S, L.footH + L.baseH * 0.58, 0);
  animGroup.add(patchMesh);
  patchGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.064 * S, 0.005 * S, 1, 2.4));
  const clipMesh = makeMesh('tackle_side_clip', clipGeo, matBrass);
  clipMesh.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.58, 0);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const linerH = 0.016 * S;
  const linerY = L.footH + L.baseH * 0.22 + linerH * 0.5;
  const linerGeo = makeRoundedBox(L.baseW - L.wallT * 2.2, linerH, L.baseD - L.wallT * 2.2, 0.005 * S, 1, 2.2);
  const linerMesh = makeMesh('tackle_base_liner', linerGeo, matRubber);
  linerMesh.position.set(0, linerY, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const rSpool = 0.044 * S;
  const spoolH = 0.042 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0], [rSpool, 0], [rSpool, 0.008 * S],
    [rSpool * 0.72, 0.010 * S], [rSpool * 0.72, spoolH - 0.010 * S],
    [rSpool, spoolH - 0.008 * S], [rSpool, spoolH], [0, spoolH]
  ], 16);
  const spoolMesh = markNamedPart(makeMesh('tackle_line_spool', spoolGeo, matSteel));
  spoolMesh.position.set(-L.baseW * 0.22, linerY + linerH * 0.45, 0.02 * S);
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  const lowerBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.30, 0.046 * S, L.baseD * 0.48, 0.008 * S, 1, 2.4));
  const lowerBox = makeMesh('tackle_lower_lure_case', lowerBoxGeo, matLure);
  lowerBox.position.set(L.baseW * 0.18, linerY + linerH * 0.45 + 0.023 * S, -0.01 * S);
  animGroup.add(lowerBox);
  lowerBoxGeo.dispose();

  let trayOffset = animGroup;
  let slotY = linerY + linerH * 0.5 + 0.03 * S;
  if (L.hasTackleTray) {
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_pivot', animGroup, [0, L.trayBaseY, 0], {
      role: 'tray_cantilever',
      kind: 'prismatic_slide',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsMeters: { y: [0, 0.08 * S], z: [-0.095 * S, 0] },
      defaultOpenRatio: openAmount
    }));
    trayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', {
      pos: [0, openAmount * 0.068 * S, -openAmount * 0.082 * S]
    });
    slotY = L.trayH * 0.12;

    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.015 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('tackle_organizer_tray', trayGeo, matTray));
    trayOffset.add(trayMesh);
    trayGeo.dispose();

    const divLongGeo = makeRoundedBox(L.trayW - 0.032 * S, L.trayH * 0.64, 0.010 * S, 0.003 * S, 1, 2.2);
    const divLong = makeMesh('tackle_tray_div_x', divLongGeo, matTray);
    divLong.position.set(0, -0.002 * S, 0);
    trayOffset.add(divLong);
    divLongGeo.dispose();

    const divShortGeo = makeRoundedBox(0.010 * S, L.trayH * 0.64, L.trayD - 0.032 * S, 0.003 * S, 1, 2.2);
    for (const [dIdx, dx] of [[1, -L.trayW * 0.18], [2, L.trayW * 0.18]]) {
      const divShort = makeMesh(`tackle_tray_div_z_${dIdx}`, divShortGeo, matTray);
      divShort.position.set(dx, -0.002 * S, 0);
      trayOffset.add(divShort);
    }
    divShortGeo.dispose();

    const rBobber = 0.022 * S;
    const bobberGeo = makeSmoothBlob(rBobber, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, seed: 3 });
    const bobber1 = markNamedPart(makeMesh('tackle_bobber_red', bobberGeo, matLure));
    bobber1.position.set(-L.trayW * 0.34, 0.006 * S, L.trayD * 0.24);
    trayOffset.add(bobber1);

    const bobberGlow = markNamedPart(makeMesh('tackle_bobber_glow', bobberGeo, matGlow, false));
    bobberGlow.position.set(-L.trayW * 0.34, 0.006 * S, -L.trayD * 0.24);
    trayOffset.add(bobberGlow);
    bobberGeo.dispose();

    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0], [-0.014 * S, 0.016 * S], [0.022 * S, 0.018 * S], [0.042 * S, 0], [0.022 * S, -0.018 * S], [-0.014 * S, -0.016 * S]],
      0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const spoonLure = makeMesh('tackle_spoon_lure', spoonGeo, matBrass);
    spoonLure.position.set(0, -0.004 * S, L.trayD * 0.24);
    spoonLure.rotation.y = 0.25;
    trayOffset.add(spoonLure);
    spoonGeo.dispose();

    const rCompass = 0.028 * S;
    const compassGeo = makeLatheProfile([
      [0, 0], [rCompass, 0], [rCompass, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const compassMesh = markNamedPart(makeMesh('tackle_compass', compassGeo, matBrass));
    compassMesh.position.set(L.trayW * 0.34, -0.010 * S, L.trayD * 0.22);
    trayOffset.add(compassMesh);
    compassGeo.dispose();

    const matCompassDial = makeCanvasDecal('mat_tackle_compass_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#333A42';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E0483E';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.14);
      ctx2d.lineTo(w * 0.58, h * 0.5);
      ctx2d.lineTo(w * 0.42, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#333A42';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.86);
      ctx2d.lineTo(w * 0.58, h * 0.5);
      ctx2d.lineTo(w * 0.42, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.10 });
    mountSurfaceDecal('tackle_compass_face', compassMesh, matCompassDial, [rCompass * 1.65, rCompass * 1.65], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: trayOffset
    });

    for (const [aTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `tackle_cantilever_arm_${aTag}`,
        [sx * (L.trayW * 0.5 - 0.004 * S), 0, -L.trayD * 0.24],
        [sx * (L.trayW * 0.5 + 0.004 * S), -L.trayH * 0.82, -L.trayD * 0.10],
        0.0055 * S, matSteel, { embed: 0.006 * S, radialSeg: 6, parent: trayOffset }
      );
    }
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('tackle_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.baseW + 0.016 * S, L.baseW + 0.012 * S, 0.026 * S, L.baseD + 0.016 * S, L.baseD + 0.012 * S, 0.008 * S, {
    hollow: true, wallThickness: 0.018 * S
  }));
  const lidRim = makeMesh('tackle_lid_lip', lidRimGeo, matRubber);
  lidRim.position.set(0, 0.014 * S, L.baseD * 0.5);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const miniBayW = L.baseW * 0.34;
  const miniBayD = L.baseD * 0.32;
  const miniBayGeo = makeRecessedPanel(miniBayW, 0.024 * S, miniBayD, 0.014 * S, 0.015 * S, 0.005 * S, { upAxis: '+y' });
  const miniBay = markNamedPart(makeMesh('tackle_lid_minibay', miniBayGeo, matRubber));
  miniBay.position.set(L.baseW * 0.24, L.lidH + L.archH * 0.88, L.baseD * 0.5);
  lidOffset.add(miniBay);
  miniBayGeo.dispose();

  const miniGlassGeo = makeRoundedBox(miniBayW - 0.022 * S, 0.008 * S, miniBayD - 0.022 * S, 0.003 * S, 1, 2.2);
  const miniGlass = makeMesh('tackle_lid_glass', miniGlassGeo, matGlass, false);
  miniGlass.position.set(L.baseW * 0.24, L.lidH + L.archH * 0.88 + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(miniGlass);
  miniGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  for (const [lTag, lx] of [['l', L.latchOffsetX], ['r', -L.latchOffsetX]]) {
    const latch = markNamedPart(makeMesh(`tackle_latch_${lTag}`, latchGeo, matBrass));
    latch.position.set(lx, 0.006 * S, L.baseD + 0.012 * S);
    lidOffset.add(latch);

    const lRivet = makeMesh(`tackle_latch_rivet_${lTag}`, rivetGeo, matSteel);
    lRivet.position.set(lx, 0.026 * S, L.baseD + 0.023 * S);
    lidOffset.add(lRivet);
  }
  latchGeo.dispose();
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', lidOffset, [0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] },
    defaultOpenRatio: 0
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_fold_offset', { rot: [0.16, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (const [mTag, mx] of [['l', L.handleSpan * 0.5], ['r', -L.handleSpan * 0.5]]) {
    const clevis = makeMesh(`tackle_handle_clevis_${mTag}`, clevisGeo, matSteel);
    clevis.position.set(mx, L.lidH + L.archH - 0.002 * S, L.baseD * 0.5);
    lidOffset.add(clevis);
  }
  clevisGeo.dispose();

  const bailGeo = makeTaperedTube([
    [-L.handleSpan * 0.5, -0.008 * S, 0],
    [-L.handleSpan * 0.48, L.handleRise * 0.85, 0],
    [-L.handleSpan * 0.34, L.handleRise, 0],
    [L.handleSpan * 0.34, L.handleRise, 0],
    [L.handleSpan * 0.48, L.handleRise * 0.85, 0],
    [L.handleSpan * 0.5, -0.008 * S, 0]
  ], 0.009 * S, 16, 8);
  const bailMesh = markNamedPart(makeMesh('tackle_handle_bail', bailGeo, matSteel));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const rGrip = 0.017 * S;
  const gripGeo = makeRoundedBox(L.handleSpan * 0.62, rGrip * 2, rGrip * 2, rGrip * 0.72, 2, 2.2);
  const gripMesh = markNamedPart(makeMesh('tackle_handle_grip', gripGeo, matRubber));
  gripMesh.position.set(0, L.handleRise, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', trayOffset, [-L.baseW * 0.22, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', trayOffset, [L.baseW * 0.22, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tackle_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_tackle_box_lid',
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