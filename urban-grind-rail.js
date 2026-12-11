// Asset: urban_grind_rail | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Urban street & skatepark grind rail with optional concrete curb plinth, kinked/A-frame profiles, and night underglow.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'urban_grind_rail',
  name: 'Urban Grind Rail',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'grindable_rail', 'street_obstacle', 'customizable_colorway'],
  sceneTags: ['urban', 'skatepark', 'grind', 'rail', 'street', 'obstacle', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    entry_port: 'Left rail end grind entry anchor for sparks or trail VFX',
    exit_port: 'Right rail end grind exit anchor for landing or burst VFX',
    top_stack: 'Center top of grind rail for pickups, markers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_yellow',
      options: ['street_yellow', 'cyber_teal', 'raw_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.6,
      step: 0.2
    },
    railHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.04
    },
    railProfile: {
      type: 'select',
      group: 'structure',
      default: 'flat_bar',
      options: ['flat_bar', 'a_frame', 'kinked_drop']
    },
    hasConcreteCurb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Street Yellow Flat Rail',
      values: {
        colorway: 'street_yellow',
        accentColor: '',
        railLength: 2.6,
        railHeight: 0.48,
        railProfile: 'flat_bar',
        hasConcreteCurb: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Portable Practice Rail',
      values: {
        colorway: 'raw_steel',
        accentColor: '',
        railLength: 1.8,
        railHeight: 0.36,
        railProfile: 'flat_bar',
        hasConcreteCurb: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Pro Plaza A-Frame Rail',
      values: {
        colorway: 'street_yellow',
        accentColor: '#FF5722',
        railLength: 3.6,
        railHeight: 0.60,
        railProfile: 'a_frame',
        hasConcreteCurb: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Night Kinked Rail',
      values: {
        colorway: 'cyber_teal',
        accentColor: '#00E5FF',
        railLength: 3.0,
        railHeight: 0.52,
        railProfile: 'kinked_drop',
        hasConcreteCurb: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Raw Steel Kinked Drop',
      values: {
        colorway: 'raw_steel',
        accentColor: '#FF9E2C',
        railLength: 2.8,
        railHeight: 0.56,
        railProfile: 'kinked_drop',
        hasConcreteCurb: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'urban_skate_quarter_pipe',
    'street_concrete_kicker_ramp',
    'urban_traffic_cone_cluster',
    'skatepark_graffiti_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_yellow', 'cyber_teal', 'raw_steel'], 'street_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 1.8, 3.6, 2.6);
  const railHeight = clamp(options.railHeight, 0.36, 0.64, 0.48);
  const railProfile = pick(options.railProfile, ['flat_bar', 'a_frame', 'kinked_drop'], 'flat_bar');
  const hasConcreteCurb = options.hasConcreteCurb !== undefined ? Boolean(options.hasConcreteCurb) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, railLength, railHeight, railProfile, hasConcreteCurb, nightMode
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
    street_yellow: {
      paint: '#E8A825',
      steel: '#BCC7D4',
      iron: '#343B44',
      concrete: '#828A94',
      rubber: '#262A30',
      wax: '#F2E5C6',
      led: '#FF9E2C'
    },
    cyber_teal: {
      paint: '#1F9EA8',
      steel: '#C4D0DC',
      iron: '#2A313D',
      concrete: '#727A86',
      rubber: '#20242C',
      wax: '#FFE4A8',
      led: '#00E5FF'
    },
    raw_steel: {
      paint: '#7C8794',
      steel: '#CFD8E3',
      iron: '#383F49',
      concrete: '#8B919A',
      rubber: '#2A2D33',
      wax: '#F0DFB8',
      led: '#FF5722'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_yellow;
  const ledHex = resolveHex(accentColor, pal.led);

  const halfLen = railLength * 0.5;
  const curbH = hasConcreteCurb ? 0.16 : 0.0;
  const curbW = railLength + 0.34;
  const curbD = 0.58;
  const padH = 0.016;
  const plateH = 0.022;
  const plateW = 0.24;
  const plateD = 0.34;
  const deckY = curbH;
  const topY = deckY + railHeight;
  const rRail = 0.036;
  const rPost = 0.028;
  const rLed = 0.011;
  const rBolt = 0.013;
  const dropRatio = railProfile === 'kinked_drop' ? 0.36 : (railProfile === 'a_frame' ? 0.32 : 0.0);

  const L = strictLayout({
    railLength,
    railHeight,
    halfLen,
    curbH,
    curbW,
    curbD,
    padH,
    plateH,
    plateW,
    plateD,
    deckY,
    topY,
    rRail,
    rPost,
    rLed,
    rBolt,
    dropRatio,
    hasConcreteCurb
  });

  const evalRailY = (x) => {
    const u = clamp(x / L.halfLen, -1, 1, 0);
    if (railProfile === 'a_frame') {
      const flatU = 0.34;
      const au = Math.abs(u);
      if (au <= flatU) return L.topY;
      const t = (au - flatU) / (1.0 - flatU);
      return L.topY - L.railHeight * L.dropRatio * t;
    }
    if (railProfile === 'kinked_drop') {
      const k0 = -0.14;
      const k1 = 0.44;
      if (u <= k0) return L.topY;
      if (u >= k1) return L.topY - L.railHeight * L.dropRatio;
      const t = (u - k0) / (k1 - k0);
      return L.topY - L.railHeight * L.dropRatio * t;
    }
    return L.topY;
  };

  const matPaint = makeMat('mat_rail_paint', 'primary_surface', {
    color: pal.paint,
    roughness: 0.36,
    metalness: 0.38,
    hdrMetalness: 0.72,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_rail_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.48,
    metalness: 0.42,
    hdrMetalness: 0.76,
    microKind: 'panel_lines'
  });
  const matConcrete = makeMat('mat_rail_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rail_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matWax = makeMat('mat_rail_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.44,
    metalness: 0.04
  });
  const matLed = makeMat('mat_rail_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_yellow;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rail_paint) matByName.mat_rail_paint.color.set(p.paint);
    if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
    if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
    if (matByName.mat_rail_concrete) matByName.mat_rail_concrete.color.set(p.concrete);
    if (matByName.mat_rail_rubber) matByName.mat_rail_rubber.color.set(p.rubber);
    if (matByName.mat_rail_wax) matByName.mat_rail_wax.color.set(p.wax);
    if (matByName.mat_rail_led) {
      matByName.mat_rail_led.color.set(eHex);
      setDayEmissive(matByName.mat_rail_led, eHex, 0.18);
      setNightEmissive(matByName.mat_rail_led, eHex, 1.45);
    }
  });

  // 1. Optional Concrete Street Curb Plinth
  if (L.hasConcreteCurb) {
    const curbGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.018, 2, 2.35, 0.96)
    );
    const curbMesh = markNamedPart(makeMesh('curb_plinth', curbGeo, matConcrete));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW - 0.04, 0.026, 0.028, 0.006, 1, 2.6));
    for (const [szIdx, sz] of [[-1, 'b'], [1, 'f']]) {
      const coping = makeMesh(`curb_coping_${sz}`, copingGeo, matSteel);
      coping.position.set(0, L.curbH - 0.010, szIdx * (L.curbD * 0.48 - 0.006));
      animGroup.add(coping);
    }
    copingGeo.dispose();

    const jointGeo = makeRoundedBox(0.016, L.curbH - 0.018, L.curbD + 0.008, 0.004, 1, 2.4);
    for (const [jIdx, jx] of [[1, -L.curbW * 0.24], [2, L.curbW * 0.24]]) {
      const joint = makeMesh(`curb_joint_${jIdx}`, jointGeo, matIron);
      joint.position.set(jx, L.curbH * 0.5, 0);
      animGroup.add(joint);
    }
    jointGeo.dispose();

    const waxGeo = makeRoundedBox(0.11, 0.036, 0.068, 0.009, 2, 2.2);
    const waxMesh = markNamedPart(makeMesh('skate_wax_block', waxGeo, matWax));
    waxMesh.position.set(L.halfLen * 0.40, L.curbH + 0.015, L.curbD * 0.30);
    waxMesh.rotation.y = 0.22;
    animGroup.add(waxMesh);
    waxGeo.dispose();

    const matCurbHazard = makeCanvasDecal('mat_curb_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8A825';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262C';
      const stripeW = 28;
      for (let sx = -h; sx < w + h; sx += stripeW * 2) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h);
        ctx2d.lineTo(sx + stripeW, h);
        ctx2d.lineTo(sx + stripeW + h * 0.65, 0);
        ctx2d.lineTo(sx + h * 0.65, 0);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(2, 2, w - 4, h - 4);
    }, { width: 256, height: 64, roughness: 0.72, metalness: 0.04 });

    mountSurfaceDecal('curb_hazard_stencil', curbMesh, matCurbHazard, [0.46, 0.068], {
      face: '+z',
      offsetUV: [-L.halfLen * 0.46, -0.008],
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }

  // 2. Main Top Grind Rail, Waxed Steel Cap Strip & LED Underglow
  const railSampleCount = railProfile === 'flat_bar' ? 7 : 15;
  const railPts = [];
  const capPts = [];
  const ledPts = [];
  for (let i = 0; i < railSampleCount; i++) {
    const t = i / (railSampleCount - 1);
    const x = -L.halfLen + t * L.railLength;
    const y = evalRailY(x);
    railPts.push([x, y, 0]);
    capPts.push([x, y + L.rRail * 0.62, 0]);
    if (i > 0 && i < railSampleCount - 1) {
      ledPts.push([x, y - L.rRail * 0.96, 0]);
    }
  }

  const railGeo = bakeConvexEdgeHighlight(makeTaperedTube(railPts, L.rRail, {
    profile: 'rect',
    squareness: 0.68,
    aspect: 0.78,
    normalHint: [0, 1, 0],
    tubularSeg: lodSeg(26, 14),
    radialSeg: lodSeg(12, 8)
  }));
  const railMesh = markNamedPart(makeMesh('rail_top_bar', railGeo, matPaint));
  animGroup.add(railMesh);
  railGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeTaperedTube(capPts, L.rRail * 0.56, {
    profile: 'rect',
    squareness: 0.78,
    aspect: 0.34,
    normalHint: [0, 1, 0],
    tubularSeg: lodSeg(22, 12),
    radialSeg: lodSeg(10, 6)
  }));
  const capMesh = markNamedPart(makeMesh('rail_grind_cap', capGeo, matSteel));
  animGroup.add(capMesh);
  capGeo.dispose();

  const ledGeo = makeTaperedTube(ledPts, L.rLed, {
    profile: 'round',
    tubularSeg: lodSeg(18, 10),
    radialSeg: lodSeg(8, 6)
  });
  const ledMesh = markNamedPart(makeMesh('rail_led_strip', ledGeo, matLed, false));
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // 3. Sculpted End-Caps & Rubber Safety Bumpers
  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0],
    [L.rRail * 0.94, 0.0],
    [L.rRail * 1.06, 0.012],
    [L.rRail * 1.04, 0.036],
    [L.rRail * 0.78, 0.056],
    [0, 0.062]
  ], lodSeg(14, 8)));
  const bumperRingGeo = makeRoundedBox(0.032, L.rRail * 2.15, L.rRail * 2.15, 0.008, 1, 2.5);
  const reflectorGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.010, 10);

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const xEnd = sx * L.halfLen;
    const xIn = xEnd - sx * 0.14;
    const yEnd = evalRailY(xEnd);
    const yIn = evalRailY(xIn);
    const slopeAng = Math.atan2(yEnd - yIn, xEnd - xIn);

    const endCap = markNamedPart(makeMesh(`rail_endcap_${sideTag}`, endCapGeo, matIron));
    endCap.position.set(xEnd - sx * 0.012, yEnd, 0);
    endCap.rotation.z = slopeAng - Math.PI * 0.5;
    animGroup.add(endCap);

    const bumper = makeMesh(`rail_bumper_${sideTag}`, bumperRingGeo, matRubber);
    bumper.position.set(xEnd - sx * 0.055, evalRailY(xEnd - sx * 0.055), 0);
    bumper.rotation.z = slopeAng;
    animGroup.add(bumper);

    const refLens = makeMesh(`rail_end_reflector_${sideTag}`, reflectorGeo, matLed, false);
    refLens.position.set(xEnd + sx * 0.048, yEnd + Math.sin(slopeAng) * 0.048, 0);
    refLens.rotation.z = slopeAng - Math.PI * 0.5;
    animGroup.add(refLens);
  }
  endCapGeo.dispose();
  bumperRingGeo.dispose();
  reflectorGeo.dispose();

  // 4. Vertical Support Stanchions, Baseplates, Anchor Bolts, Collars & Gussets
  let postXs;
  if (railProfile === 'kinked_drop') {
    postXs = [-L.halfLen * 0.76, -L.halfLen * 0.12, L.halfLen * 0.76];
  } else if (railProfile === 'a_frame') {
    postXs = [-L.halfLen * 0.78, 0, L.halfLen * 0.78];
  } else {
    postXs = L.railLength >= 2.6
      ? [-L.halfLen * 0.76, 0, L.halfLen * 0.76]
      : [-L.halfLen * 0.72, L.halfLen * 0.72];
  }

  const basePadGeo = makeRoundedBox(L.plateW + 0.028, L.padH, L.plateD + 0.028, 0.006, 1, 2.4);
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.008, 2, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
  const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.75, 0.044, L.rPost * 2.75, 0.008, 1, 2.5));
  const botCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.95, 0.036, L.rPost * 2.95, 0.008, 1, 2.5));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.095, 0], [0, 0.095]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));

  const postBaseY = L.hasConcreteCurb ? L.deckY - 0.003 : L.padH - 0.002;
  const postTops = [];

  for (const [idx, px] of postXs.entries()) {
    const pNum = idx + 1;
    const pyTop = evalRailY(px);
    const postBot = postBaseY + L.plateH * 0.55;
    const postTop = pyTop - L.rRail * 0.35;
    const postH = Math.max(0.14, postTop - postBot);
    postTops.push({ x: px, yTop: pyTop, yBot: postBot });

    if (!L.hasConcreteCurb) {
      const pad = makeMesh(`rail_basepad_${pNum}`, basePadGeo, matRubber);
      pad.position.set(px, L.padH * 0.5, 0);
      animGroup.add(pad);
    }

    const plate = markNamedPart(makeMesh(`rail_baseplate_${pNum}`, basePlateGeo, matIron));
    plate.position.set(px, postBaseY + L.plateH * 0.5, 0);
    animGroup.add(plate);

    for (const [bIdx, [bx, bz]] of [
      [-L.plateW * 0.34, -L.plateD * 0.34],
      [L.plateW * 0.34, -L.plateD * 0.34],
      [-L.plateW * 0.34, L.plateD * 0.34],
      [L.plateW * 0.34, L.plateD * 0.34]
    ].entries()) {
      const bolt = makeMesh(`rail_bolt_${pNum}_${bIdx + 1}`, boltGeo, matSteel);
      bolt.position.set(px + bx, postBaseY + L.plateH + 0.006, bz);
      animGroup.add(bolt);
    }

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.0, postH, L.rPost * 2.0, 0.010, 2, 2.5));
    const postMesh = markNamedPart(makeMesh(`rail_post_${pNum}`, postGeo, matPaint));
    postMesh.position.set(px, postBot + postH * 0.5, 0);
    animGroup.add(postMesh);
    postGeo.dispose();

    const botCollar = makeMesh(`rail_bot_collar_${pNum}`, botCollarGeo, matIron);
    botCollar.position.set(px, postBaseY + L.plateH + 0.014, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`rail_top_collar_${pNum}`, topCollarGeo, matIron);
    topCollar.position.set(px, pyTop - L.rRail - 0.016, 0);
    animGroup.add(topCollar);

    for (const [gTag, gz] of [['f', 1], ['b', -1]]) {
      const gusset = makeMesh(`rail_gusset_${pNum}_${gTag}`, gussetGeo, matIron);
      gusset.position.set(px, postBaseY + L.plateH - 0.002, gz * (L.rPost * 0.72));
      gusset.rotation.y = gz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(gusset);
    }
  }
  basePadGeo.dispose();
  basePlateGeo.dispose();
  boltGeo.dispose();
  topCollarGeo.dispose();
  botCollarGeo.dispose();
  gussetGeo.dispose();

  // 5. Lower Horizontal Cross-Braces & LED Clip Clamps
  const tieHeightFrac = 0.44;
  for (let i = 0; i < postTops.length - 1; i++) {
    const a = postTops[i];
    const b = postTops[i + 1];
    const yA = a.yBot + (a.yTop - a.yBot) * tieHeightFrac;
    const yB = b.yBot + (b.yTop - b.yBot) * tieHeightFrac;
    makeStrutBetween(
      `rail_cross_brace_${i + 1}`,
      [a.x, yA, 0],
      [b.x, yB, 0],
      0.017,
      matIron,
      { embed: 0.018, radialSeg: 8, parent: animGroup }
    );
  }

  const clipGeo = makeRoundedBox(0.026, 0.022, 0.036, 0.004, 1, 2.4);
  for (const [cIdx, cx] of [-L.halfLen * 0.42, 0, L.halfLen * 0.42].entries()) {
    const clip = makeMesh(`rail_led_clip_${cIdx + 1}`, clipGeo, matIron);
    clip.position.set(cx, evalRailY(cx) - L.rRail * 0.96, 0);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 6. Dual-Sided Street Park Signage Plaque & Decals (Front + Back 3/4 Polish)
  const midSignX = postTops.length === 3 ? (postTops[0].x + postTops[1].x) * 0.5 : 0;
  const signY = postBaseY + L.plateH + (evalRailY(midSignX) - postBaseY - L.plateH) * tieHeightFrac;
  const plaqueW = 0.44;
  const plaqueH = 0.14;
  const plaqueD = 0.044;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('rail_sign_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(midSignX, signY, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_rail_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.strokeStyle = '#CFD8E3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 22, w - 20, h - 44);
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRIND ZONE', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('rail_sign_front', plaqueMesh, matSignDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });
  mountSurfaceDecal('rail_sign_back', plaqueMesh, matSignDecal, [plaqueW * 0.88, plaqueH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('entry_port', animGroup, [-L.halfLen, evalRailY(-L.halfLen) + L.rRail, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('exit_port', animGroup, [L.halfLen, evalRailY(L.halfLen) + L.rRail, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_trail', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, evalRailY(0) + L.rRail, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grind_rail_body',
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