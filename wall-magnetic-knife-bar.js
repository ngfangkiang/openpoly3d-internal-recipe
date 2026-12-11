// Asset: wall_magnetic_knife_bar | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan magnetic knife bar with curated kitchen knives, rear French cleat, under-bar LED, and optional side utility hooks.

export const meta = {
  id: 'wall_magnetic_knife_bar',
  name: 'Wall Magnetic Knife Bar',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'kitchen_storage', 'under_cabinet_light', 'customizable_colorway'],
  sceneTags: ['kitchen', 'wall', 'knife', 'magnetic', 'organizer', 'wood', 'interior', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear French-cleat wall attachment anchor on Z=0 plane',
    slot_1: 'Magnetic knife slot 1 on front steel rail',
    slot_2: 'Magnetic knife slot 2 on front steel rail',
    slot_3: 'Magnetic knife slot 3 on front steel rail',
    slot_4: 'Magnetic knife slot 4 on front steel rail',
    slot_5: 'Magnetic knife slot 5 on front steel rail'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    knifeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasUtilityHooks: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Chef Bar',
      values: { colorway: 'walnut_brass', accentColor: '', barWidth: 0.54, knifeCount: 5, hasUtilityHooks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oak Trio',
      values: { colorway: 'nordic_oak', accentColor: '', barWidth: 0.42, knifeCount: 3, hasUtilityHooks: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Rack',
      values: { colorway: 'matte_obsidian', accentColor: '', barWidth: 0.68, knifeCount: 5, hasUtilityHooks: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Prep Underlight',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', barWidth: 0.56, knifeCount: 4, hasUtilityHooks: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Oak Quad',
      values: { colorway: 'nordic_oak', accentColor: '#00E5FF', barWidth: 0.50, knifeCount: 4, hasUtilityHooks: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'butcher_block_cutting_board',
    'wall_mounted_spice_rack',
    'ceramic_utensil_crock',
    'copper_hanging_pot_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_obsidian'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barWidth = clamp(options.barWidth, 0.42, 0.68, 0.54);
  const knifeCount = clampInt(options.knifeCount, 3, 5, 5);
  const hasUtilityHooks = options.hasUtilityHooks !== undefined ? Boolean(options.hasUtilityHooks) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barWidth, knifeCount, hasUtilityHooks, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    walnut_brass:   { wood: '#7C4F2C', handle: '#4B2E1B', steel: '#C2CDD8', brass: '#D4A24C', iron: '#353C46', rubber: '#272B32', glow: '#FF9E2C' },
    nordic_oak:     { wood: '#C9A472', handle: '#8D613B', steel: '#CBD5DF', brass: '#BFA065', iron: '#48505C', rubber: '#333840', glow: '#FFE394' },
    matte_obsidian: { wood: '#3A404A', handle: '#242830', steel: '#B8C4D0', brass: '#C99746', iron: '#262B33', rubber: '#1C2026', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const backplateD = 0.009 * S;
  const barW = barWidth * S;
  const barH = 0.068 * S;
  const barD = 0.030 * S;
  const magnetProtrude = 0.004 * S;
  const barCenterZ = backplateD + barD * 0.5;
  const magnetFrontZ = backplateD + barD + magnetProtrude;
  const capW = 0.016 * S;
  const rBolt = 0.009 * S;
  const rRivet = 0.0036 * S;
  const rHook = 0.0034 * S;
  const rRod = 0.0048 * S;
  const L = strictLayout({
    S, backplateD, barW, barH, barD, magnetProtrude, barCenterZ, magnetFrontZ,
    capW, rBolt, rRivet, rHook, rRod, knifeCount, hasUtilityHooks
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_bar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.62, metalness: 0.03
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cleat_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_underbar_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bar_wood) matByName.mat_bar_wood.color.set(p.wood);
    if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_cleat_iron) matByName.mat_cleat_iron.color.set(p.iron);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_underbar_led) {
      matByName.mat_underbar_led.color.set(gHex);
      setDayEmissive(matByName.mat_underbar_led, gHex, 0.14);
      setNightEmissive(matByName.mat_underbar_led, gHex, 1.45);
    }
  });

  // --- Primary: Magnetic Wood Bar & Recessed Rear Wall Cleat ---
  const barGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, smoothVal);
  const barMesh = markNamedPart(makeMesh('knife_bar_body', barGeo, matWood));
  barMesh.position.set(0, 0, L.barCenterZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  const cleatW = L.barW * 0.82;
  const cleatH = L.barH * 0.64;
  const cleatGeo = makeRecessedPanel(cleatW, cleatH, L.backplateD + 0.006 * S, 0.009 * S, 0.006 * S, 0.002 * S, { upAxis: '-z' });
  const cleatMesh = markNamedPart(makeMesh('bar_rear_cleat', cleatGeo, matIron));
  cleatMesh.position.set(0, 0, (L.backplateD + 0.006 * S) * 0.5);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const keyholeGeo = makeRoundedBox(0.014 * S, 0.022 * S, 0.005 * S, 0.003 * S, 1, 2.4);
  const bumperGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, L.backplateD + 0.003 * S, 8);
  bumperGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kh = makeMesh(`bar_rear_keyhole_${tag}`, keyholeGeo, matBrass);
    kh.position.set(sgn * (cleatW * 0.36), 0, 0.0035 * S);
    animGroup.add(kh);

    for (const sy of [-1, 1]) {
      const bTag = `${tag}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`bar_rear_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.position.set(sgn * (L.barW * 0.455), sy * (L.barH * 0.28), (L.backplateD + 0.003 * S) * 0.5);
      animGroup.add(bumper);
    }
  }
  keyholeGeo.dispose();
  bumperGeo.dispose();

  // Twin brushed stainless magnetic contact rails along +Z face
  const stripW = L.barW - L.capW * 2.4;
  const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW, 0.011 * S, 0.012 * S, 0.0025 * S, 1, 2.6));
  for (const [si, sy] of [[1, 0.017 * S], [2, -0.017 * S]]) {
    const strip = markNamedPart(makeMesh(`bar_magnet_strip_${si}`, stripGeo, matSteel));
    strip.position.set(0, sy, L.magnetFrontZ - 0.006 * S);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // End caps and front brass hex mounting bolts
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.barH + 0.006 * S, L.barD + 0.006 * S, 0.005 * S, 2, 2.4));
  const washerGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.38, 0], [L.rBolt * 1.38, 0.004 * S], [0, 0.004 * S]], 12);
  washerGeo.rotateX(Math.PI * 0.5);
  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.72, 0.011 * S], [0, 0.011 * S]], 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`bar_end_cap_${tag}`, capGeo, matBrass));
    cap.position.set(sgn * (L.barW * 0.5 - L.capW * 0.25), 0, L.barCenterZ);
    animGroup.add(cap);

    const boltX = sgn * (L.barW * 0.5 - L.capW * 0.95);
    const washer = makeMesh(`bar_mount_washer_${tag}`, washerGeo, matIron);
    washer.position.set(boltX, 0, L.backplateD + L.barD - 0.001 * S);
    const bolt = makeMesh(`bar_mount_bolt_${tag}`, boltGeo, matBrass);
    bolt.position.set(boltX, 0, L.backplateD + L.barD + 0.002 * S);
    animGroup.add(washer, bolt);
  }
  capGeo.dispose();
  washerGeo.dispose();
  boltGeo.dispose();

  // Under-bar LED task light housing + warm diffuser strip
  const ledHousingGeo = makeRoundedBox(L.barW * 0.74, 0.009 * S, 0.014 * S, 0.0025 * S, 1, 2.5);
  const ledHousing = markNamedPart(makeMesh('bar_led_housing', ledHousingGeo, matIron));
  ledHousing.position.set(0, -L.barH * 0.5 - 0.002 * S, L.barCenterZ - 0.003 * S);
  const ledStripGeo = makeRoundedBox(L.barW * 0.68, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('bar_led_diffuser', ledStripGeo, matLed, false));
  ledStrip.position.set(0, -L.barH * 0.5 - 0.0055 * S, L.barCenterZ - 0.003 * S);
  animGroup.add(ledHousing, ledStrip);
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // Decals: front brass maker plaque (clear of knives) & rear spec plate
  const matBrandDecal = makeCanvasDecal('mat_bar_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6DFB0';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITCHEN FORGE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('bar_brand_plaque', barMesh, matBrandDecal, [0.068 * S, 0.016 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_bar_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEODYMIUM N52 · MAX 6KG', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('bar_rear_spec_decal', cleatMesh, matRearDecal, [0.12 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // --- Secondary: Curated Kitchen Knives (3 to 5 blades magnetically seated on +Z strips) ---
  const ALL_KNIVES = [
    {
      id: 'cleaver',
      bladeW: 0.072,
      bladeH: 0.175,
      handleH: 0.112,
      handleW: 0.026,
      handleD: 0.020,
      points: [[-0.036, 0], [0.036, 0], [0.036, 0.170], [0.028, 0.176], [-0.036, 0.174]],
      rivets: 3,
      waHandle: false
    },
    {
      id: 'chef',
      bladeW: 0.048,
      bladeH: 0.205,
      handleH: 0.118,
      handleW: 0.025,
      handleD: 0.020,
      points: [[-0.012, 0], [0.032, 0.006], [0.030, 0.085], [0.016, 0.155], [-0.010, 0.205], [-0.014, 0.130], [-0.014, 0.020]],
      rivets: 3,
      waHandle: false
    },
    {
      id: 'santoku',
      bladeW: 0.044,
      bladeH: 0.178,
      handleH: 0.114,
      handleW: 0.023,
      handleD: 0.020,
      points: [[-0.012, 0], [0.030, 0.004], [0.030, 0.128], [0.018, 0.164], [-0.008, 0.178], [-0.014, 0.125], [-0.014, 0.015]],
      rivets: 0,
      waHandle: true
    },
    {
      id: 'utility',
      bladeW: 0.026,
      bladeH: 0.168,
      handleH: 0.104,
      handleW: 0.021,
      handleD: 0.018,
      points: [[-0.008, 0], [0.016, 0.004], [0.015, 0.112], [0.007, 0.150], [-0.006, 0.168], [-0.009, 0.095]],
      rivets: 2,
      waHandle: false
    },
    {
      id: 'paring',
      bladeW: 0.022,
      bladeH: 0.115,
      handleH: 0.094,
      handleW: 0.019,
      handleD: 0.016,
      points: [[-0.007, 0], [0.014, 0.004], [0.012, 0.072], [0.004, 0.102], [-0.006, 0.115], [-0.008, 0.060]],
      rivets: 2,
      waHandle: false
    }
  ];

  const selectedKnives = knifeCount === 3
    ? [ALL_KNIVES[0], ALL_KNIVES[1], ALL_KNIVES[4]]
    : knifeCount === 4
      ? [ALL_KNIVES[0], ALL_KNIVES[1], ALL_KNIVES[2], ALL_KNIVES[4]]
      : ALL_KNIVES;

  const usableSpan = L.barW - L.capW * 3.6 - 0.055 * S;
  const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.023 * S, 8);
  rivetGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < selectedKnives.length; i++) {
    const spec = selectedKnives[i];
    const u = selectedKnives.length > 1 ? (i / (selectedKnives.length - 1)) - 0.5 : 0;
    const kx = u * usableSpan;
    const tiltZ = (rand() - 0.5) * 0.036;
    const bladeThick = 0.0038 * S;
    const bladeZ = L.magnetFrontZ + bladeThick * 0.5 - 0.0014 * S;
    const bladeBaseY = -L.barH * 0.44;

    const knifeGroup = new THREE.Group();
    knifeGroup.name = `knife_slot_${i + 1}_${spec.id}`;
    knifeGroup.position.set(kx, bladeBaseY, bladeZ);
    knifeGroup.rotation.z = tiltZ;
    animGroup.add(knifeGroup);

    const ptsScaled = spec.points.map(([px, py]) => [px * S, py * S]);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsScaled, bladeThick, 0.0014 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh(`knife_${spec.id}_blade`, bladeGeo, matSteel));
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Spine fuller or cleaver hanging eyelet accent
    if (spec.id === 'cleaver') {
      const eyeRingGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 6, 12);
      const eyeRing = makeMesh('knife_cleaver_eyelet', eyeRingGeo, matBrass);
      eyeRing.position.set(0.020 * S, 0.154 * S, bladeThick * 0.35);
      knifeGroup.add(eyeRing);
      eyeRingGeo.dispose();
    } else if (spec.id === 'santoku') {
      const dimpleGeo = new THREE.CylinderGeometry(0.0034 * S, 0.0034 * S, 0.0024 * S, 8);
      dimpleGeo.rotateX(Math.PI * 0.5);
      for (let d = 0; d < 4; d++) {
        const dimp = makeMesh(`knife_santoku_dimple_${d + 1}`, dimpleGeo, matIron);
        dimp.position.set(0.015 * S, (0.042 + d * 0.028) * S, bladeThick * 0.52);
        knifeGroup.add(dimp);
      }
      dimpleGeo.dispose();
    }

    // Bolster collar bridging blade heel and handle
    const bolW = spec.handleW * S * 1.08;
    const bolH = 0.014 * S;
    const bolD = spec.handleD * S * 0.96;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(bolW, bolH, bolD, 0.0035 * S, 1, 2.4));
    const bolster = makeMesh(`knife_${spec.id}_bolster`, bolsterGeo, spec.waHandle ? matIron : matBrass);
    bolster.position.set(0, -bolH * 0.35, bolD * 0.28);
    knifeGroup.add(bolster);
    bolsterGeo.dispose();

    // Handle (Japanese octagonal Wa-handle or Western full-tang riveted handle)
    const hH = spec.handleH * S;
    const hW = spec.handleW * S;
    const hD = spec.handleD * S;
    if (spec.waHandle) {
      const waGeo = makeLatheProfile([
        [0, 0], [hW * 0.50, 0.004 * S], [hW * 0.48, hH * 0.55],
        [hW * 0.44, hH - 0.004 * S], [0, hH]
      ], 8);
      const waMesh = markNamedPart(makeMesh(`knife_${spec.id}_handle`, waGeo, matHandle));
      waMesh.position.set(0, -bolH * 0.75 - hH, hD * 0.28);
      knifeGroup.add(waMesh);
      waGeo.dispose();
    } else {
      const hGeo = makeRoundedBox(hW, hH, hD, 0.006 * S, 2, 2.2, 0.92);
      const hMesh = markNamedPart(makeMesh(`knife_${spec.id}_handle`, hGeo, matHandle));
      hMesh.position.set(0, -bolH * 0.70 - hH * 0.5, hD * 0.28);
      knifeGroup.add(hMesh);
      hGeo.dispose();

      const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(hW * 1.04, 0.011 * S, hD * 1.02, 0.0035 * S, 1, 2.5));
      const pommel = makeMesh(`knife_${spec.id}_pommel`, pommelGeo, matBrass);
      pommel.position.set(0, -bolH * 0.70 - hH + 0.002 * S, hD * 0.28);
      knifeGroup.add(pommel);
      pommelGeo.dispose();

      for (let r = 0; r < spec.rivets; r++) {
        const rvFrac = (r + 1) / (spec.rivets + 1);
        const rv = makeMesh(`knife_${spec.id}_rivet_${r + 1}`, rivetGeo, matBrass);
        rv.position.set(0, -bolH * 0.70 - hH * rvFrac, hD * 0.28);
        knifeGroup.add(rv);
      }
    }

    addSocket(`slot_${i + 1}`, animGroup, [kx, 0, L.magnetFrontZ], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee', 'prop_small']
    });
  }
  rivetGeo.dispose();

  // --- Tertiary: Optional Side Utility Hook Wings with Hanging Kitchen Shears & Honing Steel ---
  if (hasUtilityHooks) {
    const hookOffsetX = L.barW * 0.5 + 0.030 * S;
    const hookY = -0.006 * S;
    const hookZ = L.barCenterZ + 0.006 * S;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const innerX = sgn * (L.barW * 0.5 - 0.004 * S);
      const outerX = sgn * hookOffsetX;
      makeStrutBetween(
        `utility_wing_arm_${tag}`,
        [innerX, hookY, hookZ],
        [outerX, hookY, hookZ],
        [0.0045 * S, 0.0040 * S],
        matBrass,
        { parent: animGroup, embed: 0.008 * S }
      );

      const hookPts = [
        [outerX, hookY + 0.004 * S, hookZ],
        [outerX, hookY - 0.016 * S, hookZ + 0.004 * S],
        [outerX, hookY - 0.024 * S, hookZ + 0.014 * S],
        [outerX, hookY - 0.015 * S, hookZ + 0.020 * S]
      ];
      const hookGeo = makeTaperedTube(hookPts, L.rHook, 10, 8, { capEnds: true });
      const hookMesh = markNamedPart(makeMesh(`utility_s_hook_${tag}`, hookGeo, matBrass));
      animGroup.add(hookMesh);
      hookGeo.dispose();
    }

    // Right (+X) hook: Honing Steel Rod
    const rodX = hookOffsetX;
    const rodHangY = hookY - 0.022 * S;
    const rodHangZ = hookZ + 0.012 * S;
    const loopGeo = new THREE.TorusGeometry(0.009 * S, 0.0024 * S, 6, 12);
    loopGeo.rotateY(Math.PI * 0.5);
    const honingLoop = makeMesh('honing_steel_loop', loopGeo, matBrass);
    honingLoop.position.set(rodX, rodHangY - 0.004 * S, rodHangZ);
    animGroup.add(honingLoop);
    loopGeo.dispose();

    const honingHandleGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0.005 * S], [0.012 * S, 0.048 * S], [0.010 * S, 0.095 * S], [0, 0.098 * S]
    ], 10);
    const honingHandle = markNamedPart(makeMesh('honing_steel_handle', honingHandleGeo, matHandle));
    honingHandle.position.set(rodX, rodHangY - 0.106 * S, rodHangZ);
    const guardGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.008 * S], [0, 0.008 * S]], 12);
    const guard = makeMesh('honing_steel_guard', guardGeo, matBrass);
    guard.position.set(rodX, rodHangY - 0.112 * S, rodHangZ);
    const rodGeo = makeLatheProfile([
      [0, 0], [L.rRod * 0.65, 0.004 * S], [L.rRod, 0.012 * S], [L.rRod, 0.175 * S], [0, 0.175 * S]
    ], 10);
    const rodMesh = markNamedPart(makeMesh('honing_steel_rod', rodGeo, matSteel));
    rodMesh.position.set(rodX, rodHangY - 0.285 * S, rodHangZ);
    animGroup.add(honingHandle, guard, rodMesh);
    honingHandleGeo.dispose();
    guardGeo.dispose();
    rodGeo.dispose();

    // Left (-X) hook: Kitchen Shears
    const shearX = -hookOffsetX;
    const shearHangY = hookY - 0.020 * S;
    const shearHangZ = hookZ + 0.012 * S;
    const shearsGroup = new THREE.Group();
    shearsGroup.name = 'hanging_kitchen_shears';
    shearsGroup.position.set(shearX, shearHangY, shearHangZ);
    animGroup.add(shearsGroup);

    const fingerLoopGeo = new THREE.TorusGeometry(0.013 * S, 0.0042 * S, 8, 14);
    const topLoop = markNamedPart(makeMesh('shears_loop_l', fingerLoopGeo, matRubber));
    topLoop.position.set(0.002 * S, -0.010 * S, 0);
    const botLoop = makeMesh('shears_loop_r', fingerLoopGeo, matRubber);
    botLoop.position.set(-0.022 * S, -0.028 * S, 0.002 * S);
    shearsGroup.add(topLoop, botLoop);
    fingerLoopGeo.dispose();

    const shearBladePts = [[-0.006 * S, 0], [0.007 * S, 0], [0.005 * S, -0.095 * S], [-0.003 * S, -0.115 * S], [-0.007 * S, -0.085 * S]];
    const shearBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shearBladePts, 0.0032 * S, 0.0010 * S, { axis: 'z', bevelSegments: 1 }));
    const sb1 = markNamedPart(makeMesh('shears_blade_1', shearBladeGeo, matSteel));
    sb1.position.set(-0.008 * S, -0.044 * S, -0.0015 * S);
    sb1.rotation.z = 0.06;
    const sb2 = makeMesh('shears_blade_2', shearBladeGeo, matSteel);
    sb2.position.set(-0.008 * S, -0.044 * S, 0.0025 * S);
    sb2.rotation.z = -0.05;
    const pivotPin = makeMesh('shears_pivot_pin', new THREE.CylinderGeometry(0.0038 * S, 0.0038 * S, 0.009 * S, 8).rotateX(Math.PI * 0.5), matBrass);
    pivotPin.position.set(-0.008 * S, -0.062 * S, 0.0005 * S);
    shearsGroup.add(sb1, sb2, pivotPin);
    shearBladeGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_knife_bar_main',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}