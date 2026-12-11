// Asset: magnetic_knife_strip | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan magnetic knife strip with sculpted culinary knives, rear mounting hardware, and optional under-strip task light.

export const meta = {
  id: 'magnetic_knife_strip',
  name: 'Magnetic Knife Strip',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'tool_rack', 'kitchen_fixture', 'customizable_colorway'],
  sceneTags: ['kitchen', 'knife', 'rack', 'interior', 'wood', 'culinary', 'wall_mount'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-contact anchor flush against vertical backsplash or kitchen wall',
    slot_1: 'Left magnetic blade dock for culinary knives or metal kitchen tools',
    slot_2: 'Center magnetic blade dock for culinary knives or metal kitchen tools',
    slot_3: 'Right magnetic blade dock for culinary knives or metal kitchen tools'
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
    stripLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.06
    },
    knifeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasUnderLightBar: {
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
      label: 'Walnut & Brass Chef Rack',
      values: { colorway: 'walnut_brass', accentColor: '', stripLength: 0.56, knifeCount: 4, hasUnderLightBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic 3-Knife Bar',
      values: { colorway: 'nordic_oak', accentColor: '', stripLength: 0.42, knifeCount: 3, hasUnderLightBar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Obsidian 5-Knife Station',
      values: { colorway: 'matte_obsidian', accentColor: '', stripLength: 0.72, knifeCount: 5, hasUnderLightBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Kitchen Task Glow',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', stripLength: 0.60, knifeCount: 4, hasUnderLightBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Oak Gallery Strip',
      values: { colorway: 'nordic_oak', accentColor: '#00E5FF', stripLength: 0.66, knifeCount: 5, hasUnderLightBar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'butcher_block_cutting_board',
    'wall_mounted_spice_shelf',
    'ceramic_utensil_crock',
    'copper_saucepan_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_obsidian'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripLength = clamp(options.stripLength, 0.42, 0.72, 0.56);
  const knifeCount = clampInt(options.knifeCount, 3, 5, 4);
  const hasUnderLightBar = options.hasUnderLightBar !== undefined ? Boolean(options.hasUnderLightBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stripLength, knifeCount, hasUnderLightBar, nightMode, scale: scaleVal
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
    walnut_brass:   { wood: '#7A4F2B', handle: '#4E301B', trim: '#D4A24C', iron: '#353C46', blade: '#C8D3DE', glow: '#FF9E2C' },
    nordic_oak:     { wood: '#C89E68', handle: '#6B4829', trim: '#B8C4D0', iron: '#48505C', blade: '#D4DEE8', glow: '#FFF0B8' },
    matte_obsidian: { wood: '#363B44', handle: '#262A32', trim: '#C99B4E', iron: '#22262E', blade: '#BCC7D4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const backPlateD = 0.008 * S;
  const standoffD = 0.012 * S;
  const barW = stripLength * S;
  const barH = 0.072 * S;
  const barD = 0.032 * S;
  const backPlateZ = backPlateD * 0.5;
  const barZ = backPlateD + standoffD + barD * 0.5;
  const barFrontZ = barZ + barD * 0.5;
  const railD = 0.005 * S;
  const railFrontZ = barFrontZ + railD * 0.5;
  const bladeZ = railFrontZ + 0.003 * S;
  const handleZ = bladeZ + 0.005 * S;
  const endCapW = 0.018 * S;
  const rBolt = 0.0055 * S;
  const rStandoff = 0.014 * S;
  const rRivet = 0.0032 * S;
  const rBoss = 0.008 * S;
  const rButton = 0.006 * S;

  const L = strictLayout({
    S, barW, barH, barD, backPlateD, standoffD, backPlateZ, barZ, barFrontZ,
    railD, railFrontZ, bladeZ, handleZ, endCapW,
    rBolt, rStandoff, rRivet, rBoss, rButton,
    knifeCount, hasUnderLightBar
  });

  const matWood = makeMat('mat_strip_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHandle = makeMat('mat_handle_wood', 'secondary_trim', {
    color: pal.handle, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matTrim = makeMat('mat_trim_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBlade = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.blade, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strip_wood) matByName.mat_strip_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.trim);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.blade);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(g);
      setDayEmissive(matByName.mat_led_glow, g, 0.18);
      setNightEmissive(matByName.mat_led_glow, g, 1.45);
    }
  });

  // 1. Primary Magnetic Bar & End Caps
  const barGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, roleProfile.smoothness);
  const barMesh = markNamedPart(makeMesh('knife_strip_bar', barGeo, matWood));
  barMesh.position.set(0, 0, L.barZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.042 * S, 0.010 * S, L.railD, 0.002 * S, 1, 2.8));
  for (const [rTag, ry] of [['top', L.barH * 0.24], ['bot', -L.barH * 0.24]]) {
    const rail = markNamedPart(makeMesh(`strip_magnet_rail_${rTag}`, railGeo, matBlade));
    rail.position.set(0, ry, L.barFrontZ + L.railD * 0.25);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.barH + 0.006 * S, L.barD + 0.006 * S, 0.006 * S, 2, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.006 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const capX = sgn * (L.barW * 0.5 + L.endCapW * 0.35);
    const cap = markNamedPart(makeMesh(`strip_endcap_${side}`, capGeo, matTrim));
    cap.position.set(capX, 0, L.barZ);
    animGroup.add(cap);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`strip_bolt_${side}_${sy > 0 ? 't' : 'b'}`, boltGeo, matIron);
      bolt.position.set(capX, sy * L.barH * 0.28, L.barFrontZ + 0.0045 * S);
      animGroup.add(bolt);
    }
  }
  capGeo.dispose();
  boltGeo.dispose();

  // 2. Rear Wall-Mount Plate, Standoffs & Screw Bosses (Back-3/4 Polish)
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW * 0.86, L.barH * 0.72, L.backPlateD, 0.003 * S, 1, 2.8));
  const backPlate = markNamedPart(makeMesh('strip_back_plate', backPlateGeo, matIron));
  backPlate.position.set(0, 0, L.backPlateZ);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const standoffGeo = new THREE.CylinderGeometry(L.rStandoff, L.rStandoff * 1.12, L.standoffD + 0.008 * S, 10);
  standoffGeo.rotateX(Math.PI / 2);
  const bossGeo = new THREE.CylinderGeometry(L.rBoss, L.rBoss, 0.005 * S, 8);
  bossGeo.rotateX(Math.PI / 2);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.barW * 0.34;
    const standoff = makeMesh(`strip_standoff_${side}`, standoffGeo, matTrim);
    standoff.position.set(sx, 0, L.backPlateD + L.standoffD * 0.5);
    const boss = makeMesh(`strip_rear_boss_${side}`, bossGeo, matTrim);
    boss.position.set(sx, 0, L.backPlateZ - L.backPlateD * 0.45);
    animGroup.add(standoff, boss);
  }
  standoffGeo.dispose();
  bossGeo.dispose();

  // 3. Top Inlaid Maker's Plaque & Canvas Decal (Unobstructed +Y Face)
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.116 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.8));
  const badgeFrame = markNamedPart(makeMesh('strip_badge_frame', badgeGeo, matTrim));
  badgeFrame.position.set(0, L.barH * 0.5 + 0.002 * S, L.barZ);
  animGroup.add(badgeFrame);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_strip_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F4D898';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER FORGE', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('strip_brand_decal', badgeFrame, matBadgeDecal, [0.106 * S, 0.015 * S], {
    face: '+y',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 4. Optional Under-Strip Task Light Bar (Localized Night Emissive)
  if (L.hasUnderLightBar) {
    const lightW = L.barW * 0.78;
    const lightY = -L.barH * 0.5 - 0.007 * S;
    const lightZ = L.barZ - L.barD * 0.22;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(lightW, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    const housing = markNamedPart(makeMesh('strip_light_housing', housingGeo, matIron));
    housing.position.set(0, lightY, lightZ);
    animGroup.add(housing);
    housingGeo.dispose();

    const lensGeo = makeRoundedBox(lightW - 0.028 * S, 0.005 * S, 0.009 * S, 0.002 * S, 1, 2.6);
    const lens = markNamedPart(makeMesh('strip_light_diffuser', lensGeo, matGlow, false));
    lens.position.set(0, lightY - 0.006 * S, lightZ);
    animGroup.add(lens);
    lensGeo.dispose();

    const clipGeo = makeRoundedBox(0.014 * S, 0.018 * S, 0.016 * S, 0.002 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const clip = makeMesh(`strip_light_clip_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matTrim);
      clip.position.set(sgn * (lightW * 0.42), lightY + 0.005 * S, lightZ);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const btnGeo = new THREE.CylinderGeometry(L.rButton, L.rButton, 0.005 * S, 10);
    btnGeo.rotateX(Math.PI / 2);
    const dimmerBtn = makeMesh('strip_light_dimmer_btn', btnGeo, matTrim);
    dimmerBtn.position.set(lightW * 0.48, lightY, lightZ + 0.007 * S);
    animGroup.add(dimmerBtn);
    btnGeo.dispose();
  }

  // 5. Sculpted Culinary Knives Clinging Magnetically (+Z Face, Blades Up, Handles Down)
  const KNIFE_CATALOG = [
    {
      key: 'chef',
      bladePts: [[-0.017, 0], [0.024, 0], [0.025, 0.062], [0.018, 0.132], [0.003, 0.186], [-0.015, 0.206], [-0.018, 0.095]],
      bolsterW: 0.026, handleW: 0.024, handleH: 0.114, handleD: 0.019
    },
    {
      key: 'santoku',
      bladePts: [[-0.019, 0], [0.024, 0], [0.025, 0.125], [0.015, 0.166], [-0.005, 0.178], [-0.019, 0.162]],
      bolsterW: 0.025, handleW: 0.023, handleH: 0.108, handleD: 0.018
    },
    {
      key: 'bread',
      bladePts: [[-0.013, 0], [0.015, 0], [0.016, 0.176], [0.007, 0.210], [-0.011, 0.214], [-0.014, 0.108]],
      bolsterW: 0.024, handleW: 0.022, handleH: 0.112, handleD: 0.018
    },
    {
      key: 'utility',
      bladePts: [[-0.011, 0], [0.014, 0], [0.013, 0.086], [0.003, 0.130], [-0.010, 0.142], [-0.012, 0.070]],
      bolsterW: 0.021, handleW: 0.019, handleH: 0.098, handleD: 0.016
    },
    {
      key: 'paring',
      bladePts: [[-0.009, 0], [0.012, 0], [0.010, 0.064], [0.001, 0.096], [-0.009, 0.106]],
      bolsterW: 0.018, handleW: 0.017, handleH: 0.088, handleD: 0.015
    }
  ];

  const selectedKnives = L.knifeCount === 3
    ? [KNIFE_CATALOG[0], KNIFE_CATALOG[1], KNIFE_CATALOG[4]]
    : L.knifeCount === 4
      ? [KNIFE_CATALOG[0], KNIFE_CATALOG[1], KNIFE_CATALOG[3], KNIFE_CATALOG[4]]
      : KNIFE_CATALOG;

  const usableSpan = L.barW - 0.105 * S;
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < selectedKnives.length; i++) {
    const spec = selectedKnives[i];
    const frac = selectedKnives.length > 1 ? i / (selectedKnives.length - 1) : 0.5;
    const kx = -usableSpan * 0.5 + frac * usableSpan;
    const microTilt = (rand() - 0.5) * 0.045;

    const knifeGroup = new THREE.Group();
    knifeGroup.name = `knife_${spec.key}_grp`;
    knifeGroup.position.set(kx, -L.barH * 0.42, 0);
    knifeGroup.rotation.z = microTilt;
    animGroup.add(knifeGroup);

    const scaledPts = spec.bladePts.map(([px, py]) => [px * S, py * S]);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scaledPts, 0.0042 * S, 0.0012 * S, {
      axis: 'z', cornerRadius: 0.0022 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh(`knife_${spec.key}_blade`, bladeGeo, matBlade));
    bladeMesh.position.set(0, 0, L.bladeZ);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterH = 0.016 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(spec.bolsterW * S, bolsterH, (spec.handleD + 0.002) * S, 0.004 * S, 1, 2.8));
    const bolsterMesh = makeMesh(`knife_${spec.key}_bolster`, bolsterGeo, matTrim);
    bolsterMesh.position.set(-0.002 * S, -bolsterH * 0.5 + 0.003 * S, L.handleZ);
    knifeGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const handleH = spec.handleH * S;
    const handleGeo = makeRoundedBox(spec.handleW * S, handleH, spec.handleD * S, 0.006 * S, 2, 2.25, 0.90);
    const handleMesh = markNamedPart(makeMesh(`knife_${spec.key}_handle`, handleGeo, matHandle));
    handleMesh.position.set(-0.002 * S, -bolsterH - handleH * 0.5 + 0.005 * S, L.handleZ);
    knifeGroup.add(handleMesh);
    handleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox((spec.handleW + 0.002) * S, 0.010 * S, (spec.handleD + 0.001) * S, 0.003 * S, 1, 2.8));
    const pommelMesh = makeMesh(`knife_${spec.key}_pommel`, pommelGeo, matTrim);
    pommelMesh.position.set(-0.002 * S, -bolsterH - handleH + 0.004 * S, L.handleZ);
    knifeGroup.add(pommelMesh);
    pommelGeo.dispose();

    for (const [rIdx, rFrac] of [[1, 0.30], [2, 0.70]]) {
      const riv = makeMesh(`knife_${spec.key}_rivet_${rIdx}`, rivetGeo, matTrim);
      riv.position.set(-0.002 * S, -bolsterH - handleH * rFrac + 0.005 * S, L.handleZ + spec.handleD * 0.5 * S);
      knifeGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  for (const [sIdx, sx] of [[1, -L.barW * 0.30], [2, 0], [3, L.barW * 0.30]]) {
    addSocket(`slot_${sIdx}`, animGroup, [sx, 0, L.railFrontZ + 0.004 * S], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee']
    });
  }
  addAutoCollider(animGroup, {
    name: 'col_knife_strip_main',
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