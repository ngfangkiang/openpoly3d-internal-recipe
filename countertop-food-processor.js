// Asset: countertop_food_processor | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial countertop food processor with transparent work bowl, interchangeable spinning blades,
// ergonomic C-handle, backlit LED control console, rear cooling louvers, and removable feed pusher.

export const meta = {
  id: 'countertop_food_processor',
  name: 'Countertop Food Processor',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'food_processor', 'blender', 'product', 'ecommerce', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating e-commerce spec callout anchor above the feed chute',
    interior_socket: 'Inside transparent work bowl for chopped ingredients or produce props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'retro_cream', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.03
    },
    bladeMode: {
      type: 'select',
      group: 'structure',
      default: 's_blade',
      options: ['s_blade', 'slicing_disc', 'dough_blade']
    },
    hasFeedPusher: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Brushed Steel',
      values: {
        colorway: 'brushed_steel',
        accentColor: '',
        bowlHeight: 0.38,
        bladeMode: 's_blade',
        hasFeedPusher: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Mini Chopper',
      values: {
        colorway: 'retro_cream',
        accentColor: '',
        bowlHeight: 0.30,
        bladeMode: 's_blade',
        hasFeedPusher: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Chef XL Slicer',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '',
        bowlHeight: 0.48,
        bladeMode: 'slicing_disc',
        hasFeedPusher: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Backlit Midnight Mode',
      values: {
        colorway: 'matte_obsidian',
        accentColor: '#00E5FF',
        bowlHeight: 0.41,
        bladeMode: 's_blade',
        hasFeedPusher: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Artisan Dough Mixer',
      values: {
        colorway: 'retro_cream',
        accentColor: '#FF9E2C',
        bowlHeight: 0.44,
        bladeMode: 'dough_blade',
        hasFeedPusher: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'espresso_coffee_machine',
    'countertop_stand_mixer',
    'electric_kettle_pro',
    'digital_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'retro_cream', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlHeight = clamp(options.bowlHeight, 0.30, 0.48, 0.38);
  const bladeMode = pick(options.bladeMode, ['s_blade', 'slicing_disc', 'dough_blade'], 's_blade');
  const hasFeedPusher = options.hasFeedPusher !== undefined ? Boolean(options.hasFeedPusher) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlHeight, bladeMode, hasFeedPusher, nightMode, scale: scaleVal
  });

  const PALETTES = {
    brushed_steel: {
      body: '#B8C2CC',
      metal: '#DCE4EC',
      trim: '#2C323B',
      rubber: '#23272E',
      glass: '#D6F0FA',
      glow: '#00E5FF',
      bodyRough: 0.28,
      bodyMetal: 0.46
    },
    retro_cream: {
      body: '#EFE5D1',
      metal: '#D8C5A0',
      trim: '#4A3F35',
      rubber: '#2B2622',
      glass: '#E2F3F8',
      glow: '#FF9E2C',
      bodyRough: 0.34,
      bodyMetal: 0.08
    },
    matte_obsidian: {
      body: '#2C313A',
      metal: '#B4BEC8',
      trim: '#1C2026',
      rubber: '#16191F',
      glass: '#CBE6F5',
      glow: '#00E5FF',
      bodyRough: 0.42,
      bodyMetal: 0.14
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const footH = 0.026 * S;
  const rFoot = 0.036 * S;
  const plinthH = 0.042 * S;
  const baseW = 0.46 * S;
  const baseH = 0.29 * S;
  const baseD = 0.44 * S;
  const baseBottomY = footH + plinthH - 0.010 * S;
  const baseCenterY = baseBottomY + baseH * 0.5;
  const baseTopY = baseBottomY + baseH;
  const deckH = 0.036 * S;
  const rDeck = 0.215 * S;
  const bowlFloorY = baseTopY + deckH - 0.010 * S;
  const bowlH = bowlHeight * S;
  const rBowlBot = 0.196 * S;
  const rBowlTop = 0.220 * S;
  const rStem = 0.028 * S;
  const lidY = bowlFloorY + bowlH;
  const lidDomeH = 0.088 * S;
  const rChute = 0.068 * S;
  const chuteH = 0.145 * S;
  const chuteX = -0.045 * S;
  const chuteZ = 0.055 * S;
  const chuteBaseY = lidY + lidDomeH * 0.48;
  const chuteTopY = chuteBaseY + chuteH;
  const consoleW = baseW * 0.68;
  const consoleH = baseH * 0.62;
  const consoleD = 0.058 * S;
  const rDial = 0.036 * S;
  const totalTopY = hasFeedPusher ? chuteTopY + 0.058 * S : chuteTopY + 0.014 * S;

  const L = strictLayout({
    S, footH, rFoot, plinthH, baseW, baseH, baseD,
    baseBottomY, baseCenterY, baseTopY, deckH, rDeck,
    bowlFloorY, bowlH, rBowlBot, rBowlTop, rStem,
    lidY, lidDomeH, rChute, chuteH, chuteX, chuteZ,
    chuteBaseY, chuteTopY, consoleW, consoleH, consoleD, rDial, totalTopY
  });

  const matBody = makeMat('mat_fp_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: colorway === 'brushed_steel' ? 0.84 : 0.25,
    hdrClearcoat: 0.55,
    hdrClearcoatRoughness: 0.18
  });
  const matMetal = makeMat('mat_fp_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matDarkTrim = makeMat('mat_fp_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.52,
    metalness: 0.08,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_fp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });
  const matGlow = makeMat('mat_fp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fp_body) {
      matByName.mat_fp_body.color.set(p.body);
      setBasePbr(matByName.mat_fp_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: applied.colorway === 'brushed_steel' ? 0.84 : 0.25
      });
    }
    if (matByName.mat_fp_metal) matByName.mat_fp_metal.color.set(p.metal);
    if (matByName.mat_fp_trim) matByName.mat_fp_trim.color.set(p.trim);
    if (matByName.mat_fp_rubber) matByName.mat_fp_rubber.color.set(p.rubber);
    if (matByName.mat_fp_glass) matByName.mat_fp_glass.color.set(p.glass);
    if (matByName.mat_fp_glow) {
      matByName.mat_fp_glow.color.set(g);
      setDayEmissive(matByName.mat_fp_glow, g, 0.32);
      setNightEmissive(matByName.mat_fp_glow, g, 1.55);
    }
  });

  // 1. Suction Feet & Rubber Base Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.25],
    [L.rFoot * 0.72, L.footH * 0.85],
    [L.rFoot * 0.68, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), 0, sz * (L.baseD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW * 0.96, L.plinthH, L.baseD * 0.95, 0.024 * S, 2, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('fp_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Motor Housing & Chrome Waist Belt
  const motorGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.058 * S, {
    segments: 3,
    smoothness: 2.55,
    taper: 0.90,
    taperAnchor: 'bottom'
  });
  const motorMesh = markNamedPart(makeMesh('fp_motor_housing', motorGeo, matBody));
  motorMesh.position.set(0, L.baseCenterY, 0);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  const waistBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.985, 0.022 * S, L.baseD * 0.985, 0.012 * S, 2, 2.6));
  const waistBelt = makeMesh('fp_waist_trim', waistBeltGeo, matMetal);
  waistBelt.position.set(0, L.baseBottomY + L.baseH * 0.16, 0);
  animGroup.add(waistBelt);
  waistBeltGeo.dispose();

  // 3. Front Control Console, Digital Display, Rotary Speed Dial & Tactile Buttons
  const consoleGeo = makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.016 * S, 2, 2.55);
  const consoleMesh = markNamedPart(makeMesh('fp_control_console', consoleGeo, matDarkTrim));
  mountOnBounds(consoleMesh, motorMesh, '+z', 0.018 * S, [0, -0.008 * S, 0], animGroup);
  consoleGeo.dispose();

  const consoleFrontZ = consoleMesh.position.z + L.consoleD * 0.5;
  const consoleCenterY = consoleMesh.position.y;

  const displayBezelGeo = makeRoundedBox(L.consoleW * 0.78, L.consoleH * 0.32, 0.018 * S, 0.007 * S, 2, 2.6);
  const displayBezel = markNamedPart(makeMesh('fp_display_bezel', displayBezelGeo, matMetal));
  displayBezel.position.set(0, consoleCenterY + L.consoleH * 0.24, consoleFrontZ + 0.003 * S);
  animGroup.add(displayBezel);
  displayBezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_fp_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('01:30', 30, h * 0.48, w * 0.42);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('850W · PRO', w - 28, h * 0.48, w * 0.44);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#283442';
      ctx2d.fillRect(30 + i * 42, h - 30, 32, 10);
    }
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.16,
    metalness: 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  mountSurfaceDecal('fp_display_screen', displayBezel, matDisplayDecal, [L.consoleW * 0.72, L.consoleH * 0.25], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const dialY = consoleCenterY - L.consoleH * 0.18;
  const dialGlowRing = makeMesh('fp_dial_glow_ring', new THREE.TorusGeometry(L.rDial * 1.08, 0.0055 * S, 8, 22), matGlow, false);
  dialGlowRing.position.set(0, dialY, consoleFrontZ + 0.003 * S);
  animGroup.add(dialGlowRing);

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, dialY, consoleFrontZ], {
    role: 'speed_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rDial, -0.006 * S],
    [L.rDial, 0.022 * S],
    [L.rDial * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  const dialKnob = makeMesh('fp_speed_dial_knob', dialGeo, matMetal);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialKnob);
  dialGeo.dispose();

  const dialPointer = makeMesh('fp_dial_pointer', makeRoundedBox(0.008 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
  dialPointer.position.set(0, L.rDial * 0.56, 0.031 * S);
  dialPivot.add(dialPointer);

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.018 * S, 0.006 * S, 2, 2.5));
  const ledPillGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [tag, sx] of [['pulse', -1], ['power', 1]]) {
    const bx = sx * (L.consoleW * 0.30);
    const btn = makeMesh(`fp_btn_${tag}`, btnGeo, matMetal);
    btn.position.set(bx, dialY, consoleFrontZ + 0.004 * S);
    animGroup.add(btn);

    const led = makeMesh(`fp_btn_led_${tag}`, ledPillGeo, matGlow, false);
    led.position.set(bx, dialY + 0.022 * S, consoleFrontZ + 0.004 * S);
    animGroup.add(led);
  }
  btnGeo.dispose();
  ledPillGeo.dispose();

  // 4. Rear Cooling Louvers, Rating Plate & Power Cord Boot (Back 3/4 Polish)
  const rearVentGeo = makeRecessedPanel(L.baseW * 0.56, L.baseH * 0.40, 0.032 * S, 0.020 * S, 0.018 * S, 0.006 * S);
  const rearVent = markNamedPart(makeMesh('fp_rear_vent_bay', rearVentGeo, matDarkTrim));
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.baseCenterY - 0.015 * S, -L.baseD * 0.5 + 0.012 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.46, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ly = L.baseCenterY - 0.052 * S + i * 0.024 * S;
    const louver = makeMesh(`fp_rear_louver_${i + 1}`, louverGeo, matRubber);
    louver.position.set(0, ly, -L.baseD * 0.5 + 0.004 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matRatingDecal = makeCanvasDecal('mat_fp_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D6DCE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#303842';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#181E26';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL FP-900 · 850W', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('220-240V ~ 50/60Hz', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('fp_rear_rating_plate', motorMesh, matRatingDecal, [0.16 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, 0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordBootGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.020 * S, -0.010 * S],
    [0.018 * S, 0.014 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const cordBoot = makeMesh('fp_cord_boot', cordBootGeo, matRubber);
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(0, L.baseBottomY + 0.036 * S, -L.baseD * 0.48);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.baseBottomY + 0.036 * S, -L.baseD * 0.48],
    [0, L.baseBottomY + 0.032 * S, -L.baseD * 0.56],
    [0.045 * S, 0.022 * S, -L.baseD * 0.58],
    [0.115 * S, 0.016 * S, -L.baseD * 0.52]
  ], 0.009 * S, 12, 8, { capEnds: true });
  animGroup.add(makeMesh('fp_power_cord_stub', cordGeo, matRubber));
  cordGeo.dispose();

  // 5. Stepped Chrome Drive Deck, Coupler Shaft & Safety Interlock Tower
  const deckGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rDeck, -0.012 * S],
    [L.rDeck, L.deckH * 0.55],
    [L.rDeck * 0.94, L.deckH],
    [L.rBowlBot * 0.88, L.deckH],
    [L.rBowlBot * 0.84, L.deckH * 0.65],
    [0, L.deckH * 0.65]
  ], 28);
  const deckMesh = markNamedPart(makeMesh('fp_drive_deck', deckGeo, matMetal));
  deckMesh.position.set(0, L.baseTopY - 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const driveShaftGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.055 * S],
    [0.016 * S, 0.082 * S],
    [0, 0.082 * S]
  ], 12);
  const driveShaft = makeMesh('fp_drive_coupler', driveShaftGeo, matMetal);
  driveShaft.position.set(0, L.baseTopY + L.deckH * 0.52, 0);
  animGroup.add(driveShaft);
  driveShaftGeo.dispose();

  const interlockTower = makeMesh('fp_interlock_tower', makeRoundedBox(0.048 * S, 0.072 * S, 0.058 * S, 0.010 * S, 2, 2.5), matDarkTrim);
  interlockTower.position.set(L.rDeck + 0.006 * S, L.baseTopY + 0.018 * S, 0);
  animGroup.add(interlockTower);

  // 6. Transparent Work Bowl, Ergonomic C-Handle & Side Locking Lug
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot * 0.92, 0],
    [L.rBowlBot, 0.018 * S],
    [L.rBowlTop, L.bowlH - 0.014 * S],
    [L.rBowlTop + 0.008 * S, L.bowlH],
    [L.rBowlTop - 0.008 * S, L.bowlH],
    [L.rBowlTop - 0.012 * S, L.bowlH - 0.016 * S]
  ], 32);
  const bowlMesh = markNamedPart(makeMesh('fp_work_bowl', bowlGeo, matGlass, false));
  bowlMesh.position.set(0, L.bowlFloorY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const bowlStemGeo = makeLatheProfile([
    [0, 0],
    [L.rStem * 1.25, 0],
    [L.rStem, L.bowlH * 0.62],
    [0, L.bowlH * 0.62]
  ], 16);
  const bowlStem = makeMesh('fp_bowl_center_stem', bowlStemGeo, matDarkTrim);
  bowlStem.position.set(0, L.bowlFloorY + 0.004 * S, 0);
  animGroup.add(bowlStem);
  bowlStemGeo.dispose();

  const handlePts = [
    [L.rBowlTop - 0.014 * S, L.bowlFloorY + L.bowlH * 0.85, 0],
    [L.rBowlTop + 0.095 * S, L.bowlFloorY + L.bowlH * 0.82, 0],
    [L.rBowlTop + 0.112 * S, L.bowlFloorY + L.bowlH * 0.50, 0],
    [L.rBowlBot + 0.096 * S, L.bowlFloorY + L.bowlH * 0.20, 0],
    [L.rBowlBot - 0.014 * S, L.bowlFloorY + L.bowlH * 0.16, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.018 * S, 18, 10, {
    profile: 'strap',
    aspect: 1.65,
    widthHint: [0, 0, 1],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('fp_bowl_handle', handleGeo, matDarkTrim));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleGripGeo = makeTaperedTube([
    [L.rBowlTop + 0.088 * S, L.bowlFloorY + L.bowlH * 0.72, 0],
    [L.rBowlTop + 0.104 * S, L.bowlFloorY + L.bowlH * 0.50, 0],
    [L.rBowlBot + 0.090 * S, L.bowlFloorY + L.bowlH * 0.28, 0]
  ], 0.014 * S, 12, 8, {
    profile: 'strap',
    aspect: 1.35,
    widthHint: [0, 0, 1],
    capEnds: true
  });
  animGroup.add(makeMesh('fp_handle_grip_pad', handleGripGeo, matRubber));
  handleGripGeo.dispose();

  const collarGeo = makeRoundedBox(0.032 * S, 0.040 * S, 0.056 * S, 0.008 * S, 2, 2.5);
  const handleCollarTop = makeMesh('fp_handle_collar_top', collarGeo, matMetal);
  handleCollarTop.position.set(L.rBowlTop - 0.002 * S, L.bowlFloorY + L.bowlH * 0.84, 0);
  const handleCollarBot = makeMesh('fp_handle_collar_bot', collarGeo, matMetal);
  handleCollarBot.position.set(L.rBowlBot + 0.002 * S, L.bowlFloorY + L.bowlH * 0.17, 0);
  animGroup.add(handleCollarTop, handleCollarBot);
  collarGeo.dispose();

  const sideLug = makeMesh('fp_bowl_side_lug', makeRoundedBox(0.036 * S, 0.052 * S, 0.068 * S, 0.010 * S, 2, 2.5), matMetal);
  sideLug.position.set(-L.rBowlTop - 0.004 * S, L.bowlFloorY + L.bowlH * 0.84, 0);
  animGroup.add(sideLug);

  // 7. Spinning Blade Assembly (Controlled by bladeMode Structure Knob)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.bowlFloorY + 0.014 * S, 0], {
    role: 'blade_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 140, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubH = bladeMode === 'slicing_disc' ? L.bowlH * 0.82 : L.bowlH * 0.68;
  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.040 * S, 0],
    [0.036 * S, hubH * 0.30],
    [0.028 * S, hubH * 0.90],
    [0.022 * S, hubH],
    [0, hubH]
  ], 16);
  rotorPivot.add(makeMesh('fp_blade_hub', hubGeo, matDarkTrim));
  hubGeo.dispose();

  if (bladeMode === 's_blade') {
    const bladePts = [
      [0.015 * S, -0.014 * S],
      [0.075 * S, -0.022 * S],
      [0.145 * S, -0.004 * S],
      [0.172 * S, 0.022 * S],
      [0.140 * S, 0.032 * S],
      [0.070 * S, 0.012 * S],
      [0.015 * S, 0.014 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.008 * S, 0.002 * S, {
      axis: 'y',
      cornerRadius: 0.006 * S,
      bevelSegments: 1
    }));
    const blade1 = markNamedPart(makeMesh('fp_s_blade_lower', bladeGeo, matMetal));
    blade1.position.set(0, 0.044 * S, 0);
    const blade2 = markNamedPart(makeMesh('fp_s_blade_upper', bladeGeo, matMetal));
    blade2.position.set(0, 0.088 * S, 0);
    blade2.rotation.y = Math.PI;
    rotorPivot.add(blade1, blade2);
    bladeGeo.dispose();
  } else if (bladeMode === 'slicing_disc') {
    const discY = L.bowlH * 0.78;
    const discGeo = makeLatheProfile([
      [0, -0.006 * S],
      [L.rBowlTop * 0.88, -0.006 * S],
      [L.rBowlTop * 0.88, 0.006 * S],
      [0, 0.006 * S]
    ], 28);
    const discMesh = markNamedPart(makeMesh('fp_slicing_disc', discGeo, matMetal));
    discMesh.position.set(0, discY, 0);
    rotorPivot.add(discMesh);
    discGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBowlTop * 0.74, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.5));
    const sliceFin = makeMesh('fp_slicing_blade_fin', finGeo, matMetal);
    sliceFin.position.set(L.rBowlTop * 0.42, discY + 0.009 * S, 0);
    sliceFin.rotation.x = 0.22;
    rotorPivot.add(sliceFin);
    finGeo.dispose();

    const graterGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
    for (let g = 0; g < 3; g++) {
      const ang = (Math.PI * 0.65) + g * 0.55;
      const grater = makeMesh(`fp_disc_grater_${g + 1}`, graterGeo, matDarkTrim);
      grater.position.set(Math.cos(ang) * L.rBowlTop * 0.52, discY + 0.007 * S, Math.sin(ang) * L.rBowlTop * 0.52);
      grater.rotation.y = -ang;
      rotorPivot.add(grater);
    }
    graterGeo.dispose();
  } else {
    for (const [tag, rotY, yOff] of [['a', 0, 0.052 * S], ['b', Math.PI, 0.082 * S]]) {
      const paddleGeo = makeTaperedTube([
        [0.018 * S, yOff, 0],
        [0.072 * S, yOff + 0.008 * S, 0.022 * S],
        [0.135 * S, yOff - 0.006 * S, 0.014 * S],
        [0.156 * S, yOff - 0.014 * S, -0.018 * S]
      ], [0.018 * S, 0.020 * S, 0.016 * S, 0.012 * S], 12, 8, {
        profile: 'strap',
        aspect: 1.4,
        widthHint: [0, 1, 0],
        capEnds: true
      });
      const paddle = markNamedPart(makeMesh(`fp_dough_paddle_${tag}`, paddleGeo, matBody));
      paddle.rotation.y = rotY;
      rotorPivot.add(paddle);
      paddleGeo.dispose();
    }
  }

  // 8. Locking Lid, Sealing Gasket, Feed Chute & Removable Pusher
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidY, 0], {
    role: 'lid_twist',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-30, 30] }
  }));

  const gasketRing = makeMesh('fp_lid_gasket', new THREE.TorusGeometry(L.rBowlTop, 0.010 * S, 8, 28), matRubber);
  gasketRing.rotation.x = Math.PI * 0.5;
  lidPivot.add(gasketRing);

  const lidDomeGeo = makeLatheProfile([
    [L.rBowlTop + 0.006 * S, -0.004 * S],
    [L.rBowlTop + 0.006 * S, 0.016 * S],
    [L.rBowlTop * 0.88, L.lidDomeH * 0.62],
    [L.rBowlTop * 0.58, L.lidDomeH * 0.94],
    [0, L.lidDomeH]
  ], 32);
  const lidDome = markNamedPart(makeMesh('fp_lid_dome', lidDomeGeo, matGlass, false));
  lidPivot.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimRing = makeMesh('fp_lid_chrome_ring', new THREE.TorusGeometry(L.rBowlTop + 0.006 * S, 0.009 * S, 8, 28), matMetal);
  lidRimRing.rotation.x = Math.PI * 0.5;
  lidRimRing.position.set(0, 0.012 * S, 0);
  lidPivot.add(lidRimRing);

  const lidLockTab = makeMesh('fp_lid_lock_tab', makeRoundedBox(0.044 * S, 0.032 * S, 0.062 * S, 0.008 * S, 2, 2.5), matDarkTrim);
  lidLockTab.position.set(L.rBowlTop + 0.014 * S, 0.008 * S, 0);
  lidPivot.add(lidLockTab);

  const chuteGeo = makeLatheProfile([
    [L.rChute, -0.018 * S],
    [L.rChute, L.chuteH - 0.008 * S],
    [L.rChute + 0.006 * S, L.chuteH],
    [L.rChute - 0.006 * S, L.chuteH]
  ], 22);
  const chuteMesh = markNamedPart(makeMesh('fp_feed_chute', chuteGeo, matGlass, false));
  chuteMesh.position.set(L.chuteX, L.chuteBaseY - L.lidY, L.chuteZ);
  lidPivot.add(chuteMesh);
  chuteGeo.dispose();

  const chuteCollar = makeMesh('fp_chute_rim_collar', new THREE.TorusGeometry(L.rChute + 0.003 * S, 0.007 * S, 8, 22), matMetal);
  chuteCollar.rotation.x = Math.PI * 0.5;
  chuteCollar.position.set(L.chuteX, L.chuteTopY - L.lidY, L.chuteZ);
  lidPivot.add(chuteCollar);

  if (hasFeedPusher) {
    const pusherPivot = markNamedPart(mountPivotAtLocal('pusher_pivot', lidPivot, [L.chuteX, L.chuteTopY - L.lidY, L.chuteZ], {
      role: 'pusher_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [0, 0.14 * S] }
    }));

    const pusherGeo = makeLatheProfile([
      [0, -L.chuteH * 0.72],
      [L.rChute * 0.76, -L.chuteH * 0.72],
      [L.rChute * 0.78, 0.012 * S],
      [L.rChute * 1.12, 0.022 * S],
      [L.rChute * 1.12, 0.036 * S],
      [L.rChute * 0.88, 0.044 * S],
      [0, 0.044 * S]
    ], 22);
    pusherPivot.add(markNamedPart(makeMesh('fp_feed_pusher', pusherGeo, matDarkTrim)));
    pusherGeo.dispose();

    const pusherGrip = makeMesh('fp_pusher_grip_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.rChute * 1.25, 0.018 * S, 0.024 * S, 0.006 * S, 2, 2.5)), matMetal);
    pusherGrip.position.set(0, 0.048 * S, 0);
    pusherPivot.add(pusherGrip);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, L.totalTopY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bowlFloorY + L.bowlH * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(motorMesh, {
    name: 'col_processor_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlMesh, {
    name: 'col_processor_bowl',
    type: 'capsule',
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