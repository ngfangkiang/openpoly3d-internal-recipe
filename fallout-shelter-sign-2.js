// Asset: fallout_shelter_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding civil-defense Fallout Shelter sign on concrete plinth with optional arrow & beacon.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'fallout_shelter_sign',
  name: 'Fallout Shelter Sign',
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
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['fallout', 'shelter', 'sign', 'civil_defense', 'bunker', 'hazard', 'post_apocalyptic', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level marker in front of sign plinth for wayfinding props or debris scatter',
    top_stack: 'Top mount on post cap or beacon hood for status VFX or perched small props',
    wall_mount: 'Side post clamp point for hanging lanterns, flyers, or utility boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civil_yellow',
      options: ['civil_yellow', 'bunker_olive', 'rusted_wasteland']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 3.20,
      step: 0.05
    },
    hasDirectionalArrow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLight: {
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
      label: 'Civil Defense Standard',
      values: {
        colorway: 'civil_yellow',
        accentColor: '',
        postHeight: 2.55,
        hasDirectionalArrow: true,
        hasBeaconLight: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Bunker Post',
      values: {
        colorway: 'bunker_olive',
        accentColor: '',
        postHeight: 2.20,
        hasDirectionalArrow: false,
        hasBeaconLight: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Tall Sector Pylon',
      values: {
        colorway: 'civil_yellow',
        accentColor: '',
        postHeight: 3.15,
        hasDirectionalArrow: true,
        hasBeaconLight: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Alert Beacon',
      values: {
        colorway: 'bunker_olive',
        accentColor: '#FF9E2C',
        postHeight: 2.65,
        hasDirectionalArrow: true,
        hasBeaconLight: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wasteland Waypoint',
      values: {
        colorway: 'rusted_wasteland',
        accentColor: '#FF4D3B',
        postHeight: 2.40,
        hasDirectionalArrow: true,
        hasBeaconLight: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'bunker_blast_door',
    'civil_defense_siren_pole',
    'concrete_jersey_barrier',
    'emergency_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civil_yellow', 'bunker_olive', 'rusted_wasteland'], 'civil_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.20, 2.55);
  const hasDirectionalArrow = options.hasDirectionalArrow !== undefined ? Boolean(options.hasDirectionalArrow) : true;
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasDirectionalArrow, hasBeaconLight, nightMode, scale: scaleVal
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
    civil_yellow: {
      enamel: '#23262B',
      trim: '#F2C12E',
      steel: '#A7B3BE',
      iron: '#3B424C',
      concrete: '#8A8F96',
      beacon: '#FF9E2C',
      decalBg: '#1D2025',
      decalInk: '#F6C62E',
      decalRust: 'rgba(130, 82, 42, 0.16)'
    },
    bunker_olive: {
      enamel: '#242B24',
      trim: '#D9B43A',
      steel: '#8D9894',
      iron: '#353D3A',
      concrete: '#7F8680',
      beacon: '#FFB02E',
      decalBg: '#1C221D',
      decalInk: '#E8BE3B',
      decalRust: 'rgba(98, 76, 44, 0.18)'
    },
    rusted_wasteland: {
      enamel: '#2D2522',
      trim: '#D49A2A',
      steel: '#8A7B70',
      iron: '#4A3932',
      concrete: '#827B72',
      beacon: '#FF5238',
      decalBg: '#261F1C',
      decalInk: '#E3A932',
      decalRust: 'rgba(148, 72, 34, 0.34)'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.civil_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const S = scaleVal;
  const plinthW = 0.56 * S;
  const plinthD = 0.56 * S;
  const plinthBaseH = 0.16 * S;
  const plinthCapH = 0.08 * S;
  const plinthTopY = plinthBaseH + plinthCapH - 0.008 * S;
  const flangeW = 0.25 * S;
  const flangeH = 0.028 * S;
  const postW = 0.086 * S;
  const postD = 0.086 * S;
  const postTopY = postHeight * S;
  const signW = 0.56 * S;
  const signH = 0.78 * S;
  const signBackD = 0.024 * S;
  const signPlateD = 0.020 * S;
  const signCenterY = postTopY - 0.50 * S;
  const signBackZ = postD * 0.5 + 0.028 * S + signBackD * 0.5;
  const signPlateZ = signBackZ + signBackD * 0.5 + signPlateD * 0.5 - 0.006 * S;
  const arrowW = 0.58 * S;
  const arrowH = 0.20 * S;
  const arrowD = 0.022 * S;
  const arrowCenterY = signCenterY - signH * 0.5 - 0.18 * S;
  const arrowZ = signBackZ + 0.004 * S;
  const beaconBaseY = postTopY + 0.022 * S;
  const rBeaconBase = 0.078 * S;
  const rBeaconDome = 0.064 * S;
  const beaconTotalH = 0.28 * S;
  const topSocketY = hasBeaconLight ? beaconBaseY + beaconTotalH : postTopY + 0.036 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthBaseH, plinthCapH, plinthTopY,
    flangeW, flangeH, postW, postD, postTopY,
    signW, signH, signBackD, signPlateD, signCenterY, signBackZ, signPlateZ,
    arrowW, arrowH, arrowD, arrowCenterY, arrowZ,
    beaconBaseY, rBeaconBase, rBeaconDome, beaconTotalH, topSocketY
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matEnamel = makeMat('mat_sign_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.14,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFF4D6', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('FALLOUT', w * 0.5, 92, w - 104);

    const cx = w * 0.5;
    const cy = h * 0.50;
    const rOuter = 122;

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalInk;
    const triAngles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
    for (const baseAng of triAngles) {
      const a0 = baseAng - 0.44;
      const a1 = baseAng + 0.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(baseAng) * 10, cy + Math.sin(baseAng) * 10);
      ctx2d.lineTo(cx + Math.cos(a0) * (rOuter - 18), cy + Math.sin(a0) * (rOuter - 18));
      ctx2d.lineTo(cx + Math.cos(a1) * (rOuter - 18), cy + Math.sin(a1) * (rOuter - 18));
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.decalBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('SHELTER', w * 0.5, h - 104, w - 104);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAPACITY 250 · SECTOR 04', w * 0.5, h - 54, w - 104);

    ctx2d.fillStyle = pal.decalRust;
    for (let i = 0; i < 18; i++) {
      const rx = ((i * 73) % (w - 60)) + 30;
      const ry = ((i * 119) % (h - 60)) + 30;
      const rr = 6 + (i % 4) * 5;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, rr, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, roughness: 0.36, metalness: 0.14,
    emissive: pal.decalInk, emissiveIntensity: nightMode ? 0.16 : 0.0,
    dayEmissive: pal.decalInk, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.decalInk, nightEmissiveIntensity: 0.16
  });

  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333940';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8CFD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#DCE2E8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CIVIL DEFENSE', w * 0.5, 42, w - 36);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('UNIT CD-04 · 1962', w * 0.5, 76, w - 36);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('PROPERTY OF PUBLIC SAFETY', w * 0.5, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.18 });

  const matArrowDecal = makeCanvasDecal('mat_sign_arrow_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('ENTRANCE', w * 0.46, h * 0.52, w * 0.72);
  }, {
    width: 512, height: 160, roughness: 0.38, metalness: 0.12,
    emissive: pal.decalInk, emissiveIntensity: nightMode ? 0.14 : 0.0,
    dayEmissive: pal.decalInk, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.decalInk, nightEmissiveIntensity: 0.14
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civil_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_enamel) matByName.mat_sign_enamel.color.set(p.enamel);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_sign_front_decal) {
      setDayEmissive(matByName.mat_sign_front_decal, p.decalInk, 0.0);
      setNightEmissive(matByName.mat_sign_front_decal, p.decalInk, 0.16);
    }
    if (matByName.mat_sign_arrow_decal) {
      setDayEmissive(matByName.mat_sign_arrow_decal, p.decalInk, 0.0);
      setNightEmissive(matByName.mat_sign_arrow_decal, p.decalInk, 0.14);
    }
  });

  // 1. Concrete Plinth Base, Stepped Cap & Curb Bumpers
  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.024 * S, 2, smooth, 0.94);
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matConcrete));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = makeRoundedBox(L.plinthW - 0.06 * S, L.plinthCapH, L.plinthD - 0.06 * S, 0.018 * S, 2, smooth, 0.92);
  const plinthCap = markNamedPart(makeMesh('plinth_cap', plinthCapGeo, matConcrete));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.044 * S, 0.036 * S, 0.010 * S, 1, 2.8));
  for (const [bTag, sz] of [['f', 1], ['b', -1]]) {
    const bumper = makeMesh(`hazard_bumper_${bTag}`, bumperGeo, matTrim);
    bumper.position.set(0, L.plinthBaseH * 0.56, sz * (L.plinthD * 0.5 - 0.006 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // 2. Heavy Steel Anchor Flange, Bolts & Gussets
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeW, 0.010 * S, 2, 2.8));
  const anchorFlange = markNamedPart(makeMesh('anchor_flange', flangeGeo, matIron));
  anchorFlange.position.set(0, L.plinthTopY + L.flangeH * 0.5 - 0.006 * S, 0);
  animGroup.add(anchorFlange);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 6));
  const boltOff = L.flangeW * 0.34;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * boltOff, L.plinthTopY + L.flangeH + 0.004 * S, sz * boltOff);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const gussetPts = [[0, 0], [0.088 * S, 0], [0, 0.14 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
    const gusset = makeMesh(`base_gusset_${gTag}`, gussetGeo, matIron);
    gusset.position.set(sx * (L.postW * 0.5 - 0.008 * S), L.plinthTopY + L.flangeH - 0.010 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 3. Main Galvanized Steel Post, Collars & Top Cap
  const postLen = L.postTopY - (L.plinthTopY - 0.02 * S);
  const postGeo = makeRoundedBox(L.postW, postLen, L.postD, 0.014 * S, 2, 2.5);
  const signPost = markNamedPart(makeMesh('sign_post', postGeo, matSteel));
  signPost.position.set(0, L.plinthTopY - 0.02 * S + postLen * 0.5, 0);
  animGroup.add(signPost);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.036 * S, L.postD + 0.026 * S, 0.008 * S, 1, 2.8));
  for (const [cIdx, cy] of [[1, L.plinthTopY + 0.42 * S], [2, L.signCenterY - L.signH * 0.5 - 0.04 * S]]) {
    const collar = makeMesh(`post_collar_${cIdx}`, collarGeo, matIron);
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.036 * S, L.postD + 0.032 * S, 0.010 * S, 2, 2.6, 0.88));
  const postCap = markNamedPart(makeMesh('post_cap', postCapGeo, matIron));
  postCap.position.set(0, L.postTopY + 0.010 * S, 0);
  animGroup.add(postCap);
  postCapGeo.dispose();

  // 4. Primary Fallout Shelter Sign Assembly (Backing Frame + Enamel Face + Rear Clamps + Decals)
  const backingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.036 * S, L.signH + 0.036 * S, L.signBackD, 0.016 * S, 2, smooth));
  const mainSignBacking = markNamedPart(makeMesh('main_sign_backing', backingGeo, matIron));
  mainSignBacking.position.set(0, L.signCenterY, L.signBackZ);
  animGroup.add(mainSignBacking);
  backingGeo.dispose();

  const plateGeo = makeRoundedBox(L.signW, L.signH, L.signPlateD, 0.010 * S, 2, 2.5);
  const mainSignPlate = markNamedPart(makeMesh('main_sign_plate', plateGeo, matEnamel));
  mainSignPlate.position.set(0, L.signCenterY, L.signPlateZ);
  animGroup.add(mainSignPlate);
  plateGeo.dispose();

  mountSurfaceDecal('main_sign_front_decal', mainSignPlate, matFrontDecal, [L.signW * 0.93, L.signH * 0.93], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  mountSurfaceDecal('main_sign_back_decal', mainSignBacking, matBackDecal, [L.signW * 0.44, L.signH * 0.16], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.82, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.034 * S, 0.048 * S, L.postD + 0.034 * S, 0.010 * S, 1, 2.8));
  for (const [rTag, ryOff] of [['top', L.signH * 0.28], ['bot', -L.signH * 0.28]]) {
    const ry = L.signCenterY + ryOff;
    const rail = makeMesh(`rear_rail_${rTag}`, railGeo, matSteel);
    rail.position.set(0, ry, L.postD * 0.5 + 0.016 * S);
    animGroup.add(rail);

    const clampMesh = makeMesh(`u_bolt_clamp_${rTag}`, clampGeo, matIron);
    clampMesh.position.set(0, ry, 0);
    animGroup.add(clampMesh);
  }
  railGeo.dispose();
  clampGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rivet = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.signW * 0.455), L.signCenterY + sy * (L.signH * 0.465), L.signPlateZ + L.signPlateD * 0.5 + 0.003 * S);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 5. Optional Lower Directional Arrow Placard
  if (hasDirectionalArrow) {
    const hw = L.arrowW * 0.5;
    const hh = L.arrowH * 0.5;
    const arrowPts = [
      [-hw, hh],
      [hw - 0.12 * S, hh],
      [hw, 0],
      [hw - 0.12 * S, -hh],
      [-hw, -hh]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.arrowD, 0.006 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const arrowSign = markNamedPart(makeMesh('directional_arrow_sign', arrowGeo, matEnamel));
    arrowSign.position.set(0.03 * S, L.arrowCenterY, L.arrowZ);
    animGroup.add(arrowSign);
    arrowGeo.dispose();

    mountSurfaceDecal('arrow_sign_front_decal', arrowSign, matArrowDecal, [L.arrowW * 0.72, L.arrowH * 0.76], {
      face: '+z',
      offsetUV: [-0.045 * S, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const arrowClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.056 * S, L.postD + 0.058 * S, 0.010 * S, 1, 2.8));
    const arrowClamp = makeMesh('arrow_mount_clamp', arrowClampGeo, matIron);
    arrowClamp.position.set(0, L.arrowCenterY, 0.012 * S);
    animGroup.add(arrowClamp);
    arrowClampGeo.dispose();
  }

  // 6. Optional Emergency Beacon Light + Asymmetric Side Junction Box & Conduit
  const signAssemblyNodes = [signPost, mainSignBacking, mainSignPlate];
  if (hasBeaconLight) {
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.072 * S, 0.012 * S, 2, 2.6));
    const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matIron));
    jBox.position.set(-(L.postW * 0.5 + 0.036 * S), L.plinthTopY + 1.12 * S, 0);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const conduitPts = [
      [-(L.postW * 0.5 + 0.036 * S), L.plinthTopY + 1.18 * S, 0],
      [-(L.postW * 0.5 + 0.036 * S), L.postTopY - 0.10 * S, 0],
      [-(L.postW * 0.5 + 0.012 * S), L.postTopY + 0.015 * S, 0],
      [0, L.beaconBaseY + 0.025 * S, 0]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.013 * S, 16, 8);
    const conduitPipe = makeMesh('beacon_conduit_pipe', conduitGeo, matSteel);
    animGroup.add(conduitPipe);
    conduitGeo.dispose();

    const beaconPedPts = [
      [0, 0],
      [L.rBeaconBase, 0],
      [L.rBeaconBase, 0.032 * S],
      [L.rBeaconBase * 0.88, 0.060 * S],
      [L.rBeaconDome * 1.06, 0.072 * S],
      [0, 0.072 * S]
    ];
    const beaconPedGeo = bakeConvexEdgeHighlight(makeLatheProfile(beaconPedPts, 16));
    const beaconPed = markNamedPart(makeMesh('beacon_pedestal', beaconPedGeo, matIron));
    beaconPed.position.set(0, L.beaconBaseY - 0.012 * S, 0);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconBaseY + 0.060 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const corePts = [
      [0, 0],
      [L.rBeaconDome * 0.62, 0.008 * S],
      [L.rBeaconDome * 0.68, 0.055 * S],
      [L.rBeaconDome * 0.56, 0.115 * S],
      [L.rBeaconDome * 0.28, 0.145 * S],
      [0, 0.152 * S]
    ];
    const coreGeo = makeLatheProfile(corePts, 12);
    const beaconCore = markNamedPart(makeMesh('beacon_fresnel_core', coreGeo, matBeaconCore, false));
    corePivot.add(beaconCore);
    coreGeo.dispose();

    const domePts = [
      [0, 0],
      [L.rBeaconDome, 0.004 * S],
      [L.rBeaconDome, 0.105 * S],
      [L.rBeaconDome * 0.84, 0.155 * S],
      [L.rBeaconDome * 0.46, 0.184 * S],
      [0, 0.192 * S]
    ];
    const domeGeo = makeLatheProfile(domePts, 18);
    const beaconDome = markNamedPart(makeMesh('beacon_glass_dome', domeGeo, matBeaconGlass, false));
    beaconDome.position.set(0, L.beaconBaseY + 0.056 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const hoodPts = [
      [0, 0],
      [L.rBeaconDome * 1.18, 0],
      [L.rBeaconDome * 1.04, 0.022 * S],
      [L.rBeaconDome * 0.55, 0.036 * S],
      [0, 0.040 * S]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodPts, 16));
    const beaconHood = makeMesh('beacon_rain_hood', hoodGeo, matTrim);
    beaconHood.position.set(0, L.beaconBaseY + 0.236 * S, 0);
    animGroup.add(beaconHood);
    hoodGeo.dispose();

    const rCage = L.rBeaconDome + 0.011 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang) * rCage;
      const cz = Math.sin(ang) * rCage;
      makeStrutBetween(
        `beacon_cage_rib_${i + 1}`,
        [cx, L.beaconBaseY + 0.052 * S, cz],
        [cx * 0.92, L.beaconBaseY + 0.244 * S, cz * 0.92],
        0.007 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const cageRingGeo = new THREE.TorusGeometry(rCage, 0.0065 * S, 6, 18);
    const cageRing = makeMesh('beacon_cage_ring', cageRingGeo, matIron);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.beaconBaseY + 0.148 * S, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    signAssemblyNodes.push(beaconPed, beaconHood);
  }

  // 7. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.postW * 0.5 + 0.012 * S, L.plinthTopY + 1.15 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBase, plinthCap], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signAssemblyNodes, {
    name: 'col_sign_assembly',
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