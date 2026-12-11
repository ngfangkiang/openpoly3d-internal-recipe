// Asset: pizza_wheel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase (+ blade_rotor_pivot)
export const meta = {
  id: 'pizza_wheel',
  name: 'Artisan Pizza Wheel',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'handheld_tool', 'rotary_blade', 'customizable_colorway'],
  sceneTags: ['pizza', 'kitchen', 'culinary', 'cutter', 'wheel', 'food', 'tool', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for inventory or table placement',
    grip: 'Ergonomic handle grip center for character hand_r attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'bistro_rosso', 'modern_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.085,
      min: 0.065,
      max: 0.110,
      step: 0.005
    },
    hasSafetyGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCounterStand: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Artisan Walnut Cutter',
      values: { colorway: 'artisan_walnut', accentColor: '', wheelRadius: 0.085, hasSafetyGuard: true, hasCounterStand: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Fork Slate',
      values: { colorway: 'modern_slate', accentColor: '', wheelRadius: 0.065, hasSafetyGuard: false, hasCounterStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bistro Rosso Display',
      values: { colorway: 'bistro_rosso', accentColor: '', wheelRadius: 0.110, hasSafetyGuard: true, hasCounterStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Bistro Showcase',
      values: { colorway: 'modern_slate', accentColor: '#00E5FF', wheelRadius: 0.090, hasSafetyGuard: true, hasCounterStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Wheel Counter Cradle',
      values: { colorway: 'bistro_rosso', accentColor: '#FF9E2C', wheelRadius: 0.095, hasSafetyGuard: false, hasCounterStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wood_fired_pizza_pie',
    'wooden_pizza_peel',
    'parmesan_cheese_shaker',
    'italian_olive_oil_cruet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'bistro_rosso', 'modern_slate'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.065, 0.110, 0.085);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const hasCounterStand = options.hasCounterStand !== undefined ? Boolean(options.hasCounterStand) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasSafetyGuard, hasCounterStand, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: { handle: '#8B5A32', trim: '#D4A24C', steel: '#CFD8E2', rubber: '#32373F', stand: '#6E4726', accent: '#FF9E2C', handleRough: 0.74, handleMicro: 'wood' },
    bistro_rosso:   { handle: '#C93B4B', trim: '#E0B24C', steel: '#D6DFE8', rubber: '#2E333B', stand: '#9C6B3F', accent: '#FFCA3A', handleRough: 0.44, handleMicro: 'cloth' },
    modern_slate:   { handle: '#3D444E', trim: '#98A4B3', steel: '#C8D3DE', rubber: '#23272E', stand: '#4B525D', accent: '#00E5FF', handleRough: 0.80, handleMicro: 'knurled_grip' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const rHub = rWheel * 0.30;
  const halfHubT = 0.0085 * S;
  const halfWebT = 0.0040 * S;
  const standBaseH = 0.022 * S;
  const standLiftY = hasCounterStand ? 0.016 * S : 0.0;
  const axleY = standLiftY + rWheel;
  const wheelZ = 0.105 * S;
  const forkMidX = halfHubT + 0.0095 * S;
  const bolsterZ = wheelZ - rWheel - 0.024 * S;
  const bolsterY = axleY + 0.006 * S;
  const handleLen = 0.195 * S;
  const pommelZ = bolsterZ - handleLen;
  const handleEndRy = 0.017 * S;
  const restPadH = 0.007 * S;
  const pommelY = standLiftY + handleEndRy + restPadH;
  const handleMidZ = (bolsterZ + pommelZ) * 0.5;
  const handleMidY = Math.max(bolsterY, pommelY) + 0.016 * S;
  const rMedallion = 0.0145 * S;
  const rGuard = rWheel + 0.012 * S;

  const L = strictLayout({
    S, rWheel, rHub, halfHubT, halfWebT, standBaseH, standLiftY,
    axleY, wheelZ, forkMidX, bolsterZ, bolsterY, handleLen, pommelZ,
    handleEndRy, restPadH, pommelY, handleMidZ, handleMidY, rMedallion, rGuard
  });

  const matHandle = makeMat('mat_pizza_handle', 'wood_natural', {
    color: pal.handle, roughness: pal.handleRough, metalness: 0.03,
    microTexture: true, microKind: pal.handleMicro
  });
  const matSteel = makeMat('mat_pizza_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matTrim = makeMat('mat_pizza_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pizza_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStand = makeMat('mat_pizza_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matAccent = makeMat('mat_pizza_accent', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.22,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pizza_handle) {
      matByName.mat_pizza_handle.color.set(p.handle);
      setBasePbr(matByName.mat_pizza_handle, { roughness: p.handleRough });
    }
    if (matByName.mat_pizza_steel) matByName.mat_pizza_steel.color.set(p.steel);
    if (matByName.mat_pizza_trim) matByName.mat_pizza_trim.color.set(p.trim);
    if (matByName.mat_pizza_rubber) matByName.mat_pizza_rubber.color.set(p.rubber);
    if (matByName.mat_pizza_stand) matByName.mat_pizza_stand.color.set(p.stand);
    if (matByName.mat_pizza_accent) {
      matByName.mat_pizza_accent.color.set(aHex);
      setDayEmissive(matByName.mat_pizza_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_pizza_accent, aHex, 1.35);
    }
  });

  // 1. Articulated Spinning Blade Rotor Assembly (Centered at local [0,0,0])
  const bladeRotorPivot = markNamedPart(mountPivotAtLocal('blade_rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'blade_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 0, spinAxis: 'x' }
  }));

  const bladePairs = [
    [0, -L.halfHubT],
    [L.rHub, -L.halfHubT],
    [L.rHub * 1.16, -L.halfWebT],
    [L.rWheel * 0.78, -L.halfWebT],
    [L.rWheel * 0.96, -0.0012 * S],
    [L.rWheel, 0],
    [L.rWheel * 0.96, 0.0012 * S],
    [L.rWheel * 0.78, L.halfWebT],
    [L.rHub * 1.16, L.halfWebT],
    [L.rHub, L.halfHubT],
    [0, L.halfHubT]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeLatheProfile(bladePairs, 28));
  const bladeMesh = markNamedPart(makeMesh('pizza_blade_disc', bladeGeo, matSteel));
  bladeMesh.rotation.z = -Math.PI * 0.5;
  bladeRotorPivot.add(bladeMesh);
  bladeGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHub * 0.88, 0], [L.rHub * 0.78, 0.0045 * S], [0, 0.0045 * S]
  ], 18));
  const ringGeo = new THREE.TorusGeometry(L.rHub * 0.70, 0.0024 * S, 8, 20);
  const studGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const flange = makeMesh(`blade_hub_flange_${tag}`, flangeGeo, matTrim);
    flange.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    flange.position.set(sx * (L.halfHubT - 0.001 * S), 0, 0);
    bladeRotorPivot.add(flange);

    const ring = makeMesh(`blade_accent_ring_${tag}`, ringGeo, matAccent, false);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.halfHubT + 0.0032 * S), 0, 0);
    bladeRotorPivot.add(ring);

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI * 0.5) + (idx * 0.0);
      const rStud = L.rWheel * 0.54;
      const stud = makeMesh(`blade_balance_stud_${tag}_${k + 1}`, studGeo, matTrim);
      stud.position.set(sx * (L.halfWebT + 0.0016 * S), Math.sin(a) * rStud, Math.cos(a) * rStud);
      bladeRotorPivot.add(stud);
    }
  }
  flangeGeo.dispose(); ringGeo.dispose(); studGeo.dispose();

  // 2. Twin-Prong Yoke / Fork & Axle Hardware
  const axlePinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, L.forkMidX * 2 + 0.012 * S, 12);
  const axlePin = makeMesh('yoke_axle_pin', axlePinGeo, matTrim);
  axlePin.rotation.z = Math.PI * 0.5;
  axlePin.position.set(0, L.axleY, L.wheelZ);
  animGroup.add(axlePin);
  axlePinGeo.dispose();

  const capNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.0145 * S, 0], [0.0145 * S, 0.005 * S], [0.010 * S, 0.0095 * S], [0, 0.0105 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const forkPts = [
      [sx * L.forkMidX, L.axleY, L.wheelZ],
      [sx * (L.forkMidX + 0.003 * S), L.axleY + 0.004 * S, L.wheelZ - L.rWheel * 0.55],
      [sx * (L.forkMidX * 0.72), L.bolsterY, L.bolsterZ + 0.018 * S],
      [sx * (0.008 * S), L.bolsterY, L.bolsterZ - 0.012 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(makeTaperedTube(forkPts, [0.010 * S, 0.0095 * S, 0.009 * S, 0.0105 * S], 14, 8, {
      profile: 'strap', aspect: 0.48, normalHint: [sx, 0, 0]
    }));
    const forkArm = markNamedPart(makeMesh(`yoke_fork_arm_${tag}`, forkGeo, matSteel));
    animGroup.add(forkArm);
    forkGeo.dispose();

    const capNut = makeMesh(`yoke_axle_cap_${tag}`, capNutGeo, matTrim);
    capNut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    capNut.position.set(sx * (L.forkMidX + 0.0045 * S), L.axleY, L.wheelZ);
    animGroup.add(capNut);
  }
  capNutGeo.dispose();

  const neckBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.032 * S, 0.008 * S, 2, 2.4));
  const neckBridge = makeMesh('yoke_neck_bridge', neckBridgeGeo, matSteel);
  neckBridge.position.set(0, L.bolsterY, L.bolsterZ + 0.010 * S);
  animGroup.add(neckBridge);
  neckBridgeGeo.dispose();

  // 3. Optional Curved Safety & Finger Guard Shield (Structure Knob)
  if (hasSafetyGuard) {
    const guardPts = [];
    const segs = 12;
    const startAng = 0.42;
    const endAng = 2.68;
    for (let i = 0; i <= segs; i++) {
      const a = startAng + (i / segs) * (endAng - startAng);
      guardPts.push([0, L.axleY + Math.sin(a) * L.rGuard, L.wheelZ + Math.cos(a) * L.rGuard]);
    }
    const guardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardPts, 0.0145 * S, 18, 10, {
      profile: 'd_trim', aspect: 0.42, normalHint: [0, 1, 0]
    }));
    const guardMesh = markNamedPart(makeMesh('blade_safety_guard', guardGeo, matTrim));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const spineGeo = makeTaperedTube(guardPts, 0.0042 * S, 16, 8, { profile: 'round' });
    const spineMesh = makeMesh('blade_guard_spine', spineGeo, matSteel);
    spineMesh.position.set(0, 0.0045 * S, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const gMidA = 2.25;
    const gAttachY = L.axleY + Math.sin(gMidA) * L.rGuard;
    const gAttachZ = L.wheelZ + Math.cos(gMidA) * L.rGuard;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`blade_guard_strut_${tag}`, [sx * L.forkMidX, L.axleY + 0.004 * S, L.wheelZ - L.rWheel * 0.52], [sx * 0.009 * S, gAttachY, gAttachZ], 0.0045 * S, matTrim, {
        embed: 0.008 * S, radialSeg: 8, parent: animGroup
      });
    }

    const thumbPadGeo = makeRoundedBox(0.028 * S, 0.011 * S, 0.032 * S, 0.004 * S, 2, 2.3);
    const thumbPad = markNamedPart(makeMesh('bolster_thumb_pad', thumbPadGeo, matRubber));
    thumbPad.position.set(0, L.bolsterY + 0.025 * S, L.bolsterZ + 0.002 * S);
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();

    const ribGeo = makeRoundedBox(0.022 * S, 0.003 * S, 0.0035 * S, 0.001 * S, 1, 2.2);
    for (let r = -1; r <= 1; r++) {
      const rib = makeMesh(`thumb_pad_rib_${r + 2}`, ribGeo, matTrim);
      rib.position.set(0, L.bolsterY + 0.0305 * S, L.bolsterZ + 0.002 * S + r * 0.008 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 4. Flared Finger Guard Bolster & Ergonomic Sculpted Handle
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.022 * S, 0.010 * S, 2, 2.35));
  const bolsterMesh = markNamedPart(makeMesh('handle_finger_bolster', bolsterGeo, matTrim));
  bolsterMesh.position.set(0, L.bolsterY, L.bolsterZ);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const evalHandleY = (u) => {
    const linY = L.bolsterY * (1 - u) + L.pommelY * u;
    const arch = Math.sin(u * Math.PI) * 0.016 * S;
    return linY + arch;
  };
  const evalHandleRx = (u) => (0.0155 + Math.sin(u * Math.PI) * 0.0075 - u * 0.0015) * S;
  const evalHandleRy = (u) => (0.0165 + Math.sin(u * Math.PI) * 0.0065 + u * 0.0005) * S;

  const handlePath = [];
  const handleStations = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const z = L.bolsterZ - 0.006 * S - u * (L.handleLen - 0.012 * S);
    handlePath.push([0, evalHandleY(u), z]);
    handleStations.push({ t: u, profile: 'circle', scaleX: evalHandleRx(u), scaleY: evalHandleRy(u) });
  }
  const handleGeo = makeLoftSurface(handlePath, handleStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const handleMesh = markNamedPart(makeMesh('handle_grip_body', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const tangTopPts = [];
  const tangBotPts = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    const z = L.bolsterZ - 0.008 * S - u * (L.handleLen - 0.016 * S);
    const y = evalHandleY(u);
    const ry = evalHandleRy(u);
    tangTopPts.push([0, y + ry - 0.001 * S, z]);
    tangBotPts.push([0, y - ry + 0.001 * S, z]);
  }
  const tangTopGeo = makeTaperedTube(tangTopPts, 0.0042 * S, 14, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('handle_tang_top', tangTopGeo, matTrim));
  tangTopGeo.dispose();

  const tangBotGeo = makeTaperedTube(tangBotPts, 0.0042 * S, 14, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('handle_tang_bot', tangBotGeo, matTrim));
  tangBotGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (const [ri, u] of [[1, 0.25], [2, 0.52], [3, 0.78]]) {
    const z = L.bolsterZ - 0.006 * S - u * (L.handleLen - 0.012 * S);
    const y = evalHandleY(u);
    const rx = evalHandleRx(u);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`handle_rivet_${sx > 0 ? 'l' : 'r'}_${ri}`, rivetGeo, matTrim);
      riv.position.set(sx * (rx + 0.0008 * S), y, z);
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Rear Ferrule, Pommel Cap, Counter Rest Pad & Hanging Loop
  const rearFerruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [L.handleEndRy * 1.10, -0.010 * S], [L.handleEndRy * 1.15, 0.008 * S],
    [L.handleEndRy * 0.96, 0.016 * S], [0, 0.016 * S]
  ], 16));
  const rearFerrule = markNamedPart(makeMesh('handle_rear_ferrule', rearFerruleGeo, matTrim));
  rearFerrule.rotation.x = -Math.PI * 0.5;
  rearFerrule.position.set(0, L.pommelY, L.pommelZ);
  animGroup.add(rearFerrule);
  rearFerruleGeo.dispose();

  const restPadGeo = makeRoundedBox(0.024 * S, L.restPadH + 0.004 * S, 0.028 * S, 0.003 * S, 1, 2.3);
  const restPad = makeMesh('handle_counter_rest_pad', restPadGeo, matRubber);
  restPad.position.set(0, L.standLiftY + (L.restPadH + 0.004 * S) * 0.5, L.pommelZ + 0.010 * S);
  animGroup.add(restPad);
  restPadGeo.dispose();

  const loopPts = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const a = -Math.PI * 0.85 + t * Math.PI * 1.70;
    const lx = Math.sin(a) * 0.018 * S;
    const lz = L.pommelZ - 0.018 * S - (1 - Math.cos(a)) * 0.014 * S;
    loopPts.push([lx, L.pommelY, lz]);
  }
  const loopGeo = bakeConvexEdgeHighlight(makeTaperedTube(loopPts, 0.0046 * S, 16, 8, { profile: 'round' }));
  const loopMesh = markNamedPart(makeMesh('handle_hanging_loop', loopGeo, matSteel));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // Top-Handle Branded Crest Medallion + Circular Canvas Decal
  const medU = 0.24;
  const medZ = L.bolsterZ - 0.006 * S - medU * (L.handleLen - 0.012 * S);
  const medY = evalHandleY(medU) + evalHandleRy(medU) - 0.001 * S;
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.0045 * S], [L.rMedallion * 0.90, 0.0055 * S], [0, 0.0055 * S]
  ], 18));
  const medMesh = markNamedPart(makeMesh('handle_crest_medallion', medGeo, matTrim));
  medMesh.position.set(0, medY, medZ);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pizza_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B1D14';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.20, cy + w * 0.18);
    ctx2d.lineTo(cx - w * 0.20, cy + w * 0.18);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    for (const [px, py] of [[cx, cy - w * 0.02], [cx - w * 0.07, cy + w * 0.09], [cx + w * 0.07, cy + w * 0.09]]) {
      ctx2d.beginPath();
      ctx2d.arc(px, py, w * 0.042, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('handle_crest_decal', medMesh, matCrestDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 5. Optional Artisan Countertop Display Cradle (Structure Knob)
  if (hasCounterStand) {
    const standW = 0.092 * S;
    const standD = (L.wheelZ + L.rWheel * 0.72) - (L.pommelZ - 0.015 * S);
    const standCenterZ = ((L.wheelZ + L.rWheel * 0.72) + (L.pommelZ - 0.015 * S)) * 0.5;
    const standPlinthGeo = makeRoundedBox(standW, L.standBaseH, standD, 0.006 * S, 2, 2.35);
    const standPlinth = markNamedPart(makeMesh('counter_stand_base', standPlinthGeo, matStand));
    standPlinth.position.set(0, L.standBaseH * 0.5, standCenterZ);
    animGroup.add(standPlinth);
    standPlinthGeo.dispose();

    const footGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (standW * 0.5 - 0.014 * S), 0.0025 * S, standCenterZ + sz * (standD * 0.5 - 0.018 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, L.rWheel * 1.05, 0.004 * S, 2, 2.3));
    const cheekX = L.halfWebT + 0.015 * S;
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`stand_wheel_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStand);
      cheek.position.set(sx * cheekX, L.standBaseH + 0.015 * S, L.wheelZ);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.032 * S, 0.004 * S, 1, 2.3));
    for (const sx of [-1, 1]) {
      const saddle = makeMesh(`stand_handle_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matTrim);
      saddle.position.set(sx * 0.022 * S, L.standBaseH + 0.011 * S, L.pommelZ + 0.028 * S);
      animGroup.add(saddle);
    }
    saddleGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2616';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIZZERIA', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });

    mountSurfaceDecal('stand_front_plaque', standPlinth, matPlaque, [0.068 * S, 0.015 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.axleY * 0.85, (L.wheelZ + L.pommelZ) * 0.5], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleMidY, L.handleMidZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_pizza_wheel_main',
    type: 'box',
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