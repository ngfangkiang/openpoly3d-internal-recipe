// Asset: aspect_signal_post | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Multi-aspect railway colour-light signal post with concrete plinth, relay cabinet, rear service ladder, hooded lenses & optional junction feather.

export const meta = {
  id: 'aspect_signal_post',
  name: 'Aspect Signal Post',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'night_illuminated', 'state_switchable', 'customizable_colorway'],
  sceneTags: ['railway', 'signal', 'signage', 'lamp', 'industrial', 'transit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top mast finial mount for telemetry aerials or warning beacons',
    slot_1: 'Front signal optical beam anchor for status glow or volumetric flare VFX',
    wall_mount: 'Side relay cabinet mounting point for trackside handset or maintenance tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'british_rail',
      options: ['british_rail', 'metro_cobalt', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    aspectCount: {
      type: 'select',
      group: 'structure',
      default: '3_aspect',
      options: ['2_aspect', '3_aspect', '4_aspect']
    },
    hasRouteFeather: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    signalAspect: {
      type: 'select',
      group: 'state',
      default: 'proceed',
      options: ['proceed', 'caution', 'danger']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: '3-Aspect Mainline Signal',
      values: {
        colorway: 'british_rail',
        accentColor: '',
        postHeight: 3.6,
        aspectCount: '3_aspect',
        hasRouteFeather: true,
        signalAspect: 'proceed',
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact 2-Aspect Yard Post',
      values: {
        colorway: 'industrial_hazard',
        accentColor: '',
        postHeight: 2.6,
        aspectCount: '2_aspect',
        hasRouteFeather: false,
        signalAspect: 'caution',
        nightMode: false
      }
    },
    grand_max: {
      label: '4-Aspect Express Junction Post',
      values: {
        colorway: 'metro_cobalt',
        accentColor: '',
        postHeight: 4.2,
        aspectCount: '4_aspect',
        hasRouteFeather: true,
        signalAspect: 'proceed',
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Danger Stop Signal',
      values: {
        colorway: 'british_rail',
        accentColor: '',
        postHeight: 3.4,
        aspectCount: '3_aspect',
        hasRouteFeather: false,
        signalAspect: 'danger',
        nightMode: true
      }
    },
    alt_silhouette: {
      label: '4-Aspect Caution Post',
      values: {
        colorway: 'industrial_hazard',
        accentColor: '#FF9E2C',
        postHeight: 3.8,
        aspectCount: '4_aspect',
        hasRouteFeather: false,
        signalAspect: 'caution',
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'railway_crossing_barrier',
    'trackside_relay_cabinet',
    'railway_speed_limit_sign',
    'station_platform_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['british_rail', 'metro_cobalt', 'industrial_hazard'], 'british_rail');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.6, 4.2, 3.6);
  const aspectCount = pick(options.aspectCount, ['2_aspect', '3_aspect', '4_aspect'], '3_aspect');
  const hasRouteFeather = options.hasRouteFeather !== undefined ? Boolean(options.hasRouteFeather) : true;
  const signalAspect = pick(options.signalAspect, ['proceed', 'caution', 'danger'], 'proceed');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, aspectCount, hasRouteFeather, signalAspect, nightMode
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
    british_rail: {
      mast: '#8D96A0',
      cabinet: '#6B7580',
      housing: '#2B313A',
      backing: '#1F242B',
      border: '#EEF3F7',
      concrete: '#8A8F94',
      brass: '#D4A24C',
      feather: '#FFF4D2'
    },
    metro_cobalt: {
      mast: '#56789E',
      cabinet: '#3B587A',
      housing: '#25303F',
      backing: '#1C232E',
      border: '#EAF4FF',
      concrete: '#828A92',
      brass: '#C8A85A',
      feather: '#B8F2FF'
    },
    industrial_hazard: {
      mast: '#C49A3A',
      cabinet: '#5C636C',
      housing: '#2D3238',
      backing: '#1E2228',
      border: '#F7D24B',
      concrete: '#7F848A',
      brass: '#D99B38',
      feather: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.british_rail;

  const nAspects = aspectCount === '2_aspect' ? 2 : (aspectCount === '4_aspect' ? 4 : 3);
  const lensPitch = 0.255;
  const rLens = 0.086;
  const headW = 0.36;
  const headD = 0.26;
  const headH = nAspects * lensPitch + 0.16;
  const plinthH = 0.22;
  const plinthCapH = 0.068;
  const flangeH = 0.044;
  const mastBaseY = plinthH + plinthCapH;
  const headTopY = postHeight - (hasRouteFeather ? 0.36 : 0.12);
  const headCenterY = headTopY - headH * 0.5;
  const headBotY = headTopY - headH;
  const mastTopY = headTopY + 0.14;
  const headZ = 0.16;
  const rMastBot = 0.092;
  const rMastTop = 0.074;
  const cabX = 0.23;
  const cabY = 0.90;
  const cabZ = 0.02;
  const cabW = 0.34;
  const cabH = 0.56;
  const cabD = 0.28;
  const ladderZ = -0.22;
  const ladderHalfW = 0.135;
  const platformY = Math.max(1.55, headBotY - 0.16);
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const L = strictLayout({
    nAspects, lensPitch, rLens, headW, headD, headH,
    plinthH, plinthCapH, flangeH, mastBaseY,
    headTopY, headCenterY, headBotY, mastTopY, headZ,
    rMastBot, rMastTop, cabX, cabY, cabZ, cabW, cabH, cabD,
    ladderZ, ladderHalfW, platformY, smoothVal
  });

  const ASPECT_HEX = {
    red: '#FF2D38',
    amber: '#FF9E2C',
    green: '#22E568',
    redDim: '#4A1216',
    amberDim: '#4E3210',
    greenDim: '#0F3D22'
  };

  const getAspectState = (stateName, accHex) => {
    const customAccent = resolveHex(accHex, '');
    const redOn = stateName === 'danger';
    const amberOn = stateName === 'caution';
    const greenOn = stateName === 'proceed';
    const activeHexRed = redOn && customAccent ? customAccent : ASPECT_HEX.red;
    const activeHexAmber = amberOn && customAccent ? customAccent : ASPECT_HEX.amber;
    const activeHexGreen = greenOn && customAccent ? customAccent : ASPECT_HEX.green;
    return {
      redOn, amberOn, greenOn,
      redHex: redOn ? activeHexRed : ASPECT_HEX.redDim,
      amberHex: amberOn ? activeHexAmber : ASPECT_HEX.amberDim,
      greenHex: greenOn ? activeHexGreen : ASPECT_HEX.greenDim,
      featherOn: greenOn || amberOn
    };
  };

  const initSt = getAspectState(signalAspect, accentColor);
  const featherHex = resolveHex(accentColor, pal.feather);

  const matConcrete = makeMat('mat_signal_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matMast = makeMat('mat_signal_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microTexture: true, microKind: 'panel_lines'
  });
  const matCabinet = makeMat('mat_signal_cabinet', 'secondary_trim', {
    color: pal.cabinet, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.65, microTexture: true, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_signal_housing', 'metal_hardware', {
    color: pal.housing, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBacking = makeMat('mat_signal_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.78, metalness: 0.08
  });
  const matBorder = makeMat('mat_signal_border', 'secondary_trim', {
    color: pal.border, roughness: 0.42, metalness: 0.06
  });
  const matBrass = makeMat('mat_signal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_signal_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });

  const matLensRed = makeMat('mat_lens_red', 'emissive_core', {
    color: initSt.redHex, roughness: 0.10, metalness: 0.12,
    emissive: initSt.redOn ? initSt.redHex : '#000000',
    emissiveIntensity: initSt.redOn ? (nightMode ? 1.85 : 0.75) : 0.0,
    dayEmissive: initSt.redOn ? initSt.redHex : '#000000',
    dayEmissiveIntensity: initSt.redOn ? 0.75 : 0.0,
    nightEmissive: initSt.redOn ? initSt.redHex : '#000000',
    nightEmissiveIntensity: initSt.redOn ? 1.85 : 0.0
  });
  const matLensAmber = makeMat('mat_lens_amber', 'emissive_core', {
    color: initSt.amberHex, roughness: 0.10, metalness: 0.12,
    emissive: initSt.amberOn ? initSt.amberHex : '#000000',
    emissiveIntensity: initSt.amberOn ? (nightMode ? 1.80 : 0.72) : 0.0,
    dayEmissive: initSt.amberOn ? initSt.amberHex : '#000000',
    dayEmissiveIntensity: initSt.amberOn ? 0.72 : 0.0,
    nightEmissive: initSt.amberOn ? initSt.amberHex : '#000000',
    nightEmissiveIntensity: initSt.amberOn ? 1.80 : 0.0
  });
  const matLensGreen = makeMat('mat_lens_green', 'emissive_core', {
    color: initSt.greenHex, roughness: 0.10, metalness: 0.12,
    emissive: initSt.greenOn ? initSt.greenHex : '#000000',
    emissiveIntensity: initSt.greenOn ? (nightMode ? 1.80 : 0.72) : 0.0,
    dayEmissive: initSt.greenOn ? initSt.greenHex : '#000000',
    dayEmissiveIntensity: initSt.greenOn ? 0.72 : 0.0,
    nightEmissive: initSt.greenOn ? initSt.greenHex : '#000000',
    nightEmissiveIntensity: initSt.greenOn ? 1.80 : 0.0
  });
  const matFeatherLamp = makeMat('mat_feather_lamp', 'emissive_core', {
    color: initSt.featherOn ? featherHex : '#39404A', roughness: 0.14, metalness: 0.12,
    emissive: initSt.featherOn ? featherHex : '#000000',
    emissiveIntensity: initSt.featherOn ? (nightMode ? 1.55 : 0.55) : 0.0,
    dayEmissive: initSt.featherOn ? featherHex : '#000000',
    dayEmissiveIntensity: initSt.featherOn ? 0.55 : 0.0,
    nightEmissive: initSt.featherOn ? featherHex : '#000000',
    nightEmissiveIntensity: initSt.featherOn ? 1.55 : 0.0,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.british_rail;
    const st = getAspectState(applied.signalAspect || 'proceed', applied.accentColor);
    const fHex = rHex(applied.accentColor, p.feather);
    if (matByName.mat_signal_concrete) matByName.mat_signal_concrete.color.set(p.concrete);
    if (matByName.mat_signal_mast) matByName.mat_signal_mast.color.set(p.mast);
    if (matByName.mat_signal_cabinet) matByName.mat_signal_cabinet.color.set(p.cabinet);
    if (matByName.mat_signal_housing) matByName.mat_signal_housing.color.set(p.housing);
    if (matByName.mat_signal_backing) matByName.mat_signal_backing.color.set(p.backing);
    if (matByName.mat_signal_border) matByName.mat_signal_border.color.set(p.border);
    if (matByName.mat_signal_brass) matByName.mat_signal_brass.color.set(p.brass);

    if (matByName.mat_lens_red) {
      matByName.mat_lens_red.color.set(st.redHex);
      setDayEmissive(matByName.mat_lens_red, st.redOn ? st.redHex : '#000000', st.redOn ? 0.75 : 0.0);
      setNightEmissive(matByName.mat_lens_red, st.redOn ? st.redHex : '#000000', st.redOn ? 1.85 : 0.0);
    }
    if (matByName.mat_lens_amber) {
      matByName.mat_lens_amber.color.set(st.amberHex);
      setDayEmissive(matByName.mat_lens_amber, st.amberOn ? st.amberHex : '#000000', st.amberOn ? 0.72 : 0.0);
      setNightEmissive(matByName.mat_lens_amber, st.amberOn ? st.amberHex : '#000000', st.amberOn ? 1.80 : 0.0);
    }
    if (matByName.mat_lens_green) {
      matByName.mat_lens_green.color.set(st.greenHex);
      setDayEmissive(matByName.mat_lens_green, st.greenOn ? st.greenHex : '#000000', st.greenOn ? 0.72 : 0.0);
      setNightEmissive(matByName.mat_lens_green, st.greenOn ? st.greenHex : '#000000', st.greenOn ? 1.80 : 0.0);
    }
    if (matByName.mat_feather_lamp) {
      matByName.mat_feather_lamp.color.set(st.featherOn ? fHex : '#39404A');
      setDayEmissive(matByName.mat_feather_lamp, st.featherOn ? fHex : '#000000', st.featherOn ? 0.55 : 0.0);
      setNightEmissive(matByName.mat_feather_lamp, st.featherOn ? fHex : '#000000', st.featherOn ? 1.55 : 0.0);
    }
  });

  // 1. Concrete Foundation Plinth & Bolted Steel Flange
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, L.plinthH, 0.68, 0.024, {
    segments: 2, smoothness: L.smoothVal, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('signal_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52, L.plinthCapH, 0.52, 0.018, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const plinthCap = makeMesh('signal_plinth_cap', plinthCapGeo, matConcrete);
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.flangeH, 0.38, 0.012, {
    segments: 2, smoothness: 2.5
  }));
  const flangeMesh = markNamedPart(makeMesh('signal_base_flange', flangeGeo, matHousing));
  flangeMesh.position.set(0, L.mastBaseY + L.flangeH * 0.5 - 0.010, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.026, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * 0.142, L.mastBaseY + L.flangeH + 0.002, sz * 0.142);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.075, 0], [0.165, 0], [0.075, 0.165]],
    0.024, 0.004, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  for (let gi = 0; gi < 4; gi++) {
    const gusset = makeMesh(`base_gusset_${gi + 1}`, gussetGeo, matHousing);
    gusset.position.set(0, L.mastBaseY + L.flangeH - 0.012, 0);
    gusset.rotation.y = (gi * Math.PI) * 0.5;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Tapered Tubular Steel Mast & Collars
  const mastGeo = makeLatheProfile([
    [0, L.mastBaseY - 0.01],
    [L.rMastBot + 0.018, L.mastBaseY - 0.01],
    [L.rMastBot + 0.018, L.mastBaseY + 0.12],
    [L.rMastBot, L.mastBaseY + 0.16],
    [L.rMastTop, L.mastTopY - 0.06],
    [L.rMastTop + 0.016, L.mastTopY - 0.03],
    [L.rMastTop + 0.016, L.mastTopY + 0.02],
    [L.rMastTop * 0.65, L.mastTopY + 0.055],
    [0, L.mastTopY + 0.068]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('signal_mast', mastGeo, matMast));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.026], [L.rMastBot + 0.014, -0.026], [L.rMastBot + 0.020, 0],
    [L.rMastBot + 0.014, 0.026], [0, 0.026]
  ], 16);
  for (const [ci, cy] of [[1, 1.32], [2, L.headBotY - 0.14]]) {
    const collar = makeMesh(`mast_collar_${ci}`, collarGeo, matHousing);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Trackside Relay & Junction Control Cabinet
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.018, {
    segments: 2, smoothness: L.smoothVal
  }));
  const cabMesh = markNamedPart(makeMesh('relay_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(L.cabX, L.cabY, L.cabZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036, 0.036, L.cabD + 0.036, 0.010, {
    segments: 2, smoothness: 2.4
  }));
  const cabHood = makeMesh('relay_cabinet_roof', cabHoodGeo, matHousing);
  cabHood.position.set(L.cabX, L.cabY + L.cabH * 0.5 + 0.012, L.cabZ + 0.006);
  animGroup.add(cabHood);
  cabHoodGeo.dispose();

  const cabDoorGeo = makeRecessedPanel(L.cabW - 0.06, L.cabH - 0.10, 0.034, 0.024, 0.014, 0.005, { upAxis: '+z' });
  const cabDoor = markNamedPart(makeMesh('relay_cabinet_door', cabDoorGeo, matCabinet));
  cabDoor.position.set(L.cabX, L.cabY - 0.01, L.cabZ + L.cabD * 0.5 + 0.011);
  animGroup.add(cabDoor);
  cabDoorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.075, 0.024, 0.006, { segments: 1, smoothness: 2.6 }));
  const latchMesh = makeMesh('relay_cabinet_latch', latchGeo, matBrass);
  latchMesh.position.set(L.cabX - L.cabW * 0.32, L.cabY - 0.01, L.cabZ + L.cabD * 0.5 + 0.028);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  for (const [bi, by] of [[1, L.cabY - 0.16], [2, L.cabY + 0.16]]) {
    makeStrutBetween(`cabinet_strap_${bi}`, [0, by, L.cabZ], [L.cabX - L.cabW * 0.42, by, L.cabZ], 0.024, matHousing, {
      embed: 0.03, radialSeg: 8, parent: animGroup
    });
  }

  const matHazardDecal = makeCanvasDecal('mat_relay_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B1F26';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RELAY 240V', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('relay_hazard_plate', cabDoor, matHazardDecal, [0.18, 0.09], {
    face: '+z',
    offsetUV: [0.015, 0.05],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Armored Conduit from Relay Cabinet to Signal Head Rear
  const conduitGeo = makeTaperedTube([
    [L.cabX, L.cabY + L.cabH * 0.5, L.cabZ],
    [L.cabX * 0.72, L.cabY + L.cabH * 0.5 + 0.14, -0.02],
    [0.095, L.cabY + L.cabH * 0.5 + 0.28, -0.04],
    [0.088, L.headCenterY - 0.12, -0.04],
    [0.04, L.headCenterY - 0.04, L.headZ - L.headD * 0.42]
  ], 0.019, 24, 8);
  const conduitMesh = markNamedPart(makeMesh('signal_power_conduit', conduitGeo, matHousing));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Mast Identification Number Plate
  const plateY = Math.min(1.62, L.headBotY - 0.28);
  const idPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.17, 0.024, 0.008, { segments: 2, smoothness: 2.5 }));
  const idPlate = markNamedPart(makeMesh('signal_id_plate', idPlateGeo, matBorder));
  idPlate.position.set(0, plateY, L.rMastBot + 0.028);
  animGroup.add(idPlate);
  idPlateGeo.dispose();

  makeStrutBetween('id_plate_mount', [0, plateY, 0], [0, plateY, L.rMastBot + 0.024], 0.022, matHousing, {
    embed: 0.015, radialSeg: 8, parent: animGroup
  });

  const matIdDecal = makeCanvasDecal('mat_signal_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1A1F26';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#161B22';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SG-204', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('signal_id_label', idPlate, matIdDecal, [0.28, 0.135], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Rear Maintenance Ladder & Service Platform (Back-3/4 & Top-Down Detail)
  const ladderBotY = L.mastBaseY + 0.02;
  const ladderTopY = L.platformY + 0.62;
  for (const [si, sx] of [['l', L.ladderHalfW], ['r', -L.ladderHalfW]]) {
    const railGeo = makeTaperedTube([
      [sx, ladderBotY, L.ladderZ],
      [sx, ladderTopY, L.ladderZ]
    ], 0.016, 8, 8);
    const rail = makeMesh(`ladder_rail_${si}`, railGeo, matHousing);
    animGroup.add(rail);
    railGeo.dispose();
  }

  const rungCount = Math.max(5, Math.floor((L.platformY - ladderBotY) / 0.27));
  for (let ri = 0; ri <= rungCount; ri++) {
    const ry = ladderBotY + 0.16 + ri * ((L.platformY - ladderBotY - 0.20) / rungCount);
    makeStrutBetween(`ladder_rung_${ri + 1}`, [-L.ladderHalfW, ry, L.ladderZ], [L.ladderHalfW, ry, L.ladderZ], 0.011, matSteel, {
      embed: 0.012, radialSeg: 6, parent: animGroup
    });
  }

  for (const [si, sy] of [[1, ladderBotY + 0.35], [2, (ladderBotY + L.platformY) * 0.52], [3, L.platformY - 0.04]]) {
    for (const sx of [-L.ladderHalfW, L.ladderHalfW]) {
      makeStrutBetween(`ladder_stay_${si}_${sx > 0 ? 'l' : 'r'}`, [0, sy, -0.02], [sx, sy, L.ladderZ], 0.014, matHousing, {
        embed: 0.02, radialSeg: 6, parent: animGroup
      });
    }
  }

  const platGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.036, 0.32, 0.008, { segments: 2, smoothness: 2.5 }));
  const platMesh = markNamedPart(makeMesh('service_platform', platGeo, matHousing));
  platMesh.position.set(0, L.platformY, L.ladderZ - 0.04);
  animGroup.add(platMesh);
  platGeo.dispose();

  const guardRailGeo = makeTaperedTube([
    [-0.20, L.platformY + 0.01, L.ladderZ + 0.08],
    [-0.20, L.platformY + 0.64, L.ladderZ + 0.08],
    [-0.20, L.platformY + 0.64, L.ladderZ - 0.18],
    [0.20, L.platformY + 0.64, L.ladderZ - 0.18],
    [0.20, L.platformY + 0.64, L.ladderZ + 0.08],
    [0.20, L.platformY + 0.01, L.ladderZ + 0.08]
  ], 0.014, 24, 8);
  const guardRail = markNamedPart(makeMesh('platform_guard_rail', guardRailGeo, matBrass));
  animGroup.add(guardRail);
  guardRailGeo.dispose();

  // 6. Multi-Aspect Signal Head Housing, Backing Board & Hooded Optical Lenses
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.028, {
    segments: 2, smoothness: L.smoothVal
  }));
  const headMesh = markNamedPart(makeMesh('signal_head_body', headGeo, matHousing));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  for (const [mi, my] of [[1, L.headCenterY + L.headH * 0.28], [2, L.headCenterY - L.headH * 0.28]]) {
    makeStrutBetween(`head_mount_${mi}`, [0, my, -0.02], [0, my, L.headZ - L.headD * 0.35], 0.034, matHousing, {
      embed: 0.03, radialSeg: 10, parent: animGroup
    });
  }

  // Stadium Backing Board + Crisp Contrast Border Trim
  const makeStadiumPoints = (w, h) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    const r = Math.min(hw * 0.88, hh * 0.42);
    const pts = [];
    const seg = 6;
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI;
      pts.push([Math.cos(a) * r, hh - r + Math.sin(a) * r]);
    }
    for (let i = 0; i <= seg; i++) {
      const a = Math.PI + (i / seg) * Math.PI;
      pts.push([Math.cos(a) * r, -(hh - r) + Math.sin(a) * r]);
    }
    return pts;
  };

  const backW = L.headW + 0.24;
  const backH = L.headH + 0.22;
  const backingTrimGeo = makeBeveledExtrude(makeStadiumPoints(backW, backH), 0.018, 0.004, {
    axis: 'z', bevelSegments: 1
  });
  const backingTrim = markNamedPart(makeMesh('signal_backing_border', backingTrimGeo, matBorder));
  backingTrim.position.set(0, L.headCenterY, L.headZ + L.headD * 0.5 - 0.056);
  animGroup.add(backingTrim);
  backingTrimGeo.dispose();

  const backingInnerGeo = makeBeveledExtrude(makeStadiumPoints(backW - 0.056, backH - 0.056), 0.024, 0.004, {
    axis: 'z', bevelSegments: 1
  });
  const backingInner = markNamedPart(makeMesh('signal_backing_board', backingInnerGeo, matBacking));
  backingInner.position.set(0, L.headCenterY, L.headZ + L.headD * 0.5 - 0.048);
  animGroup.add(backingInner);
  backingInnerGeo.dispose();

  // Rear Inspection Hatch on Signal Head
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.74, 0.028, 0.010, {
    segments: 2, smoothness: 2.5
  }));
  const rearHatch = makeMesh('signal_head_rear_hatch', rearHatchGeo, matCabinet);
  rearHatch.position.set(0, L.headCenterY, L.headZ - L.headD * 0.5 - 0.008);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.056, 0.020, 0.006, { segments: 1, smoothness: 2.6 }));
  const rearClasp = makeMesh('signal_head_rear_clasp', rearClaspGeo, matBrass);
  rearClasp.position.set(L.headW * 0.28, L.headCenterY, L.headZ - L.headD * 0.5 - 0.022);
  animGroup.add(rearClasp);
  rearClaspGeo.dispose();

  // Per-Aspect Bezel, Convex Lens Dome & Thick-Walled C-Arch Sun Visor Hood
  const aspectOrder = L.nAspects === 2
    ? ['red', 'green']
    : (L.nAspects === 4 ? ['red', 'amber', 'green', 'amber'] : ['red', 'amber', 'green']);
  const aspectMatMap = { red: matLensRed, amber: matLensAmber, green: matLensGreen };

  const bezelGeo = new THREE.TorusGeometry(L.rLens + 0.010, 0.014, 10, 20);
  const lensGeo = new THREE.SphereGeometry(L.rLens, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48);
  lensGeo.rotateX(Math.PI * 0.5);

  const rHoodIn = L.rLens + 0.012;
  const rHoodOut = rHoodIn + 0.018;
  const hoodPts = [];
  const hoodSeg = 14;
  const angStart = -Math.PI * 0.14;
  const angEnd = Math.PI * 1.14;
  for (let i = 0; i <= hoodSeg; i++) {
    const a = angStart + (i / hoodSeg) * (angEnd - angStart);
    hoodPts.push([Math.cos(a) * rHoodOut, Math.sin(a) * rHoodOut]);
  }
  for (let i = hoodSeg; i >= 0; i--) {
    const a = angStart + (i / hoodSeg) * (angEnd - angStart);
    hoodPts.push([Math.cos(a) * rHoodIn, Math.sin(a) * rHoodIn]);
  }
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.20, 0.004, {
    axis: 'z', bevelSegments: 1
  }));

  const frontZ = L.headZ + L.headD * 0.5;
  for (let i = 0; i < L.nAspects; i++) {
    const ay = L.headCenterY + (i - (L.nAspects - 1) * 0.5) * L.lensPitch;
    const colorKey = aspectOrder[i];
    const bezel = makeMesh(`aspect_bezel_${i + 1}`, bezelGeo, matHousing);
    bezel.position.set(0, ay, frontZ + 0.004);
    animGroup.add(bezel);

    const lens = markNamedPart(makeMesh(`aspect_lens_${i + 1}_${colorKey}`, lensGeo, aspectMatMap[colorKey], false));
    lens.position.set(0, ay, frontZ - 0.008);
    lens.scale.set(1, 1, 0.58);
    animGroup.add(lens);

    const hood = markNamedPart(makeMesh(`aspect_hood_${i + 1}`, hoodGeo, matHousing));
    hood.position.set(0, ay, frontZ + 0.095);
    hood.rotation.x = 0.06;
    animGroup.add(hood);
  }
  bezelGeo.dispose();
  lensGeo.dispose();
  hoodGeo.dispose();

  // 7. Optional Junction Route Indicator ("Feather" Bar) & Top Telemetry Beacon
  if (hasRouteFeather) {
    const fOriginY = L.headTopY + 0.14;
    const fCenterX = 0.24;
    const fCenterY = fOriginY + 0.22;
    const fZ = L.headZ + 0.02;

    makeStrutBetween('feather_support_arm', [0, L.headTopY - 0.04, L.headZ - 0.02], [fCenterX - 0.06, fCenterY - 0.05, fZ], 0.026, matHousing, {
      embed: 0.03, radialSeg: 8, parent: animGroup
    });

    const featherGroup = new THREE.Group();
    featherGroup.name = 'route_feather_group';
    featherGroup.position.set(fCenterX, fCenterY, fZ);
    featherGroup.rotation.z = 0.66;
    animGroup.add(featherGroup);

    const fBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.135, 0.095, 0.016, {
      segments: 2, smoothness: 2.4
    }));
    const fBar = markNamedPart(makeMesh('route_feather_bar', fBarGeo, matHousing));
    featherGroup.add(fBar);
    fBarGeo.dispose();

    const fLampGeo = new THREE.SphereGeometry(0.032, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    fLampGeo.rotateX(Math.PI * 0.5);
    const fRingGeo = new THREE.TorusGeometry(0.035, 0.007, 6, 12);
    for (let fi = 0; fi < 5; fi++) {
      const fx = (fi - 2) * 0.125;
      const lamp = makeMesh(`feather_lamp_${fi + 1}`, fLampGeo, matFeatherLamp, false);
      lamp.position.set(fx, 0, 0.044);
      lamp.scale.set(1, 1, 0.55);
      featherGroup.add(lamp);

      const ring = makeMesh(`feather_ring_${fi + 1}`, fRingGeo, matSteel);
      ring.position.set(fx, 0, 0.048);
      featherGroup.add(ring);
    }
    fLampGeo.dispose();
    fRingGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.044, 12, 8);
    const beaconMesh = markNamedPart(makeMesh('mast_top_beacon', beaconGeo, matFeatherLamp, false));
    beaconMesh.position.set(0, L.mastTopY + 0.095, 0);
    animGroup.add(beaconMesh);
    beaconGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.mastTopY + (hasRouteFeather ? 0.14 : 0.07), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.headCenterY, frontZ + 0.22], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.cabX + L.cabW * 0.5 + 0.01, L.cabY, L.cabZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, cabMesh], {
    name: 'col_signal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, headMesh, backingTrim], {
    name: 'col_signal_mast_head',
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