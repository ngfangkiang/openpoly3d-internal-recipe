// Asset: heavy_rocket_ammo_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Industrial Heavy Rocket Ordnance Crate
// Features: Hollow armored body & vaulted lid, 0-4 stacked heavy warheads, draw-latches, decals, night beacon

export const meta = {
  id: 'heavy_rocket_ammo_box',
  name: 'Heavy Rocket Ammo Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['military', 'ammo', 'rocket', 'crate', 'box', 'hazard', 'industrial', 'explosive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside armored ammo bay for rocket warheads, ordnance packs, or status VFX',
    top_stack: 'Top center of closed lid for stacking secondary ammo tins or tactical gear',
    slot_1: 'Front-left interior ordnance cradle slot',
    slot_2: 'Front-right interior ordnance cradle slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'hazard_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    rocketCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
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
      label: 'Olive Drab Rocket Crate',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.98, rocketCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ordnance Box',
      values: { colorway: 'hazard_slate', accentColor: '', boxWidth: 0.78, rocketCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 4-Rocket Desert Case',
      values: { colorway: 'desert_sand', accentColor: '', boxWidth: 1.22, rocketCount: 4, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Beacon Crate',
      values: { colorway: 'hazard_slate', accentColor: '#FF9E2C', boxWidth: 1.02, rocketCount: 3, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin-Warhead Case',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', boxWidth: 1.14, rocketCount: 2, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'tactical_ammo_can',
    'explosive_fuel_drum',
    'portable_rocket_rack',
    'military_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'hazard_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.78, 1.22, 0.98);
  const rocketCount = clampInt(options.rocketCount, 0, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, rocketCount, openAmount, nightMode, scale: scaleVal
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
    olive_drab:   { body: '#4A5D3F', trim: '#2E343B', rubber: '#26292E', brass: '#D4A24C', rocket: '#3D4838', band: '#E5A924', led: '#FF9E2C' },
    desert_sand:  { body: '#A88E68', trim: '#463F37', rubber: '#2C2824', brass: '#C99A49', rocket: '#5B5446', band: '#D9483B', led: '#FF9E2C' },
    hazard_slate: { body: '#4B5563', trim: '#262C34', rubber: '#1F2329', brass: '#C79B4B', rocket: '#374151', band: '#F59E0B', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.042 * S;
  const wallT = 0.048 * S;
  const recessDepth = baseH * 0.76;
  const floorY = footH + baseH - recessDepth;
  const lidH = 0.125 * S;
  const lidCrownH = 0.056 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const rRocket = 0.052 * S;
  const rocketLen = Math.min(innerW * 0.84, 0.74 * S);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessDepth, floorY,
    lidH, lidCrownH, lidHingeY, lidHingeZ, innerW, innerD, rRocket, rocketLen, rocketCount
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.52,
    metalness: 0.32,
    hdrMetalness: 0.58,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_pad', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRocket = makeMat('mat_rocket_casing', 'primary_surface', {
    color: pal.rocket,
    roughness: 0.42,
    metalness: 0.38,
    hdrMetalness: 0.68
  });
  const matBand = makeMat('mat_warhead_band', 'cloth_accent', {
    color: pal.band,
    roughness: 0.54,
    metalness: 0.08
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_status_glass', 'glass_clear', {
    color: '#AEE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rocket_casing) matByName.mat_rocket_casing.color.set(p.rocket);
    if (matByName.mat_warhead_band) matByName.mat_warhead_band.color.set(p.band);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(eHex);
      setDayEmissive(matByName.mat_status_led, eHex, 0.22);
      setNightEmissive(matByName.mat_status_led, eHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('ammo_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, L.baseD * 0.94, 0.012 * S, 2, 2.5));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`ammo_skid_${side}`, skidGeo, matRubber));
    skid.position.set(sx * (L.baseW * 0.5 - 0.10 * S), (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH + 0.010 * S, 0.064 * S, 0.014 * S, 2, 2.5));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`ammo_corner_${tag}`, cornerGeo, matTrim);
      guard.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(guard);

      for (const [ri, ry] of [[1, 0.22], [2, 0.78]]) {
        const rv = makeMesh(`ammo_rivet_${tag}_${ri}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.013 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const rib = makeMesh(`ammo_lower_rib_${tag}`, ribGeo, matTrim);
    rib.position.set(0, L.footH + 0.048 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.052 * S, 0.044 * S, 0.007 * S, 1, 2.5));
  const gripGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.125 * S, 0.010 * S, 2, 2.3);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hY = L.footH + L.baseH * 0.56;
    const wallX = sx * L.baseW * 0.5;
    for (const [bi, bz] of [[1, -0.095 * S], [2, 0.095 * S]]) {
      const br = makeMesh(`ammo_handle_bracket_${side}_${bi}`, bracketGeo, matTrim);
      br.position.set(wallX + sx * 0.008 * S, hY, bz);
      animGroup.add(br);
    }
    const bailPts = [
      [wallX + sx * 0.012 * S, hY, -0.095 * S],
      [wallX + sx * 0.056 * S, hY - 0.045 * S, -0.095 * S],
      [wallX + sx * 0.056 * S, hY - 0.045 * S, 0.095 * S],
      [wallX + sx * 0.012 * S, hY, 0.095 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, 0.009 * S, 14, 8, { profile: 'round' });
    const bail = markNamedPart(makeMesh(`ammo_handle_${side}`, bailGeo, matTrim));
    animGroup.add(bail);
    bailGeo.dispose();

    const grip = makeMesh(`ammo_handle_grip_${side}`, gripGeo, matRubber);
    grip.position.set(wallX + sx * 0.056 * S, hY - 0.045 * S, 0);
    animGroup.add(grip);
  }
  bracketGeo.dispose();
  gripGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const latchToggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const lx = sx * L.baseW * 0.28;
    const lb = markNamedPart(makeMesh(`ammo_latch_base_${side}`, latchBaseGeo, matTrim));
    lb.position.set(lx, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(lb);

    const lt = makeMesh(`ammo_latch_toggle_${side}`, latchToggleGeo, matBrass);
    lt.position.set(lx, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.024 * S);
    animGroup.add(lt);
  }
  latchBaseGeo.dispose();
  latchToggleGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.145 * S, 0.078 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }));
  const bezel = markNamedPart(makeMesh('ammo_status_bezel', bezelGeo, matTrim));
  bezel.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(bezel);
  bezelGeo.dispose();

  const rLed = 0.020 * S;
  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLed, 1)));
  const ledMesh = markNamedPart(makeMesh('ammo_status_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(rLed * 1.28, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lensMesh = makeMesh('ammo_status_lens', lensGeo, matGlass, false);
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.044 * S], [0.020 * S, -0.044 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]], 10);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hinge = markNamedPart(makeMesh(`ammo_rear_hinge_${side}`, hingeGeo, matTrim));
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(sx * L.baseW * 0.30, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const rValve = 0.042 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S],
    [rValve, 0.022 * S], [rValve, 0.036 * S], [rValve * 0.72, 0.038 * S], [0, 0.034 * S]
  ], 12);
  const valveMesh = markNamedPart(makeMesh('ammo_pressure_valve', valveGeo, matBrass));
  valveMesh.rotation.x = -Math.PI * 0.5;
  valveMesh.position.set(L.baseW * 0.24, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_ammo_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202428';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 22, 26);
      ctx2d.lineTo(x - 22, 26);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26);
      ctx2d.lineTo(x + stripeW, h - 26);
      ctx2d.lineTo(x + stripeW - 22, h);
      ctx2d.lineTo(x - 22, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 32, w - 20, h - 64);
    ctx2d.fillStyle = '#F5F0E1';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY ROCKETS', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('EXPLOSIVE 1.1D · 84MM', w * 0.5, h * 0.68, w - 48);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

  mountSurfaceDecal('ammo_front_stencil', baseMesh, matFrontDecal, [L.baseW * 0.44, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_ammo_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2126';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9CA3AF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5E7EB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT-84R // MAX 4 RDS', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('KEEP DRY · HANDLE WITH CARE', w * 0.5, h * 0.68, w - 36);
  }, { width: 512, height: 192, roughness: 0.60, metalness: 0.08 });

  mountSurfaceDecal('ammo_rear_stencil', baseMesh, matRearDecal, [L.baseW * 0.40, L.baseH * 0.34], {
    face: '-z',
    offsetUV: [-0.08 * S, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const foamFloorGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.024 * S, L.innerD - 0.012 * S, 0.006 * S, 1, 2.4);
  const foamFloor = makeMesh('ammo_foam_floor', foamFloorGeo, matRubber);
  foamFloor.position.set(0, L.floorY + 0.012 * S, 0);
  animGroup.add(foamFloor);
  foamFloorGeo.dispose();

  const cradleGeo = makeRoundedBox(0.056 * S, 0.046 * S, L.innerD - 0.020 * S, 0.008 * S, 1, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cradle = makeMesh(`ammo_foam_cradle_${side}`, cradleGeo, matRubber);
    cradle.position.set(sx * L.rocketLen * 0.28, L.floorY + 0.032 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  if (L.rocketCount > 0) {
    const rBody = L.rRocket;
    const halfLen = L.rocketLen * 0.5;
    const bodyLathe = makeLatheProfile([
      [0, -halfLen],
      [rBody * 0.62, -halfLen],
      [rBody * 0.78, -halfLen + 0.045 * S],
      [rBody * 0.64, -halfLen + 0.078 * S],
      [rBody, -halfLen + 0.115 * S],
      [rBody, halfLen - 0.165 * S],
      [rBody * 0.84, halfLen - 0.090 * S],
      [rBody * 0.42, halfLen - 0.032 * S],
      [0, halfLen - 0.018 * S]
    ], 14);
    const fuseLathe = makeLatheProfile([
      [0, halfLen - 0.026 * S],
      [rBody * 0.44, halfLen - 0.026 * S],
      [rBody * 0.34, halfLen + 0.008 * S],
      [0, halfLen + 0.018 * S]
    ], 10);
    const bandLathe = makeLatheProfile([
      [0, halfLen - 0.190 * S],
      [rBody * 1.03, halfLen - 0.190 * S],
      [rBody * 1.03, halfLen - 0.135 * S],
      [0, halfLen - 0.135 * S]
    ], 14);
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.048 * S, 0], [0.048 * S, 0], [0.022 * S, rBody * 0.56], [-0.042 * S, rBody * 0.56]],
      0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));

    const slotsByCount = {
      1: [[0, 0]],
      2: [[-0.092 * S, 0], [0.092 * S, 0]],
      3: [[-0.142 * S, 0], [0, 0], [0.142 * S, 0]],
      4: [[-0.092 * S, 0], [0.092 * S, 0], [-0.092 * S, 1], [0.092 * S, 1]]
    };
    const slotCoords = slotsByCount[L.rocketCount] || slotsByCount[3];
    const yRow0 = L.floorY + 0.024 * S + rBody;
    const rowStepY = rBody * 2 + 0.016 * S;

    for (let i = 0; i < slotCoords.length; i++) {
      const [rz, tier] = slotCoords[i];
      const ry = yRow0 + tier * rowStepY;
      const rGroup = new THREE.Group();
      rGroup.name = `heavy_rocket_${i + 1}`;
      rGroup.position.set(0, ry, rz);
      rGroup.rotation.x = (rand() - 0.5) * 0.14;

      const casing = markNamedPart(makeMesh(`rocket_body_${i + 1}`, bodyLathe, matRocket));
      casing.rotation.z = -Math.PI * 0.5;
      rGroup.add(casing);

      const fuse = makeMesh(`rocket_fuse_${i + 1}`, fuseLathe, matBrass);
      fuse.rotation.z = -Math.PI * 0.5;
      rGroup.add(fuse);

      const band = makeMesh(`rocket_band_${i + 1}`, bandLathe, matBand);
      band.rotation.z = -Math.PI * 0.5;
      rGroup.add(band);

      for (let fi = 0; fi < 4; fi++) {
        const finAng = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`rocket_fin_${i + 1}_${fi + 1}`, finGeo, matTrim);
        fin.position.set(-halfLen + 0.068 * S, Math.cos(finAng) * (rBody * 0.56), Math.sin(finAng) * (rBody * 0.56));
        fin.rotation.x = finAng;
        rGroup.add(fin);
      }

      animGroup.add(rGroup);
    }

    bodyLathe.dispose();
    fuseLathe.dispose();
    bandLathe.dispose();
    finGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.lidCrownH, {
    hollow: true,
    wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('ammo_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.074 * S, L.lidH + 0.014 * S, L.baseD + 0.022 * S, L.baseD + 0.024 * S, L.lidCrownH + 0.012 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const band = makeMesh(`ammo_lid_band_${bIdx}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`ammo_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matRubber);
      lug.position.set(
        sx * (L.baseW * 0.40),
        L.lidH + L.lidCrownH * 0.62,
        L.baseD * 0.5 + sz * (L.baseD * 0.36)
      );
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  const topHandlePts = [
    [-0.12 * S, L.lidH + L.lidCrownH - 0.012 * S, L.baseD * 0.5],
    [-0.10 * S, L.lidH + L.lidCrownH + 0.044 * S, L.baseD * 0.5],
    [0.10 * S, L.lidH + L.lidCrownH + 0.044 * S, L.baseD * 0.5],
    [0.12 * S, L.lidH + L.lidCrownH - 0.012 * S, L.baseD * 0.5]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.011 * S, 14, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('ammo_lid_top_handle', topHandleGeo, matTrim));
  lidOffset.add(topHandle);
  topHandleGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hasp = makeMesh(`ammo_lid_hasp_${side}`, haspGeo, matBrass);
    hasp.position.set(sx * L.baseW * 0.28, 0.014 * S, L.baseD + 0.012 * S);
    lidOffset.add(hasp);
  }
  haspGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_ammo_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(24, 28, 32, 0.88)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE · 84MM HE', w * 0.5, h * 0.5, w - 32);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.08 });

  mountSurfaceDecal('ammo_top_stencil', lidMesh, matTopDecal, [L.baseW * 0.42, L.baseD * 0.16], {
    face: '+y',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.floorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.floorY + 0.06 * S, -0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.floorY + 0.06 * S, 0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'projectile', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidCrownH + 0.044 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ammo_box_body',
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