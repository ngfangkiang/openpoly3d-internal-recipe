// Asset: vinyl_turntable_record_arm | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vinyl_turntable_record_arm',
  name: 'Vinyl Turntable Record Arm',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'articulated_mechanism', 'customizable_colorway', 'night_glow'],
  sceneTags: ['retro', 'turntable', 'vinyl', 'record_arm', 'tonearm', 'audio', 'hifi', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed deck dock next to the tonearm rest for a stylus brush or weight puck',
    top_stack: 'Flat front plinth deck area for placing small audio accessories or 45 RPM adapter',
    slot_1: 'Cartridge tip tracking anchor at the end of the articulated tonearm headshell'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'studio_silver', 'midnight_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.50,
      max: 0.72,
      step: 0.02
    },
    armStyle: {
      type: 'select',
      group: 'structure',
      default: 's_curve',
      options: ['s_curve', 'straight']
    },
    hasStrobeLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Walnut S-Arm',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        armLength: 0.60,
        armStyle: 's_curve',
        hasStrobeLamp: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Straight Deck',
      values: {
        colorway: 'studio_silver',
        accentColor: '',
        armLength: 0.50,
        armStyle: 'straight',
        hasStrobeLamp: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Broadcast 12-Inch Arm',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        armLength: 0.72,
        armStyle: 's_curve',
        hasStrobeLamp: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Studio Active',
      values: {
        colorway: 'midnight_carbon',
        accentColor: '#00E5FF',
        armLength: 0.62,
        armStyle: 's_curve',
        hasStrobeLamp: true,
        openAmount: 0.8,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Straight Reference Arm',
      values: {
        colorway: 'studio_silver',
        accentColor: '#FF9E2C',
        armLength: 0.56,
        armStyle: 'straight',
        hasStrobeLamp: true,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vintage_vinyl_platter',
    'analog_phono_preamp',
    'vinyl_record_sleeve_rack',
    'retro_studio_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'studio_silver', 'midnight_carbon'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.50, 0.72, 0.60);
  const armStyle = pick(options.armStyle, ['s_curve', 'straight'], 's_curve');
  const hasStrobeLamp = options.hasStrobeLamp !== undefined ? Boolean(options.hasStrobeLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, armLength, armStyle, hasStrobeLamp, openAmount, nightMode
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
    walnut_brass: {
      plinth: '#7C4E2B',
      deck: '#323740',
      metal: '#C4CDD8',
      hardware: '#D4A24C',
      trim: '#2B3038',
      cartridge: '#C93B4B',
      led: '#FF9E2C'
    },
    studio_silver: {
      plinth: '#A8B2BE',
      deck: '#454D58',
      metal: '#DCE3EB',
      hardware: '#B8C4D0',
      trim: '#2E343D',
      cartridge: '#2F6FD6',
      led: '#00E5FF'
    },
    midnight_carbon: {
      plinth: '#2E333C',
      deck: '#22262E',
      metal: '#8D99A8',
      hardware: '#D4A24C',
      trim: '#1D2027',
      cartridge: '#FF3B6B',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.044;
  const plinthW = 0.42;
  const plinthH = 0.092;
  const plinthD = armLength + 0.38;
  const deckTopY = footH + plinthH;
  const topPlateH = 0.014;
  const deckSurfaceY = deckTopY + topPlateH;
  const gimbalZ = -plinthD * 0.5 + 0.27;
  const baseFlangeH = 0.042;
  const vtaCollarH = 0.032;
  const gimbalBaseY = deckSurfaceY + baseFlangeH + vtaCollarH - 0.008;
  const yokeBearingH = 0.072;
  const rFlange = 0.118;
  const rTube = 0.0135;
  const rWeight = 0.040;
  const rDial = 0.030;
  const rFoot = 0.042;
  const rLamp = 0.022;
  const rPost = 0.011;
  const rearStubLen = 0.165;
  const restZ = gimbalZ + armLength * 0.44;
  const restX = armStyle === 's_curve' ? -0.024 : 0.0;
  const smoothG2 = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const L = strictLayout({
    footH, plinthW, plinthH, plinthD, deckTopY, topPlateH, deckSurfaceY,
    gimbalZ, baseFlangeH, vtaCollarH, gimbalBaseY, yokeBearingH,
    rFlange, rTube, rWeight, rDial, rFoot, rLamp, rPost,
    armLength, rearStubLen, restZ, restX, smoothG2
  });

  const isWood = colorway === 'walnut_brass';
  const matPlinth = makeMat('mat_arm_plinth', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.plinth,
    roughness: isWood ? 0.72 : 0.34,
    metalness: isWood ? 0.03 : 0.44,
    hdrMetalness: isWood ? 0.05 : 0.78,
    microKind: isWood ? 'wood' : 'carbon_weave'
  });
  const matDeck = makeMat('mat_arm_deck', 'secondary_trim', {
    color: pal.deck,
    roughness: 0.46,
    metalness: 0.32,
    hdrMetalness: 0.62,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_arm_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_arm_brass', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_arm_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCartridge = makeMat('mat_arm_cartridge', 'cloth_accent', {
    color: pal.cartridge,
    roughness: 0.14,
    metalness: 0.14,
    clearcoat: 0.55
  });
  const matLed = makeMat('mat_arm_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', {
    color: '#C93B4B',
    roughness: 0.36,
    metalness: 0.12
  });
  const matRcaWhite = makeMat('mat_rca_white', 'secondary_trim', {
    color: '#EEF5FB',
    roughness: 0.36,
    metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_arm_plinth) matByName.mat_arm_plinth.color.set(p.plinth);
    if (matByName.mat_arm_deck) matByName.mat_arm_deck.color.set(p.deck);
    if (matByName.mat_arm_metal) matByName.mat_arm_metal.color.set(p.metal);
    if (matByName.mat_arm_brass) matByName.mat_arm_brass.color.set(p.hardware);
    if (matByName.mat_arm_rubber) matByName.mat_arm_rubber.color.set(p.trim);
    if (matByName.mat_arm_cartridge) matByName.mat_arm_cartridge.color.set(p.cartridge);
    if (matByName.mat_arm_led) {
      matByName.mat_arm_led.color.set(lHex);
      setDayEmissive(matByName.mat_arm_led, lHex, 0.22);
      setNightEmissive(matByName.mat_arm_led, lHex, 1.45);
    }
  });

  // 1. Plinth & Isolation Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016, 2, L.smoothG2);
  const plinthMesh = markNamedPart(makeMesh('arm_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036, L.topPlateH, L.plinthD - 0.036, 0.008, 2, 2.5));
  const topDeckMesh = markNamedPart(makeMesh('arm_top_deck', topDeckGeo, matDeck));
  topDeckMesh.position.set(0, L.deckTopY + L.topPlateH * 0.5 - 0.002, 0);
  animGroup.add(topDeckMesh);
  topDeckGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.86, 0], [L.rFoot, L.footH * 0.28],
    [L.rFoot * 0.92, L.footH * 0.72], [L.rFoot * 0.78, L.footH + 0.010], [0, L.footH + 0.010]
  ], 18);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.03, 0], [L.rFoot * 1.03, 0.010], [0, 0.010]
  ], 18);
  for (const [fx, fTagX] of [[-1, 'r'], [1, 'l']]) {
    for (const [fz, fTagZ] of [[-1, 'b'], [1, 'f']]) {
      const xPos = fx * (L.plinthW * 0.5 - 0.068);
      const zPos = fz * (L.plinthD * 0.5 - 0.082);
      const foot = makeMesh(`isolation_foot_${fTagX}_${fTagZ}`, footGeo, matRubber);
      foot.position.set(xPos, 0, zPos);
      animGroup.add(foot);

      const collar = makeMesh(`foot_collar_${fTagX}_${fTagZ}`, footCollarGeo, matBrass);
      collar.position.set(xPos, L.footH * 0.45, zPos);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // Front Hi-Fi Nameplate & LED Bar (+Z)
  const frontBezelGeo = makeRecessedPanel(0.22, 0.044, 0.018, 0.010, 0.008, 0.004, { face: '+z' });
  const frontBezel = markNamedPart(makeMesh('front_spec_bezel', frontBezelGeo, matDeck));
  frontBezel.position.set(0.03, L.footH + L.plinthH * 0.52, L.plinthD * 0.5 + 0.003);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_arm_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HI-FI TONEARM MK-II', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRECISION GIMBAL · DIRECT TRACK', w * 0.5, h * 0.74, w - 36);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.22, transparent: false });
  mountSurfaceDecal('front_spec_decal', frontBezel, matBadgeDecal, [0.195, 0.032], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const frontLedGeo = makeRoundedBox(0.056, 0.010, 0.012, 0.003, 1, 2.4);
  const frontLed = markNamedPart(makeMesh('front_status_led', frontLedGeo, matLed, false));
  frontLed.position.set(-0.135, L.footH + L.plinthH * 0.52, L.plinthD * 0.5 + 0.002);
  animGroup.add(frontLed);
  frontLedGeo.dispose();

  // Rear RCA Terminal Panel (-Z back_34 polish)
  const rearBayGeo = makeRecessedPanel(0.24, 0.054, 0.020, 0.012, 0.010, 0.004, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_rca_bay', rearBayGeo, matRubber));
  rearBay.position.set(0, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.012], [0.009, 0.012], [0.009, 0.024], [0, 0.024]
  ], 14);
  const rcaCoreGeo = makeLatheProfile([
    [0, 0], [0.007, 0], [0.007, 0.026], [0, 0.026]
  ], 10);
  for (const [rx, rTag, rMat] of [[-0.068, 'l', matRcaWhite], [-0.022, 'r', matRcaRed]]) {
    const jack = makeMesh(`rear_rca_jack_${rTag}`, rcaJackGeo, matBrass);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(rx, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002);
    animGroup.add(jack);

    const ring = makeMesh(`rear_rca_ring_${rTag}`, rcaCoreGeo, rMat);
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.set(rx, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.004);
    animGroup.add(ring);
  }
  const gndLug = makeMesh('rear_ground_lug', rcaJackGeo, matBrass);
  gndLug.rotation.x = -Math.PI * 0.5;
  gndLug.position.set(0.058, L.footH + L.plinthH * 0.52, -L.plinthD * 0.5 - 0.002);
  animGroup.add(gndLug);
  rcaJackGeo.dispose();
  rcaCoreGeo.dispose();

  // 2. Tonearm Base Escutcheon, VTA Ring & Anti-Skate Dial
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, L.baseFlangeH * 0.42],
    [L.rFlange * 0.86, L.baseFlangeH * 0.72], [L.rFlange * 0.72, L.baseFlangeH], [0, L.baseFlangeH]
  ], 28);
  const flangeMesh = markNamedPart(makeMesh('arm_base_flange', flangeGeo, matMetal));
  flangeMesh.position.set(0, L.deckSurfaceY - 0.006, L.gimbalZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.010, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const screw = makeMesh(`base_bolt_${i + 1}`, screwGeo, matBrass);
    screw.position.set(
      Math.cos(ang) * L.rFlange * 0.86,
      L.deckSurfaceY + L.baseFlangeH * 0.42,
      L.gimbalZ + Math.sin(ang) * L.rFlange * 0.86
    );
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const vtaGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 0.74, 0], [L.rFlange * 0.76, L.vtaCollarH * 0.5],
    [L.rFlange * 0.72, L.vtaCollarH], [0, L.vtaCollarH]
  ], 24);
  const vtaRing = markNamedPart(makeMesh('vta_adjust_ring', vtaGeo, matRubber));
  vtaRing.position.set(0, L.deckSurfaceY + L.baseFlangeH - 0.010, L.gimbalZ);
  animGroup.add(vtaRing);
  vtaGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.028], [L.rDial * 0.90, 0.036], [0, 0.036]
  ], 20);
  const antiSkateDial = markNamedPart(makeMesh('anti_skate_dial', dialGeo, matBrass));
  antiSkateDial.position.set(L.rFlange + 0.026, L.deckSurfaceY - 0.006, L.gimbalZ + 0.018);
  animGroup.add(antiSkateDial);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_antiskate_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const ticks = ['0', '1', '2', '3'];
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI * 0.75 + i * (Math.PI * 0.5);
      ctx2d.fillText(ticks[i], cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * h * 0.28, 34);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.18 });
  mountSurfaceDecal('anti_skate_dial_face', antiSkateDial, matDialDecal, [L.rDial * 1.66, L.rDial * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 3. Cueing Lever (hinge_mechanism baseline lever_pivot) & Tonearm Rest
  const leverHousingGeo = makeRoundedBox(0.036, 0.044, 0.042, 0.008, 1, 2.4);
  const leverHousing = makeMesh('cue_lever_housing', leverHousingGeo, matRubber);
  leverHousing.position.set(-L.rFlange + 0.004, L.deckSurfaceY + 0.016, L.gimbalZ + 0.072);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.rFlange - 0.008, L.deckSurfaceY + 0.026, L.gimbalZ + 0.072
  ], {
    role: 'cue_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.55, 0, 0] });

  const leverStem = makeStrutBetween('cue_lever_stem', [0, 0, 0], [-0.026, 0.024, 0.056], [0.006, 0.005], matMetal, {
    embedA: 0.008, embedB: 0.006, radialSeg: 10, parent: leverOffset
  });
  markNamedPart(leverStem);
  const leverTipGeo = makeRoundedBox(0.022, 0.014, 0.030, 0.005, 1, 2.4);
  const leverTip = makeMesh('cue_lever_handle', leverTipGeo, matRubber);
  leverTip.position.set(-0.026, 0.026, 0.060);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  const liftArcGeo = makeTaperedTube([
    [-0.068, L.gimbalBaseY + L.yokeBearingH - 0.024, L.gimbalZ + 0.115],
    [-0.015, L.gimbalBaseY + L.yokeBearingH - 0.022, L.gimbalZ + 0.125],
    [0.048, L.gimbalBaseY + L.yokeBearingH - 0.024, L.gimbalZ + 0.112]
  ], 0.007, 12, 8, { profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
  const liftArc = makeMesh('cue_lift_cradle', liftArcGeo, matRubber);
  animGroup.add(liftArc);
  liftArcGeo.dispose();

  makeStrutBetween('cue_lift_piston', [-0.015, L.deckSurfaceY - 0.006, L.gimbalZ + 0.125], [-0.015, L.gimbalBaseY + L.yokeBearingH - 0.024, L.gimbalZ + 0.125], 0.008, matMetal, {
    embedA: 0.008, embedB: 0.008, radialSeg: 10, parent: animGroup
  });

  // Tonearm Rest Stanchion & Clip
  const restCollarGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.020, 0.018], [0, 0.018]
  ], 14);
  const restCollar = makeMesh('arm_rest_collar', restCollarGeo, matMetal);
  restCollar.position.set(L.restX, L.deckSurfaceY - 0.004, L.restZ);
  animGroup.add(restCollar);
  restCollarGeo.dispose();

  const restTopY = L.gimbalBaseY + L.yokeBearingH - L.rTube - 0.006;
  makeStrutBetween('arm_rest_post', [L.restX, L.deckSurfaceY, L.restZ], [L.restX, restTopY, L.restZ], L.rPost, matMetal, {
    embedA: 0.010, embedB: 0.008, radialSeg: 12, parent: animGroup
  });
  const restClipGeo = makeTaperedTube([
    [L.restX - 0.020, restTopY + 0.024, L.restZ],
    [L.restX - 0.018, restTopY + 0.004, L.restZ],
    [L.restX, restTopY - 0.002, L.restZ],
    [L.restX + 0.018, restTopY + 0.004, L.restZ],
    [L.restX + 0.020, restTopY + 0.024, L.restZ]
  ], 0.0065, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const restClip = markNamedPart(makeMesh('arm_rest_clip', restClipGeo, matRubber));
  animGroup.add(restClip);
  restClipGeo.dispose();

  // 4. Articulated Gimbal Yaw & Pitch Tonearm Chain (Zeroed Rest Pose)
  const armYawPivot = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', animGroup, [0, L.gimbalBaseY, L.gimbalZ], {
    role: 'tonearm_sweep',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 8] },
    defaultOpenRatio: openAmount
  }));
  const armYawOffset = makeOffsetGroup(armYawPivot, 'arm_yaw_offset', { rot: [0, -openAmount * 0.44, 0] });

  const yokeBaseGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.068, 0.018], [0.058, 0.024], [0, 0.024]
  ], 20);
  const yokeBase = makeMesh('gimbal_yoke_base', yokeBaseGeo, matMetal);
  yokeBase.position.set(0, -0.006, 0);
  armYawOffset.add(yokeBase);
  yokeBaseGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.yokeBearingH + 0.032, 0.044, 0.007, 1, 2.5));
  const bearingCapGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.016, 0.010], [0.010, 0.016], [0, 0.016]
  ], 14);
  for (const [sx, sTag] of [[-1, 'r'], [1, 'l']]) {
    const pillar = makeMesh(`gimbal_pillar_${sTag}`, pillarGeo, matMetal);
    pillar.position.set(sx * 0.054, L.yokeBearingH * 0.56, 0);
    armYawOffset.add(pillar);

    const cap = makeMesh(`gimbal_bearing_${sTag}`, bearingCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * 0.064, L.yokeBearingH, 0);
    armYawOffset.add(cap);
  }
  const yokeArchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132, 0.020, 0.042, 0.007, 1, 2.5));
  const yokeArch = markNamedPart(makeMesh('gimbal_yoke_arch', yokeArchGeo, matMetal));
  yokeArch.position.set(0, L.yokeBearingH + 0.044, 0);
  armYawOffset.add(yokeArch);
  const topTensionCap = makeMesh('gimbal_top_cap', bearingCapGeo, matBrass);
  topTensionCap.position.set(0, L.yokeBearingH + 0.052, 0);
  armYawOffset.add(topTensionCap);
  pillarGeo.dispose();
  bearingCapGeo.dispose();
  yokeArchGeo.dispose();

  const cueLiftAngle = openAmount > 0.05 && openAmount < 0.75 ? -0.14 : 0.0;
  const armPitchPivot = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', armYawOffset, [0, L.yokeBearingH, 0], {
    role: 'tonearm_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 6] },
    defaultOpenRatio: 0
  }));
  const armPitchOffset = makeOffsetGroup(armPitchPivot, 'arm_pitch_offset', { rot: [cueLiftAngle, 0, 0] });

  const barrelGeo = makeLatheProfile([
    [0, -0.042], [0.028, -0.042], [0.032, -0.032], [0.032, 0.032], [0.028, 0.042], [0, 0.042]
  ], 18);
  const gimbalBarrel = markNamedPart(makeMesh('gimbal_bearing_barrel', barrelGeo, matRubber));
  gimbalBarrel.rotation.z = Math.PI * 0.5;
  armPitchOffset.add(gimbalBarrel);
  barrelGeo.dispose();

  // Rear Stub & Counterweight (-Z)
  makeStrutBetween('counterweight_stub', [0, 0, 0], [0, 0, -L.rearStubLen], L.rTube * 0.96, matMetal, {
    embedA: 0.012, embedB: 0.006, radialSeg: 14, parent: armPitchOffset
  });
  const weightGeo = makeLatheProfile([
    [0, -0.048], [L.rWeight * 0.92, -0.048], [L.rWeight, -0.040],
    [L.rWeight, 0.040], [L.rWeight * 0.92, 0.048], [0, 0.048]
  ], 24);
  const counterweight = markNamedPart(makeMesh('tonearm_counterweight', weightGeo, matBrass));
  counterweight.rotation.x = Math.PI * 0.5;
  counterweight.position.set(0, 0, -L.rearStubLen * 0.64);
  armPitchOffset.add(counterweight);
  weightGeo.dispose();

  const forceDialGeo = makeLatheProfile([
    [0, -0.014], [L.rWeight * 0.84, -0.014], [L.rWeight * 0.88, 0],
    [L.rWeight * 0.84, 0.014], [0, 0.014]
  ], 20);
  const forceDial = makeMesh('tracking_force_dial', forceDialGeo, matRubber);
  forceDial.rotation.x = Math.PI * 0.5;
  forceDial.position.set(0, 0, -L.rearStubLen * 0.64 + 0.056);
  armPitchOffset.add(forceDial);
  forceDialGeo.dispose();

  // Tonearm Wand (+Z: S-curve vs Straight structure knob)
  const wandPts = armStyle === 's_curve'
    ? [
      [0, 0, 0.010],
      [0, 0, L.armLength * 0.22],
      [-0.026, 0, L.armLength * 0.44],
      [-0.022, 0, L.armLength * 0.68],
      [0.016, 0, L.armLength * 0.86],
      [0.044, 0, L.armLength]
    ]
    : [
      [0, 0, 0.010],
      [0, 0, L.armLength * 0.35],
      [0, 0, L.armLength * 0.72],
      [0, 0, L.armLength]
    ];
  const wandRadii = armStyle === 's_curve'
    ? [L.rTube * 1.08, L.rTube, L.rTube * 0.96, L.rTube * 0.92, L.rTube * 0.88, L.rTube * 0.86]
    : [L.rTube * 1.15, L.rTube * 1.02, L.rTube * 0.90, L.rTube * 0.84];
  const wandGeo = makeTaperedTube(wandPts, wandRadii, 28, 14, { capEnds: true });
  const wandMesh = markNamedPart(makeMesh('tonearm_wand', wandGeo, matMetal));
  armPitchOffset.add(wandMesh);
  wandGeo.dispose();

  if (armStyle === 'straight') {
    const damperGeo = makeLatheProfile([
      [0, -0.022], [L.rTube * 1.65, -0.022], [L.rTube * 1.78, 0], [L.rTube * 1.65, 0.022], [0, 0.022]
    ], 16);
    const damperCollar = markNamedPart(makeMesh('straight_resonance_damper', damperGeo, matBrass));
    damperCollar.rotation.x = Math.PI * 0.5;
    damperCollar.position.set(0, 0, L.armLength * 0.38);
    armPitchOffset.add(damperCollar);
    damperGeo.dispose();

    const braceGeo = makeRoundedBox(0.036, 0.012, 0.044, 0.004, 1, 2.4);
    const brace = makeMesh('straight_gimbal_brace', braceGeo, matRubber);
    brace.position.set(0, 0, L.armLength * 0.14);
    armPitchOffset.add(brace);
    braceGeo.dispose();
  }

  // Headshell, Finger Lift, Cartridge & Diamond Stylus
  const tipPos = wandPts[wandPts.length - 1];
  const headYaw = armStyle === 's_curve' ? 0.34 : 0.36;
  const headshellGroup = makeOffsetGroup(armPitchOffset, 'headshell_mount_offset', {
    rot: [0, headYaw, 0],
    pos: [tipPos[0], tipPos[1], tipPos[2]]
  });

  const lockNutGeo = makeLatheProfile([
    [0, -0.014], [L.rTube * 1.48, -0.014], [L.rTube * 1.56, 0], [L.rTube * 1.48, 0.016], [0, 0.016]
  ], 16);
  const lockNut = makeMesh('headshell_lock_collar', lockNutGeo, matBrass);
  lockNut.rotation.x = Math.PI * 0.5;
  headshellGroup.add(lockNut);
  lockNutGeo.dispose();

  const shellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026, 0.010], [0.026, 0.010], [0.022, 0.098], [-0.022, 0.098]
  ], 0.016, 0.004, { axis: 'y', cornerRadius: 0.007, bevelSegments: 2 }));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', shellGeo, matRubber));
  headshell.position.set(0, 0.004, 0.004);
  headshellGroup.add(headshell);
  shellGeo.dispose();

  const screwCapGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.008, 8);
  for (const sx of [-0.011, 0.011]) {
    const hsScrew = makeMesh(`headshell_bolt_${sx > 0 ? 'l' : 'r'}`, screwCapGeo, matBrass);
    hsScrew.position.set(sx, 0.015, 0.058);
    headshellGroup.add(hsScrew);
  }
  screwCapGeo.dispose();

  const liftGeo = makeTaperedTube([
    [0.018, 0.008, 0.056],
    [0.044, 0.014, 0.068],
    [0.058, 0.030, 0.084]
  ], [0.0045, 0.004, 0.0035], 12, 8, { capEnds: true });
  const fingerLift = markNamedPart(makeMesh('headshell_finger_lift', liftGeo, matMetal));
  headshellGroup.add(fingerLift);
  liftGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.030, 0.058, 0.006, 1, 2.5));
  const cartridge = markNamedPart(makeMesh('phono_cartridge', cartGeo, matCartridge));
  cartridge.position.set(0, -0.016, 0.058);
  headshellGroup.add(cartridge);
  cartGeo.dispose();

  const stylusGuardGeo = makeRoundedBox(0.030, 0.014, 0.030, 0.004, 1, 2.4);
  const stylusGuard = makeMesh('stylus_housing', stylusGuardGeo, matRubber);
  stylusGuard.position.set(0, -0.030, 0.072);
  headshellGroup.add(stylusGuard);
  stylusGuardGeo.dispose();

  makeStrutBetween('stylus_cantilever', [0, -0.034, 0.074], [0, -0.050, 0.088], [0.0028, 0.0018], matMetal, {
    embedA: 0.004, embedB: 0.003, radialSeg: 6, parent: headshellGroup
  });
  const diamondGeo = new THREE.OctahedronGeometry(0.0055, 0);
  const diamondTip = makeMesh('diamond_stylus_tip', diamondGeo, matLed, false);
  diamondTip.position.set(0, -0.052, 0.089);
  headshellGroup.add(diamondTip);
  diamondGeo.dispose();

  // 5. Optional Pop-Up Target Stylus Strobe Lamp (structure knob)
  if (hasStrobeLamp) {
    const lampX = -L.plinthW * 0.5 + 0.072;
    const lampZ = L.plinthD * 0.5 - 0.105;
    const lampCollarGeo = makeLatheProfile([
      [0, 0], [L.rLamp * 1.35, 0], [L.rLamp * 1.25, 0.014], [0, 0.014]
    ], 16);
    const lampCollar = makeMesh('strobe_lamp_collar', lampCollarGeo, matBrass);
    lampCollar.position.set(lampX, L.deckSurfaceY - 0.004, lampZ);
    animGroup.add(lampCollar);
    lampCollarGeo.dispose();

    const lampTowerGeo = makeLatheProfile([
      [0, 0], [L.rLamp, 0], [L.rLamp * 0.92, 0.088], [L.rLamp * 0.78, 0.098], [0, 0.098]
    ], 18);
    const lampTower = markNamedPart(makeMesh('strobe_lamp_tower', lampTowerGeo, matMetal));
    lampTower.position.set(lampX, L.deckSurfaceY + 0.006, lampZ);
    animGroup.add(lampTower);
    lampTowerGeo.dispose();

    const lampHoodGeo = makeRoundedBox(0.038, 0.026, 0.044, 0.006, 1, 2.5);
    const lampHood = makeMesh('strobe_lamp_hood', lampHoodGeo, matRubber);
    lampHood.position.set(lampX + 0.008, L.deckSurfaceY + 0.096, lampZ - 0.006);
    lampHood.rotation.y = 0.45;
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampLensGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.008, 12);
    const lampLens = markNamedPart(makeMesh('strobe_lamp_lens', lampLensGeo, matLed, false));
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.rotation.z = -0.45;
    lampLens.position.set(lampX + 0.018, L.deckSurfaceY + 0.094, lampZ - 0.022);
    animGroup.add(lampLens);
    lampLensGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.11, L.deckSurfaceY, L.restZ + 0.08], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0.06, L.deckSurfaceY, L.plinthD * 0.5 - 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', headshellGroup, [0, -0.052, 0.089], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_arm_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([wandMesh, headshell, counterweight], {
    name: 'col_tonearm_boom',
    type: 'box',
    parentNode: armPitchOffset,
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