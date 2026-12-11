// Asset: vintner_grape_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional coopered oak basket grape press with prismatic platen, rotary ratchet bar,
// optional floor catch tub & harvest crate, and warm cellar lantern affordance.

export const meta = {
  id: 'vintner_grape_press',
  name: 'Vintner Grape Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['vintner', 'winery', 'grape_press', 'crafting', 'artisan', 'medieval', 'farm', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the slatted oak press basket for grape mash or harvested fruit',
    slot_1: 'Floor position directly beneath the front pouring spout for a jug, pail, or catch tub',
    top_stack: 'Top finial of the central press screw for small props or status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tuscan_oak',
      options: ['tuscan_oak', 'burgundy_cellar', 'gilded_estate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasCatchTub: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tuscan Oak Press',
      values: { colorway: 'tuscan_oak', accentColor: '', basketRadius: 0.36, hasCatchTub: true, pressAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cellar Press',
      values: { colorway: 'burgundy_cellar', accentColor: '', basketRadius: 0.28, hasCatchTub: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Estate Vintage Press',
      values: { colorway: 'gilded_estate', accentColor: '', basketRadius: 0.46, hasCatchTub: true, pressAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Cellar Press',
      values: { colorway: 'burgundy_cellar', accentColor: '#FF9E2C', basketRadius: 0.38, hasCatchTub: true, pressAmount: 0.60, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Press',
      values: { colorway: 'gilded_estate', accentColor: '#C93B4B', basketRadius: 0.42, hasCatchTub: false, pressAmount: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oak_wine_barrel',
    'vintner_fermentation_vat',
    'woven_grape_harvest_basket',
    'cellar_bottle_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tuscan_oak', 'burgundy_cellar', 'gilded_estate'], 'tuscan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketRadius = clamp(options.basketRadius, 0.28, 0.46, 0.36);
  const hasCatchTub = options.hasCatchTub !== undefined ? Boolean(options.hasCatchTub) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketRadius, hasCatchTub, pressAmount, nightMode, scale: scaleVal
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
    tuscan_oak: {
      oak: '#9C6B3F',
      darkWood: '#6B4425',
      iron: '#3A414A',
      brass: '#D4A24C',
      grape: '#5C2248',
      must: '#7B1E3C',
      wicker: '#C49A62',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    burgundy_cellar: {
      oak: '#7C4D30',
      darkWood: '#4E2D1C',
      iron: '#2E343D',
      brass: '#C99642',
      grape: '#4A183B',
      must: '#6B1432',
      wicker: '#A88250',
      leather: '#4A2B18',
      glow: '#FF9E2C'
    },
    gilded_estate: {
      oak: '#AD7B48',
      darkWood: '#6E4726',
      iron: '#3C4654',
      brass: '#E5B852',
      grape: '#682654',
      must: '#8F2145',
      wicker: '#D4AF72',
      leather: '#6A4226',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tuscan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBasket = basketRadius * S;
  const rBed = rBasket + 0.11 * S;
  const legH = 0.42 * S;
  const legW = 0.088 * S;
  const bedFloorH = 0.062 * S;
  const bedRimH = 0.115 * S;
  const bedFloorY = legH + bedFloorH;
  const basketH = 0.56 * S;
  const staveD = 0.030 * S;
  const rScrew = 0.036 * S;
  const screwTopY = bedFloorY + basketH + 0.36 * S;
  const rPlaten = rBasket - staveD * 0.5 - 0.014 * S;
  const platenThick = 0.044 * S;
  const pressTravel = basketH * 0.34;
  const platenRestY = bedFloorY + basketH - 0.045 * S;
  const ratchetCollarY = platenThick + 0.072 * S;
  const leverHalfSpan = rBasket + 0.10 * S;
  const spoutLen = 0.20 * S;
  const spoutTipZ = rBed + spoutLen;
  const rTub = 0.165 * S;
  const tubH = 0.25 * S;
  const rHarvest = 0.145 * S;
  const harvestH = 0.20 * S;
  const harvestX = -(rBed + rHarvest + 0.095 * S);
  const harvestZ = 0.06 * S;
  const legOffset = rBed * 0.62;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rBasket, rBed, legH, legW, bedFloorH, bedRimH, bedFloorY,
    basketH, staveD, rScrew, screwTopY, rPlaten, platenThick,
    pressTravel, platenRestY, ratchetCollarY, leverHalfSpan,
    spoutLen, spoutTipZ, rTub, tubH, rHarvest, harvestH,
    harvestX, harvestZ, legOffset, smoothVal
  });

  const matOak = makeMat('mat_press_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_press_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGrape = makeMat('mat_press_grape', 'primary_surface', {
    color: pal.grape, roughness: 0.34, metalness: 0.04
  });
  const matMust = makeMat('mat_press_must', 'primary_surface', {
    color: pal.must, roughness: 0.10, metalness: 0.08
  });
  const matLeather = makeMat('mat_press_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matWicker = makeMat('mat_press_wicker', 'secondary_trim', {
    color: pal.wicker, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_press_lantern_glass', 'glass_clear', {
    color: '#FFE9C2', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLanternCore = makeMat('mat_press_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tuscan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_oak) matByName.mat_press_oak.color.set(p.oak);
    if (matByName.mat_press_dark_wood) matByName.mat_press_dark_wood.color.set(p.darkWood);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_grape) matByName.mat_press_grape.color.set(p.grape);
    if (matByName.mat_press_must) matByName.mat_press_must.color.set(p.must);
    if (matByName.mat_press_leather) matByName.mat_press_leather.color.set(p.leather);
    if (matByName.mat_press_wicker) matByName.mat_press_wicker.color.set(p.wicker);
    if (matByName.mat_press_lantern_core) {
      matByName.mat_press_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_press_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_press_lantern_core, gHex, 1.55);
    }
  });

  // 1. Sturdy Timber Trestle Stand (4 Legs + Stretchers + Apron)
  const legGeo = makeRoundedBox(L.legW, L.legH + 0.025 * S, L.legW, 0.014 * S, 2, L.smoothVal, 0.90);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.14, 0.038 * S, L.legW * 1.14, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const leg = makeMesh(`stand_leg_${tag}`, legGeo, matDarkWood);
      leg.position.set(sx * L.legOffset, (L.legH + 0.025 * S) * 0.5, sz * L.legOffset);
      animGroup.add(leg);

      const shoe = makeMesh(`stand_shoe_${tag}`, footShoeGeo, matIron);
      shoe.position.set(sx * L.legOffset, 0.019 * S, sz * L.legOffset);
      animGroup.add(shoe);
    }
  }
  legGeo.dispose();
  footShoeGeo.dispose();

  const stretcherSpan = L.legOffset * 2;
  const stretcherXGeo = makeRoundedBox(stretcherSpan, 0.056 * S, 0.052 * S, 0.010 * S, 1, L.smoothVal);
  const stretcherZGeo = makeRoundedBox(0.052 * S, 0.056 * S, stretcherSpan, 0.010 * S, 1, L.smoothVal);
  for (const sz of [-1, 1]) {
    const beamX = makeMesh(`stand_stretcher_x_${sz > 0 ? 'f' : 'b'}`, stretcherXGeo, matDarkWood);
    beamX.position.set(0, L.legH * 0.34, sz * L.legOffset);
    animGroup.add(beamX);
  }
  for (const sx of [-1, 1]) {
    const beamZ = makeMesh(`stand_stretcher_z_${sx > 0 ? 'l' : 'r'}`, stretcherZGeo, matDarkWood);
    beamZ.position.set(sx * L.legOffset, L.legH * 0.44, 0);
    animGroup.add(beamZ);
  }
  stretcherXGeo.dispose();
  stretcherZGeo.dispose();

  const frontApronGeo = makeRoundedBox(stretcherSpan * 0.86, 0.095 * S, 0.044 * S, 0.008 * S, 1, L.smoothVal);
  const frontApron = markNamedPart(makeMesh('stand_front_apron', frontApronGeo, matOak));
  frontApron.position.set(0, L.legH - 0.055 * S, L.legOffset);
  animGroup.add(frontApron);
  frontApronGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_vintner_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2312';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E5B852';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VINTNER EST. 1894', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('vintner_front_plaque', frontApron, matPlaqueDecal, [0.22 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Heavy Sculpted Circular Press Bed & Juice Channel + Front Pouring Spout
  const bedPts = [
    [0, 0],
    [L.rBed * 0.88, 0],
    [L.rBed, 0.025 * S],
    [L.rBed, L.bedRimH - 0.014 * S],
    [L.rBed - 0.016 * S, L.bedRimH],
    [L.rBed - 0.048 * S, L.bedRimH],
    [L.rBed - 0.056 * S, L.bedFloorH + 0.008 * S],
    [L.rBasket + 0.028 * S, L.bedFloorH],
    [0, L.bedFloorH]
  ];
  const bedGeo = makeLatheProfile(bedPts, 28, null, 38);
  const bedMesh = markNamedPart(makeMesh('press_bed_basin', bedGeo, matOak));
  bedMesh.position.set(0, L.legH, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const bedRimBandGeo = makeLatheProfile([
    [L.rBed - 0.004 * S, 0],
    [L.rBed + 0.012 * S, 0.004 * S],
    [L.rBed + 0.012 * S, 0.036 * S],
    [L.rBed - 0.004 * S, 0.040 * S],
    [L.rBed - 0.004 * S, 0]
  ], 28, null, 35);
  const bedRimBand = makeMesh('press_bed_iron_band', bedRimBandGeo, matIron);
  bedRimBand.position.set(0, L.legH + 0.032 * S, 0);
  animGroup.add(bedRimBand);
  bedRimBandGeo.dispose();

  const mustPoolGeo = makeLatheProfile([
    [0, 0],
    [L.rBed - 0.058 * S, 0],
    [L.rBed - 0.058 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 24, null, 30);
  const mustPool = makeMesh('press_basin_juice', mustPoolGeo, matMust);
  mustPool.position.set(0, L.bedFloorY - 0.004 * S, 0);
  animGroup.add(mustPool);
  mustPoolGeo.dispose();

  // Front pouring spout (U-shaped oak trough extending along +Z)
  const spoutOuterPts = [
    [-0.068 * S, 0.042 * S],
    [-0.068 * S, -0.024 * S],
    [0.068 * S, -0.024 * S],
    [0.068 * S, 0.042 * S],
    [0.044 * S, 0.042 * S],
    [0.044 * S, 0.004 * S],
    [-0.044 * S, 0.004 * S],
    [-0.044 * S, 0.042 * S]
  ];
  const spoutGeo = makeBeveledExtrude(spoutOuterPts, L.spoutLen + 0.06 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const spoutMesh = markNamedPart(makeMesh('press_pouring_spout', spoutGeo, matDarkWood));
  spoutMesh.position.set(0, L.bedFloorY + 0.012 * S, L.rBed + L.spoutLen * 0.5 - 0.03 * S);
  spoutMesh.rotation.x = 0.08;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutJuiceGeo = makeRoundedBox(0.068 * S, 0.014 * S, L.spoutLen + 0.02 * S, 0.005 * S, 1, 2.2);
  const spoutJuice = makeMesh('press_spout_juice', spoutJuiceGeo, matMust);
  spoutJuice.position.set(0, L.bedFloorY + 0.018 * S, L.rBed + L.spoutLen * 0.5 - 0.02 * S);
  spoutJuice.rotation.x = 0.08;
  animGroup.add(spoutJuice);
  spoutJuiceGeo.dispose();

  // 3. Slatted Oak Press Basket + 3 Forged Iron Hoops + Rivets + Clasps
  const staveCount = 16;
  const staveW = (2 * Math.PI * L.rBasket / staveCount) * 0.78;
  const staveGeo = makeRoundedBox(staveW, L.basketH + 0.018 * S, L.staveD, 0.007 * S, 1, L.smoothVal);
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2;
    const stave = makeMesh(`basket_stave_${i + 1}`, staveGeo, i % 2 === 0 ? matOak : matDarkWood);
    const tiltJitter = (rand() - 0.5) * 0.018;
    stave.position.set(
      Math.sin(ang) * L.rBasket,
      L.bedFloorY - 0.014 * S + (L.basketH + 0.018 * S) * 0.5,
      Math.cos(ang) * L.rBasket
    );
    stave.rotation.set(tiltJitter, ang, 0);
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const hoopInR = L.rBasket + L.staveD * 0.5 - 0.004 * S;
  const hoopOutR = hoopInR + 0.020 * S;
  const hoopH = 0.038 * S;
  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [hoopInR, 0],
    [hoopOutR, 0.004 * S],
    [hoopOutR, hoopH - 0.004 * S],
    [hoopInR, hoopH],
    [hoopInR, 0]
  ], 28, null, 35));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, hoopH * 1.18, 0.036 * S, 0.006 * S, 1, 2.8));

  const hoopFracs = [0.16, 0.50, 0.84];
  for (const [hIdx, frac] of hoopFracs.entries()) {
    const hy = L.bedFloorY + L.basketH * frac - hoopH * 0.5;
    const hoop = markNamedPart(makeMesh(`basket_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);

    for (let rIdx = 0; rIdx < 8; rIdx++) {
      const rAng = (rIdx / 8) * Math.PI * 2 + Math.PI / 8;
      const rivet = makeMesh(`hoop_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rAng) * (hoopOutR + 0.002 * S), hy + hoopH * 0.5, Math.cos(rAng) * (hoopOutR + 0.002 * S));
      animGroup.add(rivet);
    }

    for (const sz of [-1, 1]) {
      const clasp = makeMesh(`hoop_clasp_${hIdx + 1}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(0, hy + hoopH * 0.5, sz * (hoopOutR + 0.006 * S));
      animGroup.add(clasp);
    }
  }
  hoopGeo.dispose();
  rivetGeo.dispose();
  claspGeo.dispose();

  // Crushed grape mash bed inside the basket
  const mashH = L.basketH * (0.48 - pressAmount * 0.14);
  const mashGeo = makeSmoothBlob(L.rPlaten * 0.94, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.2, scaleX: 1.0, scaleY: mashH / (L.rPlaten * 0.94), scaleZ: 1.0, seed: 19
  });
  const mashMesh = markNamedPart(makeMesh('basket_grape_mash', mashGeo, matGrape));
  mashMesh.position.set(0, L.bedFloorY + mashH * 0.52, 0);
  animGroup.add(mashMesh);
  mashGeo.dispose();

  // 4. Central Threaded Acme Screw Rod + Finial Cap
  const screwPts = [[0, L.bedFloorY - 0.02 * S], [L.rScrew * 1.45, L.bedFloorY - 0.02 * S], [L.rScrew * 1.35, L.bedFloorY + 0.04 * S]];
  const threadStartY = L.bedFloorY + 0.06 * S;
  const threadEndY = L.screwTopY - 0.055 * S;
  const threadTurns = 18;
  for (let t = 0; t <= threadTurns; t++) {
    const ty = threadStartY + (t / threadTurns) * (threadEndY - threadStartY);
    const tyMid = ty + ((threadEndY - threadStartY) / threadTurns) * 0.5;
    screwPts.push([L.rScrew * 0.86, ty]);
    if (t < threadTurns) screwPts.push([L.rScrew * 1.12, tyMid]);
  }
  screwPts.push([L.rScrew * 1.25, L.screwTopY - 0.042 * S]);
  screwPts.push([L.rScrew * 1.25, L.screwTopY - 0.012 * S]);
  screwPts.push([0, L.screwTopY]);
  const screwGeo = makeLatheProfile(screwPts, 18, null, 32);
  const screwMesh = markNamedPart(makeMesh('central_acme_screw', screwGeo, matIron));
  animGroup.add(screwMesh);
  screwGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rScrew * 1.35, 0], [L.rScrew * 1.42, 0.028 * S],
    [L.rScrew * 0.95, 0.058 * S], [0, 0.072 * S]
  ], 16, null, 35);
  const finialMesh = markNamedPart(makeMesh('screw_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.screwTopY - 0.012 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 5. Prismatic Pressing Platen & Rotary Ratchet Lever Hierarchy
  const platenPivot = markNamedPart(mountPivotAtLocal('platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'press_platen',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(platenPivot, 'platen_press_offset', {
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  const platenDiscGeo = makeLatheProfile([
    [0, 0], [L.rPlaten, 0], [L.rPlaten, L.platenThick], [0, L.platenThick]
  ], 24, null, 35);
  const platenDisc = markNamedPart(makeMesh('press_platen_disc', platenDiscGeo, matOak));
  platenOffset.add(platenDisc);
  platenDiscGeo.dispose();

  const blockGeo = makeRoundedBox(L.rPlaten * 0.56, 0.068 * S, L.rPlaten * 1.48, 0.010 * S, 1, L.smoothVal);
  for (const sx of [-1, 1]) {
    const block = makeMesh(`press_spacer_block_${sx > 0 ? 'l' : 'r'}`, blockGeo, matDarkWood);
    block.position.set(sx * (L.rScrew + L.rPlaten * 0.34), L.platenThick + 0.030 * S, 0);
    platenOffset.add(block);
  }
  blockGeo.dispose();

  const ratchetPts = makeCogPoints(12, 0.108 * S, 0.082 * S, 0.45);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.042 * S, 0.006 * S, {
    axis: 'y', bevelSegments: 1
  }));
  const ratchetMesh = markNamedPart(makeMesh('ratchet_gear_wheel', ratchetGeo, matIron));
  ratchetMesh.position.set(0, L.ratchetCollarY - 0.012 * S, 0);
  platenOffset.add(ratchetMesh);
  ratchetGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', platenOffset, [0, L.ratchetCollarY + 0.018 * S, 0], {
    role: 'press_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', {
    rot: [0, pressAmount * Math.PI * 1.5, 0]
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.064 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const yokeMesh = markNamedPart(makeMesh('ratchet_lever_yoke', yokeGeo, matBrass));
  yokeMesh.position.set(0, 0.022 * S, 0);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const barPts = [
    [-L.leverHalfSpan * 0.65, 0.024 * S, 0],
    [0, 0.024 * S, 0],
    [L.leverHalfSpan * 0.65, 0.024 * S, 0],
    [L.leverHalfSpan, 0.036 * S, 0]
  ];
  const barGeo = makeTaperedTube(barPts, [0.024 * S, 0.028 * S, 0.024 * S, 0.020 * S], 16, 10, { capEnds: true });
  const barMesh = markNamedPart(makeMesh('press_lever_bar', barGeo, matOak));
  leverOffset.add(barMesh);
  barGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.027 * S, 0.008 * S], [0.029 * S, 0.075 * S], [0.025 * S, 0.145 * S], [0, 0.155 * S]
  ], 12, null, 35);
  const gripL = makeMesh('lever_leather_grip', gripGeo, matLeather);
  gripL.rotation.z = -Math.PI * 0.5;
  gripL.position.set(L.leverHalfSpan - 0.15 * S, 0.034 * S, 0);
  leverOffset.add(gripL);
  gripGeo.dispose();

  const pommelGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const pommelMain = makeMesh('lever_pommel_main', pommelGeo, matBrass);
  pommelMain.position.set(L.leverHalfSpan + 0.014 * S, 0.036 * S, 0);
  leverOffset.add(pommelMain);
  const pommelCounter = makeMesh('lever_pommel_counter', pommelGeo, matBrass);
  pommelCounter.position.set(-L.leverHalfSpan * 0.65 - 0.010 * S, 0.024 * S, 0);
  leverOffset.add(pommelCounter);
  pommelGeo.dispose();

  // 6. Asymmetric Brass Cellar Lantern on Right-Side Bed Sconce (Clear Below Lever Sweep)
  const sconcePts = [
    [L.rBed - 0.02 * S, L.legH + 0.045 * S, 0],
    [L.rBed + 0.10 * S, L.legH + 0.065 * S, 0],
    [L.rBed + 0.16 * S, L.legH + 0.22 * S, 0],
    [L.rBed + 0.12 * S, L.legH + 0.26 * S, 0]
  ];
  const sconceGeo = makeTaperedTube(sconcePts, [0.015 * S, 0.012 * S, 0.010 * S, 0.008 * S], 14, 8, { capEnds: true });
  const sconceMesh = markNamedPart(makeMesh('lantern_iron_sconce', sconceGeo, matIron));
  animGroup.add(sconceMesh);
  sconceGeo.dispose();

  const lanternX = L.rBed + 0.12 * S;
  const lanternTopY = L.legH + 0.245 * S;
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.048 * S, 0.026 * S], [0.018 * S, 0.045 * S], [0, 0.052 * S]
  ], 12, null, 35);
  const lanternCap = markNamedPart(makeMesh('cellar_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.045 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.028 * S], [0, 0.028 * S]
  ], 12, null, 35);
  const lanternBase = makeMesh('cellar_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.165 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.044 * S, 0.050 * S], [0.040 * S, 0.098 * S], [0, 0.098 * S]
  ], 12, null, 35);
  const lanternGlass = makeMesh('cellar_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.140 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternFlameGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
  const lanternFlame = markNamedPart(makeMesh('cellar_lantern_core', lanternFlameGeo, matLanternCore, false));
  lanternFlame.position.set(lanternX, lanternTopY - 0.095 * S, 0);
  animGroup.add(lanternFlame);
  lanternFlameGeo.dispose();

  // Back-3/4 Polish: Hanging Wooden Mash Paddle on Rear Apron Peg
  const rearPeg = makeStrutBetween('rear_tool_peg', [0.14 * S, L.legH - 0.03 * S, -L.legOffset + 0.01 * S], [0.14 * S, L.legH - 0.02 * S, -L.legOffset - 0.055 * S], 0.010 * S, matIron, { parent: animGroup });
  const paddleHandle = makeStrutBetween('mash_paddle_handle', [0.14 * S, L.legH - 0.02 * S, -L.legOffset - 0.045 * S], [0.16 * S, 0.09 * S, -L.legOffset - 0.055 * S], 0.012 * S, matOak, { parent: animGroup });
  const paddleBladeGeo = makeRoundedBox(0.072 * S, 0.12 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const paddleBlade = makeMesh('mash_paddle_blade', paddleBladeGeo, matOak);
  paddleBlade.position.set(0.16 * S, 0.10 * S, -L.legOffset - 0.055 * S);
  paddleBlade.rotation.z = 0.06;
  animGroup.add(paddleBlade);
  paddleBladeGeo.dispose();
  void rearPeg;
  void paddleHandle;

  // 7. Structure Knob: Front Coopered Catch Tub + Juice Stream + Side Grape Harvest Basket
  if (hasCatchTub) {
    const tubPts = [
      [0, 0],
      [L.rTub * 0.86, 0],
      [L.rTub, L.tubH],
      [L.rTub - 0.022 * S, L.tubH],
      [L.rTub * 0.86 - 0.022 * S, 0.032 * S],
      [0, 0.032 * S]
    ];
    const tubGeo = makeLatheProfile(tubPts, 20, null, 35);
    const tubMesh = markNamedPart(makeMesh('catch_tub_body', tubGeo, matOak));
    tubMesh.position.set(0, 0, L.spoutTipZ);
    animGroup.add(tubMesh);
    tubGeo.dispose();

    const tubHoopGeo = makeLatheProfile([
      [L.rTub * 0.90, 0], [L.rTub * 0.95, 0.004 * S], [L.rTub * 0.95, 0.024 * S], [L.rTub * 0.90, 0.028 * S], [L.rTub * 0.90, 0]
    ], 20, null, 35);
    for (const [ti, ty] of [[1, 0.055 * S], [2, L.tubH - 0.055 * S]]) {
      const th = makeMesh(`catch_tub_hoop_${ti}`, tubHoopGeo, matIron);
      th.position.set(0, ty, L.spoutTipZ);
      animGroup.add(th);
    }
    tubHoopGeo.dispose();

    const tubMustH = L.tubH * (0.48 + pressAmount * 0.34);
    const tubMustGeo = makeLatheProfile([
      [0, 0], [L.rTub * 0.82, 0], [L.rTub * 0.82, tubMustH], [0, tubMustH]
    ], 18, null, 30);
    const tubMust = makeMesh('catch_tub_juice', tubMustGeo, matMust);
    tubMust.position.set(0, 0.028 * S, L.spoutTipZ);
    animGroup.add(tubMust);
    tubMustGeo.dispose();

    const streamPts = [
      [0, L.bedFloorY + 0.004 * S, L.spoutTipZ - 0.015 * S],
      [0, L.bedFloorY - 0.08 * S, L.spoutTipZ + 0.004 * S],
      [0, tubMustH + 0.015 * S, L.spoutTipZ]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.016 * S, 0.012 * S, 0.010 * S], 10, 8, { capEnds: true });
    const streamMesh = makeMesh('press_must_stream', streamGeo, matMust, false);
    animGroup.add(streamMesh);
    streamGeo.dispose();

    // Side woven harvest basket filled with fresh grape clusters
    const harvestPts = [
      [0, 0],
      [L.rHarvest * 0.78, 0],
      [L.rHarvest, L.harvestH],
      [L.rHarvest - 0.020 * S, L.harvestH],
      [L.rHarvest * 0.78 - 0.020 * S, 0.028 * S],
      [0, 0.028 * S]
    ];
    const harvestGeo = makeLatheProfile(harvestPts, 18, null, 35);
    const harvestMesh = markNamedPart(makeMesh('grape_harvest_basket', harvestGeo, matWicker));
    harvestMesh.position.set(L.harvestX, 0, L.harvestZ);
    animGroup.add(harvestMesh);
    harvestGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.030 * S, 8, 6);
    const berryOffsets = [
      [-0.04, 0.16, 0.02], [0.04, 0.17, -0.02], [0.0, 0.19, 0.03],
      [-0.02, 0.18, -0.05], [0.05, 0.16, 0.04], [-0.05, 0.15, -0.02]
    ];
    for (const [bIdx, [bx, by, bz]] of berryOffsets.entries()) {
      const berry = makeMesh(`harvest_grape_cluster_${bIdx + 1}`, berryGeo, matGrape);
      berry.position.set(L.harvestX + bx * S, by * S, L.harvestZ + bz * S);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + L.basketH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0, L.spoutTipZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.screwTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_grape_press_main',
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