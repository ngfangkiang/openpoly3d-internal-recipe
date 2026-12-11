// Asset: antler_yard_figure | Pack: holiday | OpenPoly3D V1.0 Recipe
// Stylized lighted holiday antler stag yard figure with sculpted lawn plinth, conformal harness, multi-tine antlers, and toggleable fairy-light garland.
// Rig: static_diorama | Align: bottom-only | 5 presets, 7 knobs across 4 groups.

export const meta = {
  id: 'antler_yard_figure',
  name: 'Antler Yard Figure',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_light_source', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['holiday', 'yard', 'antler', 'reindeer', 'stag', 'lawn_ornament', 'winter', 'luminaire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center crown between antlers for floating star toppers or holiday signifiers',
    front_entry: 'Front lawn plinth edge for small gift boxes, yard signs, or accent props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_champagne',
      options: ['warm_champagne', 'frost_silver', 'nordic_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    antlerSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasLightGarland: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSnowPlinth: {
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
      label: 'Champagne Holiday Stag',
      values: { colorway: 'warm_champagne', accentColor: '', antlerSpan: 1.0, hasLightGarland: true, hasSnowPlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lawn Stake Stag',
      values: { colorway: 'frost_silver', accentColor: '', antlerSpan: 0.80, hasLightGarland: false, hasSnowPlinth: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Illuminated Stag',
      values: { colorway: 'warm_champagne', accentColor: '#FF9E2C', antlerSpan: 1.30, hasLightGarland: true, hasSnowPlinth: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Frost Glow Night Stag',
      values: { colorway: 'frost_silver', accentColor: '#00E5FF', antlerSpan: 1.05, hasLightGarland: true, hasSnowPlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Crimson Sculpture',
      values: { colorway: 'nordic_crimson', accentColor: '#FF3B6B', antlerSpan: 1.20, hasLightGarland: false, hasSnowPlinth: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_wreath_lamppost',
    'frosted_pine_planter',
    'wooden_holiday_sleigh'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, createCreatureTorsoSpec, makeCreatureHeadLoft,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_champagne', 'frost_silver', 'nordic_crimson'], 'warm_champagne');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const antlerSpan = clamp(options.antlerSpan, 0.75, 1.35, 1.0);
  const hasLightGarland = options.hasLightGarland !== undefined ? Boolean(options.hasLightGarland) : true;
  const hasSnowPlinth = options.hasSnowPlinth !== undefined ? Boolean(options.hasSnowPlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, antlerSpan, hasLightGarland, hasSnowPlinth, nightMode, scale: scaleVal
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
    warm_champagne: {
      body: '#E8D5B7',
      antler: '#D4A24C',
      velvet: '#C93B4B',
      iron: '#3A414A',
      plinth: '#6E4726',
      snow: '#EEF5FB',
      glow: '#FF9E2C',
      nose: '#C93B4B'
    },
    frost_silver: {
      body: '#D8E3EE',
      antler: '#B8C4D0',
      velvet: '#2F6FD6',
      iron: '#2E3642',
      plinth: '#525964',
      snow: '#F2F8FD',
      glow: '#00E5FF',
      nose: '#2F6FD6'
    },
    nordic_crimson: {
      body: '#B83242',
      antler: '#E0B45A',
      velvet: '#2E6F40',
      iron: '#363C44',
      plinth: '#5A3A22',
      snow: '#F4F7FA',
      glow: '#FFAE38',
      nose: '#E0B45A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_champagne;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.62 * S;
  const plinthD = 0.94 * S;
  const plinthH = 0.085 * S;
  const snowH = 0.048 * S;
  const runnerH = 0.034 * S;
  const baseTopY = hasSnowPlinth ? (plinthH + snowH * 0.78) : runnerH;

  const legH = 0.56 * S;
  const legSpreadX = 0.118 * S;
  const bodyLen = 0.66 * S;
  const chestRx = 0.162 * S;
  const chestRy = 0.172 * S;
  const bodyCenterY = baseTopY + legH;
  const neckBaseY = bodyCenterY + 0.05 * S;
  const neckBaseZ = 0.22 * S;
  const headY = bodyCenterY + 0.44 * S;
  const headZ = 0.35 * S;
  const headLen = 0.27 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, snowH, runnerH, baseTopY,
    legH, legSpreadX, bodyLen, chestRx, chestRy, bodyCenterY,
    neckBaseY, neckBaseZ, headY, headZ, headLen, antlerSpan,
    hasLightGarland, hasSnowPlinth
  });

  const matBody = makeMat('mat_figure_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, weathering: 'subtle'
  });
  const matAntler = makeMat('mat_antler_brass', 'secondary_trim', {
    color: pal.antler, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matVelvet = makeMat('mat_holiday_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_yard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPlinth = makeMat('mat_yard_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSnow = makeMat('mat_yard_snow', 'stone_mineral', {
    color: pal.snow, roughness: 0.88, metalness: 0.0
  });
  const matWire = makeMat('mat_garland_wire', 'secondary_trim', {
    color: '#2E6F40', roughness: 0.66, metalness: 0.06
  });
  const matEye = makeMat('mat_figure_eye', 'organic_skin', {
    color: '#1A1E26', roughness: 0.10, metalness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNose = makeMat('mat_figure_nose', 'emissive_core', {
    color: pal.nose, roughness: 0.14, metalness: 0.12,
    emissive: pal.nose, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: pal.nose, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.nose, nightEmissiveIntensity: 1.15
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_champagne;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_figure_body) matByName.mat_figure_body.color.set(p.body);
    if (matByName.mat_antler_brass) matByName.mat_antler_brass.color.set(p.antler);
    if (matByName.mat_holiday_velvet) matByName.mat_holiday_velvet.color.set(p.velvet);
    if (matByName.mat_yard_iron) matByName.mat_yard_iron.color.set(p.iron);
    if (matByName.mat_yard_plinth) matByName.mat_yard_plinth.color.set(p.plinth);
    if (matByName.mat_yard_snow) matByName.mat_yard_snow.color.set(p.snow);
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_bulb, gHex, 0.22);
      setNightEmissive(matByName.mat_fairy_bulb, gHex, 1.55);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.28);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.70);
    }
    if (matByName.mat_figure_nose) {
      matByName.mat_figure_nose.color.set(p.nose);
      setDayEmissive(matByName.mat_figure_nose, p.nose, 0.12);
      setNightEmissive(matByName.mat_figure_nose, p.nose, 1.15);
    }
  });

  // 1. Yard Base: Snowy Timber Plinth OR Wrought-Iron Stake Runners
  if (L.hasSnowPlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.45, 0.96)
    );
    const plinthMesh = markNamedPart(makeMesh('yard_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const snowGeo = makeRoundedBox(
      L.plinthW - 0.032 * S, L.snowH, L.plinthD - 0.032 * S, 0.020 * S, 2, 2.2
    );
    const snowMesh = markNamedPart(makeMesh('yard_snow_cap', snowGeo, matSnow));
    snowMesh.position.set(0, L.plinthH + L.snowH * 0.38, 0);
    animGroup.add(snowMesh);
    snowGeo.dispose();

    const driftGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.5, scaleX: 1.45, scaleY: 0.34, scaleZ: 1.15, seed: 11
    });
    const driftL = makeMesh('snow_drift_front_l', driftGeo, matSnow);
    driftL.position.set(0.14 * S, L.baseTopY + 0.004 * S, 0.28 * S);
    driftL.rotation.y = 0.28;
    animGroup.add(driftL);
    const driftR = makeMesh('snow_drift_rear_r', driftGeo, matSnow);
    driftR.position.set(-0.15 * S, L.baseTopY + 0.004 * S, -0.26 * S);
    driftR.rotation.y = -0.35;
    animGroup.add(driftR);
    driftGeo.dispose();

    // 4 Wrought-iron U-shaped lawn stakes anchoring the plinth corners
    const stakePts = [
      [0, -0.02 * S, -0.022 * S],
      [0, 0.055 * S, -0.022 * S],
      [0, 0.070 * S, 0],
      [0, 0.055 * S, 0.022 * S],
      [0, -0.02 * S, 0.022 * S]
    ];
    const stakeGeo = makeTaperedTube(stakePts, 0.009 * S, 12, 7);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stake = makeMesh(`lawn_stake_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, stakeGeo, matIron);
        stake.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), L.plinthH * 0.65, sz * (L.plinthD * 0.5 - 0.058 * S));
        stake.rotation.y = sx * sz * 0.35;
        animGroup.add(stake);
      }
    }
    stakeGeo.dispose();

    // Rear-right asymmetric outdoor power transformer box + coiled cord
    const pwrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.068 * S, 0.088 * S, 0.012 * S, 1, 2.8));
    const pwrBox = markNamedPart(makeMesh('yard_power_box', pwrGeo, matIron));
    pwrBox.position.set(-L.plinthW * 0.28, L.baseTopY + 0.026 * S, -L.plinthD * 0.36);
    pwrBox.rotation.y = 0.14;
    animGroup.add(pwrBox);
    pwrGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const pwrLed = makeMesh('power_box_led', ledGeo, matBulb, false);
    pwrLed.position.set(-L.plinthW * 0.28, L.baseTopY + 0.060 * S, -L.plinthD * 0.36 + 0.018 * S);
    animGroup.add(pwrLed);
    ledGeo.dispose();

    const cordPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const a = t * Math.PI * 2.4;
      cordPts.push([
        -L.plinthW * 0.28 + 0.07 * S + Math.cos(a) * 0.036 * S,
        L.baseTopY + 0.008 * S + (1 - t) * 0.014 * S,
        -L.plinthD * 0.36 + Math.sin(a) * 0.032 * S
      ]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.006 * S, 18, 6);
    const cordMesh = makeMesh('power_cord_coil', cordGeo, matIron);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    // Front brass holiday plaque decal
    const matPlaque = makeCanvasDecal('mat_yard_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2816';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WINTER STAG', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('yard_front_plaque', plinthMesh, matPlaque, [0.24 * S, 0.056 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    // Compact wrought-iron lawn runner frame
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.runnerH, 0.62 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const runner = markNamedPart(makeMesh(`yard_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matIron));
      runner.position.set(sx * L.legSpreadX, L.runnerH * 0.5, 0);
      animGroup.add(runner);
    }
    runnerGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpreadX * 2.0 + 0.02 * S, L.runnerH * 0.68, 0.036 * S, 0.008 * S, 1, 2.8));
    for (const [ci, cz] of [[1, 0.18 * S], [2, -0.18 * S]]) {
      const bar = makeMesh(`yard_crossbar_${ci}`, crossGeo, matIron);
      bar.position.set(0, L.runnerH * 0.5 + 0.006 * S, cz);
      animGroup.add(bar);
    }
    crossGeo.dispose();
  }

  // 2. Sculpted Stag Torso & Conformal Brass Harness Rings
  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.80, 0.90, 0.032 * S, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.07,
    sternalKeel: 0.06,
    bellyFlat: 0.08
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 18, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('stag_torso', torsoGeo, matBody));
  torsoMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  for (const [ri, rz] of [[1, 0.15 * S], [2, 0.0], [3, -0.15 * S]]) {
    const ringPts = [];
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const p = torsoSpec.evalSurfaceAt(rz, ang, 0.007 * S);
      ringPts.push([p[0], L.bodyCenterY + p[1], p[2]]);
    }
    const bandGeo = makeTaperedTube(ringPts, 0.011 * S, 24, 8, { closed: true });
    const band = makeMesh(`torso_harness_ring_${ri}`, bandGeo, matAntler);
    animGroup.add(band);
    bandGeo.dispose();
  }

  // 3. Four Sculpted Legs, Hooves & Footplate Collars
  const legDefs = [
    { tag: 'fl', sx: 1, zTop: 0.19 * S, zBot: 0.21 * S, zMid: 0.22 * S },
    { tag: 'fr', sx: -1, zTop: 0.18 * S, zBot: 0.15 * S, zMid: 0.175 * S },
    { tag: 'rl', sx: 1, zTop: -0.19 * S, zBot: -0.22 * S, zMid: -0.245 * S },
    { tag: 'rr', sx: -1, zTop: -0.18 * S, zBot: -0.16 * S, zMid: -0.205 * S }
  ];
  const hoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.078 * S, 0.014 * S, 1, 2.4, 0.84));
  const collarPlateGeo = new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.016 * S, 12);

  for (const ld of legDefs) {
    const legPts = [
      [ld.sx * (L.legSpreadX - 0.012 * S), L.bodyCenterY + 0.03 * S, ld.zTop],
      [ld.sx * (L.legSpreadX + 0.006 * S), L.baseTopY + L.legH * 0.56, ld.zMid],
      [ld.sx * L.legSpreadX, L.baseTopY + L.legH * 0.22, ld.zBot],
      [ld.sx * L.legSpreadX, L.baseTopY + 0.025 * S, ld.zBot]
    ];
    const legGeo = makeTaperedTube(legPts, [0.052 * S, 0.034 * S, 0.026 * S, 0.028 * S], 14, 10);
    const legMesh = markNamedPart(makeMesh(`stag_leg_${ld.tag}`, legGeo, matBody));
    animGroup.add(legMesh);
    legGeo.dispose();

    const hoof = makeMesh(`stag_hoof_${ld.tag}`, hoofGeo, matIron);
    hoof.position.set(ld.sx * L.legSpreadX, L.baseTopY + 0.020 * S, ld.zBot + 0.006 * S);
    animGroup.add(hoof);

    const plate = makeMesh(`hoof_mount_plate_${ld.tag}`, collarPlateGeo, matAntler);
    plate.position.set(ld.sx * L.legSpreadX, L.baseTopY + 0.004 * S, ld.zBot + 0.006 * S);
    animGroup.add(plate);
  }
  hoofGeo.dispose();
  collarPlateGeo.dispose();

  // 4. Sculpted Upturned Stag Tail
  const tailPts = [
    [0, L.bodyCenterY + 0.04 * S, -L.bodyLen * 0.45],
    [0, L.bodyCenterY + 0.09 * S, -L.bodyLen * 0.55],
    [0, L.bodyCenterY + 0.16 * S, -L.bodyLen * 0.58]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.042 * S, 0.034 * S, 0.016 * S], 10, 8);
  const tailMesh = markNamedPart(makeMesh('stag_tail', tailGeo, matBody));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 5. Graceful Arched Neck, Velvet Festive Bow & Jingle Bell
  const neckPts = [
    [0, L.neckBaseY - 0.03 * S, L.neckBaseZ - 0.02 * S],
    [0, L.neckBaseY + 0.13 * S, L.neckBaseZ + 0.06 * S],
    [0, L.neckBaseY + 0.27 * S, L.headZ - 0.02 * S],
    [0, L.headY + 0.01 * S, L.headZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.108 * S, 0.088 * S, 0.072 * S, 0.064 * S], 16, 14);
  const neckMesh = markNamedPart(makeMesh('stag_neck', neckGeo, matBody));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Velvet collar ring + asymmetric festive bow & brass jingle bell
  const collarY = L.neckBaseY + 0.12 * S;
  const collarZ = L.neckBaseZ + 0.055 * S;
  const collarPts = [];
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    collarPts.push([Math.cos(a) * 0.098 * S, collarY + Math.sin(a) * 0.022 * S, collarZ + Math.sin(a) * 0.096 * S]);
  }
  const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 22, 8, { closed: true });
  const collarMesh = markNamedPart(makeMesh('holiday_velvet_collar', collarGeo, matVelvet));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knotGeo = makeRoundedBox(0.054 * S, 0.048 * S, 0.042 * S, 0.014 * S, 1, 2.2);
  const bowKnot = makeMesh('bow_center_knot', knotGeo, matVelvet);
  bowKnot.position.set(0, collarY - 0.008 * S, collarZ + 0.104 * S);
  animGroup.add(bowKnot);
  knotGeo.dispose();

  for (const sx of [-1, 1]) {
    const loopPts = [
      [0, collarY - 0.008 * S, collarZ + 0.104 * S],
      [sx * 0.068 * S, collarY + 0.036 * S, collarZ + 0.118 * S],
      [sx * 0.096 * S, collarY - 0.010 * S, collarZ + 0.108 * S],
      [sx * 0.056 * S, collarY - 0.044 * S, collarZ + 0.102 * S],
      [0, collarY - 0.008 * S, collarZ + 0.104 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, 0.016 * S, 16, 8, { profile: 'ribbon', aspect: 1.45 });
    const loopMesh = makeMesh(`bow_loop_${sx > 0 ? 'l' : 'r'}`, loopGeo, matVelvet);
    animGroup.add(loopMesh);
    loopGeo.dispose();

    const tailLenFactor = sx > 0 ? 1.25 : 0.92;
    const ribPts = [
      [sx * 0.016 * S, collarY - 0.020 * S, collarZ + 0.104 * S],
      [sx * 0.048 * S, collarY - 0.095 * S * tailLenFactor, collarZ + 0.112 * S],
      [sx * 0.068 * S, collarY - 0.165 * S * tailLenFactor, collarZ + 0.098 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.015 * S, 0.018 * S, 0.020 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
    const ribMesh = makeMesh(`bow_ribbon_tail_${sx > 0 ? 'l' : 'r'}`, ribGeo, matVelvet);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const rBell = 0.028 * S;
  const bellGeo = new THREE.SphereGeometry(rBell, 12, 10);
  const bellMesh = markNamedPart(makeMesh('collar_jingle_bell', bellGeo, matAntler));
  bellMesh.position.set(0, collarY - 0.048 * S, collarZ + 0.116 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellRimGeo = new THREE.TorusGeometry(rBell * 1.02, 0.0045 * S, 6, 14);
  const bellRim = makeMesh('collar_jingle_bell_rim', bellRimGeo, matIron);
  bellRim.rotation.x = Math.PI / 2;
  bellRim.position.copy(bellMesh.position);
  animGroup.add(bellRim);
  bellRimGeo.dispose();

  // 6. Sculpted Stag Head, Ears, Glossy Eyes & Glowing Nose
  const headGroup = new THREE.Group();
  headGroup.name = 'stag_head_group';
  headGroup.position.set(0, L.headY, L.headZ);
  headGroup.rotation.set(0.12, 0, 0);
  animGroup.add(headGroup);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: 0.086 * S,
    craniumH: 0.082 * S,
    snoutW: 0.046 * S,
    snoutH: 0.045 * S,
    snoutDrop: 0.016 * S,
    browRidge: 0.010 * S,
    tubularSeg: 16,
    radialSeg: 14
  };
  const headGeo = makeCreatureHeadLoft(headSpec);
  const headMesh = markNamedPart(makeMesh('stag_head', headGeo, matBody));
  headGroup.add(headMesh);
  headGeo.dispose();

  const rEye = 0.016 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const earShape = [
    [-0.020 * S, 0],
    [-0.032 * S, 0.055 * S],
    [0, 0.112 * S],
    [0.032 * S, 0.055 * S],
    [0.020 * S, 0]
  ];
  const earGeo = makeBeveledExtrude(earShape, 0.014 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const eye = makeMesh(`stag_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matEye);
    eye.position.set(sx * 0.068 * S, 0.020 * S, 0.072 * S);
    headGroup.add(eye);

    const ear = makeMesh(`stag_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matBody);
    ear.position.set(sx * 0.064 * S, 0.056 * S, -0.018 * S);
    ear.rotation.set(-0.26, sx * 0.42, -sx * 0.72);
    headGroup.add(ear);
  }
  eyeGeo.dispose();
  earGeo.dispose();

  const rNose = 0.024 * S;
  const noseGeo = new THREE.SphereGeometry(rNose, 12, 10);
  const noseMesh = markNamedPart(makeMesh('stag_nose_button', noseGeo, matNose, false));
  noseMesh.position.set(0, -0.014 * S, L.headLen * 0.83);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  // 7. Hero Multi-Tine Antler Crown (scaled by antlerSpan)
  const sp = L.antlerSpan;
  const pedicleGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.032 * S, 10);
  const bulbAnchors = [];

  for (const sx of [-1, 1]) {
    const ped = makeMesh(`antler_pedicle_${sx > 0 ? 'l' : 'r'}`, pedicleGeo, matAntler);
    ped.position.set(sx * 0.040 * S, 0.072 * S, 0.008 * S);
    ped.rotation.z = -sx * 0.24;
    headGroup.add(ped);

    const mainPts = [
      [sx * 0.040 * S, 0.070 * S, 0.008 * S],
      [sx * 0.095 * S * sp, 0.165 * S * sp, -0.028 * S],
      [sx * 0.185 * S * sp, 0.275 * S * sp, -0.052 * S],
      [sx * 0.235 * S * sp, 0.375 * S * sp, -0.010 * S],
      [sx * 0.195 * S * sp, 0.445 * S * sp, 0.055 * S]
    ];
    const mainGeo = makeTaperedTube(mainPts, [0.020 * S, 0.016 * S, 0.013 * S, 0.010 * S, 0.006 * S], 18, 9);
    const mainAntler = markNamedPart(makeMesh(`antler_main_${sx > 0 ? 'l' : 'r'}`, mainGeo, matAntler));
    headGroup.add(mainAntler);
    mainGeo.dispose();

    // Brow tine (forward-up)
    const browPts = [
      [sx * 0.088 * S * sp, 0.155 * S * sp, -0.022 * S],
      [sx * 0.102 * S * sp, 0.205 * S * sp, 0.058 * S],
      [sx * 0.090 * S * sp, 0.258 * S * sp, 0.108 * S]
    ];
    const browGeo = makeTaperedTube(browPts, [0.013 * S, 0.009 * S, 0.005 * S], 10, 8);
    headGroup.add(makeMesh(`antler_brow_tine_${sx > 0 ? 'l' : 'r'}`, browGeo, matAntler));
    browGeo.dispose();

    // Mid bez tine (upward-outward)
    const bezPts = [
      [sx * 0.168 * S * sp, 0.255 * S * sp, -0.045 * S],
      [sx * 0.228 * S * sp, 0.325 * S * sp, 0.015 * S],
      [sx * 0.252 * S * sp, 0.390 * S * sp, 0.055 * S]
    ];
    const bezGeo = makeTaperedTube(bezPts, [0.012 * S, 0.009 * S, 0.005 * S], 10, 8);
    headGroup.add(makeMesh(`antler_bez_tine_${sx > 0 ? 'l' : 'r'}`, bezGeo, matAntler));
    bezGeo.dispose();

    // Upper trez tine (upward-inward)
    const trezPts = [
      [sx * 0.220 * S * sp, 0.350 * S * sp, -0.022 * S],
      [sx * 0.180 * S * sp, 0.420 * S * sp, -0.048 * S],
      [sx * 0.135 * S * sp, 0.468 * S * sp, -0.032 * S]
    ];
    const trezGeo = makeTaperedTube(trezPts, [0.010 * S, 0.008 * S, 0.0045 * S], 10, 8);
    headGroup.add(makeMesh(`antler_trez_tine_${sx > 0 ? 'l' : 'r'}`, trezGeo, matAntler));
    trezGeo.dispose();

    bulbAnchors.push(
      [sx * 0.095 * S * sp, 0.185 * S * sp, 0.022 * S],
      [sx * 0.175 * S * sp, 0.285 * S * sp, -0.028 * S],
      [sx * 0.232 * S * sp, 0.382 * S * sp, 0.015 * S],
      [sx * 0.145 * S * sp, 0.455 * S * sp, -0.026 * S]
    );
  }
  pedicleGeo.dispose();

  // 8. Optional Holiday Fairy-Light Garland & Suspended Mini Brass Lantern
  if (L.hasLightGarland) {
    const garlandPts = [
      [-0.220 * S * sp, 0.365 * S * sp, 0.005 * S],
      [-0.140 * S * sp, 0.250 * S * sp, 0.015 * S],
      [-0.065 * S * sp, 0.175 * S * sp, 0.030 * S],
      [0, 0.145 * S * sp, 0.035 * S],
      [0.065 * S * sp, 0.175 * S * sp, 0.030 * S],
      [0.140 * S * sp, 0.250 * S * sp, 0.015 * S],
      [0.220 * S * sp, 0.365 * S * sp, 0.005 * S]
    ];
    const wireGeo = makeTaperedTube(garlandPts, 0.0055 * S, 24, 6);
    const wireMesh = markNamedPart(makeMesh('antler_light_garland', wireGeo, matWire));
    headGroup.add(wireMesh);
    wireGeo.dispose();

    const rBulb = 0.017 * S;
    const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBulb, 0)));
    for (const [bi, bp] of bulbAnchors.entries()) {
      const bulb = makeMesh(`fairy_bulb_${bi + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bp[0], bp[1], bp[2]);
      bulb.rotation.set(rand() * 0.6, rand() * 0.6, rand() * 0.6);
      headGroup.add(bulb);
    }

    // Chest garland bulbs
    const chestBulbs = [
      [-0.125 * S, L.bodyCenterY + 0.08 * S, 0.16 * S],
      [0.125 * S, L.bodyCenterY + 0.08 * S, 0.16 * S],
      [-0.135 * S, L.bodyCenterY + 0.12 * S, -0.02 * S],
      [0.135 * S, L.bodyCenterY + 0.12 * S, -0.02 * S]
    ];
    for (const [ci, cp] of chestBulbs.entries()) {
      const cb = makeMesh(`chest_fairy_bulb_${ci + 1}`, bulbGeo, matBulb, false);
      cb.position.set(cp[0], cp[1], cp[2]);
      animGroup.add(cb);
    }
    bulbGeo.dispose();

    // Suspended mini brass holiday lantern under right brow tine / front chest
    const lanternTopY = collarY - 0.085 * S;
    const lanternZ = collarZ + 0.145 * S;
    const lanternX = 0.085 * S;
    makeStrutBetween(
      'lantern_hook_strut',
      [0.045 * S, collarY - 0.010 * S, collarZ + 0.106 * S],
      [lanternX, lanternTopY + 0.016 * S, lanternZ],
      0.005 * S,
      matAntler,
      { embed: 0.010 * S, parent: animGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.006 * S, 1, 2.8, 0.72));
    const lanCap = markNamedPart(makeMesh('mini_lantern_cap', lanCapGeo, matAntler));
    lanCap.position.set(lanternX, lanternTopY, lanternZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.064 * S, 0.006 * S, 1, 2.8));
    const lanBase = makeMesh('mini_lantern_base', lanBaseGeo, matAntler);
    lanBase.position.set(lanternX, lanternTopY - 0.082 * S, lanternZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.052 * S, 0.068 * S, 0.052 * S, 0.006 * S, 1, 2.6);
    const lanGlass = makeMesh('mini_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanternX, lanternTopY - 0.041 * S, lanternZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = new THREE.OctahedronGeometry(0.018 * S, 0);
    const lanCore = makeMesh('mini_lantern_core', lanCoreGeo, matLanternCore, false);
    lanCore.position.set(lanternX, lanternTopY - 0.044 * S, lanternZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const pillarGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.072 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`mini_lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matIron);
        pil.position.set(lanternX + sx * 0.025 * S, lanternTopY - 0.041 * S, lanternZ + sz * 0.025 * S);
        animGroup.add(pil);
      }
    }
    pillarGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.headY + 0.42 * S * sp, L.headZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.baseTopY, (L.hasSnowPlinth ? L.plinthD * 0.42 : 0.30 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_antler_yard_figure',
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