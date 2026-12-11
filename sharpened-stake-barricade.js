// Asset: sharpened_stake_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stylized chunky timber cheval-de-frise barricade with hewn stakes, iron brackets, sandbags & camp lantern

export const meta = {
  id: 'sharpened_stake_barricade',
  name: 'Sharpened Stake Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'defensive_cover', 'destructible_prop', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'stakes', 'palisade', 'defense', 'medieval', 'wood', 'fortification', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of main timber crossbeam for mounting banners, torches, or warning signs',
    slot_1: 'Rear-left cover position behind the barricade for supply crates or ammo packs',
    slot_2: 'Rear-right defender cover position behind the barricade for spare gear or weapons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortress_oak',
      options: ['fortress_oak', 'charred_siege', 'frost_frontier']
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
    stakeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasSandbagsAndLantern: {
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
      label: 'Fortress Oak Barricade',
      values: { colorway: 'fortress_oak', accentColor: '', barricadeWidth: 1.85, stakeCount: 5, hasSandbagsAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Skirmish Cheval',
      values: { colorway: 'frost_frontier', accentColor: '', barricadeWidth: 1.35, stakeCount: 3, hasSandbagsAndLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Siege Palisade',
      values: { colorway: 'charred_siege', accentColor: '', barricadeWidth: 2.45, stakeCount: 7, hasSandbagsAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Outpost',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', barricadeWidth: 1.95, stakeCount: 5, hasSandbagsAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Spike Line',
      values: { colorway: 'frost_frontier', accentColor: '#2F6FD6', barricadeWidth: 2.25, stakeCount: 6, hasSandbagsAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_watchtower_post',
    'stacked_sandbag_wall',
    'medieval_camp_brazier',
    'iron_caltrop_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortress_oak', 'charred_siege', 'frost_frontier'], 'fortress_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.35, 2.45, 1.85);
  const stakeCount = clampInt(options.stakeCount, 3, 7, 5);
  const hasSandbagsAndLantern = options.hasSandbagsAndLantern !== undefined ? Boolean(options.hasSandbagsAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, stakeCount, hasSandbagsAndLantern, nightMode, scale: scaleVal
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
    fortress_oak:   { bark: '#7D512D', beam: '#9C6B3F', hewn: '#D9B07C', iron: '#3A414A', brass: '#D4A24C', rope: '#C8A56C', cloth: '#B59B78', pennant: '#C93B4B', ember: '#FF9E2C' },
    charred_siege:  { bark: '#4C3B31', beam: '#634938', hewn: '#BFA07A', iron: '#2C323B', brass: '#C69242', rope: '#A6895E', cloth: '#8E7D6A', pennant: '#D94B38', ember: '#FF7A1F' },
    frost_frontier: { bark: '#6E6359', beam: '#8B7D70', hewn: '#D8CDBB', iron: '#4B5666', brass: '#B8C4D0', rope: '#BFB39E', cloth: '#9AA8B5', pennant: '#2F6FD6', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.fortress_oak;
  const emberHex = resolveHex(accentColor, pal.ember);
  const pennantHex = resolveHex(accentColor, pal.pennant);

  const S = scaleVal;
  const totalW = barricadeWidth * S;
  const skidW = 0.14 * S;
  const skidH = 0.11 * S;
  const skidD = 1.06 * S;
  const aFrameX = totalW * 0.36;
  const crossbeamY = 0.62 * S;
  const beamH = 0.15 * S;
  const beamD = 0.14 * S;
  const lowerBeamY = 0.30 * S;
  const lowerBeamZ = -0.22 * S;
  const stakeTiltRad = 0.68;
  const rStake = 0.068 * S;
  const stakeButtLen = (crossbeamY - rStake * Math.sin(stakeTiltRad) - 0.012 * S) / Math.cos(stakeTiltRad);
  const stakeTipLen = 0.72 * S;
  const rearSillZ = -stakeButtLen * Math.sin(stakeTiltRad) - 0.045 * S;
  const lanternPostH = 1.24 * S;
  const L = strictLayout({
    S, totalW, skidW, skidH, skidD, aFrameX, crossbeamY, beamH, beamD,
    lowerBeamY, lowerBeamZ, stakeTiltRad, rStake, stakeButtLen, stakeTipLen,
    rearSillZ, lanternPostH, stakeCount, hasSandbagsAndLantern
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBark = makeMat('mat_stake_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'bark', weathering: 'subtle'
  });
  const matBeam = makeMat('mat_timber_beam', 'wood_natural', {
    color: pal.beam, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHewn = makeMat('mat_hewn_tip', 'wood_natural', {
    color: pal.hewn, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_sandbag_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPennant = makeMat('mat_warning_cloth', 'cloth_accent', {
    color: pennantHex, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.40, depthWrite: false, transparentLayer: 'outer'
  });
  const matEmber = makeMat('mat_lantern_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortress_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    const penHex = rHex(applied.accentColor, p.pennant);
    if (matByName.mat_stake_bark) matByName.mat_stake_bark.color.set(p.bark);
    if (matByName.mat_timber_beam) matByName.mat_timber_beam.color.set(p.beam);
    if (matByName.mat_hewn_tip) matByName.mat_hewn_tip.color.set(p.hewn);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_sandbag_cloth) matByName.mat_sandbag_cloth.color.set(p.cloth);
    if (matByName.mat_warning_cloth) matByName.mat_warning_cloth.color.set(penHex);
    if (matByName.mat_lantern_ember) {
      matByName.mat_lantern_ember.color.set(eHex);
      setDayEmissive(matByName.mat_lantern_ember, eHex, 0.22);
      setNightEmissive(matByName.mat_lantern_ember, eHex, 1.65);
    }
  });

  const frameGroup = makeGroup('barricade_frame_group');
  const stakesGroup = makeGroup('barricade_stakes_group');
  animGroup.add(frameGroup);
  animGroup.add(stakesGroup);

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.018 * S, 2, smoothVal, 0.94));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, -0.05 * S], [0.08 * S, -0.05 * S], [0.055 * S, 0.065 * S], [-0.055 * S, 0.065 * S]],
    0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const pegGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.16 * S], [0.036 * S, 0.18 * S], [0.036 * S, 0.22 * S], [0, 0.22 * S]
  ], lodSeg(8, 6))));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.aFrameX;

    const skid = markNamedPart(makeMesh(`timber_skid_${tag}`, skidGeo, matBeam));
    skid.position.set(xPos, L.skidH * 0.5, -0.04 * S);
    frameGroup.add(skid);

    for (const sz of [-1, 1]) {
      const peg = makeMesh(`anchor_peg_${tag}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matIron);
      peg.position.set(xPos, 0, sz * (L.skidD * 0.40) - 0.04 * S);
      peg.rotation.z = -sx * 0.08;
      frameGroup.add(peg);
    }

    makeStrutBetween(
      `aframe_front_leg_${tag}`,
      [xPos, L.skidH * 0.55, L.skidD * 0.34 - 0.04 * S],
      [xPos, L.crossbeamY + 0.04 * S, 0.02 * S],
      [0.054 * S, 0.048 * S],
      matBeam,
      { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
    );
    makeStrutBetween(
      `aframe_rear_leg_${tag}`,
      [xPos, L.skidH * 0.55, -L.skidD * 0.38 - 0.04 * S],
      [xPos, L.crossbeamY + 0.04 * S, -0.02 * S],
      [0.056 * S, 0.050 * S],
      matBeam,
      { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
    );
    makeStrutBetween(
      `aframe_mid_tie_${tag}`,
      [xPos, L.lowerBeamY, L.skidD * 0.16 - 0.04 * S],
      [xPos, L.lowerBeamY, -L.skidD * 0.24 - 0.04 * S],
      [0.036 * S, 0.036 * S],
      matBark,
      { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
    );

    const gusset = makeMesh(`aframe_gusset_${tag}`, gussetGeo, matIron);
    gusset.position.set(xPos + sx * 0.056 * S, L.crossbeamY - 0.03 * S, 0);
    frameGroup.add(gusset);

    for (const [ri, ry, rz] of [[1, 0.025, 0.035], [2, 0.025, -0.035], [3, -0.045, 0]]) {
      const rv = makeMesh(`gusset_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(xPos + sx * 0.072 * S, L.crossbeamY + ry * S, rz * S);
      frameGroup.add(rv);
    }
  }
  skidGeo.dispose(); gussetGeo.dispose(); pegGeo.dispose();

  const mainBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.beamH, L.beamD, 0.022 * S, 2, smoothVal, 0.96));
  const mainBeam = markNamedPart(makeMesh('main_crossbeam', mainBeamGeo, matBeam));
  mainBeam.position.set(0, L.crossbeamY, 0);
  frameGroup.add(mainBeam);
  mainBeamGeo.dispose();

  const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW * 0.92, L.beamH * 0.72, L.beamD * 0.78, 0.018 * S, 2, smoothVal));
  const lowerBeam = markNamedPart(makeMesh('lower_backing_beam', lowerBeamGeo, matBark));
  lowerBeam.position.set(0, L.lowerBeamY, L.lowerBeamZ);
  frameGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const rearSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW * 0.88, L.skidH * 0.84, 0.13 * S, 0.016 * S, 2, smoothVal, 0.94));
  const rearSill = markNamedPart(makeMesh('rear_butt_sill', rearSillGeo, matBeam));
  rearSill.position.set(0, L.skidH * 0.42, L.rearSillZ);
  frameGroup.add(rearSill);
  rearSillGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.beamH + 0.022 * S, L.beamD + 0.022 * S, 0.012 * S, 2, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`beam_end_collar_${tag}`, collarGeo, matIron);
    collar.position.set(sx * (L.totalW * 0.5 - 0.055 * S), L.crossbeamY, 0);
    frameGroup.add(collar);

    const stud = makeMesh(`beam_end_stud_${tag}`, rivetGeo, matBrass);
    stud.position.set(sx * (L.totalW * 0.5 - 0.055 * S), L.crossbeamY, L.beamD * 0.5 + 0.014 * S);
    frameGroup.add(stud);
  }
  collarGeo.dispose();

  const stakeShaftGeo = makeLatheProfile([
    [0, -L.stakeButtLen],
    [L.rStake * 1.04, -L.stakeButtLen],
    [L.rStake * 1.06, -L.stakeButtLen * 0.45],
    [L.rStake * 0.98, 0.02 * S],
    [L.rStake * 0.90, L.stakeTipLen * 0.52],
    [0, L.stakeTipLen * 0.54]
  ], lodSeg(12, 8));
  const stakeTipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.stakeTipLen * 0.46],
    [L.rStake * 0.88, L.stakeTipLen * 0.48],
    [L.rStake * 0.72, L.stakeTipLen * 0.66],
    [L.rStake * 0.38, L.stakeTipLen * 0.86],
    [0.008 * S, L.stakeTipLen],
    [0, L.stakeTipLen + 0.012 * S]
  ], lodSeg(8, 6))));
  const stakeBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.stakeTipLen * 0.42],
    [L.rStake * 0.96, L.stakeTipLen * 0.42],
    [L.rStake * 0.98, L.stakeTipLen * 0.49],
    [0, L.stakeTipLen * 0.49]
  ], lodSeg(10, 8)));

  const ropeLoopPts = [];
  const rRopeLoop = L.beamD * 0.62;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ropeLoopPts.push([Math.cos(a) * (L.rStake * 1.18), Math.sin(a) * (L.beamH * 0.62), Math.sin(a + 0.7) * rRopeLoop]);
  }
  const ropeLashGeo = makeTaperedTube(ropeLoopPts, 0.016 * S, lodSeg(16, 10), lodSeg(7, 6), { closed: true, profile: 'round' });

  const stakeSpan = L.totalW * 0.78;
  const stakeAnchors = [];
  for (let i = 0; i < L.stakeCount; i++) {
    const t = L.stakeCount > 1 ? (i / (L.stakeCount - 1)) - 0.5 : 0;
    const sx = t * stakeSpan;
    const pitchJitter = (rand() - 0.5) * 0.09;
    const yawJitter = (rand() - 0.5) * 0.07;
    const lenJitter = 1.0 + (rand() - 0.5) * 0.14;
    const tilt = L.stakeTiltRad + pitchJitter;

    const stakeHolder = makeGroup(`sharpened_stake_${i + 1}`);
    stakeHolder.position.set(sx, L.crossbeamY + 0.018 * S, 0.032 * S);
    stakeHolder.rotation.set(tilt, yawJitter, 0);
    stakesGroup.add(stakeHolder);

    const shaft = markNamedPart(makeMesh(`stake_shaft_${i + 1}`, stakeShaftGeo, matBark));
    stakeHolder.add(shaft);

    const tip = makeMesh(`stake_tip_${i + 1}`, stakeTipGeo, matHewn);
    tip.scale.set(1, lenJitter, 1);
    stakeHolder.add(tip);

    if (i % 2 === 0) {
      const band = makeMesh(`stake_iron_band_${i + 1}`, stakeBandGeo, matIron);
      stakeHolder.add(band);
    }

    const lash = makeMesh(`stake_rope_lashing_${i + 1}`, ropeLashGeo, matRope);
    lash.position.set(sx, L.crossbeamY + 0.008 * S, 0.012 * S);
    lash.rotation.y = (rand() - 0.5) * 0.22;
    frameGroup.add(lash);

    stakeAnchors.push([sx, L.crossbeamY + 0.24 * S, 0.22 * S]);
  }
  stakeShaftGeo.dispose(); stakeTipGeo.dispose(); stakeBandGeo.dispose(); ropeLashGeo.dispose();

  const chainPts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    const cx = (-L.aFrameX * 1.02) + u * (L.aFrameX * 2.04);
    const sag = Math.sin(u * Math.PI) * 0.12 * S;
    chainPts.push([cx, L.crossbeamY + 0.22 * S - sag, 0.24 * S + Math.sin(u * Math.PI) * 0.06 * S]);
  }
  const frontChainGeo = makeTaperedTube(chainPts, 0.018 * S, lodSeg(18, 12), lodSeg(7, 6), { profile: 'd_trim' });
  const frontChain = markNamedPart(makeMesh('barricade_front_chain', frontChainGeo, matIron));
  frameGroup.add(frontChain);
  frontChainGeo.dispose();

  const signW = 0.44 * S;
  const signH = 0.20 * S;
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.028 * S, 0.008 * S, 2, 2.6));
  const signBoard = markNamedPart(makeMesh('warning_sign_board', signGeo, matBeam));
  signBoard.position.set(-L.aFrameX * 0.52, L.crossbeamY - 0.01 * S, L.beamD * 0.5 + 0.024 * S);
  signBoard.rotation.z = 0.045;
  frameGroup.add(signBoard);
  signGeo.dispose();

  for (const sx of [-1, 1]) {
    const nail = makeMesh(`sign_nail_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    nail.position.set(sx * (signW * 0.40), signH * 0.26, 0.016 * S);
    signBoard.add(nail);
  }

  const matSignDecal = makeCanvasDecal('mat_barricade_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A838';
    for (let k = -1; k <= 5; k++) {
      ctx2d.beginPath();
      ctx2d.moveTo(k * 46, h - 14);
      ctx2d.lineTo(k * 46 + 22, h - 14);
      ctx2d.lineTo(k * 46 + 38, h - 34);
      ctx2d.lineTo(k * 46 + 16, h - 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALT!', w * 0.5, h * 0.42, w - 44);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('warning_sign_decal', signBoard, matSignDecal, [signW * 0.88, signH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoard
  });

  if (L.hasSandbagsAndLantern) {
    const bagGeo = makeSmoothBlob(0.16 * S, {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(9, 6), amp: 0.09, freq: 2.6, scaleX: 1.55, scaleY: 0.64, scaleZ: 0.92, seed: 19
    });
    const bagPositions = [
      [-L.aFrameX * 0.46, 0.095 * S, L.rearSillZ - 0.16 * S, 0.14],
      [L.aFrameX * 0.04, 0.095 * S, L.rearSillZ - 0.17 * S, -0.08],
      [-L.aFrameX * 0.20, 0.255 * S, L.rearSillZ - 0.14 * S, 0.05]
    ];
    for (const [idx, [bx, by, bz, brot]] of bagPositions.entries()) {
      const bag = markNamedPart(makeMesh(`rear_sandbag_${idx + 1}`, bagGeo, matCloth));
      bag.position.set(bx, by, bz);
      bag.rotation.set(0, brot, 0);
      frameGroup.add(bag);
    }
    bagGeo.dispose();

    const postX = L.aFrameX + 0.02 * S;
    const postZ = -0.10 * S;
    makeStrutBetween(
      'lantern_support_post',
      [postX, L.skidH * 0.5, postZ],
      [postX, L.lanternPostH, postZ],
      [0.044 * S, 0.036 * S],
      matBeam,
      { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
    );
    makeStrutBetween(
      'lantern_hook_arm',
      [postX, L.lanternPostH - 0.04 * S, postZ],
      [postX + 0.19 * S, L.lanternPostH + 0.03 * S, postZ + 0.12 * S],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: lodSeg(8, 6), parent: frameGroup }
    );
    makeStrutBetween(
      'lantern_hang_link',
      [postX + 0.18 * S, L.lanternPostH + 0.02 * S, postZ + 0.11 * S],
      [postX + 0.18 * S, L.lanternPostH - 0.11 * S, postZ + 0.11 * S],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: frameGroup }
    );

    const lanternGroup = makeGroup('camp_lantern_assembly');
    lanternGroup.position.set(postX + 0.18 * S, L.lanternPostH - 0.18 * S, postZ + 0.11 * S);
    frameGroup.add(lanternGroup);

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.04 * S], [0.095 * S, 0.04 * S], [0.078 * S, 0.08 * S], [0.032 * S, 0.115 * S], [0, 0.125 * S]
    ], lodSeg(10, 8)));
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron));
    lanternGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.125 * S], [0.068 * S, -0.125 * S], [0.082 * S, -0.085 * S], [0, -0.085 * S]
    ], lodSeg(10, 8)));
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matIron);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.088 * S], [0.064 * S, -0.088 * S], [0.072 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(12, 8));
    const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const emberGeo = makeLatheProfile([
      [0, -0.055 * S], [0.030 * S, -0.035 * S], [0.036 * S, 0.0], [0.018 * S, 0.035 * S], [0, 0.048 * S]
    ], lodSeg(10, 8));
    const emberCore = markNamedPart(makeMesh('lantern_ember_core', emberGeo, matEmber, false));
    lanternGroup.add(emberCore);
    emberGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = Math.cos(ang) * 0.074 * S;
      const rz = Math.sin(ang) * 0.074 * S;
      makeStrutBetween(`lantern_cage_bar_${k + 1}`, [rx, -0.095 * S, rz], [rx, 0.048 * S, rz], 0.008 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
      });
    }

    const pennantGeo = makeBeveledExtrude(
      [[0, 0.08 * S], [0.24 * S, 0.04 * S], [0.16 * S, 0], [0.24 * S, -0.04 * S], [0, -0.08 * S]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    );
    const pennant = markNamedPart(makeMesh('outpost_pennant', pennantGeo, matPennant));
    pennant.position.set(postX + 0.025 * S, L.lanternPostH - 0.24 * S, postZ);
    pennant.rotation.y = -0.25;
    frameGroup.add(pennant);
    pennantGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.crossbeamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.aFrameX * 0.55, 0, -L.skidD * 0.48], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.aFrameX * 0.55, 0, -L.skidD * 0.48], [0, Math.PI, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });

  addAutoCollider(frameGroup, {
    name: 'col_barricade_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(stakesGroup, {
    name: 'col_barricade_stakes',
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