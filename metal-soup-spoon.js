// Asset: metal_soup_spoon | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'metal_soup_spoon',
  name: 'Metal Soup Spoon',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['spoon', 'soup', 'cutlery', 'utensil', 'metal', 'kitchen', 'food', 'dining', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of gravity at spoon bolster for pickup attachment or hand grip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'heirloom_silver', 'warm_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoonLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasSoupBroth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpoonRest: {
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
      label: 'Brushed Steel Broth Spoon',
      values: { colorway: 'brushed_steel', accentColor: '', spoonLength: 0.38, hasSoupBroth: true, hasSpoonRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Silver Spoon',
      values: { colorway: 'heirloom_silver', accentColor: '', spoonLength: 0.30, hasSoupBroth: false, hasSpoonRest: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Serving Spoon',
      values: { colorway: 'warm_brass', accentColor: '', spoonLength: 0.48, hasSoupBroth: true, hasSpoonRest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Broth Spoon',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', spoonLength: 0.40, hasSoupBroth: true, hasSpoonRest: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Heirloom Rested Spoon',
      values: { colorway: 'heirloom_silver', accentColor: '#2F6FD6', spoonLength: 0.42, hasSoupBroth: false, hasSpoonRest: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_soup_bowl',
    'metal_dinner_fork',
    'steak_dinner_knife',
    'wooden_serving_ladle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch,
    makeTaperedTube, makeLoftSurface, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'heirloom_silver', 'warm_brass'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoonLength = clamp(options.spoonLength, 0.30, 0.48, 0.38);
  const hasSoupBroth = options.hasSoupBroth !== undefined ? Boolean(options.hasSoupBroth) : true;
  const hasSpoonRest = options.hasSpoonRest !== undefined ? Boolean(options.hasSpoonRest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoonLength, hasSoupBroth, hasSpoonRest, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    brushed_steel:   { metal: '#B8C4D0', trim: '#7E8A98', inlay: '#6E4726', rest: '#FFF6E5', restTrim: '#2F6FD6', broth: '#E69B38', accent: '#FF9E2C' },
    heirloom_silver: { metal: '#D4DCE4', trim: '#98A4B2', inlay: '#4C3626', rest: '#E8F0F4', restTrim: '#4E7AA8', broth: '#D98532', accent: '#56C8FF' },
    warm_brass:      { metal: '#D4A24C', trim: '#9C702B', inlay: '#5A3A22', rest: '#F5EAD6', restTrim: '#B84A39', broth: '#E07B28', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalL = spoonLength * S;
  const bowlL = totalL * 0.33;
  const bowlW = bowlL * 0.72;
  const bowlThick = 0.0055 * S;
  const bowlDepth = 0.022 * S;
  const bowlBotY = hasSpoonRest ? 0.010 * S : 0.004 * S;
  const bowlCenterZ = totalL * 0.5 - bowlL * 0.5;
  const bowlRearZ = bowlCenterZ - bowlL * 0.44;
  const bolsterZ = bowlRearZ - totalL * 0.14;
  const tailZ = -totalL * 0.5 + 0.016 * S;
  const handleY = bowlBotY + 0.032 * S;
  const tailY = bowlBotY + 0.018 * S;
  const neckW = 0.016 * S;
  const handleMaxW = bowlW * 0.38;
  const handleThick = 0.009 * S;
  const restH = handleY - 0.005 * S;
  const rRivet = 0.0042 * S;
  const rLoop = 0.010 * S;

  const L = strictLayout({
    S, totalL, bowlL, bowlW, bowlThick, bowlDepth, bowlBotY,
    bowlCenterZ, bowlRearZ, bolsterZ, tailZ, handleY, tailY,
    neckW, handleMaxW, handleThick, restH, rRivet, rLoop
  });

  const handleProfile = [
    [-0.50, -0.32], [-0.36, -0.50], [0.36, -0.50], [0.50, -0.32],
    [0.50, 0.24], [0.32, 0.50], [-0.32, 0.50], [-0.50, 0.24]
  ];

  const matMetal = makeMat('mat_spoon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_spoon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matInlay = makeMat('mat_handle_inlay', 'wood_natural', {
    color: pal.inlay, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matBroth = makeMat('mat_soup_broth', 'organic_skin', {
    color: pal.broth, roughness: 0.16, metalness: 0.02,
    clearcoat: 0.40, clearcoatRoughness: 0.14
  });
  const matCrouton = makeMat('mat_soup_crouton', 'wood_natural', {
    color: '#C98A4B', roughness: 0.80, metalness: 0.0, microKind: 'cork'
  });
  const matCarrot = makeMat('mat_soup_carrot', 'organic_skin', {
    color: '#E86A24', roughness: 0.42, metalness: 0.0
  });
  const matHerb = makeMat('mat_soup_herb', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.48, metalness: 0.0
  });
  const matCeramic = makeMat('mat_ceramic_glaze', 'primary_surface', {
    color: pal.rest, roughness: 0.18, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matCeramicFoot = makeMat('mat_ceramic_foot', 'stone_mineral', {
    color: '#D8CFC2', roughness: 0.86, metalness: 0.02
  });
  const matRestTrim = makeMat('mat_ceramic_trim', 'secondary_trim', {
    color: pal.restTrim, roughness: 0.26, metalness: 0.12
  });
  const matAccent = makeMat('mat_hearth_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_spoon_metal) matByName.mat_spoon_metal.color.set(p.metal);
    if (matByName.mat_spoon_trim) matByName.mat_spoon_trim.color.set(p.trim);
    if (matByName.mat_handle_inlay) matByName.mat_handle_inlay.color.set(p.inlay);
    if (matByName.mat_soup_broth) matByName.mat_soup_broth.color.set(p.broth);
    if (matByName.mat_ceramic_glaze) matByName.mat_ceramic_glaze.color.set(p.rest);
    if (matByName.mat_ceramic_trim) matByName.mat_ceramic_trim.color.set(p.restTrim);
    if (matByName.mat_hearth_accent) {
      matByName.mat_hearth_accent.color.set(aHex);
      setDayEmissive(matByName.mat_hearth_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_hearth_accent, aHex, 1.25);
    }
  });

  // Primary: Concave sculpted soup bowl shell + upturned rim + underside rattail keel
  const bowlGeo = makeCurvedPatch(L.bowlW, L.bowlL, L.bowlThick, 0.62, 0.56, {
    segX: 14, segY: 16, oval: 0.92
  });
  const bowlMesh = markNamedPart(makeMesh('spoon_bowl_shell', bowlGeo, matMetal));
  bowlMesh.rotation.x = Math.PI * 0.5;
  bowlMesh.position.set(0, L.bowlBotY + L.bowlThick * 0.5, L.bowlCenterZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimPts = [];
  const rimSegs = 20;
  for (let i = 0; i < rimSegs; i++) {
    const a = (i / rimSegs) * Math.PI * 2;
    const rx = Math.cos(a) * L.bowlW * 0.475;
    const rz = Math.sin(a) * L.bowlL * 0.475;
    const liftY = L.bowlBotY + L.bowlDepth * (0.86 + 0.10 * Math.sin(a));
    rimPts.push([rx, liftY, L.bowlCenterZ + rz]);
  }
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.0036 * S, 24, 8, { closed: true, profile: 'round' }));
  const rimMesh = markNamedPart(makeMesh('spoon_bowl_rim', rimGeo, matMetal));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const keelPts = [
    [0, L.bowlBotY + 0.002 * S, L.bowlCenterZ + L.bowlL * 0.08],
    [0, L.bowlBotY + 0.006 * S, L.bowlCenterZ - L.bowlL * 0.24],
    [0, L.bowlBotY + L.bowlDepth * 0.58, L.bowlRearZ],
    [0, L.handleY - 0.004 * S, L.bolsterZ + 0.012 * S]
  ];
  const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, [0.0028 * S, 0.0052 * S, 0.0062 * S, 0.0046 * S], 14, 8, { profile: 'd_trim' }));
  animGroup.add(makeMesh('spoon_back_keel', keelGeo, matTrim));
  keelGeo.dispose();

  // Secondary: S-curved forged neck + stepped bolster collar
  const neckPts = [
    [0, L.bowlBotY + L.bowlDepth * 0.72, L.bowlRearZ + 0.014 * S],
    [0, L.bowlBotY + L.bowlDepth * 0.88, L.bowlRearZ - 0.012 * S],
    [0, L.handleY + 0.002 * S, (L.bowlRearZ + L.bolsterZ) * 0.5],
    [0, L.handleY, L.bolsterZ - 0.010 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    neckPts,
    [L.neckW * 0.56, L.neckW * 0.46, L.neckW * 0.50, L.neckW * 0.62],
    14, 8, { profile: 'strap', aspect: 0.44, normalHint: [0, 1, 0] }
  ));
  animGroup.add(markNamedPart(makeMesh('spoon_neck', neckGeo, matMetal)));
  neckGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.48, L.handleThick * 1.65, 0.024 * S, 0.0045 * S, 2, 2.4));
  const bolsterMesh = markNamedPart(makeMesh('spoon_bolster_collar', bolsterGeo, matTrim));
  bolsterMesh.position.set(0, L.handleY, L.bolsterZ);
  animGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckW * 1.28, L.handleThick * 1.38, 0.007 * S, 0.0022 * S, 1, 2.6));
  const bandF = makeMesh('spoon_bolster_band_f', bandGeo, matMetal);
  bandF.position.set(0, L.handleY, L.bolsterZ + 0.014 * S);
  animGroup.add(bandF);
  const bandB = makeMesh('spoon_bolster_band_b', bandGeo, matMetal);
  bandB.position.set(0, L.handleY, L.bolsterZ - 0.014 * S);
  animGroup.add(bandB);
  bandGeo.dispose();

  // Primary: Tapered ergonomic teardrop handle via makeLoftSurface
  const handleLen = L.bolsterZ - L.tailZ;
  const handlePath = [
    [0, L.handleY, L.bolsterZ - 0.006 * S],
    [0, L.handleY + 0.003 * S, L.bolsterZ - handleLen * 0.34],
    [0, (L.handleY + L.tailY) * 0.5 + 0.002 * S, L.bolsterZ - handleLen * 0.68],
    [0, L.tailY, L.tailZ]
  ];
  const handleGeo = bakeConvexEdgeHighlight(makeLoftSurface(handlePath, [
    { t: 0.0, profile: handleProfile, scaleX: L.neckW * 1.05, scaleY: L.handleThick * 1.05 },
    { t: 0.32, profile: handleProfile, scaleX: L.handleMaxW * 0.84, scaleY: L.handleThick * 1.12 },
    { t: 0.72, profile: handleProfile, scaleX: L.handleMaxW * 1.04, scaleY: L.handleThick * 1.08 },
    { t: 1.0, profile: handleProfile, scaleX: L.handleMaxW * 0.56, scaleY: L.handleThick * 0.82 }
  ], { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }));
  const handleMesh = markNamedPart(makeMesh('spoon_handle_core', handleGeo, matMetal));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Secondary: Twin heirloom side beading rails + central spine rib
  for (const sx of [-1, 1]) {
    const beadPts = [
      [sx * L.neckW * 0.48, L.handleY + L.handleThick * 0.25, L.bolsterZ - 0.012 * S],
      [sx * L.handleMaxW * 0.41, L.handleY + L.handleThick * 0.30, L.bolsterZ - handleLen * 0.34],
      [sx * L.handleMaxW * 0.49, (L.handleY + L.tailY) * 0.5 + L.handleThick * 0.28, L.bolsterZ - handleLen * 0.68],
      [sx * L.handleMaxW * 0.28, L.tailY + L.handleThick * 0.20, L.tailZ + 0.008 * S]
    ];
    const beadGeo = bakeConvexEdgeHighlight(makeTaperedTube(beadPts, 0.0026 * S, 14, 6, { profile: 'round' }));
    animGroup.add(makeMesh(`spoon_handle_bead_${sx > 0 ? 'l' : 'r'}`, beadGeo, matTrim));
    beadGeo.dispose();
  }

  const spinePts = [
    [0, L.handleY + L.handleThick * 0.52, L.bolsterZ - 0.012 * S],
    [0, L.handleY + L.handleThick * 0.58, L.bolsterZ - handleLen * 0.32],
    [0, (L.handleY + L.tailY) * 0.5 + L.handleThick * 0.54, L.bolsterZ - handleLen * 0.68],
    [0, L.tailY + L.handleThick * 0.42, L.tailZ + 0.010 * S]
  ];
  const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.0024 * S, 0.0032 * S, 0.0030 * S, 0.0020 * S], 12, 6, { profile: 'd_trim' }));
  animGroup.add(makeMesh('spoon_handle_spine', spineGeo, matTrim));
  spineGeo.dispose();

  // Secondary: Warm wood grip inlay + 3 chunky 1.5x domed rivets + hallmark decal
  const inlayLen = handleLen * 0.44;
  const inlayCenterZ = L.bolsterZ - handleLen * 0.54;
  const inlayCenterY = (L.handleY + L.tailY) * 0.5 + 0.004 * S;
  const inlayPitch = Math.atan2(L.handleY - L.tailY, handleLen);
  const inlayGeo = makeRoundedBox(L.handleMaxW * 0.68, L.handleThick * 0.62, inlayLen, 0.0032 * S, 2, 2.3);
  const inlayMesh = markNamedPart(makeMesh('spoon_grip_inlay', inlayGeo, matInlay));
  inlayMesh.position.set(0, inlayCenterY + L.handleThick * 0.32, inlayCenterZ);
  inlayMesh.rotation.x = -inlayPitch;
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, zFrac] of [[1, -0.34], [2, 0.0], [3, 0.34]]) {
    const dz = zFrac * inlayLen;
    const riv = makeMesh(`spoon_inlay_rivet_${ri}`, rivetGeo, ri === 2 ? matAccent : matMetal);
    riv.position.set(
      0,
      inlayCenterY + L.handleThick * 0.64 + dz * Math.sin(inlayPitch),
      inlayCenterZ + dz * Math.cos(inlayPitch)
    );
    riv.scale.set(1.0, 0.55, 1.0);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const matHallmark = makeCanvasDecal('mat_spoon_hallmark', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(12, 12, w - 24, h - 24, 16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18/10', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('spoon_hallmark_decal', inlayMesh, matHallmark, [L.handleMaxW * 0.46, inlayLen * 0.34], {
    face: '+y',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Tertiary: Sculpted finial cap + forged hanging ring at handle tail
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.handleMaxW * 0.34, 0.012 * S], [L.handleMaxW * 0.34, 0.012 * S],
    [L.handleMaxW * 0.24, -0.010 * S], [0, -0.018 * S], [-L.handleMaxW * 0.24, -0.010 * S]
  ], L.handleThick * 1.15, 0.0028 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const finialMesh = markNamedPart(makeMesh('spoon_finial_cap', finialGeo, matTrim));
  finialMesh.position.set(0, L.tailY, L.tailZ - 0.004 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const loopGeo = new THREE.TorusGeometry(L.rLoop, 0.0028 * S, 8, 16);
  const loopMesh = makeMesh('spoon_hanging_loop', loopGeo, matMetal);
  loopMesh.rotation.x = Math.PI * 0.5;
  loopMesh.position.set(0, L.tailY, L.tailZ - 0.020 * S);
  animGroup.add(loopMesh);
  loopGeo.dispose();

  // Structure Knob 1: Glossy savory soup broth + toasted croutons + diced carrots + herb leaves
  if (hasSoupBroth) {
    const brothY = L.bowlBotY + L.bowlDepth * 0.62;
    const brothGeo = makeSmoothBlob(L.bowlW * 0.42, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.5,
      scaleX: 0.96, scaleY: 0.20, scaleZ: (L.bowlL / L.bowlW) * 0.90, seed: 11
    });
    const brothMesh = markNamedPart(makeMesh('soup_broth_pool', brothGeo, matBroth));
    brothMesh.position.set(0, brothY, L.bowlCenterZ);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const croutonGeo = makeRoundedBox(0.017 * S, 0.013 * S, 0.017 * S, 0.004 * S, 2, 2.3);
    for (const [ci, cx, cz] of [[1, -0.013, 0.012], [2, 0.015, -0.010]]) {
      const c = makeMesh(`soup_crouton_${ci}`, croutonGeo, matCrouton);
      c.position.set(cx * S, brothY + 0.005 * S, L.bowlCenterZ + cz * S);
      c.rotation.set((rand() - 0.5) * 0.22, ci * 0.95, (rand() - 0.5) * 0.22);
      animGroup.add(c);
    }
    croutonGeo.dispose();

    const carrotGeo = makeRoundedBox(0.011 * S, 0.009 * S, 0.011 * S, 0.0028 * S, 1, 2.4);
    for (const [ki, kx, kz] of [[1, 0.010, 0.018], [2, -0.014, -0.016]]) {
      const car = makeMesh(`soup_carrot_${ki}`, carrotGeo, matCarrot);
      car.position.set(kx * S, brothY + 0.004 * S, L.bowlCenterZ + kz * S);
      car.rotation.set((rand() - 0.5) * 0.18, ki * 1.15, (rand() - 0.5) * 0.18);
      animGroup.add(car);
    }
    carrotGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0.011 * S], [0.007 * S, 0.004 * S], [0.005 * S, -0.008 * S],
      [0, -0.011 * S], [-0.005 * S, -0.008 * S], [-0.007 * S, 0.004 * S]
    ], 0.0024 * S, 0.0008 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    for (const [li, lx, lz, ry] of [[1, -0.002, 0.002, 0.4], [2, 0.008, -0.002, -0.85]]) {
      const leaf = makeMesh(`soup_herb_leaf_${li}`, leafGeo, matHerb);
      leaf.position.set(lx * S, brothY + 0.0085 * S, L.bowlCenterZ + lz * S);
      leaf.rotation.set(0.12 * li, ry, -0.10);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const bead = makeMesh('soup_hearth_bead', beadGeo, matAccent, false);
    bead.position.set(-0.004 * S, brothY + 0.007 * S, L.bowlCenterZ + 0.022 * S);
    bead.scale.set(1.2, 0.45, 1.2);
    animGroup.add(bead);
    beadGeo.dispose();
  }

  // Structure Knob 2: Glazed ceramic tabletop spoon rest cradling bolster
  if (hasSpoonRest) {
    const restW = L.bowlW * 0.76;
    const restD = 0.044 * S;
    const footH = 0.007 * S;
    const bodyH = Math.max(0.014 * S, L.restH - footH);

    const restFootGeo = makeRoundedBox(restW * 0.88, footH, restD * 0.84, 0.0025 * S, 1, 2.5);
    const restFoot = makeMesh('ceramic_rest_foot', restFootGeo, matCeramicFoot);
    restFoot.position.set(0, footH * 0.5, L.bolsterZ);
    animGroup.add(restFoot);
    restFootGeo.dispose();

    const restBodyGeo = makeRoundedBox(restW, bodyH, restD, 0.008 * S, 2, 2.35, 0.94);
    const restBody = markNamedPart(makeMesh('ceramic_rest_body', restBodyGeo, matCeramic));
    restBody.position.set(0, footH + bodyH * 0.5, L.bolsterZ);
    animGroup.add(restBody);
    restBodyGeo.dispose();

    const restBandGeo = makeRoundedBox(restW + 0.003 * S, 0.0045 * S, restD + 0.003 * S, 0.002 * S, 1, 2.5);
    const restBand = makeMesh('ceramic_rest_trim', restBandGeo, matRestTrim);
    restBand.position.set(0, footH + bodyH * 0.52, L.bolsterZ);
    animGroup.add(restBand);
    restBandGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.handleY, L.bolsterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_soup_spoon',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}