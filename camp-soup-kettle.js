// Asset: camp_soup_kettle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Hearth & Hinged Soup Kettle
export const meta = {
  id: 'camp_soup_kettle',
  name: 'Camp Soup Kettle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kettle', 'soup', 'campfire', 'cooking', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside kettle broth cavity for steam VFX or soup ladle pickups',
    top_stack: 'Top center of hinged kettle lid for stacking small bowls or spices',
    slot_1: 'Top of side wooden prep stump for placing camp mugs or bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'forest_enamel', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kettleDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasTripodStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cast Iron Tripod Kettle',
      values: { colorway: 'cast_iron', accentColor: '', kettleDiameter: 0.48, hasTripodStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Dutch Oven',
      values: { colorway: 'forest_enamel', accentColor: '', kettleDiameter: 0.38, hasTripodStand: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Copper Feast Kettle',
      values: { colorway: 'copper_hearth', accentColor: '', kettleDiameter: 0.62, hasTripodStand: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Simmering Campfire',
      values: { colorway: 'cast_iron', accentColor: '#FF8C24', kettleDiameter: 0.50, hasTripodStand: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Enamel Stew Pot',
      values: { colorway: 'forest_enamel', accentColor: '#FF9E2C', kettleDiameter: 0.56, hasTripodStand: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_wooden_stool',
    'campfire_log_pile',
    'enamel_camp_mug',
    'camp_brass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'forest_enamel', 'copper_hearth'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kettleDiameter = clamp(options.kettleDiameter, 0.38, 0.62, 0.48);
  const hasTripodStand = options.hasTripodStand !== undefined ? Boolean(options.hasTripodStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kettleDiameter, hasTripodStand, openAmount, nightMode, scale: scaleVal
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
    cast_iron:     { kettle: '#39404A', band: '#C99746', iron: '#2C313A', wood: '#8E5F39', soup: '#D9822B', ember: '#FF7A1A', stone: '#7C828C' },
    forest_enamel: { kettle: '#2F6F4E', band: '#D9B15F', iron: '#343B44', wood: '#9C6B3F', soup: '#C94B38', ember: '#FF9E2C', stone: '#767D86' },
    copper_hearth: { kettle: '#B8663A', band: '#E2B45A', iron: '#3A3634', wood: '#7A4E2C', soup: '#D4A03C', ember: '#FF6B1A', stone: '#847D75' }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rKettle = kettleDiameter * 0.5 * S;
  const rRim = rKettle * 0.90;
  const rLid = rRim * 1.03;
  const kettleH = rKettle * 1.18;
  const ashH = 0.030 * S;
  const kettleBotY = hasTripodStand ? 0.21 * S : 0.14 * S;
  const rimY = kettleBotY + kettleH;
  const lidDomeH = 0.095 * S;
  const knobH = 0.048 * S;
  const rRing = Math.max(rKettle + 0.145 * S, 0.36 * S);
  const rTripod = rRing + 0.14 * S;
  const tripodH = Math.max(rimY + rLid * 2.15 + 0.24 * S, 1.16 * S);
  const yokeY = rimY + rLid * 1.98 + 0.06 * S;
  const rStump = 0.115 * S;
  const stumpH = 0.22 * S;
  const stumpX = rTripod * 0.92;
  const stumpZ = -rTripod * 0.42;

  const L = strictLayout({
    S, rKettle, rRim, rLid, kettleH, ashH, kettleBotY, rimY, lidDomeH, knobH,
    rRing, rTripod, tripodH, yokeY, rStump, stumpH, stumpX, stumpZ,
    hasTripodStand: hasTripodStand ? 1 : 0
  });

  const matKettle = makeMat('mat_kettle_body', 'primary_surface', {
    color: pal.kettle,
    roughness: colorway === 'forest_enamel' ? 0.34 : 0.42,
    metalness: colorway === 'forest_enamel' ? 0.18 : 0.46,
    hdrMetalness: colorway === 'forest_enamel' ? 0.35 : 0.78,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_kettle_brass', 'metal_hardware', {
    color: pal.band,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark'
  });
  const matLadleWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: '#B58352',
    roughness: 0.66,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#474B52',
    roughness: 0.92,
    metalness: 0.0
  });
  const matSoup = makeMat('mat_soup_broth', 'secondary_trim', {
    color: pal.soup,
    roughness: 0.14,
    metalness: 0.04,
    emissive: pal.soup,
    emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.soup,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.soup,
    nightEmissiveIntensity: 0.22
  });
  const matVegCarrot = makeMat('mat_veg_carrot', 'cloth_accent', {
    color: '#E86A2C',
    roughness: 0.54,
    metalness: 0.0
  });
  const matVegHerb = makeMat('mat_veg_herb', 'cloth_accent', {
    color: '#4E9A47',
    roughness: 0.58,
    metalness: 0.0
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.24,
    metalness: 0.05,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_kettle_body) matByName.mat_kettle_body.color.set(p.kettle);
    if (matByName.mat_kettle_brass) matByName.mat_kettle_brass.color.set(p.band);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_soup_broth) {
      matByName.mat_soup_broth.color.set(p.soup);
      setDayEmissive(matByName.mat_soup_broth, p.soup, 0.04);
      setNightEmissive(matByName.mat_soup_broth, p.soup, 0.22);
    }
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_campfire_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_campfire_ember, eHex, 1.65);
    }
  });

  // 1. Hearth Ash Pad & Cobblestone Fire Ring
  const ashGeo = makeLatheProfile([
    [0, 0],
    [L.rRing * 1.04, 0],
    [L.rRing * 0.98, L.ashH * 0.72],
    [L.rRing * 0.65, L.ashH],
    [0, L.ashH * 1.08]
  ], lodSeg(20, 12));
  const ashPad = markNamedPart(makeMesh('hearth_ash_pad', ashGeo, matAsh));
  animGroup.add(ashPad);
  ashGeo.dispose();

  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
    const rStone = (0.068 + rand() * 0.016) * S;
    const hScale = 0.66 + rand() * 0.18;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4,
      scaleX: 1.18, scaleY: hScale, scaleZ: 0.94, seed: 31 + i * 7
    })));
    const stone = makeMesh(`hearth_stone_${i + 1}`, stoneGeo, matStone);
    const stoneY = rStone * hScale * 0.78;
    stone.position.set(Math.sin(ang) * L.rRing, stoneY, Math.cos(ang) * L.rRing);
    stone.rotation.set((rand() - 0.5) * 0.08, ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  // 2. Campfire Logs & Glowing Ember Bed
  const rLog = 0.034 * S;
  const logHalfLen = L.rRing * 0.68;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI * 0.22;
    const yOff = L.ashH + rLog * (0.72 + (i % 2) * 0.58);
    const dx = Math.sin(ang) * logHalfLen;
    const dz = Math.cos(ang) * logHalfLen;
    const logGeo = makeTaperedTube(
      [[-dx, yOff - 0.008 * S, -dz], [0, yOff + 0.012 * S, 0], [dx, yOff - 0.008 * S, dz]],
      [rLog * 0.92, rLog * 1.05, rLog * 0.86],
      { tubularSeg: 8, radialSeg: 8, capEnds: true }
    );
    const logMesh = makeMesh(`campfire_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.15, scaleY: 0.48, scaleZ: 1.15, seed: 19
  })));
  const emberCore = markNamedPart(makeMesh('campfire_ember_core', emberCoreGeo, matEmber, false));
  emberCore.position.set(0, L.ashH + 0.026 * S, 0);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const dist = (0.065 + (i % 2) * 0.045) * S;
    const coal = makeMesh(`campfire_coal_${i + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.sin(a) * dist, L.ashH + 0.028 * S + (i % 3) * 0.010 * S, Math.cos(a) * dist);
    coal.rotation.set(0.4 * i, 0.9 * i, 0.3 * i);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 3. Hollow Rotund Cast-Iron / Enamel Kettle Body
  const wallT = 0.022 * S;
  const innerFloorY = L.kettleBotY + 0.032 * S;
  const kettleGeo = makeLatheProfile([
    [0, L.kettleBotY],
    [L.rKettle * 0.64, L.kettleBotY],
    [L.rKettle * 0.94, L.kettleBotY + L.kettleH * 0.24],
    [L.rKettle * 1.02, L.kettleBotY + L.kettleH * 0.50],
    [L.rKettle * 0.93, L.kettleBotY + L.kettleH * 0.80],
    [L.rRim * 0.96, L.rimY - 0.024 * S],
    [L.rRim * 1.04, L.rimY - 0.008 * S],
    [L.rRim * 1.03, L.rimY],
    [L.rRim - wallT * 0.6, L.rimY],
    [L.rRim - wallT, L.rimY - 0.020 * S],
    [L.rKettle * 0.88 - wallT, L.kettleBotY + L.kettleH * 0.48],
    [L.rKettle * 0.60, innerFloorY],
    [0, innerFloorY]
  ], lodSeg(24, 16));
  const kettleBody = markNamedPart(makeMesh('kettle_body', kettleGeo, matKettle));
  animGroup.add(kettleBody);
  kettleGeo.dispose();

  // Kettle Brass Waist Band + Rivets
  const bandY = L.kettleBotY + L.kettleH * 0.54;
  const rBand = L.rKettle * 1.028;
  const bandGeo = makeLatheProfile([
    [rBand - 0.006 * S, bandY - 0.018 * S],
    [rBand + 0.007 * S, bandY - 0.015 * S],
    [rBand + 0.009 * S, bandY],
    [rBand + 0.007 * S, bandY + 0.015 * S],
    [rBand - 0.006 * S, bandY + 0.018 * S]
  ], lodSeg(24, 16));
  const waistBand = markNamedPart(makeMesh('kettle_waist_band', bandGeo, matBrass));
  animGroup.add(waistBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`kettle_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(a) * (rBand + 0.008 * S), bandY, Math.cos(a) * (rBand + 0.008 * S));
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Front Camp Crest Badge Decal on Kettle Belly
  const matCampBadge = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2118';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B45A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.62);
    ctx2d.lineTo(w * 0.44, h * 0.30);
    ctx2d.lineTo(w * 0.56, h * 0.48);
    ctx2d.lineTo(w * 0.64, h * 0.36);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.76, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('kettle_front_badge', kettleBody, matCampBadge, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Side Ear Lugs & Rings
  const lugY = L.rimY - 0.042 * S;
  const lugX = L.rRim * 0.98;
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.008 * S, 2, 2.4));
  const lugRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`kettle_lug_${tag}`, lugPlateGeo, matIron);
    plate.position.set(sx * lugX, lugY, 0);
    animGroup.add(plate);

    const ring = makeMesh(`kettle_ring_${tag}`, lugRingGeo, matBrass);
    ring.position.set(sx * (lugX + 0.026 * S), lugY + 0.006 * S, 0);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  lugPlateGeo.dispose();
  lugRingGeo.dispose();

  // 4. Simmering Soup & Floating Ingredients Inside Kettle
  const soupY = L.rimY - 0.052 * S;
  const rSoup = L.rRim - wallT * 0.95;
  const soupGeo = makeLatheProfile([
    [0, soupY - 0.018 * S],
    [rSoup * 0.98, soupY - 0.014 * S],
    [rSoup, soupY],
    [rSoup * 0.55, soupY + 0.006 * S],
    [0, soupY + 0.008 * S]
  ], lodSeg(20, 12));
  const soupMesh = markNamedPart(makeMesh('kettle_soup_surface', soupGeo, matSoup));
  animGroup.add(soupMesh);
  soupGeo.dispose();

  const carrotGeo = makeLatheProfile([
    [0, -0.006 * S], [0.022 * S, -0.006 * S], [0.024 * S, 0], [0.022 * S, 0.006 * S], [0, 0.006 * S]
  ], 10);
  const herbGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.018 * S, 0.003 * S, 1, 2.2);
  for (const [idx, ox, oz, rotY] of [[1, -0.055, 0.042, 0.4], [2, 0.062, -0.035, 1.3], [3, 0.018, 0.068, 2.1]]) {
    const carrot = makeMesh(`soup_carrot_${idx}`, carrotGeo, matVegCarrot);
    carrot.position.set(ox * S, soupY + 0.005 * S, oz * S);
    carrot.rotation.set(0.12, rotY, -0.08);
    animGroup.add(carrot);
  }
  for (const [idx, ox, oz, rotY] of [[1, 0.045, 0.032, 0.7], [2, -0.042, -0.048, 2.4]]) {
    const herb = makeMesh(`soup_herb_${idx}`, herbGeo, matVegHerb);
    herb.position.set(ox * S, soupY + 0.006 * S, oz * S);
    herb.rotation.set(0.05, rotY, 0.06);
    animGroup.add(herb);
  }
  carrotGeo.dispose();
  herbGeo.dispose();

  // 5. Rear Hinge Knuckle & Hinged Domed Kettle Lid (Zeroed Rest Pose)
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.034 * S, 0.008 * S, 2, 2.4));
  const hingeKnuckle = markNamedPart(makeMesh('kettle_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.position.set(0, L.rimY - 0.006 * S, -L.rLid + 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.078 * S, 8);
  const hingePin = makeMesh('kettle_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.rimY, -L.rLid);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (68 * Math.PI / 180), 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rLid * 0.86, 0.012 * S],
    [L.rLid * 0.94, 0.002 * S],
    [L.rLid, 0.002 * S],
    [L.rLid * 1.01, 0.018 * S],
    [L.rLid * 0.88, 0.032 * S],
    [L.rLid * 0.62, L.lidDomeH * 0.72],
    [L.rLid * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ], lodSeg(24, 16));
  const lidMesh = markNamedPart(makeMesh('kettle_lid', lidGeo, matKettle));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = new THREE.TorusGeometry(L.rLid * 0.92, 0.009 * S, 8, lodSeg(24, 14));
  const lidTrim = makeMesh('kettle_lid_trim', lidTrimGeo, matBrass);
  lidTrim.rotation.x = Math.PI * 0.5;
  lidTrim.position.set(0, 0.022 * S, L.rLid);
  lidOffset.add(lidTrim);
  lidTrimGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.018 * S, L.knobH * 0.35],
    [0.036 * S, L.knobH * 0.72],
    [0.028 * S, L.knobH],
    [0, L.knobH]
  ], 14);
  const lidKnob = markNamedPart(makeMesh('kettle_lid_knob', knobGeo, matLadleWood));
  lidKnob.position.set(0, L.lidDomeH - 0.006 * S, L.rLid);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const knobCapGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
  const knobCap = makeMesh('kettle_lid_knob_cap', knobCapGeo, matBrass);
  knobCap.position.set(0, L.lidDomeH + L.knobH - 0.004 * S, L.rLid);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.016 * S, 0.014 * S], [0.022 * S, 0.018 * S], [0, 0.022 * S]
  ], 10);
  const lidVent = makeMesh('kettle_lid_vent', ventGeo, matBrass);
  lidVent.position.set(L.rLid * 0.42, L.lidDomeH * 0.58, L.rLid + L.rLid * 0.24);
  lidVent.rotation.set(0.20, 0, -0.32);
  lidOffset.add(lidVent);
  ventGeo.dispose();

  // 6. Structure Toggle: Forged Iron Tripod + Twin Yoke Chains vs Low Hearth Stub Feet
  const rLugHookX = lugX + 0.028 * S;
  if (hasTripodStand) {
    const legAngles = [Math.PI, Math.PI * 0.33, -Math.PI * 0.33];
    const rLeg = 0.019 * S;
    for (let i = 0; i < 3; i++) {
      const a = legAngles[i];
      const footX = Math.sin(a) * L.rTripod;
      const footZ = Math.cos(a) * L.rTripod;
      makeStrutBetween(`tripod_leg_${i + 1}`, [footX, 0.004 * S, footZ], [0, L.tripodH, 0], [rLeg * 1.15, rLeg * 0.85], matIron, {
        embedA: 0.004 * S, embedB: 0.015 * S, radialSeg: 10, parent: animGroup
      });
      const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.008 * S, 1, 2.4));
      const footCap = makeMesh(`tripod_foot_${i + 1}`, footCapGeo, matIron);
      footCap.position.set(footX, 0.012 * S, footZ);
      footCap.rotation.y = a;
      animGroup.add(footCap);
      footCapGeo.dispose();
    }

    const apexRingGeo = new THREE.TorusGeometry(0.044 * S, 0.014 * S, 8, 16);
    const apexRing = markNamedPart(makeMesh('tripod_apex_ring', apexRingGeo, matBrass));
    apexRing.rotation.x = Math.PI * 0.5;
    apexRing.position.set(0, L.tripodH - 0.018 * S, 0);
    animGroup.add(apexRing);
    apexRingGeo.dispose();

    const apexFinialGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.024 * S, 0.048 * S], [0.012 * S, 0.088 * S], [0, 0.105 * S]
    ], 12);
    const apexFinial = makeMesh('tripod_apex_finial', apexFinialGeo, matIron);
    apexFinial.position.set(0, L.tripodH - 0.010 * S, 0);
    animGroup.add(apexFinial);
    apexFinialGeo.dispose();

    // Central hanger drop + twin-chain spreader yoke (keeps lid sweep 100% unobstructed)
    makeStrutBetween('tripod_center_hook', [0, L.tripodH - 0.022 * S, 0], [0, L.yokeY, 0], 0.010 * S, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
    const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox((rLugHookX + 0.028 * S) * 2, 0.024 * S, 0.024 * S, 0.007 * S, 2, 2.4));
    const yokeBar = markNamedPart(makeMesh('tripod_yoke_bar', yokeBarGeo, matIron));
    yokeBar.position.set(0, L.yokeY, 0);
    animGroup.add(yokeBar);
    yokeBarGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`tripod_chain_${tag}`, [sx * rLugHookX, L.yokeY, 0], [sx * rLugHookX, lugY + 0.010 * S, 0], 0.008 * S, matBrass, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });
      const linkGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 6, 10);
      for (let k = 0; k < 3; k++) {
        const t = (k + 1) / 4;
        const link = makeMesh(`tripod_link_${tag}_${k + 1}`, linkGeo, matIron);
        link.position.set(sx * rLugHookX, lugY + 0.010 * S + (L.yokeY - lugY - 0.010 * S) * t, 0);
        link.rotation.y = (k % 2) * (Math.PI * 0.5);
        animGroup.add(link);
      }
      linkGeo.dispose();
    }
  } else {
    // Low Hearth Cast-Iron Stub Feet seated cleanly on ash pad
    const footAngles = [Math.PI, Math.PI * 0.33, -Math.PI * 0.33];
    for (let i = 0; i < 3; i++) {
      const a = footAngles[i];
      const topX = Math.sin(a) * L.rKettle * 0.58;
      const topZ = Math.cos(a) * L.rKettle * 0.58;
      const botX = Math.sin(a) * L.rKettle * 0.72;
      const botZ = Math.cos(a) * L.rKettle * 0.72;
      makeStrutBetween(`kettle_stub_foot_${i + 1}`, [botX, 0.004 * S, botZ], [topX, L.kettleBotY + 0.018 * S, topZ], [0.020 * S, 0.026 * S], matIron, {
        embedA: 0.004 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup
      });
    }
  }

  // 7. Asymmetric Side Wooden Prep Stump + Wooden Soup Ladle
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStump * 1.12, 0],
    [L.rStump * 1.04, L.stumpH * 0.25],
    [L.rStump * 0.96, L.stumpH * 0.78],
    [L.rStump, L.stumpH],
    [0, L.stumpH]
  ], lodSeg(16, 10));
  const stumpMesh = markNamedPart(makeMesh('camp_prep_stump', stumpGeo, matWood));
  stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
  animGroup.add(stumpMesh);
  stumpGeo.dispose();

  const ladleGroup = markNamedPart(new THREE.Group());
  ladleGroup.name = 'camp_wooden_ladle';
  ladleGroup.position.set(L.stumpX, L.stumpH + 0.012 * S, L.stumpZ);
  ladleGroup.rotation.y = -0.55;
  animGroup.add(ladleGroup);

  const ladleHandleGeo = makeTaperedTube(
    [[-0.025 * S, 0.008 * S, 0], [0.055 * S, 0.014 * S, 0], [0.145 * S, 0.010 * S, 0]],
    [0.010 * S, 0.012 * S, 0.008 * S],
    { tubularSeg: 8, radialSeg: 8, capEnds: true }
  );
  const ladleHandle = makeMesh('ladle_handle', ladleHandleGeo, matLadleWood);
  ladleGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  const ladleBowlGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.026 * S, -0.006 * S],
    [0.038 * S, 0.012 * S],
    [0.036 * S, 0.024 * S],
    [0.028 * S, 0.024 * S],
    [0.022 * S, 0.004 * S],
    [0, 0.002 * S]
  ], 14);
  const ladleBowl = makeMesh('ladle_bowl', ladleBowlGeo, matLadleWood);
  ladleBowl.position.set(-0.048 * S, 0.002 * S, 0);
  ladleGroup.add(ladleBowl);
  ladleBowlGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.kettleBotY + L.kettleH * 0.78, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stumpX, L.stumpH, L.stumpZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ashPad, kettleBody], {
    name: 'col_kettle_hearth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasTripodStand) {
    addAutoCollider(animGroup, {
      name: 'col_tripod_envelope',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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