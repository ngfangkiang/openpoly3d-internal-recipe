// Asset: meat_cleaver_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Slanted magnetic butcher easel holding graduated forged-steel meat cleavers
// with full-tang brass-riveted handles, optional honing steel & dual-grit whetstone.

export const meta = {
  id: 'meat_cleaver_set',
  name: 'Artisan Meat Cleaver Set',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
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
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'butcher', 'cleaver', 'knife_set', 'culinary', 'food_prep', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or placing the meat cleaver set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'damascus_ebony', 'copper_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.04
    },
    cleaverCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasHoningKit: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Suite',
      values: { colorway: 'artisan_walnut', accentColor: '', blockWidth: 0.36, cleaverCount: 3, hasHoningKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin Cleavers',
      values: { colorway: 'copper_maple', accentColor: '', blockWidth: 0.28, cleaverCount: 2, hasHoningKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Damascus Butcher Set',
      values: { colorway: 'damascus_ebony', accentColor: '', blockWidth: 0.44, cleaverCount: 3, hasHoningKit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Counter Glow',
      values: { colorway: 'damascus_ebony', accentColor: '#FF9E2C', blockWidth: 0.40, cleaverCount: 3, hasHoningKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Maple Display Rack Only',
      values: { colorway: 'copper_maple', accentColor: '#D4A24C', blockWidth: 0.32, cleaverCount: 3, hasHoningKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'end_grain_butcher_block',
    'cast_iron_skillet_set',
    'spice_jar_carousel',
    'ceramic_ramen_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'damascus_ebony', 'copper_maple'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.28, 0.44, 0.36);
  const cleaverCount = clampInt(options.cleaverCount, 2, 3, 3);
  const hasHoningKit = options.hasHoningKit !== undefined ? Boolean(options.hasHoningKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, cleaverCount, hasHoningKit, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: {
      wood: '#7A4E2D',
      handle: '#4E2F1A',
      steel: '#C4CFD9',
      spine: '#48505B',
      hardware: '#D4A24C',
      rubber: '#2B3038',
      stoneCoarse: '#58616D',
      stoneFine: '#E6DCCB',
      leather: '#6B3E26',
      glow: '#FF9E2C'
    },
    damascus_ebony: {
      wood: '#3E332C',
      handle: '#26211F',
      steel: '#B6C2CE',
      spine: '#333A44',
      hardware: '#B89B5E',
      rubber: '#1F2329',
      stoneCoarse: '#4A525E',
      stoneFine: '#D8D4CC',
      leather: '#4B2E1E',
      glow: '#00E5FF'
    },
    copper_maple: {
      wood: '#B48352',
      handle: '#6E4226',
      steel: '#CFD9E2',
      spine: '#545C66',
      hardware: '#C97A4B',
      rubber: '#343A42',
      stoneCoarse: '#636B75',
      stoneFine: '#EFE6D5',
      leather: '#7D4B2A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const hardwareHex = resolveHex(accentColor, pal.hardware);
  const glowHex = resolveHex(accentColor, pal.glow);

  const easelW = blockWidth * S;
  const easelH = 0.255 * S;
  const easelD = 0.032 * S;
  const easelTilt = 0.25;
  const kitWingW = hasHoningKit ? 0.135 * S : 0;
  const plinthW = easelW + 0.044 * S + kitWingW;
  const plinthH = 0.038 * S;
  const plinthD = 0.245 * S;
  const footH = 0.016 * S;
  const plinthTopY = footH + plinthH;
  const easelX = hasHoningKit ? -kitWingW * 0.5 : 0;
  const easelZ = 0.012 * S;
  const magD = 0.014 * S;
  const ledgeD = 0.032 * S;
  const ledgeH = 0.020 * S;
  const kitCenterX = easelX + easelW * 0.5 + 0.022 * S + (hasHoningKit ? (kitWingW - 0.022 * S) * 0.5 : 0);

  const L = strictLayout({
    S,
    easelW,
    easelH,
    easelD,
    easelTilt,
    kitWingW,
    plinthW,
    plinthH,
    plinthD,
    footH,
    plinthTopY,
    easelX,
    easelZ,
    magD,
    ledgeD,
    ledgeH,
    kitCenterX,
    cleaverCount,
    hasHoningKit
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.handle, roughness: 0.66, metalness: 0.03
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSpine = makeMat('mat_blade_spine', 'metal_hardware', {
    color: pal.spine, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: hardwareHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStoneCoarse = makeMat('mat_whetstone_coarse', 'stone_mineral', {
    color: pal.stoneCoarse, roughness: 0.90, metalness: 0.02
  });
  const matStoneFine = makeMat('mat_whetstone_fine', 'stone_mineral', {
    color: pal.stoneFine, roughness: 0.82, metalness: 0.02
  });
  const matLeather = makeMat('mat_leather_lanyard', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matLed = makeMat('mat_counter_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const hwHex = rHex(applied.accentColor, p.hardware);
    const glHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_blade_spine) matByName.mat_blade_spine.color.set(p.spine);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(hwHex);
    if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
    if (matByName.mat_whetstone_coarse) matByName.mat_whetstone_coarse.color.set(p.stoneCoarse);
    if (matByName.mat_whetstone_fine) matByName.mat_whetstone_fine.color.set(p.stoneFine);
    if (matByName.mat_leather_lanyard) matByName.mat_leather_lanyard.color.set(p.leather);
    if (matByName.mat_counter_led) {
      matByName.mat_counter_led.color.set(glHex);
      setDayEmissive(matByName.mat_counter_led, glHex, 0.10);
      setNightEmissive(matByName.mat_counter_led, glHex, 1.35);
    }
  });

  // 1. Primary Plinth & Non-Slip Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.010 * S, 2, 2.3, 0.97);
  const plinthMesh = markNamedPart(makeMesh('butcher_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.018 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 1.08, L.footH * 0.65],
    [rFoot * 0.92, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.032 * S),
        0,
        sz * (L.plinthD * 0.5 - 0.032 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ledGeo = makeRoundedBox(L.plinthW * 0.72, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('plinth_led_accent', ledGeo, matLed, false));
  ledStrip.position.set(0, L.footH + 0.005 * S, L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_butcher_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3D28C';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGED BUTCHER SET', w * 0.5, h * 0.52, w - 44);
  }, { width: 384, height: 96, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.155 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [L.easelX, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Slanted Magnetic Butcher Easel & Rear Buttress Struts
  const easelGroup = markNamedPart(makeGroup('magnetic_easel_group'));
  easelGroup.position.set(L.easelX, L.plinthTopY, L.easelZ);
  easelGroup.rotation.x = -L.easelTilt;
  animGroup.add(easelGroup);

  const boardGeo = makeRoundedBox(L.easelW, L.easelH + 0.012 * S, L.easelD, 0.009 * S, 2, 2.35, 0.96);
  const boardMesh = markNamedPart(makeMesh('easel_wood_board', boardGeo, matWood));
  boardMesh.position.set(0, L.easelH * 0.5 - 0.006 * S, 0);
  easelGroup.add(boardMesh);
  boardGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.easelW - 0.012 * S, L.ledgeH, L.ledgeD, 0.005 * S, 1, 2.5));
  const ledgeMesh = markNamedPart(makeMesh('easel_blade_ledge', ledgeGeo, matHandle));
  ledgeMesh.position.set(0, L.ledgeH * 0.5 + 0.004 * S, L.easelD * 0.5 + L.ledgeD * 0.5 - 0.006 * S);
  easelGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const magBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.easelW - 0.024 * S, 0.032 * S, L.magD, 0.004 * S, 1, 2.6));
  const magBar = markNamedPart(makeMesh('easel_magnetic_rail', magBarGeo, matHardware));
  magBar.position.set(0, L.easelH * 0.56, L.easelD * 0.5 + L.magD * 0.5 - 0.004 * S);
  easelGroup.add(magBar);
  magBarGeo.dispose();

  const magCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.038 * S, L.magD + 0.004 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`easel_mag_cap_${sx > 0 ? 'l' : 'r'}`, magCapGeo, matSpine);
    cap.position.set(sx * (L.easelW * 0.5 - 0.012 * S), L.easelH * 0.56, L.easelD * 0.5 + L.magD * 0.5 - 0.003 * S);
    easelGroup.add(cap);
  }
  magCapGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.easelW * 0.62, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('easel_rear_brace_plate', rearPlateGeo, matHardware);
  rearPlate.position.set(0, L.easelH * 0.64, -L.easelD * 0.5 - 0.002 * S);
  easelGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rBackRivet = 0.0055 * S;
  const backRivetGeo = new THREE.SphereGeometry(rBackRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`easel_rear_rivet_${sx > 0 ? 'l' : 'r'}`, backRivetGeo, matSpine);
    rv.position.set(sx * L.easelW * 0.24, L.easelH * 0.64, -L.easelD * 0.5 - 0.007 * S);
    easelGroup.add(rv);
  }
  backRivetGeo.dispose();

  // Rear A-frame struts bridged directly in animGroup space for exact plinth contact
  const strutAnchorYLocal = L.easelH * 0.64;
  const strutAnchorZLocal = -L.easelD * 0.5;
  const cosT = Math.cos(L.easelTilt);
  const sinT = Math.sin(L.easelTilt);
  const strutTopY = L.plinthTopY + strutAnchorYLocal * cosT + strutAnchorZLocal * sinT;
  const strutTopZ = L.easelZ - strutAnchorYLocal * sinT + strutAnchorZLocal * cosT;
  const strutBotZ = -L.plinthD * 0.5 + 0.036 * S;
  const strutSpanX = L.easelW * 0.28;

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `easel_rear_strut_${sx > 0 ? 'l' : 'r'}`,
      [L.easelX + sx * strutSpanX, strutTopY, strutTopZ],
      [L.easelX + sx * strutSpanX, L.plinthTopY, strutBotZ],
      [0.010 * S, 0.012 * S],
      matHandle,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'easel_rear_crossbar',
    [L.easelX - strutSpanX, (strutTopY + L.plinthTopY) * 0.5, (strutTopZ + strutBotZ) * 0.5],
    [L.easelX + strutSpanX, (strutTopY + L.plinthTopY) * 0.5, (strutTopZ + strutBotZ) * 0.5],
    0.008 * S,
    matHardware,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Hero Graduated Meat Cleavers (Blade-Down on Catch Ledge + Magnetic Rail)
  const buildCleaver = (cfg) => {
    const cGroup = markNamedPart(makeGroup(`cleaver_${cfg.id}_group`));
    const bladeThick = cfg.bladeThick;
    const bladeZ = L.easelD * 0.5 + L.magD - 0.002 * S + bladeThick * 0.5;
    const bladeBotY = L.ledgeH + 0.002 * S;
    cGroup.position.set(cfg.x, bladeBotY, bladeZ);
    easelGroup.add(cGroup);

    const bw = cfg.bladeW;
    const bh = cfg.bladeH;
    const rHole = cfg.rHole;
    const holeX = -bw * 0.26;
    const holeY = bh * 0.16;
    const holePts = [];
    const holeSegs = 12;
    for (let i = 0; i < holeSegs; i++) {
      const a = -(i / holeSegs) * Math.PI * 2;
      holePts.push([holeX + Math.cos(a) * rHole, holeY + Math.sin(a) * rHole]);
    }

    // Rectangular butcher blade with curved chopping belly (left edge -X) and straight spine (+X)
    const bladePts = [
      [-bw * 0.44, 0],
      [bw * 0.48, 0.006 * S],
      [bw * 0.50, bh * 0.96],
      [bw * 0.24, bh],
      [-bw * 0.48, bh * 0.94],
      [-bw * 0.52, bh * 0.48]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, bladeThick, 0.0018 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      cornerSegments: 2,
      bevelSegments: 1,
      holes: [holePts]
    }));
    const bladeMesh = markNamedPart(makeMesh(`cleaver_${cfg.id}_blade`, bladeGeo, matSteel));
    cGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Forged dark spine collar wrapping the straight back edge (+X) cleanly proud of blade faces
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.012 * S, bh * 0.88, bladeThick + 0.005 * S, 0.0025 * S, 1, 2.4
    ));
    const spineMesh = makeMesh(`cleaver_${cfg.id}_spine`, spineGeo, matSpine);
    spineMesh.position.set(bw * 0.46, bh * 0.50, 0);
    cGroup.add(spineMesh);
    spineGeo.dispose();

    // Brass bolster collar where blade meets handle
    const handleX = bw * 0.18;
    const bolsterH = 0.022 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      cfg.handleW + 0.006 * S, bolsterH, cfg.handleD + 0.005 * S, 0.005 * S, 1, 2.5
    ));
    const bolster = makeMesh(`cleaver_${cfg.id}_bolster`, bolsterGeo, matHardware);
    bolster.position.set(handleX, bh + bolsterH * 0.35, 0.002 * S);
    cGroup.add(bolster);
    bolsterGeo.dispose();

    // Full-tang contoured handle (classic riveted scales vs round Chinese barrel grip)
    const handleBaseY = bh + bolsterH * 0.72;
    if (cfg.roundHandle) {
      const rGrip = cfg.handleW * 0.52;
      const gripGeo = makeLatheProfile([
        [0, 0],
        [rGrip * 0.88, 0],
        [rGrip * 1.04, cfg.handleLen * 0.52],
        [rGrip * 0.96, cfg.handleLen],
        [0, cfg.handleLen]
      ], 14);
      const gripMesh = markNamedPart(makeMesh(`cleaver_${cfg.id}_handle`, gripGeo, matHandle));
      gripMesh.position.set(handleX, handleBaseY, 0.002 * S);
      cGroup.add(gripMesh);
      gripGeo.dispose();

      const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rGrip * 0.98, 0],
        [rGrip * 0.84, 0.014 * S],
        [0, 0.016 * S]
      ], 12));
      const pommel = makeMesh(`cleaver_${cfg.id}_pommel`, pommelGeo, matHardware);
      pommel.position.set(handleX, handleBaseY + cfg.handleLen - 0.002 * S, 0.002 * S);
      cGroup.add(pommel);
      pommelGeo.dispose();
    } else {
      const gripGeo = makeRoundedBox(cfg.handleW, cfg.handleLen, cfg.handleD, 0.008 * S, 2, 2.4, 1.06);
      const gripMesh = markNamedPart(makeMesh(`cleaver_${cfg.id}_handle`, gripGeo, matHandle));
      gripMesh.position.set(handleX, handleBaseY + cfg.handleLen * 0.5, 0.002 * S);
      cGroup.add(gripMesh);
      gripGeo.dispose();

      const rRivet = 0.0048 * S;
      const rivetGeo = new THREE.CylinderGeometry(rRivet, rRivet, cfg.handleD + 0.007 * S, 8);
      for (let ri = 0; ri < cfg.rivetCount; ri++) {
        const frac = (ri + 1) / (cfg.rivetCount + 1);
        const rv = makeMesh(`cleaver_${cfg.id}_rivet_${ri + 1}`, rivetGeo, matHardware);
        rv.rotation.x = Math.PI * 0.5;
        rv.position.set(handleX, handleBaseY + cfg.handleLen * frac, 0.002 * S);
        cGroup.add(rv);
      }
      rivetGeo.dispose();

      const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        cfg.handleW * 1.04, 0.012 * S, cfg.handleD * 1.02, 0.004 * S, 1, 2.5
      ));
      const butt = makeMesh(`cleaver_${cfg.id}_pommel`, buttGeo, matHardware);
      butt.position.set(handleX, handleBaseY + cfg.handleLen + 0.002 * S, 0.002 * S);
      cGroup.add(butt);
      buttGeo.dispose();
    }

    if (cfg.hasLanyard) {
      const loopPts = [
        [handleX, handleBaseY + cfg.handleLen + 0.004 * S, 0.002 * S],
        [handleX + 0.016 * S, handleBaseY + cfg.handleLen + 0.024 * S, 0.010 * S],
        [handleX + 0.004 * S, handleBaseY + cfg.handleLen + 0.036 * S, 0.004 * S],
        [handleX - 0.014 * S, handleBaseY + cfg.handleLen + 0.022 * S, -0.004 * S],
        [handleX, handleBaseY + cfg.handleLen + 0.004 * S, 0.002 * S]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.0038 * S, 12, 6, { profile: 'strap', closed: true });
      const loopMesh = makeMesh(`cleaver_${cfg.id}_lanyard`, loopGeo, matLeather);
      cGroup.add(loopMesh);
      loopGeo.dispose();
    }
  };

  const cleaverSpecs = cleaverCount === 2
    ? [
        {
          id: 'heavy_bone',
          x: -L.easelW * 0.24,
          bladeW: Math.min(0.096 * S, L.easelW * 0.36),
          bladeH: 0.205 * S,
          bladeThick: 0.0075 * S,
          rHole: 0.0095 * S,
          handleW: 0.034 * S,
          handleD: 0.024 * S,
          handleLen: 0.125 * S,
          rivetCount: 3,
          roundHandle: false,
          hasLanyard: false
        },
        {
          id: 'chef_slicer',
          x: L.easelW * 0.24,
          bladeW: Math.min(0.084 * S, L.easelW * 0.32),
          bladeH: 0.192 * S,
          bladeThick: 0.0055 * S,
          rHole: 0.0082 * S,
          handleW: 0.030 * S,
          handleD: 0.022 * S,
          handleLen: 0.118 * S,
          rivetCount: 2,
          roundHandle: true,
          hasLanyard: false
        }
      ]
    : [
        {
          id: 'heavy_bone',
          x: -L.easelW * 0.31,
          bladeW: Math.min(0.092 * S, L.easelW * 0.265),
          bladeH: 0.205 * S,
          bladeThick: 0.0075 * S,
          rHole: 0.0092 * S,
          handleW: 0.032 * S,
          handleD: 0.024 * S,
          handleLen: 0.124 * S,
          rivetCount: 3,
          roundHandle: false,
          hasLanyard: false
        },
        {
          id: 'chef_slicer',
          x: 0.002 * S,
          bladeW: Math.min(0.082 * S, L.easelW * 0.24),
          bladeH: 0.190 * S,
          bladeThick: 0.0055 * S,
          rHole: 0.0080 * S,
          handleW: 0.029 * S,
          handleD: 0.022 * S,
          handleLen: 0.116 * S,
          rivetCount: 2,
          roundHandle: true,
          hasLanyard: false
        },
        {
          id: 'utility_mini',
          x: L.easelW * 0.31,
          bladeW: Math.min(0.068 * S, L.easelW * 0.205),
          bladeH: 0.152 * S,
          bladeThick: 0.0055 * S,
          rHole: 0.0072 * S,
          handleW: 0.026 * S,
          handleD: 0.020 * S,
          handleLen: 0.102 * S,
          rivetCount: 2,
          roundHandle: false,
          hasLanyard: true
        }
      ];

  for (const spec of cleaverSpecs) {
    buildCleaver(spec);
  }

  // 4. Optional Honing Kit (Dual-Grit Whetstone + Upright Honing Steel Rod)
  if (L.hasHoningKit) {
    const stoneW = 0.072 * S;
    const stoneD = 0.145 * S;
    const holderH = 0.016 * S;
    const coarseH = 0.015 * S;
    const fineH = 0.013 * S;
    const stoneX = L.kitCenterX;
    const stoneZ = 0.028 * S;

    const holderGeo = makeRoundedBox(stoneW + 0.014 * S, holderH, stoneD + 0.014 * S, 0.005 * S, 1, 2.4);
    const holderMesh = markNamedPart(makeMesh('whetstone_rubber_base', holderGeo, matRubber));
    holderMesh.position.set(stoneX, L.plinthTopY + holderH * 0.5 - 0.004 * S, stoneZ);
    animGroup.add(holderMesh);
    holderGeo.dispose();

    const coarseGeo = makeRoundedBox(stoneW, coarseH, stoneD, 0.004 * S, 1, 2.8);
    const coarseMesh = markNamedPart(makeMesh('whetstone_coarse_layer', coarseGeo, matStoneCoarse));
    coarseMesh.position.set(stoneX, L.plinthTopY + holderH + coarseH * 0.5 - 0.005 * S, stoneZ);
    animGroup.add(coarseMesh);
    coarseGeo.dispose();

    const fineGeo = makeRoundedBox(stoneW - 0.006 * S, fineH, stoneD - 0.006 * S, 0.004 * S, 1, 2.8);
    const fineMesh = markNamedPart(makeMesh('whetstone_fine_layer', fineGeo, matStoneFine));
    fineMesh.position.set(stoneX, L.plinthTopY + holderH + coarseH + fineH * 0.5 - 0.006 * S, stoneZ);
    animGroup.add(fineMesh);
    fineGeo.dispose();

    // Vertical Honing Steel Rod seated in brass plinth socket behind the whetstone
    const rodX = L.kitCenterX;
    const rodZ = -0.078 * S;
    const rSocket = 0.018 * S;
    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rSocket * 1.15, 0],
      [rSocket * 0.92, 0.024 * S],
      [0, 0.024 * S]
    ], 12));
    const rodSocket = makeMesh('honing_steel_socket', socketGeo, matHardware);
    rodSocket.position.set(rodX, L.plinthTopY - 0.005 * S, rodZ);
    animGroup.add(rodSocket);
    socketGeo.dispose();

    const rRod = 0.0068 * S;
    const rodLen = 0.195 * S;
    const rodGeo = makeLatheProfile([
      [0, 0],
      [rRod * 0.85, 0],
      [rRod, rodLen * 0.12],
      [rRod, rodLen],
      [0, rodLen]
    ], 10);
    const rodMesh = markNamedPart(makeMesh('honing_steel_rod', rodGeo, matSpine));
    rodMesh.position.set(rodX, L.plinthTopY + 0.014 * S, rodZ);
    animGroup.add(rodMesh);
    rodGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.020 * S, 0],
      [0.022 * S, 0.008 * S],
      [0.014 * S, 0.016 * S],
      [0, 0.016 * S]
    ], 12));
    const rodGuard = makeMesh('honing_steel_guard', guardGeo, matHardware);
    rodGuard.position.set(rodX, L.plinthTopY + 0.014 * S + rodLen - 0.004 * S, rodZ);
    animGroup.add(rodGuard);
    guardGeo.dispose();

    const hLen = 0.095 * S;
    const rHoningGrip = 0.014 * S;
    const honingGripGeo = makeLatheProfile([
      [0, 0],
      [rHoningGrip * 0.86, 0],
      [rHoningGrip * 1.12, hLen * 0.48],
      [rHoningGrip * 0.94, hLen],
      [0, hLen]
    ], 12);
    const honingGrip = markNamedPart(makeMesh('honing_steel_handle', honingGripGeo, matHandle));
    honingGrip.position.set(rodX, L.plinthTopY + 0.014 * S + rodLen + 0.010 * S, rodZ);
    animGroup.add(honingGrip);
    honingGripGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14);
    const honingRing = makeMesh('honing_steel_ring', ringGeo, matHardware);
    honingRing.position.set(rodX, L.plinthTopY + 0.014 * S + rodLen + 0.010 * S + hLen + 0.008 * S, rodZ);
    animGroup.add(honingRing);
    ringGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.plinthTopY + L.easelH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_meat_cleaver_set',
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