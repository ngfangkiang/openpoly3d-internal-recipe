// Asset: wooden_rum_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_rum_barrel',
  name: 'Wooden Rum Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.46,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['pirate', 'tavern', 'dungeon', 'barrel', 'rum', 'keg', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed top head center for stacking tankards, candles, or small tavern props',
    slot_1: 'Front brass spigot nozzle tip for rum pour VFX or tankard fill alignment',
    interior_socket: 'Center barrel cavity for loot drops or splash VFX on break'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'charred_cask', 'gilded_corsair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasTavernMug: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tapOpen: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Oak Rum Barrel',
      values: { colorway: 'aged_oak', accentColor: '', barrelHeight: 0.96, hoopCount: 4, hasTavernMug: true, tapOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Small Ship Keg',
      values: { colorway: 'charred_cask', accentColor: '', barrelHeight: 0.72, hoopCount: 2, hasTavernMug: false, tapOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Corsair Hogshead',
      values: { colorway: 'gilded_corsair', accentColor: '', barrelHeight: 1.24, hoopCount: 6, hasTavernMug: true, tapOpen: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Smuggler Lantern Cask',
      values: { colorway: 'charred_cask', accentColor: '#FF9E2C', barrelHeight: 1.00, hoopCount: 4, hasTavernMug: true, tapOpen: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Sealed Cargo Cask',
      values: { colorway: 'gilded_corsair', accentColor: '#00E5FF', barrelHeight: 1.12, hoopCount: 6, hasTavernMug: false, tapOpen: 0.0, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_dungeon_crate',
    'tavern_oak_stool',
    'brass_ship_lantern',
    'pirate_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'charred_cask', 'gilded_corsair'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.24, 0.96);
  const hoopCountRaw = clampInt(options.hoopCount, 2, 6, 4);
  const hoopCount = hoopCountRaw <= 2 ? 2 : (hoopCountRaw >= 6 ? 6 : 4);
  const hasTavernMug = options.hasTavernMug !== undefined ? Boolean(options.hasTavernMug) : true;
  const tapOpen = clamp(options.tapOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hoopCount, hasTavernMug, tapOpen, nightMode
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
    aged_oak:       { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', rope: '#C8AE7D', glass: '#3B8C5A', rum: '#C95B1C', gem: '#FF9E2C', seal: '#C93B4B' },
    charred_cask:   { wood: '#69462C', woodDark: '#472E1B', iron: '#2E333B', brass: '#B8924A', rope: '#A6906A', glass: '#4A7C6A', rum: '#B84A14', gem: '#FF9E2C', seal: '#B23A48' },
    gilded_corsair: { wood: '#854E2A', woodDark: '#59311A', iron: '#433834', brass: '#E6B84C', rope: '#D6BC8A', glass: '#2F7D6D', rum: '#D96B1E', gem: '#00E5FF', seal: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = barrelHeight / 0.96;
  const H = barrelHeight;
  const rRim = 0.285 * S;
  const rBelly = 0.365 * S;
  const chimeThick = 0.032 * S;
  const headRecess = 0.044 * S;
  const headY = H - headRecess;
  const hoopThick = 0.013 * S;
  const hoopBandH = 0.048 * S;
  const spigotY = H * 0.27;
  const crestY = H * 0.56;
  const rCrest = 0.095 * S;
  const rMug = 0.062 * S;
  const rBottle = 0.046 * S;
  const rBung = 0.034 * S;

  const L = strictLayout({
    S, H, rRim, rBelly, chimeThick, headRecess, headY,
    hoopThick, hoopBandH, spigotY, crestY, rCrest, rMug, rBottle, rBung,
    hoopCount, hasTavernMug: hasTavernMug ? 1 : 0
  });

  const evalBarrelR = (yVal) => {
    const u = Math.max(0, Math.min(1, yVal / L.H));
    const bulge = Math.sin(u * Math.PI);
    return L.rRim + (L.rBelly - L.rRim) * Math.pow(bulge, 0.85);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_barrel_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_barrel_cork', 'wood_natural', {
    color: '#B5895A', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matSeal = makeMat('mat_barrel_wax_seal', 'primary_surface', {
    color: pal.seal, roughness: 0.42, metalness: 0.04
  });
  const matFoam = makeMat('mat_mug_foam', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.46, metalness: 0.02
  });
  const matRum = makeMat('mat_rum_liquid', 'primary_surface', {
    color: pal.rum, roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_barrel_gem', 'emissive_core', {
    color: gemHex, roughness: 0.14, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_barrel_rope) matByName.mat_barrel_rope.color.set(p.rope);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_rum_liquid) matByName.mat_rum_liquid.color.set(p.rum);
    if (matByName.mat_barrel_wax_seal) matByName.mat_barrel_wax_seal.color.set(p.seal);
    if (matByName.mat_barrel_gem) {
      matByName.mat_barrel_gem.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_barrel_gem, gHex, 1.35);
    }
  });

  const bodyPts = [
    [0, 0.022 * S],
    [L.rRim - L.chimeThick, 0.022 * S],
    [L.rRim - L.chimeThick, 0],
    [L.rRim, 0]
  ];
  const bodySteps = 12;
  for (let i = 1; i < bodySteps; i++) {
    const yVal = (i / bodySteps) * L.H;
    bodyPts.push([evalBarrelR(yVal), yVal]);
  }
  bodyPts.push(
    [L.rRim, L.H],
    [L.rRim - L.chimeThick * 0.85, L.H],
    [L.rRim - L.chimeThick, L.H - 0.006 * S],
    [L.rRim - L.chimeThick, L.headY],
    [0, L.headY]
  );

  const bodyGeo = makeLatheProfile(bodyPts, 24, null, 28);
  const bodyMesh = markNamedPart(makeMesh('barrel_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const staveCount = 12;
  for (let i = 0; i < staveCount; i++) {
    const ang = (i / staveCount) * Math.PI * 2 + Math.PI / staveCount;
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const pts = [];
    const segs = 7;
    for (let j = 0; j <= segs; j++) {
      const yVal = 0.014 * S + (j / segs) * (L.H - 0.028 * S);
      const rVal = evalBarrelR(yVal) - 0.002 * S;
      pts.push([sinA * rVal, yVal, cosA * rVal]);
    }
    const staveGeo = makeTaperedTube(pts, 0.011 * S, 8, 4, {
      profile: 'rect', aspect: 0.45, capEnds: true, normalHint: [sinA, 0, cosA]
    });
    const staveMesh = makeMesh(`barrel_stave_seam_${i + 1}`, staveGeo, i % 3 === 0 ? matWoodDark : matWood);
    animGroup.add(staveMesh);
    staveGeo.dispose();
  }

  const innerHeadR = L.rRim - L.chimeThick - 0.006 * S;
  const plankCount = 4;
  const plankW = (innerHeadR * 1.92) / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const px = -innerHeadR * 0.96 + plankW * (i + 0.5);
    const chord = Math.sqrt(Math.max(0.01, innerHeadR * innerHeadR - px * px)) * 1.92;
    const pH = (0.016 + (rand() - 0.5) * 0.003) * S;
    const plankGeo = makeRoundedBox(plankW - 0.006 * S, pH, chord, 0.004 * S, 1, 2.4);
    const plank = makeMesh(`barrel_top_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.headY + pH * 0.42, 0);
    plank.rotation.z = (rand() - 0.5) * 0.02;
    animGroup.add(plank);
    plankGeo.dispose();
  }

  const bungGeo = makeLatheProfile([
    [0, 0],
    [L.rBung * 0.78, 0],
    [L.rBung, 0.028 * S],
    [L.rBung * 0.92, 0.036 * S],
    [0, 0.036 * S]
  ], 14, null, 28);
  const bungMesh = markNamedPart(makeMesh('barrel_top_bung', bungGeo, matCork));
  bungMesh.position.set(-0.02 * S, L.headY + 0.004 * S, -0.11 * S);
  bungMesh.rotation.z = 0.04;
  animGroup.add(bungMesh);
  bungGeo.dispose();

  const hoopFracs = L.hoopCount === 2
    ? [0.16, 0.84]
    : (L.hoopCount === 6 ? [0.10, 0.26, 0.42, 0.58, 0.74, 0.90] : [0.12, 0.34, 0.66, 0.88]);
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.hoopBandH + 0.008 * S, 0.018 * S, 0.004 * S, 1, 2.8));

  for (let hIdx = 0; hIdx < hoopFracs.length; hIdx++) {
    const yCenter = hoopFracs[hIdx] * L.H;
    const yBot = yCenter - L.hoopBandH * 0.5;
    const yTop = yCenter + L.hoopBandH * 0.5;
    const rBot = evalBarrelR(yBot);
    const rMid = evalBarrelR(yCenter);
    const rTop = evalBarrelR(yTop);
    const hoopMat = (colorway === 'gilded_corsair' && (hIdx === 0 || hIdx === hoopFracs.length - 1)) ? matBrass : matIron;

    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rBot - 0.006 * S, yBot],
      [rBot + L.hoopThick * 0.72, yBot],
      [rBot + L.hoopThick, yBot + 0.007 * S],
      [rMid + L.hoopThick, yCenter],
      [rTop + L.hoopThick, yTop - 0.007 * S],
      [rTop + L.hoopThick * 0.72, yTop],
      [rTop - 0.006 * S, yTop],
      [rBot - 0.006 * S, yBot]
    ], 24, null, 24));
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, hoopMat));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const claspAng = Math.PI + (hIdx % 2 === 0 ? 0.28 : -0.28);
    const clasp = makeMesh(`barrel_hoop_clasp_${hIdx + 1}`, claspGeo, hoopMat);
    clasp.position.set(Math.sin(claspAng) * (rMid + L.hoopThick * 0.85), yCenter, Math.cos(claspAng) * (rMid + L.hoopThick * 0.85));
    clasp.rotation.y = claspAng;
    animGroup.add(clasp);

    const rivetCount = 6;
    for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
      const rAng = (rIdx / rivetCount) * Math.PI * 2 + (hIdx % 2) * (Math.PI / rivetCount);
      const riv = makeMesh(`barrel_rivet_${hIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.sin(rAng) * (rMid + L.hoopThick + 0.002 * S), yCenter, Math.cos(rAng) * (rMid + L.hoopThick + 0.002 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.056 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.048 * S, 0.010 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const hY = L.H * 0.50;
    const rSide = evalBarrelR(hY);
    const sideTag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`barrel_handle_bracket_${sideTag}`, handleBracketGeo, matIron);
    bracket.position.set(sx * (rSide - 0.002 * S), hY, 0);
    animGroup.add(bracket);

    const ring = markNamedPart(makeMesh(`barrel_handle_ring_${sideTag}`, handleRingGeo, matBrass));
    ring.rotation.y = Math.PI / 2;
    ring.position.set(sx * (rSide + 0.018 * S), hY - 0.028 * S, 0);
    ring.rotation.z = sx * 0.22;
    animGroup.add(ring);
  }
  handleBracketGeo.dispose();
  handleRingGeo.dispose();

  const rCrestZ = evalBarrelR(L.crestY);
  const crestDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rCrest, 0],
    [L.rCrest * 1.04, 0.010 * S],
    [L.rCrest * 0.96, 0.022 * S],
    [0, 0.022 * S]
  ], 18, null, 28);
  const crestDisc = markNamedPart(makeMesh('barrel_front_crest_disc', crestDiscGeo, matWoodDark));
  crestDisc.rotation.x = Math.PI / 2;
  crestDisc.position.set(0, L.crestY, rCrestZ - 0.006 * S);
  animGroup.add(crestDisc);
  crestDiscGeo.dispose();

  const matRumLabel = makeCanvasDecal('mat_rum_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B10';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RUM', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('X X X', w * 0.5, h * 0.68, w * 0.60);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.15, clipCircle: true });

  mountSurfaceDecal('barrel_front_rum_label', crestDisc, matRumLabel, [L.rCrest * 1.72, L.rCrest * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearBrandGeo = makeRoundedBox(0.18 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const rearBrand = markNamedPart(makeMesh('barrel_rear_brand_plaque', rearBrandGeo, matWoodDark));
  rearBrand.position.set(0, L.H * 0.52, -(evalBarrelR(L.H * 0.52) - 0.004 * S));
  animGroup.add(rearBrand);
  rearBrandGeo.dispose();

  const matRearStamp = makeCanvasDecal('mat_rear_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2516';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8924A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D2A6';
    ctx2d.font = 'bold 36px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PORT ROYAL', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('CASK NO. 17', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.10 });

  mountSurfaceDecal('barrel_rear_brand_decal', rearBrand, matRearStamp, [0.155 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rSpigotZ = evalBarrelR(L.spigotY);
  const escutcheonPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    escutcheonPts.push([Math.cos(a) * 0.056 * S, Math.sin(a) * 0.056 * S]);
  }
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonPts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const escMesh = markNamedPart(makeMesh('spigot_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, L.spigotY, rSpigotZ - 0.004 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const pipeGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.028 * S, 0.022 * S],
    [0.021 * S, 0.032 * S],
    [0.021 * S, 0.088 * S],
    [0.026 * S, 0.098 * S],
    [0.020 * S, 0.118 * S],
    [0, 0.118 * S]
  ], 14, null, 28);
  const pipeMesh = markNamedPart(makeMesh('spigot_pipe', pipeGeo, matBrass));
  pipeMesh.rotation.x = Math.PI / 2;
  pipeMesh.position.set(0, L.spigotY, rSpigotZ + 0.004 * S);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const spoutCurve = [
    [0, L.spigotY, rSpigotZ + 0.098 * S],
    [0, L.spigotY - 0.006 * S, rSpigotZ + 0.126 * S],
    [0, L.spigotY - 0.026 * S, rSpigotZ + 0.142 * S],
    [0, L.spigotY - 0.058 * S, rSpigotZ + 0.146 * S]
  ];
  const spoutGeo = makeTaperedTube(spoutCurve, [0.017 * S, 0.016 * S, 0.014 * S, 0.012 * S], 10, 10, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('spigot_nozzle', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const valveHubY = L.spigotY + 0.024 * S;
  const valveHubZ = rSpigotZ + 0.072 * S;
  const valveCollarGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.022 * S],
    [0.016 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12, null, 28);
  const valveCollar = makeMesh('spigot_valve_collar', valveCollarGeo, matBrass);
  valveCollar.position.set(0, L.spigotY + 0.006 * S, valveHubZ);
  animGroup.add(valveCollar);
  valveCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, valveHubY, valveHubZ], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: tapOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-tapOpen * (Math.PI * 0.48), 0, 0] });

  const leverStemGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.052 * S],
    [0.016 * S, 0.062 * S],
    [0, 0.062 * S]
  ], 10, null, 28);
  const leverStem = makeMesh('spigot_lever_stem', leverStemGeo, matBrass);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const leverBar = markNamedPart(makeMesh('spigot_lever_handle', leverBarGeo, matBrass));
  leverBar.position.set(0, 0.056 * S, 0);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();

  const tapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const tapGem = markNamedPart(makeMesh('spigot_lever_gem', tapGemGeo, matGem, false));
  tapGem.position.set(0, 0.074 * S, 0);
  leverOffset.add(tapGem);
  tapGemGeo.dispose();

  if (tapOpen > 0.15) {
    const streamH = Math.max(0.08 * S, (L.spigotY - 0.066 * S));
    const streamPts = [
      [0, L.spigotY - 0.054 * S, rSpigotZ + 0.146 * S],
      [0, L.spigotY - 0.054 * S - streamH * 0.5, rSpigotZ + 0.152 * S],
      [0, 0.012 * S, rSpigotZ + 0.156 * S]
    ];
    const streamGeo = makeTaperedTube(streamPts, [0.008 * S, 0.006 * S, 0.010 * S], 8, 8, { capEnds: true });
    const streamMesh = makeMesh('rum_pour_stream', streamGeo, matRum, false);
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.048 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.15, scaleY: 0.16, scaleZ: 1.05, seed: 11
    });
    const puddleMesh = makeMesh('rum_pour_puddle', puddleGeo, matRum, false);
    puddleMesh.position.set(0, 0.008 * S, rSpigotZ + 0.156 * S);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();
  }

  const ropePts = [];
  const ropeSegs = 28;
  const rRopeLoop = L.rRim + 0.018 * S;
  for (let i = 0; i < ropeSegs; i++) {
    const a = (i / ropeSegs) * Math.PI * 2;
    ropePts.push([Math.sin(a) * rRopeLoop, 0.018 * S + Math.sin(a * 3) * 0.003 * S, Math.cos(a) * rRopeLoop]);
  }
  const ropeGeo = makeTaperedTube(ropePts, 0.015 * S, 28, 7, { closed: true });
  const ropeMesh = markNamedPart(makeMesh('barrel_base_rope', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  if (hasTavernMug) {
    const mugX = 0.085 * S;
    const mugZ = 0.052 * S;
    const mugBaseY = L.headY + 0.012 * S;

    const mugGeo = makeLatheProfile([
      [0, 0],
      [L.rMug, 0],
      [L.rMug * 0.94, 0.075 * S],
      [L.rMug * 0.86, 0.142 * S],
      [L.rMug * 0.72, 0.142 * S],
      [L.rMug * 0.70, 0.118 * S],
      [0, 0.118 * S]
    ], 16, null, 28);
    const mugMesh = markNamedPart(makeMesh('tavern_rum_mug', mugGeo, matWoodDark));
    mugMesh.position.set(mugX, mugBaseY, mugZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = makeLatheProfile([
      [L.rMug * 0.90, 0],
      [L.rMug * 1.03, 0],
      [L.rMug * 1.03, 0.018 * S],
      [L.rMug * 0.90, 0.018 * S],
      [L.rMug * 0.90, 0]
    ], 16, null, 24);
    for (const [bIdx, bY] of [[1, 0.022 * S], [2, 0.102 * S]]) {
      const mb = makeMesh(`tavern_mug_band_${bIdx}`, mugBandGeo, matBrass);
      mb.position.set(mugX, mugBaseY + bY, mugZ);
      animGroup.add(mb);
    }
    mugBandGeo.dispose();

    const mugHandlePts = [
      [mugX + L.rMug * 0.86, mugBaseY + 0.118 * S, mugZ],
      [mugX + L.rMug * 1.56, mugBaseY + 0.112 * S, mugZ],
      [mugX + L.rMug * 1.62, mugBaseY + 0.068 * S, mugZ],
      [mugX + L.rMug * 1.48, mugBaseY + 0.028 * S, mugZ],
      [mugX + L.rMug * 0.92, mugBaseY + 0.024 * S, mugZ]
    ];
    const mugHandleGeo = makeTaperedTube(mugHandlePts, 0.011 * S, 10, 6, { capEnds: true });
    const mugHandle = makeMesh('tavern_mug_handle', mugHandleGeo, matWoodDark);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const foamGeo = makeSmoothBlob(L.rMug * 0.76, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.02, scaleY: 0.56, scaleZ: 1.02, seed: 19
    });
    const foamMesh = makeMesh('tavern_mug_foam', foamGeo, matFoam);
    foamMesh.position.set(mugX, mugBaseY + 0.138 * S, mugZ);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const botX = -0.102 * S;
    const botZ = 0.062 * S;
    const botBaseY = L.headY + 0.012 * S;

    const rumCoreGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rBottle * 0.84, 0.008 * S],
      [L.rBottle * 0.86, 0.095 * S],
      [L.rBottle * 0.62, 0.125 * S],
      [0, 0.125 * S]
    ], 14, null, 28);
    const rumCore = makeMesh('rum_bottle_liquid', rumCoreGeo, matRum, false);
    rumCore.position.set(botX, botBaseY, botZ);
    animGroup.add(rumCore);
    rumCoreGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle, 0],
      [L.rBottle * 1.02, 0.102 * S],
      [L.rBottle * 0.42, 0.148 * S],
      [L.rBottle * 0.38, 0.210 * S],
      [L.rBottle * 0.48, 0.222 * S],
      [L.rBottle * 0.44, 0.232 * S],
      [0, 0.232 * S]
    ], 16, null, 28);
    const bottleMesh = markNamedPart(makeMesh('tavern_rum_bottle', bottleGeo, matGlass, false));
    bottleMesh.position.set(botX, botBaseY, botZ);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const botCorkGeo = makeLatheProfile([
      [0, 0],
      [L.rBottle * 0.30, 0],
      [L.rBottle * 0.34, 0.032 * S],
      [0, 0.032 * S]
    ], 10, null, 28);
    const botCork = makeMesh('rum_bottle_cork', botCorkGeo, matCork);
    botCork.position.set(botX, botBaseY + 0.224 * S, botZ);
    animGroup.add(botCork);
    botCorkGeo.dispose();

    const sealDropGeo = makeSmoothBlob(0.014 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.65, seed: 5
    });
    const sealDrop = makeMesh('rum_bottle_wax_seal', sealDropGeo, matSeal);
    sealDrop.position.set(botX, botBaseY + 0.155 * S, botZ + L.rBottle * 0.46);
    animGroup.add(sealDrop);
    sealDropGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.headY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spigotY - 0.058 * S, rSpigotZ + 0.146 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.H * 0.50, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_barrel_body',
    type: 'capsule',
    axis: 'y',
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