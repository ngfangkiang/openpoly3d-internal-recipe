// Asset: gym_timer_clock | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro HIIT / CrossFit LED Gym Timer Clock with modular floor cradle stand & buzzer strobe bar.

export const meta = {
  id: 'gym_timer_clock',
  name: 'Gym Timer Clock',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_mountable', 'timer_display', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'timer', 'clock', 'hiit', 'crossfit', 'led', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center mount on the timer crown for status beacons or gym signage',
    wall_mount: 'Rear VESA/keyhole bracket face for mounting onto gym walls or power racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crimson',
      options: ['iron_crimson', 'volt_titanium', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.62,
      max: 1.02,
      step: 0.05
    },
    hasFloorStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBuzzerBar: {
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
      label: 'Pro HIIT Floor Timer',
      values: { colorway: 'iron_crimson', accentColor: '', clockWidth: 0.82, hasFloorStand: true, hasBuzzerBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bench Timer',
      values: { colorway: 'cobalt_pro', accentColor: '', clockWidth: 0.62, hasFloorStand: false, hasBuzzerBar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Arena Pro Gym Clock',
      values: { colorway: 'volt_titanium', accentColor: '', clockWidth: 1.02, hasFloorStand: true, hasBuzzerBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Glow Timer',
      values: { colorway: 'iron_crimson', accentColor: '#FF3B6B', clockWidth: 0.86, hasFloorStand: true, hasBuzzerBar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wall-Ready Siren Clock',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', clockWidth: 0.92, hasFloorStand: false, hasBuzzerBar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'olympic_barbell_rack',
    'rubber_hex_dumbbell_set',
    'gym_plyometric_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crimson', 'volt_titanium', 'cobalt_pro'], 'iron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clockWidth = clamp(options.clockWidth, 0.62, 1.02, 0.82);
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const hasBuzzerBar = options.hasBuzzerBar !== undefined ? Boolean(options.hasBuzzerBar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clockWidth, hasFloorStand, hasBuzzerBar, nightMode, scale: scaleVal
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
    iron_crimson:  { chassis: '#2C313A', rubber: '#1F2329', steel: '#8B97A6', brass: '#D4A24C', led: '#FF3B4E', subLed: '#29B6F6' },
    volt_titanium: { chassis: '#3A424E', rubber: '#232830', steel: '#B4C0CC', brass: '#E0B24C', led: '#A6FF2E', subLed: '#FF9E2C' },
    cobalt_pro:    { chassis: '#27364B', rubber: '#1D2430', steel: '#9FB0C4', brass: '#D9A74A', led: '#00E5FF', subLed: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crimson;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = clockWidth * S;
  const bodyH = 0.26 * S;
  const bodyD = 0.11 * S;
  const recessBorder = 0.028 * S;
  const recessDepth = 0.028 * S;
  const dispW = bodyW - recessBorder * 2.25;
  const dispH = bodyH - recessBorder * 2.25;
  const footH = 0.032 * S;
  const standH = 0.34 * S;
  const bodyCenterY = hasFloorStand ? (standH + bodyH * 0.5) : (footH + bodyH * 0.5);
  const skidHalfX = bodyW * 0.5 + 0.052 * S;
  const skidLen = 0.34 * S;
  const skidH = 0.036 * S;
  const buzzerBarY = bodyCenterY + bodyH * 0.5 + 0.044 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, recessBorder, recessDepth, dispW, dispH,
    footH, standH, bodyCenterY, skidHalfX, skidLen, skidH, buzzerBarY,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matChassis = makeMat('mat_timer_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_timer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_timer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_timer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_timer_led_core', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBtnGreen = makeMat('mat_timer_btn_green', 'cloth_accent', {
    color: '#34C759', roughness: 0.42, metalness: 0.05
  });
  const matBtnRed = makeMat('mat_timer_btn_red', 'cloth_accent', {
    color: '#E53935', roughness: 0.42, metalness: 0.05
  });

  const matLedDecal = makeCanvasDecal('mat_timer_led_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1016';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#1E2532';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(18, 18, w - 36, 36);
    ctx2d.fillStyle = '#8FA1B8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIIT  •  EMOM  •  TABATA  •  AMRAP', w * 0.5, 36, w - 56);

    ctx2d.fillStyle = '#121720';
    ctx2d.fillRect(24, 68, 128, h - 94);
    ctx2d.fillRect(168, 68, w - 192, h - 94);

    ctx2d.fillStyle = pal.subLed;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ROUND', 88, 96, 112);
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('04', 88, 168, 112);

    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 116px monospace';
    ctx2d.fillText('00:45', 168 + (w - 192) * 0.5, 158, w - 220);

    ctx2d.fillStyle = '#34C759';
    ctx2d.beginPath();
    ctx2d.arc(38, 36, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 256,
    roughness: 0.24,
    metalness: 0.05,
    transparent: false,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.52,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.52,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_timer_chassis) matByName.mat_timer_chassis.color.set(p.chassis);
    if (matByName.mat_timer_rubber) matByName.mat_timer_rubber.color.set(p.rubber);
    if (matByName.mat_timer_steel) matByName.mat_timer_steel.color.set(p.steel);
    if (matByName.mat_timer_brass) matByName.mat_timer_brass.color.set(p.brass);
    if (matByName.mat_timer_led_core) {
      matByName.mat_timer_led_core.color.set(gHex);
      setDayEmissive(matByName.mat_timer_led_core, gHex, 0.42);
      setNightEmissive(matByName.mat_timer_led_core, gHex, 1.55);
    }
    if (matByName.mat_timer_led_display) {
      setDayEmissive(matByName.mat_timer_led_display, gHex, 0.52);
      setNightEmissive(matByName.mat_timer_led_display, gHex, 1.45);
    }
  });

  // Primary Housing with Recessed Front Display Bay
  const housingGeo = makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.010 * S, { upAxis: '+z' }
  );
  const housingMesh = markNamedPart(makeMesh('timer_housing', housingGeo, matChassis));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // Inner LED Backplate + 512px Display Decal + Front Protective Glass Lens
  const backplateGeo = makeRoundedBox(L.dispW, L.dispH, 0.008 * S, 0.003 * S, 1, 2.4);
  const backplateMesh = markNamedPart(makeMesh('timer_display_backplate', backplateGeo, matRubber));
  backplateMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - L.recessDepth + 0.004 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('timer_led_display', backplateMesh, matLedDecal, [L.dispW * 0.96, L.dispH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.dispW * 1.01, L.dispH * 1.01, 0.005 * S, 0.002 * S, 1, 2.6);
  const glassMesh = markNamedPart(makeMesh('timer_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4 Heavy Rubber Corner Bumpers + Domed Hex Bolts
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.bodyD + 0.018 * S, 0.014 * S, 2, 2.4));
  const rBolt = 0.0075 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bx = sx * (L.bodyW * 0.5 - 0.014 * S);
      const by = L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.014 * S);
      const bumper = makeMesh(`timer_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(bx, by, 0);
      animGroup.add(bumper);

      const bolt = makeMesh(`timer_bumper_bolt_${tag}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx - sx * 0.006 * S, by - sy * 0.006 * S, L.bodyD * 0.5 + 0.008 * S);
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // Bottom-Right Tactile Control Buttons (Asymmetric Hero Detail)
  const btnGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const btnSpecs = [
    ['start', -L.bodyW * 0.34, matBtnGreen],
    ['stop', -L.bodyW * 0.34 + 0.032 * S, matBtnRed],
    ['mode', -L.bodyW * 0.34 + 0.064 * S, matBrass]
  ];
  for (const [bName, bx, bMat] of btnSpecs) {
    const btn = makeMesh(`timer_btn_${bName}`, btnGeo, bMat);
    btn.position.set(bx, L.bodyCenterY - L.bodyH * 0.5 + 0.015 * S, L.bodyD * 0.5 + 0.004 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Rear Service Bay, Cooling Louvers, VESA Wall Bracket & Power Jack (-Z Detail)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.62, 0.020 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('timer_rear_service_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.016 * S, 0.006 * S, 1, 2.6));
  const vesaPlate = markNamedPart(makeMesh('timer_wall_bracket', vesaGeo, matSteel));
  vesaPlate.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.012 * S);
  animGroup.add(vesaPlate);
  vesaGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.16, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (let li = 0; li < 4; li++) {
      const ly = L.bodyCenterY - 0.042 * S + li * 0.028 * S;
      const louver = makeMesh(`timer_rear_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matRubber);
      louver.position.set(sx * (L.bodyW * 0.22), ly, -L.bodyD * 0.5 - 0.007 * S);
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const powerJackGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]], 10);
  const powerJack = makeMesh('timer_power_port', powerJackGeo, matBrass);
  powerJack.rotation.x = -Math.PI * 0.5;
  powerJack.position.set(L.bodyW * 0.36, L.bodyCenterY - 0.052 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(powerJack);
  powerJackGeo.dispose();

  // Modular Structure A: Heavy-Duty Floor Cradle Stand vs Compact Bench Feet
  if (hasFloorStand) {
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.skidH, L.skidLen, 0.010 * S, 2, 2.4));
    const skidCapGeo = makeRoundedBox(0.052 * S, L.skidH + 0.002 * S, 0.042 * S, 0.010 * S, 1, 2.4);
    const hubGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.024 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]], 12);
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.032 * S, 0], [0.032 * S, 0], [0.018 * S, 0.058 * S], [-0.018 * S, 0.058 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ux = sx * L.skidHalfX;
      const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matSteel));
      skid.position.set(ux, L.skidH * 0.5, 0);
      animGroup.add(skid);

      for (const sz of [-1, 1]) {
        const cap = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matRubber);
        cap.position.set(ux, (L.skidH + 0.002 * S) * 0.5, sz * (L.skidLen * 0.5 - 0.014 * S));
        animGroup.add(cap);

        makeStrutBetween(
          `stand_leg_${tag}_${sz > 0 ? 'f' : 'b'}`,
          [ux, L.skidH * 0.65, sz * (L.skidLen * 0.36)],
          [ux, L.bodyCenterY, 0],
          0.016 * S, matSteel, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
      }

      const gusset = makeMesh(`stand_gusset_${tag}`, gussetGeo, matChassis);
      gusset.rotation.y = Math.PI * 0.5;
      gusset.position.set(ux, L.bodyCenterY - 0.056 * S, 0);
      animGroup.add(gusset);

      makeStrutBetween(
        `stand_trunnion_axle_${tag}`,
        [sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyCenterY, 0],
        [ux + sx * 0.016 * S, L.bodyCenterY, 0],
        0.018 * S, matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
      );

      const knob = markNamedPart(makeMesh(`stand_lock_knob_${tag}`, hubGeo, matBrass));
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(ux + sx * 0.012 * S, L.bodyCenterY, 0);
      animGroup.add(knob);
    }

    makeStrutBetween(
      'stand_lower_crossbar',
      [-L.skidHalfX, L.skidH + 0.012 * S, -0.055 * S],
      [L.skidHalfX, L.skidH + 0.012 * S, -0.055 * S],
      0.015 * S, matSteel, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'stand_upper_crossbar',
      [-L.skidHalfX, L.standH * 0.68, -0.062 * S],
      [L.skidHalfX, L.standH * 0.68, -0.062 * S],
      0.013 * S, matChassis, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );

    skidGeo.dispose();
    skidCapGeo.dispose();
    hubGeo.dispose();
    gussetGeo.dispose();
  } else {
    const benchFootH = L.footH + 0.010 * S;
    const benchFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, benchFootH, L.bodyD + 0.026 * S, 0.010 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const foot = markNamedPart(makeMesh(`timer_bench_foot_${sx > 0 ? 'l' : 'r'}`, benchFootGeo, matRubber));
      foot.position.set(sx * (L.bodyW * 0.34), benchFootH * 0.5, 0);
      animGroup.add(foot);
    }
    benchFootGeo.dispose();
  }

  // Modular Structure B: Top Interval Buzzer & Strobe Beacon Bar vs Clean Heatsink Crown
  if (hasBuzzerBar) {
    const topY = L.bodyCenterY + L.bodyH * 0.5;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `buzzer_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.bodyW * 0.30), topY - 0.010 * S, 0],
        [sx * (L.bodyW * 0.30), L.buzzerBarY, 0],
        0.011 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.022 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const barMesh = markNamedPart(makeMesh('timer_buzzer_bar', barGeo, matChassis));
    barMesh.position.set(0, L.buzzerBarY, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const hornGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.018 * S], [0.036 * S, 0.034 * S], [0.026 * S, 0.034 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]], 12);
    for (const sx of [-1, 1]) {
      const horn = makeMesh(`timer_buzzer_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matSteel);
      horn.rotation.x = Math.PI * 0.5;
      horn.position.set(sx * (L.bodyW * 0.19), L.buzzerBarY + 0.018 * S, -0.004 * S);
      animGroup.add(horn);
    }
    hornGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const beaconBase = makeMesh('timer_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(0, L.buzzerBarY + 0.008 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const beaconDome = markNamedPart(makeMesh('timer_strobe_beacon', beaconDomeGeo, matLedCore, false));
    beaconDome.position.set(0, L.buzzerBarY + 0.022 * S, 0);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    // Asymmetric RF Remote Antenna on Left Side (+X)
    const antX = L.bodyW * 0.34;
    makeStrutBetween(
      'timer_rf_antenna',
      [antX, L.buzzerBarY + 0.004 * S, -0.006 * S],
      [antX + 0.012 * S, L.buzzerBarY + 0.11 * S, -0.012 * S],
      [0.006 * S, 0.0035 * S], matRubber, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    const antTip = makeMesh('timer_rf_antenna_tip', new THREE.SphereGeometry(0.007 * S, 8, 6), matBrass);
    antTip.position.set(antX + 0.012 * S, L.buzzerBarY + 0.112 * S, -0.012 * S);
    animGroup.add(antTip);
  } else {
    const finGeo = makeRoundedBox(L.bodyW * 0.54, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let fi = -1; fi <= 1; fi++) {
      const fin = makeMesh(`timer_crown_fin_${fi + 2}`, finGeo, matSteel);
      fin.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.004 * S, fi * 0.022 * S);
      animGroup.add(fin);
    }
    finGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  const topSocketY = hasBuzzerBar ? (L.buzzerBarY + 0.070 * S) : (L.bodyCenterY + L.bodyH * 0.5 + 0.010 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.bodyCenterY, -L.bodyD * 0.5 - 0.020 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_gym_timer_main',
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