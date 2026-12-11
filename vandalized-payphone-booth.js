// Asset: vandalized_payphone_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vandalized_payphone_booth',
  name: 'Vandalized Payphone Booth',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'interactive_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['payphone', 'booth', 'vandalized', 'urban', 'retro', 'street', 'graffiti', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Booth floor center inside the enclosure for pickups or street debris',
    slot_1: 'Interior payphone shelf surface for small props, keys, or notes',
    top_stack: 'Roof crown center for birds, rooftop signage, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'british_crimson',
      options: ['british_crimson', 'metro_cobalt', 'grime_aluminum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.05,
      max: 2.65,
      step: 0.1
    },
    hasVandalDebris: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Crimson Street Booth',
      values: { colorway: 'british_crimson', accentColor: '', boothHeight: 2.35, hasVandalDebris: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aluminum Kiosk',
      values: { colorway: 'grime_aluminum', accentColor: '', boothHeight: 2.05, hasVandalDebris: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cobalt Corner Booth',
      values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', boothHeight: 2.65, hasVandalDebris: true, openAmount: 0.75, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Flickering Night Booth',
      values: { colorway: 'british_crimson', accentColor: '#00E5FF', boothHeight: 2.45, hasVandalDebris: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Metro Booth',
      values: { colorway: 'metro_cobalt', accentColor: '#FF3B6B', boothHeight: 2.25, hasVandalDebris: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'graffiti_dumpster_bin',
    'flickering_street_lamp',
    'retro_newspaper_dispenser',
    'cracked_bus_stop_shelter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['british_crimson', 'metro_cobalt', 'grime_aluminum'], 'british_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 2.05, 2.65, 2.35);
  const hasVandalDebris = options.hasVandalDebris !== undefined ? Boolean(options.hasVandalDebris) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasVandalDebris, openAmount, nightMode, scale: scaleVal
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
    british_crimson: { booth: '#B82E3A', trim: '#343A42', steel: '#B8C4D0', iron: '#3A414A', brass: '#D4A24C', spray: '#FF3B6B', glow: '#FF9E2C' },
    metro_cobalt:    { booth: '#2A5CA8', trim: '#39424E', steel: '#C0CCD8', iron: '#323842', brass: '#D4A24C', spray: '#00E5FF', glow: '#00E5FF' },
    grime_aluminum:  { booth: '#8D96A0', trim: '#464E59', steel: '#BAC5D0', iron: '#363C44', brass: '#C99748', spray: '#FF9E2C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.british_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.5;
  const plinthH = 0.085 * S;
  const floorMatH = 0.024 * S;
  const boothW = 0.96 * S;
  const boothD = 0.96 * S;
  const plinthW = boothW + 0.18 * S;
  const plinthD = boothD + 0.18 * S;
  const postW = 0.072 * S;
  const wallThick = 0.042 * S;
  const roofFasciaH = 0.15 * S;
  const roofCapH = 0.11 * S;
  const totalH = boothHeight * S;
  const wallH = totalH - plinthH - roofFasciaH - roofCapH;
  const roofBaseY = plinthH + wallH;
  const innerSpan = boothW - postW * 2;
  const kickH = 0.56 * S;
  const kickTopY = plinthH + kickH;
  const frontPostZ = boothD * 0.5 - postW * 0.5;
  const backPostZ = -(boothD * 0.5 - postW * 0.5);
  const sidePostX = boothW * 0.5 - postW * 0.5;
  const backInnerZ = backPostZ + wallThick * 0.5;
  const shelfY = plinthH + 0.96 * S;
  const phoneCenterY = plinthH + 1.32 * S;
  const doorW = innerSpan - 0.012 * S;
  const doorH = wallH - floorMatH - 0.024 * S;
  const doorThick = 0.038 * S;
  const rCan = 0.032 * S;

  const L = strictLayout({
    S, smoothVal, plinthH, floorMatH, boothW, boothD, plinthW, plinthD,
    postW, wallThick, roofFasciaH, roofCapH, totalH, wallH, roofBaseY,
    innerSpan, kickH, kickTopY, frontPostZ, backPostZ, sidePostX, backInnerZ,
    shelfY, phoneCenterY, doorW, doorH, doorThick, rCan, hasVandalDebris
  });

  const matConcrete = makeMat('mat_booth_concrete', 'stone_mineral', {
    color: '#7A828E', roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matBooth = makeMat('mat_booth_paint', 'primary_surface', {
    color: pal.booth, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.55, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_booth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matIron = makeMat('mat_booth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_booth_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matSpray = makeMat('mat_booth_spray', 'cloth_accent', {
    color: pal.spray, roughness: 0.40, metalness: 0.12
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_booth_light', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_phone_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#B82E3A';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.52, w - 28);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, 6);
    ctx2d.lineTo(w * 0.61, h * 0.54);
    ctx2d.lineTo(w * 0.65, h - 6);
    ctx2d.stroke();
  }, {
    width: 256, height: 64, transparent: false, roughness: 0.28, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_phone_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#19352B';
    ctx2d.fillRect(24, 18, w - 48, 52);
    ctx2d.strokeStyle = '#7A828E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 18, w - 48, 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUT OF ORDER', w * 0.5, 44, w - 64);
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    for (let i = 0; i < 12; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const kx = 42 + col * 62;
      const ky = 90 + row * 38;
      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.fillRect(kx, ky, 46, 28);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(keys[i], kx + 23, ky + 15, 36);
    }
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.30, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.78 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.78,
    nightUseAccent: true
  });

  const matGraffitiDecal = makeCanvasDecal('mat_booth_graffiti_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(-0.14);
    ctx2d.fillStyle = 'rgba(255, 59, 107, 0.92)';
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.strokeText('NO LINE', 0, -24, w - 36);
    ctx2d.fillText('NO LINE', 0, -24, w - 36);
    ctx2d.fillStyle = 'rgba(0, 229, 255, 0.92)';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.strokeText('404!', 8, 36, w - 48);
    ctx2d.fillText('404!', 8, 36, w - 48);
    ctx2d.restore();
  }, { width: 256, height: 256, transparent: true, roughness: 0.62, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.british_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_paint) matByName.mat_booth_paint.color.set(p.booth);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_steel) matByName.mat_booth_steel.color.set(p.steel);
    if (matByName.mat_booth_iron) matByName.mat_booth_iron.color.set(p.iron);
    if (matByName.mat_booth_spray) matByName.mat_booth_spray.color.set(p.spray);
    if (matByName.mat_booth_light) {
      matByName.mat_booth_light.color.set(gHex);
      setDayEmissive(matByName.mat_booth_light, gHex, 0.16);
      setNightEmissive(matByName.mat_booth_light, gHex, 1.45);
    }
    if (matByName.mat_phone_sign_decal) {
      setDayEmissive(matByName.mat_phone_sign_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_phone_sign_decal, gHex, 1.15);
    }
    if (matByName.mat_phone_keypad_decal) {
      setDayEmissive(matByName.mat_phone_keypad_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_phone_keypad_decal, gHex, 0.78);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('booth_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorGeo = makeRoundedBox(L.boothW - 0.03 * S, L.floorMatH, L.boothD - 0.03 * S, 0.006 * S, 1, 2.4);
  const floorMesh = makeMesh('booth_floor_mat', floorGeo, matIron);
  floorMesh.position.set(0, L.plinthH + L.floorMatH * 0.5, 0);
  floorMesh.userData.aoOccluder = false;
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.wallH + 0.02 * S, L.postW, 0.014 * S, 2, L.smoothVal));
  const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.055 * S, L.postW + 0.024 * S, 0.008 * S, 1, 2.6));
  const cornerPosts = [];
  for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
    const post = makeMesh(`booth_post_${tag}`, postGeo, matBooth);
    post.position.set(sx * L.sidePostX, L.plinthH + L.wallH * 0.5, sz * L.frontPostZ);
    post.userData.aoOccluder = false;
    animGroup.add(post);
    cornerPosts.push(post);

    const pBase = makeMesh(`booth_post_foot_${tag}`, postBaseGeo, matTrim);
    pBase.position.set(sx * L.sidePostX, L.plinthH + 0.0275 * S, sz * L.frontPostZ);
    pBase.userData.aoOccluder = false;
    animGroup.add(pBase);
  }
  postGeo.dispose();
  postBaseGeo.dispose();

  const backWallGeo = makeRoundedBox(L.innerSpan + 0.016 * S, L.wallH, L.wallThick, 0.010 * S, 1, 2.5);
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBooth));
  backWall.position.set(0, L.plinthH + L.wallH * 0.5, L.backPostZ);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const backRibGeo = makeRoundedBox(L.innerSpan - 0.02 * S, 0.044 * S, L.wallThick + 0.016 * S, 0.008 * S, 1, 2.5);
  for (const [rIdx, ry] of [[1, L.kickTopY], [2, L.roofBaseY - 0.06 * S]]) {
    const rib = makeMesh(`booth_back_rib_${rIdx}`, backRibGeo, matTrim);
    rib.position.set(0, ry, L.backPostZ);
    rib.userData.aoOccluder = false;
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const jBoxGeo = makeRecessedPanel(0.24 * S, 0.30 * S, 0.072 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const jBox = markNamedPart(makeMesh('booth_back_junction_box', jBoxGeo, matIron));
  jBox.position.set(-0.18 * S, L.plinthH + 1.05 * S, L.backPostZ - L.wallThick * 0.5 - 0.030 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [-0.18 * S, L.plinthH + 1.19 * S, L.backPostZ - L.wallThick * 0.5 - 0.032 * S],
      [-0.18 * S, L.roofBaseY - 0.14 * S, L.backPostZ - L.wallThick * 0.5 - 0.032 * S],
      [-0.15 * S, L.roofBaseY - 0.03 * S, L.backPostZ - L.wallThick * 0.5 - 0.022 * S],
      [-0.12 * S, L.roofBaseY + 0.06 * S, L.backPostZ]
    ],
    0.014 * S, 12, 8
  );
  const conduitMesh = makeMesh('booth_back_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const kickPanelGeo = makeRoundedBox(L.wallThick, L.kickH, L.innerSpan + 0.016 * S, 0.009 * S, 1, 2.5);
  const sideRailGeo = makeRoundedBox(L.wallThick + 0.014 * S, 0.044 * S, L.innerSpan - 0.01 * S, 0.008 * S, 1, 2.5);
  const sideWinH = L.roofBaseY - L.kickTopY - 0.04 * S;
  const sideGlassGeo = makeRoundedBox(0.010 * S, sideWinH - 0.03 * S, L.innerSpan - 0.03 * S, 0.002 * S, 1, 2.0);
  const sideMuntinHGeo = makeRoundedBox(0.026 * S, 0.024 * S, L.innerSpan - 0.01 * S, 0.005 * S, 1, 2.4);
  const sideMuntinVGeo = makeRoundedBox(0.032 * S, sideWinH - 0.01 * S, 0.024 * S, 0.005 * S, 1, 2.4);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const kick = makeMesh(`booth_kick_${sideTag}`, kickPanelGeo, matBooth);
    kick.position.set(sx * L.sidePostX, L.plinthH + L.kickH * 0.5, 0);
    kick.userData.aoOccluder = false;
    animGroup.add(kick);

    const rail = makeMesh(`booth_side_rail_${sideTag}`, sideRailGeo, matTrim);
    rail.position.set(sx * L.sidePostX, L.kickTopY, 0);
    rail.userData.aoOccluder = false;
    animGroup.add(rail);

    const vBar = makeMesh(`booth_muntin_v_${sideTag}`, sideMuntinVGeo, matBooth);
    vBar.position.set(sx * L.sidePostX, L.kickTopY + sideWinH * 0.5, 0);
    vBar.userData.aoOccluder = false;
    animGroup.add(vBar);

    for (const [hIdx, frac] of [[1, 0.34], [2, 0.68]]) {
      const hBar = makeMesh(`booth_muntin_h_${sideTag}_${hIdx}`, sideMuntinHGeo, matBooth);
      hBar.position.set(sx * L.sidePostX, L.kickTopY + sideWinH * frac, 0);
      hBar.userData.aoOccluder = false;
      animGroup.add(hBar);
    }

    if (sideTag === 'r') {
      const glassR = makeMesh('booth_glass_r', sideGlassGeo, matGlass, false);
      glassR.position.set(sx * L.sidePostX, L.kickTopY + sideWinH * 0.5, 0);
      animGroup.add(glassR);
    } else {
      const topGlassGeo = makeRoundedBox(0.010 * S, sideWinH * 0.62, L.innerSpan - 0.03 * S, 0.002 * S, 1, 2.0);
      const glassLTop = makeMesh('booth_glass_l_top', topGlassGeo, matGlass, false);
      glassLTop.position.set(sx * L.sidePostX, L.kickTopY + sideWinH * 0.68, 0);
      animGroup.add(glassLTop);
      topGlassGeo.dispose();

      const shardEdgeGeo = makeBeveledExtrude(
        [[0, 0], [0.16 * S, 0], [0.09 * S, 0.14 * S], [0.02 * S, 0.08 * S]],
        0.010 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
      );
      const shard1 = makeMesh('booth_broken_pane_shard_1', shardEdgeGeo, matGlass, false);
      shard1.position.set(sx * L.sidePostX, L.kickTopY + 0.02 * S, -0.22 * S);
      animGroup.add(shard1);

      const shard2 = makeMesh('booth_broken_pane_shard_2', shardEdgeGeo, matGlass, false);
      shard2.position.set(sx * L.sidePostX, L.kickTopY + sideWinH * 0.32, 0.14 * S);
      shard2.rotation.x = Math.PI;
      animGroup.add(shard2);
      shardEdgeGeo.dispose();
    }
  }
  kickPanelGeo.dispose();
  sideRailGeo.dispose();
  sideGlassGeo.dispose();
  sideMuntinHGeo.dispose();
  sideMuntinVGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.07 * S, L.roofFasciaH, L.boothD + 0.07 * S, 0.016 * S, 2, L.smoothVal));
  const fasciaMesh = markNamedPart(makeMesh('booth_roof_fascia', fasciaGeo, matBooth));
  fasciaMesh.position.set(0, L.roofBaseY + L.roofFasciaH * 0.5, 0);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.03 * S, L.roofCapH, L.boothD - 0.03 * S, 0.028 * S, 2, 2.35, 0.78));
  const capMesh = markNamedPart(makeMesh('booth_roof_cap', capGeo, matTrim));
  capMesh.position.set(0, L.roofBaseY + L.roofFasciaH + L.roofCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.038 * S, 0.32 * S, 0.010 * S, 1, 2.5));
  const ventMesh = makeMesh('booth_roof_vent', ventGeo, matIron);
  ventMesh.position.set(-0.08 * S, L.totalH + 0.004 * S, -0.06 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const antennaPipeGeo = makeTaperedTube(
    [
      [0.24 * S, L.roofBaseY + L.roofFasciaH + L.roofCapH * 0.4, -0.18 * S],
      [0.28 * S, L.totalH + 0.14 * S, -0.16 * S],
      [0.39 * S, L.totalH + 0.22 * S, -0.10 * S]
    ],
    [0.016 * S, 0.013 * S, 0.010 * S], 10, 8
  );
  const antennaPipe = makeMesh('booth_bent_roof_antenna', antennaPipeGeo, matSteel);
  animGroup.add(antennaPipe);
  antennaPipeGeo.dispose();

  for (const [signTag, faceDir] of [['f', '+z'], ['l', '+x'], ['r', '-x'], ['b', '-z']]) {
    mountSurfaceDecal(`booth_sign_${signTag}`, fasciaMesh, matSignDecal, [L.boothW * 0.78, L.roofFasciaH * 0.68], {
      face: faceDir,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const lampHousingGeo = makeRoundedBox(0.42 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.4);
  const lampHousing = makeMesh('booth_ceiling_lamp_housing', lampHousingGeo, matIron);
  lampHousing.position.set(0, L.roofBaseY - 0.028 * S, 0.04 * S);
  lampHousing.rotation.z = -0.09;
  animGroup.add(lampHousing);
  lampHousingGeo.dispose();

  const lampTubeGeo = makeLatheProfile(
    [[0, -0.18 * S], [0.016 * S, -0.18 * S], [0.016 * S, 0.18 * S], [0, 0.18 * S]],
    10
  );
  const lampTube = markNamedPart(makeMesh('booth_ceiling_light_tube', lampTubeGeo, matEmissive, false));
  lampTube.rotation.z = Math.PI * 0.5 - 0.09;
  lampTube.position.set(0, L.roofBaseY - 0.052 * S, 0.04 * S);
  animGroup.add(lampTube);
  lampTubeGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.04 * S, 0.036 * S, 0.28 * S, 0.009 * S, 1, 2.5));
  const shelfMesh = markNamedPart(makeMesh('booth_interior_shelf', shelfGeo, matIron));
  shelfMesh.position.set(0, L.shelfY, L.backInnerZ + 0.13 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `booth_shelf_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.28 * S, L.shelfY - 0.14 * S, L.backInnerZ],
      [sx * 0.28 * S, L.shelfY - 0.012 * S, L.backInnerZ + 0.22 * S],
      0.012 * S, matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const bookGeo = makeRoundedBox(0.22 * S, 0.042 * S, 0.16 * S, 0.006 * S, 1, 2.3);
  const bookMesh = makeMesh('booth_torn_phonebook', bookGeo, matWood);
  bookMesh.position.set(0.18 * S, L.shelfY + 0.036 * S, L.backInnerZ + 0.13 * S);
  bookMesh.rotation.y = 0.28;
  animGroup.add(bookMesh);
  bookGeo.dispose();

  const phoneBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.17 * S, 0.018 * S, 2, 2.55));
  const phoneBody = markNamedPart(makeMesh('payphone_unit_body', phoneBodyGeo, matSteel));
  phoneBody.position.set(0, L.phoneCenterY, L.backInnerZ + 0.08 * S);
  animGroup.add(phoneBody);
  phoneBodyGeo.dispose();

  const coinVaultGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.16 * S, 0.18 * S, 0.012 * S, 1, 2.6));
  const coinVault = makeMesh('payphone_coin_vault', coinVaultGeo, matIron);
  coinVault.position.set(0, L.phoneCenterY - 0.14 * S, L.backInnerZ + 0.092 * S);
  animGroup.add(coinVault);
  coinVaultGeo.dispose();

  const coinBezelGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const coinBezel = makeMesh('payphone_coin_slot_bezel', coinBezelGeo, matBrass);
  coinBezel.position.set(0.075 * S, L.phoneCenterY + 0.15 * S, L.backInnerZ + 0.166 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const cradleGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.048 * S, 0.008 * S, 1, 2.4);
  const cradleMesh = makeMesh('payphone_cradle_hook', cradleGeo, matIron);
  cradleMesh.position.set(-0.155 * S, L.phoneCenterY + 0.08 * S, L.backInnerZ + 0.09 * S);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  mountSurfaceDecal('payphone_keypad_plate', phoneBody, matKeypadDecal, [0.19 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.065 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [-0.11 * S, L.phoneCenterY - 0.18 * S, L.backInnerZ + 0.14 * S], {
    role: 'dangling_handset',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_sway_offset', { rot: [0, 0, 0.14 + openAmount * 0.16] });

  const cordGeo = makeTaperedTube(
    [
      [0, 0.02 * S, 0],
      [-0.045 * S, -0.11 * S, 0.025 * S],
      [-0.02 * S, -0.25 * S, 0.04 * S],
      [-0.06 * S, -0.36 * S, 0.02 * S]
    ],
    0.008 * S, 14, 8
  );
  const cordMesh = makeMesh('payphone_armored_cord', cordGeo, matSteel);
  handsetOffset.add(cordMesh);
  cordGeo.dispose();

  const handleGripGeo = makeTaperedTube(
    [
      [-0.06 * S, -0.35 * S, 0.02 * S],
      [-0.09 * S, -0.45 * S, 0.035 * S],
      [-0.07 * S, -0.55 * S, 0.025 * S]
    ],
    0.017 * S, 10, 8
  );
  const handleGrip = markNamedPart(makeMesh('payphone_handset_grip', handleGripGeo, matIron));
  handsetOffset.add(handleGrip);
  handleGripGeo.dispose();

  const earCupGeo = makeLatheProfile(
    [[0, 0], [0.028 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]],
    12
  );
  for (const [cIdx, cx, cy, rz] of [[1, -0.055 * S, -0.36 * S, -0.35], [2, -0.065 * S, -0.54 * S, 0.35]]) {
    const cup = makeMesh(`payphone_handset_cup_${cIdx}`, earCupGeo, matTrim);
    cup.position.set(cx, cy, 0.032 * S);
    cup.rotation.set(Math.PI * 0.5, 0, rz);
    handsetOffset.add(cup);
  }
  earCupGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.innerSpan * 0.5 + 0.006 * S, L.plinthH + L.floorMatH + 0.008 * S, L.frontPostZ], {
    role: 'booth_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.058 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.009 * S, 1, 2.5));
  const doorLeftStile = makeMesh('door_stile_hinge', stileGeo, matBooth);
  doorLeftStile.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorLeftStile);

  const doorRightStile = makeMesh('door_stile_latch', stileGeo, matBooth);
  doorRightStile.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorRightStile);
  stileGeo.dispose();

  const doorInnerW = L.doorW - stileW * 2 + 0.012 * S;
  const doorKickH = L.kickH - L.floorMatH - 0.01 * S;
  const doorKickGeo = makeRoundedBox(doorInnerW, doorKickH, L.doorThick - 0.008 * S, 0.007 * S, 1, 2.4);
  const doorKick = markNamedPart(makeMesh('door_kick_panel', doorKickGeo, matBooth));
  doorKick.position.set(L.doorW * 0.5, doorKickH * 0.5, 0);
  doorOffset.add(doorKick);
  doorKickGeo.dispose();

  const doorTopRailGeo = makeRoundedBox(doorInnerW, 0.068 * S, L.doorThick - 0.004 * S, 0.007 * S, 1, 2.5);
  const doorTopRail = makeMesh('door_top_rail', doorTopRailGeo, matBooth);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH - 0.034 * S, 0);
  doorOffset.add(doorTopRail);

  const doorMidRail = makeMesh('door_mid_rail', doorTopRailGeo, matTrim);
  doorMidRail.position.set(L.doorW * 0.5, doorKickH + 0.022 * S, 0);
  doorOffset.add(doorMidRail);
  doorTopRailGeo.dispose();

  const doorWinH = L.doorH - doorKickH - 0.12 * S;
  const doorGlassGeo = makeRoundedBox(doorInnerW - 0.02 * S, doorWinH * 0.56, 0.010 * S, 0.002 * S, 1, 2.0);
  const doorGlass = makeMesh('door_glass_upper', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorKickH + 0.056 * S + doorWinH * 0.72, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorMuntinGeo = makeRoundedBox(doorInnerW - 0.01 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const doorMuntin = makeMesh('door_muntin_mid', doorMuntinGeo, matBooth);
  doorMuntin.position.set(L.doorW * 0.5, doorKickH + 0.056 * S + doorWinH * 0.44, 0);
  doorOffset.add(doorMuntin);
  doorMuntinGeo.dispose();

  const handleGeo = makeTaperedTube(
    [
      [L.doorW - stileW * 0.45, L.doorH * 0.44, L.doorThick * 0.45],
      [L.doorW - stileW * 0.45, L.doorH * 0.44, L.doorThick * 0.5 + 0.048 * S],
      [L.doorW - stileW * 0.45, L.doorH * 0.55, L.doorThick * 0.5 + 0.048 * S],
      [L.doorW - stileW * 0.45, L.doorH * 0.55, L.doorThick * 0.45]
    ],
    0.012 * S, 12, 8
  );
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleGeo, matBrass));
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingeKnuckleGeo = makeLatheProfile(
    [[0, -0.032 * S], [0.014 * S, -0.032 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]],
    10
  );
  for (const [hIdx, hy] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(-0.006 * S, hy, L.doorThick * 0.35);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  if (hasVandalDebris) {
    mountSurfaceDecal('door_graffiti_tag', doorKick, matGraffitiDecal, [doorInnerW * 0.84, doorKickH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: doorOffset
    });

    mountSurfaceDecal('back_wall_graffiti_tag', backWall, matGraffitiDecal, [L.innerSpan * 0.74, 0.56 * S], {
      face: '-z',
      offsetUV: [0.08 * S, -0.22 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.14 * S, L.innerSpan + 0.08 * S, 0.006 * S, 1, 2.4));
    const plank = markNamedPart(makeMesh('vandal_boarded_plank', plankGeo, matWood));
    plank.position.set(L.sidePostX + L.postW * 0.5 + 0.010 * S, L.kickTopY + sideWinH * 0.24, 0);
    plank.rotation.x = 0.22;
    animGroup.add(plank);
    plankGeo.dispose();

    const nailGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 8);
    for (const [nIdx, nz, ny] of [[1, -0.34 * S, -0.075 * S], [2, 0.34 * S, 0.075 * S]]) {
      const nail = makeMesh(`vandal_plank_nail_${nIdx}`, nailGeo, matIron);
      nail.rotation.z = Math.PI * 0.5;
      nail.position.set(L.sidePostX + L.postW * 0.5 + 0.022 * S, L.kickTopY + sideWinH * 0.24 + ny, nz);
      animGroup.add(nail);
    }
    nailGeo.dispose();

    const sprayCanGeo = makeLatheProfile(
      [
        [0, 0], [L.rCan, 0], [L.rCan, 0.135 * S],
        [L.rCan * 0.68, 0.158 * S], [L.rCan * 0.34, 0.162 * S],
        [L.rCan * 0.34, 0.182 * S], [0, 0.182 * S]
      ],
      12
    );
    const canUpright = markNamedPart(makeMesh('vandal_spray_can_upright', sprayCanGeo, matSpray));
    canUpright.position.set(L.boothW * 0.5 + 0.042 * S, L.plinthH, L.boothD * 0.5 - 0.12 * S);
    animGroup.add(canUpright);

    const canFallen = makeMesh('vandal_spray_can_fallen', sprayCanGeo, matSteel);
    canFallen.position.set(L.boothW * 0.5 + 0.036 * S, L.plinthH + L.rCan, L.boothD * 0.5 - 0.26 * S);
    canFallen.rotation.set(0, 0.55, Math.PI * 0.5);
    animGroup.add(canFallen);
    sprayCanGeo.dispose();

    const floorShardGeo = makeFaceted(makeBeveledExtrude(
      [[0, 0], [0.068 * S, 0.01 * S], [0.034 * S, 0.056 * S]],
      0.008 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    ));
    for (const [sIdx, sx, sz, ry] of [
      [1, L.boothW * 0.5 + 0.03 * S, 0.08 * S, 0.4 + rand() * 0.3],
      [2, L.boothW * 0.5 + 0.05 * S, -0.06 * S, 1.9 + rand() * 0.3],
      [3, 0.22 * S, L.frontPostZ + 0.08 * S, 2.8 + rand() * 0.3]
    ]) {
      const fShard = makeMesh(`vandal_floor_shard_${sIdx}`, floorShardGeo, matGlass, false);
      fShard.position.set(sx, L.plinthH + 0.004 * S, sz);
      fShard.rotation.y = ry;
      animGroup.add(fShard);
    }
    floorShardGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.plinthH + L.floorMatH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.14 * S, L.shelfY + 0.018 * S, L.backInnerZ + 0.13 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, backWall, fasciaMesh, capMesh, ...cornerPosts], {
    name: 'col_booth_enclosure',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_booth_door',
    type: 'box',
    parentNode: doorOffset,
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