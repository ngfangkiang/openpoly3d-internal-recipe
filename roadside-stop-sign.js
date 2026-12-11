// Asset: roadside_stop_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted octagonal stop sign with bolted concrete plinth, rear U-clamps, optional street blades & solar beacon.

export const meta = {
  id: 'roadside_stop_sign',
  name: 'Roadside Stop Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'roadside_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['street', 'city', 'traffic', 'sign', 'stop', 'signage', 'roadside', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap mount for attaching extra warning beacons, cameras, or bird perches',
    slot_1: 'Mid-pole clamp bracket for attaching supplemental notices or small street fixtures'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_civic',
      options: ['classic_civic', 'amber_workzone', 'cyber_metro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.20,
      step: 0.10
    },
    hasStreetBlade: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarBeacon: {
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
      label: 'Classic Civic Stop Sign',
      values: { colorway: 'classic_civic', accentColor: '', postHeight: 2.65, hasStreetBlade: true, hasSolarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standard Post',
      values: { colorway: 'classic_civic', accentColor: '', postHeight: 2.20, hasStreetBlade: false, hasSolarBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Workzone Intersection',
      values: { colorway: 'amber_workzone', accentColor: '', postHeight: 3.20, hasStreetBlade: true, hasSolarBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Metro Night Beacon',
      values: { colorway: 'cyber_metro', accentColor: '#00E5FF', postHeight: 2.70, hasStreetBlade: true, hasSolarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Workzone Solar Beacon',
      values: { colorway: 'amber_workzone', accentColor: '#FF9E2C', postHeight: 2.50, hasStreetBlade: false, hasSolarBeacon: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_traffic_light',
    'pedestrian_crosswalk_sign',
    'highway_speed_limit_sign',
    'solar_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_civic', 'amber_workzone', 'cyber_metro'], 'classic_civic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.20, 2.65);
  const hasStreetBlade = options.hasStreetBlade !== undefined ? Boolean(options.hasStreetBlade) : true;
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasStreetBlade, hasSolarBeacon, nightMode, scale: scaleVal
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
    classic_civic: {
      signRed: '#C92A35',
      postMetal: '#B8C4D0',
      darkIron: '#3A414A',
      concrete: '#7A828E',
      bladeBg: '#2E7D4F',
      bumper: '#343A42',
      accent: '#FF9E2C'
    },
    amber_workzone: {
      signRed: '#CC2B33',
      postMetal: '#E2A72A',
      darkIron: '#323842',
      concrete: '#5E6570',
      bladeBg: '#3A414A',
      bumper: '#2B3038',
      accent: '#FF7A1A'
    },
    cyber_metro: {
      signRed: '#B8233A',
      postMetal: '#4A5462',
      darkIron: '#29303A',
      concrete: '#5A6270',
      bladeBg: '#2F6FD6',
      bumper: '#232830',
      accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_civic;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plinthW = 0.44 * S;
  const plinthH = 0.16 * S;
  const flangeH = 0.028 * S;
  const rFlange = 0.145 * S;
  const postW = 0.082 * S;
  const postH = postHeight * S;
  const signApothem = 0.36 * S;
  const rSign = signApothem / Math.cos(Math.PI / 8);
  const signThick = 0.024 * S;
  const bracketD = 0.032 * S;
  const signY = postH - 0.56 * S;
  const signZ = postW * 0.5 + bracketD + signThick * 0.5;
  const plaqueW = 0.36 * S;
  const plaqueH = 0.13 * S;
  const plaqueThick = 0.020 * S;
  const plaqueY = signY - signApothem - plaqueH * 0.5 - 0.055 * S;
  const plaqueZ = postW * 0.5 + bracketD + plaqueThick * 0.5;
  const bumperY = 0.88 * S;
  const bumperH = 0.32 * S;
  const bladeLen = 0.72 * S;
  const bladeH = 0.14 * S;
  const bladeThick = 0.022 * S;
  const blade1Y = postH + 0.09 * S;
  const blade2Y = blade1Y + bladeH + 0.032 * S;
  const beaconY = postH - 0.105 * S;
  const beaconZ = postW * 0.5 + 0.072 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, plinthW, plinthH, flangeH, rFlange, postW, postH,
    signApothem, rSign, signThick, bracketD, signY, signZ,
    plaqueW, plaqueH, plaqueThick, plaqueY, plaqueZ,
    bumperY, bumperH, bladeLen, bladeH, bladeThick, blade1Y, blade2Y,
    beaconY, beaconZ, smooth, hasStreetBlade, hasSolarBeacon
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.postMetal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matDarkIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84, microTexture: true, microKind: 'metal'
  });
  const matSignRed = makeMat('mat_sign_red', 'primary_surface', {
    color: pal.signRed, roughness: 0.36, metalness: 0.14
  });
  const matBlade = makeMat('mat_sign_blade', 'secondary_trim', {
    color: pal.bladeBg, roughness: 0.38, metalness: 0.12
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.bumper, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSolarGlass = makeMat('mat_solar_glass', 'glass_clear', {
    color: '#1E3C5C', roughness: 0.12, metalness: 0.32, hdrMetalness: 0.50
  });
  const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_sign_reflector', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.22, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_civic;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.postMetal);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.darkIron);
    if (matByName.mat_sign_red) matByName.mat_sign_red.color.set(p.signRed);
    if (matByName.mat_sign_blade) matByName.mat_sign_blade.color.set(p.bladeBg);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.bumper);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.55);
    }
    if (matByName.mat_sign_reflector) {
      setDayEmissive(matByName.mat_sign_reflector, '#FFF6E5', 0.05);
      setNightEmissive(matByName.mat_sign_reflector, gHex, 0.95);
    }
  });

  // 1. Concrete Footing Plinth, Steel Anchor Flange & Collar Boot
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.88
  });
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangePts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    flangePts.push([Math.cos(a) * L.rFlange, Math.sin(a) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matDarkIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.086 * S, 0],
    [0.082 * S, 0.026 * S],
    [0.064 * S, 0.072 * S],
    [0.058 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('sign_base_collar', collarGeo, matRubber));
  collarMesh.position.set(0, L.plinthH + L.flangeH - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const anchorBoltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.026 * S, 6));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const rBoltRing = L.rFlange * 0.72;
    const bolt = makeMesh(`sign_anchor_bolt_${i + 1}`, anchorBoltGeo, matPost);
    bolt.position.set(Math.cos(a) * rBoltRing, L.plinthH + L.flangeH + 0.004 * S, Math.sin(a) * rBoltRing);
    animGroup.add(bolt);
  }
  anchorBoltGeo.dispose();

  // 2. Main Galvanized Steel Post, Mounting Channels & Reflective Bumper Sleeve
  const postLen = L.postH - L.plinthH * 0.5;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postLen, L.postW, 0.012 * S, {
    segments: 2, smoothness: 2.55
  }));
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH * 0.5 + postLen * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const channelLen = postLen - 0.24 * S;
  const channelGeo = makeRoundedBox(L.postW * 0.48, channelLen, 0.014 * S, 0.004 * S, 1, 2.6);
  const channelFront = makeMesh('sign_post_channel_front', channelGeo, matDarkIron);
  channelFront.position.set(0, L.plinthH * 0.5 + postLen * 0.5 + 0.04 * S, L.postW * 0.5 + 0.004 * S);
  animGroup.add(channelFront);
  const channelBack = makeMesh('sign_post_channel_back', channelGeo, matDarkIron);
  channelBack.position.set(0, L.plinthH * 0.5 + postLen * 0.5 + 0.04 * S, -(L.postW * 0.5 + 0.004 * S));
  animGroup.add(channelBack);
  channelGeo.dispose();

  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.036 * S, L.postW + 0.022 * S, 0.009 * S, 1, 2.5));
  const postCap = markNamedPart(makeMesh('sign_post_cap', postCapGeo, matDarkIron));
  postCap.position.set(0, L.postH + 0.006 * S, 0);
  animGroup.add(postCap);
  postCapGeo.dispose();

  const bumperW = L.postW + 0.034 * S;
  const bumperGeo = makeRoundedBox(bumperW, L.bumperH, bumperW, 0.014 * S, {
    segments: 2, smoothness: 2.4
  });
  const bumperMesh = markNamedPart(makeMesh('sign_bumper_collar', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bumperY, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const refBandGeo = makeRoundedBox(bumperW + 0.014 * S, 0.038 * S, bumperW + 0.014 * S, 0.008 * S, 1, 2.5);
  for (const [idx, dy] of [-0.075 * S, 0.075 * S].entries()) {
    const band = makeMesh(`sign_bumper_reflector_${idx + 1}`, refBandGeo, matReflector, false);
    band.position.set(0, L.bumperY + dy, 0);
    animGroup.add(band);
  }
  refBandGeo.dispose();

  // 3. Hero Octagonal STOP Sign Plate, Canvas Decal, Bolts & Rear Stiffener Clamps
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rSign, Math.sin(a) * L.rSign]);
  }
  const signPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.signThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const signPlate = markNamedPart(makeMesh('sign_octagon_plate', signPlateGeo, matSignRed));
  signPlate.position.set(0, L.signY, L.signZ);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  const matStopDecal = makeCanvasDecal('mat_stop_face_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const drawOct = (apothemPx) => {
      const rPx = apothemPx / Math.cos(Math.PI / 8);
      ctx2d.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const px = cx + Math.cos(a) * rPx;
        const py = cy + Math.sin(a) * rPx;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
    };
    drawOct(w * 0.488);
    ctx2d.fillStyle = '#C92A35';
    ctx2d.fill();

    drawOct(w * 0.450);
    ctx2d.lineWidth = 18;
    ctx2d.strokeStyle = '#FFF9F0';
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF9F0';
    ctx2d.font = '900 162px "Arial Black", "Helvetica Neue", Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', cx, cy + 8, w * 0.72);
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.12, transparent: true, alphaTest: 0.35 });

  mountSurfaceDecal('sign_face_decal', signPlate, matStopDecal, [L.signApothem * 1.94, L.signApothem * 1.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const frontBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [bTag, by] of [['top', L.signY + L.signApothem * 0.62], ['bot', L.signY - L.signApothem * 0.62]]) {
    const fBolt = makeMesh(`sign_front_bolt_${bTag}`, frontBoltGeo, matPost);
    fBolt.position.set(0, by, L.signZ + L.signThick * 0.5 + 0.007 * S);
    fBolt.scale.set(1, 1, 0.55);
    animGroup.add(fBolt);
  }
  frontBoltGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signApothem * 1.18, 0.048 * S, L.bracketD + 0.012 * S, 0.007 * S, 1, 2.6));
  const uClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.056 * S, L.postW + 0.036 * S, 0.008 * S, 1, 2.6));
  for (const [bTag, by] of [['top', L.signY + L.signApothem * 0.56], ['bot', L.signY - L.signApothem * 0.56]]) {
    const bar = makeMesh(`sign_rear_bracket_${bTag}`, rearBarGeo, matPost);
    bar.position.set(0, by, L.postW * 0.5 + L.bracketD * 0.5);
    animGroup.add(bar);

    const clampMesh = makeMesh(`sign_rear_ubolt_${bTag}`, uClampGeo, matDarkIron);
    clampMesh.position.set(0, by, 0);
    animGroup.add(clampMesh);
  }
  rearBarGeo.dispose();
  uClampGeo.dispose();

  // 4. Supplemental ALL WAY Plaque below main octagon
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueThick, 0.010 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('sign_allway_plaque', plaqueGeo, matSignRed));
  plaqueMesh.position.set(0, L.plaqueY, L.plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matAllWayDecal = makeCanvasDecal('mat_allway_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C92A35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF9F0';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF9F0';
    ctx2d.font = '900 58px "Arial Black", Arial, sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALL WAY', w * 0.5, h * 0.52, w * 0.80);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('sign_allway_decal', plaqueMesh, matAllWayDecal, [L.plaqueW * 0.92, L.plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const plaqueClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.050 * S, L.postW + L.bracketD + 0.022 * S, 0.007 * S, 1, 2.6));
  const plaqueClamp = makeMesh('sign_allway_clamp', plaqueClampGeo, matDarkIron);
  plaqueClamp.position.set(0, L.plaqueY, L.bracketD * 0.5);
  animGroup.add(plaqueClamp);
  plaqueClampGeo.dispose();

  // 5. Optional Top Cross-Mounted Street Name Blades (MAIN ST / 1ST AVE)
  if (L.hasStreetBlade) {
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.72, L.blade2Y - L.postH + L.bladeH * 0.5, L.postW * 0.72, 0.009 * S, 1, 2.5));
    const riserMesh = makeMesh('sign_blade_riser', riserGeo, matDarkIron);
    riserMesh.position.set(0, L.postH + (L.blade2Y - L.postH + L.bladeH * 0.5) * 0.5 - 0.01 * S, 0);
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const bladeGeoX = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeLen, L.bladeH, L.bladeThick, 0.008 * S, 1, 2.5));
    const blade1 = markNamedPart(makeMesh('sign_street_blade_main', bladeGeoX, matBlade));
    blade1.position.set(0.05 * S, L.blade1Y, 0);
    animGroup.add(blade1);
    bladeGeoX.dispose();

    const matMainStDecal = makeCanvasDecal('mat_blade_main_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.bladeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF9F0';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF9F0';
      ctx2d.font = '800 54px "Arial Black", Arial, sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MAIN ST', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 384, height: 96, roughness: 0.36, metalness: 0.10 });
    mountSurfaceDecal('sign_blade_main_front', blade1, matMainStDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+z', surfaceOffset: 0.0042 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_blade_main_back', blade1, matMainStDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-z', surfaceOffset: 0.0042 * S, parent: animGroup
    });

    const bladeGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThick, L.bladeH, L.bladeLen, 0.008 * S, 1, 2.5));
    const blade2 = markNamedPart(makeMesh('sign_street_blade_cross', bladeGeoZ, matBlade));
    blade2.position.set(0, L.blade2Y, -0.04 * S);
    animGroup.add(blade2);
    bladeGeoZ.dispose();

    const matCrossAveDecal = makeCanvasDecal('mat_blade_cross_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.bladeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF9F0';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF9F0';
      ctx2d.font = '800 54px "Arial Black", Arial, sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('1ST AVE', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 384, height: 96, roughness: 0.36, metalness: 0.10 });
    mountSurfaceDecal('sign_blade_cross_left', blade2, matCrossAveDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '+x', surfaceOffset: 0.0042 * S, parent: animGroup
    });
    mountSurfaceDecal('sign_blade_cross_right', blade2, matCrossAveDecal, [L.bladeLen * 0.94, L.bladeH * 0.86], {
      face: '-x', surfaceOffset: 0.0042 * S, parent: animGroup
    });

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.046 * S, 0],
      [0.042 * S, 0.022 * S],
      [0.028 * S, 0.052 * S],
      [0, 0.064 * S]
    ], 12);
    const finialMesh = markNamedPart(makeMesh('sign_top_finial', finialGeo, matPost));
    finialMesh.position.set(0, L.blade2Y + L.bladeH * 0.5 - 0.006 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();
  }

  // 6. Optional Solar-Powered Flashing LED Beacon, Tilted Solar Panel & Rear Controller Box
  if (L.hasSolarBeacon) {
    const beaconArm = makeStrutBetween(
      'sign_beacon_arm',
      [0, L.beaconY, 0],
      [0, L.beaconY, L.beaconZ],
      [0.022 * S, 0.020 * S],
      matDarkIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(beaconArm);

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.145 * S, 0.105 * S, 0.018 * S, 2, 2.4));
    const beaconHousing = markNamedPart(makeMesh('sign_beacon_housing', housingGeo, matDarkIron));
    beaconHousing.position.set(0, L.beaconY, L.beaconZ);
    animGroup.add(beaconHousing);
    housingGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.140 * S, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.5));
    const beaconVisor = makeMesh('sign_beacon_visor', visorGeo, matDarkIron);
    beaconVisor.position.set(0, L.beaconY + 0.062 * S, L.beaconZ + 0.052 * S);
    beaconVisor.rotation.x = 0.18;
    animGroup.add(beaconVisor);
    visorGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.048 * S, 0],
      [0.046 * S, 0.014 * S],
      [0.034 * S, 0.028 * S],
      [0, 0.034 * S]
    ], 14);
    const beaconLens = markNamedPart(makeMesh('sign_beacon_lens', lensGeo, matBeaconGlow, false));
    beaconLens.rotation.x = Math.PI * 0.5;
    beaconLens.position.set(0, L.beaconY, L.beaconZ + 0.044 * S);
    animGroup.add(beaconLens);
    lensGeo.dispose();

    // 4 localized perimeter LED corner studs on the octagon sign face
    const ledStudGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const rLed = L.signApothem * 0.86;
      const stud = makeMesh(`sign_led_stud_${i + 1}`, ledStudGeo, matBeaconGlow, false);
      stud.position.set(Math.cos(a) * rLed, L.signY + Math.sin(a) * rLed, L.signZ + L.signThick * 0.5 + 0.008 * S);
      stud.scale.set(1, 1, 0.5);
      animGroup.add(stud);
    }
    ledStudGeo.dispose();

    // Asymmetric side-rear solar panel arm (-X) for macro silhouette & top-down interest
    const solarPos = [-0.20 * S, L.beaconY - 0.04 * S, -0.06 * S];
    makeStrutBetween(
      'sign_solar_arm',
      [0, L.beaconY - 0.06 * S, 0],
      solarPos,
      [0.018 * S, 0.016 * S],
      matPost,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const solarPanelGeo = makeRecessedPanel(0.24 * S, 0.030 * S, 0.19 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
    const solarPanel = markNamedPart(makeMesh('sign_solar_panel', solarPanelGeo, matDarkIron));
    solarPanel.position.set(solarPos[0], solarPos[1] + 0.012 * S, solarPos[2]);
    solarPanel.rotation.set(0.42, -0.18, 0.08);
    animGroup.add(solarPanel);
    solarPanelGeo.dispose();

    const solarGlassGeo = makeRoundedBox(0.202 * S, 0.010 * S, 0.152 * S, 0.003 * S, 1, 2.5);
    const solarGlass = makeMesh('sign_solar_cells', solarGlassGeo, matSolarGlass);
    solarGlass.position.set(0, 0.006 * S, 0);
    solarPanel.add(solarGlass);
    solarGlassGeo.dispose();

    // Rear battery/controller junction box & curved conduit tube
    const ctrlY = L.signY - 0.16 * S;
    const ctrlZ = -(L.postW * 0.5 + 0.052 * S);
    const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.095 * S, 0.014 * S, 1, 2.4));
    const ctrlBox = markNamedPart(makeMesh('sign_controller_box', ctrlGeo, matPost));
    ctrlBox.position.set(0, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);
    ctrlGeo.dispose();

    const conduitPts = [
      [-0.02 * S, ctrlY + 0.075 * S, ctrlZ],
      [-0.045 * S, L.signY + 0.12 * S, ctrlZ - 0.015 * S],
      [-0.065 * S, L.beaconY - 0.06 * S, -0.04 * S],
      [0, L.beaconY - 0.02 * S, 0.02 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.011 * S, 14, 8, { profile: 'round' });
    const conduitMesh = makeMesh('sign_power_conduit', conduitGeo, matRubber);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  const topSocketY = L.hasStreetBlade ? (L.blade2Y + L.bladeH * 0.5 + 0.058 * S) : (L.postH + 0.024 * S);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bumperY + L.bumperH * 0.5 + 0.18 * S, L.postW * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, signPlate, plaqueMesh], {
    name: 'col_sign_post',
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