// Asset: urban_road_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted urban road & wayfinding signpost with modular blades, solar gooseneck lamp, and day/night lighting.

export const meta = {
  id: 'urban_road_sign',
  name: 'Urban Road Sign',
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
  affordances: ['placeable_floor', 'wayfinding_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'road', 'sign', 'traffic', 'signage', 'wayfinding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap of the signpost for mounting birds, sensors, or rooftop beacons',
    slot_1: 'Mid-pole clamp anchor for attaching utility boxes, flyers, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'caution_amber', 'stop_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarLamp: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Wayfinding Sign',
      values: { colorway: 'metro_blue', accentColor: '', postHeight: 2.85, signCount: 2, hasSolarLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Caution Post',
      values: { colorway: 'caution_amber', accentColor: '', postHeight: 2.40, signCount: 1, hasSolarLamp: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Multi-Blade Avenue Sign',
      values: { colorway: 'metro_blue', accentColor: '', postHeight: 3.60, signCount: 3, hasSolarLamp: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Illuminated Stop Sign',
      values: { colorway: 'stop_crimson', accentColor: '#FF9E2C', postHeight: 2.85, signCount: 2, hasSolarLamp: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Daylight 3-Sign Traffic Mast',
      values: { colorway: 'caution_amber', accentColor: '#00E5FF', postHeight: 3.15, signCount: 3, hasSolarLamp: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'pedestrian_crosswalk_signal',
    'sidewalk_bollard_post',
    'metro_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'caution_amber', 'stop_crimson'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const signCount = clampInt(options.signCount, 1, 3, 2);
  const hasSolarLamp = options.hasSolarLamp !== undefined ? Boolean(options.hasSolarLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasSolarLamp, nightMode, scale: scaleVal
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
    metro_blue: {
      plate: '#2466C4',
      trim: '#EEF4FA',
      blade: '#1F7A54',
      post: '#B4C0CC',
      iron: '#3A424D',
      concrete: '#828A94',
      lamp: '#FFF3D1',
      reflector: '#00E5FF',
      headerText: 'METRO',
      mainText: 'CENTRAL AVE',
      bladeText: 'PARK ST',
      auxText: 'ONE WAY'
    },
    caution_amber: {
      plate: '#F2B22B',
      trim: '#262B33',
      blade: '#2E3642',
      post: '#B8C2CC',
      iron: '#373E47',
      concrete: '#858B92',
      lamp: '#FFE39E',
      reflector: '#FF9E2C',
      headerText: 'CAUTION',
      mainText: 'CROSSING',
      bladeText: 'SCHOOL LN',
      auxText: '25 KM/H'
    },
    stop_crimson: {
      plate: '#C93842',
      trim: '#F7F9FC',
      blade: '#245FA8',
      post: '#AEBAC6',
      iron: '#343B45',
      concrete: '#7D8590',
      lamp: '#FFD8B0',
      reflector: '#FF4F5E',
      headerText: 'ALL WAY',
      mainText: 'STOP',
      bladeText: 'MAIN BLVD',
      auxText: 'NO TURN'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const reflHex = resolveHex(accentColor, pal.reflector);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const rPlinthBot = 0.25 * S;
  const rPlinthTop = 0.21 * S;
  const flangeH = 0.12 * S;
  const rFlange = 0.16 * S;
  const rPost = 0.056 * S;
  const postH = postHeight * S;
  const sleeveH = 0.62 * S;
  const midCollarY = 0.94 * S;
  const primaryW = 0.68 * S;
  const primaryH = 0.56 * S;
  const primaryD = 0.028 * S;
  const primaryY = postH - 0.58 * S;
  const primaryZ = rPost + 0.044 * S;
  const bladeW = 0.86 * S;
  const bladeH = 0.20 * S;
  const bladeD = 0.024 * S;
  const bladeY = postH - 0.14 * S;
  const bladeCenterX = 0.26 * S;
  const auxW = 0.54 * S;
  const auxH = 0.24 * S;
  const auxD = 0.024 * S;
  const auxY = postH - 1.05 * S;
  const topFinialY = postH + 0.11 * S;
  const lampMountY = postH - 0.02 * S;
  const lampHeadZ = 0.42 * S;
  const lampHeadY = postH + 0.14 * S;

  const L = strictLayout({
    S, plinthH, rPlinthBot, rPlinthTop, flangeH, rFlange, rPost, postH,
    sleeveH, midCollarY, primaryW, primaryH, primaryD, primaryY, primaryZ,
    bladeW, bladeH, bladeD, bladeY, bladeCenterX,
    auxW, auxH, auxD, auxY, topFinialY, lampMountY, lampHeadZ, lampHeadY,
    signCount, hasSolarLamp
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weather
  });
  const matPost = makeMat('mat_sign_post', 'metal_hardware', {
    color: pal.post, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: weather
  });
  const matIron = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, weathering: weather
  });
  const matPlate = makeMat('mat_sign_plate', 'primary_surface', {
    color: pal.plate, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.28, weathering: 'none'
  });
  const matBlade = makeMat('mat_sign_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.24
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.08
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matLampEmissive = makeMat('mat_sign_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_sign_reflector', 'emissive_core', {
    color: reflHex, roughness: 0.22, metalness: 0.18,
    emissive: reflHex, emissiveIntensity: nightMode ? 0.72 : 0.06,
    dayEmissive: reflHex, dayEmissiveIntensity: 0.06,
    nightEmissive: reflHex, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const lHex = rHex(applied.accentColor, p.lamp);
    const rfHex = rHex(applied.accentColor, p.reflector);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_post) matByName.mat_sign_post.color.set(p.post);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.iron);
    if (matByName.mat_sign_plate) matByName.mat_sign_plate.color.set(p.plate);
    if (matByName.mat_sign_blade) matByName.mat_sign_blade.color.set(p.blade);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_lamp_glow) {
      matByName.mat_sign_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_sign_lamp_glow, lHex, 0.14);
      setNightEmissive(matByName.mat_sign_lamp_glow, lHex, 1.55);
    }
    if (matByName.mat_sign_reflector) {
      matByName.mat_sign_reflector.color.set(rfHex);
      setDayEmissive(matByName.mat_sign_reflector, rfHex, 0.06);
      setNightEmissive(matByName.mat_sign_reflector, rfHex, 0.72);
    }
  });

  const baseNodes = [];
  const upperNodes = [];

  // 1. Concrete Plinth & Bolted Cast-Iron Anchor Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.68],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  baseNodes.push(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.032 * S],
    [L.rFlange * 0.78, 0.048 * S],
    [L.rPost * 1.48, 0.092 * S],
    [L.rPost * 1.24, L.flangeH],
    [0, L.flangeH]
  ], 12));
  const flangeMesh = markNamedPart(makeMesh('sign_flange_base', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  baseNodes.push(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.026 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`sign_anchor_bolt_${i + 1}`, boltGeo, matPost);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.76, L.plinthH + 0.032 * S, Math.sin(ang) * L.rFlange * 0.76);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Stepped Galvanized Signpost, Bumper Sleeve, Mid Collar & Finial Cap
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.18, 0],
    [L.rPost * 1.18, L.sleeveH],
    [L.rPost * 1.02, L.sleeveH + 0.032 * S],
    [L.rPost, L.sleeveH + 0.04 * S],
    [L.rPost * 0.94, L.postH],
    [0, L.postH]
  ], 16);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH * 0.6, 0);
  animGroup.add(postMesh);
  upperNodes.push(postMesh);
  postGeo.dispose();

  const reflBandGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.24, 0],
    [L.rPost * 1.24, 0.085 * S],
    [0, 0.085 * S]
  ], 16);
  const reflBand = markNamedPart(makeMesh('sign_reflector_band', reflBandGeo, matReflector, false));
  reflBand.position.set(0, L.plinthH + L.sleeveH * 0.62, 0);
  animGroup.add(reflBand);
  reflBandGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.32, 0],
    [L.rPost * 1.38, 0.025 * S],
    [L.rPost * 1.38, 0.075 * S],
    [L.rPost * 1.22, 0.095 * S],
    [0, 0.095 * S]
  ], 14));
  const midCollar = markNamedPart(makeMesh('sign_mid_collar', collarGeo, matIron));
  midCollar.position.set(0, L.midCollarY - 0.045 * S, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.26, 0],
    [L.rPost * 1.34, 0.026 * S],
    [L.rPost * 1.14, 0.062 * S],
    [L.rPost * 0.62, 0.098 * S],
    [0, 0.115 * S]
  ], 14));
  const finialMesh = markNamedPart(makeMesh('sign_top_finial', finialGeo, matIron));
  finialMesh.position.set(0, L.postH - 0.008 * S, 0);
  animGroup.add(finialMesh);
  upperNodes.push(finialMesh);
  finialGeo.dispose();

  // 3. Primary Urban Signboard + Rear Engineering Rails & U-Bolt Clamps
  const hw = L.primaryW * 0.5;
  const hh = L.primaryH * 0.5;
  const primaryPts = colorway === 'stop_crimson'
    ? (() => {
        const r = 0.36 * S;
        const pts = [];
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4 + Math.PI / 8;
          pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
      })()
    : [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];

  const primaryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(primaryPts, L.primaryD, 0.008 * S, {
    axis: 'z',
    cornerRadius: colorway === 'stop_crimson' ? 0.022 * S : 0.048 * S,
    cornerSegments: 3,
    bevelSegments: 2
  }));
  const primaryBoard = markNamedPart(makeMesh('sign_primary_board', primaryGeo, matPlate));
  primaryBoard.position.set(0, L.primaryY, L.primaryZ);
  animGroup.add(primaryBoard);
  upperNodes.push(primaryBoard);
  primaryGeo.dispose();

  // Rear aluminum reinforcing rails & U-bolt saddle clamps (Back-3/4 detail)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.primaryW * 0.78, 0.036 * S, 0.024 * S, 0.006 * S, 1, smooth));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, 0.046 * S, L.rPost * 2.45, 0.010 * S, 1, smooth));
  const nutGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);

  for (const [idx, yOff] of [[1, L.primaryH * 0.28], [2, -L.primaryH * 0.28]]) {
    const rail = makeMesh(`sign_rear_rail_${idx}`, railGeo, matPost);
    rail.position.set(0, L.primaryY + yOff, L.primaryZ - L.primaryD * 0.5 - 0.010 * S);
    animGroup.add(rail);

    const clampMesh = makeMesh(`sign_pole_clamp_${idx}`, clampGeo, matIron);
    clampMesh.position.set(0, L.primaryY + yOff, 0.012 * S);
    animGroup.add(clampMesh);

    for (const sx of [-1, 1]) {
      const nut = makeMesh(`sign_clamp_nut_${idx}_${sx > 0 ? 'l' : 'r'}`, nutGeo, matPost);
      nut.rotation.x = Math.PI / 2;
      nut.position.set(sx * L.rPost * 1.15, L.primaryY + yOff, -L.rPost * 1.18);
      animGroup.add(nut);
    }
  }
  railGeo.dispose();
  clampGeo.dispose();

  // Primary 512x512 Canvas Decal
  const matPrimaryDecal = makeCanvasDecal('mat_sign_primary_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.plate;
    ctx2d.fillRect(10, 10, w - 20, h - 20);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.trim;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    if (colorway === 'stop_crimson') {
      ctx2d.font = '900 132px sans-serif';
      ctx2d.fillText(pal.mainText, w * 0.5, h * 0.46, w - 110);
      ctx2d.font = '700 44px sans-serif';
      ctx2d.fillText(pal.headerText, w * 0.5, h * 0.72, w - 130);
    } else if (colorway === 'caution_amber') {
      // Bold stylized hazard chevron + pedestrian crosswalk bars
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.68, h * 0.48);
      ctx2d.lineTo(w * 0.32, h * 0.48);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = pal.plate;
      ctx2d.fillRect(w * 0.475, h * 0.28, w * 0.05, h * 0.11);
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.435, 13, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.fillStyle = pal.trim;
      ctx2d.font = '900 62px sans-serif';
      ctx2d.fillText(pal.headerText, w * 0.5, h * 0.63, w - 96);
      ctx2d.font = '800 50px sans-serif';
      ctx2d.fillText(pal.mainText, w * 0.5, h * 0.79, w - 96);
    } else {
      // Urban wayfinding directional arrow + metro route badge
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.66, h * 0.34);
      ctx2d.lineTo(w * 0.56, h * 0.34);
      ctx2d.lineTo(w * 0.56, h * 0.50);
      ctx2d.lineTo(w * 0.44, h * 0.50);
      ctx2d.lineTo(w * 0.44, h * 0.34);
      ctx2d.lineTo(w * 0.34, h * 0.34);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.font = '900 56px sans-serif';
      ctx2d.fillText(pal.headerText, w * 0.5, h * 0.64, w - 96);
      ctx2d.font = '800 54px sans-serif';
      ctx2d.fillText(pal.mainText, w * 0.5, h * 0.80, w - 96);
    }
  }, { width: 512, height: 512, roughness: 0.38, metalness: 0.08 });

  const primaryDecalW = colorway === 'stop_crimson' ? 0.52 * S : L.primaryW * 0.86;
  const primaryDecalH = colorway === 'stop_crimson' ? 0.52 * S : L.primaryH * 0.84;
  mountSurfaceDecal('sign_primary_graphic', primaryBoard, matPrimaryDecal, [primaryDecalW, primaryDecalH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back municipal inspection sticker (Back-3/4 detail)
  const matBackTag = makeCanvasDecal('mat_sign_back_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A424D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B323B';
    ctx2d.font = '700 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CITY DOT #04', w * 0.5, h * 0.34, w - 24);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(24 + b * 15, h * 0.54, b % 3 === 0 ? 8 : 4, h * 0.28);
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.04 });

  mountSurfaceDecal('sign_back_inspection_tag', primaryBoard, matBackTag, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Secondary Cantilevered Street-Name Arrow Blade (signCount >= 2)
  if (L.signCount >= 2) {
    const bw = L.bladeW * 0.5;
    const bh = L.bladeH * 0.5;
    const arrowPts = [
      [-bw, -bh],
      [bw - 0.14 * S, -bh],
      [bw, 0],
      [bw - 0.14 * S, bh],
      [-bw, bh]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.bladeD, 0.006 * S, {
      axis: 'z',
      cornerRadius: 0.020 * S,
      cornerSegments: 2,
      bevelSegments: 2
    }));
    const bladeMesh = markNamedPart(makeMesh('sign_street_blade', bladeGeo, matBlade));
    bladeMesh.position.set(L.bladeCenterX, L.bladeY, 0);
    animGroup.add(bladeMesh);
    upperNodes.push(bladeMesh);
    bladeGeo.dispose();

    const bladeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.5, L.bladeH + 0.036 * S, L.rPost * 2.5, 0.012 * S, 1, smooth));
    const bladeCollar = markNamedPart(makeMesh('sign_blade_collar', bladeCollarGeo, matIron));
    bladeCollar.position.set(0, L.bladeY, 0);
    animGroup.add(bladeCollar);
    bladeCollarGeo.dispose();

    const matBladeDecal = makeCanvasDecal('mat_sign_blade_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.blade;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = '900 72px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.bladeText, w * 0.48, h * 0.52, w - 72);
    }, { width: 512, height: 128, roughness: 0.40, metalness: 0.06 });

    mountSurfaceDecal('sign_blade_text_front', bladeMesh, matBladeDecal, [L.bladeW * 0.68, L.bladeH * 0.74], {
      face: '+z',
      offsetUV: [-0.04 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_blade_text_back', bladeMesh, matBladeDecal, [L.bladeW * 0.68, L.bladeH * 0.74], {
      face: '-z',
      offsetUV: [0.04 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Tertiary Auxiliary Notice Plate (signCount >= 3)
  if (L.signCount >= 3) {
    const aw = L.auxW * 0.5;
    const ah = L.auxH * 0.5;
    const auxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-aw, -ah], [aw, -ah], [aw, ah], [-aw, ah]],
      L.auxD, 0.006 * S, { axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 2, bevelSegments: 2 }
    ));
    const auxMesh = markNamedPart(makeMesh('sign_aux_plate', auxGeo, matTrim));
    auxMesh.position.set(0, L.auxY, L.primaryZ);
    animGroup.add(auxMesh);
    upperNodes.push(auxMesh);
    auxGeo.dispose();

    const auxClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.45, 0.042 * S, L.rPost * 2.40, 0.009 * S, 1, smooth));
    const auxClamp = makeMesh('sign_aux_clamp', auxClampGeo, matIron);
    auxClamp.position.set(0, L.auxY, 0.012 * S);
    animGroup.add(auxClamp);
    auxClampGeo.dispose();

    const auxRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.auxW * 0.72, 0.032 * S, 0.022 * S, 0.005 * S, 1, smooth));
    const auxRail = makeMesh('sign_aux_rear_rail', auxRailGeo, matPost);
    auxRail.position.set(0, L.auxY, L.primaryZ - L.auxD * 0.5 - 0.010 * S);
    animGroup.add(auxRail);
    auxRailGeo.dispose();

    const matAuxDecal = makeCanvasDecal('mat_sign_aux_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F9FC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#262B33';
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#262B33';
      ctx2d.font = '900 74px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.auxText, w * 0.5, h * 0.52, w - 68);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('sign_aux_graphic', auxMesh, matAuxDecal, [L.auxW * 0.86, L.auxH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Optional Gooseneck Solar Sign Lamp + Side Junction Control Box (hasSolarLamp)
  if (L.hasSolarLamp) {
    const armPts = [
      [0, L.lampMountY, 0],
      [0, L.lampMountY + 0.16 * S, 0.10 * S],
      [0, L.lampHeadY + 0.06 * S, L.lampHeadZ * 0.65],
      [0, L.lampHeadY, L.lampHeadZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S], 18, 10);
    const armMesh = markNamedPart(makeMesh('sign_lamp_arm', armGeo, matIron));
    animGroup.add(armMesh);
    upperNodes.push(armMesh);
    armGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.042 * S],
      [0.052 * S, 0.078 * S],
      [0, 0.088 * S]
    ], 14));
    const lampHood = markNamedPart(makeMesh('sign_lamp_hood', hoodGeo, matIron));
    lampHood.position.set(0, L.lampHeadY - 0.078 * S, L.lampHeadZ);
    lampHood.rotation.x = 0.24;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.052 * S, 12, 8);
    const lampBulb = markNamedPart(makeMesh('sign_lamp_led_core', bulbGeo, matLampEmissive, false));
    lampBulb.position.set(0, L.lampHeadY - 0.076 * S, L.lampHeadZ - 0.008 * S);
    lampBulb.scale.set(1.15, 0.45, 1.15);
    animGroup.add(lampBulb);
    bulbGeo.dispose();

    const lensGeo = new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.014 * S, 14);
    const lampLens = makeMesh('sign_lamp_lens', lensGeo, matGlass, false);
    lampLens.position.set(0, L.lampHeadY - 0.082 * S, L.lampHeadZ - 0.012 * S);
    lampLens.rotation.x = 0.24;
    animGroup.add(lampLens);
    lensGeo.dispose();

    // Rooftop micro solar panel mounted on arm arch (Top-down visual polish)
    const solarFrameGeo = makeRecessedPanel(0.28 * S, 0.028 * S, 0.20 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const solarPanel = markNamedPart(makeMesh('sign_solar_panel', solarFrameGeo, matIron));
    solarPanel.position.set(0, L.lampHeadY + 0.075 * S, L.lampHeadZ * 0.44);
    solarPanel.rotation.x = 0.30;
    animGroup.add(solarPanel);
    solarFrameGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_sign_solar_cells', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#162A4A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6FB7E8';
      ctx2d.lineWidth = 4;
      for (let i = 1; i < 4; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w * i) / 4, 8);
        ctx2d.lineTo((w * i) / 4, h - 8);
        ctx2d.stroke();
      }
      for (let j = 1; j < 3; j++) {
        ctx2d.beginPath();
        ctx2d.moveTo(8, (h * j) / 3);
        ctx2d.lineTo(w - 8, (h * j) / 3);
        ctx2d.stroke();
      }
    }, { width: 256, height: 192, roughness: 0.16, metalness: 0.22, transparent: false });

    mountSurfaceDecal('sign_solar_cell_grid', solarPanel, matSolarDecal, [0.23 * S, 0.15 * S], {
      face: '+y',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.003 * S,
      parent: solarPanel
    });

    // Asymmetric side waterproof battery/junction control box on -X mid-pole
    const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.16 * S, 0.014 * S, 2, smooth));
    const ctrlBox = markNamedPart(makeMesh('sign_control_box', ctrlBoxGeo, matPost));
    ctrlBox.position.set(-(L.rPost + 0.068 * S), L.midCollarY, 0);
    animGroup.add(ctrlBox);
    ctrlBoxGeo.dispose();

    makeStrutBetween('sign_control_conduit', [-(L.rPost + 0.05 * S), L.midCollarY + 0.11 * S, 0], [0, L.midCollarY + 0.19 * S, 0], 0.012 * S, matIron, {
      embed: 0.018 * S,
      radialSeg: 8,
      parent: animGroup
    });

    const statusLedGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const statusLed = makeMesh('sign_control_status_led', statusLedGeo, matReflector, false);
    statusLed.position.set(-(L.rPost + 0.068 * S), L.midCollarY + 0.072 * S, 0.082 * S);
    animGroup.add(statusLed);
    statusLedGeo.dispose();
  }

  nutGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topFinialY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.midCollarY, L.rPost + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseNodes, {
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(upperNodes, {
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