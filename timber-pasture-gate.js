// Asset: timber_pasture_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m hinged timber pasture gate with wrought-iron strap hinges, slide latch, and optional post lantern.
export const meta = {
  id: 'timber_pasture_gate',
  name: 'Timber Pasture Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'pasture_barrier', 'customizable_colorway'],
  sceneTags: ['farm', 'pasture', 'fence', 'gate', 'timber', 'wooden', 'modular', 'ranch', 'rural'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular fence mating seam at x = -1.0m',
    snap_right: 'Right 2.0m modular fence mating seam at x = +1.0m',
    top_stack: 'Top of right gatepost cap for small farm props or roosting birds',
    post_sign_mount: 'Front face of right gatepost for ranch plaques or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'sun_bleached_oak', 'whitewash_ranch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.16,
      max: 1.60,
      step: 0.04
    },
    railCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasPostLantern: {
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
      label: 'Cedar Pasture Gate',
      values: { colorway: 'weathered_cedar', accentColor: '', gateHeight: 1.36, railCount: 4, hasPostLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low 3-Rail Paddock Gate',
      values: { colorway: 'sun_bleached_oak', accentColor: '', gateHeight: 1.16, railCount: 3, hasPostLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall 5-Rail Ranch Gate',
      values: { colorway: 'whitewash_ranch', accentColor: '', gateHeight: 1.60, railCount: 5, hasPostLantern: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Gate',
      values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', gateHeight: 1.44, railCount: 4, hasPostLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Stockyard Gate',
      values: { colorway: 'sun_bleached_oak', accentColor: '#D4A24C', gateHeight: 1.32, railCount: 5, hasPostLantern: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'timber_pasture_fence',
    'timber_fence_corner_post',
    'farm_wooden_water_trough',
    'ranch_post_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'sun_bleached_oak', 'whitewash_ranch'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 1.16, 1.60, 1.36);
  const railCount = clampInt(options.railCount, 3, 5, 4);
  const hasPostLantern = options.hasPostLantern !== undefined ? Boolean(options.hasPostLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, railCount, hasPostLantern, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_cedar: {
      timber: '#9C6B3F', timberDark: '#6E4726', stone: '#7A828E',
      iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', plaqueBg: '#4A2E18'
    },
    sun_bleached_oak: {
      timber: '#B8976E', timberDark: '#856542', stone: '#8E8A7E',
      iron: '#454A52', brass: '#CFA052', glow: '#FFB84D', plaqueBg: '#5C4328'
    },
    whitewash_ranch: {
      timber: '#EAE3D5', timberDark: '#B8AB96', stone: '#7C848D',
      iron: '#2F363F', brass: '#D4A24C', glow: '#FFAE42', plaqueBg: '#3A414A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const postH = gateHeight + 0.24;
  const gateBotY = 0.14;
  const gateTopY = gateHeight;
  const L = strictLayout({
    totalW: 2.0,
    postW: 0.17,
    postD: 0.17,
    postX: 0.815,
    postH,
    capH: 0.072,
    plinthW: 0.245,
    plinthH: 0.125,
    plinthD: 0.245,
    stubLen: 0.105,
    gateBotY,
    gateTopY,
    gateH: gateTopY - gateBotY,
    hingeX: -0.722,
    hingeZ: 0.024,
    leafW: 1.408,
    stileW: 0.088,
    stileD: 0.068,
    railH: 0.082,
    railD: 0.034,
    heelExtraH: 0.13,
    railCount,
    hasPostLantern: hasPostLantern ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matTimber = makeMat('mat_gate_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.02, aoYRange: [0, L.postH]
  });
  const matTimberDark = makeMat('mat_gate_timber_dark', 'wood_natural', {
    color: pal.timberDark, roughness: 0.72, metalness: 0.03, aoYRange: [0, L.postH]
  });
  const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.postH]
  });
  const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_ranch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEADOW', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('PASTURE', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gate_timber) matByName.mat_gate_timber.color.set(p.timber);
    if (matByName.mat_gate_timber_dark) matByName.mat_gate_timber_dark.color.set(p.timberDark);
    if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
    if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
    if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  const railYs = [];
  const railSpanY = L.gateH - L.railH * 1.15;
  for (let i = 0; i < L.railCount; i++) {
    const t = L.railCount > 1 ? i / (L.railCount - 1) : 0.5;
    railYs.push(L.gateBotY + L.railH * 0.58 + t * railSpanY);
  }

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016, { segments: 2, smoothness: smooth, taper: 0.96 });
  const capCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.028, L.postD + 0.036, 0.008, 1, 2.5));
  const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, L.capH, L.postD + 0.016, 0.012, { segments: 1, smoothness: 2.5, taper: 0.58 }));
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, { segments: 1, smoothness: 2.4, taper: 0.88 })));
  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018, 0.036, L.postD + 0.018, 0.006, 1, 2.8));
  const stubGeo = makeRoundedBox(L.stubLen, L.railH, L.railD + 0.008, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });

  const postNodes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`gate_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.postH * 0.5, 0);
    animGroup.add(post);
    postNodes.push(post);

    const plinth = markNamedPart(makeMesh(`post_footing_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`post_cap_collar_${tag}`, capCollarGeo, matTimberDark);
    collar.position.set(px, L.postH + 0.010, 0);
    animGroup.add(collar);

    const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capTopGeo, matTimberDark));
    cap.position.set(px, L.postH + 0.022 + L.capH * 0.5, 0);
    animGroup.add(cap);

    const ironBand = makeMesh(`post_iron_collar_${tag}`, collarBandGeo, matIron);
    ironBand.position.set(px, L.postH - 0.095, 0);
    animGroup.add(ironBand);

    for (let i = 0; i < railYs.length; i++) {
      const stub = makeMesh(`fence_stub_${tag}_${i + 1}`, stubGeo, matTimber);
      stub.position.set(sgn * (1.0 - L.stubLen * 0.5), railYs[i], 0);
      animGroup.add(stub);
    }
  }
  postGeo.dispose(); capCollarGeo.dispose(); capTopGeo.dispose();
  plinthGeo.dispose(); collarBandGeo.dispose(); stubGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11, 0.044, 0.095, 0.016, 1, 2.3)));
  const cobbleCoords = [
    [-0.66, 0.018, 0.09], [-0.90, 0.018, -0.10],
    [0.66, 0.018, -0.09], [0.90, 0.018, 0.10],
    [-0.36, 0.012, 0.04], [0.02, 0.012, -0.03], [0.38, 0.012, 0.03]
  ];
  for (let i = 0; i < cobbleCoords.length; i++) {
    const c = makeMesh(`pasture_cobble_${i + 1}`, cobbleGeo, matStone);
    c.position.set(cobbleCoords[i][0], cobbleCoords[i][1], cobbleCoords[i][2]);
    c.rotation.y = (rand() - 0.5) * 0.65;
    c.scale.set(0.85 + rand() * 0.35, 0.72 + rand() * 0.32, 0.85 + rand() * 0.30);
    animGroup.add(c);
  }
  cobbleGeo.dispose();

  const hingeYs = [railYs[0], railYs[railYs.length - 1]];
  const pintleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.048, 0.064, 0.008, 1, 2.8));
  const pinGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.088, 8);
  for (let i = 0; i < hingeYs.length; i++) {
    const pintle = makeMesh(`post_hinge_pintle_${i + 1}`, pintleGeo, matIron);
    pintle.position.set(L.hingeX - 0.028, hingeYs[i], L.hingeZ);
    animGroup.add(pintle);

    const pin = makeMesh(`hinge_pin_${i + 1}`, pinGeo, matBrass);
    pin.position.set(L.hingeX, hingeYs[i] + 0.008, L.hingeZ);
    animGroup.add(pin);
  }
  pintleGeo.dispose(); pinGeo.dispose();

  const catchY = railYs[Math.max(1, railYs.length - 2)];
  const catchPlate = makeMesh('post_latch_catch', bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.11, 0.062, 0.008, 1, 2.8)), matIron);
  catchPlate.position.set(L.postX - L.postW * 0.5 - 0.016, catchY, L.hingeZ + 0.012);
  animGroup.add(catchPlate);

  const catchLoop = makeMesh('post_latch_loop', new THREE.TorusGeometry(0.028, 0.008, 6, 12), matBrass);
  catchLoop.position.set(L.postX - L.postW * 0.5 - 0.036, catchY, L.hingeZ + 0.018);
  catchLoop.rotation.y = Math.PI * 0.5;
  animGroup.add(catchLoop);

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
    role: 'gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.40, 0] });

  const heelH = L.gateH + L.heelExtraH;
  const heelStile = markNamedPart(makeMesh(
    'gate_heel_stile',
    makeRoundedBox(L.stileW, heelH, L.stileD, 0.012, 2, smooth),
    matTimberDark
  ));
  heelStile.position.set(L.stileW * 0.5 + 0.012, L.gateBotY + heelH * 0.5, 0);
  doorOff.add(heelStile);

  const headStile = markNamedPart(makeMesh(
    'gate_head_stile',
    makeRoundedBox(L.stileW * 0.92, L.gateH + 0.035, L.stileD, 0.012, 2, smooth),
    matTimberDark
  ));
  headStile.position.set(L.leafW - L.stileW * 0.46, L.gateBotY + (L.gateH + 0.035) * 0.5, 0);
  doorOff.add(headStile);

  const railLen = L.leafW - L.stileW * 1.15;
  const railGeo = makeRoundedBox(railLen, L.railH, L.railD, 0.009, 2, smooth);
  for (let i = 0; i < railYs.length; i++) {
    const rail = markNamedPart(makeMesh(`gate_rail_${i + 1}`, railGeo, matTimber));
    rail.position.set(L.leafW * 0.5 + 0.004, railYs[i], 0);
    rail.rotation.z = (rand() - 0.5) * 0.012;
    doorOff.add(rail);
  }
  railGeo.dispose();

  const battenH = L.gateH - 0.02;
  const battenGeo = makeRoundedBox(0.068, battenH, 0.024, 0.007, 1, smooth);
  for (const [tag, bz] of [['f', L.railD * 0.5 + 0.010], ['b', -(L.railD * 0.5 + 0.010)]]) {
    const batten = makeMesh(`gate_mid_batten_${tag}`, battenGeo, matTimberDark);
    batten.position.set(L.leafW * 0.50, L.gateBotY + L.gateH * 0.5, bz);
    doorOff.add(batten);
  }
  battenGeo.dispose();

  const braceStart = [L.stileW + 0.015, railYs[0] + 0.015, L.railD * 0.5 + 0.013];
  const braceEnd = [L.leafW - L.stileW * 0.92, railYs[railYs.length - 1] - 0.015, L.railD * 0.5 + 0.013];
  const diagLen = Math.hypot(braceEnd[0] - braceStart[0], braceEnd[1] - braceStart[1]);
  const diagAng = Math.atan2(braceEnd[1] - braceStart[1], braceEnd[0] - braceStart[0]);
  const diagGeo = makeRoundedBox(diagLen, 0.072, 0.024, 0.008, 2, smooth);
  const diagFront = markNamedPart(makeMesh('gate_diag_brace_f', diagGeo, matTimberDark));
  diagFront.position.set((braceStart[0] + braceEnd[0]) * 0.5, (braceStart[1] + braceEnd[1]) * 0.5, L.railD * 0.5 + 0.013);
  diagFront.rotation.z = diagAng;
  doorOff.add(diagFront);

  const diagBack = makeMesh('gate_diag_brace_b', diagGeo, matTimberDark);
  diagBack.position.set((braceStart[0] + braceEnd[0]) * 0.5, (braceStart[1] + braceEnd[1]) * 0.5, -(L.railD * 0.5 + 0.013));
  diagBack.rotation.z = diagAng;
  doorOff.add(diagBack);
  diagGeo.dispose();

  const strapLen = 0.44;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapLen, 0.048, L.stileD + 0.018, 0.007, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.062, 10);
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (let i = 0; i < hingeYs.length; i++) {
    const hy = hingeYs[i];
    const strap = markNamedPart(makeMesh(`gate_hinge_strap_${i + 1}`, strapGeo, matIron));
    strap.position.set(strapLen * 0.5 + 0.008, hy, 0);
    doorOff.add(strap);

    const knuckle = makeMesh(`gate_hinge_knuckle_${i + 1}`, knuckleGeo, matIron);
    knuckle.position.set(0, hy, 0);
    doorOff.add(knuckle);

    for (const rx of [0.14, 0.28, 0.40]) {
      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`gate_strap_rivet_${i + 1}_${rx > 0.3 ? '3' : rx > 0.2 ? '2' : '1'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(rx, hy, sz * (L.stileD * 0.5 + 0.011));
        doorOff.add(rivet);
      }
    }
  }
  strapGeo.dispose(); knuckleGeo.dispose();

  const latchPlate = markNamedPart(makeMesh('gate_latch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.096, L.stileD + 0.018, 0.007, 1, 2.8)), matIron));
  latchPlate.position.set(L.leafW - L.stileW * 0.52, catchY, 0);
  doorOff.add(latchPlate);

  const latchBar = makeMesh('gate_latch_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.026, 0.022, 0.006, 1, 2.8)), matIron);
  latchBar.position.set(L.leafW - 0.01, catchY, L.stileD * 0.5 + 0.016);
  doorOff.add(latchBar);

  const latchHandle = makeMesh('gate_latch_ring', new THREE.TorusGeometry(0.036, 0.008, 6, 12), matBrass);
  latchHandle.position.set(L.leafW - L.stileW * 0.72, catchY - 0.012, L.stileD * 0.5 + 0.024);
  doorOff.add(latchHandle);

  for (const sz of [-1, 1]) {
    const midBolt = makeMesh(`gate_mid_bolt_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
    midBolt.position.set(L.leafW * 0.50, L.gateBotY + L.gateH * 0.5, sz * (L.railD * 0.5 + 0.026));
    doorOff.add(midBolt);
  }
  rivetGeo.dispose();

  if (hasPostLantern) {
    const lx = -L.postX;
    const armY = L.postH - 0.16;
    const crookPts = [
      [lx, armY - 0.06, L.postD * 0.42],
      [lx, armY + 0.04, L.postD * 0.5 + 0.09],
      [lx, armY + 0.12, L.postD * 0.5 + 0.18],
      [lx, armY + 0.06, L.postD * 0.5 + 0.24]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.016, 0.014, 0.012, 0.010], 12, 8);
    const crook = markNamedPart(makeMesh('lantern_bracket_arm', crookGeo, matIron));
    animGroup.add(crook);
    crookGeo.dispose();

    const braceStrut = makeStrutBetween(
      'lantern_bracket_strut',
      [lx, armY - 0.18, L.postD * 0.46],
      [lx, armY + 0.07, L.postD * 0.5 + 0.14],
      0.010, matIron, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    braceStrut.castShadow = true;

    const lanZ = L.postD * 0.5 + 0.24;
    const lanTopY = armY + 0.05;
    const lanCapGeo = makeLatheProfile([
      [0, 0.09], [0.025, 0.08], [0.082, 0.02], [0.092, 0.0], [0.078, -0.012], [0, -0.012]
    ], 8);
    const lanCap = markNamedPart(makeMesh('post_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lx, lanTopY - 0.09, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = new THREE.CylinderGeometry(0.066, 0.056, 0.14, 8);
    const lanGlass = markNamedPart(makeMesh('post_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(lx, lanTopY - 0.16, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const lanCore = markNamedPart(makeMesh('post_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(lx, lanTopY - 0.165, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0.018], [0.072, 0.018], [0.062, -0.018], [0.028, -0.036], [0, -0.044]
    ], 8);
    const lanBase = makeMesh('post_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lx, lanTopY - 0.245, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const plaqueBoard = markNamedPart(makeMesh(
      'ranch_sign_board',
      makeRoundedBox(0.22, 0.115, 0.024, 0.008, 1, 2.5),
      matTimberDark
    ));
    plaqueBoard.position.set(L.postX, L.postH - 0.22, L.postD * 0.5 + 0.010);
    animGroup.add(plaqueBoard);

    mountSurfaceDecal('ranch_sign_decal', plaqueBoard, matPlaqueDecal, [0.195, 0.096], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [L.postX, L.postH + L.capH + 0.022, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('post_sign_mount', animGroup, [L.postX, L.postH - 0.22, L.postD * 0.5 + 0.015], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(postNodes[0], { name: 'col_gate_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(postNodes[1], { name: 'col_gate_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOff, { name: 'col_gate_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}