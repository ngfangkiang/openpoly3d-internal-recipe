// Asset: mechanic_tool_box | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Two-tier steel mechanic tool chest with hollow vaulted lid, prismatic lower drawer, forged tool kit, and work LED.
// Rig: hinge_mechanism (lid_pivot + drawer_pivot) | Align: bottom-only | PBR: vinyl_chibi industrial steel ladder.

export const meta = {
  id: 'mechanic_tool_box',
  name: 'Mechanic Tool Box',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['mechanic', 'toolbox', 'workshop', 'garage', 'crafting', 'tools', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper tool cavity tray for storing wrenches, diagnostic scanners, or small pickups',
    slot_1: 'Sliding lower drawer compartment for sockets, fasteners, or spare parts',
    top_stack: 'Top crown of closed lid for stacking manuals, oil cans, or small workshop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_garage',
      options: ['crimson_garage', 'cobalt_pro', 'safety_yellow', 'olive_field']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasToolKit: {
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
      label: 'Crimson Garage Toolbox',
      values: { colorway: 'crimson_garage', accentColor: '', boxWidth: 0.74, hasToolKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Box',
      values: { colorway: 'olive_field', accentColor: '', boxWidth: 0.56, hasToolKit: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Pro Mechanic Chest',
      values: { colorway: 'cobalt_pro', accentColor: '', boxWidth: 0.92, hasToolKit: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Open Chest',
      values: { colorway: 'crimson_garage', accentColor: '#00E5FF', boxWidth: 0.78, hasToolKit: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Safety Empty Chest',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', boxWidth: 0.86, hasToolKit: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hydraulic_floor_jack',
    'workshop_bench_vise',
    'motor_oil_jerrycan',
    'portable_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_garage', 'cobalt_pro', 'safety_yellow', 'olive_field'], 'crimson_garage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.56, 0.92, 0.74);
  const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasToolKit, openAmount, nightMode, scale: scaleVal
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
    crimson_garage: { paint: '#C9323B', darkSteel: '#343B44', chrome: '#C4CFD9', grip: '#E08E26', wood: '#9C6B3F', rubber: '#262A30', led: '#00E5FF' },
    cobalt_pro:     { paint: '#265BB8', darkSteel: '#2E343D', chrome: '#C8D3DE', grip: '#D94148', wood: '#A27044', rubber: '#23272D', led: '#FF9E2C' },
    safety_yellow:  { paint: '#E0A422', darkSteel: '#2B3038', chrome: '#C0CBD6', grip: '#C93B4B', wood: '#8E5E36', rubber: '#20242A', led: '#00E5FF' },
    olive_field:    { paint: '#4A6342', darkSteel: '#313732', chrome: '#B8C2C8', grip: '#D47B2A', wood: '#8A5D36', rubber: '#242824', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_garage;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.38 * S;
  const footH = 0.028 * S;
  const lowerH = 0.165 * S;
  const upperH = 0.175 * S;
  const wallT = 0.024 * S;
  const upperW = boxW - 0.012 * S;
  const upperD = boxD - 0.012 * S;
  const lidH = 0.068 * S;
  const lidArchH = 0.056 * S;
  const lidHingeY = footH + lowerH + upperH;
  const lidHingeZ = -upperD * 0.5;
  const drawerW = boxW - wallT * 2 - 0.018 * S;
  const drawerH = lowerH - wallT * 2 - 0.016 * S;
  const drawerD = boxD * 0.72;
  const drawerSlideMax = boxD * 0.56;
  const drawerY = footH + lowerH * 0.5;
  const drawerRestZ = boxD * 0.5 - drawerD * 0.5 - 0.014 * S;
  const cavityFloorY = footH + lowerH + upperH * 0.22;

  const L = strictLayout({
    S, boxW, boxD, footH, lowerH, upperH, wallT,
    upperW, upperD, lidH, lidArchH, lidHingeY, lidHingeZ,
    drawerW, drawerH, drawerD, drawerSlideMax, drawerY, drawerRestZ, cavityFloorY,
    hasToolKit
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matPaint = makeMat('mat_tb_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.36, metalness: 0.22, hdrMetalness: 0.38,
    clearcoat: 0.35, clearcoatRoughness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: weatherVal
  });
  const matDarkSteel = makeMat('mat_tb_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: weatherVal
  });
  const matChrome = makeMat('mat_tb_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_tb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_tb_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_tb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLed = makeMat('mat_tb_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_garage;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tb_paint) matByName.mat_tb_paint.color.set(p.paint);
    if (matByName.mat_tb_dark_steel) matByName.mat_tb_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_tb_chrome) matByName.mat_tb_chrome.color.set(p.chrome);
    if (matByName.mat_tb_rubber) matByName.mat_tb_rubber.color.set(p.rubber);
    if (matByName.mat_tb_grip) matByName.mat_tb_grip.color.set(p.grip);
    if (matByName.mat_tb_wood) matByName.mat_tb_wood.color.set(p.wood);
    if (matByName.mat_tb_led) {
      matByName.mat_tb_led.color.set(lHex);
      setDayEmissive(matByName.mat_tb_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tb_led, lHex, 1.45);
    }
  });

  const lowerGeo = makeRecessedPanel(L.boxW, L.lowerH, L.boxD, L.wallT, L.boxD * 0.78, 0.010 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('toolbox_lower_cabinet', lowerGeo, matPaint));
  lowerMesh.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const upperGeo = makeRecessedPanel(L.upperW, L.upperH, L.upperD, L.wallT, L.upperH * 0.80, 0.010 * S, { upAxis: '+y' });
  const upperMesh = markNamedPart(makeMesh('toolbox_upper_tray', upperGeo, matPaint));
  upperMesh.position.set(0, L.footH + L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.022 * S, L.boxD + 0.016 * S, 0.006 * S, 2, smoothVal));
  const waistBand = makeMesh('toolbox_waist_trim', waistBandGeo, matDarkSteel);
  waistBand.position.set(0, L.footH + L.lowerH, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const linerGeo = makeRoundedBox(L.upperW - L.wallT * 2 - 0.012 * S, 0.012 * S, L.upperD - L.wallT * 2 - 0.012 * S, 0.004 * S, 1, 2.5);
  const linerMesh = makeMesh('toolbox_foam_liner', linerGeo, matRubber);
  linerMesh.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = makeRoundedBox(0.082 * S, L.footH, 0.082 * S, 0.010 * S, 2, smoothVal);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.lowerH + L.upperH + 0.008 * S, 0.036 * S, 0.008 * S, 2, smoothVal));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`toolbox_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const guard = makeMesh(`toolbox_corner_${tag}`, cornerGeo, matDarkSteel);
      guard.position.set(sx * (L.boxW * 0.5 - 0.008 * S), L.footH + (L.lowerH + L.upperH) * 0.5, sz * (L.boxD * 0.5 - 0.008 * S));
      animGroup.add(guard);

      for (const [ryIdx, ry] of [[1, L.footH + L.lowerH * 0.28], [2, L.footH + L.lowerH + L.upperH * 0.76]]) {
        const rv = makeMesh(`toolbox_rivet_${tag}_${ryIdx}`, rivetGeo, matChrome);
        rv.position.set(sx * (L.boxW * 0.5 - 0.008 * S), ry, sz * (L.boxD * 0.5 + 0.011 * S));
        animGroup.add(rv);
      }
    }

    const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.145 * S, 0.006 * S, 1, 2.8));
    const sideMount = makeMesh(`toolbox_side_mount_${sx > 0 ? 'l' : 'r'}`, sideMountGeo, matDarkSteel);
    sideMount.position.set(sx * (L.upperW * 0.5 + 0.006 * S), L.footH + L.lowerH + L.upperH * 0.52, 0);
    animGroup.add(sideMount);
    sideMountGeo.dispose();

    const bailPts = [
      [sx * (L.upperW * 0.5 + 0.008 * S), L.footH + L.lowerH + L.upperH * 0.52, -0.052 * S],
      [sx * (L.upperW * 0.5 + 0.036 * S), L.footH + L.lowerH + L.upperH * 0.44, -0.046 * S],
      [sx * (L.upperW * 0.5 + 0.040 * S), L.footH + L.lowerH + L.upperH * 0.42, 0],
      [sx * (L.upperW * 0.5 + 0.036 * S), L.footH + L.lowerH + L.upperH * 0.44, 0.046 * S],
      [sx * (L.upperW * 0.5 + 0.008 * S), L.footH + L.lowerH + L.upperH * 0.52, 0.052 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 14, 8);
    const bailMesh = makeMesh(`toolbox_side_bail_${sx > 0 ? 'l' : 'r'}`, bailGeo, matChrome);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.072 * S, 8);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.upperW * 0.28], [2, L.upperW * 0.28]]) {
    const knuckle = makeMesh(`toolbox_rear_hinge_pin_${hIdx}`, hingeKnuckleGeo, matChrome);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);

    const leaf = makeMesh(`toolbox_rear_hinge_leaf_${hIdx}`, hingeLeafGeo, matDarkSteel);
    leaf.position.set(hx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(leaf);
  }
  hingeKnuckleGeo.dispose(); hingeLeafGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const latchBailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (const [lIdx, lx] of [[1, -L.upperW * 0.28], [2, L.upperW * 0.28]]) {
    const lBase = makeMesh(`toolbox_latch_base_${lIdx}`, latchBaseGeo, matDarkSteel);
    lBase.position.set(lx, L.lidHingeY - 0.044 * S, L.upperD * 0.5 + 0.007 * S);
    animGroup.add(lBase);

    const lBail = makeMesh(`toolbox_latch_clasp_${lIdx}`, latchBailGeo, matChrome);
    lBail.position.set(lx, L.lidHingeY - 0.036 * S, L.upperD * 0.5 + 0.018 * S);
    animGroup.add(lBail);
  }
  latchBaseGeo.dispose(); latchBailGeo.dispose();

  const lockBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const lockBezel = markNamedPart(makeMesh('toolbox_lock_bezel', lockBezelGeo, matDarkSteel));
  lockBezel.position.set(0, L.lidHingeY - 0.038 * S, L.upperD * 0.5 + 0.007 * S);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockCylGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10);
  const lockCyl = makeMesh('toolbox_lock_cylinder', lockCylGeo, matChrome);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(-0.012 * S, L.lidHingeY - 0.038 * S, L.upperD * 0.5 + 0.014 * S);
  animGroup.add(lockCyl);
  lockCylGeo.dispose();

  const ledLensGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.012 * S, 10);
  const ledLens = markNamedPart(makeMesh('toolbox_status_led', ledLensGeo, matLed, false));
  ledLens.rotation.x = Math.PI * 0.5;
  ledLens.position.set(0.016 * S, L.lidHingeY - 0.038 * S, L.upperD * 0.5 + 0.015 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_tb_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DCE4';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E04048';
    ctx2d.fillRect(24, 24, w - 48, 22);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-MECH', w * 0.5, h * 0.54, w - 64);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HEAVY DUTY SERIES 10', w * 0.5, h * 0.80, w - 64);
  }, { width: 512, height: 160, roughness: 0.30, metalness: 0.40 });

  mountSurfaceDecal('toolbox_front_nameplate', upperMesh, matBadgeDecal, [0.22 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_tb_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0B429';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 8);
      ctx2d.lineTo(x + 18, 8);
      ctx2d.lineTo(x - 10, 34);
      ctx2d.lineTo(x - 28, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 45 KG // METRIC', w * 0.5, h * 0.64, w - 48);
  }, { width: 512, height: 128, roughness: 0.52, metalness: 0.15 });

  mountSurfaceDecal('toolbox_rear_stencil', lowerMesh, matRearStencil, [0.28 * S, 0.070 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [0, L.drawerY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('toolbox_drawer_tray', drawerBoxGeo, matDarkSteel));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.006 * S, 2, smoothVal));
  const drawerFace = makeMesh('toolbox_drawer_face', drawerFaceGeo, matPaint);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.76, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const drawerPull = markNamedPart(makeMesh('toolbox_drawer_pull', drawerPullGeo, matChrome));
  drawerPull.position.set(0, 0.006 * S, L.drawerD * 0.5 + 0.024 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  const railGeo = makeRoundedBox(0.008 * S, 0.022 * S, L.drawerD * 0.92, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`toolbox_drawer_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
    rail.position.set(sx * (L.drawerW * 0.5 + 0.004 * S), 0, 0);
    drawerOffset.add(rail);
  }
  railGeo.dispose();

  if (L.hasToolKit) {
    const toolBaseY = L.cavityFloorY + 0.014 * S;

    const wrenchPts = [
      [-0.145 * S, 0.016 * S], [-0.115 * S, 0.028 * S], [-0.088 * S, 0.014 * S],
      [0.088 * S, 0.012 * S], [0.116 * S, 0.024 * S], [0.142 * S, 0.010 * S],
      [0.142 * S, -0.010 * S], [0.116 * S, -0.024 * S], [0.088 * S, -0.012 * S],
      [-0.088 * S, -0.014 * S], [-0.115 * S, -0.028 * S], [-0.145 * S, -0.016 * S],
      [-0.122 * S, -0.010 * S], [-0.122 * S, 0.010 * S]
    ];
    const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wrenchPts, 0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const wrenchMesh = markNamedPart(makeMesh('tool_combo_wrench', wrenchGeo, matChrome));
    wrenchMesh.position.set(-L.upperW * 0.14, toolBaseY + 0.008 * S, 0.068 * S);
    wrenchMesh.rotation.y = 0.08;
    animGroup.add(wrenchMesh);
    wrenchGeo.dispose();

    const ratchetShaftGeo = makeRoundedBox(0.18 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
    const ratchetShaft = makeMesh('tool_ratchet_shaft', ratchetShaftGeo, matChrome);
    ratchetShaft.position.set(L.upperW * 0.04, toolBaseY + 0.010 * S, 0.008 * S);
    ratchetShaft.rotation.y = -0.05;
    animGroup.add(ratchetShaft);
    ratchetShaftGeo.dispose();

    const ratchetHeadGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.022 * S, 12);
    const ratchetHead = markNamedPart(makeMesh('tool_ratchet_head', ratchetHeadGeo, matDarkSteel));
    ratchetHead.position.set(L.upperW * 0.04 + 0.095 * S, toolBaseY + 0.012 * S, 0.012 * S);
    animGroup.add(ratchetHead);
    ratchetHeadGeo.dispose();

    const ratchetGripGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0.006 * S], [0.016 * S, 0.048 * S], [0.014 * S, 0.096 * S], [0, 0.104 * S]
    ], 10);
    const ratchetGrip = makeMesh('tool_ratchet_grip', ratchetGripGeo, matGrip);
    ratchetGrip.rotation.z = Math.PI * 0.5;
    ratchetGrip.position.set(L.upperW * 0.04 - 0.072 * S, toolBaseY + 0.012 * S, 0.004 * S);
    animGroup.add(ratchetGrip);
    ratchetGripGeo.dispose();

    const hammerHandleGeo = makeRoundedBox(0.24 * S, 0.020 * S, 0.024 * S, 0.007 * S, 2, smoothVal);
    const hammerHandle = markNamedPart(makeMesh('tool_hammer_handle', hammerHandleGeo, matWood));
    hammerHandle.position.set(-L.upperW * 0.04, toolBaseY + 0.014 * S, -0.068 * S);
    hammerHandle.rotation.y = 0.04;
    animGroup.add(hammerHandle);
    hammerHandleGeo.dispose();

    const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, 0.088 * S, 0.007 * S, 2, smoothVal));
    const hammerHead = makeMesh('tool_hammer_head', hammerHeadGeo, matDarkSteel);
    hammerHead.position.set(-L.upperW * 0.04 + 0.112 * S, toolBaseY + 0.018 * S, -0.072 * S);
    hammerHead.rotation.y = 0.04;
    animGroup.add(hammerHead);
    hammerHeadGeo.dispose();

    const sdGripGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.008 * S], [0.015 * S, 0.042 * S], [0.011 * S, 0.082 * S], [0, 0.088 * S]
    ], 10);
    const sdShaftGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.115 * S, 8);
    for (const [sdIdx, szOff] of [[1, 0.036 * S], [2, -0.026 * S]]) {
      const sdX = -L.upperW * 0.24;
      const sdG = makeMesh(`tool_screwdriver_grip_${sdIdx}`, sdGripGeo, sdIdx === 1 ? matGrip : matRubber);
      sdG.rotation.z = -Math.PI * 0.5;
      sdG.position.set(sdX - 0.048 * S, toolBaseY + 0.013 * S, szOff);
      animGroup.add(sdG);

      const sdS = makeMesh(`tool_screwdriver_shaft_${sdIdx}`, sdShaftGeo, matChrome);
      sdS.rotation.z = Math.PI * 0.5;
      sdS.position.set(sdX + 0.088 * S, toolBaseY + 0.013 * S, szOff);
      animGroup.add(sdS);
    }
    sdGripGeo.dispose(); sdShaftGeo.dispose();

    const drawerFloorY = -L.drawerH * 0.34;
    const socketRailGeo = makeRoundedBox(L.drawerW * 0.72, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.5);
    const socketRail = makeMesh('drawer_socket_rail', socketRailGeo, matDarkSteel);
    socketRail.position.set(0, drawerFloorY + 0.006 * S, -0.038 * S);
    drawerOffset.add(socketRail);
    socketRailGeo.dispose();

    for (let si = 0; si < 5; si++) {
      const rSock = (0.010 + si * 0.0018) * S;
      const sockH = (0.028 + si * 0.003) * S;
      const sockGeo = new THREE.CylinderGeometry(rSock, rSock, sockH, 10);
      const sock = makeMesh(`drawer_socket_cup_${si + 1}`, sockGeo, matChrome);
      sock.position.set((-0.14 + si * 0.070) * S, drawerFloorY + 0.010 * S + sockH * 0.5, -0.038 * S);
      drawerOffset.add(sock);
      sockGeo.dispose();
    }

    const hexBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 6);
    for (const [bi, bx, bz] of [[1, -0.09, 0.042], [2, 0.01, 0.052], [3, 0.11, 0.038]]) {
      const nut = makeMesh(`drawer_hex_nut_${bi}`, hexBoltGeo, matChrome);
      nut.position.set(bx * S, drawerFloorY + 0.008 * S, bz * S);
      drawerOffset.add(nut);
    }
    hexBoltGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.upperW, L.upperW * 0.88, L.lidH, L.upperD, L.upperD * 0.86, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('toolbox_lid_shell', lidGeo, matPaint));
  lidMesh.position.set(0, L.lidH * 0.5, L.upperD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.048 * S, 0.048 * S, L.lidH + 0.012 * S,
    L.upperD + 0.018 * S, L.upperD * 0.86 + 0.018 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.upperW * 0.28], [2, L.upperW * 0.28]]) {
    const band = makeMesh(`toolbox_lid_rib_${bIdx}`, lidBandGeo, matDarkSteel);
    band.position.set(bx, L.lidH * 0.5, L.upperD * 0.5);
    lidOffset.add(band);

    const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.6));
    const tongue = makeMesh(`toolbox_lid_tongue_${bIdx}`, tongueGeo, matChrome);
    tongue.position.set(bx, 0.012 * S, L.upperD + 0.014 * S);
    lidOffset.add(tongue);
    tongueGeo.dispose();
  }
  lidBandGeo.dispose();

  const crownY = L.lidH + L.lidArchH;
  const handleSpanX = Math.min(L.upperW * 0.34, 0.26 * S);
  const handleTopY = crownY + 0.072 * S;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`toolbox_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matDarkSteel);
    br.position.set(sx * handleSpanX, crownY + 0.004 * S, L.upperD * 0.5);
    lidOffset.add(br);

    makeStrutBetween(
      `toolbox_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * handleSpanX, crownY + 0.008 * S, L.upperD * 0.5],
      [sx * handleSpanX, handleTopY, L.upperD * 0.5],
      0.010 * S, matChrome, { embed: 0.008 * S, radialSeg: 10, parent: lidOffset }
    );
  }
  bracketGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-handleSpanX, handleTopY, L.upperD * 0.5],
    [0, handleTopY + 0.004 * S, L.upperD * 0.5],
    [handleSpanX, handleTopY, L.upperD * 0.5]
  ], 0.0115 * S, 10, 10);
  const handleBar = markNamedPart(makeMesh('toolbox_carry_handle_bar', handleBarGeo, matChrome));
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  const handleSleeveGeo = makeRoundedBox(handleSpanX * 1.15, 0.032 * S, 0.034 * S, 0.012 * S, 2, smoothVal);
  const handleSleeve = markNamedPart(makeMesh('toolbox_carry_handle_grip', handleSleeveGeo, matRubber));
  handleSleeve.position.set(0, handleTopY + 0.002 * S, L.upperD * 0.5);
  lidOffset.add(handleSleeve);
  handleSleeveGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, handleTopY + 0.022 * S, L.upperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_toolbox_body',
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