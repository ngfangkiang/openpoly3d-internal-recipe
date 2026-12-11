// Asset: enameled_dutch_oven | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted double-walled enameled cast-iron Dutch oven with concentric domed lid, brass knob, loop handles, slatted oak trivet, and optional simmering stew.
// Rig: hinge_mechanism (lid_pivot at rear rim, zeroed rest pose) | Sockets: interior_socket, top_stack.

export const meta = {
  id: 'enameled_dutch_oven',
  name: 'Enameled Dutch Oven',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_vessel', 'customizable_colorway'],
  sceneTags: ['kitchen', 'cookware', 'dutch_oven', 'pot', 'culinary', 'crafting', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pot cavity above broth surface for steam VFX or culinary pickups',
    top_stack: 'Top center of lid knob for stacking small utensils or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cerise_red',
      options: ['cerise_red', 'flame_orange', 'marseille_blue', 'sage_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasTrivetAndStew: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cerise Cocotte',
      values: { colorway: 'cerise_red', accentColor: '', potDiameter: 0.44, hasTrivetAndStew: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Pot',
      values: { colorway: 'sage_green', accentColor: '', potDiameter: 0.36, hasTrivetAndStew: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Flame Feast Pot',
      values: { colorway: 'flame_orange', accentColor: '', potDiameter: 0.56, hasTrivetAndStew: true, openAmount: 0.5, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Marseille Hearth Simmer',
      values: { colorway: 'marseille_blue', accentColor: '#FF9E2C', potDiameter: 0.46, hasTrivetAndStew: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Braiser',
      values: { colorway: 'flame_orange', accentColor: '#FFD166', potDiameter: 0.50, hasTrivetAndStew: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_soup_ladle',
    'cast_iron_skillet',
    'herb_spice_rack',
    'artisan_bread_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cerise_red', 'flame_orange', 'marseille_blue', 'sage_green'], 'cerise_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potDiameter = clamp(options.potDiameter, 0.36, 0.56, 0.44);
  const hasTrivetAndStew = options.hasTrivetAndStew !== undefined ? Boolean(options.hasTrivetAndStew) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potDiameter, hasTrivetAndStew, openAmount, nightMode, scale: scaleVal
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
    cerise_red:     { enamel: '#B8202E', enamelDark: '#7D1420', cream: '#F5ECD7', brass: '#D8A94E', iron: '#3A404A', wood: '#9C6B3F', glow: '#FF9E2C' },
    flame_orange:   { enamel: '#E05A1E', enamelDark: '#A83810', cream: '#F7EFE0', brass: '#D4A24C', iron: '#383E47', wood: '#8C5C34', glow: '#FFB03B' },
    marseille_blue: { enamel: '#2662B8', enamelDark: '#173E7A', cream: '#F4EDE0', brass: '#DEC06A', iron: '#363D47', wood: '#9E6E42', glow: '#FF9E2C' },
    sage_green:     { enamel: '#5A8565', enamelDark: '#3A5C44', cream: '#F6F0E1', brass: '#D6AA56', iron: '#3C424B', wood: '#8F623A', glow: '#FFB74D' }
  };
  const pal = PALETTES[colorway] || PALETTES.cerise_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = (potDiameter * 0.5) * S;
  const wallT = Math.max(0.022 * S, rOuter * 0.10);
  const rInner = rOuter - wallT;
  const potH = rOuter * 0.88;
  const floorThick = 0.026 * S;
  const trivetFootH = 0.012 * S;
  const trivetRingH = 0.022 * S;
  const trivetTotalH = hasTrivetAndStew ? (trivetFootH + trivetRingH - 0.004 * S) : 0;
  const potBaseY = hasTrivetAndStew ? (trivetTotalH - 0.004 * S) : 0;
  const lidRimY = potBaseY + potH + 0.005 * S;
  const lidHingeZ = -(rOuter * 1.045);
  const lidDomeH = rOuter * 0.30;
  const knobH = 0.056 * S;
  const rKnob = 0.044 * S;
  const rStew = rInner - 0.010 * S;
  const stewY = potBaseY + potH * 0.62;
  const L = strictLayout({
    S, rOuter, wallT, rInner, potH, floorThick,
    trivetFootH, trivetRingH, trivetTotalH, potBaseY,
    lidRimY, lidHingeZ, lidDomeH, knobH, rKnob, rStew, stewY,
    hasTrivetAndStew
  });

  const matEnamel = makeMat('mat_pot_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.18,
    metalness: 0.06,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    surfaceFinish: 'glossy',
    weathering: roleProfile.weatheringPreset
  });
  const matCream = makeMat('mat_pot_cream', 'secondary_trim', {
    color: pal.cream,
    roughness: 0.34,
    metalness: 0.02,
    surfaceFinish: 'satin'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.76,
    metalness: 0.34,
    hdrMetalness: 0.56
  });
  const matWood = makeMat('mat_trivet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matCork = makeMat('mat_trivet_cork', 'stone_mineral', {
    color: '#6E5239',
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cork'
  });
  const matBroth = makeMat('mat_stew_broth', 'emissive_core', {
    color: '#A6461A',
    roughness: 0.14,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matHeatPip = makeMat('mat_hearth_pip', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matBeef = makeMat('mat_stew_beef', 'organic_skin', { color: '#6E3622', roughness: 0.42, metalness: 0.02 });
  const matCarrot = makeMat('mat_stew_carrot', 'organic_skin', { color: '#E86C24', roughness: 0.36, metalness: 0.02 });
  const matPotato = makeMat('mat_stew_potato', 'organic_skin', { color: '#E8CC88', roughness: 0.46, metalness: 0.02 });
  const matHerb = makeMat('mat_stew_herb', 'cloth_accent', { color: '#3E8A42', roughness: 0.54, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cerise_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_enamel) matByName.mat_pot_enamel.color.set(p.enamel);
    if (matByName.mat_pot_cream) matByName.mat_pot_cream.color.set(p.cream);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_trivet_wood) matByName.mat_trivet_wood.color.set(p.wood);
    if (matByName.mat_stew_broth) {
      setDayEmissive(matByName.mat_stew_broth, gHex, 0.06);
      setNightEmissive(matByName.mat_stew_broth, gHex, 0.65);
    }
    if (matByName.mat_hearth_pip) {
      matByName.mat_hearth_pip.color.set(gHex);
      setDayEmissive(matByName.mat_hearth_pip, gHex, 0.12);
      setNightEmissive(matByName.mat_hearth_pip, gHex, 1.25);
    }
  });

  if (L.hasTrivetAndStew) {
    const rTrivOut = L.rOuter * 1.06;
    const rTrivIn = L.rOuter * 0.78;
    const octPts = [];
    const holePts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * rTrivOut, Math.sin(a) * rTrivOut]);
      holePts.push([Math.cos(a) * rTrivIn, Math.sin(a) * rTrivIn]);
    }
    const trivRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.trivetRingH, 0.005 * S, {
      axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [holePts]
    }));
    const trivRing = markNamedPart(makeMesh('trivet_ring', trivRingGeo, matWood));
    trivRing.position.set(0, L.trivetFootH - 0.004 * S + L.trivetRingH * 0.5, 0);
    animGroup.add(trivRing);
    trivRingGeo.dispose();

    const slatOffsets = [-L.rOuter * 0.42, 0, L.rOuter * 0.42];
    for (const [si, sz] of slatOffsets.entries()) {
      const halfSpan = Math.sqrt(Math.max(0.01, rTrivOut * rTrivOut - sz * sz)) - 0.012 * S;
      const slatGeo = makeRoundedBox(halfSpan * 2, L.trivetRingH - 0.008 * S, 0.036 * S, 0.005 * S, 2, 2.4);
      const slat = makeMesh(`trivet_slat_${si + 1}`, slatGeo, matWood);
      slat.position.set(0, L.trivetFootH - 0.004 * S + (L.trivetRingH - 0.008 * S) * 0.5, sz);
      animGroup.add(slat);
      slatGeo.dispose();
    }

    const footGeo = makeRoundedBox(0.044 * S, L.trivetFootH, 0.044 * S, 0.008 * S, 2, 2.4);
    const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const fx = Math.cos(a) * (L.rOuter * 0.88);
      const fz = Math.sin(a) * (L.rOuter * 0.88);
      const foot = makeMesh(`trivet_foot_${i + 1}`, footGeo, matCork);
      foot.position.set(fx, L.trivetFootH * 0.5, fz);
      foot.rotation.y = a;
      animGroup.add(foot);

      const pin = makeMesh(`trivet_pin_${i + 1}`, pinGeo, matBrass);
      pin.position.set(Math.cos(a) * (L.rOuter * 0.92), L.trivetTotalH + 0.001 * S, Math.sin(a) * (L.rOuter * 0.92));
      animGroup.add(pin);
    }
    footGeo.dispose();
    pinGeo.dispose();
  }

  const latheSegs = lodSeg(32, 20);
  const outerPotPts = [
    [0, 0],
    [L.rOuter * 0.78, 0],
    [L.rOuter * 0.88, L.potH * 0.05],
    [L.rOuter * 0.96, L.potH * 0.18],
    [L.rOuter * 0.995, L.potH * 0.42],
    [L.rOuter * 1.005, L.potH * 0.72],
    [L.rOuter * 1.025, L.potH * 0.90],
    [L.rOuter * 1.052, L.potH * 0.96],
    [L.rInner + 0.008 * S, L.potH * 0.96],
    [L.rInner + 0.008 * S, L.floorThick],
    [0, L.floorThick]
  ];
  const outerPotGeo = makeLatheProfile(outerPotPts, latheSegs, null, 42);
  const potBodyMesh = markNamedPart(makeMesh('pot_body_outer', outerPotGeo, matEnamel));
  potBodyMesh.position.set(0, L.potBaseY, 0);
  potBodyMesh.userData.aoOccluder = false;
  animGroup.add(potBodyMesh);
  outerPotGeo.dispose();

  const linerPts = [
    [0, L.floorThick + 0.007 * S],
    [L.rInner - 0.018 * S, L.floorThick + 0.007 * S],
    [L.rInner - 0.002 * S, L.floorThick + 0.032 * S],
    [L.rInner, L.potH * 0.952],
    [L.rInner - 0.007 * S, L.potH * 0.952],
    [L.rInner - 0.009 * S, L.floorThick + 0.036 * S],
    [L.rInner - 0.024 * S, L.floorThick + 0.016 * S],
    [0, L.floorThick + 0.016 * S]
  ];
  const linerGeo = makeLatheProfile(linerPts, lodSeg(28, 18), null, 45);
  const potLinerMesh = markNamedPart(makeMesh('pot_inner_liner', linerGeo, matCream));
  potLinerMesh.position.set(0, L.potBaseY, 0);
  potLinerMesh.userData.aoOccluder = false;
  animGroup.add(potLinerMesh);
  linerGeo.dispose();

  const rimPts = [
    [L.rInner - 0.009 * S, L.potH * 0.946],
    [L.rOuter * 1.058, L.potH * 0.946],
    [L.rOuter * 1.062, L.potH * 0.985],
    [L.rOuter * 1.045, L.potH + 0.009 * S],
    [L.rInner - 0.006 * S, L.potH + 0.009 * S],
    [L.rInner - 0.010 * S, L.potH * 0.985],
    [L.rInner - 0.009 * S, L.potH * 0.946]
  ];
  const rimGeo = makeLatheProfile(rimPts, latheSegs, null, 38);
  const rimMesh = markNamedPart(makeMesh('pot_iron_rim', rimGeo, matIron));
  rimMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const baseRingPts = [
    [0, 0],
    [L.rOuter * 0.72, 0],
    [L.rOuter * 0.74, 0.006 * S],
    [0, 0.006 * S]
  ];
  const baseRingGeo = makeLatheProfile(baseRingPts, lodSeg(24, 16), null, 40);
  const baseRingMesh = makeMesh('pot_induction_base', baseRingGeo, matIron);
  baseRingMesh.position.set(0, L.potBaseY + 0.001 * S, 0);
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const handleY = L.potBaseY + L.potH * 0.78;
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.3));
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const xIn = sgn * (L.rOuter * 0.94);
    const xMid = sgn * (L.rOuter + 0.056 * S);
    const xOut = sgn * (L.rOuter + 0.072 * S);
    const hPts = [
      [xIn, handleY - 0.004 * S, -0.052 * S],
      [xMid, handleY + 0.006 * S, -0.048 * S],
      [xOut, handleY + 0.012 * S, 0],
      [xMid, handleY + 0.006 * S, 0.048 * S],
      [xIn, handleY - 0.004 * S, 0.052 * S]
    ];
    const hGeo = makeTaperedTube(hPts, [0.013 * S, 0.014 * S, 0.015 * S, 0.014 * S, 0.013 * S], 16, 10, {
      profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0]
    });
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${sideTag}`, hGeo, matEnamel));
    animGroup.add(handleMesh);
    hGeo.dispose();

    for (const [bi, bz] of [[-0.050 * S], [0.050 * S]].map((v, idx) => [idx, v[0]])) {
      const boss = makeMesh(`pot_handle_boss_${sideTag}_${bi + 1}`, bossGeo, matEnamel);
      boss.position.set(sgn * (L.rOuter * 0.985), handleY - 0.004 * S, bz);
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();

  const badgeW = 0.115 * S;
  const badgeH = 0.054 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.022 * S, 0.009 * S, 2, 2.4));
  const frontBadge = markNamedPart(makeMesh('pot_front_badge', badgeGeo, matBrass));
  frontBadge.position.set(0, L.potBaseY + L.potH * 0.52, L.rOuter * 0.995);
  animGroup.add(frontBadge);

  const rearBadge = makeMesh('pot_rear_badge', badgeGeo, matIron);
  rearBadge.position.set(0, L.potBaseY + L.potH * 0.48, -(L.rOuter * 0.995));
  animGroup.add(rearBadge);
  badgeGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_pot_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7B8';
    ctx2d.font = 'bold 30px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COCOTTE', w * 0.5, h * 0.42, w - 34);
    ctx2d.fillStyle = '#D8A94E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('24 CM · CAST', w * 0.5, h * 0.74, w - 38);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('pot_front_crest', frontBadge, matBrandDecal, [badgeW * 0.84, badgeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const hingeKnuckle = makeMesh('pot_rear_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, L.lidRimY - 0.012 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const pip = makeMesh(`pot_hearth_pip_${sgn > 0 ? 'l' : 'r'}`, pipGeo, matHeatPip, false);
    pip.position.set(sgn * (badgeW * 0.62), L.potBaseY + L.potH * 0.52, L.rOuter * 1.005);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  if (L.hasTrivetAndStew) {
    const brothPts = [
      [0, -0.012 * S],
      [L.rStew, -0.012 * S],
      [L.rStew, 0.003 * S],
      [L.rStew * 0.65, 0.008 * S],
      [0, 0.010 * S]
    ];
    const brothGeo = makeLatheProfile(brothPts, lodSeg(24, 16), null, 45);
    const brothMesh = markNamedPart(makeMesh('stew_broth', brothGeo, matBroth, false));
    brothMesh.position.set(0, L.stewY, 0);
    animGroup.add(brothMesh);
    brothGeo.dispose();

    const beefCoords = [[-0.055, 0.045], [0.062, -0.032], [-0.012, -0.065]];
    for (const [bi, [bx, bz]] of beefCoords.entries()) {
      const bGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.2, scaleY: 0.72, scaleZ: 0.95, seed: 11 + bi * 5 });
      const beef = makeMesh(`stew_beef_${bi + 1}`, bGeo, matBeef);
      beef.position.set(bx * S * (L.rOuter / 0.22), L.stewY + 0.007 * S, bz * S * (L.rOuter / 0.22));
      beef.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      animGroup.add(beef);
      bGeo.dispose();
    }

    const carrotGeo = makeLatheProfile([
      [0, -0.007 * S], [0.022 * S, -0.007 * S], [0.024 * S, 0], [0.022 * S, 0.007 * S], [0, 0.007 * S]
    ], 12, null, 35);
    const carrotCoords = [[0.048, 0.054], [-0.068, -0.018], [0.005, 0.018]];
    for (const [ci, [cx, cz]] of carrotCoords.entries()) {
      const carrot = makeMesh(`stew_carrot_${ci + 1}`, carrotGeo, matCarrot);
      carrot.position.set(cx * S * (L.rOuter / 0.22), L.stewY + 0.008 * S, cz * S * (L.rOuter / 0.22));
      carrot.rotation.set(0.18 * (ci - 1), ci * 1.1, -0.15);
      animGroup.add(carrot);
    }
    carrotGeo.dispose();

    const potCoords = [[-0.028, 0.078], [0.066, 0.012]];
    for (const [pi, [px, pz]] of potCoords.entries()) {
      const pGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.1, scaleY: 0.8, scaleZ: 1.05, seed: 31 + pi * 7 });
      const potato = makeMesh(`stew_potato_${pi + 1}`, pGeo, matPotato);
      potato.position.set(px * S * (L.rOuter / 0.22), L.stewY + 0.006 * S, pz * S * (L.rOuter / 0.22));
      animGroup.add(potato);
      pGeo.dispose();
    }

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.022 * S], [0.014 * S, -0.008 * S], [0.016 * S, 0.008 * S], [0, 0.026 * S], [-0.016 * S, 0.008 * S], [-0.014 * S, -0.008 * S]],
      0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const [hi, hx, hz, hRot] of [[1, -0.015, 0.002, 0.4], [2, 0.026, -0.036, -0.9]]) {
      const leaf = makeMesh(`stew_herb_leaf_${hi}`, leafGeo, matHerb);
      leaf.position.set(hx * S * (L.rOuter / 0.22), L.stewY + 0.015 * S, hz * S * (L.rOuter / 0.22));
      leaf.rotation.set(0.08, hRot, -0.06);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidRimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidOuterPts = [
    [0, L.lidDomeH - 0.016 * S],
    [L.rOuter * 0.56, L.lidDomeH * 0.72],
    [L.rInner - 0.006 * S, 0.004 * S],
    [L.rInner - 0.006 * S, -0.012 * S],
    [L.rInner + 0.004 * S, -0.012 * S],
    [L.rInner + 0.004 * S, 0.002 * S],
    [L.rOuter * 1.055, 0.002 * S],
    [L.rOuter * 1.060, 0.020 * S],
    [L.rOuter * 0.94, L.lidDomeH * 0.42],
    [L.rOuter * 0.85, L.lidDomeH * 0.52],
    [L.rOuter * 0.78, L.lidDomeH * 0.50],
    [L.rOuter * 0.66, L.lidDomeH * 0.74],
    [L.rOuter * 0.58, L.lidDomeH * 0.72],
    [L.rOuter * 0.46, L.lidDomeH * 0.90],
    [L.rOuter * 0.36, L.lidDomeH * 0.92],
    [L.rOuter * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ];
  const lidOuterGeo = makeLatheProfile(lidOuterPts, latheSegs, null, 38);
  const lidDomeMesh = markNamedPart(makeMesh('lid_dome_outer', lidOuterGeo, matEnamel));
  lidDomeMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDomeMesh);
  lidOuterGeo.dispose();

  const lidInnerPts = [
    [0, L.lidDomeH - 0.024 * S],
    [L.rOuter * 0.54, L.lidDomeH * 0.66],
    [L.rInner - 0.014 * S, 0.002 * S],
    [L.rInner - 0.014 * S, 0.009 * S],
    [L.rOuter * 0.54, L.lidDomeH * 0.71],
    [0, L.lidDomeH - 0.018 * S]
  ];
  const lidInnerGeo = makeLatheProfile(lidInnerPts, lodSeg(24, 16), null, 45);
  const lidInnerMesh = makeMesh('lid_inner_cream_liner', lidInnerGeo, matCream);
  lidInnerMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidInnerMesh);
  lidInnerGeo.dispose();

  const noduleGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const nr = L.rInner * 0.55;
    const nod = makeMesh(`lid_basting_nodule_${i + 1}`, noduleGeo, matCream);
    nod.position.set(Math.cos(a) * nr, L.lidDomeH * 0.56, lidCenterZ + Math.sin(a) * nr);
    lidOffset.add(nod);
  }
  noduleGeo.dispose();

  const knobCollarPts = [
    [0, -0.006 * S],
    [L.rKnob * 0.86, -0.006 * S],
    [L.rKnob * 0.82, 0.008 * S],
    [L.rKnob * 0.54, 0.012 * S],
    [0, 0.012 * S]
  ];
  const knobCollarGeo = makeLatheProfile(knobCollarPts, lodSeg(22, 14), null, 38);
  const knobCollarMesh = makeMesh('lid_knob_collar', knobCollarGeo, matBrass);
  knobCollarMesh.position.set(0, L.lidDomeH, lidCenterZ);
  lidOffset.add(knobCollarMesh);
  knobCollarGeo.dispose();

  const knobPts = [
    [0, 0.006 * S],
    [L.rKnob * 0.46, 0.006 * S],
    [L.rKnob * 0.40, L.knobH * 0.42],
    [L.rKnob * 0.88, L.knobH * 0.62],
    [L.rKnob * 1.00, L.knobH * 0.80],
    [L.rKnob * 0.94, L.knobH * 0.94],
    [L.rKnob * 0.78, L.knobH],
    [0, L.knobH]
  ];
  const knobGeo = makeLatheProfile(knobPts, lodSeg(26, 16), null, 40);
  const knobMesh = markNamedPart(makeMesh('lid_brass_knob', knobGeo, matBrass));
  knobMesh.position.set(0, L.lidDomeH, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const matKnobDecal = makeCanvasDecal('mat_lid_knob_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B88935';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF1C2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6D6';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★', cx, cy + 2, w * 0.6);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.52 });
  mountSurfaceDecal('lid_knob_emblem', knobMesh, matKnobDecal, [L.rKnob * 1.32, L.rKnob * 1.32], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const ventGeo = makeLatheProfile([
    [0, -0.005 * S], [0.015 * S, -0.005 * S], [0.015 * S, 0.008 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
  ], 14, null, 35);
  const ventMesh = makeMesh('lid_steam_vent', ventGeo, matBrass);
  ventMesh.position.set(-L.rOuter * 0.42, L.lidDomeH * 0.80, lidCenterZ - L.rOuter * 0.36);
  ventMesh.rotation.set(-0.22, 0, 0.22);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  const hingeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.032 * S, 0.005 * S, 2, 2.4));
  const hingeTab = makeMesh('lid_rear_hinge_tab', hingeTabGeo, matBrass);
  hingeTab.position.set(0, 0.004 * S, 0.012 * S);
  lidOffset.add(hingeTab);
  hingeTabGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.potBaseY + L.potH * 0.70, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dutch_oven_body',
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