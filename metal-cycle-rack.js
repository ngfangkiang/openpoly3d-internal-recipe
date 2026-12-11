// Asset: metal_cycle_rack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban tubular steel inverted-U cycle rack with concrete curbs, rubber frame guards, wheel chocks, and optional solar LED signage post.
// Primary: concrete curbs + steel base rails + tubular hoops | Secondary: flanges, crossbars, wheel chocks, recessed sign | Tertiary: hex bolts, rubber guards, decals, solar beacon.

export const meta = {
  id: 'metal_cycle_rack',
  name: 'Metal Cycle Rack',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cycle_parking', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['urban', 'city', 'street', 'bicycle', 'cycle', 'rack', 'metal', 'signage', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front sidewalk approach alignment anchor',
    top_stack: 'Top mount point on the center rail or signpost cap for small props or status markers',
    slot_1: 'Cycle parking bay slot 1 centered on hoop 1',
    slot_2: 'Cycle parking bay slot 2 centered on hoop 2',
    slot_3: 'Cycle parking bay slot 3 centered on hoop 3',
    slot_4: 'Cycle parking bay slot 4 centered on hoop 4',
    slot_5: 'Cycle parking bay slot 5 centered on hoop 5',
    slot_6: 'Cycle parking bay slot 6 centered on hoop 6'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'civic_cobalt', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSignPost: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.40,
      max: 2.50,
      step: 0.10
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
      label: 'Civic Steel 4-Bay Rack',
      values: { colorway: 'galvanized_steel', accentColor: '', hoopCount: 4, hasSignPost: true, rackWidth: 1.90, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Bay Alley Rack',
      values: { colorway: 'matte_charcoal', accentColor: '', hoopCount: 3, hasSignPost: false, rackWidth: 1.40, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Transit Hub 6-Bay Rack',
      values: { colorway: 'civic_cobalt', accentColor: '', hoopCount: 6, hasSignPost: true, rackWidth: 2.50, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Solar 5-Bay Rack',
      values: { colorway: 'civic_cobalt', accentColor: '#00E5FF', hoopCount: 5, hasSignPost: true, rackWidth: 2.10, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile 5-Bay',
      values: { colorway: 'matte_charcoal', accentColor: '#FF9E2C', hoopCount: 5, hasSignPost: false, rackWidth: 2.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_bike_repair_stand',
    'solar_street_bollard',
    'municipal_waste_bin',
    'covered_cycle_shelter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'civic_cobalt', 'matte_charcoal'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopCount = clampInt(options.hoopCount, 3, 6, 4);
  const hasSignPost = options.hasSignPost !== undefined ? Boolean(options.hasSignPost) : true;
  const rackWidth = clamp(options.rackWidth, 1.40, 2.50, 1.90);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopCount, hasSignPost, rackWidth, nightMode, scale: scaleVal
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
    galvanized_steel: {
      steel: '#B6C2CE',
      base: '#3C434E',
      concrete: '#8A9098',
      rubber: '#2A2F36',
      hardware: '#CFD8E2',
      accent: '#2F6FD6',
      signBg: '#1E4E9E'
    },
    civic_cobalt: {
      steel: '#3268B8',
      base: '#2D3440',
      concrete: '#7D8590',
      rubber: '#242930',
      hardware: '#C6D0DC',
      accent: '#FF9E2C',
      signBg: '#193B72'
    },
    matte_charcoal: {
      steel: '#4B535E',
      base: '#2B3038',
      concrete: '#767D86',
      rubber: '#1F2329',
      hardware: '#BFC9D4',
      accent: '#3FB950',
      signBg: '#23303E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalW = rackWidth * S;
  const hoopSpanZ = 0.56 * S;
  const hoopHalfZ = hoopSpanZ * 0.5;
  const hoopH = 0.80 * S;
  const rTube = 0.023 * S;
  const rArch = hoopHalfZ;
  const curbH = 0.044 * S;
  const curbD = 0.16 * S;
  const curbW = totalW + 0.14 * S;
  const railH = 0.032 * S;
  const railD = 0.088 * S;
  const railY = curbH - 0.008 * S + railH * 0.5;
  const railTopY = curbH - 0.008 * S + railH;
  const signPostSpace = hasSignPost ? 0.18 * S : 0;
  const hoopStartX = -totalW * 0.5 + 0.16 * S + signPostSpace;
  const hoopEndX = totalW * 0.5 - 0.16 * S;
  const signX = -totalW * 0.5 + 0.075 * S;
  const signZ = -hoopHalfZ;
  const signPostH = 1.56 * S;
  const signPostTopY = railTopY + signPostH;
  const rPost = 0.028 * S;
  const signW = 0.34 * S;
  const signH = 0.42 * S;
  const signD = 0.032 * S;
  const signCenterY = railTopY + signPostH - 0.30 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, totalW, hoopCount, hasSignPost, hoopSpanZ, hoopHalfZ, hoopH,
    rTube, rArch, curbH, curbD, curbW, railH, railD, railY, railTopY,
    hoopStartX, hoopEndX, signX, signZ, signPostH, signPostTopY,
    rPost, signW, signH, signD, signCenterY, rBeacon
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBase = makeMat('mat_rack_base', 'secondary_trim', {
    color: pal.base,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matConcrete = makeMat('mat_rack_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rack_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex,
    roughness: 0.36,
    metalness: 0.14,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#D4EEFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_base) matByName.mat_rack_base.color.set(p.base);
    if (matByName.mat_rack_concrete) matByName.mat_rack_concrete.color.set(p.concrete);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_accent) {
      matByName.mat_rack_accent.color.set(aHex);
      setDayEmissive(matByName.mat_rack_accent, aHex, 0.0);
      setNightEmissive(matByName.mat_rack_accent, aHex, 0.32);
    }
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(aHex);
      setDayEmissive(matByName.mat_rack_led, aHex, 0.14);
      setNightEmissive(matByName.mat_rack_led, aHex, 1.45);
    }
  });

  const rackGroup = makeGroup('cycle_rack_assembly');
  animGroup.add(rackGroup);

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.012 * S, 2, smoothVal));
  const curbFront = markNamedPart(makeMesh('curb_front', curbGeo, matConcrete));
  curbFront.position.set(0, L.curbH * 0.5, L.hoopHalfZ);
  rackGroup.add(curbFront);

  const curbRear = markNamedPart(makeMesh('curb_rear', curbGeo, matConcrete));
  curbRear.position.set(0, L.curbH * 0.5, -L.hoopHalfZ);
  rackGroup.add(curbRear);
  curbGeo.dispose();

  const tiePadLen = L.hoopSpanZ - L.curbD + 0.016 * S;
  const tiePadH = L.curbH - 0.008 * S;
  const tiePadGeo = makeRoundedBox(0.12 * S, tiePadH, tiePadLen, 0.008 * S, 1, smoothVal);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const tiePad = makeMesh(`curb_tie_${sideTag}`, tiePadGeo, matConcrete);
    tiePad.position.set(sx * (L.curbW * 0.5 - 0.08 * S), tiePadH * 0.5, 0);
    rackGroup.add(tiePad);
  }
  tiePadGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.railH, L.railD, 0.009 * S, 2, smoothVal));
  const railFront = markNamedPart(makeMesh('base_rail_front', railGeo, matBase));
  railFront.position.set(0, L.railY, L.hoopHalfZ);
  rackGroup.add(railFront);

  const railRear = markNamedPart(makeMesh('base_rail_rear', railGeo, matBase));
  railRear.position.set(0, L.railY, -L.hoopHalfZ);
  rackGroup.add(railRear);
  railGeo.dispose();

  const endcapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.railH + 0.008 * S, L.railD + 0.012 * S, 0.007 * S, 1, 2.8));
  const stripGeo = makeRoundedBox(0.012 * S, L.railH * 0.52, L.railD * 0.72, 0.003 * S, 1, 2.4);
  for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
    for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`rail_endcap_${sxTag}_${szTag}`, endcapGeo, matBase);
      cap.position.set(sx * (L.totalW * 0.5 + 0.008 * S), L.railY + 0.004 * S, sz * L.hoopHalfZ);
      rackGroup.add(cap);

      const strip = makeMesh(`rail_reflector_${sxTag}_${szTag}`, stripGeo, matAccent, false);
      strip.position.set(sx * (L.totalW * 0.5 + 0.025 * S), L.railY + 0.005 * S, sz * L.hoopHalfZ);
      rackGroup.add(strip);
    }
  }
  endcapGeo.dispose();
  stripGeo.dispose();

  const archLegTopY = L.railTopY + L.hoopH - L.rArch;
  const hoopPts = [
    [0, L.railTopY - 0.016 * S, -L.hoopHalfZ],
    [0, L.railTopY + (archLegTopY - L.railTopY) * 0.5, -L.hoopHalfZ],
    [0, archLegTopY, -L.hoopHalfZ]
  ];
  const archSteps = 8;
  for (let a = 1; a < archSteps; a++) {
    const theta = Math.PI - (a / archSteps) * Math.PI;
    hoopPts.push([0, archLegTopY + Math.sin(theta) * L.rArch, Math.cos(theta) * L.rArch]);
  }
  hoopPts.push(
    [0, archLegTopY, L.hoopHalfZ],
    [0, L.railTopY + (archLegTopY - L.railTopY) * 0.5, L.hoopHalfZ],
    [0, L.railTopY - 0.016 * S, L.hoopHalfZ]
  );
  const hoopGeo = makeTaperedTube(hoopPts, L.rTube, 20, 10, { profile: 'round', capEnds: true });

  const bumperPts = [];
  for (let b = 0; b <= 6; b++) {
    const theta = Math.PI * 0.78 - (b / 6) * (Math.PI * 0.56);
    bumperPts.push([0, archLegTopY + Math.sin(theta) * L.rArch, Math.cos(theta) * L.rArch]);
  }
  const bumperGeo = makeTaperedTube(bumperPts, L.rTube + 0.0065 * S, 10, 10, { profile: 'round', capEnds: true });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.016 * S, 0.102 * S, 0.005 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 6);
  const bandGeo = new THREE.TorusGeometry(L.rTube + 0.003 * S, 0.0055 * S, 8, 12);
  bandGeo.rotateX(Math.PI / 2);

  const hoopXs = [];
  for (let i = 0; i < L.hoopCount; i++) {
    const t = L.hoopCount > 1 ? i / (L.hoopCount - 1) : 0.5;
    const hx = L.hoopStartX + t * (L.hoopEndX - L.hoopStartX);
    hoopXs.push(hx);
    const idx = i + 1;

    const hoop = markNamedPart(makeMesh(`cycle_hoop_${idx}`, hoopGeo, matSteel));
    hoop.position.set(hx, 0, 0);
    rackGroup.add(hoop);

    const bumper = makeMesh(`hoop_bumper_${idx}`, bumperGeo, matRubber);
    bumper.position.set(hx, 0, 0);
    rackGroup.add(bumper);

    const barY = L.railTopY + L.hoopH * 0.34;
    makeStrutBetween(`hoop_crossbar_${idx}`, [hx, barY, -L.hoopHalfZ], [hx, barY, L.hoopHalfZ], L.rTube * 0.62, matBase, {
      embed: 0.012 * S,
      radialSeg: 8,
      parent: rackGroup
    });

    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const flange = makeMesh(`hoop_flange_${idx}_${szTag}`, flangeGeo, matBase);
      flange.position.set(hx, L.railTopY + 0.004 * S, sz * L.hoopHalfZ);
      rackGroup.add(flange);

      for (const [bxTag, bxOff] of [['l', 0.032 * S], ['r', -0.032 * S]]) {
        const bolt = makeMesh(`hoop_bolt_${idx}_${szTag}_${bxTag}`, boltGeo, matHardware);
        bolt.position.set(hx + bxOff, L.railTopY + 0.015 * S, sz * (L.hoopHalfZ + 0.032 * S));
        rackGroup.add(bolt);
      }

      const band = makeMesh(`hoop_band_${idx}_${szTag}`, bandGeo, matAccent, false);
      band.position.set(hx, archLegTopY - 0.055 * S, sz * L.hoopHalfZ);
      rackGroup.add(band);
    }

    addSocket(`slot_${idx}`, animGroup, [hx, L.railTopY, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  hoopGeo.dispose();
  bumperGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();
  bandGeo.dispose();

  const crossTieLen = L.hoopSpanZ - L.railD + 0.018 * S;
  const crossTieH = L.railH - 0.008 * S;
  const crossTieGeo = makeRoundedBox(0.044 * S, crossTieH, crossTieLen, 0.005 * S, 1, 2.6);
  const chockPts = [
    [-0.048 * S, L.railTopY - 0.014 * S, -0.10 * S],
    [-0.044 * S, L.railTopY + 0.085 * S, -0.06 * S],
    [-0.036 * S, L.railTopY + 0.14 * S, 0.0],
    [0.036 * S, L.railTopY + 0.14 * S, 0.0],
    [0.044 * S, L.railTopY + 0.085 * S, 0.06 * S],
    [0.048 * S, L.railTopY - 0.014 * S, 0.10 * S]
  ];
  const chockGeo = makeTaperedTube(chockPts, 0.011 * S, 12, 8, { profile: 'round', capEnds: true });

  for (let i = 0; i < hoopXs.length - 1; i++) {
    const midX = (hoopXs[i] + hoopXs[i + 1]) * 0.5;
    const tie = makeMesh(`base_cross_tie_${i + 1}`, crossTieGeo, matBase);
    tie.position.set(midX, L.railY - 0.002 * S, 0);
    rackGroup.add(tie);

    const chock = makeMesh(`wheel_chock_${i + 1}`, chockGeo, matSteel);
    chock.position.set(midX, 0, 0);
    rackGroup.add(chock);
  }
  crossTieGeo.dispose();
  chockGeo.dispose();

  if (L.hasSignPost) {
    const signGroup = makeGroup('cycle_signpost_assembly');
    animGroup.add(signGroup);

    const postProfile = [
      [0, -0.015 * S],
      [L.rPost * 1.95, -0.015 * S],
      [L.rPost * 1.95, 0.025 * S],
      [L.rPost * 1.45, 0.095 * S],
      [L.rPost, 0.14 * S],
      [L.rPost, L.signPostH],
      [0, L.signPostH]
    ];
    const postGeo = makeLatheProfile(postProfile, 14);
    const postMesh = markNamedPart(makeMesh('sign_post', postGeo, matSteel));
    postMesh.position.set(L.signX, L.railTopY, L.signZ);
    signGroup.add(postMesh);
    postGeo.dispose();

    const collarGeo = new THREE.TorusGeometry(L.rPost + 0.006 * S, 0.008 * S, 8, 14);
    collarGeo.rotateX(Math.PI / 2);
    const postBand = makeMesh('sign_post_accent_collar', collarGeo, matAccent, false);
    postBand.position.set(L.signX, L.railTopY + L.signPostH * 0.48, L.signZ);
    signGroup.add(postBand);
    collarGeo.dispose();

    const signBoardX = L.signX;
    const signBoardZ = L.signZ + L.rPost + L.signD * 0.5 + 0.016 * S;
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.016 * S, 2, smoothVal));
    const boardMesh = markNamedPart(makeMesh('sign_board_frame', boardGeo, matBase));
    boardMesh.position.set(signBoardX, L.signCenterY, signBoardZ);
    signGroup.add(boardMesh);
    boardGeo.dispose();

    for (const [cTag, cyOff] of [['top', 0.11 * S], ['bot', -0.11 * S]]) {
      makeStrutBetween(
        `sign_clamp_${cTag}`,
        [L.signX, L.signCenterY + cyOff, L.signZ],
        [signBoardX, L.signCenterY + cyOff, signBoardZ],
        0.014 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 8, parent: signGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_cycle_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);

      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 124px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('P', w * 0.5, h * 0.28, w - 96);

      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.64, 44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.66, h * 0.64, 44, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.34, h * 0.64);
      ctx2d.lineTo(w * 0.48, h * 0.50);
      ctx2d.lineTo(w * 0.62, h * 0.50);
      ctx2d.lineTo(w * 0.66, h * 0.64);
      ctx2d.moveTo(w * 0.48, h * 0.50);
      ctx2d.lineTo(w * 0.52, h * 0.64);
      ctx2d.lineTo(w * 0.34, h * 0.64);
      ctx2d.moveTo(w * 0.44, h * 0.45);
      ctx2d.lineTo(w * 0.52, h * 0.45);
      ctx2d.moveTo(w * 0.60, h * 0.44);
      ctx2d.lineTo(w * 0.66, h * 0.44);
      ctx2d.stroke();

      ctx2d.fillStyle = '#E8F2FF';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.fillText('CYCLE RACK', w * 0.5, h * 0.85, w - 84);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.12 });

    mountSurfaceDecal('sign_decal_front', boardMesh, matSignDecal, [L.signW * 0.86, L.signH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });
    mountSurfaceDecal('sign_decal_back', boardMesh, matSignDecal, [L.signW * 0.86, L.signH * 0.88], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });

    const beaconBaseGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rBeacon * 1.15, -0.012 * S],
      [L.rBeacon * 1.15, 0.024 * S],
      [L.rBeacon * 0.96, 0.036 * S],
      [0, 0.036 * S]
    ], 14);
    const beaconBase = makeMesh('beacon_housing', beaconBaseGeo, matBase);
    beaconBase.position.set(L.signX, L.signPostTopY, L.signZ);
    signGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0.030 * S],
      [L.rBeacon * 0.72, 0.030 * S],
      [L.rBeacon * 0.72, 0.088 * S],
      [0, 0.088 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matLed, false));
    beaconCore.position.set(L.signX, L.signPostTopY, L.signZ);
    signGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0.028 * S],
      [L.rBeacon * 0.94, 0.028 * S],
      [L.rBeacon * 0.94, 0.094 * S],
      [0, 0.094 * S]
    ], 14);
    const beaconLens = makeMesh('beacon_lens', beaconLensGeo, matGlass, false);
    beaconLens.position.set(L.signX, L.signPostTopY, L.signZ);
    signGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const solarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBeacon * 2.5, 0.018 * S, L.rBeacon * 2.5, 0.005 * S, 1, 2.6));
    const solarCap = makeMesh('beacon_solar_cap', solarCapGeo, matBase);
    solarCap.position.set(L.signX, L.signPostTopY + 0.102 * S, L.signZ);
    signGroup.add(solarCap);
    solarCapGeo.dispose();

    const lockRing = makeMesh('sign_post_lock_ring', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12), matHardware);
    lockRing.position.set(L.signX + L.rPost + 0.018 * S, L.railTopY + 0.54 * S, L.signZ);
    signGroup.add(lockRing);

    addSocket('top_stack', animGroup, [L.signX, L.signPostTopY + 0.112 * S, L.signZ], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
    addAutoCollider(signGroup, {
      name: 'col_sign_post',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    addSocket('top_stack', animGroup, [0, L.railTopY + L.hoopH, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addSocket('front_entry', animGroup, [0, 0, L.hoopHalfZ + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(rackGroup, {
    name: 'col_rack_body',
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