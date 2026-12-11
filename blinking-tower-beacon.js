// Asset: blinking_tower_beacon | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tapered lattice aviation/signal tower beacon with pulsing rotary Fresnel core, recessed control box, and optional solar array & guard cage.
// Rig: static_diorama + core_pivot (energy_core rotary beacon) | Align: bottom-only | 4-View Stylized Industrial Luminaire.

export const meta = {
  id: 'blinking_tower_beacon',
  name: 'Blinking Tower Beacon',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'beacon_signal', 'customizable_colorway'],
  sceneTags: ['lighting', 'beacon', 'tower', 'signal', 'warning', 'industrial', 'aviation', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex lightning rod or auxiliary sensor mount above the beacon weather cap',
    slot_1: 'Front service-box power conduit or telemetry module port',
    slot_2: 'Upper gallery side mount for auxiliary siren or wind sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aviation_red',
      options: ['aviation_red', 'hazard_amber', 'cyber_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.2,
      step: 0.2
    },
    hasSolarPanel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGuardCage: {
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
      label: 'Aviation Red Tower Beacon',
      values: { colorway: 'aviation_red', accentColor: '', towerHeight: 3.2, hasSolarPanel: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Beacon',
      values: { colorway: 'hazard_amber', accentColor: '', towerHeight: 2.4, hasSolarPanel: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Airfield Mast Beacon',
      values: { colorway: 'aviation_red', accentColor: '', towerHeight: 4.2, hasSolarPanel: true, hasGuardCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Cyber Signal Beacon',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', towerHeight: 3.4, hasSolarPanel: true, hasGuardCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Grid-Powered Hazard Beacon',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', towerHeight: 2.8, hasSolarPanel: false, hasGuardCage: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_floodlight_pole',
    'airfield_runway_marker',
    'emergency_siren_post',
    'solar_street_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aviation_red', 'hazard_amber', 'cyber_cyan'], 'aviation_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 2.4, 4.2, 3.2);
  const hasSolarPanel = options.hasSolarPanel !== undefined ? Boolean(options.hasSolarPanel) : true;
  const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towerHeight, hasSolarPanel, hasGuardCage, nightMode, scale: scaleVal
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
    aviation_red: {
      primary: '#C93B4B',
      bandAlt: '#EEF2F6',
      iron: '#3A414A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      concrete: '#7A828E',
      rubber: '#2B3038',
      glass: '#FF8A80',
      glow: '#FF3B30'
    },
    hazard_amber: {
      primary: '#E09F2D',
      bandAlt: '#383F48',
      iron: '#323840',
      steel: '#B0BCC8',
      brass: '#D4A24C',
      concrete: '#727A85',
      rubber: '#262B32',
      glass: '#FFD180',
      glow: '#FF9E2C'
    },
    cyber_cyan: {
      primary: '#3C5470',
      bandAlt: '#DCE5EE',
      iron: '#28303B',
      steel: '#A6B8CA',
      brass: '#78D5E3',
      concrete: '#5F6976',
      rubber: '#1F252D',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aviation_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = towerHeight * S;
  const plinthH = 0.24 * S;
  const basePlateH = 0.055 * S;
  const mastBotY = plinthH + basePlateH;
  const headTotalH = 0.68 * S;
  const galleryH = 0.065 * S;
  const mastTopY = Math.max(mastBotY + 1.15 * S, totalH - headTotalH);
  const mastH = mastTopY - mastBotY;
  const baseSpread = 0.34 * S;
  const topSpread = 0.16 * S;
  const rPlinthBot = 0.62 * S;
  const rPlinthTop = 0.54 * S;
  const basePlateW = 0.82 * S;
  const galleryY = mastTopY + galleryH * 0.5;
  const galleryW = 0.56 * S;
  const pedestalBotY = mastTopY + galleryH;
  const pedestalH = 0.17 * S;
  const domeBotY = pedestalBotY + pedestalH;
  const domeH = 0.34 * S;
  const rDome = 0.155 * S;
  const coreCenterY = domeBotY + domeH * 0.46;
  const capBotY = domeBotY + domeH - 0.012 * S;
  const capH = 0.075 * S;
  const finialH = 0.22 * S;
  const ctrlBoxY = mastBotY + mastH * 0.24;
  const solarY = mastBotY + mastH * 0.58;
  const L = strictLayout({
    S, totalH, plinthH, basePlateH, mastBotY, mastTopY, mastH,
    baseSpread, topSpread, rPlinthBot, rPlinthTop, basePlateW,
    galleryH, galleryY, galleryW, pedestalBotY, pedestalH,
    domeBotY, domeH, rDome, coreCenterY, capBotY, capH, finialH,
    ctrlBoxY, solarY, hasSolarPanel, hasGuardCage
  });

  const matConcrete = makeMat('mat_beacon_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPrimary = makeMat('mat_beacon_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36, microTexture: true, microKind: 'panel_lines'
  });
  const matBandAlt = makeMat('mat_beacon_band_alt', 'secondary_trim', {
    color: pal.bandAlt, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.30
  });
  const matIron = makeMat('mat_beacon_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_beacon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_beacon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_beacon_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 4, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 2.1 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 2.1,
    nightUseAccent: true, aoAxis: 'radial_y'
  });
  const matStatusLed = makeMat('mat_beacon_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.45
  });
  registerMaterialEffect(matCore, { pulseHz: 1.2, pulseAmpRange: [0.18, 2.2] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aviation_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beacon_concrete) matByName.mat_beacon_concrete.color.set(p.concrete);
    if (matByName.mat_beacon_primary) matByName.mat_beacon_primary.color.set(p.primary);
    if (matByName.mat_beacon_band_alt) matByName.mat_beacon_band_alt.color.set(p.bandAlt);
    if (matByName.mat_beacon_iron) matByName.mat_beacon_iron.color.set(p.iron);
    if (matByName.mat_beacon_steel) matByName.mat_beacon_steel.color.set(p.steel);
    if (matByName.mat_beacon_brass) matByName.mat_beacon_brass.color.set(p.brass);
    if (matByName.mat_beacon_rubber) matByName.mat_beacon_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.32);
      setNightEmissive(matByName.mat_beacon_core, gHex, 2.1);
    }
    if (matByName.mat_beacon_status_led) {
      setDayEmissive(matByName.mat_beacon_status_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_beacon_status_led, '#3FB950', 1.45);
    }
  });

  // 1. Stepped Concrete Plinth & Anchor Plate
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.62],
    [L.rPlinthTop, L.plinthH * 0.78],
    [L.rPlinthTop, L.plinthH * 0.94],
    [L.rPlinthTop * 0.94, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 32));
  const plinthMesh = markNamedPart(makeMesh('beacon_plinth', plinthGeo, matConcrete));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.basePlateW, L.basePlateH, L.basePlateW, 0.016 * S, 2, roleProfile.smoothness
  ));
  const basePlate = markNamedPart(makeMesh('beacon_base_plate', basePlateGeo, matIron));
  basePlate.position.set(0, L.plinthH + L.basePlateH * 0.5 - 0.006 * S, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.032 * S, 6);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`mast_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matSteel);
      shoe.position.set(sx * L.baseSpread, L.mastBotY + 0.024 * S, sz * L.baseSpread);
      animGroup.add(shoe);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.basePlateW * 0.42), L.mastBotY + 0.008 * S, sz * (L.basePlateW * 0.42));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  footShoeGeo.dispose();

  // 2. Tapered 4-Legged Lattice Mast (3 alternating color bays)
  const bayCount = 4;
  const evalSpreadAt = (t) => L.baseSpread + (L.topSpread - L.baseSpread) * t;
  const evalYAt = (t) => L.mastBotY + L.mastH * t;

  for (let b = 0; b < bayCount; b++) {
    const t0 = b / bayCount;
    const t1 = (b + 1) / bayCount;
    const y0 = evalYAt(t0);
    const y1 = evalYAt(t1);
    const sp0 = evalSpreadAt(t0);
    const sp1 = evalSpreadAt(t1);
    const legMat = b % 2 === 0 ? matPrimary : matBandAlt;
    const braceMat = b % 2 === 0 ? matBandAlt : matPrimary;
    const rLeg = (0.030 - 0.002 * b) * S;
    const rBrace = 0.014 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `mast_leg_b${b}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * sp0, y0, sz * sp0],
          [sx * sp1, y1, sz * sp1],
          rLeg, legMat, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }

    // Horizontal collar rails at top of bay (inset slightly below bay seam to avoid coplanar overlap)
    const railY = y1 - 0.014 * S;
    const spRail = evalSpreadAt(t1 - 0.014 * S / L.mastH);
    const corners = [
      [-spRail, railY, spRail],
      [spRail, railY, spRail],
      [spRail, railY, -spRail],
      [-spRail, railY, -spRail]
    ];
    for (let side = 0; side < 4; side++) {
      makeStrutBetween(
        `mast_rail_b${b}_s${side}`,
        corners[side],
        corners[(side + 1) % 4],
        0.016 * S, matIron, { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Diagonal cross-bracing on all 4 sides (alternating direction per bay, offset slightly in Y from rails)
    const by0 = y0 + 0.028 * S;
    const by1 = y1 - 0.036 * S;
    const bsp0 = evalSpreadAt((by0 - L.mastBotY) / L.mastH);
    const bsp1 = evalSpreadAt((by1 - L.mastBotY) / L.mastH);
    const flip = b % 2 === 0 ? 1 : -1;
    makeStrutBetween(`mast_diag_b${b}_f`, [-flip * bsp0, by0, bsp0], [flip * bsp1, by1, bsp1], rBrace, braceMat, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`mast_diag_b${b}_b`, [flip * bsp0, by0, -bsp0], [-flip * bsp1, by1, -bsp1], rBrace, braceMat, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`mast_diag_b${b}_l`, [bsp0, by0, -flip * bsp0], [bsp1, by1, flip * bsp1], rBrace, braceMat, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`mast_diag_b${b}_r`, [-bsp0, by0, flip * bsp0], [-bsp1, by1, -flip * bsp1], rBrace, braceMat, { embed: 0.018 * S, radialSeg: 6, parent: animGroup });
  }

  // Central Armored Power Conduit & Clamps
  makeStrutBetween(
    'tower_power_conduit',
    [0, L.mastBotY - 0.01 * S, -0.04 * S],
    [0, L.pedestalBotY + 0.03 * S, -0.02 * S],
    0.032 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  const clampGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 6, 12);
  for (let ci = 1; ci <= 3; ci++) {
    const cy = L.mastBotY + L.mastH * (ci * 0.25);
    const cz = -0.04 * S + 0.02 * S * (ci * 0.25);
    const clampRing = makeMesh(`conduit_clamp_${ci}`, clampGeo, matBrass);
    clampRing.rotation.x = Math.PI / 2;
    clampRing.position.set(0, cy, cz);
    animGroup.add(clampRing);
  }
  clampGeo.dispose();

  // 3. Front Recessed Control Box (+Z) & Rear Inverter Battery Pack (-Z)
  const ctrlT = (L.ctrlBoxY - L.mastBotY) / L.mastH;
  const ctrlSpread = evalSpreadAt(ctrlT);
  const ctrlW = 0.34 * S;
  const ctrlH = 0.40 * S;
  const ctrlD = 0.16 * S;
  const ctrlZ = ctrlSpread + ctrlD * 0.32;

  const ctrlBoxGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.028 * S, 0.032 * S, 0.012 * S, { face: '+z' });
  const ctrlBox = markNamedPart(makeMesh('beacon_control_box', ctrlBoxGeo, matIron));
  ctrlBox.position.set(0, L.ctrlBoxY, ctrlZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  // Brackets bridging control box into mast legs
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `ctrl_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * ctrlSpread, L.ctrlBoxY, ctrlSpread],
      [sx * (ctrlW * 0.38), L.ctrlBoxY, ctrlZ - ctrlD * 0.35],
      0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Status LED + Breaker Toggle on Control Box
  const ledGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const statusLed = makeMesh('control_status_led', ledGeo, matStatusLed, false);
  statusLed.position.set(ctrlW * 0.26, L.ctrlBoxY + ctrlH * 0.28, ctrlZ + ctrlD * 0.5 - 0.018 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.068 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const toggleSwitch = makeMesh('control_breaker_lever', toggleGeo, matBrass);
  toggleSwitch.position.set(-ctrlW * 0.24, L.ctrlBoxY + ctrlH * 0.24, ctrlZ + ctrlD * 0.5 - 0.010 * S);
  toggleSwitch.rotation.x = -0.35;
  animGroup.add(toggleSwitch);
  toggleGeo.dispose();

  const matCtrlDecal = makeCanvasDecal('mat_beacon_ctrl_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    // Hazard stripe header
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#1E242B';
    for (let x = -20; x < w; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 44);
      ctx2d.lineTo(x + 14, 44);
      ctx2d.lineTo(x + 28, 10);
      ctx2d.lineTo(x + 14, 10);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#8FA3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 54, w - 20, h - 68);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BEACON 01', w * 0.5, 96, w - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 132, w - 36);
    // Telemetry bars
    const bars = [0.75, 0.52, 0.88, 0.64];
    bars.forEach((v, i) => {
      const bx = 28 + i * 52;
      ctx2d.fillStyle = '#313B47';
      ctx2d.fillRect(bx, 154, 36, 66);
      ctx2d.fillStyle = i === 2 ? '#FF9E2C' : '#3FB950';
      const bh = Math.round(58 * v);
      ctx2d.fillRect(bx + 4, 216 - bh, 28, bh);
    });
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12, transparent: false });
  mountSurfaceDecal('control_box_panel_decal', ctrlBox, matCtrlDecal, [ctrlW * 0.72, ctrlH * 0.60], {
    face: '+z',
    offsetUV: [0, -0.045 * S],
    insideRecess: true,
    recessDepth: 0.032 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Power Inverter / Battery Pack (-Z for back_34 richness)
  const battW = 0.30 * S;
  const battH = 0.34 * S;
  const battD = 0.15 * S;
  const battZ = -(ctrlSpread + battD * 0.30);
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(battW, battH, battD, 0.018 * S, 2, roleProfile.smoothness));
  const battPack = markNamedPart(makeMesh('beacon_battery_pack', battGeo, matIron));
  battPack.position.set(0, L.ctrlBoxY - 0.02 * S, battZ);
  animGroup.add(battPack);
  battGeo.dispose();

  const finGeo = makeRoundedBox(battW * 0.82, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (let fi = -2; fi <= 2; fi++) {
    const fin = makeMesh(`battery_fin_${fi + 3}`, finGeo, matSteel);
    fin.position.set(0, L.ctrlBoxY - 0.02 * S + fi * 0.046 * S, battZ - battD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 4. Optional Asymmetric Side Solar Panel Array (+X)
  if (L.hasSolarPanel) {
    const solT = (L.solarY - L.mastBotY) / L.mastH;
    const solSpread = evalSpreadAt(solT);
    const panelW = 0.52 * S;
    const panelH = 0.36 * S;
    const panelD = 0.042 * S;
    const armOutX = solSpread + 0.30 * S;

    makeStrutBetween('solar_arm_upper', [solSpread, L.solarY + 0.08 * S, 0], [armOutX, L.solarY + 0.05 * S, 0], 0.020 * S, matIron, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('solar_arm_brace', [solSpread, L.solarY - 0.22 * S, 0], [armOutX - 0.04 * S, L.solarY + 0.01 * S, 0], 0.016 * S, matSteel, { embed: 0.020 * S, radialSeg: 6, parent: animGroup });

    const solarPivotGroup = markNamedPart(makeMesh(
      'solar_panel_frame',
      makeRecessedPanel(panelW, panelH, panelD, 0.024 * S, 0.014 * S, 0.008 * S, { face: '+z' }),
      matSteel
    ));
    solarPivotGroup.position.set(armOutX + 0.14 * S, L.solarY + 0.06 * S, 0.02 * S);
    solarPivotGroup.rotation.set(-0.48, 0.26, 0);
    animGroup.add(solarPivotGroup);

    const matSolarDecal = makeCanvasDecal('mat_solar_cells_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#14294A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6AA8E8';
      ctx2d.lineWidth = 3;
      const cols = 4;
      const rows = 3;
      for (let c = 1; c < cols; c++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / cols) * c, 4);
        ctx2d.lineTo((w / cols) * c, h - 4);
        ctx2d.stroke();
      }
      for (let r = 1; r < rows; r++) {
        ctx2d.beginPath();
        ctx2d.moveTo(4, (h / rows) * r);
        ctx2d.lineTo(w - 4, (h / rows) * r);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#B8C4D0';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 256, height: 192, roughness: 0.20, metalness: 0.35, transparent: false });
    mountSurfaceDecal('solar_cell_surface', solarPivotGroup, matSolarDecal, [panelW * 0.88, panelH * 0.86], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.004 * S,
      parent: solarPivotGroup
    });

    const cableGeo = makeTaperedTube([
      [armOutX + 0.06 * S, L.solarY + 0.02 * S, -0.02 * S],
      [solSpread + 0.14 * S, L.solarY - 0.12 * S, -0.06 * S],
      [0.02 * S, L.solarY - 0.18 * S, -0.03 * S]
    ], 0.012 * S, 12, 6);
    animGroup.add(makeMesh('solar_feeder_cable', cableGeo, matRubber));
    cableGeo.dispose();
  }

  // 5. Upper Gallery Platform, Guardrails & Beacon Heatsink Pedestal
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW, L.galleryH, L.galleryW, 0.016 * S, 2, roleProfile.smoothness));
  const deckMesh = markNamedPart(makeMesh('beacon_gallery_deck', deckGeo, matIron));
  deckMesh.position.set(0, L.galleryY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Safety Guardrail Posts & Top Rail (stepped cleanly inside deck outer edge)
  const railInset = L.galleryW * 0.44;
  const railPostH = 0.20 * S;
  const railTopY = L.pedestalBotY + railPostH;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `gallery_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * railInset, L.pedestalBotY - 0.01 * S, sz * railInset],
        [sx * railInset, railTopY, sz * railInset],
        0.013 * S, matBrass, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  const railPts = [
    [-railInset, railTopY - 0.014 * S, railInset],
    [railInset, railTopY - 0.014 * S, railInset],
    [railInset, railTopY - 0.014 * S, -railInset],
    [-railInset, railTopY - 0.014 * S, -railInset]
  ];
  for (let s = 0; s < 4; s++) {
    makeStrutBetween(`gallery_rail_${s}`, railPts[s], railPts[(s + 1) % 4], 0.012 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
  }

  // Turned Heatsink Pedestal + Rubber Gasket Seat
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.21 * S, L.pedestalH * 0.25],
    [0.185 * S, L.pedestalH * 0.32],
    [0.205 * S, L.pedestalH * 0.46],
    [0.175 * S, L.pedestalH * 0.58],
    [0.195 * S, L.pedestalH * 0.72],
    [0.172 * S, L.pedestalH * 0.88],
    [0.168 * S, L.pedestalH],
    [0, L.pedestalH]
  ], lodSeg(18, 12), null, 34));
  const pedMesh = markNamedPart(makeMesh('beacon_heatsink_pedestal', pedGeo, matSteel));
  pedMesh.position.set(0, L.pedestalBotY - 0.008 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rDome + 0.004 * S, 0.018 * S, 8, lodSeg(18, 12));
  const gasket = makeMesh('beacon_dome_gasket', gasketGeo, matRubber);
  gasket.rotation.x = Math.PI / 2;
  gasket.position.set(0, L.domeBotY, 0);
  animGroup.add(gasket);
  gasketGeo.dispose();

  // 6. Rotary Blinking Beacon Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'y' }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -0.10 * S],
    [0.055 * S, -0.095 * S],
    [0.088 * S, -0.045 * S],
    [0.096 * S, 0.0],
    [0.082 * S, 0.055 * S],
    [0.045 * S, 0.092 * S],
    [0, 0.102 * S]
  ], lodSeg(16, 10), null, 28);
  const bulbMesh = markNamedPart(makeMesh('beacon_emitter_core', bulbGeo, matCore, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // Twin opposing parabolic reflector cups on core_pivot so rotation reads clearly
  const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.032 * S, 0.010 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const cup = makeMesh(`beacon_reflector_${sz > 0 ? 'f' : 'b'}`, cupGeo, matSteel);
    cup.position.set(0, 0, sz * 0.098 * S);
    corePivot.add(cup);
  }
  cupGeo.dispose();

  const coreCollarGeo = new THREE.CylinderGeometry(0.052 * S, 0.068 * S, 0.09 * S, 10);
  const coreCollar = makeMesh('beacon_core_stem', coreCollarGeo, matBrass);
  coreCollar.position.set(0, -0.11 * S, 0);
  corePivot.add(coreCollar);
  coreCollarGeo.dispose();

  // 7. Fresnel Glass Dome & Top Weather Cap
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome, 0],
    [L.rDome * 1.02, L.domeH * 0.25],
    [L.rDome * 0.99, L.domeH * 0.52],
    [L.rDome * 0.96, L.domeH * 0.78],
    [L.rDome * 0.80, L.domeH * 0.94],
    [0, L.domeH]
  ], lodSeg(20, 12), null, 36);
  const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.domeBotY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDome * 1.04, 0],
    [L.rDome * 1.04, L.capH * 0.32],
    [L.rDome * 0.78, L.capH * 0.78],
    [0.038 * S, L.capH],
    [0, L.capH]
  ], lodSeg(18, 12), null, 32));
  const capMesh = markNamedPart(makeMesh('beacon_weather_cap', capGeo, matPrimary));
  capMesh.position.set(0, L.capBotY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Optional Protective Wire Guard Cage & Lightning Finial
  if (L.hasGuardCage) {
    const rCage = L.rDome + 0.026 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribGeo = makeTaperedTube([
        [cx * rCage, L.domeBotY - 0.01 * S, cz * rCage],
        [cx * (rCage + 0.012 * S), L.domeBotY + L.domeH * 0.5, cz * (rCage + 0.012 * S)],
        [cx * (L.rDome * 0.92), L.capBotY + L.capH * 0.25, cz * (L.rDome * 0.92)]
      ], 0.011 * S, 10, 6);
      animGroup.add(makeMesh(`beacon_guard_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();
    }
    const guardRingGeo = new THREE.TorusGeometry(rCage + 0.010 * S, 0.010 * S, 6, lodSeg(18, 12));
    const guardRing = makeMesh('beacon_guard_ring', guardRingGeo, matIron);
    guardRing.rotation.x = Math.PI / 2;
    guardRing.position.set(0, L.domeBotY + L.domeH * 0.5, 0);
    animGroup.add(guardRing);
    guardRingGeo.dispose();

    const rodGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.014 * S, L.finialH * 0.25],
      [0.008 * S, L.finialH * 0.85],
      [0, L.finialH]
    ], 8);
    const finial = markNamedPart(makeMesh('beacon_lightning_rod', rodGeo, matBrass));
    finial.position.set(0, L.capBotY + L.capH - 0.010 * S, 0);
    animGroup.add(finial);
    rodGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  const apexY = L.capBotY + L.capH + (L.hasGuardCage ? L.finialH : 0);
  addSocket('top_stack', animGroup, [0, apexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.ctrlBoxY - ctrlH * 0.5, ctrlZ], [0, 0, 0], {
    accepts: ['pipe_port', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.galleryW * 0.5, L.galleryY + 0.04 * S, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, basePlate], {
    name: 'col_tower_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([deckMesh, pedMesh, domeMesh, capMesh, ctrlBox, battPack], {
    name: 'col_tower_mast_head',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}