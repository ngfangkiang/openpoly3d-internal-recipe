// Asset: bee_smoker_tool | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan cylindrical bee smoker with hollow ember firebox, hinged conical spout lid, heat-shield cage & pleated leather bellows.

export const meta = {
  id: 'bee_smoker_tool',
  name: 'Artisan Bee Smoker Tool',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['beekeeping', 'apiary', 'smoker', 'crafting', 'tool', 'honey', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow firebox cavity for fuel bundles, burlap, or ember status VFX',
    vfx_exhaust: 'Conical spout nozzle tip for continuous curling smoke plume VFX',
    grip: 'Rear wooden bellows paddle grip for handheld beekeeper tool attachment',
    top_stack: 'Top crown of closed conical nozzle for small prop attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_copper',
      options: ['brushed_copper', 'stainless_apiary', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chamberHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.40,
      step: 0.02
    },
    hasHeatGuard: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Apiary Smoker',
      values: { colorway: 'brushed_copper', accentColor: '', chamberHeight: 0.30, hasHeatGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Smoker',
      values: { colorway: 'stainless_apiary', accentColor: '', chamberHeight: 0.22, hasHeatGuard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vintage Smoker',
      values: { colorway: 'vintage_brass', accentColor: '', chamberHeight: 0.40, hasHeatGuard: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Ember Smoker',
      values: { colorway: 'brushed_copper', accentColor: '#FF6B1A', chamberHeight: 0.32, hasHeatGuard: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Tall Field Smoker',
      values: { colorway: 'stainless_apiary', accentColor: '#FF9E2C', chamberHeight: 0.34, hasHeatGuard: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_langstroth_beehive',
    'stainless_hive_tool',
    'glass_honey_jar',
    'honeycomb_wooden_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_copper', 'stainless_apiary', 'vintage_brass'], 'brushed_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chamberHeight = clamp(options.chamberHeight, 0.22, 0.40, 0.30);
  const hasHeatGuard = options.hasHeatGuard !== undefined ? Boolean(options.hasHeatGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chamberHeight, hasHeatGuard, openAmount, nightMode, scale: scaleVal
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
    brushed_copper:   { metal: '#C8764B', brass: '#D4A24C', iron: '#3A414A', wood: '#8C5A34', leather: '#6E3F24', ash: '#2B2A2C', ember: '#FF6B1A' },
    stainless_apiary: { metal: '#B8C4D0', brass: '#D4A24C', iron: '#3E4652', wood: '#A87746', leather: '#825232', ash: '#2E3035', ember: '#FF9E2C' },
    vintage_brass:    { metal: '#C49642', brass: '#E0B45A', iron: '#32363E', wood: '#5E3A22', leather: '#6B2D2B', ash: '#262426', ember: '#FF5722' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_copper;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const chamberH = chamberHeight * S;
  const rChamber = 0.112 * S;
  const rInner = rChamber - 0.014 * S;
  const rGuard = rChamber + 0.028 * S;
  const chamberZ = 0.056 * S;
  const lidH = 0.165 * S;
  const rSpout = 0.032 * S;
  const lidHingeY = chamberH;
  const lidHingeZ = chamberZ - rChamber;
  const bellowsW = 0.152 * S;
  const bellowsH = chamberH * 0.74;
  const bellowsBotY = 0.028 * S;
  const boardThick = 0.016 * S;
  const bellowsInnerZ = chamberZ - rChamber - 0.038 * S;
  const bellowsSplayRad = 0.27;
  const L = strictLayout({
    S, chamberH, rChamber, rInner, rGuard, chamberZ, lidH, rSpout,
    lidHingeY, lidHingeZ, bellowsW, bellowsH, bellowsBotY, boardThick,
    bellowsInnerZ, bellowsSplayRad, hasHeatGuard
  });

  const matMetal = makeMat('mat_smoker_metal', 'primary_surface', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_smoker_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_smoker_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matAsh = makeMat('mat_fuel_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.02
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_copper;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_smoker_metal) matByName.mat_smoker_metal.color.set(p.metal);
    if (matByName.mat_smoker_brass) matByName.mat_smoker_brass.color.set(p.brass);
    if (matByName.mat_smoker_iron) matByName.mat_smoker_iron.color.set(p.iron);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_fuel_ash) matByName.mat_fuel_ash.color.set(p.ash);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.28);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.65);
    }
  });

  // 1. Hollow Fire Chamber Cylinder (watertight double-walled lathe)
  const segRadial = lodSeg(24, 14);
  const chamberPts = [
    [0, 0],
    [L.rChamber + 0.012 * S, 0],
    [L.rChamber + 0.014 * S, 0.012 * S],
    [L.rChamber + 0.008 * S, 0.024 * S],
    [L.rChamber, 0.032 * S],
    [L.rChamber, L.chamberH - 0.016 * S],
    [L.rChamber + 0.009 * S, L.chamberH - 0.007 * S],
    [L.rChamber + 0.006 * S, L.chamberH],
    [L.rInner, L.chamberH],
    [L.rInner, 0.056 * S],
    [0, 0.056 * S]
  ];
  const chamberGeo = makeLatheProfile(chamberPts, segRadial, null, 38);
  const chamberMesh = markNamedPart(makeMesh('smoker_chamber', chamberGeo, matMetal));
  chamberMesh.position.set(0, 0, L.chamberZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Rolled brass reinforcement bands & domed rivets on chamber
  const bandGeo = new THREE.TorusGeometry(L.rChamber + 0.004 * S, 0.0075 * S, 8, segRadial);
  for (const [bIdx, byFrac] of [[1, 0.22], [2, 0.80]]) {
    const band = makeMesh(`chamber_band_${bIdx}`, bandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.chamberH * byFrac, L.chamberZ);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const rRivet = 0.0065 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`chamber_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.sin(ang) * (L.rChamber + 0.003 * S),
      L.chamberH * 0.80,
      L.chamberZ + Math.cos(ang) * (L.rChamber + 0.003 * S)
    );
    animGroup.add(rv);
  }

  // Front brass apiary medallion bezel + 256px circular crest decal
  const rBadge = 0.036 * S;
  const badgePts = [
    [0, 0],
    [rBadge + 0.005 * S, 0],
    [rBadge + 0.005 * S, 0.009 * S],
    [rBadge, 0.013 * S],
    [0, 0.013 * S]
  ];
  const badgeGeo = makeLatheProfile(badgePts, 18, null, 35);
  const badgeMesh = markNamedPart(makeMesh('apiary_badge_bezel', badgeGeo, matBrass));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.chamberH * 0.52, L.chamberZ + L.rChamber - 0.004 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_apiary_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3C2814';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C957';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 - Math.PI / 6;
      const px = cx + Math.cos(a) * w * 0.24;
      const py = cy - h * 0.04 + Math.sin(a) * h * 0.24;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE28A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APIARY', cx, cy + h * 0.27, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('apiary_badge_emblem', badgeMesh, matBadgeDecal, [rBadge * 1.76, rBadge * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Interior Fire Grate & Smoldering Ember Bed
  const gratePts = [
    [0, 0],
    [L.rInner - 0.006 * S, 0],
    [L.rInner - 0.006 * S, 0.010 * S],
    [0, 0.010 * S]
  ];
  const grateGeo = makeLatheProfile(gratePts, 16, null, 40);
  const grateMesh = markNamedPart(makeMesh('firebox_grate', grateGeo, matIron));
  grateMesh.position.set(0, 0.062 * S, L.chamberZ);
  animGroup.add(grateMesh);
  grateGeo.dispose();

  const ashMoundGeo = makeSmoothBlob(L.rInner * 0.68, {
    wSeg: 12, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.44, scaleZ: 1.0, seed: 19
  });
  const ashMound = markNamedPart(makeMesh('smoldering_fuel_bed', ashMoundGeo, matAsh));
  ashMound.position.set(0, 0.088 * S, L.chamberZ);
  animGroup.add(ashMound);
  ashMoundGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const emberSpots = [
    [-0.032, 0.016, 0.022],
    [0.028, 0.020, 0.014],
    [0.004, 0.026, -0.024],
    [-0.022, 0.014, -0.028],
    [0.034, 0.012, -0.012]
  ];
  for (const [ei, [ex, ey, ez]] of emberSpots.entries()) {
    const em = makeMesh(`glowing_ember_${ei + 1}`, emberGeo, matEmber, false);
    em.position.set(ex * S, 0.094 * S + ey * S, L.chamberZ + ez * S);
    em.rotation.set(0.5 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(em);
  }
  emberGeo.dispose();

  // 3. Optional Wrap-Around Heat-Shield Cage & Side Hive Hanging Hook
  if (L.hasHeatGuard) {
    const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.0055 * S, 8, segRadial);
    const guardYBot = L.chamberH * 0.17;
    const guardYTop = L.chamberH * 0.85;
    for (const [gIdx, gy] of [[1, guardYBot], [2, guardYTop]]) {
      const gr = markNamedPart(makeMesh(`heat_guard_ring_${gIdx}`, guardRingGeo, matIron));
      gr.rotation.x = Math.PI * 0.5;
      gr.position.set(0, gy, L.chamberZ);
      animGroup.add(gr);
    }
    guardRingGeo.dispose();

    // 7 vertical guard bars around front & sides (leaving rear -Z open for bellows brackets)
    const barAnglesDeg = [-132, -92, -52, 0, 52, 92, 132];
    for (const [bi, deg] of barAnglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const bx = Math.sin(rad) * L.rGuard;
      const bz = L.chamberZ + Math.cos(rad) * L.rGuard;
      makeStrutBetween(
        `heat_guard_bar_${bi + 1}`,
        [bx, guardYBot, bz],
        [bx, guardYTop, bz],
        0.0048 * S,
        matIron,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // 4 solid standoff lugs anchoring heat guard into chamber barrel
    for (const [si, deg] of [[-110, guardYBot], [110, guardYBot], [-110, guardYTop], [110, guardYTop]].entries()) {
      const rad = (deg[0] * Math.PI) / 180;
      const sy = deg[1];
      makeStrutBetween(
        `heat_guard_standoff_${si + 1}`,
        [Math.sin(rad) * (L.rChamber - 0.008 * S), sy, L.chamberZ + Math.cos(rad) * (L.rChamber - 0.008 * S)],
        [Math.sin(rad) * L.rGuard, sy, L.chamberZ + Math.cos(rad) * L.rGuard],
        0.0065 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Asymmetric J-shaped hive-frame hanging hook on +X side
    const hookPts = [
      [L.rGuard - 0.004 * S, guardYTop - 0.012 * S, L.chamberZ + 0.012 * S],
      [L.rGuard + 0.030 * S, guardYTop + 0.006 * S, L.chamberZ + 0.012 * S],
      [L.rGuard + 0.044 * S, guardYTop - 0.018 * S, L.chamberZ + 0.012 * S],
      [L.rGuard + 0.040 * S, guardYTop - 0.068 * S, L.chamberZ + 0.012 * S],
      [L.rGuard + 0.024 * S, guardYTop - 0.078 * S, L.chamberZ + 0.012 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0065 * S, 16, 8, { profile: 'round', capEnds: true });
    const hookMesh = markNamedPart(makeMesh('hive_hanging_hook', hookGeo, matBrass));
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // 4. Articulated Hinged Conical Nozzle Lid (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  // Cast rear hinge knuckle barrel centered on pivot axis
  const knucklePts = [
    [0, -0.028 * S],
    [0.013 * S, -0.028 * S],
    [0.013 * S, 0.028 * S],
    [0, 0.028 * S]
  ];
  const knuckleGeo = makeLatheProfile(knucklePts, 12, null, 35);
  const knuckleMesh = markNamedPart(makeMesh('lid_hinge_knuckle', knuckleGeo, matIron));
  knuckleMesh.rotation.z = Math.PI * 0.5;
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  // Hollow watertight conical lid dome sitting coaxially over chamber
  const lidDomePts = [
    [L.rInner + 0.002 * S, -0.006 * S],
    [L.rChamber + 0.011 * S, -0.006 * S],
    [L.rChamber + 0.013 * S, 0.014 * S],
    [L.rChamber + 0.004 * S, 0.024 * S],
    [L.rChamber * 0.72, L.lidH * 0.42],
    [L.rSpout + 0.012 * S, L.lidH * 0.86],
    [L.rSpout + 0.006 * S, L.lidH],
    [L.rSpout - 0.005 * S, L.lidH],
    [L.rSpout + 0.002 * S, L.lidH * 0.84],
    [L.rInner - 0.002 * S, 0.016 * S],
    [L.rInner + 0.002 * S, -0.006 * S]
  ];
  const lidDomeGeo = makeLatheProfile(lidDomePts, segRadial, null, 36);
  const lidDomeMesh = markNamedPart(makeMesh('smoker_conical_lid', lidDomeGeo, matMetal));
  lidDomeMesh.position.set(0, 0, L.rChamber);
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  // Angled smoke exhaust spout curving forward +Z
  const spoutPts = [
    [0, L.lidH - 0.012 * S, L.rChamber],
    [0, L.lidH + 0.028 * S, L.rChamber + 0.012 * S],
    [0, L.lidH + 0.056 * S, L.rChamber + 0.042 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [L.rSpout + 0.004 * S, L.rSpout, L.rSpout * 0.86], 12, 14, {
    profile: 'round',
    capEnds: false
  });
  const spoutMesh = markNamedPart(makeMesh('smoker_spout_nozzle', spoutGeo, matMetal));
  lidOffset.add(spoutMesh);
  spoutGeo.dispose();

  // Brass lip collar at spout exit + dark inner soot throat
  const spoutLipGeo = new THREE.TorusGeometry(L.rSpout * 0.86, 0.0055 * S, 8, 16);
  const spoutLip = makeMesh('spout_brass_lip', spoutLipGeo, matBrass);
  spoutLip.position.set(0, L.lidH + 0.056 * S, L.rChamber + 0.042 * S);
  spoutLip.rotation.x = Math.PI * 0.28;
  lidOffset.add(spoutLip);
  spoutLipGeo.dispose();

  const throatGeo = new THREE.SphereGeometry(L.rSpout * 0.72, 10, 8);
  const throatMesh = makeMesh('spout_inner_throat', throatGeo, matAsh, false);
  throatMesh.position.set(0, L.lidH + 0.042 * S, L.rChamber + 0.028 * S);
  lidOffset.add(throatMesh);
  throatGeo.dispose();

  // Front thumb-lift latch tab on lid rim (+Z)
  const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.018 * S], [0.022 * S, 0.018 * S], [0.016 * S, -0.022 * S], [-0.016 * S, -0.022 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lidTab = markNamedPart(makeMesh('lid_thumb_latch', tabGeo, matBrass));
  lidTab.position.set(0, 0.016 * S, L.rChamber * 2 + 0.014 * S);
  lidTab.rotation.x = -0.35;
  lidOffset.add(lidTab);
  tabGeo.dispose();

  // 5. Rear Wooden Paddle & Pleated Leather Accordion Bellows
  const paddle2D = [
    [-L.bellowsW * 0.34, 0],
    [L.bellowsW * 0.34, 0],
    [L.bellowsW * 0.50, L.bellowsH * 0.34],
    [L.bellowsW * 0.44, L.bellowsH * 0.86],
    [L.bellowsW * 0.24, L.bellowsH],
    [-L.bellowsW * 0.24, L.bellowsH],
    [-L.bellowsW * 0.44, L.bellowsH * 0.86],
    [-L.bellowsW * 0.50, L.bellowsH * 0.34]
  ];
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(paddle2D, L.boardThick, 0.004 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));

  // Fixed inner bellows board
  const innerBoard = markNamedPart(makeMesh('bellows_board_inner', paddleGeo, matWood));
  innerBoard.position.set(0, L.bellowsBotY, L.bellowsInnerZ);
  animGroup.add(innerBoard);

  // Heavy forged mounting brackets bridging inner board to fire chamber
  for (const [bIdx, by] of [[1, L.bellowsBotY + L.bellowsH * 0.20], [2, L.bellowsBotY + L.bellowsH * 0.78]]) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `bellows_bracket_${bIdx}_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.036 * S, by, L.bellowsInnerZ + L.boardThick * 0.2],
        [sx * 0.036 * S, by, L.chamberZ - L.rChamber + 0.012 * S],
        0.0085 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // Brass air-blast draft tube from bellows into lower firebox
  const draftPts = [
    [0, L.bellowsBotY + 0.042 * S, L.bellowsInnerZ + L.boardThick * 0.2],
    [0, L.bellowsBotY + 0.038 * S, L.chamberZ - L.rChamber + 0.014 * S]
  ];
  const draftGeo = makeTaperedTube(draftPts, [0.016 * S, 0.013 * S], 8, 12, { profile: 'round', capEnds: true });
  const draftTube = markNamedPart(makeMesh('bellows_air_draft_tube', draftGeo, matBrass));
  animGroup.add(draftTube);
  draftGeo.dispose();

  // Articulated outer bellows paddle (bellows_pivot at lower hinge edge)
  const bellowsPivot = markNamedPart(mountPivotAtLocal('bellows_pivot', animGroup, [0, L.bellowsBotY, L.bellowsInnerZ - L.boardThick * 0.5], {
    role: 'bellows_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 14] },
    defaultOpenRatio: 0.0
  }));
  const bellowsOffset = makeOffsetGroup(bellowsPivot, 'bellows_pose_offset', { rot: [-L.bellowsSplayRad, 0, 0] });

  const outerBoard = markNamedPart(makeMesh('bellows_board_outer', paddleGeo, matWood));
  outerBoard.position.set(0, 0, -L.boardThick * 0.5);
  bellowsOffset.add(outerBoard);
  paddleGeo.dispose();

  // Rear brass air-intake valve ring + leather flapper on outer paddle (back-3/4 focal detail)
  const valveRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 16);
  const valveRing = markNamedPart(makeMesh('bellows_intake_valve', valveRingGeo, matBrass));
  valveRing.position.set(0, L.bellowsH * 0.34, -L.boardThick - 0.002 * S);
  bellowsOffset.add(valveRing);
  valveRingGeo.dispose();

  const valveDiscGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.006 * S, 0.003 * S, 1, 2.5);
  const valveDisc = makeMesh('bellows_intake_flapper', valveDiscGeo, matIron);
  valveDisc.position.set(0, L.bellowsH * 0.34, -L.boardThick - 0.001 * S);
  bellowsOffset.add(valveDisc);
  valveDiscGeo.dispose();

  // Brass upholstery tacks around outer paddle rear perimeter
  for (const [ti, [tx, ty]] of [[-0.044, 0.28], [0.044, 0.28], [-0.048, 0.62], [0.048, 0.62], [0, 0.88]].entries()) {
    const tack = makeMesh(`bellows_tack_${ti + 1}`, rivetGeo, matBrass);
    tack.position.set(tx * S, L.bellowsH * ty, -L.boardThick - 0.001 * S);
    bellowsOffset.add(tack);
  }
  rivetGeo.dispose();

  // Sculpted 3-pleat leather accordion gusset bridging inner & outer paddles
  const sinSp = Math.sin(L.bellowsSplayRad);
  const cosSp = Math.cos(L.bellowsSplayRad);
  const zIn = L.bellowsInnerZ - L.boardThick * 0.15;
  const hTop = L.bellowsH * 0.92;
  const yTopOuter = L.bellowsBotY + hTop * cosSp;
  const zTopOuter = L.bellowsInnerZ - L.boardThick * 0.5 - hTop * sinSp;
  const zMidTop = (zIn + zTopOuter) * 0.5;
  const zPleatIn1 = zIn + (zTopOuter - zIn) * 0.26;
  const zPleatOut1 = zIn + (zTopOuter - zIn) * 0.50;
  const zPleatIn2 = zIn + (zTopOuter - zIn) * 0.74;

  const gusset2D = [
    [zIn, L.bellowsBotY + 0.008 * S],
    [zIn, L.bellowsBotY + hTop],
    [zPleatIn1, L.bellowsBotY + hTop - 0.016 * S],
    [zPleatOut1, L.bellowsBotY + hTop + 0.004 * S],
    [zPleatIn2, yTopOuter - 0.014 * S],
    [zTopOuter + 0.004 * S, yTopOuter],
    [L.bellowsInnerZ - L.boardThick * 0.55, L.bellowsBotY + 0.008 * S]
  ];
  const gussetGeo = makeBeveledExtrude(gusset2D, L.bellowsW * 0.82, 0.005 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  });
  const gussetMesh = markNamedPart(makeMesh('bellows_leather_accordion', gussetGeo, matLeather));
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  // Side accordion fold ribs for tactile stepped bellows relief
  for (const [pi, frac] of [[1, 0.34], [2, 0.66]].entries()) {
    const zRibTop = zIn + (zTopOuter - zIn) * frac;
    const zRibBot = L.bellowsInnerZ - L.boardThick * 0.35;
    const ribPts = [
      [L.bellowsW * 0.43, L.bellowsBotY + 0.016 * S, zRibBot],
      [L.bellowsW * 0.43, L.bellowsBotY + hTop * 0.94, zRibTop],
      [-L.bellowsW * 0.43, L.bellowsBotY + hTop * 0.94, zRibTop],
      [-L.bellowsW * 0.43, L.bellowsBotY + 0.016 * S, zRibBot]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.006 * S, 16, 8, { profile: 'round', capEnds: true });
    const ribMesh = makeMesh(`bellows_pleat_rib_${pi + 1}`, ribGeo, matLeather);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Brass bottom rubber/iron foot bumper under bellows hinge so tool sits balanced
  const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bellowsW * 0.62, L.bellowsBotY + 0.006 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const footBar = markNamedPart(makeMesh('bellows_rest_foot', footBarGeo, matIron));
  footBar.position.set(0, (L.bellowsBotY + 0.006 * S) * 0.5, zMidTop * 0.45 + L.bellowsInnerZ * 0.55);
  animGroup.add(footBar);
  footBarGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, 0.12 * S, L.chamberZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('vfx_exhaust', lidOffset, [0, L.lidH + 0.062 * S, L.rChamber + 0.048 * S], [-0.45, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('grip', bellowsOffset, [0, L.bellowsH * 0.52, -L.boardThick * 0.5], [0, Math.PI, 0], {
    provides: 'tool'
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.065 * S, L.rChamber + 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_smoker_body',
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