// Asset: wooden_rolling_pin | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan turned hardwood rolling pin with rotating barrel, brass ferrules, and optional wooden cradle stand.

export const meta = {
  id: 'wooden_rolling_pin',
  name: 'Wooden Rolling Pin',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['rolling_pin', 'kitchen', 'bakery', 'wood', 'cooking', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.74 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for inventory drops and tabletop placement',
    grip: 'Tool grip anchor for character hand attachment'
  },
  parameters: {
    woodFinish: {
      type: 'select',
      group: 'style',
      default: 'warm_maple',
      options: ['warm_maple', 'dark_walnut', 'cherry_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.40,
      step: 0.02
    },
    hasCradleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassRings: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Maple Rolling Pin',
      values: { woodFinish: 'warm_maple', accentColor: '', barrelLength: 0.30, hasCradleStand: true, hasBrassRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastry Roller',
      values: { woodFinish: 'cherry_bakery', accentColor: '', barrelLength: 0.22, hasCradleStand: false, hasBrassRings: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Baker Walnut Pin',
      values: { woodFinish: 'dark_walnut', accentColor: '', barrelLength: 0.40, hasCradleStand: true, hasBrassRings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthlight Enchanted Pin',
      values: { woodFinish: 'dark_walnut', accentColor: '#FF9E2C', barrelLength: 0.32, hasCradleStand: true, hasBrassRings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Freestanding Cherry Pin',
      values: { woodFinish: 'cherry_bakery', accentColor: '#D4A24C', barrelLength: 0.34, hasCradleStand: false, hasBrassRings: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'artisan_sourdough_loaf',
    'ceramic_flour_jar',
    'brass_pastry_whisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const woodFinish = pick(options.woodFinish, ['warm_maple', 'dark_walnut', 'cherry_bakery'], 'warm_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.22, 0.40, 0.30);
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const hasBrassRings = options.hasBrassRings !== undefined ? Boolean(options.hasBrassRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    woodFinish, accentColor, barrelLength, hasCradleStand, hasBrassRings, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_maple:    { barrel: '#C68E53', handle: '#8E582C', cradle: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0', gem: '#FF9E2C' },
    dark_walnut:   { barrel: '#6E4726', handle: '#4A2E19', cradle: '#3A2414', brass: '#E0B254', steel: '#9AA6B4', gem: '#FF9E2C' },
    cherry_bakery: { barrel: '#A85838', handle: '#763620', cradle: '#5A2A1A', brass: '#D9A84E', steel: '#C0CCD8', gem: '#FFB347' }
  };
  const pal = PALETTES[woodFinish] || PALETTES.warm_maple;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bLen = barrelLength * S;
  const halfBarrel = bLen * 0.5;
  const rBarrel = 0.038 * S;
  const rHandle = 0.017 * S;
  const handleLen = 0.105 * S;
  const rAxle = 0.0075 * S;
  const gapBear = 0.005 * S;
  const standLift = hasCradleStand ? 0.028 * S : 0.0;
  const yCenter = rBarrel + standLift;
  const cradleX = halfBarrel * 0.56;
  const cradleThick = 0.018 * S;
  const cradleW = rBarrel * 2.55;
  const cradleH = yCenter + rBarrel * 0.16;

  const L = strictLayout({
    S, bLen, halfBarrel, rBarrel, rHandle, handleLen, rAxle, gapBear,
    standLift, yCenter, cradleX, cradleThick, cradleW, cradleH,
    hasCradleStand, hasBrassRings
  });

  const matBarrel = makeMat('mat_pin_barrel_wood', 'wood_natural', {
    color: pal.barrel, roughness: 0.72, metalness: 0.02, aoAxis: 'radial_x'
  });
  const matHandle = makeMat('mat_pin_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.66, metalness: 0.03, aoAxis: 'radial_x'
  });
  const matCradle = makeMat('mat_pin_cradle_wood', 'wood_natural', {
    color: pal.cradle, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_pin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matFlour = makeMat('mat_pin_flour', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.90, metalness: 0.0
  });
  const matGemCap = makeMat('mat_pin_hearth_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.12,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.08,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.woodFinish] || PALETTES.warm_maple;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pin_barrel_wood) matByName.mat_pin_barrel_wood.color.set(p.barrel);
    if (matByName.mat_pin_handle_wood) matByName.mat_pin_handle_wood.color.set(p.handle);
    if (matByName.mat_pin_cradle_wood) matByName.mat_pin_cradle_wood.color.set(p.cradle);
    if (matByName.mat_pin_brass) matByName.mat_pin_brass.color.set(p.brass);
    if (matByName.mat_pin_steel) matByName.mat_pin_steel.color.set(p.steel);
    if (matByName.mat_pin_hearth_gem) {
      matByName.mat_pin_hearth_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pin_hearth_gem, gHex, 0.08);
      setNightEmissive(matByName.mat_pin_hearth_gem, gHex, 1.35);
    }
  });

  // Rotating barrel pivot centered on the pin's longitudinal X axis
  const barrelPivot = markNamedPart(mountPivotAtLocal('barrel_pivot', animGroup, [0, L.yCenter, 0], {
    role: 'roller_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const barrelOffset = makeOffsetGroup(barrelPivot, 'barrel_spin_offset', { rot: [0, 0, 0] });

  // Watertight lathe barrel with gentle central crown and chamfered shoulders
  const hb = L.halfBarrel;
  const rb = L.rBarrel;
  const barrelGeo = makeLatheProfile([
    [0, -hb],
    [rb * 0.72, -hb],
    [rb * 0.94, -hb + 0.008 * S],
    [rb * 0.99, -hb + 0.020 * S],
    [rb * 0.95, -hb + 0.025 * S],
    [rb * 1.00, -hb + 0.030 * S],
    [rb * 1.03, 0],
    [rb * 1.00, hb - 0.030 * S],
    [rb * 0.95, hb - 0.025 * S],
    [rb * 0.99, hb - 0.020 * S],
    [rb * 0.94, hb - 0.008 * S],
    [rb * 0.72, hb],
    [0, hb]
  ], 24);
  const barrelMesh = markNamedPart(makeMesh('rolling_pin_barrel', barrelGeo, matBarrel));
  barrelMesh.rotation.z = -Math.PI * 0.5;
  barrelOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Subtle flour dusting patches clinging organically to the barrel
  const flourGeo = makeSmoothBlob(0.015 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.65, scaleY: 0.24, scaleZ: 1.10, seed: 19
  });
  for (const [idx, fx, ang] of [[1, -hb * 0.28, 0.55], [2, hb * 0.30, -0.45]]) {
    const fl = makeMesh(`rolling_pin_flour_dust_${idx}`, flourGeo, matFlour, false);
    fl.position.set(fx, Math.cos(ang) * (rb * 1.005), Math.sin(ang) * (rb * 1.005));
    fl.rotation.set(ang, (rand() - 0.5) * 0.35, 0);
    barrelOffset.add(fl);
  }
  flourGeo.dispose();

  // Artisan wheat-stalk bakery medallion decal on front of barrel
  const matBrandDecal = makeCanvasDecal('mat_pin_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2B12';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.roundRect(8, 8, w - 16, h - 16, 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2B12';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN MILL', w * 0.5, h * 0.42, w - 34);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.04, transparent: true });
  mountSurfaceDecal('rolling_pin_brand_decal', barrelMesh, matBrandDecal, [0.095 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: barrelOffset
  });

  // Optional decorative brass inlay bands & micro-rivets on barrel shoulders
  if (L.hasBrassRings) {
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rb * 0.94, -0.0045 * S],
      [rb * 1.045, -0.0045 * S],
      [rb * 1.055, 0],
      [rb * 1.045, 0.0045 * S],
      [rb * 0.94, 0.0045 * S],
      [rb * 0.94, -0.0045 * S]
    ], 22));
    const studGeo = new THREE.SphereGeometry(0.0036 * S, 8, 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const rxPos = sx * (hb - 0.025 * S);
      const ring = makeMesh(`rolling_pin_brass_ring_${side}`, ringGeo, matBrass);
      ring.rotation.z = -Math.PI * 0.5;
      ring.position.set(rxPos, 0, 0);
      barrelOffset.add(ring);

      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`rolling_pin_ring_stud_${side}_${k + 1}`, studGeo, matBrass);
        stud.position.set(rxPos, Math.cos(a) * (rb * 1.048), Math.sin(a) * (rb * 1.048));
        barrelOffset.add(stud);
      }
    }
    ringGeo.dispose();
    studGeo.dispose();
  }

  // Central through-axle steel rod spanning barrel and both handles
  const axleHalfLen = hb + L.gapBear + L.handleLen * 0.72;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen],
    [L.rAxle, -axleHalfLen],
    [L.rAxle, axleHalfLen],
    [0, axleHalfLen]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('rolling_pin_axle', axleGeo, matSteel));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.yCenter, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // Barrel-end bearing ferrules, steel washers, ergonomic turned handles, and end-caps
  const barrelFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rAxle * 0.92, -0.004 * S],
    [rb * 0.68, -0.004 * S],
    [rb * 0.64, 0.004 * S],
    [L.rAxle * 0.92, 0.004 * S],
    [L.rAxle * 0.92, -0.004 * S]
  ], 18));
  const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rAxle * 0.90, -0.0022 * S],
    [L.rHandle * 1.18, -0.0022 * S],
    [L.rHandle * 1.18, 0.0022 * S],
    [L.rAxle * 0.90, 0.0022 * S],
    [L.rAxle * 0.90, -0.0022 * S]
  ], 16));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rAxle * 0.92, 0],
    [L.rHandle * 0.96, 0],
    [L.rHandle * 1.06, 0.006 * S],
    [L.rHandle * 0.92, 0.014 * S],
    [L.rAxle * 0.92, 0.014 * S],
    [L.rAxle * 0.92, 0]
  ], 18));

  const hl = L.handleLen;
  const rh = L.rHandle;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [rh * 0.80, 0],
    [rh * 0.72, hl * 0.14],
    [rh * 0.96, hl * 0.36],
    [rh * 1.16, hl * 0.62],
    [rh * 1.08, hl * 0.84],
    [rh * 0.72, hl * 0.96],
    [0, hl]
  ], 18);

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [rh * 0.62, -0.004 * S],
    [rh * 0.54, 0.004 * S],
    [0, 0.005 * S]
  ], 14));
  const endGemGeo = new THREE.SphereGeometry(rh * 0.34, 10, 8);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rotZ = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    const handleStartX = sx * (hb + L.gapBear);

    const bFerrule = makeMesh(`rolling_pin_ferrule_${side}`, barrelFerruleGeo, matBrass);
    bFerrule.rotation.z = rotZ;
    bFerrule.position.set(sx * (hb + 0.001 * S), L.yCenter, 0);
    animGroup.add(bFerrule);

    const washer = makeMesh(`rolling_pin_washer_${side}`, washerGeo, matSteel);
    washer.rotation.z = rotZ;
    washer.position.set(sx * (hb + L.gapBear * 0.55), L.yCenter, 0);
    animGroup.add(washer);

    const collar = makeMesh(`rolling_pin_collar_${side}`, collarGeo, matBrass);
    collar.rotation.z = rotZ;
    collar.position.set(handleStartX, L.yCenter, 0);
    animGroup.add(collar);

    const handle = markNamedPart(makeMesh(`rolling_pin_handle_${side}`, handleGeo, matHandle));
    handle.rotation.z = rotZ;
    handle.position.set(handleStartX, L.yCenter, 0);
    animGroup.add(handle);

    const cap = makeMesh(`rolling_pin_endcap_${side}`, endCapGeo, matBrass);
    cap.rotation.z = rotZ;
    cap.position.set(sx * (hb + L.gapBear + hl - 0.002 * S), L.yCenter, 0);
    animGroup.add(cap);

    const gem = makeMesh(`rolling_pin_endgem_${side}`, endGemGeo, matGemCap, false);
    gem.position.set(sx * (hb + L.gapBear + hl + 0.003 * S), L.yCenter, 0);
    animGroup.add(gem);
  }
  barrelFerruleGeo.dispose();
  washerGeo.dispose();
  collarGeo.dispose();
  handleGeo.dispose();
  endCapGeo.dispose();
  endGemGeo.dispose();

  // Optional sculpted wooden cradle stand supporting the rolling pin
  if (L.hasCradleStand) {
    const halfW = L.cradleW * 0.5;
    const rNotch = rb + 0.0015 * S;
    const cradlePts = [[-halfW, 0], [halfW, 0], [halfW * 0.86, L.cradleH]];
    const arcSteps = 10;
    for (let i = 0; i <= arcSteps; i++) {
      const a = (i / arcSteps) * Math.PI;
      const px = Math.cos(a) * rNotch;
      const py = L.yCenter - Math.sin(a) * rNotch;
      cradlePts.push([px, Math.min(py, L.cradleH)]);
    }
    cradlePts.push([-halfW * 0.86, L.cradleH]);

    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      cradlePts, L.cradleThick, 0.0035 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ));
    const pinRivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cheek = markNamedPart(makeMesh(`rolling_pin_cradle_${side}`, cheekGeo, matCradle));
      cheek.position.set(sx * L.cradleX, 0, 0);
      animGroup.add(cheek);

      for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
        const riv = makeMesh(`rolling_pin_cradle_rivet_${side}_${szTag}`, pinRivetGeo, matBrass);
        riv.position.set(sx * (L.cradleX + L.cradleThick * 0.52), 0.014 * S, sz * (halfW * 0.62));
        animGroup.add(riv);
      }
    }
    cheekGeo.dispose();
    pinRivetGeo.dispose();

    const railSpan = L.cradleX * 2;
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const zPos = sz * (halfW * 0.62);
      makeStrutBetween(
        `rolling_pin_cradle_rail_${szTag}`,
        [-L.cradleX, 0.014 * S, zPos],
        [L.cradleX, 0.014 * S, zPos],
        0.0075 * S,
        matCradle,
        { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      railSpan + L.cradleThick * 1.4, 0.009 * S, L.cradleW * 0.92, 0.003 * S, 1, 2.4
    ));
    const basePlate = markNamedPart(makeMesh('rolling_pin_cradle_base', basePlateGeo, matCradle));
    basePlate.position.set(0, 0.0045 * S, 0);
    animGroup.add(basePlate);
    basePlateGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('grip', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'tool' });

  addAutoCollider(animGroup, {
    name: 'col_rolling_pin_body',
    type: L.hasCradleStand ? 'box' : 'capsule',
    axis: 'x',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}