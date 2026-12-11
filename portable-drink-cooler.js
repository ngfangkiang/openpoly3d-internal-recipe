// Asset: portable_drink_cooler | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'portable_drink_cooler',
  name: 'Portable Drink Cooler',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'cooler', 'drinks', 'picnic', 'beach', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside insulated cooler cavity for chilled drinks, ice packs, or pickups',
    top_stack: 'Top center of closed cooler lid for stacking camp gear or small props',
    slot_1: 'Left molded cup holder recess on top of cooler lid',
    slot_2: 'Right molded cup holder recess on top of cooler lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_teal',
      options: ['retro_teal', 'crimson_classic', 'sage_expedition']
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasDrinksAndIce: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWheels: {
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
      label: 'Retro Teal Rolling Cooler',
      values: { colorway: 'retro_teal', coolerWidth: 0.72, scale: 1.0, hasDrinksAndIce: true, hasWheels: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Carry Cooler',
      values: { colorway: 'crimson_classic', coolerWidth: 0.56, scale: 0.80, hasDrinksAndIce: false, hasWheels: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Expedition Cooler',
      values: { colorway: 'sage_expedition', coolerWidth: 0.92, scale: 1.25, hasDrinksAndIce: true, hasWheels: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Camp Chilled Cooler',
      values: { colorway: 'retro_teal', coolerWidth: 0.76, scale: 1.0, hasDrinksAndIce: true, hasWheels: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Empty Rolling Chest',
      values: { colorway: 'crimson_classic', coolerWidth: 0.84, scale: 1.0, hasDrinksAndIce: false, hasWheels: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'insulated_camp_mug',
    'folding_camp_chair',
    'portable_gas_lantern',
    'picnic_basket_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_teal', 'crimson_classic', 'sage_expedition'], 'retro_teal');
  const coolerWidth = clamp(options.coolerWidth, 0.56, 0.92, 0.72);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasDrinksAndIce = options.hasDrinksAndIce !== undefined ? Boolean(options.hasDrinksAndIce) : true;
  const hasWheels = options.hasWheels !== undefined ? Boolean(options.hasWheels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, coolerWidth, scale: scaleVal, hasDrinksAndIce, hasWheels, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    retro_teal:      { body: '#2B939A', lid: '#F4EFE4', rubber: '#333942', steel: '#C2CDD8', brass: '#D4A24C', led: '#00E5FF', badgeBg: '#1D5E64' },
    crimson_classic: { body: '#C43B44', lid: '#F8F4EC', rubber: '#2F343D', steel: '#C8D2DC', brass: '#DFAA4E', led: '#FF9E2C', badgeBg: '#7E2129' },
    sage_expedition: { body: '#4F775A', lid: '#EAE3D2', rubber: '#383A36', steel: '#B4BFC8', brass: '#C99642', led: '#5CE1A6', badgeBg: '#2F4D38' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_teal;

  const S = scaleVal;
  const bodyW = coolerWidth * S;
  const bodyH = 0.36 * S;
  const bodyD = 0.44 * S;
  const wallT = 0.044 * S;
  const cavityDepth = bodyH * 0.78;
  const footH = 0.036 * S;
  const skidH = 0.056 * S;
  const lidW = bodyW + 0.020 * S;
  const lidH = 0.088 * S;
  const lidD = bodyD + 0.020 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const cavityFloorY = footH + (bodyH - cavityDepth);
  const rWheel = 0.072 * S;
  const wheelW = 0.044 * S;
  const wheelX = -bodyW * 0.5 + 0.088 * S;
  const wheelZ = bodyD * 0.5 + wheelW * 0.5 + 0.008 * S;
  const L = strictLayout({
    S, bodyW, bodyH, bodyD, wallT, cavityDepth, footH, skidH,
    lidW, lidH, lidD, lidHingeY, lidHingeZ, cavityFloorY,
    rWheel, wheelW, wheelX, wheelZ, hasDrinksAndIce, hasWheels
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_cooler_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.40, metalness: 0.03,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cooler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIceBed = makeMat('mat_cooler_ice_bed', 'stone_mineral', {
    color: '#E4F3FA', roughness: 0.72, metalness: 0.02
  });
  const matIceCube = makeMat('mat_cooler_ice_cube', 'glass_clear', {
    color: '#B8ECFF', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.76, depthWrite: false
  });
  const matCanRed = makeMat('mat_cooler_can_red', 'cloth_accent', {
    color: '#D63846', roughness: 0.28, metalness: 0.44
  });
  const matCanBlue = makeMat('mat_cooler_can_blue', 'cloth_accent', {
    color: '#2B7CD3', roughness: 0.28, metalness: 0.44
  });
  const matBottleGreen = makeMat('mat_cooler_bottle_green', 'glass_clear', {
    color: '#3CA36B', roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.86, depthWrite: false
  });
  const matLed = makeMat('mat_cooler_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_teal;
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_lid) matByName.mat_cooler_lid.color.set(p.lid);
    if (matByName.mat_cooler_rubber) matByName.mat_cooler_rubber.color.set(p.rubber);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_cooler_brass) matByName.mat_cooler_brass.color.set(p.brass);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(p.led);
      setDayEmissive(matByName.mat_cooler_led, p.led, 0.16);
      setNightEmissive(matByName.mat_cooler_led, p.led, 1.35);
    }
  });

  // 1. Hollow Insulated Cooler Body (+Y cavity) & Lower Skid Bumper
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cooler_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.018 * S, L.skidH, L.bodyD + 0.018 * S, 0.016 * S, 2, smoothVal
  ));
  const skidMesh = markNamedPart(makeMesh('cooler_skid_bumper', skidGeo, matRubber));
  skidMesh.position.set(0, L.footH + L.skidH * 0.5 - 0.004 * S, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.014 * S, 0.026 * S, L.bodyD + 0.014 * S, 0.009 * S, 2, smoothVal
  ));
  const rimCollar = makeMesh('cooler_upper_rim', rimCollarGeo, matLid);
  rimCollar.position.set(0, L.lidHingeY - 0.014 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // 2. Rubber Corner Feet (resting flush at y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.010 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const footXList = L.hasWheels ? [L.bodyW * 0.5 - 0.068 * S] : [-L.bodyW * 0.5 + 0.068 * S, L.bodyW * 0.5 - 0.068 * S];
  for (const fx of footXList) {
    for (const sz of [-1, 1]) {
      const fTag = `${fx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`cooler_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(fx, (L.footH + 0.010 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.064 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 3. Front Details: Brand Badge Decal, Digital Temp Module, Bottle Opener, Latch Catches
  const matBadgeDecal = makeCanvasDecal('mat_cooler_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4EFE4';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FROST-BOX', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OUTDOOR · 48 QT', w * 0.5, h * 0.74, w - 38);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.14 });

  mountSurfaceDecal('cooler_front_badge', bodyMesh, matBadgeDecal, [Math.min(0.24 * S, L.bodyW * 0.38), 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const tempBezel = markNamedPart(makeMesh('cooler_temp_bezel', tempBezelGeo, matRubber));
  tempBezel.position.set(0, L.lidHingeY - 0.056 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  const tempLedGeo = makeRoundedBox(0.062 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const tempLed = markNamedPart(makeMesh('cooler_temp_led', tempLedGeo, matLed, false));
  tempLed.position.set(0, L.lidHingeY - 0.056 * S, L.bodyD * 0.5 + 0.014 * S);
  animGroup.add(tempLed);
  tempLedGeo.dispose();

  const innerLedGeo = makeRoundedBox(L.bodyW * 0.46, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const innerLed = makeMesh('cooler_interior_led', innerLedGeo, matLed, false);
  innerLed.position.set(0, L.lidHingeY - 0.036 * S, L.bodyD * 0.5 - L.wallT - 0.004 * S);
  animGroup.add(innerLed);
  innerLedGeo.dispose();

  const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.034 * S], [0.022 * S, 0.034 * S], [0.026 * S, -0.012 * S], [0.014 * S, -0.032 * S], [-0.014 * S, -0.032 * S], [-0.026 * S, -0.012 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const bottleOpener = markNamedPart(makeMesh('cooler_bottle_opener', openerGeo, matSteel));
  bottleOpener.position.set(L.bodyW * 0.5 - 0.052 * S, L.footH + L.bodyH * 0.72, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(bottleOpener);
  openerGeo.dispose();

  const latchCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.bodyW * 0.27);
    const catchMesh = makeMesh(`cooler_latch_catch_${tag}`, latchCatchGeo, matRubber);
    catchMesh.position.set(lx, L.lidHingeY - 0.052 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(catchMesh);

    const tabMesh = makeMesh(`cooler_latch_tab_${tag}`, latchTabGeo, matRubber);
    tabMesh.position.set(lx, L.lidHingeY - 0.084 * S, L.bodyD * 0.5 + 0.018 * S);
    animGroup.add(tabMesh);
  }
  latchCatchGeo.dispose();
  latchTabGeo.dispose();

  // 4. Side Carry Handles (+X & -X) and Drain Plug (+X lower corner)
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.115 * S, 0.010 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.bodyW * 0.5 + 0.008 * S);
    const hy = L.footH + L.bodyH * 0.72;
    const boss = makeMesh(`cooler_handle_boss_${tag}`, bossGeo, matRubber);
    boss.position.set(hx, hy, 0);
    animGroup.add(boss);

    const bailGeo = makeTaperedTube([
      [hx, hy, -0.062 * S],
      [hx + sx * 0.044 * S, hy - 0.046 * S, -0.056 * S],
      [hx + sx * 0.048 * S, hy - 0.056 * S, 0],
      [hx + sx * 0.044 * S, hy - 0.046 * S, 0.056 * S],
      [hx, hy, 0.062 * S]
    ], 0.009 * S, 14, 8);
    const bail = markNamedPart(makeMesh(`cooler_carry_handle_${tag}`, bailGeo, matSteel));
    animGroup.add(bail);
    bailGeo.dispose();

    const grip = makeMesh(`cooler_handle_grip_${tag}`, gripGeo, matRubber);
    grip.position.set(hx + sx * 0.048 * S, hy - 0.056 * S, 0);
    animGroup.add(grip);
  }
  bossGeo.dispose();
  gripGeo.dispose();

  const drainGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S],
    [0.022 * S, 0.016 * S], [0.022 * S, 0.032 * S],
    [0.016 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const drainPlug = markNamedPart(makeMesh('cooler_drain_plug', drainGeo, matBrass));
  drainPlug.rotation.z = -Math.PI * 0.5;
  drainPlug.position.set(L.bodyW * 0.5 - 0.004 * S, L.footH + 0.068 * S, L.bodyD * 0.5 - 0.095 * S);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // 5. Back Details (-Z): Reinforcement Ribs, Rear Hinges & Rivets
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.72, 0.018 * S, 0.006 * S, 1, 2.4));
  for (const [rIdx, rx] of [[1, -L.bodyW * 0.28], [2, 0], [3, L.bodyW * 0.28]]) {
    const rib = makeMesh(`cooler_back_rib_${rIdx}`, backRibGeo, matBody);
    rib.position.set(rx, L.footH + L.bodyH * 0.52, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const hingePinGeo = makeLatheProfile([
    [0, -0.038 * S], [0.012 * S, -0.038 * S], [0.012 * S, 0.038 * S], [0, 0.038 * S]
  ], 10);
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.bodyW * 0.27);
    const leaf = makeMesh(`cooler_rear_hinge_${tag}`, hingeLeafGeo, matSteel);
    leaf.position.set(hx, L.lidHingeY - 0.028 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`cooler_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(pin);

    for (const rxOff of [-0.018 * S, 0.018 * S]) {
      const riv = makeMesh(`cooler_hinge_rivet_${tag}_${rxOff > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(hx + rxOff, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.016 * S);
      animGroup.add(riv);
    }
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();
  rivetGeo.dispose();

  // 6. Optional Rugged Wheels & Tow Handle (structure knob: hasWheels)
  if (L.hasWheels) {
    const tireGeo = makeLatheProfile([
      [0, -L.wheelW * 0.5],
      [L.rWheel * 0.88, -L.wheelW * 0.5],
      [L.rWheel, -L.wheelW * 0.36],
      [L.rWheel, L.wheelW * 0.36],
      [L.rWheel * 0.88, L.wheelW * 0.5],
      [0, L.wheelW * 0.5]
    ], 18);
    const hubGeo = makeLatheProfile([
      [0, -L.wheelW * 0.54],
      [L.rWheel * 0.52, -L.wheelW * 0.54],
      [L.rWheel * 0.52, L.wheelW * 0.54],
      [0, L.wheelW * 0.54]
    ], 14);
    const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWheel * 2.15, 0.024 * S, L.wheelW + 0.016 * S, 0.008 * S, 1, 2.5));

    const axleMesh = markNamedPart(makeStrutBetween(
      'cooler_wheel_axle',
      [L.wheelX, L.rWheel, -L.wheelZ],
      [L.wheelX, L.rWheel, L.wheelZ],
      0.013 * S,
      matSteel,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    ));
    void axleMesh;

    for (const sz of [-1, 1]) {
      const wTag = sz > 0 ? 'f' : 'b';
      const tire = markNamedPart(makeMesh(`cooler_wheel_${wTag}`, tireGeo, matRubber));
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(L.wheelX, L.rWheel, sz * L.wheelZ);
      animGroup.add(tire);

      const hub = makeMesh(`cooler_wheel_hub_${wTag}`, hubGeo, matSteel);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(L.wheelX, L.rWheel, sz * L.wheelZ);
      animGroup.add(hub);

      const fender = makeMesh(`cooler_wheel_fender_${wTag}`, fenderGeo, matRubber);
      fender.position.set(L.wheelX, L.rWheel * 2 + 0.014 * S, sz * (L.bodyD * 0.5 + L.wheelW * 0.38));
      animGroup.add(fender);
    }
    tireGeo.dispose();
    hubGeo.dispose();
    fenderGeo.dispose();

    const towGeo = makeTaperedTube([
      [L.bodyW * 0.5 - 0.006 * S, L.footH + 0.08 * S, -0.095 * S],
      [L.bodyW * 0.5 + 0.056 * S, L.footH + 0.14 * S, -0.095 * S],
      [L.bodyW * 0.5 + 0.056 * S, L.footH + 0.14 * S, 0.095 * S],
      [L.bodyW * 0.5 - 0.006 * S, L.footH + 0.08 * S, 0.095 * S]
    ], 0.011 * S, 16, 8);
    const towBar = markNamedPart(makeMesh('cooler_tow_handle', towGeo, matSteel));
    animGroup.add(towBar);
    towGeo.dispose();
  }

  // 7. Interior Crushed Ice Bed & Packed Chilled Drinks (structure knob: hasDrinksAndIce)
  if (L.hasDrinksAndIce) {
    const innerW = L.bodyW - L.wallT * 2 - 0.024 * S;
    const innerD = L.bodyD - L.wallT * 2 - 0.024 * S;

    const iceBedGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 14, hSeg: 8, amp: 0.08, freq: 3.2,
      scaleX: (innerW * 0.48) / (0.14 * S),
      scaleY: 0.38,
      scaleZ: (innerD * 0.48) / (0.14 * S),
      seed: 19
    });
    const iceBed = markNamedPart(makeMesh('cooler_ice_bed', iceBedGeo, matIceBed));
    iceBed.position.set(0, L.cavityFloorY + L.cavityDepth * 0.34, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const rCan = 0.034 * S;
    const canH = 0.122 * S;
    const rBottle = 0.032 * S;
    const bottleH = 0.172 * S;

    const packedDrinks = packObjectsInBounds([
      { id: 'can_1', radius: rCan },
      { id: 'can_2', radius: rCan },
      { id: 'can_3', radius: rCan },
      { id: 'can_4', radius: rCan },
      { id: 'bottle_1', radius: rBottle },
      { id: 'bottle_2', radius: rBottle }
    ], innerW * 0.88, innerD * 0.84, 0.012 * S);

    const canGeo = makeLatheProfile([
      [0, 0], [rCan * 0.86, 0], [rCan, 0.010 * S],
      [rCan, canH - 0.014 * S], [rCan * 0.84, canH - 0.004 * S],
      [rCan * 0.86, canH], [0, canH]
    ], 14);
    const canTopGeo = makeLatheProfile([
      [0, 0], [rCan * 0.82, 0], [rCan * 0.82, 0.008 * S], [0, 0.008 * S]
    ], 12);
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.90, 0], [rBottle, 0.012 * S],
      [rBottle, bottleH * 0.52], [rBottle * 0.42, bottleH * 0.78],
      [rBottle * 0.38, bottleH - 0.012 * S], [rBottle * 0.44, bottleH], [0, bottleH]
    ], 14);
    const capGeo = makeLatheProfile([
      [0, 0], [rBottle * 0.46, 0], [rBottle * 0.46, 0.014 * S], [0, 0.014 * S]
    ], 10);

    const drinkBaseY = L.cavityFloorY + L.cavityDepth * 0.24;
    for (const [dIdx, item] of packedDrinks.entries()) {
      if (item.overflow) continue;
      const tiltX = (rand() - 0.5) * 0.10;
      const tiltZ = (rand() - 0.5) * 0.10;
      if (item.id.startsWith('can_')) {
        const cMat = dIdx % 2 === 0 ? matCanRed : matCanBlue;
        const can = makeMesh(`cooler_drink_${item.id}`, canGeo, cMat);
        can.position.set(item.x, drinkBaseY, item.z);
        can.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(can);

        const top = makeMesh(`cooler_drink_${item.id}_top`, canTopGeo, matSteel);
        top.position.set(0, canH - 0.002 * S, 0);
        can.add(top);
      } else {
        const bottle = makeMesh(`cooler_drink_${item.id}`, bottleGeo, matBottleGreen);
        bottle.position.set(item.x, drinkBaseY - 0.012 * S, item.z);
        bottle.rotation.set(tiltX * 0.6, rand() * Math.PI * 2, tiltZ * 0.6);
        animGroup.add(bottle);

        const cap = makeMesh(`cooler_drink_${item.id}_cap`, capGeo, matBrass);
        cap.position.set(0, bottleH - 0.002 * S, 0);
        bottle.add(cap);
      }
    }
    canGeo.dispose();
    canTopGeo.dispose();
    bottleGeo.dispose();
    capGeo.dispose();

    const cubeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.BoxGeometry(0.032 * S, 0.028 * S, 0.032 * S)));
    for (let i = 0; i < 6; i++) {
      const cube = makeMesh(`cooler_ice_cube_${i + 1}`, cubeGeo, matIceCube, false);
      const cx = ((i % 3) - 1) * innerW * 0.26 + (rand() - 0.5) * 0.03 * S;
      const cz = (i < 3 ? -1 : 1) * innerD * 0.22 + (rand() - 0.5) * 0.03 * S;
      cube.position.set(cx, L.cavityFloorY + L.cavityDepth * 0.52, cz);
      cube.rotation.set(rand() * 0.7, rand() * 1.4, rand() * 0.7);
      animGroup.add(cube);
    }
    cubeGeo.dispose();
  }

  // 8. Hinged Insulated Lid (Zeroed Rest Pose + Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.022 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('cooler_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.bodyW - L.wallT * 0.5, 0.016 * S, L.bodyD - L.wallT * 0.5, 0.022 * S, 0.012 * S, 0.004 * S, { upAxis: '-y' });
  const gasketMesh = makeMesh('cooler_lid_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.002 * S, L.bodyD * 0.5);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const topTrayGeo = makeRecessedPanel(L.lidW * 0.84, 0.016 * S, L.lidD * 0.72, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  const topTray = makeMesh('cooler_lid_top_tray', topTrayGeo, matBody);
  topTray.position.set(0, L.lidH + 0.003 * S, L.bodyD * 0.5);
  lidOffset.add(topTray);
  topTrayGeo.dispose();

  const rCup = 0.044 * S;
  const cupRingGeo = new THREE.TorusGeometry(rCup, 0.009 * S, 8, 18);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cupRing = makeMesh(`cooler_cup_holder_${tag}`, cupRingGeo, matRubber);
    cupRing.rotation.x = Math.PI * 0.5;
    cupRing.position.set(sx * (L.lidW * 0.28), L.lidH + 0.007 * S, L.bodyD * 0.5);
    lidOffset.add(cupRing);
  }
  cupRingGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lidLatch = makeMesh(`cooler_lid_latch_${tag}`, lidLatchGeo, matRubber);
    lidLatch.position.set(sx * (L.bodyW * 0.27), L.lidH * 0.34, L.bodyD + 0.014 * S);
    lidOffset.add(lidLatch);
  }
  lidLatchGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityDepth * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.010 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [-L.lidW * 0.28, L.lidH + 0.006 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', lidOffset, [L.lidW * 0.28, L.lidH + 0.006 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cooler_body',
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