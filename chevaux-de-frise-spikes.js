// Asset: chevaux_de_frise_spikes | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Fortified medieval chevaux-de-frise anti-cavalry barricade with crossed sharpened timber stakes,
// iron spear sleeves, rope lashings, warning stencil plank, and hanging night lantern.

export const meta = {
  id: 'chevaux_de_frise_spikes',
  name: 'Chevaux de Frise Spikes',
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
  affordances: ['placeable_floor', 'defensive_barricade', 'destructible_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'spikes', 'chevaux_de_frise', 'medieval', 'defense', 'fortification', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front center defense line facing approaching threats (+Z)',
    snap_left: 'Left beam end-cap anchor for chaining adjacent barricades',
    snap_right: 'Right beam end-cap anchor for chaining adjacent barricades',
    top_stack: 'Top center of main timber beam for mounting warning lanterns or banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'siege_timber',
      options: ['siege_timber', 'charred_fortress', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.10
    },
    spikePairs: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasIronTipsAndLantern: {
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
      label: 'Siege Timber Barricade',
      values: { colorway: 'siege_timber', accentColor: '', beamWidth: 1.80, spikePairs: 4, hasIronTipsAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Timber Cheval',
      values: { colorway: 'nordic_pine', accentColor: '', beamWidth: 1.20, spikePairs: 3, hasIronTipsAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Fortress Spikes',
      values: { colorway: 'charred_fortress', accentColor: '', beamWidth: 2.40, spikePairs: 6, hasIronTipsAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Barricade',
      values: { colorway: 'charred_fortress', accentColor: '#FF9E2C', beamWidth: 1.90, spikePairs: 5, hasIronTipsAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Timber',
      values: { colorway: 'nordic_pine', accentColor: '#C93B4B', beamWidth: 2.10, spikePairs: 4, hasIronTipsAndLantern: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'wooden_palisade_wall',
    'spiked_barricade_gate',
    'iron_caltrop_cluster',
    'siege_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['siege_timber', 'charred_fortress', 'nordic_pine'], 'siege_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamWidth = clamp(options.beamWidth, 1.20, 2.40, 1.80);
  const spikePairs = clampInt(options.spikePairs, 3, 6, 4);
  const hasIronTipsAndLantern = options.hasIronTipsAndLantern !== undefined ? Boolean(options.hasIronTipsAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, beamWidth, spikePairs, hasIronTipsAndLantern, nightMode, scale: scaleVal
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
    siege_timber:     { wood: '#8C5D34', woodDark: '#5E3C20', rope: '#B59461', iron: '#3E4550', steel: '#AEB8C4', brass: '#D4A24C', cloth: '#B83A3A', glow: '#FF9E2C' },
    charred_fortress: { wood: '#544338', woodDark: '#362A24', rope: '#8D7963', iron: '#2F353F', steel: '#9AA5B4', brass: '#C98C3E', cloth: '#8F2A38', glow: '#FF6B2B' },
    nordic_pine:      { wood: '#A67846', woodDark: '#754F2B', rope: '#CBB07A', iron: '#464E59', steel: '#C2CDD8', brass: '#D9AE54', cloth: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.siege_timber;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamW = beamWidth * S;
  const rBeam = 0.112 * S;
  const beamY = 0.50 * S;
  const spikeAngle = 0.72;
  const cosAng = Math.cos(spikeAngle);
  const sinAng = Math.sin(spikeAngle);
  const rStake = 0.039 * S;
  const stakeOffsetX = 0.048 * S;
  const stakeBotLen = (beamY - rStake * 0.35 * sinAng) / cosAng;
  const stakeTopLen = 0.74 * S;
  const braceY = 0.16 * S;
  const braceZ = (beamY - braceY) * (sinAng / cosAng);
  const zFootExtent = stakeBotLen * sinAng;
  const spanInset = 0.22 * S;
  const L = strictLayout({
    S, beamW, rBeam, beamY, spikeAngle, cosAng, sinAng,
    rStake, stakeOffsetX, stakeBotLen, stakeTopLen,
    braceY, braceZ, zFootExtent, spanInset,
    spikePairs, hasIronTipsAndLantern
  });

  const matWood = makeMat('mat_beam_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matStakeWood = makeMat('mat_stake_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_lashing_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_spike_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_rivet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCloth = makeMat('mat_warning_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFE4B5', roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.siege_timber;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
    if (matByName.mat_stake_wood) matByName.mat_stake_wood.color.set(p.woodDark);
    if (matByName.mat_lashing_rope) matByName.mat_lashing_rope.color.set(p.rope);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.steel);
    if (matByName.mat_rivet_brass) matByName.mat_rivet_brass.color.set(p.brass);
    if (matByName.mat_warning_cloth) matByName.mat_warning_cloth.color.set(cHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // 1. Primary Horizontal Timber Log Beam (watertight lathe rotated along X)
  const halfBeam = L.beamW * 0.5;
  const beamGeo = makeLatheProfile([
    [0, -halfBeam],
    [L.rBeam * 0.86, -halfBeam],
    [L.rBeam * 0.98, -halfBeam + 0.03 * S],
    [L.rBeam * 1.03, -halfBeam * 0.45],
    [L.rBeam * 0.99, 0],
    [L.rBeam * 1.04, halfBeam * 0.45],
    [L.rBeam * 0.98, halfBeam - 0.03 * S],
    [L.rBeam * 0.86, halfBeam],
    [0, halfBeam]
  ], lodSeg(12, 8));
  const mainBeam = markNamedPart(makeMesh('main_timber_beam', beamGeo, matWood));
  mainBeam.rotation.z = -Math.PI * 0.5;
  mainBeam.position.set(0, L.beamY, 0);
  animGroup.add(mainBeam);
  beamGeo.dispose();

  // End-grain plugs, forged iron end-cap collars, rivets, and side link rings
  const endCapGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rBeam * 0.74, -0.024 * S],
    [L.rBeam * 0.78, 0.012 * S],
    [L.rBeam * 0.70, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(10, 8));
  const endBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rBeam * 1.08, -0.055 * S],
    [L.rBeam * 1.13, -0.042 * S],
    [L.rBeam * 1.13, 0.042 * S],
    [L.rBeam * 1.08, 0.055 * S],
    [0, 0.055 * S]
  ], lodSeg(12, 8)));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.055 * S, 0.013 * S, 8, lodSeg(14, 10));
  const eyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.042 * S, 0.042 * S, 0.010 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const endCap = makeMesh(`beam_end_cap_${tag}`, endCapGeo, matStakeWood);
    endCap.rotation.z = sx < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    endCap.position.set(sx * (halfBeam - 0.008 * S), L.beamY, 0);
    animGroup.add(endCap);

    const endBand = markNamedPart(makeMesh(`beam_iron_band_${tag}`, endBandGeo, matIron));
    endBand.rotation.z = -Math.PI * 0.5;
    endBand.position.set(sx * (halfBeam - 0.085 * S), L.beamY, 0);
    animGroup.add(endBand);

    const eye = makeMesh(`beam_link_eye_${tag}`, eyeGeo, matIron);
    eye.position.set(sx * (halfBeam + 0.010 * S), L.beamY, 0);
    animGroup.add(eye);

    const ring = markNamedPart(makeMesh(`beam_link_ring_${tag}`, ringGeo, matSteel));
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (halfBeam + 0.052 * S), L.beamY - 0.018 * S, 0);
    animGroup.add(ring);

    for (let ri = 0; ri < 4; ri++) {
      const a = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const riv = makeMesh(`end_rivet_${tag}_${ri}`, rivetGeo, matBrass);
      riv.position.set(
        sx * (halfBeam - 0.085 * S),
        L.beamY + Math.sin(a) * L.rBeam * 1.12,
        Math.cos(a) * L.rBeam * 1.12
      );
      animGroup.add(riv);
    }
  }
  endCapGeo.dispose(); endBandGeo.dispose(); ringGeo.dispose(); eyeGeo.dispose();

  // 2. Crossed Timber Stakes, Iron Clamping Hoops, Rope Lashings & Iron Spear Tips
  const stakeGeo = makeLatheProfile([
    [0, -L.stakeBotLen],
    [L.rStake * 0.92, -L.stakeBotLen],
    [L.rStake * 1.04, -L.stakeBotLen + 0.06 * S],
    [L.rStake * 1.08, 0],
    [L.rStake * 0.96, L.stakeTopLen * 0.58],
    [L.rStake * 0.58, L.stakeTopLen * 0.82],
    [0.005 * S, L.stakeTopLen],
    [0, L.stakeTopLen]
  ], lodSeg(8, 6));

  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.02 * S],
    [L.rStake * 0.82, -0.02 * S],
    [L.rStake * 0.96, 0.02 * S],
    [L.rStake * 0.84, 0.08 * S],
    [L.rStake * 0.92, 0.11 * S],
    [0.004 * S, 0.27 * S],
    [0, 0.27 * S]
  ], 4)));

  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.030 * S],
    [L.rBeam * 1.09, -0.030 * S],
    [L.rBeam * 1.14, -0.020 * S],
    [L.rBeam * 1.14, 0.020 * S],
    [L.rBeam * 1.09, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(12, 8)));

  const usableSpan = L.beamW - L.spanInset * 2;
  const pairXs = [];
  for (let i = 0; i < L.spikePairs; i++) {
    const t = L.spikePairs > 1 ? i / (L.spikePairs - 1) : 0.5;
    const xPair = -usableSpan * 0.5 + t * usableSpan;
    pairXs.push(xPair);

    const hoop = makeMesh(`beam_clamp_hoop_${i + 1}`, hoopGeo, matIron);
    hoop.rotation.z = -Math.PI * 0.5;
    hoop.position.set(xPair, L.beamY, 0);
    animGroup.add(hoop);

    // Sculpted closed hemp rope lashing around each X-cross junction
    const rLash = L.rBeam * 1.16;
    const ropePts = [];
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      ropePts.push([
        xPair + Math.sin(ang * 2) * 0.038 * S,
        L.beamY + Math.sin(ang) * rLash,
        Math.cos(ang) * rLash
      ]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.016 * S, lodSeg(16, 12), 6, { closed: true, profile: 'strap', aspect: 1.35 });
    const ropeMesh = makeMesh(`junction_lashing_${i + 1}`, ropeGeo, matRope);
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    // Pair of crossed stakes: A tilts forward (+Z top), B tilts backward (-Z top)
    for (const [subIdx, sgn, offX] of [[0, 1, -L.stakeOffsetX], [1, -1, L.stakeOffsetX]]) {
      const jitterZ = (rand() - 0.5) * 0.045;
      const jitterY = (rand() - 0.5) * 0.06;
      const stakeName = `barricade_spike_${i + 1}_${subIdx === 0 ? 'fwd' : 'aft'}`;
      const stake = markNamedPart(makeMesh(stakeName, stakeGeo, matStakeWood));
      stake.position.set(xPair + offX, L.beamY, 0);
      stake.rotation.set(sgn * L.spikeAngle, jitterY, jitterZ);
      animGroup.add(stake);

      if (L.hasIronTipsAndLantern) {
        const tip = makeMesh(`iron_spear_tip_${i + 1}_${subIdx === 0 ? 'fwd' : 'aft'}`, tipGeo, matSteel);
        const dirY = Math.cos(sgn * L.spikeAngle);
        const dirZ = Math.sin(sgn * L.spikeAngle);
        const tipDist = L.stakeTopLen * 0.72;
        tip.position.set(
          xPair + offX - Math.sin(jitterZ) * tipDist * 0.4,
          L.beamY + dirY * tipDist,
          dirZ * tipDist
        );
        tip.rotation.set(sgn * L.spikeAngle, jitterY, jitterZ);
        animGroup.add(tip);
      }
    }
  }
  stakeGeo.dispose(); tipGeo.dispose(); hoopGeo.dispose();

  // 3. Lower Horizontal Timber Stabilizer Braces & Diagonal Iron Gusset Struts
  const braceLen = usableSpan + 0.24 * S;
  const braceGeo = makeRoundedBox(braceLen, 0.068 * S, 0.068 * S, 0.014 * S, 1, 2.3);
  for (const [bTag, sz] of [['front', 1], ['rear', -1]]) {
    const brace = markNamedPart(makeMesh(`lower_stabilizer_${bTag}`, braceGeo, matWood));
    brace.position.set(0, L.braceY, sz * L.braceZ);
    animGroup.add(brace);

    for (const sx of [-1, 1]) {
      const sTag = sx < 0 ? 'l' : 'r';
      const pBeam = [sx * (halfBeam - 0.14 * S), L.beamY - L.rBeam * 0.4, sz * L.rBeam * 0.4];
      const pBrace = [sx * (braceLen * 0.44), L.braceY + 0.015 * S, sz * L.braceZ];
      makeStrutBetween(`iron_gusset_${bTag}_${sTag}`, pBeam, pBrace, [0.016 * S, 0.014 * S], matIron, {
        embed: 0.02 * S, radialSeg: 6, parent: animGroup
      });
    }
  }
  braceGeo.dispose();

  // 4. Front-Face Asymmetric Warning Plank + 256x128 Stencil Decal
  const plankX = pairXs.length >= 2 ? (pairXs[0] + pairXs[1]) * 0.5 : 0;
  const plankW = Math.min(0.42 * S, (usableSpan / Math.max(1, L.spikePairs - 1)) * 0.78);
  const plankH = 0.16 * S;
  const plankD = 0.032 * S;
  const plankGeo = makeRoundedBox(plankW, plankH, plankD, 0.008 * S, 1, 2.3);
  const warningPlank = markNamedPart(makeMesh('warning_sign_plank', plankGeo, matWood));
  warningPlank.position.set(plankX, L.beamY, L.rBeam + plankD * 0.35);
  warningPlank.rotation.z = -0.04;
  animGroup.add(warningPlank);
  plankGeo.dispose();

  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`plank_bolt_${sx < 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    bolt.position.set(plankX + sx * plankW * 0.38, L.beamY + (sx < 0 ? 0.015 : -0.015) * S, L.rBeam + plankD * 0.85);
    animGroup.add(bolt);
  }

  const matHazardDecal = makeCanvasDecal('mat_barricade_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#2B1E14';
    ctx2d.fillRect(18, 22, w - 36, h - 44);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALT', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('warning_plank_decal', warningPlank, matHazardDecal, [plankW * 0.86, plankH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Back-3/4 Asymmetric Storytelling: Rear Iron Peg + Coiled Spare Rope & Right Cloth Pennant
  const rearPegX = pairXs.length >= 2 ? (pairXs[pairXs.length - 2] + pairXs[pairXs.length - 1]) * 0.5 : 0.25 * S;
  makeStrutBetween('rear_iron_peg',
    [rearPegX, L.beamY + 0.01 * S, -L.rBeam * 0.6],
    [rearPegX, L.beamY + 0.03 * S, -L.rBeam - 0.065 * S],
    [0.014 * S, 0.011 * S], matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  const coilGeo = new THREE.TorusGeometry(0.082 * S, 0.020 * S, 8, lodSeg(14, 10));
  const ropeCoil = markNamedPart(makeMesh('rear_spare_rope_coil', coilGeo, matRope));
  ropeCoil.position.set(rearPegX, L.beamY - 0.048 * S, -L.rBeam - 0.038 * S);
  ropeCoil.rotation.x = 0.18;
  animGroup.add(ropeCoil);
  coilGeo.dispose();

  const pennantGeo = makeSubdividedSheet(0.11 * S, 0.26 * S, 0.008 * S, {
    segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.22,
    curveZ: 0.035 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
  });
  const pennant = markNamedPart(makeMesh('warning_cloth_pennant', pennantGeo, matCloth));
  pennant.receiveShadow = false;
  pennant.position.set(halfBeam + 0.042 * S, L.beamY - 0.052 * S, 0);
  pennant.rotation.set(0.12, 0.35, 0.08);
  animGroup.add(pennant);
  pennantGeo.dispose();

  // 6. Optional Hanging Iron Warning Lantern (Asymmetric Left-Front Focal & Night Affordance)
  if (L.hasIronTipsAndLantern) {
    const hookX = -halfBeam + 0.13 * S;
    const hookPts = [
      [hookX, L.beamY + L.rBeam * 0.65, 0],
      [hookX - 0.01 * S, L.beamY + L.rBeam + 0.11 * S, 0.06 * S],
      [hookX - 0.01 * S, L.beamY + L.rBeam + 0.13 * S, 0.18 * S],
      [hookX - 0.01 * S, L.beamY + L.rBeam + 0.06 * S, 0.22 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 12, 6);
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = hookX - 0.01 * S;
    const lyTop = L.beamY + L.rBeam + 0.05 * S;
    const lz = 0.22 * S;
    const rLantern = 0.062 * S;
    const lanH = 0.14 * S;

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 1.15, 0],
      [rLantern * 0.92, 0.042 * S],
      [rLantern * 0.34, 0.068 * S],
      [0, 0.075 * S]
    ], 8));
    const lanCap = markNamedPart(makeMesh('warning_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(lx, lyTop - 0.068 * S, lz);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.025 * S],
      [rLantern * 0.88, -0.025 * S],
      [rLantern * 1.08, 0],
      [rLantern * 0.96, 0.022 * S],
      [0, 0.022 * S]
    ], 8));
    const lanBase = makeMesh('warning_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lx, lyTop - 0.068 * S - lanH, lz);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.78, 0],
      [rLantern * 0.86, lanH * 0.5],
      [rLantern * 0.80, lanH],
      [0, lanH]
    ], 8);
    const lanGlass = makeMesh('warning_lantern_glass', glassGeo, matGlass, false);
    lanGlass.position.set(lx, lyTop - 0.068 * S - lanH, lz);
    animGroup.add(lanGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const lanCore = markNamedPart(makeMesh('warning_lantern_core', coreGeo, matGlow, false));
    lanCore.position.set(lx, lyTop - 0.068 * S - lanH * 0.52, lz);
    animGroup.add(lanCore);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = lx + Math.cos(ca) * rLantern * 0.96;
      const cz = lz + Math.sin(ca) * rLantern * 0.96;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`,
        [cx, lyTop - 0.068 * S - lanH, cz],
        [cx, lyTop - 0.068 * S, cz],
        0.007 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.zFootExtent + 0.08 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('snap_left', animGroup, [-halfBeam, L.beamY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [halfBeam, L.beamY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.rBeam, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_chevaux_de_frise_body',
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