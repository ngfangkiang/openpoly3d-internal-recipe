// Asset: rooster_weathervane | Pack: farm | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi copper rooster weathervane with cardinal compass arms,
// optional shingled cupola saddle base, asymmetric wind-lantern, and 360-deg rotary vane.

export const meta = {
  id: 'rooster_weathervane',
  name: 'Rooster Weathervane',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'roof',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['roof_ornament', 'rotary_wind_indicator', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['farm', 'rooster', 'weathervane', 'rooftop', 'copper', 'wind', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    roof_mount: 'Base mounting anchor for snapping onto barn cupolas, gables, or garden posts',
    vfx_origin: 'Top rotor anchor for wind trail ribbons, lightning sparks, or perched bird VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_copper',
      options: ['verdigris_copper', 'forged_iron', 'gilded_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasCupolaBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarLantern: {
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
      label: 'Verdigris Copper Rooster',
      values: { colorway: 'verdigris_copper', accentColor: '', mastHeight: 1.28, hasCupolaBase: true, hasSolarLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Post Vane',
      values: { colorway: 'forged_iron', accentColor: '', mastHeight: 0.95, hasCupolaBase: false, hasSolarLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Barn Spire',
      values: { colorway: 'gilded_brass', accentColor: '', mastHeight: 1.65, hasCupolaBase: true, hasSolarLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern Lit Farmstead Vane',
      values: { colorway: 'verdigris_copper', accentColor: '#FF9E2C', mastHeight: 1.35, hasCupolaBase: true, hasSolarLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Iron Lantern Spire',
      values: { colorway: 'forged_iron', accentColor: '#E84A5F', mastHeight: 1.45, hasCupolaBase: false, hasSolarLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_barn_cupola',
    'farm_windmill_tower',
    'wooden_scarecrow',
    'red_farm_barn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_copper', 'forged_iron', 'gilded_brass'], 'verdigris_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 0.95, 1.65, 1.28);
  const hasCupolaBase = options.hasCupolaBase !== undefined ? Boolean(options.hasCupolaBase) : true;
  const hasSolarLantern = options.hasSolarLantern !== undefined ? Boolean(options.hasSolarLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasCupolaBase, hasSolarLantern, nightMode, scale: scaleVal
  });

  inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    verdigris_copper: { metal: '#C8764B', patina: '#5E9E8C', iron: '#363C45', comb: '#C93B4B', wood: '#8B5A34', stone: '#68717D', glow: '#FF9E2C' },
    forged_iron:      { metal: '#434B56', patina: '#84909E', iron: '#2B3038', comb: '#D64545', wood: '#6E4726', stone: '#5A616B', glow: '#FFAE38' },
    gilded_brass:     { metal: '#D9A648', patina: '#B57F32', iron: '#3B3530', comb: '#C63636', wood: '#7D4E2B', stone: '#737A82', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseTopY = (hasCupolaBase ? 0.28 : 0.10) * S;
  const rotorY = mastHeight * S;
  const cardinalY = rotorY - 0.21 * S;
  const lanternArmY = baseTopY + (cardinalY - baseTopY) * 0.52;
  const L = strictLayout({
    S,
    baseTopY,
    rotorY,
    cardinalY,
    lanternArmY,
    cupolaW: 0.44 * S,
    cupolaD: 0.44 * S,
    cupolaH: 0.14 * S,
    cupolaPitchH: 0.13 * S,
    rMastBase: 0.028 * S,
    rMastTop: 0.017 * S,
    rGlobeLow: 0.068 * S,
    rGlobeHigh: 0.052 * S,
    armSpan: 0.27 * S,
    rMedallion: 0.056 * S,
    arrowFwdZ: 0.34 * S,
    arrowRearZ: -0.34 * S,
    roosterY: 0.175 * S,
    roosterTopY: 0.44 * S
  });

  const matMetal = makeMat('mat_vane_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matPatina = makeMat('mat_vane_patina', 'secondary_trim', {
    color: pal.patina, roughness: 0.48, metalness: 0.36, hdrMetalness: 0.66, weathering: 'subtle'
  });
  const matIron = makeMat('mat_vane_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matComb = makeMat('mat_vane_comb', 'cloth_accent', {
    color: pal.comb, roughness: 0.42, metalness: 0.08
  });
  const matWood = makeMat('mat_vane_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matStone = makeMat('mat_vane_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matEye = makeMat('mat_vane_eye', 'secondary_trim', {
    color: '#1A1D22', roughness: 0.10, metalness: 0.18
  });
  const matGlass = makeMat('mat_vane_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vane_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vane_metal) matByName.mat_vane_metal.color.set(p.metal);
    if (matByName.mat_vane_patina) matByName.mat_vane_patina.color.set(p.patina);
    if (matByName.mat_vane_iron) matByName.mat_vane_iron.color.set(p.iron);
    if (matByName.mat_vane_comb) matByName.mat_vane_comb.color.set(p.comb);
    if (matByName.mat_vane_wood) matByName.mat_vane_wood.color.set(p.wood);
    if (matByName.mat_vane_stone) matByName.mat_vane_stone.color.set(p.stone);
    if (matByName.mat_vane_glow) {
      matByName.mat_vane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vane_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vane_glow, gHex, 1.55);
    }
  });

  // --- 1. Base Mount Assembly ---
  if (hasCupolaBase) {
    const plinth = markNamedPart(makeMesh('vane_cupola_plinth', makeRoundedBox(L.cupolaW, L.cupolaH, L.cupolaD, 0.025 * S, 2, 2.45, 0.94), matWood));
    plinth.position.set(0, L.cupolaH * 0.5, 0);
    animGroup.add(plinth);

    const roof = markNamedPart(makeMesh('vane_cupola_roof', makeFlaredRoof(L.cupolaW + 0.08 * S, L.cupolaPitchH, L.cupolaD + 0.08 * S, 0.032 * S, 0.018 * S, { ridgeAxis: 'x' }), matStone));
    roof.position.set(0, L.cupolaH - 0.012 * S, 0);
    animGroup.add(roof);

    const ridgeCap = makeMesh('vane_cupola_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.cupolaW + 0.10 * S, 0.042 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matPatina);
    ridgeCap.position.set(0, L.cupolaH + L.cupolaPitchH - 0.008 * S, 0);
    animGroup.add(ridgeCap);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.cupolaH + 0.01 * S, 0.038 * S, 0.008 * S, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = makeMesh(`cupola_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
        corner.position.set(sx * (L.cupolaW * 0.47), L.cupolaH * 0.5, sz * (L.cupolaD * 0.47));
        animGroup.add(corner);
        const bolt = makeMesh(`cupola_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(sx * (L.cupolaW * 0.34), L.cupolaH + 0.016 * S, sz * (L.cupolaD * 0.34));
        animGroup.add(bolt);
      }
    }
    cornerGeo.dispose();
    boltGeo.dispose();

    const plaqueMat = makeCanvasDecal('mat_farm_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#382414';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9A648';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F5DEB3';
      ctx2d.font = 'bold 46px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EST. 1894', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 112, roughness: 0.42, metalness: 0.24 });
    mountSurfaceDecal('cupola_front_plaque', plinth, plaqueMat, [0.22 * S, 0.082 * S], {
      face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  } else {
    const flangePts = [
      [0, 0], [0.16 * S, 0], [0.16 * S, 0.026 * S], [0.125 * S, 0.044 * S],
      [0.068 * S, 0.062 * S], [0.056 * S, L.baseTopY], [0, L.baseTopY]
    ];
    const flange = markNamedPart(makeMesh('vane_iron_flange', makeLatheProfile(flangePts, 12), matIron));
    animGroup.add(flange);

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0.025 * S, 0.020 * S], [0.145 * S, 0.020 * S], [0.050 * S, L.baseTopY + 0.03 * S], [0.025 * S, L.baseTopY + 0.03 * S]],
      0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const g = makeMesh(`flange_gusset_${i + 1}`, gussetGeo, matIron);
      g.rotation.y = ang;
      animGroup.add(g);
      const b = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matMetal);
      b.position.set(Math.cos(ang) * 0.125 * S, 0.032 * S, Math.sin(ang) * 0.125 * S);
      animGroup.add(b);
    }
    gussetGeo.dispose();
    boltGeo.dispose();
  }

  const bootPts = [
    [0, L.baseTopY - 0.025 * S], [0.072 * S, L.baseTopY - 0.025 * S], [0.066 * S, L.baseTopY + 0.028 * S],
    [0.042 * S, L.baseTopY + 0.058 * S], [0.036 * S, L.baseTopY + 0.088 * S], [0, L.baseTopY + 0.088 * S]
  ];
  const bootCollar = markNamedPart(makeMesh('vane_flashing_collar', makeLatheProfile(bootPts, 14), matMetal));
  animGroup.add(bootCollar);

  // --- 2. Central Mast, Spun-Copper Globes & Scrollwork ---
  const mastPts = [
    [0, L.baseTopY - 0.02 * S], [L.rMastBase, L.baseTopY - 0.02 * S],
    [L.rMastBase * 0.88, L.cardinalY], [L.rMastTop, L.rotorY + 0.04 * S],
    [0, L.rotorY + 0.04 * S]
  ];
  const mastMesh = markNamedPart(makeMesh('vane_central_mast', makeLatheProfile(mastPts, 12), matIron));
  animGroup.add(mastMesh);

  const buildGlobe = (name, yCenter, rGlobe, mat) => {
    const pts = [[0, -rGlobe]];
    for (let i = 1; i <= 9; i++) {
      const th = -Math.PI * 0.5 + (i / 10) * Math.PI;
      const bead = Math.abs(th) < 0.18 ? 1.09 : 1.0;
      pts.push([Math.cos(th) * rGlobe * bead, Math.sin(th) * rGlobe]);
    }
    pts.push([0, rGlobe]);
    const g = markNamedPart(makeMesh(name, makeLatheProfile(pts, 16), mat));
    g.position.set(0, yCenter, 0);
    animGroup.add(g);
    return g;
  };
  buildGlobe('vane_globe_lower', L.baseTopY + 0.13 * S, L.rGlobeLow, matMetal);
  buildGlobe('vane_globe_upper', L.cardinalY - 0.075 * S, L.rGlobeHigh, matPatina);

  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const scrollPts = [
      [ca * 0.022 * S, L.baseTopY + 0.04 * S, sa * 0.022 * S],
      [ca * 0.115 * S, L.baseTopY + 0.08 * S, sa * 0.115 * S],
      [ca * 0.088 * S, L.baseTopY + 0.21 * S, sa * 0.088 * S],
      [ca * 0.020 * S, L.baseTopY + 0.29 * S, sa * 0.020 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 12, 6, { profile: 'strap', aspect: 1.4 });
    animGroup.add(makeMesh(`vane_mast_scroll_${i + 1}`, scrollGeo, matIron));
  }

  // --- 3. Asymmetric Wrought-Iron Wind Lantern (Strictly Below Rotor Sweep) ---
  if (hasSolarLantern) {
    const lx = 0.195 * S;
    const lyTop = L.lanternArmY;
    const armPts = [
      [0.012 * S, lyTop - 0.055 * S, 0],
      [0.085 * S, lyTop + 0.018 * S, 0],
      [0.165 * S, lyTop + 0.022 * S, 0],
      [lx + 0.025 * S, lyTop - 0.008 * S, 0]
    ];
    const armMesh = markNamedPart(makeMesh('vane_lantern_bracket', makeTaperedTube(armPts, 0.010 * S, 12, 6, { profile: 'strap', aspect: 1.3 }), matIron));
    animGroup.add(armMesh);

    const lanternRoofY = lyTop - 0.072 * S;
    const lanternH = 0.115 * S;
    makeStrutBetween('vane_lantern_chain', [lx, lyTop + 0.012 * S, 0], [lx, lanternRoofY + 0.012 * S, 0], 0.007 * S, matIron, { parent: animGroup, embed: 0.010 * S });

    const capPts = [
      [0, lanternRoofY - 0.010 * S], [0.064 * S, lanternRoofY - 0.010 * S],
      [0.044 * S, lanternRoofY + 0.026 * S], [0.018 * S, lanternRoofY + 0.042 * S], [0, lanternRoofY + 0.042 * S]
    ];
    const lanCap = markNamedPart(makeMesh('vane_lantern_cap', makeLatheProfile(capPts, 8), matMetal));
    lanCap.position.set(lx, 0, 0);
    animGroup.add(lanCap);

    const lanBotY = lanternRoofY - lanternH;
    const basePts = [
      [0, lanBotY - 0.024 * S], [0.020 * S, lanBotY - 0.018 * S],
      [0.056 * S, lanBotY], [0.056 * S, lanBotY + 0.014 * S], [0, lanBotY + 0.014 * S]
    ];
    const lanBase = makeMesh('vane_lantern_base', makeLatheProfile(basePts, 8), matIron);
    lanBase.position.set(lx, 0, 0);
    animGroup.add(lanBase);

    const glassGeo = new THREE.CylinderGeometry(0.044 * S, 0.038 * S, lanternH - 0.012 * S, 8);
    const lanGlass = makeMesh('vane_lantern_glass', glassGeo, matGlass, false);
    lanGlass.position.set(lx, lanBotY + lanternH * 0.5, 0);
    animGroup.add(lanGlass);

    const bulb = makeMesh('vane_lantern_bulb', makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, scaleY: 1.35 }), matGlow, false);
    bulb.position.set(lx, lanBotY + lanternH * 0.48, 0);
    animGroup.add(bulb);

    for (let c = 0; c < 4; c++) {
      const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
      const dx = Math.cos(ang) * 0.049 * S, dz = Math.sin(ang) * 0.049 * S;
      makeStrutBetween(`vane_lantern_rib_${c + 1}`, [lx + dx, lanBotY + 0.008 * S, dz], [lx + dx, lanternRoofY - 0.006 * S, dz], 0.005 * S, matIron, { parent: animGroup, embed: 0.008 * S });
    }
  }

  // --- 4. Cardinal Compass Crossarms (N / E / S / W) ---
  const hubCollar = markNamedPart(makeMesh('vane_cardinal_hub', makeLatheProfile([
    [0, -0.036 * S], [0.038 * S, -0.036 * S], [0.046 * S, 0], [0.038 * S, 0.036 * S], [0, 0.036 * S]
  ], 12), matIron));
  hubCollar.position.set(0, L.cardinalY, 0);
  animGroup.add(hubCollar);

  const armNS = makeMesh('vane_arm_ns', makeRoundedBox(0.018 * S, 0.018 * S, L.armSpan * 2, 0.004 * S, 1, 2.6), matIron);
  armNS.position.set(0, L.cardinalY + 0.007 * S, 0);
  const armEW = makeMesh('vane_arm_ew', makeRoundedBox(L.armSpan * 2, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.6), matIron);
  armEW.position.set(0, L.cardinalY - 0.007 * S, 0);
  animGroup.add(armNS, armEW);

  const makeLetterDecal = (letter) => makeCanvasDecal(`mat_compass_${letter}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D9A648';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5E4BE';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(letter, w * 0.5, h * 0.54, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [L.rMedallion, -0.012 * S], [L.rMedallion * 1.04, 0],
    [L.rMedallion, 0.012 * S], [0, 0.012 * S]
  ], 16));
  const decalD = L.rMedallion * 1.78;
  for (const [letter, px, py, pz, ry] of [
    ['N', 0, L.cardinalY + 0.007 * S, L.armSpan + L.rMedallion * 0.72, 0],
    ['S', 0, L.cardinalY + 0.007 * S, -(L.armSpan + L.rMedallion * 0.72), Math.PI],
    ['E', L.armSpan + L.rMedallion * 0.72, L.cardinalY - 0.007 * S, 0, Math.PI * 0.5],
    ['W', -(L.armSpan + L.rMedallion * 0.72), L.cardinalY - 0.007 * S, 0, -Math.PI * 0.5]
  ]) {
    const med = makeMesh(`vane_compass_${letter}`, medGeo, matMetal);
    med.position.set(px, py, pz);
    med.rotation.set(Math.PI * 0.5, 0, ry);
    animGroup.add(med);
    const lMat = makeLetterDecal(letter);
    mountSurfaceDecal(`vane_letter_${letter}_f`, med, lMat, [decalD, decalD], { face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup });
    mountSurfaceDecal(`vane_letter_${letter}_b`, med, lMat, [decalD, decalD], { face: '-y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup });
  }
  medGeo.dispose();

  // --- 5. Rotary Wind-Vane Assembly (Zeroed Rest Pose `rotor_pivot`) ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'wind_vane_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 3.5, spinAxis: 'y' }
  }));

  const bearingHub = markNamedPart(makeMesh('vane_rotor_bearing', makeLatheProfile([
    [0, -0.048 * S], [0.036 * S, -0.048 * S], [0.042 * S, 0], [0.034 * S, 0.042 * S], [0, 0.042 * S]
  ], 14), matMetal));
  rotorPivot.add(bearingHub);

  // Wind Arrow Shaft (+Z Forward)
  const shaftGeo = makeTaperedTube([[0, 0, L.arrowRearZ], [0, 0, 0], [0, 0, L.arrowFwdZ]], [0.011 * S, 0.015 * S, 0.011 * S], 12, 10);
  const arrowShaft = markNamedPart(makeMesh('vane_arrow_shaft', shaftGeo, matIron));
  rotorPivot.add(arrowShaft);

  // Sculpted Spearhead Tip (+Z)
  const tipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.095 * S, 0], [-0.045 * S, 0.068 * S], [-0.018 * S, 0.016 * S],
    [-0.045 * S, -0.016 * S], [-0.018 * S, -0.016 * S], [-0.045 * S, -0.068 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const arrowTip = markNamedPart(makeMesh('vane_arrow_tip', tipGeo, matMetal));
  arrowTip.position.set(0, 0, L.arrowFwdZ + 0.022 * S);
  rotorPivot.add(arrowTip);

  // Swallowtail Wind-Catching Tail Fin (-Z)
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.055 * S, 0.016 * S], [-0.095 * S, 0.088 * S], [-0.052 * S, 0],
    [-0.095 * S, -0.088 * S], [0.055 * S, -0.016 * S]
  ], 0.016 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const arrowFin = markNamedPart(makeMesh('vane_arrow_fin', finGeo, matPatina));
  arrowFin.position.set(0, 0, L.arrowRearZ - 0.025 * S);
  rotorPivot.add(arrowFin);

  const finCollar = makeMesh('vane_arrow_fin_collar', makeRoundedBox(0.036 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, 2.6), matMetal);
  finCollar.position.set(0, 0, L.arrowRearZ + 0.025 * S);
  rotorPivot.add(finCollar);

  // --- 6. Sculpted 3D Vinyl-Chibi Rooster (Perched Atop Arrow, Facing +Z) ---
  const perchSaddle = makeMesh('rooster_perch_saddle', makeRoundedBox(0.052 * S, 0.036 * S, 0.115 * S, 0.009 * S, 2, 2.5), matMetal);
  perchSaddle.position.set(0, 0.018 * S, 0.010 * S);
  rotorPivot.add(perchSaddle);

  for (const [side, sx, zOff] of [['l', 0.022 * S, 0.024 * S], ['r', -0.022 * S, -0.010 * S]]) {
    const legPts = [
      [sx, 0.020 * S, zOff],
      [sx * 1.15, 0.072 * S, zOff - 0.016 * S],
      [sx * 1.25, L.roosterY - 0.035 * S, zOff + 0.006 * S]
    ];
    rotorPivot.add(makeMesh(`rooster_leg_${side}`, makeTaperedTube(legPts, [0.009 * S, 0.011 * S, 0.015 * S], 10, 8), matIron));
  }

  const bodyGeo = makeSmoothBlob(0.118 * S, {
    wSeg: 18, hSeg: 14, amp: 0.035, freq: 2.2, scaleX: 0.72, scaleY: 0.86, scaleZ: 1.22, seed: 11
  });
  const roosterBody = markNamedPart(makeMesh('rooster_body', bodyGeo, matMetal));
  roosterBody.position.set(0, L.roosterY, -0.008 * S);
  roosterBody.rotation.x = -0.14;
  rotorPivot.add(roosterBody);

  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.072 * S, 0.022 * S], [0.010 * S, 0.048 * S], [-0.088 * S, 0.034 * S],
    [-0.102 * S, -0.008 * S], [-0.055 * S, -0.044 * S], [0.036 * S, -0.036 * S]
  ], 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  for (const sgn of [-1, 1]) {
    const wing = markNamedPart(makeMesh(`rooster_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matPatina));
    wing.position.set(sgn * 0.076 * S, L.roosterY + 0.004 * S, -0.018 * S);
    wing.rotation.set(-0.08, sgn * 0.10, -sgn * 0.12);
    rotorPivot.add(wing);
  }
  wingGeo.dispose();

  const neckPts = [
    [0, L.roosterY + 0.030 * S, 0.075 * S],
    [0, L.roosterY + 0.105 * S, 0.118 * S],
    [0, L.roosterY + 0.175 * S, 0.126 * S]
  ];
  const roosterNeck = markNamedPart(makeMesh('rooster_neck', makeTaperedTube(neckPts, [0.058 * S, 0.042 * S, 0.036 * S], 12, 12), matMetal));
  rotorPivot.add(roosterNeck);

  const headY = L.roosterY + 0.205 * S;
  const headZ = 0.132 * S;
  const roosterHead = markNamedPart(makeMesh('rooster_head', makeSmoothBlob(0.052 * S, {
    wSeg: 14, hSeg: 12, amp: 0.02, scaleX: 0.86, scaleY: 0.96, scaleZ: 1.06, seed: 5
  }), matMetal));
  roosterHead.position.set(0, headY, headZ);
  rotorPivot.add(roosterHead);

  // Scalloped 4-Lobe Crimson Comb
  const combGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.036 * S, 0.010 * S], [0.044 * S, 0.056 * S], [0.022 * S, 0.044 * S],
    [0.010 * S, 0.078 * S], [-0.012 * S, 0.052 * S], [-0.032 * S, 0.072 * S],
    [-0.046 * S, 0.042 * S], [-0.068 * S, 0.052 * S], [-0.056 * S, 0.004 * S],
    [0.018 * S, -0.006 * S]
  ], 0.018 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const roosterComb = markNamedPart(makeMesh('rooster_comb', combGeo, matComb));
  roosterComb.position.set(0, headY + 0.024 * S, headZ - 0.004 * S);
  rotorPivot.add(roosterComb);

  // Twin Crimson Wattles
  const wattleGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.45, scaleZ: 0.85, seed: 3 });
  for (const sgn of [-1, 1]) {
    const wat = makeMesh(`rooster_wattle_${sgn > 0 ? 'l' : 'r'}`, wattleGeo, matComb);
    wat.position.set(sgn * 0.013 * S, headY - 0.044 * S, headZ + 0.032 * S);
    rotorPivot.add(wat);
  }
  wattleGeo.dispose();

  // Sharp Sculpted Beak (+Z)
  const beakGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.012 * S, 0.032 * S], [0, 0.058 * S]], 10);
  const roosterBeak = markNamedPart(makeMesh('rooster_beak', beakGeo, matPatina));
  roosterBeak.rotation.x = Math.PI * 0.5 + 0.12;
  roosterBeak.position.set(0, headY - 0.006 * S, headZ + 0.042 * S);
  rotorPivot.add(roosterBeak);

  // Glossy Vinyl Eyes
  const rEye = 0.011 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  for (const sgn of [-1, 1]) {
    const eye = makeMesh(`rooster_eye_${sgn > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
    eye.position.set(sgn * 0.038 * S, headY + 0.008 * S, headZ + 0.022 * S);
    rotorPivot.add(eye);
  }
  eyeGeo.dispose();

  // Cascading Sickle Tail Plumes (-Z Fan)
  const tailSpecs = [
    { sx: 0,      hLift: 0.23 * S, reachZ: -0.29 * S, dropY: 0.06 * S, r0: 0.026 * S, mat: matMetal },
    { sx: 0.022,  hLift: 0.19 * S, reachZ: -0.26 * S, dropY: 0.03 * S, r0: 0.022 * S, mat: matPatina },
    { sx: -0.022, hLift: 0.19 * S, reachZ: -0.26 * S, dropY: 0.03 * S, r0: 0.022 * S, mat: matPatina },
    { sx: 0.038,  hLift: 0.13 * S, reachZ: -0.23 * S, dropY: -0.02 * S, r0: 0.018 * S, mat: matMetal },
    { sx: -0.038, hLift: 0.13 * S, reachZ: -0.23 * S, dropY: -0.02 * S, r0: 0.018 * S, mat: matMetal }
  ];
  for (const [ti, ts] of tailSpecs.entries()) {
    const pTail = [
      [ts.sx * 0.35 * S, L.roosterY + 0.02 * S, -0.095 * S],
      [ts.sx * 0.85 * S, L.roosterY + ts.hLift * 0.85, -0.175 * S],
      [ts.sx * 1.15 * S, L.roosterY + ts.hLift, ts.reachZ * 0.82],
      [ts.sx * 1.35 * S, L.roosterY + ts.dropY, ts.reachZ]
    ];
    const plumeGeo = makeTaperedTube(pTail, [ts.r0, ts.r0 * 1.15, ts.r0 * 0.72, 0.005 * S], 14, 8, {
      profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0]
    });
    const plume = makeMesh(`rooster_tail_plume_${ti + 1}`, plumeGeo, ts.mat);
    if (ti === 0) markNamedPart(plume);
    rotorPivot.add(plume);
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('roof_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_origin', rotorPivot, [0, L.roosterTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_weathervane_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_weathervane_rotor',
    type: 'box',
    parentNode: rotorPivot,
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