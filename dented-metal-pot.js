// Asset: dented_metal_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Hollow double-walled dented camp pot with buckled crease, riveted repair patches,
// bent side handles, forward-resting wire bail, hinged dented lid, optional stew+ladle, and base embers.

export const meta = {
  id: 'dented_metal_pot',
  name: 'Dented Metal Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'cooking', 'pot', 'metal', 'dented', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow metal pot cavity for stew, embers, or pickup items',
    top_stack: 'Top center of the hinged lid for stacking bowls, utensils, or small camp props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'charred_tin',
      options: ['charred_tin', 'weathered_copper', 'enamel_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dentSeverity: {
      type: 'number',
      group: 'proportion',
      default: 0.6,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    hasStewAndLadle: {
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
      label: 'Charred Camp Pot',
      values: { colorway: 'charred_tin', accentColor: '', dentSeverity: 0.6, hasStewAndLadle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Lightly Worn Enamel Pot',
      values: { colorway: 'enamel_camp', accentColor: '', dentSeverity: 0.2, hasStewAndLadle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Kettle',
      values: { colorway: 'weathered_copper', accentColor: '', dentSeverity: 0.8, hasStewAndLadle: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Campfire Simmer Pot',
      values: { colorway: 'charred_tin', accentColor: '#FF9E2C', dentSeverity: 0.6, hasStewAndLadle: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Battered Empty Relic',
      values: { colorway: 'weathered_copper', accentColor: '#00E5FF', dentSeverity: 1.0, hasStewAndLadle: false, openAmount: 0.35, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'wooden_soup_bowl',
    'enamel_camp_mug',
    'iron_tripod_hanger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeCurvedPatch,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['charred_tin', 'weathered_copper', 'enamel_camp'], 'charred_tin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dentSeverity = clamp(options.dentSeverity, 0.0, 1.0, 0.6);
  const hasStewAndLadle = options.hasStewAndLadle !== undefined ? Boolean(options.hasStewAndLadle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dentSeverity, hasStewAndLadle, openAmount, nightMode, scale: scaleVal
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
    charred_tin:      { metal: '#9AA4B0', soot: '#363A42', hardware: '#B89054', wood: '#8A5B36', stew: '#C45B28', veg: '#56A846', ember: '#FF9E2C' },
    weathered_copper: { metal: '#B86F48', soot: '#423632', hardware: '#D4A24C', wood: '#6E4726', stew: '#B84B24', veg: '#E2A83B', ember: '#FF842C' },
    enamel_camp:      { metal: '#3B6E8C', soot: '#2E343D', hardware: '#C8CFD8', wood: '#9C6B3F', stew: '#D47B2E', veg: '#62B04A', ember: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.charred_tin;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBase = 0.215 * S;
  const rBelly = 0.255 * S;
  const rRim = 0.242 * S;
  const wallThick = 0.022 * S;
  const rInner = rRim - wallThick;
  const potH = 0.34 * S;
  const floorH = 0.032 * S;
  const rimY = potH;
  const lidH = 0.092 * S;
  const rLid = rRim + 0.012 * S;
  const stewY = potH * 0.72;
  const dentAmt = dentSeverity * 0.026 * S;
  const L = strictLayout({
    S, rBase, rBelly, rRim, wallThick, rInner, potH, floorH, rimY, lidH, rLid, stewY, dentAmt
  });

  const matMetal = makeMat('mat_pot_metal', 'primary_surface', {
    color: pal.metal,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSoot = makeMat('mat_pot_soot', 'secondary_trim', {
    color: pal.soot,
    roughness: 0.88,
    metalness: 0.06,
    microTexture: true,
    microKind: 'stone'
  });
  const matHardware = makeMat('mat_pot_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matStew = makeMat('mat_pot_stew', 'organic_skin', {
    color: pal.stew,
    roughness: 0.14,
    metalness: 0.04,
    emissive: pal.stew,
    emissiveIntensity: nightMode ? 0.22 : 0.02,
    dayEmissive: pal.stew,
    dayEmissiveIntensity: 0.02,
    nightEmissive: pal.stew,
    nightEmissiveIntensity: 0.22
  });
  const matVeg = makeMat('mat_pot_veg', 'cloth_accent', {
    color: pal.veg,
    roughness: 0.44,
    metalness: 0.02
  });
  const matEmber = makeMat('mat_pot_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.18,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.charred_tin;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pot_metal) matByName.mat_pot_metal.color.set(p.metal);
    if (matByName.mat_pot_soot) matByName.mat_pot_soot.color.set(p.soot);
    if (matByName.mat_pot_hardware) matByName.mat_pot_hardware.color.set(p.hardware);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_veg) matByName.mat_pot_veg.color.set(p.veg);
    if (matByName.mat_pot_stew) {
      matByName.mat_pot_stew.color.set(p.stew);
      setDayEmissive(matByName.mat_pot_stew, p.stew, 0.02);
      setNightEmissive(matByName.mat_pot_stew, p.stew, 0.22);
    }
    if (matByName.mat_pot_ember) {
      matByName.mat_pot_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pot_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_pot_ember, eHex, 1.45);
    }
  });

  // 1. Hollow Double-Walled Pot Vessel (with buckled horizontal dent crease)
  const dentDip = L.dentAmt * 0.75;
  const potProfile = [
    [0, 0.008 * S],
    [L.rBase * 0.86, 0.008 * S],
    [L.rBase, 0.026 * S],
    [L.rBelly * 0.96, L.potH * 0.24],
    [L.rBelly - dentDip, L.potH * 0.44],
    [L.rBelly * 0.985, L.potH * 0.56],
    [L.rBelly * 0.96 - dentDip * 0.45, L.potH * 0.76],
    [L.rRim, L.potH * 0.94],
    [L.rRim + 0.011 * S, L.potH * 0.975],
    [L.rRim + 0.004 * S, L.potH],
    [L.rInner, L.potH * 0.985],
    [L.rInner - 0.006 * S, L.potH * 0.50],
    [L.rBase - L.wallThick, L.floorH + 0.012 * S],
    [L.rBase * 0.80, L.floorH],
    [0, L.floorH]
  ];
  const potBodyGeo = makeLatheProfile(potProfile, lodSeg(28, 16));
  const potBody = markNamedPart(makeMesh('pot_body', potBodyGeo, matMetal));
  potBody.userData.aoOccluder = false;
  animGroup.add(potBody);
  potBodyGeo.dispose();

  // 2. Charred Soot Bottom Ring (grounds pot at y = 0)
  const sootProfile = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase + 0.006 * S, 0.022 * S],
    [L.rBelly * 0.955 + 0.005 * S, L.potH * 0.21],
    [L.rBase * 0.92, L.potH * 0.22],
    [0, 0.014 * S]
  ];
  const sootGeo = makeLatheProfile(sootProfile, lodSeg(24, 14));
  const sootBase = markNamedPart(makeMesh('pot_soot_base', sootGeo, matSoot));
  animGroup.add(sootBase);
  sootGeo.dispose();

  // 3. Slightly Warped Rolled Rim Bead (asymmetric dent wave around perimeter)
  const rimPts = [];
  const rimSegs = lodSeg(28, 16);
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const dent1 = Math.exp(-Math.pow(a - 0.62, 2) / 0.16) * L.dentAmt * 0.65;
    const dent2 = Math.exp(-Math.pow(a - 3.85, 2) / 0.20) * L.dentAmt * 0.50;
    const rAt = L.rRim + 0.009 * S - dent1 - dent2;
    const yAt = L.rimY - (dent1 + dent2) * 0.28;
    rimPts.push([Math.sin(a) * rAt, yAt, Math.cos(a) * rAt]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.0125 * S, { closed: true, tubularSeg: rimSegs, radialSeg: 8 });
  const rolledRim = markNamedPart(makeMesh('pot_rolled_rim', rimGeo, matHardware));
  animGroup.add(rolledRim);
  rimGeo.dispose();

  // 4. Buckled Mid-Belly Reinforcement Seam Band (accentuates asymmetric dent silhouette)
  const bandPts = [];
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const dentFront = Math.exp(-Math.pow(a - 0.55, 2) / 0.22) * L.dentAmt * 0.95;
    const dentBack = Math.exp(-Math.pow(a - 3.92, 2) / 0.24) * L.dentAmt * 0.80;
    const rAt = L.rBelly - dentDip + 0.007 * S - dentFront - dentBack;
    const yAt = L.potH * 0.44 + Math.sin(a * 2.0) * L.dentAmt * 0.22;
    bandPts.push([Math.sin(a) * rAt, yAt, Math.cos(a) * rAt]);
  }
  const bellyBandGeo = makeTaperedTube(bandPts, 0.0095 * S, { closed: true, profile: 'd_trim', tubularSeg: rimSegs, radialSeg: 8 });
  const bellyBand = markNamedPart(makeMesh('pot_dent_crease_band', bellyBandGeo, matSoot));
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // 5. Riveted Tin/Copper Repair Patches (Front-Left & Back-Right for 4-view detail)
  const patchGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.088 * S, 0.009 * S, 2.2 / S, 0.25 / S, { segX: 8, segY: 6, oval: 0.22 }));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const patchDefs = [
    { name: 'pot_patch_front', az: -0.52, y: L.potH * 0.62, tiltZ: 0.10 + dentSeverity * 0.08 },
    { name: 'pot_patch_back', az: 2.52, y: L.potH * 0.52, tiltZ: -0.09 - dentSeverity * 0.07 }
  ];
  for (const [pIdx, pDef] of patchDefs.entries()) {
    const rSurf = L.rBelly * 0.975 - dentDip * 0.4;
    const patch = markNamedPart(makeMesh(pDef.name, patchGeo, matHardware));
    patch.position.set(Math.sin(pDef.az) * rSurf, pDef.y, Math.cos(pDef.az) * rSurf);
    patch.rotation.set(0, pDef.az, pDef.tiltZ);
    animGroup.add(patch);

    for (const [rIdx, ox, oy] of [[1, -0.038, 0.026], [2, 0.038, 0.026], [3, -0.038, -0.026], [4, 0.038, -0.026]]) {
      const riv = makeMesh(`pot_patch_rivet_${pIdx + 1}_${rIdx}`, rivetGeo, matSoot);
      const localX = ox * S;
      const localY = oy * S;
      const rOut = rSurf + 0.005 * S;
      const aOff = pDef.az + localX / rOut;
      riv.position.set(Math.sin(aOff) * rOut, pDef.y + localY, Math.cos(aOff) * rOut);
      animGroup.add(riv);
    }
  }
  patchGeo.dispose();

  // 6. Side Riveted Ear Lugs & Bent Loop Handles (Right handle crooked by dentSeverity)
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.026 * S], [0.032 * S, -0.026 * S], [0.024 * S, 0.044 * S], [-0.024 * S, 0.044 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const lug = markNamedPart(makeMesh(`pot_lug_${side}`, lugGeo, matHardware));
    lug.position.set(sx * (L.rRim - 0.002 * S), L.potH * 0.84, 0);
    animGroup.add(lug);

    for (const rz of [-0.016 * S, 0.016 * S]) {
      const lugRiv = makeMesh(`pot_lug_rivet_${side}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matSoot);
      lugRiv.position.set(sx * (L.rRim + 0.008 * S), L.potH * 0.825, rz);
      animGroup.add(lugRiv);
    }

    const bendDrop = side === 'r' ? dentSeverity * 0.032 * S : 0.004 * S;
    const hPts = [
      [sx * (L.rRim - 0.008 * S), L.potH * 0.81, -0.046 * S],
      [sx * (L.rRim + 0.052 * S), L.potH * 0.83 - bendDrop * 0.5, -0.038 * S],
      [sx * (L.rRim + 0.068 * S), L.potH * 0.82 - bendDrop, 0],
      [sx * (L.rRim + 0.052 * S), L.potH * 0.83 - bendDrop * 0.5, 0.038 * S],
      [sx * (L.rRim - 0.008 * S), L.potH * 0.81, 0.046 * S]
    ];
    const handleGeo = makeTaperedTube(hPts, 0.0105 * S, { tubularSeg: 14, radialSeg: 8 });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${side}`, handleGeo, matSoot));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  // 7. Forward-Resting Wire Bail Handle & Turned Wooden Grip (clear of lid -X open sweep!)
  const bailTilt = 1.08;
  const bailSpan = L.rRim + 0.048 * S;
  const bailPts = [];
  const bailSegs = 20;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = -Math.PI * 0.5 + t * Math.PI;
    const bx = Math.sin(ang) * (L.rRim + 0.006 * S);
    const arcR = Math.cos(ang) * bailSpan;
    const kink = Math.exp(-Math.pow(t - 0.65, 2) / 0.025) * L.dentAmt * 0.55;
    const by = L.potH * 0.88 + Math.cos(bailTilt) * (arcR - kink);
    const bz = Math.sin(bailTilt) * (arcR + 0.014 * S);
    bailPts.push([bx, by, bz]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, { tubularSeg: 20, radialSeg: 7 });
  const bailMesh = markNamedPart(makeMesh('pot_bail_wire', bailGeo, matSoot));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const gripProfile = [
    [0, -0.052 * S],
    [0.013 * S, -0.048 * S],
    [0.019 * S, -0.022 * S],
    [0.020 * S, 0.0],
    [0.019 * S, 0.022 * S],
    [0.013 * S, 0.048 * S],
    [0, 0.052 * S]
  ];
  const bailGripGeo = makeLatheProfile(gripProfile, 12);
  const bailGrip = markNamedPart(makeMesh('pot_bail_grip', bailGripGeo, matWood));
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(
    0,
    L.potH * 0.88 + Math.cos(bailTilt) * bailSpan,
    Math.sin(bailTilt) * (bailSpan + 0.014 * S)
  );
  animGroup.add(bailGrip);
  bailGripGeo.dispose();

  // 8. Rear Hinge Knuckle Assembly (bridges pot rear rim to lid_pivot)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, 2.8));
  const knuckle = markNamedPart(makeMesh('pot_hinge_knuckle', knuckleGeo, matHardware));
  knuckle.position.set(0, L.rimY - 0.008 * S, -L.rRim - 0.004 * S);
  animGroup.add(knuckle);
  knuckleGeo.dispose();

  // 9. Stamped Maker's Emblem Decal on Front Wall
  const matStampDecal = makeCanvasDecal('mat_pot_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2E5C9';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.7', w * 0.5, h * 0.42, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CAMP IRON', w * 0.5, h * 0.66, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.24 });
  mountSurfaceDecal('pot_front_stamp', potBody, matStampDecal, [0.105 * S, 0.105 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0.055 * S, 0.035 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Base Campfire Ember Coals (localized <= 10% nightEmissive focal affordance)
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0)));
  for (let ei = 0; ei < 5; ei++) {
    const a = -0.75 + ei * 1.24 + (rand() - 0.5) * 0.14;
    const rCoal = L.rBase * 0.98 + 0.008 * S;
    const coal = makeMesh(`pot_ember_${ei + 1}`, emberGeo, matEmber, false);
    coal.position.set(Math.sin(a) * rCoal, 0.017 * S, Math.cos(a) * rCoal);
    coal.scale.set(1.15, 0.62, 0.92);
    coal.rotation.set(0.3 * ei, a, 0.25 * ei);
    animGroup.add(coal);
  }
  emberGeo.dispose();

  // 11. Optional Simmering Stew & Rustic Wooden Ladle (strictly inside hollow cavity)
  if (hasStewAndLadle) {
    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rInner - 0.006 * S, 0],
      [L.rInner - 0.005 * S, 0.014 * S],
      [0, 0.016 * S]
    ], lodSeg(24, 14));
    const stewMesh = markNamedPart(makeMesh('pot_stew_broth', stewGeo, matStew));
    stewMesh.position.set(0, L.stewY, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const chunkGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11 });
    const chunkOffsets = [
      [-0.075, 0.045], [0.068, -0.052], [0.015, 0.082], [-0.055, -0.068], [0.088, 0.024]
    ];
    for (const [ci, [cx, cz]] of chunkOffsets.entries()) {
      const chunk = makeMesh(`pot_stew_chunk_${ci + 1}`, chunkGeo, ci % 2 === 0 ? matVeg : matWood);
      chunk.position.set(cx * S, L.stewY + 0.014 * S, cz * S);
      chunk.rotation.set(0.2 * ci, 0.9 * ci, 0.15 * ci);
      animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const ladleBowlGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.008 * S],
      [0.046 * S, 0.032 * S],
      [0.038 * S, 0.034 * S],
      [0.028 * S, 0.014 * S],
      [0, 0.008 * S]
    ], 14);
    const ladleBowl = markNamedPart(makeMesh('pot_ladle_bowl', ladleBowlGeo, matWood));
    ladleBowl.position.set(0.042 * S, L.stewY - 0.008 * S, 0.025 * S);
    ladleBowl.rotation.set(0.22, 0.35, -0.32);
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    const ladleShaftGeo = makeTaperedTube([
      [0.022 * S, L.stewY + 0.014 * S, 0.018 * S],
      [-0.048 * S, L.stewY + 0.046 * S, 0.048 * S],
      [-0.145 * S, L.rimY - 0.018 * S, 0.088 * S]
    ], [0.009 * S, 0.011 * S, 0.014 * S], { tubularSeg: 10, radialSeg: 8 });
    const ladleShaft = markNamedPart(makeMesh('pot_ladle_handle', ladleShaftGeo, matWood));
    animGroup.add(ladleShaft);
    ladleShaftGeo.dispose();
  }

  // 12. Articulated Hinged Dented Lid (lid_pivot at rear rim -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, -L.rRim], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  // Asymmetric dented dome built with makeLoftSurface (real 3D localized crown dent!)
  const lidSegs = lodSeg(24, 14);
  const lidPath = [
    [0, 0, L.rRim],
    [0, L.lidH * 0.25, L.rRim],
    [0, L.lidH * 0.65, L.rRim],
    [0, L.lidH, L.rRim]
  ];
  const makeDentedRing = (rRing, dentScale) => {
    const pts = [];
    for (let i = 0; i < lidSegs; i++) {
      const a = (i / lidSegs) * Math.PI * 2;
      const d1 = Math.exp(-Math.pow(a - 0.72, 2) / 0.26) * L.dentAmt * dentScale;
      const d2 = Math.exp(-Math.pow(a - 4.25, 2) / 0.22) * L.dentAmt * dentScale * 0.65;
      const rad = Math.max(0.012 * S, rRing - d1 - d2);
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };
  const lidStations = [
    { t: 0.0, profile: makeDentedRing(L.rLid, 0.35), scale: 1.0 },
    { t: 0.32, profile: makeDentedRing(L.rLid * 0.92, 0.90), scale: 1.0 },
    { t: 0.72, profile: makeDentedRing(L.rLid * 0.60, 1.10), scale: 1.0 },
    { t: 1.0, profile: makeDentedRing(L.rLid * 0.22, 0.45), scale: 1.0 }
  ];
  const lidDomeGeo = makeLoftSurface(lidPath, lidStations, {
    tubularSeg: 10,
    radialSeg: lidSegs,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const lidDome = markNamedPart(makeMesh('pot_lid_dome', lidDomeGeo, matMetal));
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidLipPts = [];
  for (let i = 0; i < lidSegs; i++) {
    const a = (i / lidSegs) * Math.PI * 2;
    const dLip = Math.exp(-Math.pow(a - 0.72, 2) / 0.26) * L.dentAmt * 0.35;
    const rAt = L.rLid - dLip;
    lidLipPts.push([Math.sin(a) * rAt, 0.008 * S, L.rRim + Math.cos(a) * rAt]);
  }
  const lidLipGeo = makeTaperedTube(lidLipPts, 0.011 * S, { closed: true, tubularSeg: lidSegs, radialSeg: 8 });
  const lidLip = markNamedPart(makeMesh('pot_lid_rim_lip', lidLipGeo, matHardware));
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.034 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const knobCollar = markNamedPart(makeMesh('pot_lid_knob_collar', collarGeo, matHardware));
  knobCollar.position.set(0, L.lidH - 0.004 * S, L.rRim);
  lidOffset.add(knobCollar);
  collarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.014 * S, 0.022 * S],
    [0.036 * S, 0.042 * S],
    [0.038 * S, 0.056 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.070 * S]
  ], 16);
  const lidKnob = markNamedPart(makeMesh('pot_lid_knob', knobGeo, matWood));
  lidKnob.position.set(0, L.lidH + 0.002 * S, L.rRim);
  lidKnob.rotation.set(dentSeverity * 0.07, 0, -dentSeverity * 0.12);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.012 * S],
    [0.009 * S, 0.012 * S],
    [0.009 * S, 0.003 * S],
    [0, 0.003 * S]
  ], 12);
  const lidVent = markNamedPart(makeMesh('pot_lid_vent_collar', ventGeo, matSoot));
  lidVent.position.set(-0.088 * S, L.lidH * 0.72, L.rRim + 0.062 * S);
  lidVent.rotation.set(0.24, 0, 0.28);
  lidOffset.add(lidVent);
  ventGeo.dispose();

  // 13. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.potH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.072 * S, L.rRim], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([potBody, sootBase, rolledRim], {
    name: 'col_pot_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidDome, lidLip, lidKnob], {
    name: 'col_pot_lid',
    type: 'box',
    parentNode: lidOffset,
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