// Asset: wooden_spike_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_spike_barricade',
  name: 'Wooden Spike Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'destructible_cover', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'wooden', 'spike', 'defense', 'fortification', 'obstacle', 'medieval', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crossbar mount for lanterns, warning banners, or small tactical props',
    front_entry: 'Front hazard zone anchor for impact or warning VFX',
    slot_1: 'Left rear bolster slot for sandbags, ammo crates, or defense props',
    slot_2: 'Right rear bolster slot for sandbags, ammo crates, or defense props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortified_oak',
      options: ['fortified_oak', 'charred_siege', 'frost_frontier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.10
    },
    spikeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasFortifications: {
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
      label: 'Fortified Oak Barricade',
      values: { colorway: 'fortified_oak', accentColor: '', barricadeWidth: 1.85, spikeCount: 5, hasFortifications: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Field Cheval-de-Frise',
      values: { colorway: 'charred_siege', accentColor: '', barricadeWidth: 1.35, spikeCount: 3, hasFortifications: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Siege Spike Wall',
      values: { colorway: 'fortified_oak', accentColor: '#FF9E2C', barricadeWidth: 2.45, spikeCount: 7, hasFortifications: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Barricade',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', barricadeWidth: 1.95, spikeCount: 5, hasFortifications: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frost Frontier Spike Barrier',
      values: { colorway: 'frost_frontier', accentColor: '#00E5FF', barricadeWidth: 2.15, spikeCount: 6, hasFortifications: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stacked_sandbag_wall',
    'iron_spiked_caltrops',
    'wooden_watch_tower',
    'camp_signal_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortified_oak', 'charred_siege', 'frost_frontier'], 'fortified_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.35, 2.45, 1.85);
  const spikeCount = clampInt(options.spikeCount, 3, 7, 5);
  const hasFortifications = options.hasFortifications !== undefined ? Boolean(options.hasFortifications) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, spikeCount, hasFortifications, nightMode, scale: scaleVal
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
    fortified_oak:  { wood: '#8B5A32', woodDark: '#5E3B20', woodCut: '#D4B082', rope: '#B89563', bag: '#A9926E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', glass: '#B8DCF0' },
    charred_siege:  { wood: '#574031', woodDark: '#3A2B22', woodCut: '#B89872', rope: '#8F7A5C', bag: '#7A6F5D', iron: '#2D323A', brass: '#C49042', glow: '#FF7A26', glass: '#D2C8B4' },
    frost_frontier: { wood: '#6F5B4B', woodDark: '#473D36', woodCut: '#D7CDBF', rope: '#A7A092', bag: '#8D99A6', iron: '#434E5C', brass: '#C8B074', glow: '#00E5FF', glass: '#9CE3F8' }
  };
  const pal = PALETTES[colorway] || PALETTES.fortified_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barW = barricadeWidth * S;
  const skidL = 1.06 * S;
  const skidW = 0.13 * S;
  const skidH = 0.105 * S;
  const frameX = barW * 0.40;
  const beamH = 0.115 * S;
  const beamD = 0.105 * S;
  const lowerBeamY = 0.34 * S;
  const lowerBeamZ = 0.16 * S;
  const upperBeamY = 0.74 * S;
  const upperBeamZ = -0.02 * S;
  const rHeel = 0.072 * S;
  const heelZ = -0.34 * S;
  const rShaft = 0.056 * S;
  const spikeTipY = 1.18 * S;
  const spikeTipZ = 0.56 * S;
  const plankH = 0.155 * S;
  const plankD = 0.036 * S;
  const plankZ = lowerBeamZ + beamD * 0.5 + plankD * 0.5 + 0.008 * S;
  const rRivet = 0.013 * S;
  const rLantern = 0.075 * S;
  const bagH = 0.125 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, barW, skidL, skidW, skidH, frameX,
    beamH, beamD, lowerBeamY, lowerBeamZ, upperBeamY, upperBeamZ,
    rHeel, heelZ, rShaft, spikeTipY, spikeTipZ,
    plankH, plankD, plankZ, rRivet, rLantern, bagH, smoothVal
  });

  const matWood = makeMat('mat_barricade_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matWoodDark = makeMat('mat_barricade_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matWoodCut = makeMat('mat_barricade_wood_cut', 'wood_natural', {
    color: pal.woodCut, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRope = makeMat('mat_barricade_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matSandbag = makeMat('mat_barricade_sandbag', 'cloth_accent', {
    color: pal.bag, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_barricade_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barricade_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_barricade_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_barricade_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortified_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barricade_wood) matByName.mat_barricade_wood.color.set(p.wood);
    if (matByName.mat_barricade_wood_dark) matByName.mat_barricade_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barricade_wood_cut) matByName.mat_barricade_wood_cut.color.set(p.woodCut);
    if (matByName.mat_barricade_rope) matByName.mat_barricade_rope.color.set(p.rope);
    if (matByName.mat_barricade_sandbag) matByName.mat_barricade_sandbag.color.set(p.bag);
    if (matByName.mat_barricade_iron) matByName.mat_barricade_iron.color.set(p.iron);
    if (matByName.mat_barricade_brass) matByName.mat_barricade_brass.color.set(p.brass);
    if (matByName.mat_barricade_glass) matByName.mat_barricade_glass.color.set(p.glass);
    if (matByName.mat_barricade_glow) {
      matByName.mat_barricade_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barricade_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_barricade_glow, gHex, 1.45);
    }
  });

  // 1. Ground skid runners, ground anchor pegs & rear heel-log
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.022 * S, 2, L.smoothVal, 0.94);
  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, 0.16 * S], [0.032 * S, 0.20 * S], [0.024 * S, 0.22 * S], [0, 0.22 * S]
  ], 10));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, -0.055 * S], [0.08 * S, -0.055 * S], [0.06 * S, 0.065 * S], [-0.06 * S, 0.065 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  const skidXs = L.barW >= 2.1 * S ? [-L.frameX, 0, L.frameX] : [-L.frameX, L.frameX];
  for (const [si, sx] of skidXs.entries()) {
    const tag = sx > 0 ? 'l' : (sx < 0 ? 'r' : 'c');
    const skid = markNamedPart(makeMesh(`barricade_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx, L.skidH * 0.5, -0.02 * S);
    animGroup.add(skid);

    for (const [pi, pz] of [L.skidL * 0.40, -L.skidL * 0.42].entries()) {
      const peg = makeMesh(`barricade_peg_${tag}_${pi + 1}`, pegGeo, matIron);
      peg.position.set(sx, 0, pz - 0.02 * S);
      peg.rotation.set(pz > 0 ? -0.14 : 0.14, 0, (rand() - 0.5) * 0.08);
      animGroup.add(peg);
    }

    // A-frame front upright & rear buttress strut
    const frontFoot = [sx, L.skidH * 0.72, 0.34 * S];
    const upperJoint = [sx, L.upperBeamY + 0.06 * S, L.upperBeamZ];
    const rearFoot = [sx, L.skidH * 0.72, -0.44 * S];
    const postF = markNamedPart(makeStrutBetween(`aframe_front_${tag}`, frontFoot, upperJoint, [0.052 * S, 0.046 * S], matWoodDark, { embed: 0.024 * S, radialSeg: 10, parent: animGroup }));
    const postR = markNamedPart(makeStrutBetween(`aframe_rear_${tag}`, rearFoot, upperJoint, [0.050 * S, 0.044 * S], matWoodDark, { embed: 0.024 * S, radialSeg: 10, parent: animGroup }));
    postF.userData.partRole = 'aframe';
    postR.userData.partRole = 'aframe';

    if (si === 0 || si === skidXs.length - 1) {
      const sideSign = sx >= 0 ? 1 : -1;
      const gusset = makeMesh(`aframe_gusset_${tag}`, gussetGeo, matIron);
      gusset.rotation.y = sideSign * (Math.PI * 0.5);
      gusset.position.set(sx + sideSign * (0.052 * S), L.upperBeamY + 0.02 * S, L.upperBeamZ);
      animGroup.add(gusset);

      const rivet = makeMesh(`aframe_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx + sideSign * (0.068 * S), L.upperBeamY + 0.02 * S, L.upperBeamZ);
      animGroup.add(rivet);

      const stud = makeMesh(`barricade_marker_stud_${tag}`, studGeo, matGlow, false);
      stud.position.set(sx, L.upperBeamY + 0.095 * S, L.upperBeamZ + 0.048 * S);
      animGroup.add(stud);
    }
  }
  skidGeo.dispose(); pegGeo.dispose(); gussetGeo.dispose(); studGeo.dispose();

  // Rear ground heel-log anchoring all spike bases cleanly above y = 0
  const heelGeo = makeLatheProfile([
    [0, -L.barW * 0.48], [L.rHeel * 0.88, -L.barW * 0.48],
    [L.rHeel, -L.barW * 0.45], [L.rHeel * 1.03, 0],
    [L.rHeel, L.barW * 0.45], [L.rHeel * 0.88, L.barW * 0.48], [0, L.barW * 0.48]
  ], 12);
  const heelLog = markNamedPart(makeMesh('barricade_heel_log', heelGeo, matWood));
  heelLog.rotation.z = Math.PI * 0.5;
  heelLog.position.set(0, L.rHeel, L.heelZ);
  animGroup.add(heelLog);
  heelGeo.dispose();

  // 2. Horizontal crossbeams & forged iron end-ferrules
  const beamGeo = makeRoundedBox(L.barW, L.beamH, L.beamD, 0.020 * S, 2, L.smoothVal, 0.96);
  const lowerBeam = markNamedPart(makeMesh('barricade_beam_lower', beamGeo, matWoodDark));
  lowerBeam.position.set(0, L.lowerBeamY, L.lowerBeamZ);
  animGroup.add(lowerBeam);

  const upperBeam = markNamedPart(makeMesh('barricade_beam_upper', beamGeo, matWoodDark));
  upperBeam.position.set(0, L.upperBeamY, L.upperBeamZ);
  animGroup.add(upperBeam);
  beamGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.beamH + 0.018 * S, L.beamD + 0.018 * S, 0.010 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [bi, by, bz] of [[1, L.lowerBeamY, L.lowerBeamZ], [2, L.upperBeamY, L.upperBeamZ]]) {
      const band = makeMesh(`beam_iron_band_${tag}_${bi}`, bandGeo, matIron);
      band.position.set(sx * (L.barW * 0.5 - 0.055 * S), by, bz);
      animGroup.add(band);

      const bRivet = makeMesh(`beam_rivet_${tag}_${bi}`, rivetGeo, matBrass);
      bRivet.position.set(sx * (L.barW * 0.5 - 0.055 * S), by, bz + L.beamD * 0.5 + 0.012 * S);
      animGroup.add(bRivet);
    }
  }
  bandGeo.dispose();

  // 3. Front defensive shield planks, iron brackets & warning stencil decal
  const plankW = L.barW * 0.88;
  const plankGeo = makeRoundedBox(plankW, L.plankH, L.plankD, 0.012 * S, 2, L.smoothVal);
  const plankLower = markNamedPart(makeMesh('barricade_plank_lower', plankGeo, matWood));
  plankLower.position.set(0, L.lowerBeamY - 0.075 * S, L.plankZ);
  plankLower.rotation.z = 0.012;
  animGroup.add(plankLower);

  const plankUpper = markNamedPart(makeMesh('barricade_plank_upper', plankGeo, matWood));
  plankUpper.position.set(0, L.lowerBeamY + 0.115 * S, L.plankZ - 0.018 * S);
  plankUpper.rotation.z = -0.010;
  animGroup.add(plankUpper);
  plankGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.plankH * 2.25, 0.022 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`plank_iron_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * (L.frameX * 0.92), L.lowerBeamY + 0.02 * S, L.plankZ + L.plankD * 0.5 + 0.005 * S);
    animGroup.add(strap);

    for (const [ri, ry] of [L.lowerBeamY - 0.09 * S, L.lowerBeamY + 0.13 * S].entries()) {
      const bolt = makeMesh(`plank_bolt_${tag}_${ri + 1}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.frameX * 0.92), ry, L.plankZ + L.plankD * 0.5 + 0.018 * S);
      animGroup.add(bolt);
    }
  }
  strapGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_barricade_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D95338';
    for (let x = 22; x < 72; x += 22) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 18); ctx2d.lineTo(x + 12, 18); ctx2d.lineTo(x + 2, h - 18); ctx2d.lineTo(x - 10, h - 18);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALT', w * 0.60, h * 0.52, w * 0.58);
  }, { width: 256, height: 96, roughness: 0.56, metalness: 0.05 });
  mountSurfaceDecal('barricade_warning_stencil', plankUpper, matStencilDecal, [0.46 * S, 0.115 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sharpened wooden spike array with iron collars & braided rope lashings
  const upVec = new THREE.Vector3(0, 1, 0);
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rShaft * 1.08, -0.022 * S], [L.rShaft * 1.14, 0], [L.rShaft * 1.08, 0.022 * S], [0, 0.022 * S]
  ], 12));
  const lashingGeo = new THREE.TorusGeometry(L.rShaft * 1.38, 0.021 * S, 8, 16);
  const spikeSpan = L.barW * 0.78;

  for (let i = 0; i < spikeCount; i++) {
    const u = spikeCount === 1 ? 0.5 : i / (spikeCount - 1);
    const baseX = (u - 0.5) * spikeSpan;
    const jitterX = (rand() - 0.5) * 0.055 * S;
    const heightMod = 1.0 + (rand() - 0.5) * 0.11;
    const tipZMod = 1.0 + (rand() - 0.5) * 0.09;

    const pBase = new THREE.Vector3(baseX, L.rHeel * 0.95, L.heelZ);
    const pTip = new THREE.Vector3(baseX + jitterX, L.spikeTipY * heightMod, L.spikeTipZ * tipZMod);
    const delta = new THREE.Vector3().subVectors(pTip, pBase);
    const totalLen = delta.length();
    const dir = delta.clone().normalize();

    const shaftLen = totalLen * 0.76;
    const tipLen = totalLen - shaftLen + 0.025 * S;

    const spikeGroup = makeGroup(`spike_assembly_${i + 1}`);
    spikeGroup.position.copy(pBase);
    spikeGroup.quaternion.setFromUnitVectors(upVec, dir);
    animGroup.add(spikeGroup);

    const shaftGeo = makeLatheProfile([
      [0, 0], [L.rShaft * 1.08, 0], [L.rShaft * 1.12, shaftLen * 0.25],
      [L.rShaft * 1.02, shaftLen * 0.65], [L.rShaft * 0.96, shaftLen], [0, shaftLen]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh(`barricade_spike_shaft_${i + 1}`, shaftGeo, matWood));
    spikeGroup.add(shaftMesh);
    shaftGeo.dispose();

    const tipRaw = makeLatheProfile([
      [0, 0], [L.rShaft * 0.98, 0], [L.rShaft * 0.86, tipLen * 0.28],
      [L.rShaft * 0.44, tipLen * 0.72], [0.008 * S, tipLen * 0.96], [0, tipLen]
    ], 7);
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(tipRaw));
    const tipMesh = makeMesh(`barricade_spike_tip_${i + 1}`, tipGeo, matWoodCut);
    tipMesh.position.y = shaftLen - 0.020 * S;
    spikeGroup.add(tipMesh);
    tipGeo.dispose();

    const collar = makeMesh(`barricade_spike_collar_${i + 1}`, collarGeo, matIron);
    collar.position.y = shaftLen - 0.012 * S;
    spikeGroup.add(collar);

    // Crossed rope lashing where the spike rests against the upper crossbar
    const lashDist = totalLen * 0.48;
    for (const [li, tilt] of [0.42, -0.42].entries()) {
      const lash = makeMesh(`barricade_rope_lash_${i + 1}_${li + 1}`, lashingGeo, matRope);
      lash.position.y = lashDist;
      lash.rotation.set(Math.PI * 0.5 + tilt, 0, tilt * 0.6);
      spikeGroup.add(lash);
    }
  }
  collarGeo.dispose(); lashingGeo.dispose();

  // 5. Optional fortifications: hanging brass watch lantern, rear sandbags & coiled rope
  if (hasFortifications) {
    // Left-post iron lantern hook & hanging brass warning lantern (Hero Asymmetry)
    const hookX = L.frameX + 0.03 * S;
    const hookPts = [
      [hookX, L.upperBeamY + 0.04 * S, L.upperBeamZ],
      [hookX + 0.08 * S, L.upperBeamY + 0.24 * S, L.upperBeamZ + 0.04 * S],
      [hookX + 0.20 * S, L.upperBeamY + 0.30 * S, L.upperBeamZ + 0.14 * S],
      [hookX + 0.24 * S, L.upperBeamY + 0.22 * S, L.upperBeamZ + 0.16 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.012 * S], 14, 8));
    const hookMesh = markNamedPart(makeMesh('barricade_lantern_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternX = hookX + 0.24 * S;
    const lanternTopY = L.upperBeamY + 0.15 * S;
    const lanternZ = L.upperBeamZ + 0.16 * S;
    makeStrutBetween('lantern_chain_link', [lanternX, L.upperBeamY + 0.22 * S, lanternZ], [lanternX, lanternTopY, lanternZ], 0.008 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });

    const lanternGroup = makeGroup('barricade_watch_lantern');
    lanternGroup.position.set(lanternX, lanternTopY - 0.13 * S, lanternZ);
    animGroup.add(lanternGroup);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 0.92, 0.045 * S], [L.rLantern * 0.38, 0.085 * S], [0, 0.095 * S]
    ], 12));
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternCap.position.y = 0.065 * S;
    lanternGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.98, 0.032 * S], [L.rLantern * 0.94, 0.052 * S], [0, 0.052 * S]
    ], 12));
    const lanternBase = makeMesh('lantern_brass_base', baseGeo, matBrass);
    lanternBase.position.y = -0.092 * S;
    lanternGroup.add(lanternBase);
    baseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.74, L.rLantern * 0.66, 0.12 * S, 12);
    const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
    lanternGlass.position.y = 0.010 * S;
    lanternGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.38, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    lanternCore.scale.set(0.85, 1.35, 0.85);
    lanternCore.position.y = 0.008 * S;
    lanternGroup.add(lanternCore);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * L.rLantern * 0.84;
      const cz = Math.sin(ang) * L.rLantern * 0.84;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, -0.048 * S, cz], [cx, 0.070 * S, cz], 0.006 * S, matIron, { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup });
    }

    // Rear sandbag bolster stack behind the heel-log
    const bagZ = L.heelZ - 0.19 * S;
    const bagGeo = makeSmoothBlob(L.bagH * 0.65, {
      wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.95, scaleY: 0.78, scaleZ: 1.08, seed: 19
    });
    const bagCoords = [
      [-0.36 * S, L.bagH * 0.50, bagZ, 0.08],
      [0.02 * S, L.bagH * 0.50, bagZ - 0.03 * S, -0.06],
      [0.39 * S, L.bagH * 0.50, bagZ + 0.01 * S, 0.11],
      [-0.17 * S, L.bagH * 1.38, bagZ - 0.01 * S, -0.04],
      [0.21 * S, L.bagH * 1.38, bagZ - 0.02 * S, 0.07]
    ];
    for (const [bi, bx, by, bz, ry] of bagCoords.map((c, idx) => [idx + 1, ...c])) {
      const bag = makeMesh(`barricade_sandbag_${bi}`, bagGeo, matSandbag);
      bag.position.set(bx, by, bz);
      bag.rotation.set(0, ry, (rand() - 0.5) * 0.05);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Right-side coiled hemp rope resting on right skid runner
    const coilGeo = new THREE.TorusGeometry(0.085 * S, 0.024 * S, 8, 16);
    for (let ti = 0; ti < 3; ti++) {
      const coil = makeMesh(`barricade_rope_coil_${ti + 1}`, coilGeo, matRope);
      coil.rotation.x = Math.PI * 0.5;
      coil.position.set(-L.frameX - 0.12 * S, 0.024 * S + ti * 0.036 * S, 0.18 * S);
      animGroup.add(coil);
    }
    coilGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.upperBeamY + L.beamH * 0.5, L.upperBeamZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.lowerBeamY, L.spikeTipZ + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.frameX * 0.58, 0, L.heelZ - 0.34 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.frameX * 0.58, 0, L.heelZ - 0.34 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_body',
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