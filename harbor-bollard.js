// Asset: harbor_bollard | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized maritime harbor mooring bollard on weathered timber pier plinth
// with cast-iron octagonal flange, twin horns, gusset ribs, coiled hemp rope, and caged beacon cap.

export const meta = {
  id: 'harbor_bollard',
  name: 'Harbor Mooring Bollard',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mooring_anchor', 'harbor_beacon', 'customizable_colorway'],
  sceneTags: ['harbor', 'dock', 'pier', 'bollard', 'maritime', 'nautical', 'fishing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the bollard or beacon cap for seagulls, lanterns, or small harbor props',
    slot_1: 'Front-side mooring ring anchor for attaching dock ropes, chains, or buoy tethers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron_harbor',
      options: ['cast_iron_harbor', 'maritime_yellow', 'weathered_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bollardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    hasMooringRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLamp: {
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
      label: 'Harbor Beacon Bollard',
      values: { colorway: 'cast_iron_harbor', accentColor: '', bollardHeight: 0.80, hasMooringRope: true, hasBeaconLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dock Post',
      values: { colorway: 'weathered_bronze', accentColor: '', bollardHeight: 0.60, hasMooringRope: false, hasBeaconLamp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Pier Bollard',
      values: { colorway: 'maritime_yellow', accentColor: '', bollardHeight: 1.05, hasMooringRope: true, hasBeaconLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Harbor Beacon',
      values: { colorway: 'cast_iron_harbor', accentColor: '#FF9E2C', bollardHeight: 0.85, hasMooringRope: true, hasBeaconLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Roped Bollard',
      values: { colorway: 'weathered_bronze', accentColor: '#00E5FF', bollardHeight: 0.75, hasMooringRope: true, hasBeaconLamp: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_pier_lantern',
    'harbor_life_buoy_stand',
    'cozy_fishing_tackle_box',
    'weathered_dock_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron_harbor', 'maritime_yellow', 'weathered_bronze'], 'cast_iron_harbor');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bollardHeight = clamp(options.bollardHeight, 0.58, 1.05, 0.80);
  const hasMooringRope = options.hasMooringRope !== undefined ? Boolean(options.hasMooringRope) : true;
  const hasBeaconLamp = options.hasBeaconLamp !== undefined ? Boolean(options.hasBeaconLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bollardHeight, hasMooringRope, hasBeaconLamp, nightMode, scale: scaleVal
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
    cast_iron_harbor: { iron: '#3A424D', trim: '#D6453D', brass: '#D4A24C', wood: '#8C623D', rope: '#D9C08C', glow: '#FF9E2C' },
    maritime_yellow:  { iron: '#D99B26', trim: '#2E343E', brass: '#B8C4D0', wood: '#7D5838', rope: '#E2CE9E', glow: '#00E5FF' },
    weathered_bronze: { iron: '#5B4A3E', trim: '#3D7A6E', brass: '#C99646', wood: '#6E4B2E', rope: '#CBB17D', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron_harbor;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankW = 0.88 * S;
  const plankD = 0.84 * S;
  const plankH = 0.082 * S;
  const flangeH = 0.056 * S;
  const rFlange = 0.285 * S;
  const postH = bollardHeight * S;
  const postBaseY = plankH + flangeH - 0.010 * S;
  const rBase = 0.195 * S;
  const rWaist = 0.132 * S;
  const rCrown = 0.215 * S;
  const rHorn = 0.052 * S;
  const hornLen = 0.145 * S;
  const rRope = 0.024 * S;
  const rBolt = 0.022 * S;
  const rBeacon = 0.088 * S;
  const beaconH = 0.185 * S;
  const crownTopY = postBaseY + postH;
  const L = strictLayout({
    S, plankW, plankD, plankH, flangeH, rFlange,
    postH, postBaseY, rBase, rWaist, rCrown, rHorn, hornLen,
    rRope, rBolt, rBeacon, beaconH, crownTopY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const matIron = makeMat('mat_bollard_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bollard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.12, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bollard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matWood = makeMat('mat_pier_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_mooring_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_bollard_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron_harbor;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bollard_iron) matByName.mat_bollard_iron.color.set(p.iron);
    if (matByName.mat_bollard_trim) matByName.mat_bollard_trim.color.set(p.trim);
    if (matByName.mat_bollard_brass) matByName.mat_bollard_brass.color.set(p.brass);
    if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
    if (matByName.mat_mooring_rope) matByName.mat_mooring_rope.color.set(p.rope);
    if (matByName.mat_bollard_beacon) {
      matByName.mat_bollard_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_bollard_beacon, gHex, 0.16);
      setNightEmissive(matByName.mat_bollard_beacon, gHex, 1.45);
    }
  });

  // 1. Weathered timber pier plinth (3 individual planks + 2 iron binding straps)
  const plankCount = 3;
  const singlePlankD = (L.plankD - 0.024 * S) / plankCount;
  const plankMeshes = [];
  for (let i = 0; i < plankCount; i++) {
    const zPos = (i - 1) * (singlePlankD + 0.012 * S);
    const wVar = L.plankW + (rand() - 0.5) * 0.028 * S;
    const pGeo = makeRoundedBox(wVar, L.plankH, singlePlankD, 0.014 * S, 2, smooth);
    const pMesh = markNamedPart(makeMesh(`dock_plank_${i + 1}`, pGeo, matWood));
    pMesh.position.set((rand() - 0.5) * 0.012 * S, L.plankH * 0.5, zPos);
    pMesh.rotation.y = (rand() - 0.5) * 0.024;
    animGroup.add(pMesh);
    plankMeshes.push(pMesh);
    pGeo.dispose();
  }

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, L.plankD - 0.05 * S, 0.005 * S, 1, 2.8));
  for (const [sIdx, sx] of [[1, -L.plankW * 0.39], [2, L.plankW * 0.39]]) {
    const strap = makeMesh(`dock_iron_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(sx, L.plankH + 0.003 * S, 0);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // 2. Heavy octagonal cast-iron mounting flange + stepped collar
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rFlange, Math.sin(a) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.flangeH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 2, bevelSegments: 2
  }));
  const flangeMesh = markNamedPart(makeMesh('bollard_flange', flangeGeo, matIron));
  flangeMesh.position.set(0, L.plankH + L.flangeH * 0.5 - 0.006 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rBase + 0.036 * S, 0],
    [L.rBase + 0.032 * S, 0.024 * S],
    [L.rBase + 0.012 * S, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(20, 12), null, 35);
  const collarMesh = makeMesh('bollard_flange_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.plankH + L.flangeH - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 6 chunky brass hex anchor bolts with washers
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.42, L.rBolt * 1.48, 0.010 * S, 8);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6));
  const rBoltRing = L.rFlange * 0.80;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const bx = Math.cos(ang) * rBoltRing;
    const bz = Math.sin(ang) * rBoltRing;
    const washer = makeMesh(`bollard_washer_${i + 1}`, washerGeo, matIron);
    washer.position.set(bx, L.plankH + L.flangeH - 0.002 * S, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`bollard_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(bx, L.plankH + L.flangeH + 0.012 * S, bz);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  washerGeo.dispose();
  boltGeo.dispose();

  // 3. Sculpted flared-crown cast-iron mooring post (watertight LatheProfile)
  const postProfile = [
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.96, L.postH * 0.09],
    [L.rWaist * 1.12, L.postH * 0.22],
    [L.rWaist, L.postH * 0.44],
    [L.rWaist * 1.04, L.postH * 0.66],
    [L.rCrown * 0.86, L.postH * 0.77],
    [L.rCrown, L.postH * 0.84],
    [L.rCrown * 1.02, L.postH * 0.91],
    [L.rCrown * 0.88, L.postH * 0.96],
    [L.rCrown * 0.62, L.postH * 0.995],
    [0, L.postH]
  ];
  const postGeo = makeLatheProfile(postProfile, lodSeg(24, 14), null, 38);
  const postMesh = markNamedPart(makeMesh('bollard_post', postGeo, matIron));
  postMesh.position.set(0, L.postBaseY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  // Painted maritime safety collar band on upper neck
  const bandH = L.postH * 0.11;
  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rWaist * 1.11, 0],
    [L.rWaist * 1.13, bandH * 0.5],
    [L.rWaist * 1.16, bandH],
    [0, bandH]
  ], lodSeg(22, 12), null, 35);
  const bandMesh = markNamedPart(makeMesh('bollard_safety_band', bandGeo, matTrim));
  bandMesh.position.set(0, L.postBaseY + L.postH * 0.60, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  // 4 sculpted cast-iron gusset ribs bridging flange to lower barrel
  const ribPts = [
    [0, 0],
    [0.088 * S, 0],
    [0.084 * S, 0.032 * S],
    [0.032 * S, 0.145 * S],
    [0, 0.175 * S]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.032 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = makeMesh(`bollard_rib_${i + 1}`, ribGeo, matIron);
    const rAnchor = L.rWaist * 1.08;
    rib.position.set(Math.sin(ang) * rAnchor, L.postBaseY + 0.012 * S, Math.cos(ang) * rAnchor);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // Twin horizontal mooring horns/ears embedded deep into crown
  const hornGeo = makeLatheProfile([
    [0, 0],
    [L.rHorn * 1.18, 0],
    [L.rHorn * 0.88, L.hornLen * 0.45],
    [L.rHorn * 1.08, L.hornLen * 0.84],
    [L.rHorn * 0.72, L.hornLen * 0.96],
    [0, L.hornLen]
  ], lodSeg(16, 10), null, 35);
  const hornY = L.postBaseY + L.postH * 0.86;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const horn = markNamedPart(makeMesh(`bollard_horn_${tag}`, hornGeo, matIron));
    horn.position.set(sx * (L.rCrown * 0.72), hornY, 0);
    horn.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(horn);
  }
  hornGeo.dispose();

  // Back-side forged lug & hanging brass mooring ring (4-view back_34 focal detail)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.062 * S, 0.012 * S, 1, 2.8));
  const lugY = L.postBaseY + L.postH * 0.46;
  const lugMesh = markNamedPart(makeMesh('bollard_rear_lug', lugGeo, matIron));
  lugMesh.position.set(0, lugY, -(L.rWaist + 0.018 * S));
  animGroup.add(lugMesh);
  lugGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.013 * S, 8, 16);
  const ringMesh = markNamedPart(makeMesh('bollard_mooring_ring', ringGeo, matBrass));
  ringMesh.position.set(0, lugY - 0.052 * S, -(L.rWaist + 0.044 * S));
  ringMesh.rotation.x = 0.22;
  animGroup.add(ringMesh);
  ringGeo.dispose();

  // Front berth plaque on timber pier edge + CanvasDecal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.074 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('bollard_berth_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plankH * 0.52, L.plankD * 0.5 + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matBerthDecal = makeCanvasDecal('mat_berth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04', w * 0.5, h * 0.54, w - 38);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('bollard_berth_decal', plaqueMesh, matBerthDecal, [0.21 * S, 0.058 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Structure #1: Coiled Hemp Mooring Rope (barrel wrap + asymmetric deck coil)
  if (hasMooringRope) {
    const wrapPts = [];
    const wrapTurns = 3.25;
    const wrapSamples = 42;
    const yStart = L.postBaseY + L.postH * 0.18;
    const yEnd = L.postBaseY + L.postH * 0.54;
    for (let i = 0; i <= wrapSamples; i++) {
      const t = i / wrapSamples;
      const ang = t * wrapTurns * Math.PI * 2 + 0.4;
      const y = yStart + (yEnd - yStart) * t;
      const rLocal = (L.rWaist * 1.03 + (1 - t) * 0.018 * S) + L.rRope * 0.78;
      wrapPts.push([Math.cos(ang) * rLocal, y, Math.sin(ang) * rLocal]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, L.rRope, lodSeg(48, 28), lodSeg(10, 8), { profile: 'round', capEnds: true });
    const wrapMesh = markNamedPart(makeMesh('mooring_rope_wrap', wrapGeo, matRope));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Draped tail + flat resting spiral coil on front-right of pier plinth
    const coilCenterX = 0.25 * S;
    const coilCenterZ = 0.22 * S;
    const coilY = L.plankH + L.rRope * 0.86;
    const tailPts = [
      wrapPts[0],
      [L.rBase * 0.85, L.postBaseY + 0.09 * S, L.rBase * 0.78],
      [coilCenterX - 0.06 * S, coilY + 0.025 * S, coilCenterZ - 0.04 * S]
    ];
    const spiralSamples = 28;
    for (let i = 0; i <= spiralSamples; i++) {
      const u = i / spiralSamples;
      const ang = u * 1.85 * Math.PI * 2 - 0.7;
      const rSp = (0.055 + u * 0.088) * S;
      tailPts.push([
        coilCenterX + Math.cos(ang) * rSp,
        coilY + (1 - u) * 0.008 * S,
        coilCenterZ + Math.sin(ang) * rSp
      ]);
    }
    const tailGeo = makeTaperedTube(tailPts, L.rRope * 0.96, lodSeg(40, 24), lodSeg(10, 8), { profile: 'round', capEnds: true });
    const tailMesh = markNamedPart(makeMesh('mooring_rope_deck_coil', tailGeo, matRope));
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // Whipped brass rope end collar
    const lastPt = tailPts[tailPts.length - 1];
    const prevPt = tailPts[tailPts.length - 2];
    const whipMesh = makeMesh('mooring_rope_whip', new THREE.CylinderGeometry(L.rRope * 1.08, L.rRope * 1.08, 0.036 * S, 10), matBrass);
    whipMesh.position.set(lastPt[0], lastPt[1], lastPt[2]);
    whipMesh.lookAt(prevPt[0], prevPt[1], prevPt[2]);
    whipMesh.rotateX(Math.PI * 0.5);
    animGroup.add(whipMesh);
  }

  // 5. Optional Structure #2: Caged Maritime Beacon Lamp vs Embossed Brass Medallion Cap
  let topSocketY = L.crownTopY;
  if (hasBeaconLamp) {
    const bBaseH = 0.034 * S;
    const bBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.24, 0],
      [L.rBeacon * 1.18, bBaseH * 0.65],
      [L.rBeacon * 1.02, bBaseH],
      [0, bBaseH]
    ], lodSeg(20, 12), null, 35);
    const bBase = markNamedPart(makeMesh('beacon_base', bBaseGeo, matBrass));
    bBase.position.set(0, L.crownTopY - 0.012 * S, 0);
    animGroup.add(bBase);
    bBaseGeo.dispose();

    const lensBaseY = L.crownTopY - 0.012 * S + bBaseH;
    const lensH = L.beaconH * 0.62;
    const coreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.62, 0],
      [L.rBeacon * 0.68, lensH * 0.45],
      [L.rBeacon * 0.54, lensH * 0.88],
      [0, lensH]
    ], lodSeg(16, 10), null, 40);
    const coreMesh = markNamedPart(makeMesh('beacon_lens_core', coreGeo, matBeacon, false));
    coreMesh.position.set(0, lensBaseY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.94, 0],
      [L.rBeacon * 0.98, lensH * 0.5],
      [L.rBeacon * 0.90, lensH],
      [0, lensH]
    ], lodSeg(20, 12), null, 45);
    const glassMesh = markNamedPart(makeMesh('beacon_glass_dome', glassGeo, matGlass, false));
    glassMesh.position.set(0, lensBaseY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const capY = lensBaseY + lensH - 0.006 * S;
    const capH = 0.048 * S;
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.28, 0],
      [L.rBeacon * 1.22, capH * 0.28],
      [L.rBeacon * 0.78, capH * 0.72],
      [L.rBeacon * 0.32, capH * 0.96],
      [0, capH]
    ], lodSeg(20, 12), null, 35);
    const capMesh = markNamedPart(makeMesh('beacon_cap', capGeo, matBrass));
    capMesh.position.set(0, capY, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 4 protective brass cage struts bridging beacon base to cap
    const rCage = L.rBeacon * 1.08;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `beacon_cage_${i + 1}`,
        [Math.cos(a) * rCage, lensBaseY - 0.008 * S, Math.sin(a) * rCage],
        [Math.cos(a) * rCage, capY + 0.008 * S, Math.sin(a) * rCage],
        0.0085 * S,
        matBrass,
        { parent: animGroup, radialSeg: 8 }
      );
    }

    const finialRing = makeMesh('beacon_finial_ring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12), matBrass);
    finialRing.position.set(0, capY + capH + 0.014 * S, 0);
    animGroup.add(finialRing);
    topSocketY = capY + capH + 0.036 * S;
  } else {
    // Classic flat brass harbor medallion cap with circular maritime anchor decal
    const medH = 0.028 * S;
    const rMed = L.rCrown * 0.64;
    const medGeo = makeLatheProfile([
      [0, 0],
      [rMed * 1.08, 0],
      [rMed * 1.04, medH * 0.78],
      [rMed * 0.94, medH],
      [0, medH]
    ], lodSeg(20, 12), null, 35);
    const medMesh = markNamedPart(makeMesh('bollard_cap_medallion', medGeo, matBrass));
    medMesh.position.set(0, L.crownTopY - 0.008 * S, 0);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matCapDecal = makeCanvasDecal('mat_bollard_cap_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
        bgColor: '#3A2E1E',
        primaryColor: '#E8C268',
        accentColor: '#F7E7B4'
      });
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
    const decalDiam = rMed * 1.72;
    mountSurfaceDecal('bollard_cap_decal', medMesh, matCapDecal, [decalDiam, decalDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    topSocketY = L.crownTopY + medH;
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, lugY - 0.052 * S, -(L.rWaist + 0.095 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plankMeshes, {
    name: 'col_pier_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([flangeMesh, postMesh], {
    name: 'col_bollard_post',
    type: 'capsule',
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