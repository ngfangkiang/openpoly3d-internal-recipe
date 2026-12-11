// Asset: farm_watering_can | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'farm_watering_can',
  name: 'Farm Watering Can',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'watering_tool', 'farm_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'watering_can', 'garden', 'tool', 'cozy', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Top wooden carry handle grip point for character holding or rack hanging',
    spout_fx: 'Spout or sprinkler rose tip emitter for water stream and droplet VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_green',
      options: ['meadow_green', 'galvanized_zinc', 'sunflower_enamel', 'terracotta_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.30,
      max: 0.52,
      step: 0.02
    },
    hasSprinklerRose: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaterFill: {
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
      label: 'Meadow Enamel Can',
      values: { colorway: 'meadow_green', accentColor: '', canHeight: 0.40, hasSprinklerRose: true, hasWaterFill: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Zinc Pitcher',
      values: { colorway: 'galvanized_zinc', accentColor: '', canHeight: 0.30, hasSprinklerRose: false, hasWaterFill: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Can',
      values: { colorway: 'terracotta_copper', accentColor: '', canHeight: 0.52, hasSprinklerRose: true, hasWaterFill: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Dewdrop Lantern Can',
      values: { colorway: 'meadow_green', accentColor: '#00E5FF', canHeight: 0.42, hasSprinklerRose: true, hasWaterFill: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sunflower Open Spout',
      values: { colorway: 'sunflower_enamel', accentColor: '#FF9E2C', canHeight: 0.46, hasSprinklerRose: false, hasWaterFill: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'farm_wooden_wheelbarrow',
    'farm_raised_veggie_bed',
    'farm_harvest_basket',
    'farm_rustic_well'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_green', 'galvanized_zinc', 'sunflower_enamel', 'terracotta_copper'], 'meadow_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 0.30, 0.52, 0.40);
  const hasSprinklerRose = options.hasSprinklerRose !== undefined ? Boolean(options.hasSprinklerRose) : true;
  const hasWaterFill = options.hasWaterFill !== undefined ? Boolean(options.hasWaterFill) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, hasSprinklerRose, hasWaterFill, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    meadow_green:      { body: '#3B8C5A', trim: '#D4A24C', wood: '#9C6B3F', iron: '#3A414A', water: '#4EC5E8', glow: '#FF9E2C', isBareMetal: false },
    galvanized_zinc:   { body: '#AEB8C2', trim: '#D4A24C', wood: '#8B5E38', iron: '#454D57', water: '#5ACCEB', glow: '#00E5FF', isBareMetal: true },
    sunflower_enamel:  { body: '#E6A82E', trim: '#C87838', wood: '#6E4726', iron: '#3A414A', water: '#4BC4E6', glow: '#FF9E2C', isBareMetal: false },
    terracotta_copper: { body: '#C6643C', trim: '#E0A458', wood: '#7A4E2A', iron: '#3E3632', water: '#4BBCE0', glow: '#FF9E2C', isBareMetal: false }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyH = canHeight * S;
  const rBase = 0.162 * S;
  const rBelly = 0.174 * S;
  const rTop = 0.132 * S;
  const rInner = rTop - 0.018 * S;
  const spoutBaseY = bodyH * 0.22;
  const spoutTipY = bodyH * 1.04;
  const spoutTipZ = rBelly * 2.15;
  const spoutPrevY = bodyH * 0.84;
  const spoutPrevZ = rBelly * 1.88;
  const spoutPitchX = Math.atan2(spoutTipZ - spoutPrevZ, spoutTipY - spoutPrevY);
  const roseLen = 0.088 * S;
  const rRoseFace = 0.068 * S;
  const carryApexY = bodyH + 0.19 * S;
  const carryApexZ = -0.015 * S;
  const fxExtra = hasSprinklerRose ? roseLen : 0.014 * S;
  const fxTipY = spoutTipY + Math.cos(spoutPitchX) * fxExtra;
  const fxTipZ = spoutTipZ + Math.sin(spoutPitchX) * fxExtra;

  const L = strictLayout({
    S, bodyH, rBase, rBelly, rTop, rInner,
    spoutBaseY, spoutTipY, spoutTipZ, spoutPrevY, spoutPrevZ, spoutPitchX,
    roseLen, rRoseFace, carryApexY, carryApexZ, fxTipY, fxTipZ,
    rRivet: 0.0085 * S,
    rSpoutBase: 0.044 * S,
    rSpoutTip: 0.022 * S
  });

  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.isBareMetal ? 0.34 : 0.44,
    metalness: pal.isBareMetal ? 0.52 : 0.14,
    hdrMetalness: pal.isBareMetal ? 0.84 : 0.26,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_can_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_can_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_can_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWater = makeMat('mat_can_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.32 : 0.04,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.32
  });
  const matLeaf = makeMat('mat_can_leaf', 'cloth_accent', {
    color: '#56A846',
    roughness: 0.62,
    metalness: 0.02
  });
  const matDewGlow = makeMat('mat_can_dew_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_can_body) {
      matByName.mat_can_body.color.set(p.body);
      setBasePbr(matByName.mat_can_body, {
        roughness: p.isBareMetal ? 0.34 : 0.44,
        metalness: p.isBareMetal ? 0.52 : 0.14,
        hdrMetalness: p.isBareMetal ? 0.84 : 0.26
      });
    }
    if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
    if (matByName.mat_can_wood) matByName.mat_can_wood.color.set(p.wood);
    if (matByName.mat_can_iron) matByName.mat_can_iron.color.set(p.iron);
    if (matByName.mat_can_water) {
      matByName.mat_can_water.color.set(p.water);
      setDayEmissive(matByName.mat_can_water, p.water, 0.04);
      setNightEmissive(matByName.mat_can_water, p.water, 0.32);
    }
    if (matByName.mat_can_dew_glow) {
      matByName.mat_can_dew_glow.color.set(gHex);
      setDayEmissive(matByName.mat_can_dew_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_can_dew_glow, gHex, 1.40);
    }
  });

  // Primary hollow-walled vessel body
  const bodyProfile = [
    [0, 0.008 * S],
    [L.rBase * 0.88, 0.008 * S],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.03, 0],
    [L.rBase * 1.04, 0.022 * S],
    [L.rBelly * 0.99, L.bodyH * 0.12],
    [L.rBelly, L.bodyH * 0.34],
    [L.rBelly * 0.95, L.bodyH * 0.58],
    [L.rTop * 1.06, L.bodyH * 0.84],
    [L.rTop, L.bodyH * 0.95],
    [L.rTop + 0.011 * S, L.bodyH * 0.985],
    [L.rTop + 0.006 * S, L.bodyH],
    [L.rInner + 0.004 * S, L.bodyH],
    [L.rInner, L.bodyH * 0.96],
    [L.rInner * 1.04, L.bodyH * 0.64],
    [0, L.bodyH * 0.64]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 28, null, 42);
  const bodyMesh = markNamedPart(makeMesh('watering_can_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Rolled brass stiffening bands
  const botBandGeo = new THREE.TorusGeometry(L.rBase * 1.025, 0.009 * S, 8, 28);
  const botBand = makeMesh('watering_can_rib_bot', botBandGeo, matTrim);
  botBand.rotation.x = Math.PI * 0.5;
  botBand.position.set(0, 0.024 * S, 0);
  animGroup.add(botBand);
  botBandGeo.dispose();

  const midBandGeo = new THREE.TorusGeometry(L.rBelly * 0.985, 0.0085 * S, 8, 28);
  const midBand = makeMesh('watering_can_rib_mid', midBandGeo, matTrim);
  midBand.rotation.x = Math.PI * 0.5;
  midBand.position.set(0, L.bodyH * 0.44, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const topBandGeo = new THREE.TorusGeometry(L.rTop + 0.007 * S, 0.008 * S, 8, 28);
  const topBand = makeMesh('watering_can_rib_top', topBandGeo, matTrim);
  topBand.rotation.x = Math.PI * 0.5;
  topBand.position.set(0, L.bodyH * 0.98, 0);
  animGroup.add(topBand);
  topBandGeo.dispose();

  // Front half-moon splash guard (+Z half)
  const rSplash = L.rTop + 0.004 * S;
  const splashPts = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI;
    splashPts.push([Math.cos(a) * rSplash, Math.sin(a) * rSplash]);
  }
  const splashGeo = makeBeveledExtrude(splashPts, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  });
  const splashMesh = markNamedPart(makeMesh('watering_can_splash_guard', splashGeo, matBody));
  splashMesh.rotation.x = Math.PI * 0.5;
  splashMesh.position.set(0, L.bodyH - 0.002 * S, 0);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  const splashTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(rSplash * 1.98, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.4));
  const splashTrim = makeMesh('watering_can_splash_trim', splashTrimGeo, matTrim);
  splashTrim.position.set(0, L.bodyH + 0.001 * S, 0.004 * S);
  animGroup.add(splashTrim);
  splashTrimGeo.dispose();

  // Tapered swan-neck spout (+Z)
  const spoutPts = [
    [0, L.spoutBaseY, L.rBelly * 0.62],
    [0, L.bodyH * 0.30, L.rBelly * 1.10],
    [0, L.bodyH * 0.56, L.rBelly * 1.54],
    [0, L.spoutPrevY, L.spoutPrevZ],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutRadii = [L.rSpoutBase * 1.12, L.rSpoutBase, L.rSpoutBase * 0.78, L.rSpoutTip * 1.18, L.rSpoutTip];
  const spoutGeo = makeTaperedTube(spoutPts, spoutRadii, 20, 16, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('watering_can_spout', spoutGeo, matBody));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Soldered brass collar at spout-to-body junction
  const flangePitch = Math.atan2(L.rBelly * 0.48, L.bodyH * 0.08);
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rSpoutBase * 1.38, 0], [L.rSpoutBase * 1.42, 0.012 * S],
    [L.rSpoutBase * 1.14, 0.032 * S], [L.rSpoutBase * 1.02, 0.042 * S], [0, 0.042 * S]
  ], 18, null, 38);
  const flangeMesh = makeMesh('watering_can_spout_flange', flangeGeo, matTrim);
  flangeMesh.position.set(0, L.bodyH * 0.25, L.rBelly * 0.88);
  flangeMesh.rotation.x = flangePitch;
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  // Structural brace strut between upper body neck and mid spout
  const braceBodyPt = [0, L.bodyH * 0.84, L.rTop * 0.90];
  const braceSpoutPt = [0, L.bodyH * 0.70, L.rBelly * 1.72];
  makeStrutBetween('watering_can_spout_brace', braceBodyPt, braceSpoutPt, 0.0085 * S, matTrim, {
    parent: animGroup, embed: 0.018 * S, radialSeg: 10
  });

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const ferruleBody = makeMesh('watering_can_brace_ferrule_body', ferruleGeo, matTrim);
  ferruleBody.position.set(0, L.bodyH * 0.84, L.rTop * 0.98);
  animGroup.add(ferruleBody);
  ferruleGeo.dispose();

  const spoutClampGeo = new THREE.TorusGeometry(L.rSpoutBase * 0.72, 0.008 * S, 8, 16);
  const spoutClamp = makeMesh('watering_can_brace_ferrule_spout', spoutClampGeo, matTrim);
  spoutClamp.position.set(0, L.bodyH * 0.70, L.rBelly * 1.72);
  spoutClamp.rotation.x = L.spoutPitchX + Math.PI * 0.5;
  animGroup.add(spoutClamp);
  spoutClampGeo.dispose();

  // Sprinkler rose head OR rolled brass open pouring lip
  const nozzleGroup = makeGroup('watering_can_nozzle_group');
  nozzleGroup.position.set(0, L.spoutTipY, L.spoutTipZ);
  nozzleGroup.rotation.x = L.spoutPitchX;
  animGroup.add(nozzleGroup);

  if (hasSprinklerRose) {
    const collarGeo = makeLatheProfile([
      [0, -0.012 * S], [L.rSpoutTip * 1.24, -0.012 * S], [L.rSpoutTip * 1.28, 0.016 * S],
      [L.rSpoutTip * 1.12, 0.022 * S], [0, 0.022 * S]
    ], 18, null, 38);
    const roseCollar = makeMesh('watering_can_rose_collar', collarGeo, matIron);
    nozzleGroup.add(roseCollar);
    collarGeo.dispose();

    const roseGeo = makeLatheProfile([
      [0, 0.014 * S],
      [L.rSpoutTip * 1.06, 0.014 * S],
      [L.rSpoutTip * 1.55, 0.034 * S],
      [L.rRoseFace * 0.96, L.roseLen * 0.76],
      [L.rRoseFace * 1.04, L.roseLen * 0.92],
      [L.rRoseFace * 0.98, L.roseLen],
      [0, L.roseLen]
    ], 24, null, 40);
    const roseMesh = markNamedPart(makeMesh('watering_can_sprinkler_rose', roseGeo, matTrim));
    nozzleGroup.add(roseMesh);
    roseGeo.dispose();

    const roseRimGeo = new THREE.TorusGeometry(L.rRoseFace * 0.99, 0.007 * S, 8, 24);
    const roseRim = makeMesh('watering_can_rose_rim', roseRimGeo, matTrim);
    roseRim.rotation.x = Math.PI * 0.5;
    roseRim.position.set(0, L.roseLen - 0.002 * S, 0);
    nozzleGroup.add(roseRim);
    roseRimGeo.dispose();

    const matRoseFace = makeCanvasDecal('mat_can_rose_faceplate', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
      ctx2d.fillStyle = '#C6923A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#7A541C';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B241C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
      for (const [ringR, count] of [[rad * 0.34, 8], [rad * 0.64, 14], [rad * 0.84, 18]]) {
        for (let k = 0; k < count; k++) {
          const ang = (k / count) * Math.PI * 2;
          ctx2d.beginPath();
          ctx2d.arc(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, 6.5, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.48 });

    mountSurfaceDecal('watering_can_rose_holes', roseMesh, matRoseFace, [L.rRoseFace * 1.72, L.rRoseFace * 1.72], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: nozzleGroup
    });
  } else {
    const lipGeo = makeLatheProfile([
      [0, -0.010 * S], [L.rSpoutTip * 1.15, -0.010 * S], [L.rSpoutTip * 1.32, 0.010 * S],
      [L.rSpoutTip * 1.16, 0.018 * S], [L.rSpoutTip * 0.78, 0.018 * S],
      [L.rSpoutTip * 0.72, 0.004 * S], [0, 0.004 * S]
    ], 18, null, 38);
    const lipMesh = markNamedPart(makeMesh('watering_can_spout_lip', lipGeo, matTrim));
    nozzleGroup.add(lipMesh);
    lipGeo.dispose();
  }

  // Rear pouring D-handle (-Z)
  const rearPts = [
    [0, L.bodyH * 0.84, -L.rTop * 0.86],
    [0, L.bodyH * 0.86, -(L.rBelly + 0.115 * S)],
    [0, L.bodyH * 0.56, -(L.rBelly + 0.148 * S)],
    [0, L.bodyH * 0.24, -(L.rBelly + 0.110 * S)],
    [0, L.bodyH * 0.18, -L.rBase * 0.86]
  ];
  const rearHandleGeo = makeTaperedTube(rearPts, 0.015 * S, 20, 12, {
    profile: 'strap', aspect: 0.52, normalHint: [0, 0, -1], capEnds: true
  });
  const rearHandle = markNamedPart(makeMesh('watering_can_rear_handle', rearHandleGeo, matBody));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const rearLugTop = makeMesh('watering_can_rear_lug_top', lugGeo, matTrim);
  rearLugTop.position.set(0, L.bodyH * 0.84, -L.rTop * 1.02);
  const rearLugBot = makeMesh('watering_can_rear_lug_bot', lugGeo, matTrim);
  rearLugBot.position.set(0, L.bodyH * 0.18, -L.rBase * 1.00);
  animGroup.add(rearLugTop, rearLugBot);

  // Rear brass hanging loop on back heel for back_34 visual interest
  const hangRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const hangRing = makeMesh('watering_can_rear_hang_ring', hangRingGeo, matIron);
  hangRing.position.set(0, L.bodyH * 0.12, -(L.rBase + 0.014 * S));
  hangRing.rotation.x = 0.28;
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  // Top arched carry handle + turned wooden grip
  const carryPts = [
    [0, L.bodyH * 0.86, -L.rTop * 0.90],
    [0, L.bodyH + 0.08 * S, -L.rTop * 0.92],
    [0, L.carryApexY, -0.068 * S],
    [0, L.carryApexY, 0.040 * S],
    [0, L.bodyH + 0.11 * S, L.rTop * 0.86],
    [0, L.bodyH * 0.94, L.rTop * 0.74]
  ];
  const carryGeo = makeTaperedTube(carryPts, 0.013 * S, 22, 12, {
    profile: 'strap', aspect: 0.56, normalHint: [0, 1, 0], capEnds: true
  });
  const carryHandle = markNamedPart(makeMesh('watering_can_carry_handle', carryGeo, matTrim));
  animGroup.add(carryHandle);
  carryGeo.dispose();

  const gripLen = 0.125 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [0.018 * S, -gripLen * 0.5],
    [0.023 * S, -gripLen * 0.34],
    [0.026 * S, 0],
    [0.023 * S, gripLen * 0.34],
    [0.018 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 18, null, 38);
  const woodGrip = markNamedPart(makeMesh('watering_can_wood_grip', gripGeo, matWood));
  woodGrip.rotation.x = Math.PI * 0.5;
  woodGrip.position.set(0, L.carryApexY, L.carryApexZ);
  animGroup.add(woodGrip);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.018 * S], [0, 0.018 * S]
  ], 14, null, 38);
  for (const [ci, sz] of [[1, 1], [2, -1]]) {
    const cap = makeMesh(`watering_can_grip_cap_${ci}`, capGeo, matTrim);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(0, L.carryApexY, L.carryApexZ + sz * (gripLen * 0.48));
    animGroup.add(cap);
  }
  capGeo.dispose();

  const carryLugFront = makeMesh('watering_can_carry_lug_f', lugGeo, matTrim);
  carryLugFront.rotation.x = Math.PI * 0.5;
  carryLugFront.position.set(0, L.bodyH + 0.008 * S, L.rTop * 0.74);
  animGroup.add(carryLugFront);
  lugGeo.dispose();

  // Chunky vinyl rivets on brackets and splash trim
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetPositions = [
    [-0.013 * S, L.bodyH * 0.84, -(L.rTop * 1.02 + 0.010 * S)],
    [0.013 * S, L.bodyH * 0.84, -(L.rTop * 1.02 + 0.010 * S)],
    [-0.013 * S, L.bodyH * 0.18, -(L.rBase * 1.00 + 0.010 * S)],
    [0.013 * S, L.bodyH * 0.18, -(L.rBase * 1.00 + 0.010 * S)],
    [-rSplash * 0.84, L.bodyH + 0.011 * S, 0.004 * S],
    [rSplash * 0.84, L.bodyH + 0.011 * S, 0.004 * S],
    [-0.011 * S, L.bodyH + 0.018 * S, L.rTop * 0.74],
    [0.011 * S, L.bodyH + 0.018 * S, L.rTop * 0.74]
  ];
  for (let ri = 0; ri < rivetPositions.length; ri++) {
    const rv = makeMesh(`watering_can_rivet_${ri + 1}`, rivetGeo, matIron);
    rv.position.set(rivetPositions[ri][0], rivetPositions[ri][1], rivetPositions[ri][2]);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Firefly dewdrop charm suspended from the spout brace (localized nightMode emissive)
  const charmX = 0, charmY = L.bodyH * 0.75, charmZ = L.rTop * 1.48;
  const charmRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);
  const charmRing = makeMesh('watering_can_charm_ring', charmRingGeo, matTrim);
  charmRing.position.set(charmX, charmY, charmZ);
  charmRing.rotation.y = Math.PI * 0.5;
  animGroup.add(charmRing);
  charmRingGeo.dispose();

  const charmCapGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.009 * S, 0.012 * S], [0, 0.012 * S]
  ], 12, null, 38);
  const charmCap = makeMesh('watering_can_charm_cap', charmCapGeo, matTrim);
  charmCap.position.set(charmX, charmY - 0.018 * S, charmZ);
  animGroup.add(charmCap);
  charmCapGeo.dispose();

  const dewGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const dewGem = markNamedPart(makeMesh('watering_can_dew_gem', dewGemGeo, matDewGlow, false));
  dewGem.scale.set(0.82, 1.25, 0.82);
  dewGem.position.set(charmX, charmY - 0.032 * S, charmZ);
  animGroup.add(dewGem);
  dewGemGeo.dispose();

  // Interior water fill + floating meadow sprout
  if (hasWaterFill) {
    const waterY = L.bodyH * 0.82;
    const waterGeo = makeLatheProfile([
      [0, waterY - 0.010 * S],
      [L.rInner * 0.99, waterY - 0.010 * S],
      [L.rInner * 0.99, waterY],
      [L.rInner * 0.45, waterY + 0.004 * S],
      [0, waterY + 0.005 * S]
    ], 24, null, 38);
    const waterMesh = markNamedPart(makeMesh('watering_can_water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const leafGeo = makeSmoothBlob(0.024 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.35, scaleY: 0.24, scaleZ: 0.88, seed: 11
    });
    for (const [li, lx, lz, ry] of [[1, -0.028 * S, -0.048 * S, 0.4], [2, 0.022 * S, -0.056 * S, -0.6]]) {
      const leaf = makeMesh(`watering_can_float_leaf_${li}`, leafGeo, matLeaf);
      leaf.position.set(lx, waterY + 0.005 * S, lz);
      leaf.rotation.y = ry;
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // Conformed circular farm heritage emblems on both flanks (+X / -X)
  const matEmblem = makeCanvasDecal('mat_can_farm_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized water droplet icon
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 48);
    ctx2d.bezierCurveTo(cx + 36, cy - 2, cx + 34, cy + 36, cx, cy + 36);
    ctx2d.bezierCurveTo(cx - 34, cy + 36, cx - 36, cy - 2, cx, cy - 48);
    ctx2d.fill();
    // Crisp banner text with explicit maxWidth
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FARM CO.', cx, cy + 68, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  const emblemD = Math.min(L.bodyH * 0.36, 0.135 * S);
  mountSurfaceDecal('watering_can_emblem_l', bodyMesh, matEmblem, [emblemD, emblemD], {
    face: '+x', shape: 'circle', offsetUV: [0, L.bodyH * 0.10], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('watering_can_emblem_r', bodyMesh, matEmblem, [emblemD, emblemD], {
    face: '-x', shape: 'circle', offsetUV: [0, L.bodyH * 0.10], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  // Hardware interface sockets & analytical collider
  addSocket('grip', animGroup, [0, L.carryApexY, L.carryApexZ], [0, 0, 0], {
    provides: 'tool'
  });
  addSocket('spout_fx', animGroup, [0, L.fxTipY, L.fxTipZ], [L.spoutPitchX, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_watering_can_body',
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