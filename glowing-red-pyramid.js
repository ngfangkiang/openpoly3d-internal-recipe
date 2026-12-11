// Asset: glowing_red_pyramid | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted crimson energy pyramid monolith on a 2-tier basalt plinth with forged corner buttresses, recessed glowing veins, plinth rune decals, optional floating capstone core, and orbiting containment ring.

export const meta = {
  id: 'glowing_red_pyramid',
  name: 'Glowing Red Pyramid',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'arcane_beacon', 'customizable_colorway'],
  sceneTags: ['pyramid', 'glowing', 'red', 'crimson', 'arcane', 'obelisk', 'relic', 'trigger', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex mount point above the pyramid capstone for floating status VFX or relic icons',
    interior_socket: 'Central energy core cavity for pulsing arcane VFX or orb pickups',
    slot_1: 'Front plinth offering ledge for quest keys, crystals, or small trigger props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_obsidian',
      options: ['crimson_obsidian', 'gilded_sanguine', 'ashen_ember']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pyramidHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    hasOrbitingRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloatingCapstone: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Obsidian Beacon',
      values: { colorway: 'crimson_obsidian', accentColor: '', pyramidHeight: 1.35, hasOrbitingRings: true, hasFloatingCapstone: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Relic Marker',
      values: { colorway: 'ashen_ember', accentColor: '', pyramidHeight: 0.95, hasOrbitingRings: false, hasFloatingCapstone: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Sanguine Obelisk',
      values: { colorway: 'gilded_sanguine', accentColor: '', pyramidHeight: 1.85, hasOrbitingRings: true, hasFloatingCapstone: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Monolith',
      values: { colorway: 'crimson_obsidian', accentColor: '#FF2A3C', pyramidHeight: 1.45, hasOrbitingRings: true, hasFloatingCapstone: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Split Capstone Shrine',
      values: { colorway: 'gilded_sanguine', accentColor: '#FF5232', pyramidHeight: 1.20, hasOrbitingRings: false, hasFloatingCapstone: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_rune_pedestal',
    'crimson_energy_pylon',
    'obsidian_trigger_pad',
    'floating_blood_crystal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_obsidian', 'gilded_sanguine', 'ashen_ember'], 'crimson_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pyramidHeight = clamp(options.pyramidHeight, 0.95, 1.85, 1.35);
  const hasOrbitingRings = options.hasOrbitingRings !== undefined ? Boolean(options.hasOrbitingRings) : true;
  const hasFloatingCapstone = options.hasFloatingCapstone !== undefined ? Boolean(options.hasFloatingCapstone) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pyramidHeight, hasOrbitingRings, hasFloatingCapstone, nightMode, scale: scaleVal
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
    crimson_obsidian: {
      plinth: '#2D323B',
      pyramid: '#A81826',
      iron: '#3A414C',
      trim: '#D4A24C',
      glow: '#FF2438'
    },
    gilded_sanguine: {
      plinth: '#3B2F2F',
      pyramid: '#BD1E2D',
      iron: '#483D3B',
      trim: '#E8B84B',
      glow: '#FF3347'
    },
    ashen_ember: {
      plinth: '#454A54',
      pyramid: '#9E2226',
      iron: '#323842',
      trim: '#9AA4B2',
      glow: '#FF4528'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthBotW = 1.08 * S;
  const plinthBotH = 0.11 * S;
  const plinthTopW = 0.86 * S;
  const plinthTopH = 0.13 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const collarW = 0.74 * S;
  const collarH = 0.045 * S;
  const pyrBaseY = plinthTopY + collarH * 0.65;
  const pyrH = pyramidHeight * S;
  const pyrBaseHalfW = 0.345 * S;
  const pyrBaseR = pyrBaseHalfW * Math.SQRT2;
  const splitFrac = 0.72;
  const frustumH = hasFloatingCapstone ? pyrH * splitFrac : pyrH;
  const frustumTopHalfW = hasFloatingCapstone ? pyrBaseHalfW * (1 - splitFrac) : 0.012 * S;
  const frustumTopR = frustumTopHalfW * Math.SQRT2;
  const frustumTopY = pyrBaseY + frustumH;
  const capGapY = 0.11 * S;
  const capH = pyrH * (1 - splitFrac);
  const capBaseY = frustumTopY + capGapY;
  const coreCenterY = hasFloatingCapstone ? frustumTopY + capGapY * 0.52 : pyrBaseY + pyrH * 0.56;
  const rOrbitRing = pyrBaseHalfW * 1.18;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    plinthBotW,
    plinthBotH,
    plinthTopW,
    plinthTopH,
    plinthTopY,
    collarW,
    collarH,
    pyrBaseY,
    pyrH,
    pyrBaseHalfW,
    pyrBaseR,
    splitFrac,
    frustumH,
    frustumTopHalfW,
    frustumTopR,
    frustumTopY,
    capGapY,
    capH,
    capBaseY,
    coreCenterY,
    rOrbitRing,
    smoothVal
  });

  const matPlinth = makeMat('mat_pyramid_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPyramid = makeMat('mat_pyramid_body', 'primary_surface', {
    color: pal.pyramid,
    roughness: 0.38,
    metalness: 0.10,
    emissive: pal.pyramid,
    emissiveIntensity: nightMode ? 0.24 : 0.12,
    dayEmissive: pal.pyramid,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.pyramid,
    nightEmissiveIntensity: 0.24
  });
  const matIron = makeMat('mat_pyramid_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_pyramid_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_pyramid_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.72,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.72,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 1.15, pulseAmpRange: [0.78, 1.32] });

  const matRuneDecal = makeCanvasDecal('mat_pyramid_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24181C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.68, h * 0.78);
    ctx2d.lineTo(w * 0.32, h * 0.78);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.56, 10, 0, Math.PI * 2);
    ctx2d.fill();
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * (0.5 + sx * 0.28), h * 0.34);
      ctx2d.lineTo(w * (0.5 + sx * 0.36), h * 0.50);
      ctx2d.lineTo(w * (0.5 + sx * 0.28), h * 0.66);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pyramid_plinth) matByName.mat_pyramid_plinth.color.set(p.plinth);
    if (matByName.mat_pyramid_body) {
      matByName.mat_pyramid_body.color.set(p.pyramid);
      setDayEmissive(matByName.mat_pyramid_body, p.pyramid, 0.12);
      setNightEmissive(matByName.mat_pyramid_body, p.pyramid, 0.24);
    }
    if (matByName.mat_pyramid_iron) matByName.mat_pyramid_iron.color.set(p.iron);
    if (matByName.mat_pyramid_trim) matByName.mat_pyramid_trim.color.set(p.trim);
    if (matByName.mat_pyramid_glow) {
      matByName.mat_pyramid_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pyramid_glow, gHex, 0.72);
      setNightEmissive(matByName.mat_pyramid_glow, gHex, 1.85);
    }
    if (matByName.mat_pyramid_rune_decal) {
      setDayEmissive(matByName.mat_pyramid_rune_decal, gHex, 0.35);
      setNightEmissive(matByName.mat_pyramid_rune_decal, gHex, 1.15);
    }
  });

  const plinthBotGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.018 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.94 })
  );
  const plinthBotMesh = markNamedPart(makeMesh('plinth_lower', plinthBotGeo, matPlinth));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.016 * S, { segments: 2, smoothness: L.smoothVal, taper: 0.95 })
  );
  const plinthTopMesh = markNamedPart(makeMesh('plinth_upper', plinthTopGeo, matPlinth));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 0.96 })
  );
  const collarMesh = markNamedPart(makeMesh('plinth_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.35, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const seamGlowGeo = makeRoundedBox(L.collarW * 0.96, 0.016 * S, L.collarW * 0.96, 0.004 * S, 1, 2.4);
  const seamGlowMesh = makeMesh('plinth_glow_seam', seamGlowGeo, matGlow, false);
  seamGlowMesh.position.set(0, L.plinthTopY + L.collarH * 0.78, 0);
  animGroup.add(seamGlowMesh);
  seamGlowGeo.dispose();

  const pyrProfile = [
    [0, 0],
    [L.pyrBaseR, 0],
    [L.pyrBaseR * 0.985, 0.03 * S],
    [L.frustumTopR, L.frustumH],
    [0, L.frustumH]
  ];
  const pyrRawGeo = makeLatheProfile(pyrProfile, 4);
  const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(pyrRawGeo), 0.14);
  const pyrMesh = markNamedPart(makeMesh('pyramid_monolith', pyrGeo, matPyramid));
  pyrMesh.rotation.y = Math.PI * 0.25;
  pyrMesh.position.set(0, L.pyrBaseY, 0);
  animGroup.add(pyrMesh);
  pyrGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0], [0.068 * S, 0], [0.052 * S, 0.095 * S], [-0.052 * S, 0.095 * S]],
    0.095 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const cornerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  const cornerSigns = [
    ['fl', 1, 1],
    ['fr', -1, 1],
    ['bl', 1, -1],
    ['br', -1, -1]
  ];
  const ribTopFrac = hasFloatingCapstone ? 0.92 : 0.78;
  const ribTopHalfW = L.pyrBaseHalfW + (L.frustumTopHalfW - L.pyrBaseHalfW) * ribTopFrac;
  const ribTopY = L.pyrBaseY + L.frustumH * ribTopFrac;

  for (const [tag, sx, sz] of cornerSigns) {
    const shoeX = sx * (L.plinthTopW * 0.5 - 0.022 * S);
    const shoeZ = sz * (L.plinthTopW * 0.5 - 0.022 * S);
    const shoe = makeMesh(`plinth_corner_${tag}`, shoeGeo, matIron);
    shoe.position.set(shoeX, L.plinthBotH + 0.006 * S, shoeZ);
    shoe.rotation.y = Math.atan2(sx, sz);
    animGroup.add(shoe);

    const gem = makeMesh(`plinth_gem_${tag}`, cornerGemGeo, matGlow, false);
    gem.position.set(sx * (L.plinthTopW * 0.5 + 0.006 * S), L.plinthBotH + L.plinthTopH * 0.72, sz * (L.plinthTopW * 0.5 + 0.006 * S));
    animGroup.add(gem);

    const pBot = [sx * (L.pyrBaseHalfW + 0.008 * S), L.pyrBaseY + 0.015 * S, sz * (L.pyrBaseHalfW + 0.008 * S)];
    const pTop = [sx * (ribTopHalfW + 0.006 * S), ribTopY, sz * (ribTopHalfW + 0.006 * S)];
    makeStrutBetween(`pyramid_edge_rib_${tag}`, pBot, pTop, [0.024 * S, 0.013 * S], matIron, {
      embed: 0.018 * S,
      radialSeg: 6,
      parent: animGroup
    });

    const rivet = makeMesh(`pyramid_rib_rivet_${tag}`, rivetGeo, matTrim);
    rivet.position.set(sx * (L.pyrBaseHalfW + 0.018 * S), L.pyrBaseY + 0.048 * S, sz * (L.pyrBaseHalfW + 0.018 * S));
    animGroup.add(rivet);
  }
  shoeGeo.dispose();
  cornerGemGeo.dispose();
  rivetGeo.dispose();

  const faces = [
    ['front', '+z', 0, 1],
    ['back', '-z', 0, -1],
    ['left', '+x', 1, 0],
    ['right', '-x', -1, 0]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  for (const [fTag, faceAxis, nx, nz] of faces) {
    const t0 = 0.08;
    const t1 = hasFloatingCapstone ? 0.90 : 0.76;
    const a0 = L.pyrBaseHalfW + (L.frustumTopHalfW - L.pyrBaseHalfW) * t0 + 0.004 * S;
    const a1 = L.pyrBaseHalfW + (L.frustumTopHalfW - L.pyrBaseHalfW) * t1 + 0.004 * S;
    const y0 = L.pyrBaseY + L.frustumH * t0;
    const y1 = L.pyrBaseY + L.frustumH * t1;
    makeStrutBetween(`pyramid_energy_vein_${fTag}`, [nx * a0, y0, nz * a0], [nx * a1, y1, nz * a1], [0.016 * S, 0.009 * S], matGlow, {
      embed: 0.012 * S,
      radialSeg: 6,
      shadow: false,
      parent: animGroup
    });

    const tMid = 0.34;
    const aMid = L.pyrBaseHalfW + (L.frustumTopHalfW - L.pyrBaseHalfW) * tMid + 0.006 * S;
    const yMid = L.pyrBaseY + L.frustumH * tMid;
    const bar = makeMesh(`pyramid_rune_bar_${fTag}`, barGeo, matTrim);
    bar.position.set(nx * aMid, yMid, nz * aMid);
    if (nx !== 0) bar.rotation.y = Math.PI * 0.5;
    animGroup.add(bar);

    mountSurfaceDecal(`plinth_rune_decal_${fTag}`, plinthTopMesh, matRuneDecal, [0.24 * S, 0.082 * S], {
      face: faceAxis,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  barGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
  }));

  if (hasFloatingCapstone) {
    const emitterGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.frustumTopHalfW * 2.08, 0.028 * S, L.frustumTopHalfW * 2.08, 0.006 * S, 1, 2.5)
    );
    const emitterRing = markNamedPart(makeMesh('pyramid_emitter_deck', emitterGeo, matTrim));
    emitterRing.position.set(0, L.frustumTopY + 0.004 * S, 0);
    animGroup.add(emitterRing);
    emitterGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const coreCrystal = markNamedPart(makeMesh('core_energy_crystal', coreCrystalGeo, matGlow, false));
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const beamGeo = new THREE.CylinderGeometry(0.012 * S, 0.020 * S, L.capGapY + 0.04 * S, 6);
    const beamMesh = makeMesh('core_energy_beam', beamGeo, matGlow, false);
    beamMesh.position.set(0, L.frustumTopY + L.capGapY * 0.5, 0);
    beamMesh.userData.allowFloat = true;
    animGroup.add(beamMesh);
    beamGeo.dispose();

    const capProfile = [
      [0, 0],
      [L.frustumTopR * 1.04, 0],
      [0.012 * S, L.capH],
      [0, L.capH]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(capProfile, 4)), 0.16);
    const capMesh = markNamedPart(makeMesh('pyramid_floating_capstone', capGeo, matPyramid));
    capMesh.rotation.y = Math.PI * 0.25;
    capMesh.position.set(0, L.capBaseY - L.coreCenterY, 0);
    capMesh.userData.allowFloat = true;
    corePivot.add(capMesh);
    capGeo.dispose();

    const capTrimGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.frustumTopHalfW * 2.12, 0.024 * S, L.frustumTopHalfW * 2.12, 0.006 * S, 1, 2.5)
    );
    const capTrim = makeMesh('capstone_trim_band', capTrimGeo, matTrim);
    capTrim.position.set(0, L.capBaseY - L.coreCenterY + 0.012 * S, 0);
    capTrim.userData.allowFloat = true;
    corePivot.add(capTrim);
    capTrimGeo.dispose();
  } else {
    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.055 * S, 0.082 * S, 0.010 * S, 1, 2.5));
    const crownMesh = markNamedPart(makeMesh('pyramid_apex_crown', crownGeo, matTrim));
    crownMesh.position.set(0, L.pyrBaseY + L.pyrH - 0.012 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
    const apexGem = markNamedPart(makeMesh('pyramid_apex_gem', apexGemGeo, matGlow, false));
    apexGem.position.set(0, L.pyrBaseY + L.pyrH + 0.036 * S, 0);
    animGroup.add(apexGem);
    apexGemGeo.dispose();
  }

  if (hasOrbitingRings) {
    const pylonProfile = [
      [0, 0],
      [0.058 * S, 0],
      [0.032 * S, 0.28 * S],
      [0, 0.34 * S]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pylonProfile, 4)));
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (const [tag, sx, sz] of cornerSigns) {
      const px = sx * (L.plinthBotW * 0.5 - 0.072 * S);
      const pz = sz * (L.plinthBotW * 0.5 - 0.072 * S);
      const pylon = makeMesh(`corner_pylon_${tag}`, pylonGeo, matIron);
      pylon.position.set(px, L.plinthBotH - 0.008 * S, pz);
      pylon.rotation.y = Math.PI * 0.25;
      animGroup.add(pylon);

      const pTip = makeMesh(`corner_pylon_tip_${tag}`, tipGeo, matGlow, false);
      pTip.position.set(px, L.plinthBotH + 0.345 * S, pz);
      animGroup.add(pTip);

      makeStrutBetween(
        `pylon_conduit_${tag}`,
        [px, L.plinthBotH + 0.14 * S, pz],
        [sx * (L.pyrBaseHalfW + 0.004 * S), L.pyrBaseY + 0.06 * S, sz * (L.pyrBaseHalfW + 0.004 * S)],
        [0.012 * S, 0.010 * S],
        matTrim,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pylonGeo.dispose();
    tipGeo.dispose();

    const ringOffset = makeOffsetGroup(corePivot, 'orbit_ring_offset', { rot: [0.22, 0, -0.16] });
    const ringGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.018 * S, 8, 28);
    const ringMesh = markNamedPart(makeMesh('orbit_containment_ring', ringGeo, matTrim));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5;
      const node = makeMesh(`orbit_ring_node_${i + 1}`, nodeGeo, matGlow, false);
      node.position.set(Math.cos(ang) * L.rOrbitRing, 0, Math.sin(ang) * L.rOrbitRing);
      node.userData.allowFloat = true;
      ringOffset.add(node);
    }
    nodeGeo.dispose();
  }

  const apexTopY = hasFloatingCapstone ? L.capBaseY + L.capH + 0.02 * S : L.pyrBaseY + L.pyrH + 0.08 * S;
  addSocket('top_stack', animGroup, [0, apexTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthBotH + 0.005 * S, L.plinthBotW * 0.5 - 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_pyramid_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pyrMesh, {
    name: 'col_pyramid_monolith',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}