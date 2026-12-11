// Asset: brass_sleigh_bell | Pack: holiday | OpenPoly3D V1.0 Recipe
// Hero cast-brass sleigh bell on a turned walnut & velvet plinth with optional leather harness strap and festive holly bow.

export const meta = {
  id: 'brass_sleigh_bell',
  name: 'Brass Sleigh Bell',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'holiday_ornament', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'winter', 'bell', 'brass', 'sleigh', 'festive', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top anchor above the brass crown eyelet or leather harness strap for hanging hooks or status VFX',
    slot_1: 'Front sound-chamber focal anchor for festive chime sparkles or holiday aura VFX'
  },
  parameters: {
    finish: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'antique_bronze', 'frosted_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.17,
      max: 0.28,
      step: 0.01
    },
    hasLeatherStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFestiveGarland: {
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
      label: 'Burnished Sleigh Bell',
      values: { finish: 'burnished_brass', accentColor: '', bellRadius: 0.22, hasLeatherStrap: true, hasFestiveGarland: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Antique Bell',
      values: { finish: 'antique_bronze', accentColor: '', bellRadius: 0.17, hasLeatherStrap: false, hasFestiveGarland: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Festive Sleigh Bell',
      values: { finish: 'burnished_brass', accentColor: '', bellRadius: 0.28, hasLeatherStrap: true, hasFestiveGarland: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Silver Bell',
      values: { finish: 'frosted_silver', accentColor: '#FF9E2C', bellRadius: 0.23, hasLeatherStrap: true, hasFestiveGarland: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Garlanded Bronze Bell',
      values: { finish: 'antique_bronze', accentColor: '#00E5FF', bellRadius: 0.25, hasLeatherStrap: false, hasFestiveGarland: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_box',
    'festive_pine_wreath',
    'winter_lantern_post',
    'wooden_holiday_sleigh'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const finish = pick(options.finish, ['burnished_brass', 'antique_bronze', 'frosted_silver'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellRadius = clamp(options.bellRadius, 0.17, 0.28, 0.22);
  const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
  const hasFestiveGarland = options.hasFestiveGarland !== undefined ? Boolean(options.hasFestiveGarland) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    finish, accentColor, bellRadius, hasLeatherStrap, hasFestiveGarland, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway: finish
  });

  const PALETTES = {
    burnished_brass: { metal: '#D4A24C', metalDark: '#9A6E28', wood: '#6E4726', leather: '#5A3A22', velvet: '#C93B4B', holly: '#2E6F40', glow: '#FF9E2C' },
    antique_bronze:  { metal: '#B58042', metalDark: '#704B22', wood: '#57361C', leather: '#472C19', velvet: '#A62D3E', holly: '#265D36', glow: '#FFB347' },
    frosted_silver:  { metal: '#C6D2DE', metalDark: '#7C8A99', wood: '#5B4E4A', leather: '#3F363B', velvet: '#2F6FD6', holly: '#2E6F5E', glow: '#00E5FF' }
  };
  const pal = PALETTES[finish] || PALETTES.burnished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBell = bellRadius * S;
  const footH = 0.018 * S;
  const plinthH = 0.064 * S;
  const rPlinth = rBell * 0.92;
  const bellCY = footH + plinthH + rBell - 0.024 * S;
  const crownBaseY = bellCY + rBell - 0.010 * S;
  const crownTopY = crownBaseY + 0.036 * S;
  const rEyelet = 0.036 * S;
  const eyeletCY = crownTopY + rEyelet * 0.74;
  const strapTopY = hasLeatherStrap ? eyeletCY + 0.175 * S : eyeletCY + rEyelet + 0.018 * S;

  const L = strictLayout({
    S,
    rBell,
    footH,
    plinthH,
    rPlinth,
    bellCY,
    crownBaseY,
    crownTopY,
    rEyelet,
    eyeletCY,
    strapTopY,
    hasLeatherStrap,
    hasFestiveGarland
  });

  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.28, roleProfile.roughnessLadder.metal),
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matBrassDark = makeMat('mat_bell_brass_dark', 'metal_hardware', {
    color: pal.metalDark,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matLeather = makeMat('mat_bell_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matVelvet = makeMat('mat_bell_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matHolly = makeMat('mat_bell_holly', 'primary_surface', {
    color: pal.holly,
    roughness: 0.44,
    metalness: 0.04
  });
  const matBerry = makeMat('mat_bell_berry', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.12,
    metalness: 0.08
  });
  const matCavity = makeMat('mat_bell_cavity', 'stone_mineral', {
    color: '#221711',
    roughness: 0.90,
    metalness: 0.04
  });
  const matGlow = makeMat('mat_bell_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.finish] || PALETTES.burnished_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.metal);
    if (matByName.mat_bell_brass_dark) matByName.mat_bell_brass_dark.color.set(p.metalDark);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_leather) matByName.mat_bell_leather.color.set(p.leather);
    if (matByName.mat_bell_velvet) matByName.mat_bell_velvet.color.set(p.velvet);
    if (matByName.mat_bell_holly) matByName.mat_bell_holly.color.set(p.holly);
    if (matByName.mat_bell_berry) matByName.mat_bell_berry.color.set(p.velvet);
    if (matByName.mat_bell_glow) {
      matByName.mat_bell_glow.color.set(g);
      setDayEmissive(matByName.mat_bell_glow, g, 0.18);
      setNightEmissive(matByName.mat_bell_glow, g, 1.45);
    }
  });

  const evalBellR = (dy) => {
    const u = Math.max(-1, Math.min(1, dy / L.rBell));
    return L.rBell * Math.sqrt(Math.max(0, 1 - u * u));
  };

  // 1. Turned Walnut & Velvet Cradle Plinth
  const plinthGeo = makeLatheProfile([
    [0, L.footH],
    [L.rPlinth * 0.96, L.footH],
    [L.rPlinth * 1.02, L.footH + L.plinthH * 0.25],
    [L.rPlinth * 0.94, L.footH + L.plinthH * 0.72],
    [L.rPlinth * 0.88, L.footH + L.plinthH],
    [L.rPlinth * 0.72, L.footH + L.plinthH],
    [L.rPlinth * 0.64, L.footH + L.plinthH * 0.68],
    [0, L.footH + L.plinthH * 0.68]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('plinth_base_ring', plinthGeo, matWood));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlinth * 0.95, L.footH + L.plinthH * 0.14],
    [L.rPlinth * 1.04, L.footH + L.plinthH * 0.22],
    [L.rPlinth * 1.04, L.footH + L.plinthH * 0.36],
    [L.rPlinth * 0.94, L.footH + L.plinthH * 0.44]
  ], 24));
  animGroup.add(makeMesh('plinth_brass_trim', trimRingGeo, matBrass));
  trimRingGeo.dispose();

  const cushionGeo = makeLatheProfile([
    [0, L.footH + L.plinthH * 0.66],
    [L.rPlinth * 0.70, L.footH + L.plinthH * 0.66],
    [L.rPlinth * 0.74, L.footH + L.plinthH * 0.96],
    [L.rPlinth * 0.56, L.footH + L.plinthH + 0.012 * S],
    [0, L.footH + L.plinthH + 0.004 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('plinth_velvet_pad', cushionGeo, matVelvet)));
  cushionGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.028 * S, L.footH * 0.55],
    [0.022 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10));
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matBrassDark);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.76, 0, Math.sin(ang) * L.rPlinth * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Hero Cast-Brass Sleigh Bell Shell + Equatorial Flange & Decorative Bead Moldings
  const bellPts = [];
  const bellSteps = 18;
  for (let i = 0; i <= bellSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / bellSteps) * Math.PI;
    const r = i === 0 || i === bellSteps ? 0 : L.rBell * Math.cos(phi);
    const y = L.bellCY + L.rBell * Math.sin(phi);
    bellPts.push([r, y]);
  }
  const bellGeo = makeLatheProfile(bellPts, 28);
  const bellMesh = markNamedPart(makeMesh('bell_body_shell', bellGeo, matBrass));
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const eqGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBell * 0.94, L.bellCY - 0.018 * S],
    [L.rBell * 1.05, L.bellCY - 0.015 * S],
    [L.rBell * 1.09, L.bellCY - 0.006 * S],
    [L.rBell * 1.09, L.bellCY + 0.006 * S],
    [L.rBell * 1.05, L.bellCY + 0.015 * S],
    [L.rBell * 0.94, L.bellCY + 0.018 * S]
  ], 28));
  animGroup.add(markNamedPart(makeMesh('bell_equator_flange', eqGeo, matBrass)));
  eqGeo.dispose();

  for (const [tag, dySign] of [['upper', 1], ['lower', -1]]) {
    const dy = dySign * L.rBell * 0.25;
    const rRing = evalBellR(dy);
    const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rRing - 0.006 * S, L.bellCY + dy - 0.008 * S],
      [rRing + 0.008 * S, L.bellCY + dy - 0.005 * S],
      [rRing + 0.009 * S, L.bellCY + dy + 0.005 * S],
      [rRing - 0.006 * S, L.bellCY + dy + 0.008 * S]
    ], 24));
    animGroup.add(makeMesh(`bell_${tag}_bead_ring`, beadGeo, matBrassDark));
    beadGeo.dispose();
  }

  // 3. Crown Boss & Cast-Brass Hanging Eyelet
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownBaseY - 0.008 * S],
    [0.068 * S, L.crownBaseY - 0.006 * S],
    [0.064 * S, L.crownBaseY + 0.014 * S],
    [0.044 * S, L.crownTopY],
    [0, L.crownTopY + 0.004 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('bell_crown_cap', crownGeo, matBrass)));
  crownGeo.dispose();

  const eyeletGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEyelet, 0.011 * S, 10, 20));
  const eyeletMesh = markNamedPart(makeMesh('bell_crown_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(0, L.eyeletCY, 0);
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  // 4. Four-Way Lower-Hemisphere Keyhole Sound Ports, Slit Channels & Warm Resonant Cores
  const rimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.025 * S, 0.0075 * S, 8, 16));
  const cavGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 14);
  cavGeo.rotateX(Math.PI * 0.5);
  const coreGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);

  const portElev = 0.54;
  for (let i = 0; i < 4; i++) {
    const az = i * Math.PI * 0.5;
    const portHolder = makeGroup(`bell_port_holder_${i + 1}`);
    portHolder.position.set(0, L.bellCY, 0);
    portHolder.rotation.order = 'YXZ';
    portHolder.rotation.set(portElev, az, 0);
    animGroup.add(portHolder);

    const rim = makeMesh(`bell_keyhole_rim_${i + 1}`, rimGeo, matBrassDark);
    rim.position.set(0, 0, L.rBell + 0.003 * S);
    portHolder.add(rim);

    const cav = makeMesh(`bell_keyhole_cavity_${i + 1}`, cavGeo, matCavity, false);
    cav.position.set(0, 0, L.rBell - 0.0005 * S);
    portHolder.add(cav);

    const core = makeMesh(`bell_resonant_core_${i + 1}`, coreGeo, matGlow, false);
    core.position.set(0, 0, L.rBell + 0.002 * S);
    core.scale.set(1.0, 1.0, 0.55);
    portHolder.add(core);

    const slitPts = [];
    const cAz = Math.sin(az);
    const sAz = Math.cos(az);
    for (let k = 0; k <= 5; k++) {
      const el = -0.56 - (k / 5) * 0.58;
      const rS = L.rBell + 0.0035 * S;
      slitPts.push([Math.cos(el) * cAz * rS, L.bellCY + Math.sin(el) * rS, Math.cos(el) * sAz * rS]);
    }
    const slitGeo = makeTaperedTube(slitPts, 0.0075 * S, 8, 6, { profile: 'strap', aspect: 0.55 });
    animGroup.add(makeMesh(`bell_slot_channel_${i + 1}`, slitGeo, matCavity, false));
    slitGeo.dispose();
  }
  rimGeo.dispose();
  cavGeo.dispose();
  coreGeo.dispose();

  // 5. Front & Back Artisanal Crest Bosses + Circular Snowflake Medallion Decal
  const crestCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.044 * S, -0.010 * S],
    [0.046 * S, 0.004 * S],
    [0.040 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 18));
  crestCapGeo.rotateX(Math.PI * 0.5);

  const frontCrestHolder = makeGroup('bell_front_crest_holder');
  frontCrestHolder.position.set(0, L.bellCY, 0);
  frontCrestHolder.rotation.x = -0.52;
  animGroup.add(frontCrestHolder);

  const frontCrest = markNamedPart(makeMesh('bell_front_crest_boss', crestCapGeo, matBrassDark));
  frontCrest.position.set(0, 0, L.rBell + 0.002 * S);
  frontCrestHolder.add(frontCrest);

  const matSnowflakeDecal = makeCanvasDecal('mat_bell_snowflake_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#3B2612';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF3CC';
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const x1 = cx + Math.cos(a) * (rad * 0.62);
      const y1 = cy + Math.sin(a) * (rad * 0.62);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(x1, y1);
      ctx2d.stroke();
      const bx = cx + Math.cos(a) * (rad * 0.38);
      const by = cy + Math.sin(a) * (rad * 0.38);
      for (const sgn of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.moveTo(bx, by);
        ctx2d.lineTo(bx + Math.cos(a + sgn * 0.72) * 20, by + Math.sin(a + sgn * 0.72) * 20);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NOEL', cx, cy + rad * 0.80, rad * 1.15);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('bell_snowflake_medallion', frontCrest, matSnowflakeDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0042 * S,
    parent: frontCrestHolder
  });

  const backCrestHolder = makeGroup('bell_back_crest_holder');
  backCrestHolder.position.set(0, L.bellCY, 0);
  backCrestHolder.rotation.order = 'YXZ';
  backCrestHolder.rotation.set(-0.52, Math.PI, 0);
  animGroup.add(backCrestHolder);

  const backCrest = makeMesh('bell_back_crest_boss', crestCapGeo, matBrassDark);
  backCrest.position.set(0, 0, L.rBell + 0.002 * S);
  backCrestHolder.add(backCrest);

  const backGem = makeMesh('bell_back_star_stud', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matBrass);
  backGem.position.set(0, 0, L.rBell + 0.014 * S);
  backCrestHolder.add(backGem);
  crestCapGeo.dispose();

  // 6. Optional Stitched Leather Sleigh Harness Strap + Brass Roller Buckle
  if (hasLeatherStrap) {
    const strapPts = [];
    const strapSteps = 18;
    const loopBotY = L.eyeletCY - 0.004 * S;
    const loopH = L.strapTopY - loopBotY;
    for (let i = 0; i <= strapSteps; i++) {
      const t = (i / strapSteps) * Math.PI * 2;
      const sy = loopBotY + (0.5 - 0.5 * Math.cos(t)) * loopH;
      const taperZ = 0.022 * S + 0.030 * S * Math.sin((sy - loopBotY) / loopH * Math.PI);
      const sz = Math.sin(t) * taperZ;
      strapPts.push([0, sy, sz]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.017 * S, 24, 8, {
      profile: 'strap',
      aspect: 0.42,
      closed: true,
      normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh('strap_harness_loop', strapGeo, matLeather)));
    strapGeo.dispose();

    const collarGeo = makeRoundedBox(0.044 * S, 0.024 * S, 0.056 * S, 0.006 * S, 2, 2.4);
    const collar = makeMesh('strap_collar_wrap', collarGeo, matLeather);
    collar.position.set(0, L.eyeletCY + 0.036 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const bucklePts = [
      [-0.028 * S, -0.022 * S], [0.028 * S, -0.022 * S],
      [0.028 * S, 0.022 * S], [-0.028 * S, 0.022 * S]
    ];
    const buckleHole = [
      [-0.016 * S, -0.011 * S], [0.016 * S, -0.011 * S],
      [0.016 * S, 0.011 * S], [-0.016 * S, 0.011 * S]
    ];
    const buckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bucklePts, 0.012 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      holes: [buckleHole]
    }));
    const buckle = markNamedPart(makeMesh('strap_buckle_frame', buckleGeo, matBrass));
    buckle.position.set(0, L.eyeletCY + 0.088 * S, 0.050 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    const pinGeo = makeRoundedBox(0.007 * S, 0.032 * S, 0.009 * S, 0.002 * S, 1, 2.5);
    const pin = makeMesh('strap_buckle_pin', pinGeo, matBrassDark);
    pin.position.set(0, L.eyeletCY + 0.090 * S, 0.054 * S);
    animGroup.add(pin);
    pinGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const keeper = makeMesh('strap_keeper_loop', keeperGeo, matBrassDark);
    keeper.position.set(0, L.eyeletCY + 0.122 * S, 0.044 * S);
    animGroup.add(keeper);
    keeperGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [ri, rx, ry, rz] of [
      [1, -0.013, 0.036, 0.028],
      [2, 0.013, 0.036, 0.028],
      [3, -0.013, 0.036, -0.028],
      [4, 0.013, 0.036, -0.028]
    ]) {
      const rv = makeMesh(`strap_rivet_${ri}`, rivetGeo, matBrass);
      rv.position.set(rx * S, L.eyeletCY + ry * S, rz * S);
      animGroup.add(rv);
    }
    rivetGeo.dispose();
  }

  // 7. Optional Festive Velvet Ribbon Bow, Holly Sprig & Star Charm (Asymmetric Hero Accent)
  if (hasFestiveGarland) {
    const bowAnchorY = L.crownBaseY + 0.018 * S;
    const bowGroup = makeGroup('festive_garland_group');
    bowGroup.position.set(0.018 * S, bowAnchorY, 0.064 * S);
    bowGroup.rotation.y = 0.24;
    animGroup.add(bowGroup);

    const knotGeo = makeRoundedBox(0.034 * S, 0.030 * S, 0.028 * S, 0.010 * S, 2, 2.3);
    bowGroup.add(markNamedPart(makeMesh('bow_center_knot', knotGeo, matVelvet)));
    knotGeo.dispose();

    const loopPts = [
      [0, 0], [0.056 * S, 0.026 * S], [0.072 * S, 0.002 * S], [0.052 * S, -0.024 * S]
    ];
    const loopGeo = makeBeveledExtrude(loopPts, 0.018 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2
    });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const lp = makeMesh(`bow_loop_${side}`, loopGeo, matVelvet);
      lp.scale.set(sx, 1, 1);
      lp.rotation.set(0.18, sx * -0.22, sx * 0.14);
      lp.position.set(sx * 0.010 * S, 0.004 * S, -0.006 * S);
      bowGroup.add(lp);
    }
    loopGeo.dispose();

    for (const [side, sx, azEnd] of [['l', 1, 0.48], ['r', -1, -0.08]]) {
      const tailPts = [];
      for (let k = 0; k <= 5; k++) {
        const u = k / 5;
        const dy = L.rBell * (0.95 - u * 0.56);
        const rT = evalBellR(dy) + 0.014 * S;
        const az = 0.24 + sx * (0.08 + u * 0.22) + (azEnd - 0.24) * u * 0.35;
        tailPts.push([Math.sin(az) * rT, L.bellCY + dy, Math.cos(az) * rT]);
      }
      const tailGeo = makeTaperedTube(tailPts, [0.015 * S, 0.021 * S], 10, 6, {
        profile: 'ribbon',
        aspect: 0.26
      });
      animGroup.add(makeMesh(`bow_tail_${side}`, tailGeo, matVelvet));
      tailGeo.dispose();
    }

    const starCharm = makeMesh(
      'garland_star_charm',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))),
      matGlow,
      false
    );
    starCharm.position.set(0, -0.002 * S, 0.018 * S);
    starCharm.scale.set(1.0, 1.2, 0.55);
    bowGroup.add(starCharm);

    const leafPts = [
      [0, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.036 * S],
      [0.030 * S, 0.056 * S], [0.012 * S, 0.072 * S], [0, 0.096 * S],
      [-0.012 * S, 0.072 * S], [-0.030 * S, 0.056 * S], [-0.016 * S, 0.036 * S],
      [-0.022 * S, 0.018 * S]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.008 * S, 0.0025 * S, {
      axis: 'z',
      cornerRadius: 0.003 * S,
      bevelSegments: 1
    }));

    const hollyGroup = makeGroup('holly_sprig_group');
    hollyGroup.position.set(-0.044 * S, L.crownBaseY + 0.016 * S, 0.046 * S);
    hollyGroup.rotation.y = -0.58;
    animGroup.add(hollyGroup);

    for (const [li, rz, rx, ry] of [
      [1, 0.55, 0.62, -0.18],
      [2, -0.25, 0.74, 0.14],
      [3, 1.18, 0.52, -0.32]
    ]) {
      const leaf = makeMesh(`holly_leaf_${li}`, leafGeo, matHolly);
      leaf.rotation.set(rx + (rand() - 0.5) * 0.06, ry, rz + (rand() - 0.5) * 0.06);
      hollyGroup.add(leaf);
    }
    leafGeo.dispose();

    const rBerry = 0.0145 * S;
    const berryGeo = new THREE.SphereGeometry(rBerry, 10, 8);
    for (const [bi, bx, by, bz] of [
      [1, 0.0, 0.012, 0.014],
      [2, -0.016, 0.004, 0.022],
      [3, 0.015, 0.002, 0.020]
    ]) {
      const berry = makeMesh(`holly_berry_${bi}`, berryGeo, matBerry);
      berry.position.set(bx * S, by * S, bz * S);
      hollyGroup.add(berry);
    }
    berryGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.strapTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bellCY, L.rBell + 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_sleigh_bell_main',
    type: 'capsule',
    axis: 'y',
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