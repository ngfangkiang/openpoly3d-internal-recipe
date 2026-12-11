// Asset: takoyaki_grill | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tabletop Japanese cast-iron takoyaki grill with hinged steam hood, rotary heat dial & sizzling octopus balls.

export const meta = {
  id: 'takoyaki_grill',
  name: 'Takoyaki Grill',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['takoyaki', 'grill', 'japanese', 'street_food', 'kitchen', 'cooking', 'appliance', 'matsuri'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the cast-iron takoyaki plate for cooking VFX or plated food pickups',
    top_stack: 'Top center of the hinged dome lid when closed for stacking trays or small props',
    slot_1: 'Right side utility deck for resting turning picks, oil brush, or sauce bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festival_red',
      options: ['festival_red', 'retro_cream', 'iron_yatai']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateCols: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 4,
      max: 6,
      step: 1
    },
    hasTakoyakiBalls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.78,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festival Red Takoyaki Grill',
      values: { colorway: 'festival_red', accentColor: '', plateCols: 5, hasTakoyakiBalls: true, openAmount: 0.78, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Home Grill',
      values: { colorway: 'retro_cream', accentColor: '', plateCols: 4, hasTakoyakiBalls: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 18-Well Yatai Griddle',
      values: { colorway: 'iron_yatai', accentColor: '', plateCols: 6, hasTakoyakiBalls: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Market Sizzling Grill',
      values: { colorway: 'iron_yatai', accentColor: '#FF6D00', plateCols: 5, hasTakoyakiBalls: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Preheating Retro Plate',
      values: { colorway: 'retro_cream', accentColor: '#FF9E2C', plateCols: 6, hasTakoyakiBalls: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'takoyaki_paper_boat',
    'japanese_sauce_bottle_set',
    'yatai_wooden_food_stall',
    'paper_chochin_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festival_red', 'retro_cream', 'iron_yatai'], 'festival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateCols = clampInt(options.plateCols, 4, 6, 5);
  const hasTakoyakiBalls = options.hasTakoyakiBalls !== undefined ? Boolean(options.hasTakoyakiBalls) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.78);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateCols, hasTakoyakiBalls, openAmount, nightMode, scale: scaleVal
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
    festival_red: {
      body: '#C93B4B',
      trim: '#D4A24C',
      iron: '#2F343C',
      wood: '#9C6B3F',
      lid: '#B83242',
      glow: '#FF7A1A'
    },
    retro_cream: {
      body: '#F2E7D3',
      trim: '#B8C4D0',
      iron: '#343A42',
      wood: '#855832',
      lid: '#E6D8BE',
      glow: '#FF9E2C'
    },
    iron_yatai: {
      body: '#3C434E',
      trim: '#C98A4B',
      iron: '#252930',
      wood: '#6E4726',
      lid: '#4A5260',
      glow: '#FF5E1A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.festival_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plateRows = 3;
  const wellPitch = 0.072 * S;
  const rWell = 0.029 * S;
  const platePadX = 0.044 * S;
  const platePadZ = 0.042 * S;
  const plateW = plateCols * wellPitch + platePadX * 2;
  const plateD = plateRows * wellPitch + platePadZ * 2;
  const plateH = 0.032 * S;

  const footH = 0.026 * S;
  const bodyW = plateW + 0.092 * S;
  const bodyH = 0.135 * S;
  const bodyD = plateD + 0.088 * S;
  const wellW = plateW - 0.016 * S;
  const wellD = plateD - 0.016 * S;
  const wellH = 0.022 * S;

  const bodyTopY = footH + bodyH;
  const wellTopY = bodyTopY + wellH * 0.55;
  const plateTopY = wellTopY + plateH;

  const lidW = plateW + 0.024 * S;
  const lidD = plateD + 0.024 * S;
  const lidH = 0.068 * S;
  const archH = 0.058 * S;
  const lidHingeY = plateTopY - 0.006 * S;
  const lidHingeZ = -lidD * 0.5;

  const dialX = bodyW * 0.30;
  const dialY = footH + bodyH * 0.50;
  const dialZ = bodyD * 0.5 + 0.018 * S;

  const L = strictLayout({
    S, plateCols, plateRows, wellPitch, rWell,
    plateW, plateD, plateH,
    footH, bodyW, bodyH, bodyD,
    wellW, wellD, wellH,
    bodyTopY, wellTopY, plateTopY,
    lidW, lidD, lidH, archH, lidHingeY, lidHingeZ,
    dialX, dialY, dialZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_grill_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.22
  });
  const matLid = makeMat('mat_grill_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.34, metalness: 0.18, hdrClearcoat: 0.3
  });
  const matTrim = makeMat('mat_grill_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cast_iron', 'stone_mineral', {
    color: pal.iron, roughness: 0.62, metalness: 0.32, microTexture: true, microKind: 'stone'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBurner = makeMat('mat_burner_glow', 'emissive_core', {
    color: glowHex, roughness: 0.28, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_pilot_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBatter = makeMat('mat_takoyaki_crust', 'organic_skin', {
    color: '#D98E3E', roughness: 0.56, metalness: 0.02
  });
  const matSauce = makeMat('mat_takoyaki_sauce', 'organic_skin', {
    color: '#422011', roughness: 0.14, metalness: 0.04
  });
  const matMayo = makeMat('mat_mayo_drizzle', 'cloth_accent', {
    color: '#FFF4D4', roughness: 0.32, metalness: 0.02
  });
  const matAonori = makeMat('mat_aonori_flakes', 'cloth_accent', {
    color: '#2F7D3E', roughness: 0.78, metalness: 0.02
  });
  const matBottle = makeMat('mat_sauce_bottle', 'cloth_accent', {
    color: '#E54B3C', roughness: 0.38, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festival_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grill_body) matByName.mat_grill_body.color.set(p.body);
    if (matByName.mat_grill_lid) matByName.mat_grill_lid.color.set(p.lid);
    if (matByName.mat_grill_trim) matByName.mat_grill_trim.color.set(p.trim);
    if (matByName.mat_cast_iron) matByName.mat_cast_iron.color.set(p.iron);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
    if (matByName.mat_burner_glow) {
      matByName.mat_burner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_burner_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_burner_glow, gHex, 1.55);
    }
    if (matByName.mat_pilot_led) {
      matByName.mat_pilot_led.color.set(gHex);
      setDayEmissive(matByName.mat_pilot_led, gHex, 0.38);
      setNightEmissive(matByName.mat_pilot_led, gHex, 1.75);
    }
  });

  // 1. Primary Stove Housing & Rubber Feet
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, {
    segments: 2, smoothness: smooth, taper: 0.96
  });
  const bodyMesh = markNamedPart(makeMesh('grill_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.016 * S, L.bodyD + 0.012 * S, 0.006 * S, 1, 2.8));
  const trimBand = makeMesh('grill_waist_trim', trimBandGeo, matTrim);
  trimBand.position.set(0, L.footH + 0.022 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const rFootTop = 0.026 * S;
  const rFootBot = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFootBot, 0],
    [rFootBot, 0.008 * S],
    [rFootTop, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grill_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.056 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Recessed Heat Well & Glowing Burner Coils
  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.022 * S, L.wellH * 0.68, 0.006 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('burner_well', wellGeo, matIron));
  wellMesh.position.set(0, L.bodyTopY + L.wellH * 0.05, 0);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const burnerPipeGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, L.wellW - 0.08 * S, 8);
  burnerPipeGeo.rotateZ(Math.PI / 2);
  for (const [bi, bz] of [[-L.wellD * 0.24], [L.wellD * 0.24]].map((v, i) => [i + 1, v[0]])) {
    const burner = makeMesh(`burner_tube_${bi}`, burnerPipeGeo, matBurner, false);
    burner.position.set(0, L.wellTopY - 0.008 * S, bz);
    animGroup.add(burner);
  }
  burnerPipeGeo.dispose();

  // 3. Cast-Iron Takoyaki Griddle Plate & Hemispherical Wells
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, {
    segments: 2, smoothness: 2.5
  }));
  const plateMesh = markNamedPart(makeMesh('takoyaki_plate', plateGeo, matIron));
  plateMesh.position.set(0, L.wellTopY + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWell, 0.0045 * S, 6, 12);
  rimGeo.rotateX(Math.PI / 2);
  const wellCupGeo = new THREE.CylinderGeometry(L.rWell * 0.88, L.rWell * 0.72, 0.006 * S, 10);

  const ballGeo = makeSmoothBlob(L.rWell * 0.90, {
    wSeg: 10, hSeg: 7, amp: 0.045, freq: 3.2, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 19
  });
  const sauceGeo = new THREE.SphereGeometry(L.rWell * 0.86, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.44);
  const flakeGeo = new THREE.BoxGeometry(0.007 * S, 0.003 * S, 0.007 * S);
  const mayoPts = [
    [-0.015 * S, 0.022 * S, -0.010 * S],
    [0.014 * S, 0.024 * S, -0.004 * S],
    [-0.013 * S, 0.025 * S, 0.004 * S],
    [0.014 * S, 0.022 * S, 0.011 * S]
  ];
  const mayoGeo = makeTaperedTube(mayoPts, 0.0024 * S, 10, 5, { capEnds: true });

  const startX = -((L.plateCols - 1) * L.wellPitch) * 0.5;
  const startZ = -((L.plateRows - 1) * L.wellPitch) * 0.5;

  for (let row = 0; row < L.plateRows; row++) {
    for (let col = 0; col < L.plateCols; col++) {
      const wx = startX + col * L.wellPitch;
      const wz = startZ + row * L.wellPitch;
      const idx = row * L.plateCols + col + 1;

      const rim = makeMesh(`plate_well_rim_${idx}`, rimGeo, matIron, false);
      rim.position.set(wx, L.plateTopY + 0.0015 * S, wz);
      animGroup.add(rim);

      const cup = makeMesh(`plate_well_cup_${idx}`, wellCupGeo, matRubber, false);
      cup.position.set(wx, L.plateTopY - 0.0005 * S, wz);
      animGroup.add(cup);

      if (hasTakoyakiBalls) {
        const tiltX = (rand() - 0.5) * 0.28;
        const tiltZ = (rand() - 0.5) * 0.28;
        const yaw = rand() * Math.PI * 2;
        const ball = makeMesh(`takoyaki_ball_${idx}`, ballGeo, matBatter);
        ball.position.set(wx, L.plateTopY + 0.006 * S, wz);
        ball.rotation.set(tiltX, yaw, tiltZ);
        animGroup.add(ball);

        const sauce = makeMesh(`takoyaki_sauce_${idx}`, sauceGeo, matSauce, false);
        sauce.position.set(wx, L.plateTopY + 0.009 * S, wz);
        sauce.rotation.set(tiltX * 0.5, yaw, tiltZ * 0.5);
        animGroup.add(sauce);

        if ((row + col) % 2 === 0) {
          const mayo = makeMesh(`takoyaki_mayo_${idx}`, mayoGeo, matMayo, false);
          mayo.position.set(wx, L.plateTopY + 0.008 * S, wz);
          mayo.rotation.y = yaw * 0.5;
          animGroup.add(mayo);
        }

        const flake = makeMesh(`takoyaki_aonori_${idx}`, flakeGeo, matAonori, false);
        flake.position.set(wx + (rand() - 0.5) * 0.010 * S, L.plateTopY + 0.031 * S, wz + (rand() - 0.5) * 0.010 * S);
        flake.rotation.y = rand() * Math.PI;
        animGroup.add(flake);
      }
    }
  }
  rimGeo.dispose(); wellCupGeo.dispose(); ballGeo.dispose(); sauceGeo.dispose(); flakeGeo.dispose(); mayoGeo.dispose();

  // 4. Front Control Fascia, Rotary Dial Pivot, Pilot Lamp & Decal
  const fasciaW = L.bodyW * 0.72;
  const fasciaH = L.bodyH * 0.54;
  const fasciaD = 0.022 * S;
  const fasciaGeo = makeRecessedPanel(fasciaW, fasciaH, fasciaD, 0.012 * S, 0.008 * S, 0.004 * S, { face: '+z' });
  const fasciaMesh = markNamedPart(makeMesh('control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(0, L.footH + L.bodyH * 0.50, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.dialX, L.dialY, L.dialZ], {
    role: 'temperature_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'dial_turn_offset', { rot: [0, 0, nightMode ? -1.15 : -0.45] });

  const rDial = 0.024 * S;
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial * 0.92, 0.022 * S],
    [rDial * 0.76, 0.026 * S],
    [0, 0.026 * S]
  ], 14);
  dialKnobGeo.rotateX(Math.PI / 2);
  const dialKnob = makeMesh('temp_dial_knob', dialKnobGeo, matRubber);
  dialOffset.add(dialKnob);
  dialKnobGeo.dispose();

  const dialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, rDial * 1.45, 0.012 * S, 0.003 * S, 1, 2.5));
  const dialBar = makeMesh('temp_dial_pointer', dialBarGeo, matTrim);
  dialBar.position.set(0, 0.002 * S, 0.024 * S);
  dialOffset.add(dialBar);
  dialBarGeo.dispose();

  const ledBezel = makeMesh('pilot_led_bezel', new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12), matTrim);
  ledBezel.position.set(L.dialX - 0.072 * S, L.dialY, L.dialZ - 0.002 * S);
  animGroup.add(ledBezel);

  const ledLens = markNamedPart(makeMesh('pilot_led_lens', new THREE.SphereGeometry(0.009 * S, 10, 8), matLed, false));
  ledLens.position.set(L.dialX - 0.072 * S, L.dialY, L.dialZ);
  animGroup.add(ledLens);

  const matFrontBadge = makeCanvasDecal('mat_grill_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAKOYAKI', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOW  ·  MED  ·  HIGH', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 112, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('grill_front_nameplate', fasciaMesh, matFrontBadge, [fasciaW * 0.44, fasciaH * 0.68], {
    face: '+z',
    offsetUV: [-fasciaW * 0.22, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Side Wooden Carry Handles (Left & Right)
  const sideGripGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.011 * S, -0.056 * S],
    [0.015 * S, 0],
    [0.011 * S, 0.056 * S],
    [0, 0.058 * S]
  ], 10);
  sideGripGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.bodyW * 0.5 + 0.036 * S);
    const hy = L.footH + L.bodyH * 0.58;
    const grip = makeMesh(`side_handle_grip_${sideTag}`, sideGripGeo, matWood);
    grip.position.set(hx, hy, 0);
    animGroup.add(grip);

    for (const sz of [-1, 1]) {
      const zStem = sz * 0.044 * S;
      makeStrutBetween(
        `side_handle_strut_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.bodyW * 0.5 - 0.010 * S), hy, zStem],
        [hx, hy, zStem],
        0.007 * S,
        matTrim,
        { parent: animGroup, embed: 0.006 * S }
      );
    }
  }
  sideGripGeo.dispose();

  // 6. Back-3/4 Polish: Rear Vent Louvers, Gas/Power Inlet & Spec Plate
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.46, L.bodyH * 0.48, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_vent_grille', rearVentGeo, matIron));
  rearVent.position.set(-L.bodyW * 0.14, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.40, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let si = 0; si < 3; si++) {
    const slat = makeMesh(`rear_vent_slat_${si + 1}`, slatGeo, matTrim, false);
    slat.position.set(-L.bodyW * 0.14, L.footH + L.bodyH * (0.38 + si * 0.12), -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const inletGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.016 * S, 0.016 * S],
    [0.011 * S, 0.022 * S],
    [0.011 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  inletGeo.rotateX(-Math.PI / 2);
  const rearInlet = makeMesh('rear_fuel_inlet', inletGeo, matTrim);
  rearInlet.position.set(L.bodyW * 0.28, L.footH + L.bodyH * 0.36, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(rearInlet);
  inletGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DCE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343A42';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#23272E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL TK-180', w * 0.5, h * 0.36, w - 24);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('CAUTION: HOT SURFACE', w * 0.5, h * 0.70, w - 24);
  }, { width: 192, height: 84, roughness: 0.42, metalness: 0.2 });
  mountSurfaceDecal('grill_rear_spec_plate', bodyMesh, matRearSpec, [0.11 * S, 0.048 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.22, 0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Hinged Vaulted Steam Hood (lid_pivot at upper-rear rim, hollow interior)
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.036 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * L.lidW * 0.32, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.58, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.96, L.lidH, L.lidD, L.lidD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('grill_hood_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(L.lidW + 0.012 * S, L.lidW + 0.010 * S, 0.016 * S, L.lidD + 0.012 * S, L.lidD + 0.010 * S, 0.006 * S, {
    hollow: true, wallThickness: 0.018 * S
  }));
  const lidLip = makeMesh('grill_hood_rim', lidLipGeo, matTrim);
  lidLip.position.set(0, 0.008 * S, L.lidD * 0.5);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  // Lid Front Viewing Window & Top Wooden Handle
  const winFrameGeo = makeRecessedPanel(L.lidW * 0.48, 0.042 * S, 0.016 * S, 0.008 * S, 0.008 * S, 0.003 * S, { face: '+z' });
  const winFrame = makeMesh('lid_window_frame', winFrameGeo, matTrim);
  winFrame.position.set(0, L.lidH * 0.58, L.lidD + 0.002 * S);
  lidOffset.add(winFrame);
  winFrameGeo.dispose();

  const winGlassGeo = makeRoundedBox(L.lidW * 0.42, 0.026 * S, 0.005 * S, 0.002 * S, 1, 2.0);
  const winGlass = makeMesh('lid_window_glass', winGlassGeo, matGlass, false);
  winGlass.position.set(0, L.lidH * 0.58, L.lidD + 0.005 * S);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  const lidTopY = L.lidH + L.archH;
  const handleBarGeo = makeLatheProfile([
    [0, -0.072 * S],
    [0.011 * S, -0.068 * S],
    [0.014 * S, 0],
    [0.011 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 10);
  handleBarGeo.rotateZ(Math.PI / 2);
  const lidHandle = markNamedPart(makeMesh('lid_top_handle', handleBarGeo, matWood));
  lidHandle.position.set(0, lidTopY + 0.030 * S, L.lidD * 0.5);
  lidOffset.add(lidHandle);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.056 * S, lidTopY - 0.012 * S, L.lidD * 0.5],
      [sx * 0.056 * S, lidTopY + 0.028 * S, L.lidD * 0.5],
      0.007 * S,
      matTrim,
      { parent: lidOffset, embed: 0.006 * S }
    );
  }

  const ventCapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.010 * S],
    [0.014 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  const steamVent = makeMesh('lid_steam_vent', ventCapGeo, matTrim);
  steamVent.position.set(-L.lidW * 0.26, lidTopY - 0.012 * S, L.lidD * 0.5);
  lidOffset.add(steamVent);
  ventCapGeo.dispose();

  // 8. Hero Asymmetry: Side Cooking Tools & Squeeze Sauce Bottle (toggled with hasTakoyakiBalls)
  const toolTrayX = -L.bodyW * 0.5 - 0.088 * S;
  const toolTrayW = 0.095 * S;
  const toolTrayD = L.bodyD * 0.72;
  const toolTrayH = 0.018 * S;
  const trayGeo = makeRoundedBox(toolTrayW, toolTrayH, toolTrayD, 0.006 * S, 1, 2.4);
  const sideTray = markNamedPart(makeMesh('side_tool_tray', trayGeo, matWood));
  sideTray.position.set(toolTrayX, toolTrayH * 0.5, 0);
  animGroup.add(sideTray);
  trayGeo.dispose();

  if (hasTakoyakiBalls) {
    const pickHandleGeo = makeLatheProfile([
      [0, 0],
      [0.007 * S, 0.004 * S],
      [0.0085 * S, 0.052 * S],
      [0.006 * S, 0.086 * S],
      [0, 0.088 * S]
    ], 8);
    pickHandleGeo.rotateX(Math.PI / 2);
    const pickPinGeo = new THREE.CylinderGeometry(0.0014 * S, 0.0028 * S, 0.095 * S, 6);
    pickPinGeo.rotateX(Math.PI / 2);

    for (const [pi, px, pYaw] of [[1, -0.018 * S, 0.08], [2, 0.012 * S, -0.06]]) {
      const pickHandle = makeMesh(`takoyaki_pick_handle_${pi}`, pickHandleGeo, matWood);
      pickHandle.position.set(toolTrayX + px, toolTrayH + 0.009 * S, -0.036 * S);
      pickHandle.rotation.y = pYaw;
      animGroup.add(pickHandle);

      const pickPin = makeMesh(`takoyaki_pick_pin_${pi}`, pickPinGeo, matTrim, false);
      pickPin.position.set(toolTrayX + px + Math.sin(pYaw) * 0.085 * S, toolTrayH + 0.009 * S, 0.052 * S);
      pickPin.rotation.y = pYaw;
      animGroup.add(pickPin);
    }
    pickHandleGeo.dispose(); pickPinGeo.dispose();

    const rBottle = 0.022 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0],
      [rBottle, 0],
      [rBottle, 0.082 * S],
      [rBottle * 0.58, 0.098 * S],
      [rBottle * 0.48, 0.106 * S],
      [0.004 * S, 0.138 * S],
      [0, 0.138 * S]
    ], 12);
    const sauceBottle = markNamedPart(makeMesh('sauce_squeeze_bottle', bottleGeo, matBottle));
    sauceBottle.position.set(toolTrayX + 0.006 * S, toolTrayH - 0.002 * S, -toolTrayD * 0.30);
    animGroup.add(sauceBottle);
    bottleGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plateTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidTopY, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [toolTrayX, toolTrayH + 0.004 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_takoyaki_grill_body',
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