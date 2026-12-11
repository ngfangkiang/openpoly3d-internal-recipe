// Asset: green_neon_cactus | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tabletop vinyl-chibi green neon saguaro cactus lamp with ceramic planter base, brass standoffs & night glow.
// Supports colorway, accentColor, cactusHeight, armStyle, hasBlossom, nightMode, and scale.

export const meta = {
  id: 'green_neon_cactus',
  name: 'Green Neon Cactus Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['neon', 'cactus', 'lamp', 'lighting', 'green', 'decor', 'synthwave', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the neon cactus for small status VFX or crown charms',
    slot_1: 'Front pebble-bed tray slot for tiny trinkets or decorative pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_terracotta',
      options: ['emerald_terracotta', 'cyber_obsidian', 'pastel_mint_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cactusHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.48,
      max: 0.95,
      step: 0.05
    },
    armStyle: {
      type: 'select',
      group: 'structure',
      default: 'asymmetric_saguaro',
      options: ['asymmetric_saguaro', 'twin_arms', 'single_sprout']
    },
    hasBlossom: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Emerald Neon',
      values: { colorway: 'emerald_terracotta', accentColor: '', cactusHeight: 0.68, armStyle: 'asymmetric_saguaro', hasBlossom: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Mint Sprout Lamp',
      values: { colorway: 'pastel_mint_ceramic', accentColor: '', cactusHeight: 0.48, armStyle: 'single_sprout', hasBlossom: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Twin Neon',
      values: { colorway: 'cyber_obsidian', accentColor: '#FF9E2C', cactusHeight: 0.95, armStyle: 'twin_arms', hasBlossom: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Midnight Synthwave Glow',
      values: { colorway: 'cyber_obsidian', accentColor: '#FF3B6B', cactusHeight: 0.72, armStyle: 'asymmetric_saguaro', hasBlossom: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Twin Cyan Blossomless',
      values: { colorway: 'emerald_terracotta', accentColor: '#00E5FF', cactusHeight: 0.80, armStyle: 'twin_arms', hasBlossom: false, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_neon_flamingo_lamp',
    'desk_lava_lamp',
    'terracotta_succulent_pot',
    'cyber_neon_wall_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_terracotta', 'cyber_obsidian', 'pastel_mint_ceramic'], 'emerald_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cactusHeight = clamp(options.cactusHeight, 0.48, 0.95, 0.68);
  const armStyle = pick(options.armStyle, ['asymmetric_saguaro', 'twin_arms', 'single_sprout'], 'asymmetric_saguaro');
  const hasBlossom = options.hasBlossom !== undefined ? Boolean(options.hasBlossom) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, cactusHeight, armStyle, hasBlossom, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    emerald_terracotta: {
      pot: '#C86D4A', soil: '#5A483A', pebble: '#8A7E72',
      frame: '#343B44', brass: '#D4A24C', rubber: '#262B31',
      neon: '#2DFF72', neonDay: '#19C95A', blossom: '#FF3B6B'
    },
    cyber_obsidian: {
      pot: '#2B303A', soil: '#3A3E47', pebble: '#5E6673',
      frame: '#1F242C', brass: '#C49A48', rubber: '#181B20',
      neon: '#00FF6A', neonDay: '#18D865', blossom: '#FF3B6B'
    },
    pastel_mint_ceramic: {
      pot: '#DCEBE2', soil: '#7B6858', pebble: '#A89F94',
      frame: '#4B5563', brass: '#DFB35C', rubber: '#323842',
      neon: '#38FF88', neonDay: '#22D66C', blossom: '#FF7EB6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_terracotta;
  const blossomHex = resolveHex(accentColor, pal.blossom);

  const S = scaleVal;
  const footH = 0.018 * S;
  const potH = 0.21 * S;
  const rPotBot = 0.118 * S;
  const rPotTop = 0.168 * S;
  const soilY = footH + potH - 0.022 * S;
  const collarH = 0.036 * S;
  const stemBaseY = soilY + collarH * 0.85;
  const tubeSpanH = cactusHeight * S;
  const crownLocalY = tubeSpanH;
  const stemHalfW = 0.056 * S;
  const rTube = 0.0135 * S;
  const rFrame = 0.0085 * S;
  const rStandoff = 0.0055 * S;
  const frameBackZ = -0.028 * S;
  const rCord = 0.0065 * S;
  const hasRightArm = armStyle !== 'single_sprout';
  const leftArmY = tubeSpanH * (armStyle === 'single_sprout' ? 0.42 : 0.44);
  const leftArmReach = (armStyle === 'single_sprout' ? 0.115 : 0.165) * S;
  const leftArmTipY = leftArmY + tubeSpanH * (armStyle === 'single_sprout' ? 0.24 : 0.34);
  const rightArmY = tubeSpanH * (armStyle === 'twin_arms' ? 0.44 : 0.32);
  const rightArmReach = (armStyle === 'twin_arms' ? 0.165 : 0.148) * S;
  const rightArmTipY = rightArmY + tubeSpanH * (armStyle === 'twin_arms' ? 0.34 : 0.29);

  const L = strictLayout({
    S, footH, potH, rPotBot, rPotTop, soilY, collarH, stemBaseY,
    tubeSpanH, crownLocalY, stemHalfW, rTube, rFrame, rStandoff, frameBackZ, rCord,
    hasRightArm, leftArmY, leftArmReach, leftArmTipY, rightArmY, rightArmReach, rightArmTipY
  });

  const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.pot, roughness: 0.74, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matPebble = makeMat('mat_pebble_stone', 'stone_mineral', {
    color: pal.pebble, roughness: 0.86, metalness: 0.03
  });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_frame_metal', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matNeonGreen = makeMat('mat_neon_green', 'emissive_core', {
    color: pal.neon, roughness: 0.14, metalness: 0.08,
    emissive: nightMode ? pal.neon : pal.neonDay,
    emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: pal.neonDay, dayEmissiveIntensity: 0.38,
    nightEmissive: pal.neon, nightEmissiveIntensity: 1.55
  });
  registerMaterialEffect(matNeonGreen, { pulseHz: 0.45, pulseAmpRange: [0.92, 1.08] });

  const matNeonAccent = makeMat('mat_neon_accent', 'emissive_core', {
    color: blossomHex, roughness: 0.14, metalness: 0.10,
    emissive: blossomHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: blossomHex, dayEmissiveIntensity: 0.26,
    nightEmissive: blossomHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlassCap = makeMat('mat_glass_diffuser', 'glass_clear', {
    color: '#D8FFF0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_terracotta;
    const bHex = rHex(applied.accentColor, p.blossom);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.pot);
    if (matByName.mat_soil_bed) matByName.mat_soil_bed.color.set(p.soil);
    if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.pebble);
    if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_neon_green) {
      matByName.mat_neon_green.color.set(p.neon);
      setDayEmissive(matByName.mat_neon_green, p.neonDay, 0.38);
      setNightEmissive(matByName.mat_neon_green, p.neon, 1.55);
    }
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(bHex);
      setDayEmissive(matByName.mat_neon_accent, bHex, 0.26);
      setNightEmissive(matByName.mat_neon_accent, bHex, 1.45);
    }
  });

  // 1. Primary Planter Base & Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.027 * S, L.footH * 0.55], [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rPotBot * 0.76, 0, Math.sin(ang) * L.rPotBot * 0.76);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const potProfile = [
    [0, L.footH],
    [L.rPotBot * 0.92, L.footH],
    [L.rPotBot, L.footH + L.potH * 0.08],
    [L.rPotBot * 1.12, L.footH + L.potH * 0.36],
    [L.rPotTop * 0.94, L.footH + L.potH * 0.74],
    [L.rPotTop * 0.90, L.footH + L.potH * 0.79],
    [L.rPotTop * 1.03, L.footH + L.potH * 0.85],
    [L.rPotTop * 1.04, L.footH + L.potH * 0.97],
    [L.rPotTop * 0.95, L.footH + L.potH],
    [L.rPotTop * 0.86, L.footH + L.potH],
    [L.rPotTop * 0.84, L.soilY - 0.006 * S],
    [0, L.soilY - 0.006 * S]
  ];
  const potGeo = makeLatheProfile(potProfile, 26);
  const potBody = markNamedPart(makeMesh('cactus_pot_body', potGeo, matPot));
  animGroup.add(potBody);
  potGeo.dispose();

  const soilGeo = makeLatheProfile([
    [0, L.soilY - 0.016 * S],
    [L.rPotTop * 0.85, L.soilY - 0.016 * S],
    [L.rPotTop * 0.85, L.soilY],
    [L.rPotTop * 0.52, L.soilY + 0.008 * S],
    [0, L.soilY + 0.010 * S]
  ], 20);
  const soilBed = markNamedPart(makeMesh('pot_soil_bed', soilGeo, matSoil));
  animGroup.add(soilBed);
  soilGeo.dispose();

  const pebbleCoords = [
    [-0.072, 0.048, 0.022], [0.068, 0.056, 0.020], [-0.085, -0.036, 0.018],
    [0.082, -0.042, 0.021], [0.012, 0.095, 0.017]
  ];
  for (let i = 0; i < pebbleCoords.length; i++) {
    const [px, pz, pr] = pebbleCoords[i];
    const pGeo = makeSmoothBlob(pr * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 11 + i * 7 });
    const pebble = makeMesh(`pot_pebble_${i + 1}`, pGeo, matPebble);
    pebble.position.set(px * S, L.soilY + pr * 0.28 * S, pz * S);
    pebble.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(pebble);
    pGeo.dispose();
  }

  // 2. Central Brass Mounting Flange & Hex Bolts
  const flangeGeo = makeLatheProfile([
    [0, L.soilY - 0.008 * S],
    [0.084 * S, L.soilY - 0.008 * S],
    [0.084 * S, L.soilY + L.collarH * 0.36],
    [0.072 * S, L.soilY + L.collarH * 0.55],
    [0.068 * S, L.soilY + L.collarH],
    [0, L.soilY + L.collarH]
  ], 22);
  const stemFlange = markNamedPart(makeMesh('stem_mount_flange', flangeGeo, matBrass));
  animGroup.add(stemFlange);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.009 * S], [0.006 * S, 0.012 * S], [0, 0.012 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`flange_bolt_${i + 1}`, boltGeo, matFrame);
    bolt.position.set(Math.cos(ang) * 0.074 * S, L.soilY + L.collarH * 0.34, Math.sin(ang) * 0.074 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 3. Front Control Switch Bezel, Rocker, Status LED & Brass Nameplate
  const frontZ = L.rPotTop * 0.94;
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.078 * S, 0.048 * S, 0.024 * S, 0.009 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }
  ));
  const switchBezel = markNamedPart(makeMesh('base_switch_bezel', switchBezelGeo, matFrame));
  switchBezel.position.set(0, L.footH + L.potH * 0.34, frontZ - 0.006 * S);
  switchBezel.rotation.x = -0.18;
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.5));
  const rockerSwitch = markNamedPart(makeMesh('base_rocker_switch', rockerGeo, matBrass));
  rockerSwitch.position.set(-0.012 * S, L.footH + L.potH * 0.34, frontZ + 0.006 * S);
  rockerSwitch.rotation.x = nightMode ? -0.35 : 0.15;
  animGroup.add(rockerSwitch);
  rockerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const statusLed = makeMesh('base_status_led', ledGeo, matNeonAccent, false);
  statusLed.position.set(0.018 * S, L.footH + L.potH * 0.34, frontZ + 0.005 * S);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const ledCapGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const statusLedCap = makeMesh('base_status_led_cap', ledCapGeo, matGlassCap, false);
  statusLedCap.position.set(0.018 * S, L.footH + L.potH * 0.34, frontZ + 0.0055 * S);
  animGroup.add(statusLedCap);
  ledCapGeo.dispose();

  const plateBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5));
  const plateBacking = markNamedPart(makeMesh('base_nameplate_backing', plateBackingGeo, matBrass));
  plateBacking.position.set(0, L.footH + L.potH * 0.90, L.rPotTop * 1.02);
  animGroup.add(plateBacking);
  plateBackingGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#39FF7E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON CACTUS', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('12V · SERIES 01', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('base_nameplate_decal', plateBacking, matNameplateDecal, [0.106 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Back-3/4 Detail: Rear Power Transformer Box, Vents, Strain Relief & Coiled Cord
  const rearBoxZ = -(L.rPotBot * 1.08);
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const rearBox = markNamedPart(makeMesh('rear_power_box', rearBoxGeo, matFrame));
  rearBox.position.set(0, L.footH + L.potH * 0.32, rearBoxZ);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const ventGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const vent = makeMesh(`rear_vent_${i + 1}`, ventGeo, matRubber);
    vent.position.set(0, L.footH + L.potH * 0.32 + (i - 1) * 0.014 * S, rearBoxZ - 0.017 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0.009 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const cordGland = makeMesh('rear_cord_gland', glandGeo, matBrass);
  cordGland.position.set(0.024 * S, L.footH + 0.032 * S, rearBoxZ - 0.014 * S);
  cordGland.rotation.x = -Math.PI * 0.5;
  animGroup.add(cordGland);
  glandGeo.dispose();

  const cordPts = [
    [0.024 * S, L.footH + 0.032 * S, rearBoxZ - 0.032 * S],
    [0.034 * S, L.footH + 0.014 * S, rearBoxZ - 0.064 * S],
    [0.068 * S, L.rCord + 0.003 * S, rearBoxZ - 0.076 * S],
    [0.105 * S, L.rCord + 0.003 * S, rearBoxZ - 0.042 * S],
    [0.095 * S, L.rCord + 0.003 * S, rearBoxZ - 0.002 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 20, 8, { capEnds: true });
  const powerCord = markNamedPart(makeMesh('rear_power_cord', cordGeo, matRubber));
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 5. Rear Brushed-Metal Structural Support Frame (Bridging Neon Loops to Flange)
  const spinePts = [
    [0, L.soilY + L.collarH * 0.5, L.frameBackZ],
    [0, L.stemBaseY + L.crownLocalY * 0.5, L.frameBackZ],
    [0, L.stemBaseY + L.crownLocalY - 0.022 * S, L.frameBackZ]
  ];
  const spineGeo = makeTaperedTube(spinePts, L.rFrame, 16, 10, { capEnds: true });
  const frameSpine = markNamedPart(makeMesh('frame_spine_v', spineGeo, matFrame));
  animGroup.add(frameSpine);
  spineGeo.dispose();

  const frameArmLPts = [
    [0, L.stemBaseY + L.leftArmY, L.frameBackZ],
    [L.leftArmReach * 0.72, L.stemBaseY + L.leftArmY, L.frameBackZ],
    [L.leftArmReach * 0.88, L.stemBaseY + L.leftArmY + 0.03 * S, L.frameBackZ],
    [L.leftArmReach * 0.88, L.stemBaseY + L.leftArmTipY - 0.024 * S, L.frameBackZ]
  ];
  const frameArmLGeo = makeTaperedTube(frameArmLPts, L.rFrame * 0.85, 16, 8, { capEnds: true });
  const frameArmL = markNamedPart(makeMesh('frame_arm_l', frameArmLGeo, matFrame));
  animGroup.add(frameArmL);
  frameArmLGeo.dispose();

  if (L.hasRightArm) {
    const frameArmRPts = [
      [0, L.stemBaseY + L.rightArmY, L.frameBackZ],
      [-L.rightArmReach * 0.72, L.stemBaseY + L.rightArmY, L.frameBackZ],
      [-L.rightArmReach * 0.88, L.stemBaseY + L.rightArmY + 0.03 * S, L.frameBackZ],
      [-L.rightArmReach * 0.88, L.stemBaseY + L.rightArmTipY - 0.024 * S, L.frameBackZ]
    ];
    const frameArmRGeo = makeTaperedTube(frameArmRPts, L.rFrame * 0.85, 16, 8, { capEnds: true });
    const frameArmR = markNamedPart(makeMesh('frame_arm_r', frameArmRGeo, matFrame));
    animGroup.add(frameArmR);
    frameArmRGeo.dispose();
  }

  // 6. Glowing Green Neon Cactus Assembly under core_pivot (Zeroed Rest Pose)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.stemBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const bootGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rTube * 1.48, -0.012 * S], [L.rTube * 1.48, 0.024 * S],
    [L.rTube * 1.24, 0.034 * S], [0, 0.034 * S]
  ], 12);
  for (const [bIdx, bx] of [[1, -L.stemHalfW], [2, L.stemHalfW], [3, 0]]) {
    const boot = makeMesh(`electrode_boot_${bIdx}`, bootGeo, matRubber);
    boot.position.set(bx, 0, 0);
    corePivot.add(boot);
  }
  bootGeo.dispose();

  const mainLoopPts = [
    [-L.stemHalfW, 0.018 * S, 0],
    [-L.stemHalfW, L.crownLocalY * 0.45, 0],
    [-L.stemHalfW, L.crownLocalY - 0.052 * S, 0],
    [-L.stemHalfW * 0.72, L.crownLocalY - 0.010 * S, 0],
    [0, L.crownLocalY, 0],
    [L.stemHalfW * 0.72, L.crownLocalY - 0.010 * S, 0],
    [L.stemHalfW, L.crownLocalY - 0.052 * S, 0],
    [L.stemHalfW, L.crownLocalY * 0.45, 0],
    [L.stemHalfW, 0.018 * S, 0]
  ];
  const mainLoopGeo = makeTaperedTube(mainLoopPts, L.rTube, 36, 12, { capEnds: true });
  const neonMainLoop = markNamedPart(makeMesh('neon_loop_main', mainLoopGeo, matNeonGreen, false));
  corePivot.add(neonMainLoop);
  mainLoopGeo.dispose();

  const centerRibPts = [
    [0, 0.018 * S, 0.004 * S],
    [0, L.crownLocalY * 0.48, 0.005 * S],
    [0, L.crownLocalY - 0.042 * S, 0.004 * S]
  ];
  const centerRibGeo = makeTaperedTube(centerRibPts, L.rTube * 0.72, 16, 10, { capEnds: true });
  const neonCenterRib = markNamedPart(makeMesh('neon_rib_center', centerRibGeo, matNeonGreen, false));
  corePivot.add(neonCenterRib);
  centerRibGeo.dispose();

  const armHalfThick = 0.028 * S;
  const leftArmPts = [
    [L.stemHalfW - 0.004 * S, L.leftArmY - armHalfThick, 0],
    [L.leftArmReach - 0.018 * S, L.leftArmY - armHalfThick, 0],
    [L.leftArmReach + armHalfThick * 0.85, L.leftArmY + 0.010 * S, 0],
    [L.leftArmReach + armHalfThick * 0.85, L.leftArmTipY - 0.026 * S, 0],
    [L.leftArmReach, L.leftArmTipY, 0],
    [L.leftArmReach - armHalfThick * 0.85, L.leftArmTipY - 0.026 * S, 0],
    [L.leftArmReach - armHalfThick * 0.85, L.leftArmY + armHalfThick, 0],
    [L.stemHalfW - 0.004 * S, L.leftArmY + armHalfThick, 0]
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, L.rTube * 0.92, 28, 10, { capEnds: true });
  const neonArmL = markNamedPart(makeMesh('neon_arm_l', leftArmGeo, matNeonGreen, false));
  corePivot.add(neonArmL);
  leftArmGeo.dispose();

  if (L.hasRightArm) {
    const rightArmPts = [
      [-L.stemHalfW + 0.004 * S, L.rightArmY - armHalfThick, 0],
      [-L.rightArmReach + 0.018 * S, L.rightArmY - armHalfThick, 0],
      [-L.rightArmReach - armHalfThick * 0.85, L.rightArmY + 0.010 * S, 0],
      [-L.rightArmReach - armHalfThick * 0.85, L.rightArmTipY - 0.026 * S, 0],
      [-L.rightArmReach, L.rightArmTipY, 0],
      [-L.rightArmReach + armHalfThick * 0.85, L.rightArmTipY - 0.026 * S, 0],
      [-L.rightArmReach + armHalfThick * 0.85, L.rightArmY + armHalfThick, 0],
      [-L.stemHalfW + 0.004 * S, L.rightArmY + armHalfThick, 0]
    ];
    const rightArmGeo = makeTaperedTube(rightArmPts, L.rTube * 0.92, 28, 10, { capEnds: true });
    const neonArmR = markNamedPart(makeMesh('neon_arm_r', rightArmGeo, matNeonGreen, false));
    corePivot.add(neonArmR);
    rightArmGeo.dispose();
  }

  // 7. Brass Standoff Struts & Tube Clips (Zero-Floating Physical Bridges)
  const standoffPairs = [
    [[0, L.stemBaseY + L.crownLocalY * 0.25, L.frameBackZ], [0, L.stemBaseY + L.crownLocalY * 0.25, 0.004 * S]],
    [[0, L.stemBaseY + L.crownLocalY * 0.68, L.frameBackZ], [0, L.stemBaseY + L.crownLocalY * 0.68, 0.004 * S]],
    [[0, L.stemBaseY + L.crownLocalY - 0.024 * S, L.frameBackZ], [0, L.stemBaseY + L.crownLocalY - 0.002 * S, 0]],
    [[0, L.stemBaseY + L.crownLocalY * 0.52, L.frameBackZ], [-L.stemHalfW, L.stemBaseY + L.crownLocalY * 0.52, 0]],
    [[0, L.stemBaseY + L.crownLocalY * 0.52, L.frameBackZ], [L.stemHalfW, L.stemBaseY + L.crownLocalY * 0.52, 0]],
    [[L.leftArmReach * 0.88, L.stemBaseY + L.leftArmTipY - 0.035 * S, L.frameBackZ], [L.leftArmReach, L.stemBaseY + L.leftArmTipY - 0.008 * S, 0]]
  ];
  if (L.hasRightArm) {
    standoffPairs.push([
      [-L.rightArmReach * 0.88, L.stemBaseY + L.rightArmTipY - 0.035 * S, L.frameBackZ],
      [-L.rightArmReach, L.stemBaseY + L.rightArmTipY - 0.008 * S, 0]
    ]);
  }
  const clipGeo = new THREE.TorusGeometry(L.rTube * 1.12, 0.0038 * S, 6, 12);
  for (let i = 0; i < standoffPairs.length; i++) {
    const [pA, pB] = standoffPairs[i];
    makeStrutBetween(`standoff_strut_${i + 1}`, pA, pB, L.rStandoff, matBrass, {
      embed: 0.006 * S, radialSeg: 8, parent: animGroup
    });
    const clip = makeMesh(`standoff_clip_${i + 1}`, clipGeo, matBrass);
    clip.position.set(pB[0], pB[1], pB[2]);
    clip.rotation.x = Math.PI * 0.5;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 8. Optional Asymmetric Glowing Neon Cactus Blossom
  if (hasBlossom) {
    const bx = 0.016 * S;
    const by = L.crownLocalY + L.rTube * 0.68;
    const cupGeo = makeLatheProfile([
      [0, -0.008 * S], [0.012 * S, -0.008 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
    ], 10);
    const blossomCup = markNamedPart(makeMesh('blossom_cup', cupGeo, matBrass));
    blossomCup.position.set(bx, by, 0);
    blossomCup.rotation.z = -0.18;
    corePivot.add(blossomCup);
    cupGeo.dispose();

    const petalGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 0.72, scaleY: 1.35, scaleZ: 0.55, seed: 31
    });
    for (let p = 0; p < 5; p++) {
      const ang = (p / 5) * Math.PI * 2;
      const petal = makeMesh(`blossom_petal_${p + 1}`, petalGeo, matNeonAccent, false);
      petal.position.set(
        bx + Math.cos(ang) * 0.022 * S,
        by + 0.022 * S,
        Math.sin(ang) * 0.022 * S
      );
      petal.rotation.set(Math.sin(ang) * 0.52, -ang, -Math.cos(ang) * 0.52);
      corePivot.add(petal);
    }
    petalGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const blossomCore = makeMesh('blossom_core', coreGeo, matBrass, false);
    blossomCore.position.set(bx, by + 0.020 * S, 0);
    corePivot.add(blossomCore);
    coreGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', corePivot, [0, L.crownLocalY + (hasBlossom ? 0.056 * S : L.rTube), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.soilY + 0.010 * S, L.rPotTop * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(potBody, {
    name: 'col_pot_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_neon_cactus',
    type: 'box',
    parentNode: corePivot,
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