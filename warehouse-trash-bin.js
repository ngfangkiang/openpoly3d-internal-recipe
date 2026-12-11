// Asset: warehouse_trash_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial rolling warehouse trash bin with hollow cavity, vaulted hinged lid, foot pedal, and smart fill-level beacon.

export const meta = {
  id: 'warehouse_trash_bin',
  name: 'Warehouse Trash Bin',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'waste_receptacle', 'customizable_colorway'],
  sceneTags: ['warehouse', 'industrial', 'trash', 'bin', 'logistics', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for trash bags, scrap items, or loot drops',
    top_stack: 'Top center of closed lid for stacking clipboards, cones, or small parcels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_olive',
      options: ['industrial_olive', 'safety_yellow', 'hazmat_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.88,
      step: 0.02
    },
    hasTrashFill: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Olive Bin',
      values: { colorway: 'industrial_olive', accentColor: '', binWidth: 0.68, hasTrashFill: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'hazmat_slate', accentColor: '', binWidth: 0.54, hasTrashFill: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Safety Dumpster',
      values: { colorway: 'safety_yellow', accentColor: '', binWidth: 0.88, hasTrashFill: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Smart Bin',
      values: { colorway: 'hazmat_slate', accentColor: '#00E5FF', binWidth: 0.72, hasTrashFill: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Yellow Bin',
      values: { colorway: 'safety_yellow', accentColor: '#FF9E2C', binWidth: 0.82, hasTrashFill: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'warehouse_wooden_pallet',
    'industrial_hazard_barrel',
    'cardboard_shipping_box_stack',
    'warehouse_safety_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeVaultedChestBox, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_olive', 'safety_yellow', 'hazmat_slate'], 'industrial_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.54, 0.88, 0.68);
  const hasTrashFill = options.hasTrashFill !== undefined ? Boolean(options.hasTrashFill) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrashFill, openAmount, nightMode, scale: scaleVal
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
    industrial_olive: { body: '#3E6B4F', lid: '#2F363F', accent: '#E8A328', steel: '#A8B4C0', rubber: '#262B32', bag: '#313740', card: '#B28452', led: '#FF9E2C' },
    safety_yellow:    { body: '#D49A2A', lid: '#2C323B', accent: '#363E48', steel: '#B4C0CC', rubber: '#23272E', bag: '#2D343D', card: '#A87C4D', led: '#FF9E2C' },
    hazmat_slate:     { body: '#385A7C', lid: '#282E36', accent: '#D64545', steel: '#B0BCC8', rubber: '#22262C', bag: '#343B44', card: '#AE8050', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyD = 0.60 * S;
  const bodyH = 0.80 * S;
  const wallT = 0.044 * S;
  const cavityDepth = bodyH * 0.80;
  const rWheel = 0.092 * S;
  const wheelTireW = 0.052 * S;
  const baseClearY = 0.072 * S;
  const bodyCenterY = baseClearY + bodyH * 0.5;
  const rimY = baseClearY + bodyH;
  const cavityFloorY = rimY - cavityDepth;
  const lidW = bodyW + 0.046 * S;
  const lidD = bodyD + 0.048 * S;
  const lidH = 0.072 * S;
  const lidArchH = 0.088 * S;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 - 0.014 * S;
  const axleZ = -bodyD * 0.5 - 0.018 * S;
  const pushBarY = rimY - 0.072 * S;
  const pushBarZ = -bodyD * 0.5 - 0.108 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, wallT, cavityDepth, rWheel, wheelTireW,
    baseClearY, bodyCenterY, rimY, cavityFloorY,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ,
    axleZ, pushBarY, pushBarZ, smooth
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matAccent = makeMat('mat_bin_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.42, metalness: 0.08
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matBag = makeMat('mat_bin_trash_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.36, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCardboard = makeMat('mat_bin_cardboard', 'wood_natural', {
    color: pal.card, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matLed = makeMat('mat_bin_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_accent) matByName.mat_bin_accent.color.set(p.accent);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_trash_bag) matByName.mat_bin_trash_bag.color.set(p.bag);
    if (matByName.mat_bin_cardboard) matByName.mat_bin_cardboard.color.set(p.card);
    if (matByName.mat_bin_status_led) {
      matByName.mat_bin_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bin_status_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Bin Body
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Stepped Upper Rim Collar (4 non-coplanar outer rails)
  const rimThickH = 0.056 * S;
  const rimOut = 0.024 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + rimOut * 2, rimThickH, rimOut + 0.016 * S, 0.010 * S, 2, L.smooth));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rail = makeMesh(`bin_rim_${tag}`, rimFBGeo, matBody);
    rail.position.set(0, L.rimY - rimThickH * 0.5 - 0.008 * S, sz * (L.bodyD * 0.5 + rimOut * 0.5 - 0.004 * S));
    animGroup.add(rail);
  }
  rimFBGeo.dispose();

  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimOut + 0.016 * S, rimThickH - 0.006 * S, L.bodyD - 0.010 * S, 0.009 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`bin_rim_${tag}`, rimSideGeo, matBody);
    rail.position.set(sx * (L.bodyW * 0.5 + rimOut * 0.5 - 0.004 * S), L.rimY - rimThickH * 0.5 - 0.008 * S, 0);
    animGroup.add(rail);
  }
  rimSideGeo.dispose();

  // 3. Structural Molded Ribs & Corner Bumpers
  const ribFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.68, 0.024 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const ribF = makeMesh(`bin_rib_front_${sx > 0 ? 'l' : 'r'}`, ribFBGeo, matBody);
    ribF.position.set(sx * L.bodyW * 0.36, L.bodyCenterY - 0.02 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(ribF);

    const ribB = makeMesh(`bin_rib_back_${sx > 0 ? 'l' : 'r'}`, ribFBGeo, matBody);
    ribB.position.set(sx * L.bodyW * 0.30, L.bodyCenterY - 0.02 * S, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(ribB);
  }
  ribFBGeo.dispose();

  const ribSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.68, 0.038 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ribS = makeMesh(`bin_rib_side_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribSideGeo, matBody);
      ribS.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY - 0.02 * S, sz * L.bodyD * 0.24);
      animGroup.add(ribS);
    }
  }
  ribSideGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.11 * S, 0.064 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`bin_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.baseClearY + 0.055 * S, sz * (L.bodyD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 4. Front Grounding Feet, Foot Pedal & Forklift Catch Bar
  const footH = L.baseClearY + 0.018 * S;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, footH, 0.11 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const foot = makeMesh(`bin_front_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matRubber);
    foot.position.set(sx * (L.bodyW * 0.5 - 0.11 * S), footH * 0.5, L.bodyD * 0.5 - 0.09 * S);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.072 * S, 0.007 * S, 2, L.smooth));
  const pedalMesh = markNamedPart(makeMesh('bin_foot_pedal', pedalGeo, matAccent));
  pedalMesh.position.set(0, 0.032 * S, L.bodyD * 0.5 + 0.058 * S);
  animGroup.add(pedalMesh);
  pedalGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bin_pedal_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.062 * S, 0.032 * S, L.bodyD * 0.5 + 0.045 * S],
      [sx * 0.062 * S, L.baseClearY + 0.025 * S, L.bodyD * 0.5 - 0.025 * S],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
  }

  const liftBarY = L.baseClearY + L.bodyH * 0.24;
  const liftBarZ = L.bodyD * 0.5 + 0.036 * S;
  const liftBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const lb = makeMesh(`bin_lift_bracket_${sx > 0 ? 'l' : 'r'}`, liftBracketGeo, matSteel);
    lb.position.set(sx * L.bodyW * 0.24, liftBarY, L.bodyD * 0.5 + 0.016 * S);
    animGroup.add(lb);
  }
  liftBracketGeo.dispose();

  markNamedPart(makeStrutBetween(
    'bin_lift_bar',
    [-L.bodyW * 0.25, liftBarY, liftBarZ],
    [L.bodyW * 0.25, liftBarY, liftBarZ],
    0.013 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
  ));

  // 5. Rear Rolling Wheels, Axle & Push Handle (Back-3/4 Polish)
  const wheelX = L.bodyW * 0.5 + L.wheelTireW * 0.5 + 0.014 * S;
  markNamedPart(makeStrutBetween(
    'bin_rear_axle',
    [-wheelX, L.rWheel, L.axleZ],
    [wheelX, L.rWheel, L.axleZ],
    0.016 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
  ));

  const axleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.088 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const ab = makeMesh(`bin_axle_bracket_${sx > 0 ? 'l' : 'r'}`, axleBracketGeo, matSteel);
    ab.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), L.rWheel + 0.012 * S, -L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(ab);
  }
  axleBracketGeo.dispose();

  const hw = L.wheelTireW * 0.5;
  const wheelGeo = makeLatheProfile([
    [0, -hw],
    [L.rWheel * 0.62, -hw],
    [L.rWheel * 0.92, -hw * 0.92],
    [L.rWheel, -hw * 0.62],
    [L.rWheel, hw * 0.62],
    [L.rWheel * 0.92, hw * 0.92],
    [L.rWheel * 0.62, hw],
    [0, hw]
  ], 18);
  const hubGeo = makeLatheProfile([
    [0, -hw - 0.008 * S],
    [L.rWheel * 0.44, -hw - 0.008 * S],
    [L.rWheel * 0.50, -hw * 0.5],
    [L.rWheel * 0.50, hw * 0.5],
    [L.rWheel * 0.44, hw + 0.008 * S],
    [0, hw + 0.008 * S]
  ], 14);

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const wheel = markNamedPart(makeMesh(`bin_wheel_${tag}`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(sx * wheelX, L.rWheel, L.axleZ);
    animGroup.add(wheel);

    const hub = makeMesh(`bin_wheel_hub_${tag}`, hubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * wheelX, L.rWheel, L.axleZ);
    animGroup.add(hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bin_push_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bodyW * 0.34, L.pushBarY, -L.bodyD * 0.5 + 0.018 * S],
      [sx * L.bodyW * 0.34, L.pushBarY, L.pushBarZ],
      0.015 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
  }
  markNamedPart(makeStrutBetween(
    'bin_push_bar',
    [-L.bodyW * 0.36, L.pushBarY, L.pushBarZ],
    [L.bodyW * 0.36, L.pushBarY, L.pushBarZ],
    0.016 * S, matSteel, { parent: animGroup, embed: 0.006 * S }
  ));
  makeStrutBetween(
    'bin_push_grip',
    [-L.bodyW * 0.22, L.pushBarY, L.pushBarZ],
    [L.bodyW * 0.22, L.pushBarY, L.pushBarZ],
    0.022 * S, matRubber, { parent: animGroup, embed: 0.0 }
  );

  // 6. Smart Fill-Level Status Beacon (Localized Emissive Affordance)
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.024 * S, 0.006 * S, 2, L.smooth));
  const bezel = makeMesh('bin_status_bezel', bezelGeo, matLid);
  bezel.position.set(0, L.rimY - 0.036 * S, L.bodyD * 0.5 + rimOut + 0.008 * S);
  animGroup.add(bezel);
  bezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.095 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('bin_status_led', ledGeo, matLed, false));
  ledStrip.position.set(0, L.rimY - 0.036 * S, L.bodyD * 0.5 + rimOut + 0.018 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // 7. Industrial Stencil Decals (Front Hazard/Waste Badge & Rear Asset Tag)
  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A328';
    ctx2d.fillRect(0, 0, w, 44);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -40; x < w + 40; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 2, 44);
      ctx2d.lineTo(x - 20, 44);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8A328';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAREHOUSE', w * 0.5, 92, w - 36);
    ctx2d.fillStyle = '#E8A328';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('WASTE 04', w * 0.5, 146, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SORT & RECYCLE', w * 0.5, 202, w - 36);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('bin_front_stencil', bodyMesh, matFrontDecal, [L.bodyW * 0.48, L.bodyH * 0.34], {
    face: '+z',
    offsetUV: [0, 0.085 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_bin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAY-B / 240L', w * 0.5, h * 0.36, w - 24);
    for (let i = 0; i < 16; i++) {
      const bw = (i % 3 === 0) ? 6 : 3;
      ctx2d.fillRect(24 + i * 13, h * 0.56, bw, h * 0.28);
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('bin_rear_tag', bodyMesh, matRearDecal, [L.bodyW * 0.36, L.bodyH * 0.16], {
    face: '-z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional Interior Trash Fill (Bags & Folded Cardboard)
  if (hasTrashFill) {
    const innerW = L.bodyW - L.wallT * 2.4;
    const innerD = L.bodyD - L.wallT * 2.4;

    const mainBagGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.36, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8, scaleX: 1.05, scaleY: 0.92, scaleZ: 0.96, seed: 11
    });
    const mainBag = markNamedPart(makeMesh('bin_trash_bag_main', mainBagGeo, matBag));
    mainBag.position.set(-innerW * 0.10, L.rimY - 0.16 * S, 0.02 * S);
    animGroup.add(mainBag);
    mainBagGeo.dispose();

    const knotGeo = makeSmoothBlob(0.055 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 19
    });
    const knot = makeMesh('bin_trash_bag_knot', knotGeo, matBag);
    knot.position.set(-innerW * 0.10, L.rimY - 0.005 * S, 0.02 * S);
    animGroup.add(knot);
    knotGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
    const tie = makeMesh('bin_trash_bag_tie', tieGeo, matAccent);
    tie.rotation.x = Math.PI * 0.5;
    tie.position.set(-innerW * 0.10, L.rimY - 0.038 * S, 0.02 * S);
    animGroup.add(tie);
    tieGeo.dispose();

    const sideBagGeo = makeSmoothBlob(Math.min(innerW, innerD) * 0.25, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.1, scaleX: 0.95, scaleY: 0.85, scaleZ: 1.05, seed: 23
    });
    const sideBag = makeMesh('bin_trash_bag_side', sideBagGeo, matBag);
    sideBag.position.set(innerW * 0.20, L.rimY - 0.19 * S, -innerD * 0.12);
    animGroup.add(sideBag);
    sideBagGeo.dispose();

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.34, 0.22 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    for (const [ci, cx, cz, ry, rz] of [
      [1, innerW * 0.16, innerD * 0.16, -0.35 + (rand() - 0.5) * 0.08, 0.14],
      [2, innerW * 0.22, innerD * 0.08, -0.62 + (rand() - 0.5) * 0.08, -0.10]
    ]) {
      const card = makeMesh(`bin_cardboard_${ci}`, cardGeo, matCardboard);
      card.position.set(cx, L.rimY - 0.11 * S, cz);
      card.rotation.set(0.12, ry, rz);
      animGroup.add(card);
    }
    cardGeo.dispose();
  }

  // 9. Articulated Hollow Vaulted Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 + 0.014 * S;
  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, L.lidD * 0.72, 0.006 * S, 2, L.smooth));
  for (const [ri, rx] of [[1, -L.lidW * 0.24], [2, 0], [3, L.lidW * 0.24]]) {
    const lRib = makeMesh(`bin_lid_rib_${ri}`, lidRibGeo, matLid);
    lRib.position.set(rx, L.lidH + L.lidArchH - 0.008 * S, lidCenterZ);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2, L.smooth));
  const lidHandle = markNamedPart(makeMesh('bin_lid_handle', handleGeo, matAccent));
  lidHandle.position.set(0, L.lidH * 0.35, L.bodyD + 0.044 * S);
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, L.smooth));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hinge = makeMesh(`bin_lid_hinge_${tag}`, hingeGeo, matSteel);
    hinge.position.set(sx * L.bodyW * 0.30, 0.006 * S, 0.008 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_warehouse_bin',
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