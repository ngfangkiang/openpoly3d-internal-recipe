// Asset: plastic_lure_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'plastic_lure_box',
  name: 'Plastic Lure Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'tackle', 'lure', 'box', 'plastic', 'outdoor', 'cozy', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior compartment bay for extra lures, sinkers, or small pickups',
    slot_1: 'Front-left lure compartment slot',
    slot_2: 'Front-right lure compartment slot',
    top_stack: 'Top center of clear lid for stacking bobber jars or small tackle props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'angler_teal',
      options: ['angler_teal', 'sunset_coral', 'forest_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.45,
      step: 0.05
    },
    compartmentCols: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLureAssortment: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Angler Teal Lure Box',
      values: { colorway: 'angler_teal', accentColor: '', scale: 1.0, compartmentCols: 4, hasLureAssortment: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Tray',
      values: { colorway: 'forest_olive', accentColor: '', scale: 0.75, compartmentCols: 3, hasLureAssortment: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Coral Tackle Box',
      values: { colorway: 'sunset_coral', accentColor: '', scale: 1.35, compartmentCols: 5, hasLureAssortment: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Glow Lure Kit',
      values: { colorway: 'angler_teal', accentColor: '#00E5FF', scale: 1.05, compartmentCols: 4, hasLureAssortment: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Olive 5-Bay Organizer',
      values: { colorway: 'forest_olive', accentColor: '#FF9E2C', scale: 1.15, compartmentCols: 5, hasLureAssortment: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'fishing_rod_reel',
    'wooden_tackle_dock_crate',
    'bobber_float_jar',
    'camp_lantern_brass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['angler_teal', 'sunset_coral', 'forest_olive'], 'angler_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.45, 1.0);
  const compartmentCols = clampInt(options.compartmentCols, 3, 5, 4);
  const hasLureAssortment = options.hasLureAssortment !== undefined ? Boolean(options.hasLureAssortment) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, compartmentCols, hasLureAssortment, openAmount, nightMode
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
    angler_teal:  { body: '#2C7F8E', trim: '#25323A', latch: '#F2A538', divider: '#E9F0F2', glow: '#39FF9C', lureA: '#E84855', lureB: '#D9E021', lureC: '#2B8AE2' },
    sunset_coral: { body: '#D95D48', trim: '#2E2B32', latch: '#F5C451', divider: '#F6EFE6', glow: '#00E5FF', lureA: '#FF9E2C', lureB: '#48C774', lureC: '#3273DC' },
    forest_olive: { body: '#4F6D4A', trim: '#2A3029', latch: '#E08E36', divider: '#ECECE4', glow: '#FF9E2C', lureA: '#D9434E', lureB: '#F2CC41', lureC: '#3B9AB2' }
  };
  const pal = PALETTES[colorway] || PALETTES.angler_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = (0.42 + (compartmentCols - 3) * 0.035) * S;
  const boxD = 0.29 * S;
  const footH = 0.010 * S;
  const baseH = 0.086 * S;
  const lidH = 0.030 * S;
  const wallT = 0.015 * S;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const floorTopY = footH + 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const rimT = 0.022 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, boxW, boxD, footH, baseH, lidH, wallT,
    innerW, innerD, floorTopY, lidHingeY, lidHingeZ, rimT,
    compartmentCols, hasLureAssortment
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matLatch = makeMat('mat_box_latch', 'secondary_trim', {
    color: pal.latch, roughness: 0.42, metalness: 0.04
  });
  const matDivider = makeMat('mat_box_divider', 'secondary_trim', {
    color: pal.divider, roughness: 0.52, metalness: 0.01
  });
  const matSteel = makeMat('mat_hardware_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matClearLid = makeMat('mat_lid_clear', 'glass_clear', {
    color: '#DCF3FA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLureA = makeMat('mat_lure_warm', 'cloth_accent', {
    color: pal.lureA, roughness: 0.26, metalness: 0.06
  });
  const matLureB = makeMat('mat_lure_bright', 'cloth_accent', {
    color: pal.lureB, roughness: 0.32, metalness: 0.04
  });
  const matLureC = makeMat('mat_lure_blue', 'cloth_accent', {
    color: pal.lureC, roughness: 0.24, metalness: 0.16
  });
  const matGlow = makeMat('mat_lure_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.angler_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_latch) matByName.mat_box_latch.color.set(p.latch);
    if (matByName.mat_box_divider) matByName.mat_box_divider.color.set(p.divider);
    if (matByName.mat_lure_warm) matByName.mat_lure_warm.color.set(p.lureA);
    if (matByName.mat_lure_bright) matByName.mat_lure_bright.color.set(p.lureB);
    if (matByName.mat_lure_blue) matByName.mat_lure_blue.color.set(p.lureC);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lure_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_lure_glow, gHex, 1.45);
    }
  });

  // 1. Molded Hollow Base Tray (upward cavity via makeRecessedPanel)
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.baseH - 0.014 * S, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lure_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Anti-Slip Corner Feet & Protective Rubber Corner Bumpers
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH + 0.004 * S, 0.052 * S, 0.006 * S, 2, smooth));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.88, 0.036 * S, 0.008 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.boxW * 0.5 - 0.040 * S), L.footH * 0.5 + 0.002 * S, sz * (L.boxD * 0.5 - 0.040 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`box_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.boxW * 0.5 - 0.009 * S), L.footH + L.baseH * 0.48, sz * (L.boxD * 0.5 - 0.009 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // 3. Side Grip Ribs (+X / -X) & Rear Structural Ribs (-Z)
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.56, 0.014 * S, 0.004 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [-0.055, 0, 0.055].entries()) {
      const rib = makeMesh(`side_grip_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.boxW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, rz * S);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, L.baseH * 0.48, 0.012 * S, 0.004 * S, 1, smooth));
  const rearPanel = makeMesh('box_rear_rib_plate', rearPanelGeo, matTrim);
  rearPanel.position.set(0, L.footH + L.baseH * 0.46, -L.boxD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // 4. Rear Molded Hinge Knuckles & Steel Pins (Back-3/4 Detail)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, smooth));
  const rPin = 0.0048 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.056 * S, 8);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingeXs = [-L.boxW * 0.28, L.boxW * 0.28];
  for (const [hi, hx] of hingeXs.entries()) {
    const sideTag = hi === 0 ? 'r' : 'l';
    const knuckle = makeMesh(`hinge_knuckle_base_${sideTag}`, knuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`hinge_pin_${sideTag}`, pinGeo, matSteel);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // 5. Front Snap-Latch Catch Brackets & Glow Affordance Dots (+Z)
  const latchXs = [-L.boxW * 0.30, L.boxW * 0.30];
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, smooth));
  const dotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [li, lx] of latchXs.entries()) {
    const sideTag = li === 0 ? 'r' : 'l';
    const catchMesh = markNamedPart(makeMesh(`latch_catch_${sideTag}`, catchGeo, matTrim));
    catchMesh.position.set(lx, L.lidHingeY - 0.022 * S, L.boxD * 0.5 + 0.006 * S);
    animGroup.add(catchMesh);

    const dot = makeMesh(`latch_glow_dot_${sideTag}`, dotGeo, matGlow, false);
    dot.position.set(lx, L.lidHingeY - 0.022 * S, L.boxD * 0.5 + 0.014 * S);
    animGroup.add(dot);
  }
  catchGeo.dispose();
  dotGeo.dispose();

  // 6. Articulated Folding Carry Handle on Front Face (+Z)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.footH + L.baseH * 0.44, L.boxD * 0.5 + 0.004 * S], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 15] },
    defaultOpenRatio: 0.15
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [-0.22, 0, 0] });

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, smooth));
  const handleHalfW = 0.072 * S;
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
    boss.position.set(sx * handleHalfW, L.footH + L.baseH * 0.44, L.boxD * 0.5 + 0.005 * S);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const handleBarGeo = makeTaperedTube(
    [
      [-handleHalfW, 0, 0],
      [-handleHalfW, 0, 0.036 * S],
      [-handleHalfW * 0.72, 0, 0.050 * S],
      [handleHalfW * 0.72, 0, 0.050 * S],
      [handleHalfW, 0, 0.036 * S],
      [handleHalfW, 0, 0]
    ],
    0.0072 * S,
    18,
    8,
    { profile: 'round', capEnds: true }
  );
  const handleBar = markNamedPart(makeMesh('carry_handle_bar', handleBarGeo, matLatch));
  handleOffset.add(handleBar);
  handleBarGeo.dispose();

  const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleHalfW * 1.15, 0.020 * S, 0.020 * S, 0.007 * S, 2, smooth));
  const gripPad = makeMesh('carry_handle_grip', gripPadGeo, matTrim);
  gripPad.position.set(0, 0, 0.050 * S);
  handleOffset.add(gripPad);
  gripPadGeo.dispose();

  // 7. Front Brand Badge Decal (+Z)
  const matBadgeDecal = makeCanvasDecal('mat_lure_box_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2C33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2A538';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2A538';
    ctx2d.beginPath();
    ctx2d.ellipse(44, h * 0.5, 20, 11, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.5);
    ctx2d.lineTo(13, h * 0.5 - 10);
    ctx2d.lineTo(13, h * 0.5 + 10);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2C33';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5 - 2, 2.8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANGLER PRO', 74, h * 0.42, w - 88);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('TACKLE SERIES', 74, h * 0.70, w - 88);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('lure_box_front_badge', baseMesh, matBadgeDecal, [0.115 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Internal Removable Plastic Dividers (Dynamic via compartmentCols)
  const divThick = 0.0055 * S;
  const divLongH = (L.baseH - 0.022 * S);
  const divColH = divLongH - 0.006 * S;
  const longDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, divLongH, divThick, 0.002 * S, 1, 2.5));
  const longDiv = markNamedPart(makeMesh('divider_long_center', longDivGeo, matDivider));
  longDiv.position.set(0, L.floorTopY + divLongH * 0.5 - 0.002 * S, 0);
  animGroup.add(longDiv);
  longDivGeo.dispose();

  const colW = L.innerW / L.compartmentCols;
  const halfCellD = (L.innerD - divThick) * 0.5;
  const colDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(divThick, divColH, halfCellD - 0.004 * S, 0.002 * S, 1, 2.5));
  for (let c = 1; c < L.compartmentCols; c++) {
    const dx = -L.innerW * 0.5 + c * colW;
    for (const [rzIdx, rzSign] of [-1, 1].entries()) {
      const colDiv = makeMesh(`divider_col_${c}_${rzIdx === 0 ? 'b' : 'f'}`, colDivGeo, matDivider);
      colDiv.position.set(dx, L.floorTopY + divColH * 0.5 - 0.002 * S, rzSign * (divThick * 0.5 + halfCellD * 0.5));
      animGroup.add(colDiv);
    }
  }
  colDivGeo.dispose();

  // 9. Sculpted Fishing Lures Inside Compartments (Dynamic via hasLureAssortment)
  if (L.hasLureAssortment) {
    const rBobber = Math.min(colW * 0.24, 0.019 * S);
    const crankGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.005 * S, -0.024 * S],
      [0.011 * S, -0.006 * S],
      [0.013 * S, 0.012 * S],
      [0.009 * S, 0.025 * S],
      [0, 0.031 * S]
    ], 10, [1.0, 1.0, 0.72]);
    crankGeo.rotateZ(-Math.PI * 0.5);

    const lipGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.011 * S, 0.0012 * S, 1, 2.4);
    const bobberTopGeo = new THREE.SphereGeometry(rBobber, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52);
    const bobberBotGeo = new THREE.SphereGeometry(rBobber * 0.96, 10, 8, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52);
    const spoonGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 1.55, scaleY: 0.26, scaleZ: 0.78, seed: 11
    });
    const grubGeo = makeTaperedTube(
      [
        [-0.024 * S, 0, -0.006 * S],
        [-0.008 * S, 0.002 * S, 0.008 * S],
        [0.009 * S, 0.001 * S, -0.006 * S],
        [0.023 * S, 0, 0.010 * S]
      ],
      [0.0062 * S, 0.0056 * S, 0.0042 * S, 0.0024 * S],
      14,
      8,
      { profile: 'round', capEnds: true }
    );
    const rRing = 0.005 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0014 * S, 6, 10);
    ringGeo.rotateX(Math.PI * 0.5);

    const frontZ = divThick * 0.5 + halfCellD * 0.5;
    const rearZ = -(divThick * 0.5 + halfCellD * 0.5);
    const lureMats = [matLureA, matLureB, matLureC];
    const heroGlowCol = Math.floor(L.compartmentCols * 0.5);

    for (let c = 0; c < L.compartmentCols; c++) {
      const cx = -L.innerW * 0.5 + (c + 0.5) * colW;
      const yawJitter = (rand() - 0.5) * 0.32;

      // Front row: Crankbait or Hero Glow Squid Lure
      if (c === heroGlowCol) {
        const glowLure = markNamedPart(makeMesh(`lure_night_glow_${c + 1}`, crankGeo, matGlow, false));
        glowLure.position.set(cx, L.floorTopY + 0.012 * S, frontZ);
        glowLure.rotation.y = yawJitter;
        animGroup.add(glowLure);

        const glowLip = makeMesh(`lure_night_lip_${c + 1}`, lipGeo, matClearLid, false);
        glowLip.position.set(cx + 0.028 * S, L.floorTopY + 0.010 * S, frontZ);
        glowLip.rotation.set(0, yawJitter, -0.35);
        animGroup.add(glowLip);
      } else if (c % 2 === 0) {
        const lMat = lureMats[c % lureMats.length];
        const crank = makeMesh(`lure_crankbait_${c + 1}`, crankGeo, lMat);
        crank.position.set(cx, L.floorTopY + 0.012 * S, frontZ);
        crank.rotation.y = yawJitter;
        animGroup.add(crank);

        const ring = makeMesh(`lure_crank_ring_${c + 1}`, ringGeo, matSteel);
        ring.position.set(cx - 0.032 * S, L.floorTopY + 0.008 * S, frontZ);
        animGroup.add(ring);
      } else {
        const grub = makeMesh(`lure_soft_grub_${c + 1}`, grubGeo, matLureB);
        grub.position.set(cx, L.floorTopY + 0.007 * S, frontZ);
        grub.rotation.y = yawJitter + 0.25;
        animGroup.add(grub);
      }

      // Rear row: Two-tone Bobbers & Metallic Spoons
      if (c % 2 === 0) {
        const bTop = makeMesh(`lure_bobber_top_${c + 1}`, bobberTopGeo, matLureA);
        bTop.position.set(cx, L.floorTopY + rBobber, rearZ);
        bTop.rotation.set(0.25, yawJitter, 0.18);
        animGroup.add(bTop);

        const bBot = makeMesh(`lure_bobber_bot_${c + 1}`, bobberBotGeo, matDivider);
        bBot.position.set(cx, L.floorTopY + rBobber, rearZ);
        bBot.rotation.set(0.25, yawJitter, 0.18);
        animGroup.add(bBot);
      } else {
        const spoon = makeMesh(`lure_metal_spoon_${c + 1}`, spoonGeo, matSteel);
        spoon.position.set(cx, L.floorTopY + 0.006 * S, rearZ);
        spoon.rotation.y = yawJitter - 0.2;
        animGroup.add(spoon);

        const sRing = makeMesh(`lure_spoon_ring_${c + 1}`, ringGeo, matLatch);
        sRing.position.set(cx + 0.022 * S, L.floorTopY + 0.005 * S, rearZ);
        animGroup.add(sRing);
      }
    }

    crankGeo.dispose();
    lipGeo.dispose();
    bobberTopGeo.dispose();
    bobberBotGeo.dispose();
    spoonGeo.dispose();
    grubGeo.dispose();
    ringGeo.dispose();
  }

  // 10. Articulated Hinged Clear Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidW = L.boxW + 0.008 * S;
  const lidD = L.boxD + 0.008 * S;
  const lidCenterZ = L.boxD * 0.5;

  // Perimeter Lid Frame (4 stepped bezel rails around open clear window)
  const frontBackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, L.lidH, L.rimT, 0.006 * S, 2, smooth));
  const lidFrontRail = markNamedPart(makeMesh('lid_rim_front', frontBackRailGeo, matBody));
  lidFrontRail.position.set(0, L.lidH * 0.5, lidCenterZ + lidD * 0.5 - L.rimT * 0.5);
  lidOffset.add(lidFrontRail);

  const lidBackRail = makeMesh('lid_rim_back', frontBackRailGeo, matBody);
  lidBackRail.position.set(0, L.lidH * 0.5, lidCenterZ - lidD * 0.5 + L.rimT * 0.5);
  lidOffset.add(lidBackRail);
  frontBackRailGeo.dispose();

  const sideRailLen = lidD - L.rimT * 2 + 0.004 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimT, L.lidH - 0.004 * S, sideRailLen, 0.005 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`lid_rim_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBody);
    sideRail.position.set(sx * (lidW * 0.5 - L.rimT * 0.5), L.lidH * 0.5, lidCenterZ);
    lidOffset.add(sideRail);
  }
  sideRailGeo.dispose();

  // Translucent Polycarbonate Clear Viewing Window
  const winW = lidW - L.rimT * 1.85;
  const winD = lidD - L.rimT * 1.85;
  const clearWinGeo = makeRoundedBox(winW, 0.010 * S, winD, 0.004 * S, 2, smooth);
  const clearWin = markNamedPart(makeMesh('lid_clear_window', clearWinGeo, matClearLid, false));
  clearWin.position.set(0, L.lidH - 0.006 * S, lidCenterZ);
  lidOffset.add(clearWin);
  clearWinGeo.dispose();

  // Top Stacking Ribs & Lid-Side Latch Clasps + Hinge Ears
  const stackRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, winD * 0.72, 0.003 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const sRib = makeMesh(`lid_stack_rib_${sx > 0 ? 'l' : 'r'}`, stackRibGeo, matTrim);
    sRib.position.set(sx * (lidW * 0.5 - L.rimT * 0.5), L.lidH + 0.002 * S, lidCenterZ);
    lidOffset.add(sRib);
  }
  stackRibGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, smooth));
  for (const [li, lx] of latchXs.entries()) {
    const sideTag = li === 0 ? 'r' : 'l';
    const clasp = markNamedPart(makeMesh(`lid_latch_clasp_${sideTag}`, claspGeo, matLatch));
    clasp.position.set(lx, 0.002 * S, L.boxD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  const lidHingeEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, smooth));
  for (const [hi, hx] of hingeXs.entries()) {
    const sideTag = hi === 0 ? 'r' : 'l';
    const ear = makeMesh(`lid_hinge_ear_${sideTag}`, lidHingeEarGeo, matLatch);
    ear.position.set(hx, 0.007 * S, -0.006 * S);
    lidOffset.add(ear);
  }
  lidHingeEarGeo.dispose();

  // Top Lid Molded Ruler Decal (mounted on lidFrontRail so it rotates with lid)
  const matRulerDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2C33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E9F0F2';
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= 20; i++) {
      const tx = 14 + (i / 20) * (w - 28);
      const tickH = i % 5 === 0 ? h * 0.48 : h * 0.26;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, 0);
      ctx2d.lineTo(tx, tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2A538';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('0   5   10   15   20 CM', w * 0.5, h - 4, w - 20);
  }, { width: 256, height: 48, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('lure_box_ruler_decal', lidFrontRail, matRulerDecal, [L.boxW * 0.58, L.rimT * 0.72], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // 11. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorTopY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.floorTopY + 0.018 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.28, L.floorTopY + 0.018 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lure_box',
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