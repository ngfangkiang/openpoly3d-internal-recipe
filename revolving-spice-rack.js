// Asset: revolving_spice_rack | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Stationary lazy-Susan plinth + zeroed Y-axis rotor_pivot carrying 2–3 tiered carousel platters,
// 12–24 clear glass spice jars with colorful opaque fills, metal sifter caps, guard rails, and arched handle.

export const meta = {
  id: 'revolving_spice_rack',
  name: 'Revolving Spice Rack',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'rotary_carousel', 'countertop_organizer', 'customizable_colorway'],
  sceneTags: ['kitchen', 'spice_rack', 'carousel', 'countertop', 'culinary', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above crown finial for product callout or floating UI price tag',
    top_stack: 'Top crown center of the revolving carousel for small garnish props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'brushed_steel', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    jarsPerTier: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 6,
      max: 8,
      step: 2
    },
    hasTopHandle: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut 12-Jar',
      values: { colorway: 'walnut_brass', accentColor: '', tierCount: 2, jarsPerTier: 6, hasTopHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel 12-Jar',
      values: { colorway: 'brushed_steel', accentColor: '', tierCount: 2, jarsPerTier: 6, hasTopHandle: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Chef Tower 24-Jar',
      values: { colorway: 'brushed_steel', accentColor: '', tierCount: 3, jarsPerTier: 8, hasTopHandle: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Obsidian Countertop Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', tierCount: 3, jarsPerTier: 6, hasTopHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 16-Jar Carousel',
      values: { colorway: 'walnut_brass', accentColor: '#00E5FF', tierCount: 2, jarsPerTier: 8, hasTopHandle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_knife_block',
    'pour_over_coffee_kettle',
    'ceramic_mortar_pestle',
    'countertop_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'brushed_steel', 'matte_obsidian'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 3, 2);
  const jarsPerTier = clampInt(options.jarsPerTier, 6, 8, 6) >= 7 ? 8 : 6;
  const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, tierCount, jarsPerTier, hasTopHandle, nightMode, scale: S });

  const PALETTES = {
    walnut_brass:   { body: '#8C5832', metal: '#D4A24C', rubber: '#2D2926', label: '#F6ECD8', glow: '#FF9E2C', bodyRough: 0.72 },
    brushed_steel:  { body: '#C4CDD6', metal: '#98A4B2', rubber: '#262B32', label: '#FFF9F0', glow: '#00E5FF', bodyRough: 0.34 },
    matte_obsidian: { body: '#2E333B', metal: '#C89B54', rubber: '#1C1F24', label: '#EFE6D5', glow: '#FF9E2C', bodyRough: 0.62 }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rJar = 0.056 * S;
  const rOrbit = (jarsPerTier === 8 ? 0.205 : 0.165) * S;
  const rTray = rOrbit + rJar + 0.036 * S;
  const rBase = rTray + 0.016 * S;
  const rColumn = 0.044 * S;
  const rCrown = 0.088 * S;
  const baseH = 0.078 * S;
  const rotorY = baseH + 0.010 * S;
  const trayThick = 0.028 * S;
  const jarH = 0.165 * S;
  const tierStepY = jarH + trayThick + 0.046 * S;
  const columnTopY = (tierCount - 1) * tierStepY + trayThick + jarH + 0.034 * S;
  const crownTopY = columnTopY + 0.032 * S;
  const handleTopY = hasTopHandle ? crownTopY + 0.118 * S : crownTopY;

  const L = strictLayout({
    S, tierCount, jarsPerTier, hasTopHandle,
    rJar, rOrbit, rTray, rBase, rColumn, rCrown,
    baseH, rotorY, trayThick, jarH, tierStepY, columnTopY, crownTopY, handleTopY
  });

  const matBody = makeMat('mat_rack_body', 'wood_natural', {
    color: pal.body, roughness: pal.bodyRough, metalness: colorway === 'brushed_steel' ? 0.42 : 0.03,
    hdrMetalness: colorway === 'brushed_steel' ? 0.82 : 0.04
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide,
    hdrClearcoat: 0.90, renderOrder: 4
  });
  const matLabel = makeMat('mat_rack_label', 'cloth_accent', {
    color: pal.label, roughness: 0.78, metalness: 0.01
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const spiceMats = [
    makeMat('mat_spice_paprika', 'primary_surface', { color: '#C83E2B', roughness: 0.84, metalness: 0.01 }),
    makeMat('mat_spice_turmeric', 'primary_surface', { color: '#E5A91C', roughness: 0.84, metalness: 0.01 }),
    makeMat('mat_spice_basil', 'primary_surface', { color: '#4B8A3D', roughness: 0.86, metalness: 0.01 }),
    makeMat('mat_spice_cinnamon', 'primary_surface', { color: '#8A4E27', roughness: 0.82, metalness: 0.01 }),
    makeMat('mat_spice_curry', 'primary_surface', { color: '#DF7A20', roughness: 0.84, metalness: 0.01 }),
    makeMat('mat_spice_salt', 'stone_mineral', { color: '#F0D5CC', roughness: 0.88, metalness: 0.01 }),
    makeMat('mat_spice_pepper', 'stone_mineral', { color: '#383433', roughness: 0.86, metalness: 0.02 }),
    makeMat('mat_spice_oregano', 'primary_surface', { color: '#6E7F3B', roughness: 0.86, metalness: 0.01 })
  ];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_body) {
      matByName.mat_rack_body.color.set(p.body);
      setBasePbr(matByName.mat_rack_body, {
        roughness: p.bodyRough,
        metalness: applied.colorway === 'brushed_steel' ? 0.42 : 0.03,
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.82 : 0.04
      });
    }
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_label) matByName.mat_rack_label.color.set(p.label);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 0.94, 0.006 * S],
    [L.rBase * 0.93, 0.015 * S],
    [0, 0.015 * S]
  ], 24);
  const footMesh = markNamedPart(makeMesh('rack_rubber_foot', footGeo, matRubber));
  animGroup.add(footMesh);
  footGeo.dispose();

  const plinthGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rBase * 0.94, 0.010 * S],
    [L.rBase, 0.018 * S],
    [L.rBase, 0.028 * S],
    [L.rBase * 0.96, 0.034 * S],
    [L.rBase * 0.985, 0.042 * S],
    [L.rBase * 0.98, L.baseH - 0.010 * S],
    [L.rBase * 0.93, L.baseH],
    [0, L.baseH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matBody));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rBase * 0.965, 0.0065 * S, 8, 24);
  const ledRing = markNamedPart(makeMesh('rack_base_led_ring', ledRingGeo, matGlow, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, 0.033 * S, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseH - 0.008 * S],
    [L.rBase * 0.58, L.baseH - 0.008 * S],
    [L.rBase * 0.58, L.baseH + 0.008 * S],
    [L.rBase * 0.52, L.baseH + 0.016 * S],
    [0, L.baseH + 0.016 * S]
  ], 20));
  const bearingMesh = markNamedPart(makeMesh('rack_turntable_bearing', bearingGeo, matMetal));
  animGroup.add(bearingMesh);
  bearingGeo.dispose();

  const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.042 * S, 0.024 * S, 0.007 * S, 2, roleProfile.smoothness));
  const plaqueBezel = markNamedPart(makeMesh('rack_brand_plaque', plaqueBezelGeo, matMetal));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0.010 * S, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8F4EC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CULINARIA 360', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
  });
  mountSurfaceDecal('rack_brand_face', plaqueBezel, matBrandDecal, [0.114 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearBadgeGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, roleProfile.smoothness);
  const rearBadge = makeMesh('rack_rear_spec_plate', rearBadgeGeo, matMetal);
  mountOnBounds(rearBadge, plinthMesh, '-z', 0.008 * S, [0, 0.010 * S, 0], animGroup);
  rearBadgeGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'turntable_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_spin_offset', { rot: [0, 0, 0] });

  const spindleGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rColumn * 1.45, -0.012 * S],
    [L.rColumn * 1.45, 0.018 * S],
    [L.rColumn * 1.10, 0.034 * S],
    [L.rColumn, 0.055 * S],
    [L.rColumn * 0.92, L.columnTopY - 0.020 * S],
    [L.rColumn * 1.25, L.columnTopY],
    [0, L.columnTopY]
  ], 18);
  const spindleMesh = markNamedPart(makeMesh('rack_central_spindle', spindleGeo, matMetal));
  rotorOffset.add(spindleMesh);
  spindleGeo.dispose();

  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray * 0.94, 0],
    [L.rTray, 0.007 * S],
    [L.rTray, L.trayThick + 0.004 * S],
    [L.rTray - 0.010 * S, L.trayThick + 0.005 * S],
    [L.rTray - 0.014 * S, L.trayThick],
    [L.rColumn * 1.45, L.trayThick],
    [L.rColumn * 1.32, L.trayThick + 0.010 * S],
    [0, L.trayThick + 0.010 * S]
  ], 24);
  const guardRailGeo = new THREE.TorusGeometry(L.rTray - 0.008 * S, 0.006 * S, 6, 24);
  const jarGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rJar * 0.84, 0],
    [L.rJar, 0.012 * S],
    [L.rJar, 0.106 * S],
    [L.rJar * 0.88, 0.120 * S],
    [L.rJar * 0.64, 0.128 * S],
    [L.rJar * 0.64, 0.142 * S],
    [0, 0.142 * S]
  ], 12);
  const jarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.128 * S],
    [L.rJar * 0.72, 0.128 * S],
    [L.rJar * 0.74, 0.134 * S],
    [L.rJar * 0.74, 0.158 * S],
    [L.rJar * 0.66, L.jarH],
    [0, L.jarH]
  ], 12));
  const jarLabelGeo = makeLatheProfile([
    [L.rJar + 0.0018 * S, 0.044 * S],
    [L.rJar + 0.0022 * S, 0.046 * S],
    [L.rJar + 0.0022 * S, 0.084 * S],
    [L.rJar + 0.0018 * S, 0.086 * S]
  ], 12);

  for (let t = 0; t < L.tierCount; t++) {
    const yTrayBot = t * L.tierStepY;
    const yTrayTop = yTrayBot + L.trayThick;

    const trayMesh = markNamedPart(makeMesh(`rack_tier_platter_${t + 1}`, trayGeo, matBody));
    trayMesh.position.set(0, yTrayBot, 0);
    rotorOffset.add(trayMesh);

    const railY = yTrayTop + 0.056 * S;
    const railMesh = markNamedPart(makeMesh(`rack_tier_rail_${t + 1}`, guardRailGeo, matMetal));
    railMesh.rotation.x = Math.PI * 0.5;
    railMesh.position.set(0, railY, 0);
    rotorOffset.add(railMesh);

    for (let i = 0; i < L.jarsPerTier; i++) {
      const ang = (i / L.jarsPerTier) * Math.PI * 2;
      const postAng = ((i + 0.5) / L.jarsPerTier) * Math.PI * 2;
      const rPost = L.rTray - 0.008 * S;
      const px = Math.sin(postAng) * rPost;
      const pz = Math.cos(postAng) * rPost;
      makeStrutBetween(
        `rack_post_t${t + 1}_${i + 1}`,
        [px, yTrayTop - 0.006 * S, pz],
        [px, railY + 0.002 * S, pz],
        0.0055 * S,
        matMetal,
        { radialSeg: 6, parent: rotorOffset }
      );

      const jx = Math.sin(ang) * L.rOrbit;
      const jz = Math.cos(ang) * L.rOrbit;
      const jy = yTrayTop - 0.004 * S;
      const spiceIdx = (t * 3 + i) % spiceMats.length;
      const fillFrac = 0.72 + ((t * 5 + i * 3) % 4) * 0.04;
      const fillTopY = 0.112 * S * fillFrac;

      const spiceGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rJar * 0.76, 0.008 * S],
        [L.rJar * 0.85, 0.018 * S],
        [L.rJar * 0.85, fillTopY - 0.006 * S],
        [L.rJar * 0.74, fillTopY],
        [0, fillTopY + 0.004 * S]
      ], 10);
      const spiceMesh = makeMesh(`spice_fill_t${t + 1}_${i + 1}`, spiceGeo, spiceMats[spiceIdx], false);
      spiceMesh.position.set(jx, jy, jz);
      rotorOffset.add(spiceMesh);
      spiceGeo.dispose();

      const jarMesh = makeMesh(`spice_jar_t${t + 1}_${i + 1}`, jarGlassGeo, matGlass, false);
      jarMesh.position.set(jx, jy, jz);
      rotorOffset.add(jarMesh);

      const capMesh = makeMesh(`spice_cap_t${t + 1}_${i + 1}`, jarCapGeo, matMetal);
      capMesh.position.set(jx, jy, jz);
      rotorOffset.add(capMesh);

      const bandMesh = makeMesh(`spice_label_t${t + 1}_${i + 1}`, jarLabelGeo, matLabel, false);
      bandMesh.position.set(jx, jy, jz);
      rotorOffset.add(bandMesh);
    }
  }
  trayGeo.dispose();
  guardRailGeo.dispose();
  jarGlassGeo.dispose();
  jarCapGeo.dispose();
  jarLabelGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.columnTopY - 0.008 * S],
    [L.rCrown * 0.82, L.columnTopY - 0.008 * S],
    [L.rCrown, L.columnTopY + 0.008 * S],
    [L.rCrown, L.crownTopY - 0.006 * S],
    [L.rCrown * 0.90, L.crownTopY],
    [0, L.crownTopY]
  ], 20));
  const crownMesh = markNamedPart(makeMesh('rack_top_crown', crownGeo, matBody));
  rotorOffset.add(crownMesh);
  crownGeo.dispose();

  const matCrownDecal = makeCanvasDecal('mat_rack_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6ECD8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPICE', cx, cy - 22, w * 0.72);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('360°', cx, cy + 26, w * 0.66);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('rack_crown_medallion', crownMesh, matCrownDecal, [L.rCrown * 1.48, L.rCrown * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorOffset
  });

  if (L.hasTopHandle) {
    const handlePts = [
      [-0.056 * S, L.crownTopY - 0.008 * S, 0],
      [-0.062 * S, L.crownTopY + 0.058 * S, 0],
      [-0.036 * S, L.crownTopY + 0.106 * S, 0],
      [0, L.crownTopY + 0.118 * S, 0],
      [0.036 * S, L.crownTopY + 0.106 * S, 0],
      [0.062 * S, L.crownTopY + 0.058 * S, 0],
      [0.056 * S, L.crownTopY - 0.008 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.011 * S, 18, 8, {
      profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
    }));
    const handleMesh = markNamedPart(makeMesh('rack_carry_handle', handleGeo, matMetal));
    rotorOffset.add(handleMesh);
    handleGeo.dispose();

    const mountCollarGeo = makeLatheProfile([
      [0, L.crownTopY - 0.006 * S],
      [0.020 * S, L.crownTopY - 0.006 * S],
      [0.020 * S, L.crownTopY + 0.012 * S],
      [0.015 * S, L.crownTopY + 0.016 * S],
      [0, L.crownTopY + 0.016 * S]
    ], 10);
    for (const [hIdx, sx] of [-1, 1].entries()) {
      const collar = makeMesh(`rack_handle_collar_${hIdx === 0 ? 'r' : 'l'}`, mountCollarGeo, matMetal);
      collar.position.set(sx * 0.056 * S, 0, 0);
      rotorOffset.add(collar);
    }
    mountCollarGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.rotorY + L.handleTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', rotorOffset, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_spice_rack_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}