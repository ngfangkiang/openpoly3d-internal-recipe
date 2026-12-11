// Asset: magnetic_knife_strip | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted artisan magnetic knife strip with twin neodymium rails, brass end-caps, optional side utensil hook arms, under-bar LED, and sculpted chef knife sets.
export const meta = {
  id: 'magnetic_knife_strip',
  name: 'Magnetic Knife Strip',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'back-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'tool_rack', 'magnetic_mount', 'customizable_colorway'],
  sceneTags: ['kitchen', 'knife', 'magnetic', 'organizer', 'wall_mount', 'interior', 'culinary', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left magnetic mounting zone on front rail for kitchen knives or steel utensils',
    slot_2: 'Center magnetic mounting zone on front rail for chef knives or cleavers',
    slot_3: 'Right magnetic mounting zone on front rail for paring knives or shears',
    top_stack: 'Top ledge center of the knife strip for small timers or lightweight spice tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_oak', 'matte_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stripWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.36,
      max: 0.68,
      step: 0.04
    },
    knifeSet: {
      type: 'select',
      group: 'structure',
      default: 'chef_trio',
      options: ['empty', 'chef_trio', 'full_pro']
    },
    hasHookRails: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Chef Trio',
      values: { colorway: 'walnut_brass', accentColor: '', stripWidth: 0.50, knifeSet: 'chef_trio', hasHookRails: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Oak Strip',
      values: { colorway: 'nordic_oak', accentColor: '', stripWidth: 0.36, knifeSet: 'empty', hasHookRails: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pro Chef Rack',
      values: { colorway: 'matte_steel', accentColor: '', stripWidth: 0.68, knifeSet: 'full_pro', hasHookRails: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Under-Cabinet Glow Bar',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', stripWidth: 0.56, knifeSet: 'full_pro', hasHookRails: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Steel Trio',
      values: { colorway: 'matte_steel', accentColor: '#00E5FF', stripWidth: 0.44, knifeSet: 'chef_trio', hasHookRails: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'butcher_block_chopping_board',
    'wall_spice_shelf_rack',
    'countertop_utensil_crock',
    'cast_iron_skillet_hanger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'matte_steel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stripWidth = clamp(options.stripWidth, 0.36, 0.68, 0.50);
  const knifeSet = pick(options.knifeSet, ['empty', 'chef_trio', 'full_pro'], 'chef_trio');
  const hasHookRails = options.hasHookRails !== undefined ? Boolean(options.hasHookRails) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, stripWidth, knifeSet, hasHookRails, nightMode, scale: scaleVal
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
    walnut_brass: { body: '#7A4E2D', trim: '#D4A24C', steel: '#C8D3DE', iron: '#3A414A', handle: '#4E2F1B', glow: '#FF9E2C' },
    nordic_oak:   { body: '#C9A272', trim: '#B8C4D0', steel: '#D2DCE6', iron: '#4B535E', handle: '#6E4726', glow: '#FFF0A8' },
    matte_steel:  { body: '#3B424D', trim: '#B8C4D0', steel: '#CFD9E3', iron: '#252A32', handle: '#2B3038', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barW = stripWidth * S;
  const barH = 0.068 * S;
  const barD = 0.028 * S;
  const endCapW = 0.020 * S;
  const railH = 0.011 * S;
  const railD = 0.006 * S;
  const railYOffset = 0.016 * S;
  const magnetFrontZ = barD * 0.5 + 0.0045 * S;
  const backPlateD = 0.006 * S;
  const hookArmLen = 0.068 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, barW, barH, barD, endCapW, railH, railD, railYOffset,
    magnetFrontZ, backPlateD, hookArmLen, smoothVal
  });

  const matBody = makeMat('mat_strip_wood', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'matte_steel' ? 0.58 : 0.72,
    metalness: colorway === 'matte_steel' ? 0.22 : 0.02,
    microKind: colorway === 'matte_steel' ? 'metal' : 'wood'
  });
  const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_blade', 'metal_hardware', {
    color: pal.steel, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80
  });
  const matHandle = makeMat('mat_knife_handle', 'wood_natural', {
    color: pal.handle, roughness: 0.66, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: '#262A30', roughness: 0.88, metalness: 0.0, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strip_wood) matByName.mat_strip_wood.color.set(p.body);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
    if (matByName.mat_steel_blade) matByName.mat_steel_blade.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_knife_handle) matByName.mat_knife_handle.color.set(p.handle);
    if (matByName.mat_led_glow) {
      matByName.mat_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_led_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_led_glow, gHex, 1.45);
    }
  });

  const stripBodyGroup = makeGroup('strip_body_group');
  animGroup.add(stripBodyGroup);

  const mainBarGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, L.smoothVal);
  const mainBar = markNamedPart(makeMesh('strip_main_body', mainBarGeo, matBody));
  stripBodyGroup.add(mainBar);
  mainBarGeo.dispose();

  const topInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.024 * S, 0.0045 * S, L.barD * 0.42, 0.0018 * S, 1, 2.6));
  const topInlay = markNamedPart(makeMesh('strip_top_inlay', topInlayGeo, matTrim));
  topInlay.position.set(0, L.barH * 0.5 + 0.0012 * S, 0);
  stripBodyGroup.add(topInlay);
  topInlayGeo.dispose();

  const magRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW - 0.036 * S, L.railH, L.railD, 0.0022 * S, 1, 2.5));
  const magTop = markNamedPart(makeMesh('magnet_rail_top', magRailGeo, matSteel));
  magTop.position.set(0, L.railYOffset, L.barD * 0.5 + 0.0015 * S);
  const magBot = markNamedPart(makeMesh('magnet_rail_bot', magRailGeo, matSteel));
  magBot.position.set(0, -L.railYOffset, L.barD * 0.5 + 0.0015 * S);
  stripBodyGroup.add(magTop, magBot);
  magRailGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endCapW, L.barH + 0.006 * S, L.barD + 0.006 * S, 0.006 * S, 2, 2.4));
  const rBolt = 0.0036 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.005 * S, 6);
  const rFrontScrew = 0.0048 * S;
  const frontScrewGeo = new THREE.CylinderGeometry(rFrontScrew, rFrontScrew, 0.005 * S, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const capX = sgn * (L.barW * 0.5 - L.endCapW * 0.35);
    const cap = markNamedPart(makeMesh(`strip_endcap_${tag}`, endCapGeo, matTrim));
    cap.position.set(capX, 0, 0);
    stripBodyGroup.add(cap);

    for (const [bTag, by] of [['t', L.railYOffset], ['b', -L.railYOffset]]) {
      const bolt = makeMesh(`endcap_bolt_${tag}_${bTag}`, boltGeo, matIron);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(capX + sgn * (L.endCapW * 0.5 + 0.0012 * S), by, 0);
      stripBodyGroup.add(bolt);
    }

    const frontScrew = makeMesh(`strip_front_screw_${tag}`, frontScrewGeo, matTrim);
    frontScrew.rotation.x = Math.PI * 0.5;
    frontScrew.position.set(sgn * (L.barW * 0.5 - 0.032 * S), 0, L.barD * 0.5 + 0.0015 * S);
    stripBodyGroup.add(frontScrew);
  }
  endCapGeo.dispose();
  boltGeo.dispose();
  frontScrewGeo.dispose();

  const rearBackGeo = makeRecessedPanel(L.barW - 0.032 * S, L.barH - 0.014 * S, L.backPlateD, 0.009 * S, 0.0035 * S, 0.002 * S, { upAxis: '-z' });
  const rearBack = markNamedPart(makeMesh('strip_rear_backplate', rearBackGeo, matIron));
  rearBack.position.set(0, 0, -L.barD * 0.5 - L.backPlateD * 0.35);
  stripBodyGroup.add(rearBack);
  rearBackGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.005 * S, 0.002 * S, 1, 2.6));
  const padGeo = makeRoundedBox(0.022 * S, 0.038 * S, 0.0055 * S, 0.002 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * (L.barW * 0.34);
    const brk = makeMesh(`rear_mount_bracket_${tag}`, bracketGeo, matTrim);
    brk.position.set(bx, 0, -L.barD * 0.5 - L.backPlateD * 0.72);
    stripBodyGroup.add(brk);

    const pad = makeMesh(`rear_rubber_pad_${tag}`, padGeo, matRubber);
    pad.position.set(sgn * (L.barW * 0.44), 0, -L.barD * 0.5 - L.backPlateD * 0.76);
    stripBodyGroup.add(pad);
  }
  bracketGeo.dispose();
  padGeo.dispose();

  const ledHousingGeo = makeRoundedBox(L.barW - 0.052 * S, 0.008 * S, 0.012 * S, 0.0025 * S, 1, 2.6);
  const ledHousing = markNamedPart(makeMesh('led_bar_housing', ledHousingGeo, matIron));
  ledHousing.position.set(0, -L.barH * 0.5 - 0.0025 * S, -0.002 * S);
  stripBodyGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.barW - 0.064 * S, 0.0045 * S, 0.007 * S, 0.0018 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('led_diffuser_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, -L.barH * 0.5 - 0.0055 * S, -0.001 * S);
  stripBodyGroup.add(ledStrip);
  ledStripGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.015 * S, 0.004 * S, 0.0015 * S, 1, 2.6));
  const badgePlate = markNamedPart(makeMesh('brand_badge_plate', badgePlateGeo, matTrim));
  badgePlate.position.set(0, 0, L.barD * 0.5 + 0.0012 * S);
  stripBodyGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_brand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER CHEF', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('brand_badge_decal', badgePlate, matBadgeDecal, [0.052 * S, 0.012 * S], {
    face: '+z',
    surfaceOffset: 0.0012 * S,
    parent: stripBodyGroup
  });

  if (hasHookRails) {
    const finialGeo = makeLatheProfile([
      [0, 0], [0.0075 * S, 0.002 * S], [0.0085 * S, 0.009 * S], [0.005 * S, 0.015 * S], [0, 0.017 * S]
    ], 10);
    const rHook = 0.0026 * S;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const xStart = sgn * (L.barW * 0.5 + L.endCapW * 0.05);
      const xEnd = sgn * (L.barW * 0.5 + L.hookArmLen);
      const armY = -0.012 * S;
      const armZ = 0.004 * S;

      makeStrutBetween(`hook_arm_${tag}`, [xStart, armY, armZ], [xEnd, armY, armZ], 0.0048 * S, matTrim, {
        parent: animGroup, embed: 0.010 * S, radialSeg: 10
      });
      makeStrutBetween(`hook_brace_${tag}`, [xStart, 0.016 * S, armZ], [xStart + sgn * L.hookArmLen * 0.55, armY, armZ], 0.0032 * S, matIron, {
        parent: animGroup, embed: 0.008 * S, radialSeg: 8
      });

      const finial = makeMesh(`hook_finial_${tag}`, finialGeo, matTrim);
      finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      finial.position.set(xEnd - sgn * 0.003 * S, armY, armZ);
      animGroup.add(finial);

      for (const [hi, frac] of [[1, 0.36], [2, 0.74]]) {
        const hx = xStart + sgn * (L.hookArmLen * frac);
        const hookPts = [
          [hx, armY + 0.007 * S, armZ - 0.004 * S],
          [hx, armY + 0.009 * S, armZ + 0.004 * S],
          [hx, armY - 0.002 * S, armZ + 0.007 * S],
          [hx, armY - 0.022 * S, armZ + 0.004 * S],
          [hx, armY - 0.034 * S, armZ + 0.011 * S],
          [hx, armY - 0.032 * S, armZ + 0.022 * S],
          [hx, armY - 0.022 * S, armZ + 0.024 * S]
        ];
        const hookGeo = makeTaperedTube(hookPts, [rHook, rHook, rHook, rHook, rHook, rHook * 0.92, rHook * 0.72], 14, 7);
        const hookMesh = makeMesh(`utensil_hook_${tag}_${hi}`, hookGeo, matSteel);
        animGroup.add(hookMesh);
        hookGeo.dispose();
      }
    }
    finialGeo.dispose();
  }

  const knifeGroup = makeGroup('mounted_knives_group');
  animGroup.add(knifeGroup);

  const buildCulinaryKnife = (spec, xPos) => {
    const kGrp = makeGroup(`knife_${spec.id}`);
    const bladeZ = L.magnetFrontZ + 0.0014 * S;
    const heelY = -L.barH * 0.5 - 0.004 * S;

    const bladeOpts = {
      axis: 'z',
      cornerRadius: 0.0025 * S,
      bevelSegments: 1,
      ...(spec.hole ? { holes: [spec.hole] } : {})
    };
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spec.bladePts, 0.0032 * S, 0.0010 * S, bladeOpts));
    const bladeMesh = markNamedPart(makeMesh(`knife_${spec.id}_blade`, bladeGeo, matSteel));
    bladeMesh.position.set(xPos, heelY, bladeZ);
    kGrp.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterH = 0.015 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(spec.handleW * 1.12, bolsterH, 0.014 * S, 0.0035 * S, 1, 2.5));
    const bolster = makeMesh(`knife_${spec.id}_bolster`, bolsterGeo, matIron);
    bolster.position.set(xPos + spec.handleXOff, heelY - bolsterH * 0.42, bladeZ + 0.002 * S);
    kGrp.add(bolster);
    bolsterGeo.dispose();

    const handleGeo = makeRoundedBox(spec.handleW, spec.handleLen, 0.016 * S, 0.0055 * S, 2, 2.35, 0.92);
    const handleMesh = markNamedPart(makeMesh(`knife_${spec.id}_handle`, handleGeo, matHandle));
    const handleCenterY = heelY - bolsterH - spec.handleLen * 0.46;
    handleMesh.position.set(xPos + spec.handleXOff, handleCenterY, bladeZ + 0.0025 * S);
    kGrp.add(handleMesh);
    handleGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(spec.handleW * 0.96, 0.009 * S, 0.015 * S, 0.003 * S, 1, 2.5));
    const pommel = makeMesh(`knife_${spec.id}_pommel`, pommelGeo, matTrim);
    pommel.position.set(xPos + spec.handleXOff, handleCenterY - spec.handleLen * 0.5 - 0.002 * S, bladeZ + 0.0025 * S);
    kGrp.add(pommel);
    pommelGeo.dispose();

    const rPin = 0.0026 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.0175 * S, 8);
    for (const [pi, pyFrac] of [[1, 0.24], [2, -0.22]]) {
      const pin = makeMesh(`knife_${spec.id}_pin_${pi}`, pinGeo, matTrim);
      pin.rotation.x = Math.PI * 0.5;
      pin.position.set(xPos + spec.handleXOff, handleCenterY + spec.handleLen * pyFrac, bladeZ + 0.0025 * S);
      kGrp.add(pin);
    }
    pinGeo.dispose();

    knifeGroup.add(kGrp);
  };

  const makeKnifeCatalog = () => ({
    cleaver: {
      id: 'cleaver',
      width: 0.064 * S,
      handleW: 0.022 * S,
      handleLen: 0.105 * S,
      handleXOff: -0.014 * S,
      bladePts: [
        [-0.028 * S, 0], [0.032 * S, 0], [0.032 * S, 0.142 * S], [-0.028 * S, 0.146 * S]
      ],
      hole: [
        [0.012 * S, 0.122 * S], [0.020 * S, 0.122 * S], [0.020 * S, 0.130 * S], [0.012 * S, 0.130 * S]
      ]
    },
    chef: {
      id: 'chef',
      width: 0.044 * S,
      handleW: 0.020 * S,
      handleLen: 0.112 * S,
      handleXOff: -0.008 * S,
      bladePts: [
        [-0.018 * S, 0], [0.024 * S, 0.004 * S], [0.022 * S, 0.085 * S], [0.010 * S, 0.148 * S], [-0.008 * S, 0.188 * S], [-0.018 * S, 0.182 * S]
      ]
    },
    santoku: {
      id: 'santoku',
      width: 0.042 * S,
      handleW: 0.019 * S,
      handleLen: 0.104 * S,
      handleXOff: -0.007 * S,
      bladePts: [
        [-0.017 * S, 0], [0.022 * S, 0.002 * S], [0.022 * S, 0.118 * S], [0.012 * S, 0.148 * S], [-0.012 * S, 0.158 * S], [-0.017 * S, 0.150 * S]
      ]
    },
    bread: {
      id: 'bread',
      width: 0.026 * S,
      handleW: 0.018 * S,
      handleLen: 0.108 * S,
      handleXOff: -0.003 * S,
      bladePts: [
        [-0.011 * S, 0], [0.013 * S, 0], [0.013 * S, 0.175 * S], [0.004 * S, 0.194 * S], [-0.011 * S, 0.190 * S]
      ]
    },
    paring: {
      id: 'paring',
      width: 0.022 * S,
      handleW: 0.016 * S,
      handleLen: 0.086 * S,
      handleXOff: -0.002 * S,
      bladePts: [
        [-0.009 * S, 0], [0.011 * S, 0.002 * S], [0.009 * S, 0.068 * S], [-0.004 * S, 0.104 * S], [-0.009 * S, 0.098 * S]
      ]
    }
  });

  if (knifeSet !== 'empty') {
    const catalog = makeKnifeCatalog();
    const selected = knifeSet === 'full_pro'
      ? [catalog.cleaver, catalog.chef, catalog.santoku, catalog.bread, catalog.paring]
      : [catalog.chef, catalog.santoku, catalog.paring];

    const usableW = L.barW - 0.072 * S;
    const totalKnifeW = selected.reduce((acc, k) => acc + k.width, 0);
    const gap = selected.length > 1 ? Math.max(0.012 * S, (usableW - totalKnifeW) / (selected.length - 1)) : 0;
    const spanW = totalKnifeW + gap * (selected.length - 1);
    let cursorX = -spanW * 0.5;

    for (const kSpec of selected) {
      const cx = cursorX + kSpec.width * 0.5;
      buildCulinaryKnife(kSpec, cx);
      cursorX += kSpec.width + gap;
    }
  }

  const slotOffsetX = L.barW * 0.28;
  addSocket('slot_1', animGroup, [-slotOffsetX, 0, L.magnetFrontZ], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, 0, L.magnetFrontZ], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });
  addSocket('slot_3', animGroup, [slotOffsetX, 0, L.magnetFrontZ], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barH * 0.5 + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(stripBodyGroup, {
    name: 'col_strip_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (knifeSet !== 'empty') {
    addAutoCollider(knifeGroup, {
      name: 'col_knives_envelope',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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