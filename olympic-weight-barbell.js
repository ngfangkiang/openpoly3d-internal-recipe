// Asset: olympic_weight_barbell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted IWF Olympic barbell with rotating bearing sleeves, bumper plates, lever collars & floor chocks.
// Rig: static_diorama + autonomous sleeve_l/r_pivot rotary joints | Zeroed Rest Pose.

export const meta = {
  id: 'olympic_weight_barbell',
  name: 'Olympic Weight Barbell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'gym_equipment', 'rotary_sleeves', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'barbell', 'olympic', 'weightlifting', 'equipment', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    grip_l: 'Left knurled hand grip zone on barbell shaft',
    grip_r: 'Right knurled hand grip zone on barbell shaft',
    top_stack: 'Center shaft top mount for squat pad or gym towel',
    sleeve_end_l: 'Outer end of left rotating Olympic sleeve',
    sleeve_end_r: 'Outer end of right rotating Olympic sleeve'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iwf_competition',
      options: ['iwf_competition', 'matte_iron_pro', 'cyber_neon_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.70,
      max: 2.20,
      step: 0.10
    },
    platePairs: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasFloorChocks: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'IWF Competition Barbell',
      values: { colorway: 'iwf_competition', accentColor: '', barSpan: 2.10, platePairs: 2, hasFloorChocks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Training Bar',
      values: { colorway: 'matte_iron_pro', accentColor: '', barSpan: 1.70, platePairs: 1, hasFloorChocks: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Max Load Power Bar',
      values: { colorway: 'iwf_competition', accentColor: '', barSpan: 2.20, platePairs: 3, hasFloorChocks: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Telemetry Night Bar',
      values: { colorway: 'cyber_neon_gym', accentColor: '#00E5FF', barSpan: 2.10, platePairs: 2, hasFloorChocks: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Iron Deadlifter',
      values: { colorway: 'matte_iron_pro', accentColor: '#FF9E2C', barSpan: 2.00, platePairs: 3, hasFloorChocks: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'hex_dumbbell_rack',
    'kettlebell_set',
    'power_squat_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iwf_competition', 'matte_iron_pro', 'cyber_neon_gym'], 'iwf_competition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barSpan = clamp(options.barSpan, 1.70, 2.20, 2.10);
  const platePairs = clampInt(options.platePairs, 1, 3, 2);
  const hasFloorChocks = options.hasFloorChocks !== undefined ? Boolean(options.hasFloorChocks) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, barSpan, platePairs, hasFloorChocks, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    iwf_competition: {
      plateA: '#C93B4B', plateB: '#2F6FD6', plateC: '#E5B23A',
      steel: '#BCC7D3', knurl: '#929EA9', brass: '#D4A24C',
      trim: '#2C323B', chock: '#353B45', glow: '#00E5FF'
    },
    matte_iron_pro: {
      plateA: '#3A404A', plateB: '#4B5360', plateC: '#636D7D',
      steel: '#AEB8C4', knurl: '#7E8794', brass: '#C79B4B',
      trim: '#252A32', chock: '#2E333B', glow: '#FF9E2C'
    },
    cyber_neon_gym: {
      plateA: '#2D3440', plateB: '#244A6E', plateC: '#49315C',
      steel: '#C2CFD9', knurl: '#7C8B99', brass: '#D8A84E',
      trim: '#1F242D', chock: '#262C36', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iwf_competition;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalLen = barSpan * S;
  const shaftHalfLen = totalLen * 0.305;
  const flangeThick = 0.032 * S;
  const sleeveStartX = shaftHalfLen + flangeThick;
  const sleeveLen = totalLen * 0.5 - sleeveStartX;
  const rShaft = 0.016 * S;
  const rKnurl = 0.0174 * S;
  const rBushing = 0.022 * S;
  const rFlange = 0.044 * S;
  const rSleeve = 0.027 * S;
  const rPlateMax = 0.225 * S;
  const rPlateSmall = 0.165 * S;
  const rHub = 0.072 * S;
  const plateThickA = 0.062 * S;
  const plateThickB = 0.052 * S;
  const plateThickC = 0.038 * S;
  const plateGap = 0.004 * S;
  const collarW = 0.044 * S;
  const rCollar = 0.042 * S;
  const chockSaddleY = 0.015 * S;
  const barCenterY = hasFloorChocks ? (rPlateMax + chockSaddleY - 0.004 * S) : rPlateMax;

  const L = strictLayout({
    S, totalLen, shaftHalfLen, flangeThick, sleeveStartX, sleeveLen,
    rShaft, rKnurl, rBushing, rFlange, rSleeve, rPlateMax, rPlateSmall, rHub,
    plateThickA, plateThickB, plateThickC, plateGap, collarW, rCollar,
    chockSaddleY, barCenterY
  });

  const weathering = roleProfile.weatheringPreset || 'subtle';
  const matPlateA = makeMat('mat_barbell_plate_a', 'primary_surface', {
    color: pal.plateA, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y', weathering
  });
  const matPlateB = makeMat('mat_barbell_plate_b', 'secondary_trim', {
    color: pal.plateB, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y', weathering
  });
  const matPlateC = makeMat('mat_barbell_plate_c', 'secondary_trim', {
    color: pal.plateC, roughness: 0.82, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y', weathering
  });
  const matSteel = makeMat('mat_barbell_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', aoAxis: 'radial_y'
  });
  const matKnurl = makeMat('mat_barbell_knurl', 'metal_hardware', {
    color: pal.knurl, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'knurled_grip', aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_barbell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_barbell_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering
  });
  const matChock = makeMat('mat_barbell_chock', 'stone_mineral', {
    color: pal.chock, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering
  });
  const matGlow = makeMat('mat_barbell_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iwf_competition;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barbell_plate_a) matByName.mat_barbell_plate_a.color.set(p.plateA);
    if (matByName.mat_barbell_plate_b) matByName.mat_barbell_plate_b.color.set(p.plateB);
    if (matByName.mat_barbell_plate_c) matByName.mat_barbell_plate_c.color.set(p.plateC);
    if (matByName.mat_barbell_steel) matByName.mat_barbell_steel.color.set(p.steel);
    if (matByName.mat_barbell_knurl) matByName.mat_barbell_knurl.color.set(p.knurl);
    if (matByName.mat_barbell_brass) matByName.mat_barbell_brass.color.set(p.brass);
    if (matByName.mat_barbell_trim) matByName.mat_barbell_trim.color.set(p.trim);
    if (matByName.mat_barbell_chock) matByName.mat_barbell_chock.color.set(p.chock);
    if (matByName.mat_barbell_glow) {
      matByName.mat_barbell_glow.color.set(g);
      setDayEmissive(matByName.mat_barbell_glow, g, 0.20);
      setNightEmissive(matByName.mat_barbell_glow, g, 1.45);
    }
  });

  const segShaft = lodSeg(16, 10);
  const segPlate = lodSeg(26, 16);
  const segSmall = lodSeg(12, 8);

  const shaftGeo = makeLatheProfile([
    [0, -L.shaftHalfLen],
    [L.rShaft, -L.shaftHalfLen],
    [L.rShaft, L.shaftHalfLen],
    [0, L.shaftHalfLen]
  ], segShaft);
  const shaftMesh = markNamedPart(makeMesh('barbell_shaft', shaftGeo, matSteel));
  shaftMesh.rotation.z = -Math.PI * 0.5;
  shaftMesh.position.set(0, L.barCenterY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const centerKnurlHalf = 0.065 * S;
  const centerKnurlGeo = makeLatheProfile([
    [0, -centerKnurlHalf],
    [L.rShaft, -centerKnurlHalf],
    [L.rKnurl, -centerKnurlHalf + 0.004 * S],
    [L.rKnurl, centerKnurlHalf - 0.004 * S],
    [L.rShaft, centerKnurlHalf],
    [0, centerKnurlHalf]
  ], segShaft);
  const centerKnurl = makeMesh('barbell_knurl_center', centerKnurlGeo, matKnurl);
  centerKnurl.rotation.z = -Math.PI * 0.5;
  centerKnurl.position.set(0, L.barCenterY, 0);
  animGroup.add(centerKnurl);
  centerKnurlGeo.dispose();

  const sideKnurlLen = Math.max(0.24 * S, L.shaftHalfLen * 0.54);
  const sideKnurlInner = L.shaftHalfLen * 0.30;
  const sideKnurlRingOffset = sideKnurlLen * 0.56;
  const sideKnurlGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft, 0],
    [L.rKnurl, 0.004 * S],
    [L.rKnurl, sideKnurlRingOffset - 0.005 * S],
    [L.rShaft + 0.0004 * S, sideKnurlRingOffset - 0.003 * S],
    [L.rShaft + 0.0004 * S, sideKnurlRingOffset + 0.003 * S],
    [L.rKnurl, sideKnurlRingOffset + 0.005 * S],
    [L.rKnurl, sideKnurlLen - 0.004 * S],
    [L.rShaft, sideKnurlLen],
    [0, sideKnurlLen]
  ], segShaft);

  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft, 0],
    [L.rBushing, 0.004 * S],
    [L.rBushing, 0.016 * S],
    [L.rFlange * 0.72, 0.020 * S],
    [0, 0.020 * S]
  ], segShaft);

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rBushing, 0],
    [L.rFlange - 0.004 * S, 0.004 * S],
    [L.rFlange, 0.009 * S],
    [L.rFlange, L.flangeThick - 0.006 * S],
    [L.rFlange - 0.004 * S, L.flangeThick],
    [L.rSleeve, L.flangeThick],
    [0, L.flangeThick]
  ], segShaft);

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve, 0],
    [L.rSleeve, L.sleeveLen - 0.014 * S],
    [L.rSleeve - 0.003 * S, L.sleeveLen - 0.010 * S],
    [L.rSleeve - 0.003 * S, L.sleeveLen - 0.006 * S],
    [L.rSleeve - 0.001 * S, L.sleeveLen - 0.004 * S],
    [L.rSleeve - 0.004 * S, L.sleeveLen],
    [0, L.sleeveLen]
  ], segShaft);

  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSleeve * 0.56, 0],
    [L.rSleeve * 0.56, 0.006 * S],
    [L.rSleeve * 0.44, 0.009 * S],
    [0, 0.009 * S]
  ], segSmall);

  const buildPlateGeo = (rOut, thick) => {
    const bevel = 0.010 * S;
    const lipW = 0.026 * S;
    const dishD = 0.006 * S;
    return makeLatheProfile([
      [0, 0],
      [L.rHub, 0],
      [L.rHub, dishD],
      [rOut - lipW, dishD],
      [rOut - lipW * 0.55, 0],
      [rOut - bevel, 0],
      [rOut, bevel],
      [rOut, thick - bevel],
      [rOut - bevel, thick],
      [rOut - lipW * 0.55, thick],
      [rOut - lipW, thick - dishD],
      [L.rHub, thick - dishD],
      [L.rHub, thick],
      [0, thick]
    ], segPlate);
  };

  const buildHubGeo = (thick) => {
    const tOut = thick + 0.004 * S;
    return makeLatheProfile([
      [0, -0.002 * S],
      [L.rHub * 0.92, -0.002 * S],
      [L.rHub, 0.003 * S],
      [L.rHub, tOut - 0.005 * S],
      [L.rHub * 0.92, tOut],
      [0, tOut]
    ], segShaft);
  };

  const plateGeoA = buildPlateGeo(L.rPlateMax, L.plateThickA);
  const hubGeoA = buildHubGeo(L.plateThickA);
  const plateGeoB = buildPlateGeo(L.rPlateMax, L.plateThickB);
  const hubGeoB = buildHubGeo(L.plateThickB);
  const plateGeoC = buildPlateGeo(L.rPlateSmall, L.plateThickC);
  const hubGeoC = buildHubGeo(L.plateThickC);
  const hubBoltGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.006 * S, 6);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar - 0.005 * S, 0],
    [L.rCollar, 0.006 * S],
    [L.rCollar, L.collarW * 0.36],
    [L.rCollar - 0.003 * S, L.collarW * 0.42],
    [L.rCollar - 0.003 * S, L.collarW * 0.58],
    [L.rCollar, L.collarW * 0.64],
    [L.rCollar, L.collarW - 0.006 * S],
    [L.rCollar - 0.005 * S, L.collarW],
    [0, L.collarW]
  ], segShaft);

  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, 0], [0.012 * S, 0], [0.018 * S, 0.048 * S], [0.006 * S, 0.058 * S], [-0.014 * S, 0.052 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const collarLedGeo = makeLatheProfile([
    [L.rCollar - 0.002 * S, L.collarW * 0.43],
    [L.rCollar + 0.0012 * S, L.collarW * 0.45],
    [L.rCollar + 0.0012 * S, L.collarW * 0.55],
    [L.rCollar - 0.002 * S, L.collarW * 0.57]
  ], segShaft);

  const outerLabelKg = platePairs === 1 ? '25 KG' : (platePairs === 2 ? '20 KG' : '10 KG');
  const matPlateDecal = makeCanvasDecal('mat_barbell_plate_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.90)';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText(outerLabelKg, cx, cy - r * 0.67, w * 0.48);

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('OLYMPIC', cx, cy + r * 0.69, w * 0.52);

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('IWF', cx - r * 0.69, cy, w * 0.22);
    ctx2d.fillText('PRO', cx + r * 0.69, cy, w * 0.22);
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const plateSpecs = [
    { idx: 1, geo: plateGeoA, hubGeo: hubGeoA, mat: matPlateA, thick: L.plateThickA, rOut: L.rPlateMax }
  ];
  if (platePairs >= 2) {
    plateSpecs.push({ idx: 2, geo: plateGeoB, hubGeo: hubGeoB, mat: matPlateB, thick: L.plateThickB, rOut: L.rPlateMax });
  }
  if (platePairs >= 3) {
    plateSpecs.push({ idx: 3, geo: plateGeoC, hubGeo: hubGeoC, mat: matPlateC, thick: L.plateThickC, rOut: L.rPlateSmall });
  }

  let sleeveLPivot = null;
  let sleeveRPivot = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rotZ = -sgn * Math.PI * 0.5;

    const knurl = makeMesh(`barbell_knurl_${tag}`, sideKnurlGeo, matKnurl);
    knurl.rotation.z = rotZ;
    knurl.position.set(sgn * sideKnurlInner, L.barCenterY, 0);
    animGroup.add(knurl);

    const bushing = makeMesh(`sleeve_bushing_${tag}`, bushingGeo, matBrass);
    bushing.rotation.z = rotZ;
    bushing.position.set(sgn * (L.shaftHalfLen - 0.018 * S), L.barCenterY, 0);
    animGroup.add(bushing);

    const flange = markNamedPart(makeMesh(`sleeve_flange_${tag}`, flangeGeo, matSteel));
    flange.rotation.z = rotZ;
    flange.position.set(sgn * L.shaftHalfLen, L.barCenterY, 0);
    animGroup.add(flange);

    const sleevePivot = markNamedPart(mountPivotAtLocal(`sleeve_${tag}_pivot`, animGroup, [sgn * L.sleeveStartX, L.barCenterY, 0], {
      role: 'sleeve_spin',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    if (sgn > 0) sleeveLPivot = sleevePivot;
    else sleeveRPivot = sleevePivot;

    const sleeveBar = markNamedPart(makeMesh(`sleeve_barrel_${tag}`, sleeveGeo, matSteel));
    sleeveBar.rotation.z = rotZ;
    sleevePivot.add(sleeveBar);

    const endCap = makeMesh(`sleeve_endcap_${tag}`, endCapGeo, matBrass);
    endCap.rotation.z = rotZ;
    endCap.position.set(sgn * (L.sleeveLen - 0.001 * S), 0, 0);
    sleevePivot.add(endCap);

    let cursorX = 0.004 * S;
    let outerPlateMesh = null;
    let outerPlateRadius = L.rPlateMax;

    for (const ps of plateSpecs) {
      const plate = markNamedPart(makeMesh(`plate_${tag}_${ps.idx}`, ps.geo, ps.mat));
      plate.rotation.z = rotZ;
      plate.position.set(sgn * cursorX, 0, 0);
      sleevePivot.add(plate);

      const hub = makeMesh(`plate_hub_${tag}_${ps.idx}`, ps.hubGeo, matSteel);
      hub.rotation.z = rotZ;
      hub.position.set(sgn * cursorX, 0, 0);
      sleevePivot.add(hub);

      const boltRingR = L.rHub * 0.72;
      const boltX = sgn * (cursorX + ps.thick + 0.002 * S);
      for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
        const bolt = makeMesh(`plate_bolt_${tag}_${ps.idx}_${bi + 1}`, hubBoltGeo, matTrim);
        bolt.rotation.z = rotZ;
        bolt.position.set(boltX, Math.sin(ang) * boltRingR, Math.cos(ang) * boltRingR);
        sleevePivot.add(bolt);
      }

      outerPlateMesh = plate;
      outerPlateRadius = ps.rOut;
      cursorX += ps.thick + L.plateGap;
    }

    if (outerPlateMesh) {
      const decalSize = outerPlateRadius * 1.66;
      mountSurfaceDecal(`plate_stamp_${tag}`, outerPlateMesh, matPlateDecal, [decalSize, decalSize], {
        face: sgn > 0 ? '+x' : '-x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: sleevePivot
      });
    }

    const collarX = cursorX + 0.002 * S;
    const collar = markNamedPart(makeMesh(`collar_body_${tag}`, collarGeo, matTrim));
    collar.rotation.z = rotZ;
    collar.position.set(sgn * collarX, 0, 0);
    sleevePivot.add(collar);

    const collarLed = makeMesh(`collar_led_${tag}`, collarLedGeo, matGlow, false);
    collarLed.rotation.z = rotZ;
    collarLed.position.set(sgn * collarX, 0, 0);
    sleevePivot.add(collarLed);

    const lever = makeMesh(`collar_lever_${tag}`, leverGeo, matBrass);
    lever.position.set(sgn * (collarX + L.collarW * 0.5), L.rCollar - 0.006 * S, 0.010 * S);
    lever.rotation.x = 0.28;
    sleevePivot.add(lever);
  }

  sideKnurlGeo.dispose();
  bushingGeo.dispose();
  flangeGeo.dispose();
  sleeveGeo.dispose();
  endCapGeo.dispose();
  plateGeoA.dispose();
  hubGeoA.dispose();
  plateGeoB.dispose();
  hubGeoB.dispose();
  plateGeoC.dispose();
  hubGeoC.dispose();
  hubBoltGeo.dispose();
  collarGeo.dispose();
  leverGeo.dispose();
  collarLedGeo.dispose();

  const podX = L.shaftHalfLen - 0.052 * S;
  const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.046 * S, 0.044 * S, 0.008 * S, 2, 2.5));
  const podHousing = markNamedPart(makeMesh('barbell_sensor_pod', podHousingGeo, matTrim));
  podHousing.position.set(podX, L.barCenterY + 0.006 * S, 0.004 * S);
  animGroup.add(podHousing);
  podHousingGeo.dispose();

  const podLedGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  const podLed = makeMesh('barbell_sensor_led', podLedGeo, matGlow, false);
  podLed.position.set(podX, L.barCenterY + 0.016 * S, 0.025 * S);
  animGroup.add(podLed);
  podLedGeo.dispose();

  if (hasFloorChocks) {
    const chockW = (platePairs >= 2 ? (L.plateThickA + L.plateThickB + L.plateGap) : L.plateThickA) + 0.026 * S;
    const chockCenterX = L.sleeveStartX + 0.004 * S + (platePairs >= 2 ? (L.plateThickA + L.plateThickB + L.plateGap) * 0.5 : L.plateThickA * 0.5);
    const chockGeo = makeBeveledExtrude([
      [-0.142 * S, 0],
      [0.142 * S, 0],
      [0.132 * S, 0.058 * S],
      [0.092 * S, 0.036 * S],
      [0.052 * S, 0.019 * S],
      [0, L.chockSaddleY],
      [-0.052 * S, 0.019 * S],
      [-0.092 * S, 0.036 * S],
      [-0.132 * S, 0.058 * S]
    ], chockW, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(chockW + 0.012 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.6));
    const chockBoltGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * chockCenterX;
      const chock = markNamedPart(makeMesh(`floor_chock_${tag}`, chockGeo, matChock));
      chock.position.set(cx, 0, 0);
      animGroup.add(chock);

      for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const gusset = makeMesh(`chock_gusset_${tag}_${zTag}`, gussetGeo, matTrim);
        gusset.position.set(cx, 0.020 * S, sz * 0.128 * S);
        animGroup.add(gusset);

        const bolt = makeMesh(`chock_bolt_${tag}_${zTag}`, chockBoltGeo, matBrass);
        bolt.position.set(cx, 0.024 * S, sz * 0.143 * S);
        animGroup.add(bolt);
      }
    }
    chockGeo.dispose();
    gussetGeo.dispose();
    chockBoltGeo.dispose();
  }

  addSocket('grip_l', animGroup, [L.shaftHalfLen * 0.52, L.barCenterY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('grip_r', animGroup, [-L.shaftHalfLen * 0.52, L.barCenterY, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.barCenterY + L.rKnurl, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (sleeveLPivot) {
    addSocket('sleeve_end_l', sleeveLPivot, [L.sleeveLen, 0, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }
  if (sleeveRPivot) {
    addSocket('sleeve_end_r', sleeveRPivot, [-L.sleeveLen, 0, 0], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider(shaftMesh, { name: 'col_barbell_shaft', type: 'box', parentNode: animGroup, layer: 'equipment' });
  if (sleeveLPivot) {
    addAutoCollider(sleeveLPivot, { name: 'col_barbell_plates_l', type: 'box', parentNode: sleeveLPivot, layer: 'equipment' });
  }
  if (sleeveRPivot) {
    addAutoCollider(sleeveRPivot, { name: 'col_barbell_plates_r', type: 'box', parentNode: sleeveRPivot, layer: 'equipment' });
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