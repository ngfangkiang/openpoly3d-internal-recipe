// Asset: dumpster_boost_prop | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dumpster_boost_prop',
  name: 'Dumpster Boost Prop',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'jump_boost_pad', 'customizable_colorway'],
  sceneTags: ['urban', 'dumpster', 'boost', 'jump_pad', 'trigger', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dumpster cavity for boost core VFX, pickups, or hidden loot',
    top_stack: 'Top center of launch lid for player bounce point or stacked urban props',
    slot_1: 'Launch pad boost thruster VFX emitter on top of the spring lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_green',
      options: ['metro_green', 'hazard_yellow', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.20,
      max: 1.80,
      step: 0.05
    },
    hasNitroManifold: {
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
      label: 'Metro Boost Dumpster',
      values: { colorway: 'metro_green', accentColor: '', binWidth: 1.48, hasNitroManifold: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Hopper',
      values: { colorway: 'hazard_yellow', accentColor: '', binWidth: 1.20, hasNitroManifold: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Turbo Launcher',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', binWidth: 1.80, hasNitroManifold: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Booster',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', binWidth: 1.50, hasNitroManifold: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Street Spring Bin',
      values: { colorway: 'metro_green', accentColor: '#FF3B6B', binWidth: 1.65, hasNitroManifold: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_spring_hydrant',
    'alley_neon_bounce_sign',
    'hazard_barricade_ramp',
    'industrial_boost_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_green', 'hazard_yellow', 'cyber_cobalt'], 'metro_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 1.20, 1.80, 1.48);
  const hasNitroManifold = options.hasNitroManifold !== undefined ? Boolean(options.hasNitroManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasNitroManifold, openAmount, nightMode, scale: scaleVal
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
    metro_green:   { body: '#2F7D4E', tank: '#C93B4B', rubber: '#2B3038', iron: '#3A414A', brass: '#D4A24C', bag: '#343B46', glow: '#00E5FF' },
    hazard_yellow: { body: '#D99B26', tank: '#3A414A', rubber: '#262A30', iron: '#333942', brass: '#B8C4D0', bag: '#4A4E57', glow: '#FF9E2C' },
    cyber_cobalt:  { body: '#2F6FD6', tank: '#525964', rubber: '#242933', iron: '#363E4A', brass: '#D4A24C', bag: '#2D3442', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.085 * S;
  const wheelW = 0.056 * S;
  const casterH = rWheel * 2 + 0.032 * S;
  const skidH = 0.048 * S;
  const skidY = casterH + skidH * 0.5;
  const bodyBotY = casterH + skidH - 0.008 * S;
  const bodyW = binWidth * S;
  const bodyH = 0.86 * S;
  const bodyD = 0.96 * S;
  const wallT = 0.068 * S;
  const cavityDepth = bodyH * 0.72;
  const cavityFloorY = bodyBotY + bodyH - cavityDepth;
  const lidHingeY = bodyBotY + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const lidH = 0.095 * S;
  const padH = 0.038 * S;
  const rTank = 0.115 * S;
  const tankH = 0.52 * S;
  const rSpring = 0.105 * S;
  const rCoil = 0.017 * S;
  const rGauge = 0.064 * S;

  const L = strictLayout({
    S, rWheel, wheelW, casterH, skidH, skidY, bodyBotY,
    bodyW, bodyH, bodyD, wallT, cavityDepth, cavityFloorY,
    lidHingeY, lidHingeZ, lidH, padH, rTank, tankH,
    rSpring, rCoil, rGauge, hasNitroManifold
  });

  const sm = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.34, hdrMetalness: 0.72,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTank = makeMat('mat_nitro_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.38, metalness: 0.38, hdrMetalness: 0.78,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBag = makeMat('mat_trash_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_boost_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_nitro_tank) matByName.mat_nitro_tank.color.set(p.tank);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_trash_bag) matByName.mat_trash_bag.color.set(p.bag);
    if (matByName.mat_boost_glow) {
      matByName.mat_boost_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boost_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_boost_glow, gHex, 1.35);
    }
  });

  // 1. Undercarriage: 4 Swivel Caster Wheels + Twin Skid Rails (y = 0 grounded)
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.78, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.78, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.42, -L.wheelW * 0.56],
    [L.rWheel * 0.46, -L.wheelW * 0.48],
    [L.rWheel * 0.46, L.wheelW * 0.48],
    [L.rWheel * 0.42, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 12);
  const yokeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, sm));
  const yokeCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rWheel * 1.25, 0.072 * S, 0.005 * S, 1, sm));

  const casterX = L.bodyW * 0.5 - 0.14 * S;
  const casterZ = L.bodyD * 0.5 - 0.15 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterX;
      const cz = sz * casterZ;

      const tire = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rWheel, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matBrass);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const topPlate = makeMesh(`caster_plate_${tag}`, yokeTopGeo, matIron);
      topPlate.position.set(cx, L.casterH - 0.014 * S, cz);
      animGroup.add(topPlate);

      for (const sideCheek of [-1, 1]) {
        const cheek = makeMesh(`caster_yoke_${tag}_${sideCheek > 0 ? 'a' : 'b'}`, yokeCheekGeo, matIron);
        cheek.position.set(cx + sideCheek * (L.wheelW * 0.5 + 0.014 * S), L.rWheel + L.rWheel * 0.45, cz);
        animGroup.add(cheek);
      }
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  yokeTopGeo.dispose();
  yokeCheekGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, L.bodyD - 0.06 * S, 0.010 * S, 1, sm));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`bottom_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
    skid.position.set(sx * casterX, L.skidY, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Primary Hollow Dumpster Body + Upper Rim Collar + Ribs + Side Fork Pockets
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('dumpster_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.044 * S, 0.056 * S, L.bodyD + 0.044 * S, 0.014 * S, 1, sm));
  const rimHoopFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.048 * S, 0.052 * S, 0.046 * S, 0.012 * S, 1, sm));
  const rimHoopSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.052 * S, L.bodyD + 0.024 * S, 0.012 * S, 1, sm));
  rimBandGeo.dispose();

  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`rim_rail_${sz > 0 ? 'front' : 'back'}`, rimHoopFrontBackGeo, matIron);
    rimFB.position.set(0, L.lidHingeY - 0.026 * S, sz * (L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimS = makeMesh(`rim_rail_${sx > 0 ? 'l' : 'r'}`, rimHoopSideGeo, matIron);
    rimS.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.lidHingeY - 0.026 * S, 0);
    animGroup.add(rimS);
  }
  rimHoopFrontBackGeo.dispose();
  rimHoopSideGeo.dispose();

  // Corner bumper posts + rivets (front & back)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.bodyH - 0.04 * S, 0.062 * S, 0.014 * S, 1, sm));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`corner_guard_${cTag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyBotY + L.bodyH * 0.48, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      for (const [rIdx, ry] of [L.bodyBotY + 0.14 * S, L.bodyBotY + L.bodyH - 0.14 * S].entries()) {
        const rivet = makeMesh(`corner_rivet_${cTag}_${rIdx + 1}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), ry, sz * (L.bodyD * 0.5 + 0.010 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Corrugated vertical stiffening ribs on outer thirds of front (+Z) & full back (-Z)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH * 0.68, 0.032 * S, 0.010 * S, 1, sm));
  const frontRibOffsets = [-L.bodyW * 0.36, L.bodyW * 0.36];
  for (const [i, rx] of frontRibOffsets.entries()) {
    const fRib = makeMesh(`front_rib_${i + 1}`, ribGeo, matBody);
    fRib.position.set(rx, L.bodyBotY + L.bodyH * 0.46, L.bodyD * 0.5 + 0.006 * S);
    animGroup.add(fRib);
  }
  const backRibOffsets = [-L.bodyW * 0.34, 0, L.bodyW * 0.34];
  for (const [i, rx] of backRibOffsets.entries()) {
    const bRib = makeMesh(`back_rib_${i + 1}`, ribGeo, matBody);
    bRib.position.set(rx, L.bodyBotY + L.bodyH * 0.46, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(bRib);
  }
  ribGeo.dispose();

  // Side forklift pocket sleeves (+X / -X using native upAxis!)
  const pocketLGeo = makeRecessedPanel(0.088 * S, 0.14 * S, 0.38 * S, 0.024 * S, 0.058 * S, 0.010 * S, { upAxis: '+x' });
  const pocketRGeo = makeRecessedPanel(0.088 * S, 0.14 * S, 0.38 * S, 0.024 * S, 0.058 * S, 0.010 * S, { upAxis: '-x' });
  const pocketL = markNamedPart(makeMesh('fork_pocket_l', pocketLGeo, matIron));
  pocketL.position.set(L.bodyW * 0.5 + 0.032 * S, L.bodyBotY + L.bodyH * 0.48, 0);
  animGroup.add(pocketL);
  const pocketR = markNamedPart(makeMesh('fork_pocket_r', pocketRGeo, matIron));
  pocketR.position.set(-L.bodyW * 0.5 - 0.032 * S, L.bodyBotY + L.bodyH * 0.48, 0);
  animGroup.add(pocketR);
  pocketLGeo.dispose();
  pocketRGeo.dispose();

  // Front trigger handle bar + glowing boost status beacon
  const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.044 * S, 0.052 * S, 0.012 * S, 1, sm));
  const frontBar = markNamedPart(makeMesh('front_boost_bar', frontBarGeo, matBrass));
  frontBar.position.set(0, L.bodyBotY + 0.13 * S, L.bodyD * 0.5 + 0.020 * S);
  animGroup.add(frontBar);
  frontBarGeo.dispose();

  const frontBeaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, sm));
  const frontBeacon = makeMesh('front_boost_beacon', frontBeaconGeo, matGlow, false);
  frontBeacon.position.set(0, L.bodyBotY + 0.13 * S, L.bodyD * 0.5 + 0.044 * S);
  animGroup.add(frontBeacon);
  frontBeaconGeo.dispose();

  // Front stencil decal (unobstructed center panel on +Z)
  const matFrontDecal = makeCanvasDecal('mat_dumpster_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 32);
      ctx2d.lineTo(x - 28, 32);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 32);
      ctx2d.lineTo(x + 18, h - 32);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 38, w - 28, h - 76);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOST', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('dumpster_front_stencil', bodyMesh, matFrontDecal, [L.bodyW * 0.44, L.bodyH * 0.44], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior Cavity: Baseplate + Core Thruster (core_pivot) + Twin Helical Launch Springs + Trash Bags
  const innerW = L.bodyW - L.wallT * 2 - 0.02 * S;
  const innerD = L.bodyD - L.wallT * 2 - 0.02 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.92, 0.036 * S, innerD * 0.88, 0.008 * S, 1, sm));
  const plateMesh = markNamedPart(makeMesh('boost_baseplate', plateGeo, matIron));
  plateMesh.position.set(0, L.cavityFloorY + 0.016 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + 0.034 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 1.2 }
  }));

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [0.16 * S, 0],
    [0.15 * S, 0.08 * S],
    [0.11 * S, 0.18 * S],
    [0.13 * S, 0.24 * S],
    [0, 0.24 * S]
  ], 16);
  const nozzleMesh = makeMesh('boost_core_nozzle', nozzleGeo, matBrass);
  corePivot.add(nozzleMesh);
  nozzleGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('boost_core_crystal', crystalGeo, matGlow, false));
  crystalMesh.position.set(0, 0.30 * S, 0);
  crystalMesh.scale.set(1.0, 1.35, 1.0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // Twin helical launch springs inside cavity
  const springH = Math.max(0.28 * S, L.cavityDepth - 0.12 * S);
  const coilPts = [];
  const coilSteps = 32;
  const turns = 4.0;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * turns * Math.PI * 2;
    coilPts.push([Math.cos(ang) * L.rSpring, t * springH, Math.sin(ang) * L.rSpring]);
  }
  const springGeo = makeTaperedTube(coilPts, L.rCoil, 36, 8, { profile: 'round', capEnds: true });
  const capGeo = makeLatheProfile([
    [0, 0], [L.rSpring + 0.022 * S, 0], [L.rSpring + 0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const springX = Math.min(innerW * 0.30, L.bodyW * 0.28);
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const springMesh = markNamedPart(makeMesh(`launch_spring_${sTag}`, springGeo, matBrass));
    springMesh.position.set(sx * springX, L.cavityFloorY + 0.032 * S, 0);
    animGroup.add(springMesh);

    const springCap = makeMesh(`launch_spring_cap_${sTag}`, capGeo, matIron);
    springCap.position.set(sx * springX, L.cavityFloorY + 0.032 * S + springH - 0.010 * S, 0);
    animGroup.add(springCap);
  }
  springGeo.dispose();
  capGeo.dispose();

  // Stylized cushioned trash bags tucked inside front corners of cavity
  const bagGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.05, scaleY: 0.88, scaleZ: 0.95, seed: 11 });
  const bagCoords = [
    [1, -innerW * 0.30, innerD * 0.26],
    [2, innerW * 0.30, innerD * 0.26],
    [3, -innerW * 0.28, -innerD * 0.26]
  ];
  for (const [bIdx, bx, bz] of bagCoords) {
    const bag = makeMesh(`cavity_trash_bag_${bIdx}`, bagGeo, matBag);
    bag.position.set(bx, L.cavityFloorY + 0.13 * S, bz);
    bag.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(bag);
  }
  bagGeo.dispose();

  // 4. Optional Structure Knob: Rear + Side Nitro Boost Manifold, Guard Rails & Pressure Gauge
  if (L.hasNitroManifold) {
    const tankProfile = [
      [0, -L.tankH * 0.5],
      [L.rTank * 0.65, -L.tankH * 0.48],
      [L.rTank, -L.tankH * 0.36],
      [L.rTank, L.tankH * 0.34],
      [L.rTank * 0.68, L.tankH * 0.46],
      [L.rTank * 0.36, L.tankH * 0.5],
      [0, L.tankH * 0.5]
    ];
    const tankGeo = makeLatheProfile(tankProfile, 16);
    const bandGeo = makeLatheProfile([
      [0, -0.022 * S], [L.rTank + 0.014 * S, -0.022 * S], [L.rTank + 0.014 * S, 0.022 * S], [0, 0.022 * S]
    ], 16);
    const valveGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.055 * S], [0.056 * S, 0.065 * S], [0.056 * S, 0.088 * S], [0, 0.088 * S]
    ], 12);

    const tankY = L.bodyBotY + L.bodyH * 0.40;
    const tankZ = -L.bodyD * 0.5 - L.rTank - 0.028 * S;
    const tankX = L.bodyW * 0.24;

    for (const sx of [-1, 1]) {
      const tTag = sx > 0 ? 'l' : 'r';
      const tx = sx * tankX;

      const tank = markNamedPart(makeMesh(`nitro_tank_${tTag}`, tankGeo, matTank));
      tank.position.set(tx, tankY, tankZ);
      animGroup.add(tank);

      for (const [bIdx, by] of [-0.14 * S, 0.14 * S].entries()) {
        const band = makeMesh(`nitro_band_${tTag}_${bIdx + 1}`, bandGeo, matIron);
        band.position.set(tx, tankY + by, tankZ);
        animGroup.add(band);

        makeStrutBetween(
          `nitro_bracket_${tTag}_${bIdx + 1}`,
          [tx, tankY + by, -L.bodyD * 0.5 + 0.015 * S],
          [tx, tankY + by, tankZ],
          0.024 * S,
          matIron,
          { embed: 0.015 * S, parent: animGroup }
        );
      }

      const valve = makeMesh(`nitro_valve_${tTag}`, valveGeo, matBrass);
      valve.position.set(tx, tankY + L.tankH * 0.48, tankZ);
      animGroup.add(valve);

      // Glowing level tube on rear face of tank
      makeStrutBetween(
        `nitro_glow_tube_${tTag}`,
        [tx, tankY - 0.13 * S, tankZ - L.rTank - 0.008 * S],
        [tx, tankY + 0.13 * S, tankZ - L.rTank - 0.008 * S],
        0.014 * S,
        matGlow,
        { embed: 0.006 * S, shadow: false, parent: animGroup }
      );
    }
    tankGeo.dispose();
    bandGeo.dispose();
    valveGeo.dispose();

    // Cross-manifold pipe bridging twin tanks + central pressure gauge
    makeStrutBetween(
      'nitro_cross_manifold',
      [-tankX, tankY + L.tankH * 0.52, tankZ],
      [tankX, tankY + L.tankH * 0.52, tankZ],
      0.022 * S,
      matBrass,
      { embed: 0.015 * S, parent: animGroup }
    );
    makeStrutBetween(
      'nitro_feed_pipe',
      [0, tankY + L.tankH * 0.52, tankZ],
      [0, tankY + L.tankH * 0.52, -L.bodyD * 0.5 + 0.020 * S],
      0.024 * S,
      matBrass,
      { embed: 0.015 * S, parent: animGroup }
    );

    // Circular rear pressure gauge with clipCircle decal
    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.024 * S], [L.rGauge, -0.024 * S], [L.rGauge, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const gaugeMesh = markNamedPart(makeMesh('nitro_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(0, tankY + L.tankH * 0.52, tankZ - 0.032 * S);
    animGroup.add(gaugeMesh);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_nitro_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E242B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.10 });
    const gaugeDiam = L.rGauge * 2 * 0.88;
    mountSurfaceDecal('nitro_gauge_face', gaugeMesh, matGaugeDecal, [gaugeDiam, gaugeDiam], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Side protective roll-bar rails
    for (const sx of [-1, 1]) {
      const railPts = [
        [sx * (L.bodyW * 0.5 - 0.015 * S), L.bodyBotY + 0.12 * S, L.bodyD * 0.36],
        [sx * (L.bodyW * 0.5 + 0.085 * S), L.bodyBotY + 0.12 * S, L.bodyD * 0.34],
        [sx * (L.bodyW * 0.5 + 0.085 * S), L.bodyBotY + 0.12 * S, -L.bodyD * 0.34],
        [sx * (L.bodyW * 0.5 - 0.015 * S), L.bodyBotY + 0.12 * S, -L.bodyD * 0.36]
      ];
      const railGeo = makeTaperedTube(railPts, 0.022 * S, 18, 8, { profile: 'round', capEnds: true });
      const railMesh = makeMesh(`side_guard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
      animGroup.add(railMesh);
      railGeo.dispose();
    }
  }

  // 5. Rear Hinge Knuckles + Hinged Boost Lid (lid_pivot at upper-rear rim)
  const knuckleGeo = makeLatheProfile([
    [0, -0.055 * S], [0.032 * S, -0.055 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.32), L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.045 * S, L.lidH, L.bodyD + 0.045 * S, 0.024 * S, 2, sm));
  const lidMesh = markNamedPart(makeMesh('dumpster_lid', lidShellGeo, matRubber));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5 + 0.012 * S);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  // Molded top launch pad platform + glowing chevron strips (top_down hero detail)
  const padW = L.bodyW * 0.78;
  const padD = L.bodyD * 0.74;
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, L.padH, padD, 0.014 * S, 2, sm));
  const padMesh = markNamedPart(makeMesh('boost_launch_pad', padGeo, matIron));
  padMesh.position.set(0, L.lidH + L.padH * 0.42, L.bodyD * 0.5 + 0.012 * S);
  lidOffset.add(padMesh);
  padGeo.dispose();

  const chevShape = [
    [-0.22 * S, -0.05 * S], [0, 0.09 * S], [0.22 * S, -0.05 * S],
    [0.18 * S, -0.10 * S], [0, 0.015 * S], [-0.18 * S, -0.10 * S]
  ];
  const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevShape, 0.016 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));
  for (const [cIdx, cz] of [-0.16 * S, 0.04 * S, 0.24 * S].entries()) {
    const chev = makeMesh(`lid_boost_chevron_${cIdx + 1}`, chevGeo, matGlow, false);
    chev.position.set(0, L.lidH + L.padH * 0.88, L.bodyD * 0.5 + 0.012 * S + cz);
    lidOffset.add(chev);
  }
  chevGeo.dispose();

  // Side grip lips on lid front & sides
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.036 * S, 0.048 * S, 0.010 * S, 1, sm));
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, L.lidH * 0.45, L.bodyD + 0.046 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Top-down launch pad decal
  const matTopDecal = makeCanvasDecal('mat_lid_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('JUMP PAD', w * 0.5, h * 0.84, w - 48);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('lid_pad_decal', padMesh, matTopDecal, [padW * 0.86, padD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.padH, L.bodyD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH + L.padH + 0.02 * S, L.bodyD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dumpster_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_dumpster_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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