// Asset: gothic_hide_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gothic_hide_rack',
  name: 'Gothic Hide Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'resource_processor', 'customizable_colorway'],
  sceneTags: ['gothic', 'crafting', 'tannery', 'hide_rack', 'leather', 'medieval', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Right upright forged peg for hanging a fleshing knife, shears, or crafting tool',
    slot_2: 'Front floor workstation spot for extra pelts, supply crates, or tannery props',
    top_stack: 'Upper gothic arch finial mount for a hanging banner, lantern, or trophy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ebony_tannery',
      options: ['ebony_tannery', 'crimson_inquisitor', 'ashen_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    hasTanningGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGothicLantern: {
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
      label: 'Ebony Tannery Rack',
      values: { colorway: 'ebony_tannery', accentColor: '', rackWidth: 1.32, hasTanningGear: true, hasGothicLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Frame',
      values: { colorway: 'ashen_crypt', accentColor: '', rackWidth: 1.05, hasTanningGear: false, hasGothicLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Master Tannery',
      values: { colorway: 'crimson_inquisitor', accentColor: '', rackWidth: 1.65, hasTanningGear: true, hasGothicLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Crypt Rack',
      values: { colorway: 'ashen_crypt', accentColor: '#00E5FF', rackWidth: 1.38, hasTanningGear: true, hasGothicLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lanternless Supply Rack',
      values: { colorway: 'crimson_inquisitor', accentColor: '#FF9E2C', rackWidth: 1.50, hasTanningGear: true, hasGothicLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_tanning_vat',
    'leatherworker_workbench',
    'wrought_iron_lantern_post',
    'rolled_beast_pelts'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ebony_tannery', 'crimson_inquisitor', 'ashen_crypt'], 'ebony_tannery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.65, 1.32);
  const hasTanningGear = options.hasTanningGear !== undefined ? Boolean(options.hasTanningGear) : true;
  const hasGothicLantern = options.hasGothicLantern !== undefined ? Boolean(options.hasGothicLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasTanningGear, hasGothicLantern, nightMode, scale: scaleVal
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
    ebony_tannery:      { wood: '#4E392C', hide: '#8C5E3C', hideRoll: '#6E4528', rope: '#C9B38C', iron: '#333942', brass: '#C89844', steel: '#B6C2CE', liquid: '#4A2B18', glow: '#FF9E2C' },
    crimson_inquisitor: { wood: '#3F2B28', hide: '#7D3535', hideRoll: '#592626', rope: '#D2BC96', iron: '#2A2E36', brass: '#D9A74A', steel: '#C0CAD4', liquid: '#3D1E1B', glow: '#FF5E3A' },
    ashen_crypt:        { wood: '#484C52', hide: '#6E665E', hideRoll: '#524B45', rope: '#B5AC9D', iron: '#2D343E', brass: '#9AA8B5', steel: '#B8C6D4', liquid: '#2D383D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ebony_tannery;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const postW = 0.095 * S;
  const postH = 1.64 * S;
  const postX = rackW * 0.5 - 0.08 * S;
  const sledW = 0.125 * S;
  const sledH = 0.09 * S;
  const sledD = 0.78 * S;
  const lowerBeamY = 0.27 * S;
  const upperBeamY = 1.44 * S;
  const beamThick = 0.072 * S;
  const hideW = Math.max(0.56 * S, rackW - 0.42 * S);
  const hideH = (upperBeamY - lowerBeamY) - 0.24 * S;
  const hideCenterY = (lowerBeamY + upperBeamY) * 0.5;
  const rVatBot = 0.145 * S;
  const rVatTop = 0.175 * S;
  const vatH = 0.40 * S;
  const vatX = -(postX + sledW * 0.5 + rVatTop + 0.055 * S);
  const vatZ = 0.14 * S;
  const rRoll = 0.072 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, rackW, postW, postH, postX, sledW, sledH, sledD,
    lowerBeamY, upperBeamY, beamThick, hideW, hideH, hideCenterY,
    rVatBot, rVatTop, vatH, vatX, vatZ, rRoll, smooth
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHide = makeMat('mat_stretched_hide', 'primary_surface', {
    color: pal.hide, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'hide_wrinkle', weathering: 'subtle'
  });
  const matHideRoll = makeMat('mat_spare_pelt', 'primary_surface', {
    color: pal.hideRoll, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matRope = makeMat('mat_tension_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_aged_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_tannin_liquid', 'organic_skin', {
    color: pal.liquid, roughness: 0.14, metalness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ebony_tannery;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_stretched_hide) matByName.mat_stretched_hide.color.set(p.hide);
    if (matByName.mat_spare_pelt) matByName.mat_spare_pelt.color.set(p.hideRoll);
    if (matByName.mat_tension_rope) matByName.mat_tension_rope.color.set(p.rope);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_aged_brass) matByName.mat_aged_brass.color.set(p.brass);
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_tannin_liquid) matByName.mat_tannin_liquid.color.set(p.liquid);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.85);
    }
  });

  const frameNodes = [];
  const sledGeo = makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.016 * S, 2, L.smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW + 0.014 * S, L.sledH * 0.86, 0.095 * S, 0.012 * S, 2, 2.6));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.014 * S, 2, L.smooth, 0.92);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.095 * S, L.postW + 0.022 * S, 0.010 * S, 2, 2.6));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.022 * S], [0.028 * S, 0.045 * S],
    [0.044 * S, 0.088 * S], [0.022 * S, 0.145 * S], [0.008 * S, 0.21 * S], [0, 0.24 * S]
  ], 10));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matWood));
    sled.position.set(px, L.sledH * 0.5, 0);
    animGroup.add(sled);
    frameNodes.push(sled);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`sled_shoe_${tag}_${zTag}`, shoeGeo, matIron);
      shoe.position.set(px, L.sledH * 0.44, sz * (L.sledD * 0.5 - 0.048 * S));
      animGroup.add(shoe);

      const brace = makeStrutBetween(
        `sled_brace_${tag}_${zTag}`,
        [px, L.sledH * 0.72, sz * (L.sledD * 0.36)],
        [px, 0.48 * S, sz * 0.025 * S],
        [0.028 * S, 0.024 * S],
        matWood,
        { embed: 0.026 * S, radialSeg: 8, parent: animGroup }
      );
      frameNodes.push(brace);

      const rivet = makeMesh(`sled_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * (L.sledW * 0.5 + 0.006 * S), L.sledH * 0.5, sz * (L.sledD * 0.5 - 0.05 * S));
      animGroup.add(rivet);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.sledH * 0.65 + L.postH * 0.5, 0);
    animGroup.add(post);
    frameNodes.push(post);

    for (const [ci, cy] of [[1, L.lowerBeamY], [2, L.upperBeamY]]) {
      const collar = makeMesh(`post_collar_${tag}_${ci}`, collarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);

      const bolt = makeMesh(`collar_bolt_${tag}_${ci}`, rivetGeo, matBrass);
      bolt.position.set(px, cy, L.postW * 0.5 + 0.012 * S);
      animGroup.add(bolt);

      const boltBack = makeMesh(`collar_bolt_back_${tag}_${ci}`, rivetGeo, matBrass);
      boltBack.position.set(px, cy, -(L.postW * 0.5 + 0.012 * S));
      animGroup.add(boltBack);
    }

    const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matIron));
    finial.position.set(px, L.sledH * 0.65 + L.postH - 0.012 * S, 0);
    animGroup.add(finial);
    frameNodes.push(finial);
  }
  sledGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const beamW = L.rackW + 0.08 * S;
  const beamGeo = makeRoundedBox(beamW, L.beamThick, L.beamThick, 0.012 * S, 2, L.smooth);
  const lowerBeam = markNamedPart(makeMesh('rack_beam_lower', beamGeo, matWood));
  lowerBeam.position.set(0, L.lowerBeamY, 0);
  animGroup.add(lowerBeam);
  frameNodes.push(lowerBeam);

  const upperBeam = markNamedPart(makeMesh('rack_beam_upper', beamGeo, matWood));
  upperBeam.position.set(0, L.upperBeamY, 0);
  animGroup.add(upperBeam);
  frameNodes.push(upperBeam);
  beamGeo.dispose();

  const archSpan = L.postX * 0.92;
  const archCrownH = 0.34 * S;
  const archPts = [
    [-archSpan, 0],
    [-archSpan * 0.88, archCrownH * 0.36],
    [-archSpan * 0.56, archCrownH * 0.68],
    [-archSpan * 0.22, archCrownH * 0.90],
    [0, archCrownH],
    [archSpan * 0.22, archCrownH * 0.90],
    [archSpan * 0.56, archCrownH * 0.68],
    [archSpan * 0.88, archCrownH * 0.36],
    [archSpan, 0],
    [archSpan * 0.78, 0],
    [archSpan * 0.44, archCrownH * 0.46],
    [0, archCrownH * 0.68],
    [-archSpan * 0.44, archCrownH * 0.46],
    [-archSpan * 0.78, 0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.044 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const gothicArch = markNamedPart(makeMesh('gothic_arch_crown', archGeo, matIron));
  gothicArch.position.set(0, L.upperBeamY + L.beamThick * 0.36, 0);
  animGroup.add(gothicArch);
  frameNodes.push(gothicArch);
  archGeo.dispose();

  const apexSpireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.022 * S, 0.045 * S], [0.032 * S, 0.085 * S], [0.012 * S, 0.16 * S], [0, 0.20 * S]
  ], 10));
  const apexSpire = markNamedPart(makeMesh('arch_apex_finial', apexSpireGeo, matBrass));
  apexSpire.position.set(0, L.upperBeamY + L.beamThick * 0.36 + archCrownH - 0.015 * S, 0);
  animGroup.add(apexSpire);
  apexSpireGeo.dispose();

  const rearStrutA = makeStrutBetween(
    'rear_cross_brace_a',
    [-L.postX + 0.02 * S, L.lowerBeamY + 0.04 * S, -0.052 * S],
    [L.postX - 0.02 * S, L.upperBeamY - 0.04 * S, -0.052 * S],
    0.012 * S,
    matIron,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  const rearStrutB = makeStrutBetween(
    'rear_cross_brace_b',
    [L.postX - 0.02 * S, L.lowerBeamY + 0.04 * S, -0.068 * S],
    [-L.postX + 0.02 * S, L.upperBeamY - 0.04 * S, -0.068 * S],
    0.012 * S,
    matIron,
    { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  const rearMedallion = makeMesh('rear_brace_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.032 * S, 0.010 * S, 2, 2.4)), matBrass);
  rearMedallion.position.set(0, L.hideCenterY, -0.060 * S);
  rearMedallion.rotation.z = Math.PI * 0.25;
  animGroup.add(rearMedallion);
  frameNodes.push(rearStrutA, rearStrutB);

  const hw = L.hideW * 0.5;
  const hh = L.hideH * 0.5;
  const hidePts = [
    [0, hh * 0.96],
    [hw * 0.38, hh * 0.84],
    [hw * 0.86, hh * 1.02],
    [hw * 1.02, hh * 0.80],
    [hw * 0.84, hh * 0.36],
    [hw * 0.78, 0],
    [hw * 0.88, -hh * 0.42],
    [hw * 1.00, -hh * 0.84],
    [hw * 0.76, -hh * 1.02],
    [hw * 0.32, -hh * 0.86],
    [0, -hh * 0.98],
    [-hw * 0.32, -hh * 0.86],
    [-hw * 0.76, -hh * 1.02],
    [-hw * 1.00, -hh * 0.84],
    [-hw * 0.88, -hh * 0.42],
    [-hw * 0.78, 0],
    [-hw * 0.84, hh * 0.36],
    [-hw * 1.02, hh * 0.80],
    [-hw * 0.86, hh * 1.02],
    [-hw * 0.38, hh * 0.84]
  ];
  const hideGeo = makeBeveledExtrude(hidePts, 0.022 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
  });
  const hideMesh = markNamedPart(makeMesh('stretched_hide', hideGeo, matHide));
  hideMesh.position.set(0, L.hideCenterY, 0.006 * S);
  animGroup.add(hideMesh);
  hideGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_hide_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#331E12';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.66, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.34, h * 0.52);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#331E12';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIV', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0, clipCircle: true });
  mountSurfaceDecal('hide_tannery_brand', hideMesh, matBrandDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grommetGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
  const lacingPairs = [
    [[-hw * 0.78, L.hideCenterY + hh * 0.90, 0.006 * S], [-hw * 0.84, L.upperBeamY, 0]],
    [[0, L.hideCenterY + hh * 0.90, 0.006 * S], [0, L.upperBeamY, 0]],
    [[hw * 0.78, L.hideCenterY + hh * 0.90, 0.006 * S], [hw * 0.84, L.upperBeamY, 0]],
    [[-hw * 0.72, L.hideCenterY - hh * 0.90, 0.006 * S], [-hw * 0.80, L.lowerBeamY, 0]],
    [[0, L.hideCenterY - hh * 0.90, 0.006 * S], [0, L.lowerBeamY, 0]],
    [[hw * 0.72, L.hideCenterY - hh * 0.90, 0.006 * S], [hw * 0.80, L.lowerBeamY, 0]],
    [[-hw * 0.92, L.hideCenterY + hh * 0.68, 0.006 * S], [-L.postX, L.hideCenterY + hh * 0.76, 0]],
    [[-hw * 0.74, L.hideCenterY, 0.006 * S], [-L.postX, L.hideCenterY, 0]],
    [[-hw * 0.90, L.hideCenterY - hh * 0.72, 0.006 * S], [-L.postX, L.hideCenterY - hh * 0.76, 0]],
    [[hw * 0.92, L.hideCenterY + hh * 0.68, 0.006 * S], [L.postX, L.hideCenterY + hh * 0.76, 0]],
    [[hw * 0.74, L.hideCenterY, 0.006 * S], [L.postX, L.hideCenterY, 0]],
    [[hw * 0.90, L.hideCenterY - hh * 0.72, 0.006 * S], [L.postX, L.hideCenterY - hh * 0.76, 0]]
  ];
  for (let i = 0; i < lacingPairs.length; i++) {
    const [pHide, pFrame] = lacingPairs[i];
    makeStrutBetween(`tension_rope_${i + 1}`, pHide, pFrame, 0.0085 * S, matRope, {
      embed: 0.018 * S, radialSeg: 6, parent: animGroup
    });
    const grom = makeMesh(`hide_grommet_${i + 1}`, grommetGeo, matBrass, false);
    grom.position.set(pHide[0], pHide[1], pHide[2] + 0.012 * S);
    animGroup.add(grom);
  }
  grommetGeo.dispose();

  if (hasGothicLantern) {
    const brBaseX = L.postX + L.postW * 0.44;
    const brY = L.upperBeamY - 0.02 * S;
    const lanternX = brBaseX + 0.28 * S;
    const hookY = brY + 0.05 * S;

    const brPlate = makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.22 * S, 0.064 * S, 0.006 * S, 2, 2.5)), matIron);
    brPlate.position.set(brBaseX, brY - 0.04 * S, 0);
    animGroup.add(brPlate);

    const armGeo = makeTaperedTube([
      [brBaseX - 0.01 * S, brY, 0],
      [brBaseX + 0.12 * S, brY + 0.06 * S, 0],
      [lanternX - 0.03 * S, hookY + 0.03 * S, 0],
      [lanternX, hookY, 0]
    ], [0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollGeo = makeTaperedTube([
      [brBaseX, brY - 0.12 * S, 0],
      [brBaseX + 0.09 * S, brY - 0.09 * S, 0],
      [brBaseX + 0.16 * S, brY - 0.01 * S, 0],
      [brBaseX + 0.12 * S, brY + 0.035 * S, 0]
    ], 0.009 * S, 12, 8);
    const scrollMesh = makeMesh('lantern_bracket_scroll', scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const lanternTopY = hookY - 0.11 * S;
    const lanternH = 0.20 * S;
    const lanternBotY = lanternTopY - lanternH;

    makeStrutBetween('lantern_chain', [lanternX, hookY + 0.005 * S, 0], [lanternX, lanternTopY + 0.095 * S, 0], 0.007 * S, matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    const lRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.092 * S, 0], [0.072 * S, 0.042 * S], [0.032 * S, 0.078 * S], [0.016 * S, 0.105 * S], [0, 0.115 * S]
    ], 6));
    const lRoof = markNamedPart(makeMesh('gothic_lantern_roof', lRoofGeo, matIron));
    lRoof.position.set(lanternX, lanternTopY, 0);
    animGroup.add(lRoof);
    lRoofGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.045 * S], [0.022 * S, -0.030 * S], [0.074 * S, -0.012 * S], [0.082 * S, 0.012 * S], [0, 0.012 * S]
    ], 6));
    const lBase = makeMesh('gothic_lantern_base', lBaseGeo, matIron);
    lBase.position.set(lanternX, lanternBotY, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ang = (mi * Math.PI * 0.5) + Math.PI * 0.25;
      const mx = lanternX + Math.cos(ang) * 0.068 * S;
      const mz = Math.sin(ang) * 0.068 * S;
      makeStrutBetween(`lantern_mullion_${mi + 1}`, [mx, lanternBotY, mz], [mx, lanternTopY + 0.008 * S, mz], 0.0065 * S, matIron, {
        embed: 0.010 * S, radialSeg: 6, parent: animGroup
      });
    }

    const lGlassGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.064 * S, lanternH * 0.94], [0, lanternH * 0.94]
    ], 6);
    const lGlass = makeMesh('gothic_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(lanternX, lanternBotY + 0.006 * S, 0);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.018 * S], [0.030 * S, 0.052 * S], [0.018 * S, 0.095 * S], [0, 0.125 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('gothic_lantern_flame', flameGeo, matGlow, false));
    flameMesh.position.set(lanternX, lanternBotY + 0.022 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  }

  if (hasTanningGear) {
    const vatNodes = [];
    const vatGeo = makeLatheProfile([
      [0, 0], [L.rVatBot, 0], [L.rVatTop * 0.98, L.vatH * 0.52], [L.rVatTop, L.vatH],
      [L.rVatTop - 0.022 * S, L.vatH], [L.rVatTop - 0.026 * S, L.vatH * 0.78], [0, L.vatH * 0.78]
    ], 16);
    const vatMesh = markNamedPart(makeMesh('tanning_vat', vatGeo, matWood));
    vatMesh.position.set(L.vatX, 0, L.vatZ);
    animGroup.add(vatMesh);
    vatNodes.push(vatMesh);
    vatGeo.dispose();

    for (const [hi, hy, hr] of [[1, L.vatH * 0.24, L.rVatBot + 0.014 * S], [2, L.vatH * 0.78, L.rVatTop + 0.003 * S]]) {
      const hoop = makeMesh(`vat_hoop_${hi}`, new THREE.TorusGeometry(hr, 0.0095 * S, 8, 20), matIron);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(L.vatX, hy, L.vatZ);
      animGroup.add(hoop);
    }

    const liqGeo = makeLatheProfile([
      [0, 0], [L.rVatTop - 0.022 * S, 0], [L.rVatTop - 0.022 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const liqMesh = makeMesh('tanning_vat_liquid', liqGeo, matLiquid, false);
    liqMesh.position.set(L.vatX, L.vatH * 0.80, L.vatZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const paddleShaft = makeStrutBetween(
      'tanning_paddle_shaft',
      [L.vatX - 0.03 * S, L.vatH * 0.40, L.vatZ - 0.02 * S],
      [L.vatX + 0.09 * S, L.vatH + 0.34 * S, L.vatZ + 0.05 * S],
      0.014 * S,
      matWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    vatNodes.push(paddleShaft);

    const rollLen = Math.min(0.46 * S, L.rackW * 0.36);
    const rollGeo = makeLatheProfile([
      [0, -rollLen * 0.5], [L.rRoll, -rollLen * 0.5], [L.rRoll * 0.96, 0], [L.rRoll, rollLen * 0.5], [0, rollLen * 0.5]
    ], 14);
    const rollMesh = markNamedPart(makeMesh('spare_pelt_roll', rollGeo, matHideRoll));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollMesh.rotation.y = (rand() - 0.5) * 0.08;
    rollMesh.position.set(L.postX * 0.42, L.rRoll, 0.24 * S);
    animGroup.add(rollMesh);
    rollGeo.dispose();

    for (const [si, sx] of [[1, -rollLen * 0.28], [2, rollLen * 0.28]]) {
      const strap = makeMesh(`pelt_roll_strap_${si}`, new THREE.TorusGeometry(L.rRoll + 0.004 * S, 0.008 * S, 8, 16), matRope);
      strap.rotation.y = Math.PI * 0.5;
      strap.position.set(L.postX * 0.42 + sx, L.rRoll, 0.24 * S);
      animGroup.add(strap);
    }

    const pegX = -L.postX - L.postW * 0.46;
    const pegY = 1.06 * S;
    makeStrutBetween('tool_hook_peg', [pegX + 0.02 * S, pegY, 0], [pegX - 0.085 * S, pegY + 0.02 * S, 0], 0.010 * S, matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.016 * S, -0.14 * S], [0.028 * S, -0.11 * S], [0.042 * S, 0],
      [0.028 * S, 0.11 * S], [-0.016 * S, 0.14 * S], [-0.024 * S, 0]
    ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const knifeBlade = markNamedPart(makeMesh('fleshing_knife_blade', bladeGeo, matSteel));
    knifeBlade.position.set(pegX - 0.058 * S, pegY - 0.06 * S, 0.01 * S);
    animGroup.add(knifeBlade);
    bladeGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, -0.048 * S], [0.013 * S, -0.042 * S], [0.017 * S, 0], [0.013 * S, 0.042 * S], [0, 0.048 * S]
    ], 10);
    for (const [ki, ky] of [[1, 0.16 * S], [2, -0.16 * S]]) {
      const kHandle = makeMesh(`fleshing_knife_handle_${ki}`, handleGeo, matWood);
      kHandle.position.set(pegX - 0.058 * S, pegY - 0.06 * S + ky, 0.01 * S);
      animGroup.add(kHandle);
    }
    handleGeo.dispose();

    addAutoCollider(vatNodes, {
      name: 'col_tanning_vat',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  rivetGeo.dispose();

  addSocket('slot_1', animGroup, [-L.postX - L.postW * 0.5 - 0.06 * S, 1.06 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'weapon_melee']
  });
  addSocket('slot_2', animGroup, [0, 0, 0.42 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.upperBeamY + L.beamThick * 0.36 + archCrownH + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(frameNodes, {
    name: 'col_rack_frame',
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