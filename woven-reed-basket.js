// Asset: woven_reed_basket | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Hollow double-walled woven reed basket with braided staves, hinged dome lid, leather straps, brass clasp, and optional harvest contents.
// Rig: hinge_mechanism (lid_pivot at rear rim, Zeroed Rest Pose) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'woven_reed_basket',
  name: 'Woven Reed Basket',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['camping', 'wicker', 'basket', 'reed', 'foraging', 'cozy', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow woven basket cavity for gathered herbs, produce, or small pickups',
    top_stack: 'Top center of the closed dome lid for stacking folded cloth, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_reed',
      options: ['golden_reed', 'river_rush', 'smoked_willow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.66,
      step: 0.03
    },
    hasHarvestContents: {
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
      label: 'Golden Reed Harvest Basket',
      values: { colorway: 'golden_reed', accentColor: '', basketHeight: 0.48, hasHarvestContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Rush Basket',
      values: { colorway: 'river_rush', accentColor: '', basketHeight: 0.36, hasHarvestContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Smoked Willow Hamper',
      values: { colorway: 'smoked_willow', accentColor: '', basketHeight: 0.66, hasHarvestContents: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Forager Basket',
      values: { colorway: 'river_rush', accentColor: '#FF9E2C', basketHeight: 0.51, hasHarvestContents: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Gathering Basket',
      values: { colorway: 'golden_reed', accentColor: '#C93B4B', basketHeight: 0.60, hasHarvestContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_picnic_blanket',
    'camping_brass_lantern',
    'forager_herb_bundle',
    'wooden_camp_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_reed', 'river_rush', 'smoked_willow'], 'golden_reed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketHeight = clamp(options.basketHeight, 0.36, 0.66, 0.48);
  const hasHarvestContents = options.hasHarvestContents !== undefined ? Boolean(options.hasHarvestContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketHeight, hasHarvestContents, openAmount, nightMode, scale: scaleVal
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
    golden_reed:   { reed: '#C99B58', trim: '#946736', leather: '#5A3A22', cloth: '#FFF6E5', brass: '#D4A24C', foliage: '#4E8F47', fruit: '#C93B4B', charm: '#FF9E2C' },
    river_rush:    { reed: '#A89B6B', trim: '#6B6741', leather: '#4D3B2B', cloth: '#EBF0E4', brass: '#C9A255', foliage: '#3B7A54', fruit: '#D9822B', charm: '#FF9E2C' },
    smoked_willow: { reed: '#8A603D', trim: '#593A22', leather: '#3B2618', cloth: '#F2E4CE', brass: '#DFAA4E', foliage: '#568C48', fruit: '#B83B5E', charm: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_reed;
  const charmHex = resolveHex(accentColor, pal.charm);
  const fruitHex = resolveHex(accentColor, pal.fruit);

  const S = scaleVal;
  const basketH = basketHeight * S;
  const rBot = 0.21 * S;
  const rBelly = 0.275 * S;
  const rRim = 0.245 * S;
  const wallT = 0.024 * S;
  const floorY = 0.032 * S;
  const lidCrownH = 0.115 * S;
  const lidOverhang = 0.012 * S;
  const lidHingeY = basketH + 0.008 * S;
  const lidHingeZ = -(rRim + 0.014 * S);
  const L = strictLayout({
    S, basketH, rBot, rBelly, rRim, wallT, floorY,
    lidCrownH, lidOverhang, lidHingeY, lidHingeZ,
    hasHarvestContents
  });

  const matReed = makeMat('mat_reed_primary', 'primary_surface', {
    color: pal.reed, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_reed_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.95
  });
  const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
    color: pal.leather, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.55
  });
  const matCloth = makeMat('mat_cloth_liner', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoliage = makeMat('mat_harvest_foliage', 'organic_skin', {
    color: pal.foliage, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
  });
  const matFruit = makeMat('mat_harvest_fruit', 'organic_skin', {
    color: fruitHex, roughness: 0.42, metalness: 0.04
  });
  const matCharm = makeMat('mat_lantern_charm', 'emissive_core', {
    color: charmHex, roughness: 0.14, metalness: 0.12,
    emissive: charmHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex, dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_reed;
    const cHex = rHex(applied.accentColor, p.charm);
    const fHex = rHex(applied.accentColor, p.fruit);
    if (matByName.mat_reed_primary) matByName.mat_reed_primary.color.set(p.reed);
    if (matByName.mat_reed_trim) matByName.mat_reed_trim.color.set(p.trim);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_cloth_liner) matByName.mat_cloth_liner.color.set(p.cloth);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_harvest_foliage) matByName.mat_harvest_foliage.color.set(p.foliage);
    if (matByName.mat_harvest_fruit) matByName.mat_harvest_fruit.color.set(fHex);
    if (matByName.mat_lantern_charm) {
      matByName.mat_lantern_charm.color.set(cHex);
      setDayEmissive(matByName.mat_lantern_charm, cHex, 0.16);
      setNightEmissive(matByName.mat_lantern_charm, cHex, 1.35);
    }
  });

  const evalOuterR = (u) => {
    const belly = Math.sin(u * Math.PI);
    const lin = L.rBot + (L.rRim - L.rBot) * u;
    return lin + (L.rBelly - (L.rBot + L.rRim) * 0.5) * Math.pow(belly, 0.85);
  };

  // Primary hollow double-walled woven body
  const radialSeg = lodSeg(28, 16);
  const bodyProfile = [
    [0, 0],
    [L.rBot * 0.88, 0],
    [L.rBot, 0.018 * S],
    [evalOuterR(0.22), L.basketH * 0.22],
    [evalOuterR(0.50), L.basketH * 0.50],
    [evalOuterR(0.78), L.basketH * 0.78],
    [L.rRim, L.basketH - 0.012 * S],
    [L.rRim - L.wallT * 0.45, L.basketH],
    [L.rRim - L.wallT, L.basketH - 0.016 * S],
    [evalOuterR(0.78) - L.wallT, L.basketH * 0.78],
    [evalOuterR(0.50) - L.wallT, L.basketH * 0.50],
    [evalOuterR(0.22) - L.wallT, L.basketH * 0.22],
    [L.rBot - L.wallT, L.floorY],
    [0, L.floorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, radialSeg, null, 38);
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matReed));
  bodyMesh.userData.aoOccluder = false;
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Horizontal braided coils: foot coil, two decorative belly weaves, chunky top rim
  const ringDefs = [
    { name: 'basket_foot_coil', u: 0.04, rTube: 0.017 * S, radialOut: 0.008 * S, mat: matTrim },
    { name: 'basket_weave_band_low', u: 0.34, rTube: 0.011 * S, radialOut: 0.007 * S, mat: matTrim },
    { name: 'basket_weave_band_high', u: 0.68, rTube: 0.011 * S, radialOut: 0.007 * S, mat: matTrim },
    { name: 'basket_rim_collar', u: 0.985, rTube: 0.018 * S, radialOut: 0.007 * S, mat: matTrim }
  ];
  const ringPtsCount = lodSeg(24, 14);
  for (const rd of ringDefs) {
    const pts = [];
    const rRing = evalOuterR(rd.u) + rd.radialOut;
    const yRing = L.basketH * rd.u;
    for (let i = 0; i < ringPtsCount; i++) {
      const a = (i / ringPtsCount) * Math.PI * 2;
      pts.push([Math.sin(a) * rRing, yRing, Math.cos(a) * rRing]);
    }
    const rGeo = makeTaperedTube(pts, rd.rTube, ringPtsCount, lodSeg(8, 6), { closed: true, profile: 'round' });
    const rMesh = markNamedPart(makeMesh(rd.name, rGeo, rd.mat));
    animGroup.add(rMesh);
    rGeo.dispose();
  }

  // 8 vertical structural reed staves following the outer belly curve
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const tilt = (rand() - 0.5) * 0.025;
    const stavePts = [];
    for (let s = 0; s <= 6; s++) {
      const u = 0.04 + (s / 6) * 0.93;
      const r = evalOuterR(u) + 0.006 * S;
      const a = ang + tilt * (u - 0.5);
      stavePts.push([Math.sin(a) * r, L.basketH * u, Math.cos(a) * r]);
    }
    const sGeo = makeTaperedTube(stavePts, [0.009 * S, 0.010 * S, 0.009 * S], 10, 6, { profile: 'd_trim' });
    const sMesh = makeMesh(`basket_stave_${i + 1}`, sGeo, matTrim);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // Twin braided side carry handles (+X / -X) with leather anchor patches & brass rings
  const mountPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.068 * S, 0.044 * S, 0.006 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 7, 14);
  const handleY = L.basketH * 0.72;
  const rHandleBase = evalOuterR(0.72);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zOff = sz * 0.068 * S;
      const pad = makeMesh(`handle_pad_${sideTag}_${sz > 0 ? 'f' : 'b'}`, mountPadGeo, matLeather);
      pad.position.set(sx * (rHandleBase - 0.002 * S), handleY, zOff);
      pad.rotation.y = -sx * sz * 0.24;
      animGroup.add(pad);

      const brRing = makeMesh(`handle_ring_${sideTag}_${sz > 0 ? 'f' : 'b'}`, ringGeo, matBrass);
      brRing.position.set(sx * (rHandleBase + 0.014 * S), handleY + 0.012 * S, zOff);
      brRing.rotation.y = Math.PI * 0.5;
      animGroup.add(brRing);

      const rv = makeMesh(`handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (rHandleBase + 0.009 * S), handleY - 0.016 * S, zOff);
      animGroup.add(rv);
    }

    const hPts = [
      [sx * (rHandleBase + 0.015 * S), handleY + 0.012 * S, -0.068 * S],
      [sx * (rHandleBase + 0.056 * S), handleY + 0.036 * S, -0.046 * S],
      [sx * (rHandleBase + 0.068 * S), handleY + 0.044 * S, 0],
      [sx * (rHandleBase + 0.056 * S), handleY + 0.036 * S, 0.046 * S],
      [sx * (rHandleBase + 0.015 * S), handleY + 0.012 * S, 0.068 * S]
    ];
    const hGeo = makeTaperedTube(hPts, [0.011 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.011 * S], 14, 8, { profile: 'round' });
    const hMesh = markNamedPart(makeMesh(`basket_side_handle_${sideTag}`, hGeo, matTrim));
    animGroup.add(hMesh);
    hGeo.dispose();
  }
  mountPadGeo.dispose();
  ringGeo.dispose();

  // Front stitched leather plaque + woven botanical maker's decal
  const plaqueZ = evalOuterR(0.46) + 0.002 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.082 * S, 0.018 * S, 0.007 * S, 1, 2.3));
  const plaqueMesh = markNamedPart(makeMesh('basket_front_plaque', plaqueGeo, matLeather));
  plaqueMesh.position.set(0, L.basketH * 0.46, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_basket_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([10, 6]);
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#E8C47C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.24, h * 0.5, 22, 11, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REED', w * 0.62, h * 0.52, w * 0.56);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('basket_front_decal', plaqueMesh, matMakerDecal, [0.122 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Front brass catch plate & hanging amber firefly charm (focal affordance + nightMode glow)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const claspMesh = markNamedPart(makeMesh('basket_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.basketH - 0.048 * S, L.rRim + 0.010 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const charmBezelGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 7, 14);
  const charmBezel = makeMesh('basket_charm_bezel', charmBezelGeo, matBrass);
  charmBezel.position.set(0, L.basketH - 0.052 * S, L.rRim + 0.024 * S);
  animGroup.add(charmBezel);
  charmBezelGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const charmMesh = markNamedPart(makeMesh('basket_lantern_charm', charmGeo, matCharm, false));
  charmMesh.position.set(0, L.basketH - 0.052 * S, L.rRim + 0.025 * S);
  animGroup.add(charmMesh);
  charmGeo.dispose();

  // Rear leather hinge straps & brass pins (back_34 craftsmanship)
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.048 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hx = sx * 0.072 * S;
    const rearStrap = makeMesh(`basket_rear_hinge_strap_${sx > 0 ? 'l' : 'r'}`, rearStrapGeo, matLeather);
    rearStrap.position.set(hx, L.basketH - 0.042 * S, L.lidHingeZ + 0.004 * S);
    animGroup.add(rearStrap);

    const pin = makeMesh(`basket_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);

    const backRivet = makeMesh(`basket_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    backRivet.position.set(hx, L.basketH - 0.072 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(backRivet);
  }
  rearStrapGeo.dispose();
  hingePinGeo.dispose();

  // Interior linen liner + harvest contents (structure knob adds/removes meshes)
  if (L.hasHarvestContents) {
    const rLinBot = L.rBot - L.wallT - 0.008 * S;
    const rLinMid = L.rBelly - L.wallT - 0.008 * S;
    const rLinTop = L.rRim - L.wallT - 0.006 * S;
    const linerGeo = makeLatheProfile([
      [0, L.floorY + 0.006 * S],
      [rLinBot, L.floorY + 0.006 * S],
      [rLinMid, L.basketH * 0.50],
      [rLinTop, L.basketH - 0.018 * S],
      [rLinTop - 0.008 * S, L.basketH - 0.018 * S],
      [rLinMid - 0.008 * S, L.basketH * 0.50],
      [rLinBot - 0.008 * S, L.floorY + 0.016 * S],
      [0, L.floorY + 0.016 * S]
    ], lodSeg(22, 14), null, 45);
    const linerMesh = markNamedPart(makeMesh('basket_cloth_liner', linerGeo, matCloth));
    linerMesh.userData.aoOccluder = false;
    animGroup.add(linerMesh);
    linerGeo.dispose();

    // Stylized vinyl harvest produce nested safely inside inner wall & below hollow lid
    const fruitY = L.basketH * 0.64;
    const fruitSpecs = [
      { id: 1, x: -0.072 * S, y: fruitY, z: 0.048 * S, r: 0.056 * S, seed: 11 },
      { id: 2, x: 0.068 * S, y: fruitY + 0.012 * S, z: 0.054 * S, r: 0.054 * S, seed: 23 },
      { id: 3, x: -0.015 * S, y: fruitY + 0.036 * S, z: -0.048 * S, r: 0.058 * S, seed: 37 },
      { id: 4, x: 0.078 * S, y: fruitY - 0.006 * S, z: -0.052 * S, r: 0.048 * S, seed: 49 }
    ];
    for (const fs of fruitSpecs) {
      const fGeo = makeSmoothBlob(fs.r, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.02, seed: fs.seed });
      const fMesh = makeMesh(`harvest_fruit_${fs.id}`, fGeo, matFruit);
      fMesh.position.set(fs.x, fs.y, fs.z);
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    // Bundled green reed/herb sprigs nestled inside the basket
    const stalkSpecs = [
      { id: 1, x0: -0.09 * S, z0: -0.03 * S, x1: -0.04 * S, z1: -0.01 * S, h: L.basketH * 0.34 },
      { id: 2, x0: -0.06 * S, z0: 0.02 * S, x1: 0.02 * S, z1: 0.01 * S, h: L.basketH * 0.36 },
      { id: 3, x0: 0.04 * S, z0: -0.06 * S, x1: 0.09 * S, z1: -0.02 * S, h: L.basketH * 0.32 }
    ];
    for (const ss of stalkSpecs) {
      const baseY = L.basketH * 0.56;
      const stGeo = makeTaperedTube([
        [ss.x0, baseY, ss.z0],
        [(ss.x0 + ss.x1) * 0.5, baseY + ss.h * 0.55, (ss.z0 + ss.z1) * 0.5],
        [ss.x1, baseY + ss.h, ss.z1]
      ], [0.016 * S, 0.020 * S, 0.010 * S], 8, 6, { profile: 'round' });
      const stMesh = makeMesh(`harvest_herb_sprig_${ss.id}`, stGeo, matFoliage);
      animGroup.add(stMesh);
      stGeo.dispose();
    }
  }

  // Hinged woven dome lid (Zeroed Rest Pose on lid_pivot; preview angle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow double-walled woven dome lid so interior harvest never clips a solid bottom
  const rLidOuter = L.rRim + L.lidOverhang;
  const rLidInner = L.rRim - L.wallT * 0.65;
  const lidDomeGeo = makeLatheProfile([
    [0, L.lidCrownH - 0.022 * S],
    [rLidInner * 0.45, L.lidCrownH * 0.78 - 0.020 * S],
    [rLidInner * 0.85, L.lidCrownH * 0.34 - 0.016 * S],
    [rLidInner, 0.002 * S],
    [rLidOuter, 0.002 * S],
    [rLidOuter, 0.022 * S],
    [rLidOuter * 0.82, L.lidCrownH * 0.52],
    [rLidOuter * 0.44, L.lidCrownH * 0.88],
    [0, L.lidCrownH]
  ], radialSeg, null, 38);
  const lidMesh = markNamedPart(makeMesh('basket_lid_dome', lidDomeGeo, matReed));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidMesh.userData.aoOccluder = false;
  lidOffset.add(lidMesh);
  lidDomeGeo.dispose();

  // Braided lid rim & concentric crown weave coil (top_down detail)
  for (const lRing of [
    { name: 'lid_rim_braid', r: rLidOuter + 0.006 * S, y: 0.014 * S, rTube: 0.014 * S },
    { name: 'lid_crown_coil', r: rLidOuter * 0.54, y: L.lidCrownH * 0.76, rTube: 0.010 * S }
  ]) {
    const pts = [];
    for (let i = 0; i < ringPtsCount; i++) {
      const a = (i / ringPtsCount) * Math.PI * 2;
      pts.push([Math.sin(a) * lRing.r, lRing.y, lidCenterZ + Math.cos(a) * lRing.r]);
    }
    const lrGeo = makeTaperedTube(pts, lRing.rTube, ringPtsCount, lodSeg(8, 6), { closed: true, profile: 'round' });
    const lrMesh = makeMesh(lRing.name, lrGeo, matTrim);
    lidOffset.add(lrMesh);
    lrGeo.dispose();
  }

  // Sculpted braided top pull handle on lid crown
  const topHandlePts = [
    [-0.062 * S, L.lidCrownH - 0.010 * S, lidCenterZ],
    [-0.044 * S, L.lidCrownH + 0.036 * S, lidCenterZ],
    [0, L.lidCrownH + 0.048 * S, lidCenterZ],
    [0.044 * S, L.lidCrownH + 0.036 * S, lidCenterZ],
    [0.062 * S, L.lidCrownH - 0.010 * S, lidCenterZ]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, [0.011 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.011 * S], 14, 8, { profile: 'round' });
  const topHandleMesh = markNamedPart(makeMesh('lid_top_handle', topHandleGeo, matTrim));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  // Lid leather hinge tabs & front latch tongue
  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`lid_hinge_tab_${sx > 0 ? 'l' : 'r'}`, lidTabGeo, matLeather);
    tab.position.set(sx * 0.072 * S, 0.020 * S, 0.032 * S);
    tab.rotation.x = -0.26;
    lidOffset.add(tab);

    const lRv = makeMesh(`lid_hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    lRv.position.set(sx * 0.072 * S, 0.032 * S, 0.052 * S);
    lidOffset.add(lRv);
  }
  lidTabGeo.dispose();

  const latchTongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.072 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const latchTongue = markNamedPart(makeMesh('lid_front_latch_strap', latchTongueGeo, matLeather));
  latchTongue.position.set(0, -0.012 * S, lidCenterZ + rLidOuter + 0.008 * S);
  lidOffset.add(latchTongue);
  latchTongueGeo.dispose();
  rivetGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.floorY + L.basketH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidCrownH + 0.048 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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