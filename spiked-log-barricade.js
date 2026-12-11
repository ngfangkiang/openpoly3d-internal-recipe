// Asset: spiked_log_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'spiked_log_barricade',
  name: 'Spiked Log Barricade',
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
  affordances: ['placeable_floor', 'destructible_cover', 'defensive_obstacle', 'customizable_colorway'],
  sceneTags: ['barricade', 'fortification', 'spiked', 'log', 'wood', 'defense', 'obstacle', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the main horizontal spine log for mounting flags, torches, or small props',
    snap_left: 'Left (+X) end alignment anchor for chaining adjacent barricade segments',
    snap_right: 'Right (-X) end alignment anchor for chaining adjacent barricade segments',
    slot_1: 'Rear (-Z) sheltered cover slot for ammo crates, packs, or tactical pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'timber_fort',
      options: ['timber_fort', 'charred_siege', 'frost_palisade']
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
      min: 1.30,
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
    hasReinforcements: {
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
      label: 'Timber Fort Barricade',
      values: { colorway: 'timber_fort', accentColor: '', barricadeWidth: 1.85, spikePairs: 4, hasReinforcements: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Cheval',
      values: { colorway: 'charred_siege', accentColor: '', barricadeWidth: 1.30, spikePairs: 3, hasReinforcements: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Frost Palisade',
      values: { colorway: 'frost_palisade', accentColor: '', barricadeWidth: 2.40, spikePairs: 6, hasReinforcements: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Siege Line',
      values: { colorway: 'charred_siege', accentColor: '#FF9E2C', barricadeWidth: 1.90, spikePairs: 5, hasReinforcements: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Spike Array',
      values: { colorway: 'frost_palisade', accentColor: '#00E5FF', barricadeWidth: 2.10, spikePairs: 5, hasReinforcements: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sandbag_bunker_wall',
    'wooden_watchtower_post',
    'iron_spiked_caltrop_cluster',
    'reinforced_ammo_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['timber_fort', 'charred_siege', 'frost_palisade'], 'timber_fort');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.30, 2.40, 1.85);
  const spikePairs = clampInt(options.spikePairs, 3, 6, 4);
  const hasReinforcements = options.hasReinforcements !== undefined ? Boolean(options.hasReinforcements) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, spikePairs, hasReinforcements, nightMode, scale: scaleVal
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
    timber_fort:    { bark: '#7D5332', cutWood: '#C99B66', iron: '#3C434D', brass: '#D4A24C', rope: '#B89B6E', earth: '#6D655C', glow: '#FF9E2C', signBg: '#E6B63E' },
    charred_siege:  { bark: '#4A3A31', cutWood: '#9E7752', iron: '#2C313A', brass: '#C78E44', rope: '#8C7A60', earth: '#4E4B48', glow: '#FF5E2B', signBg: '#D97B29' },
    frost_palisade: { bark: '#6A5B52', cutWood: '#D6C6B2', iron: '#4B5768', brass: '#C4B382', rope: '#A69D8D', earth: '#8C9BA8', glow: '#00E5FF', signBg: '#DCE8F2' }
  };
  const pal = PALETTES[colorway] || PALETTES.timber_fort;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = barricadeWidth * S;
  const halfW = totalW * 0.5;
  const skidD = 1.08 * S;
  const skidW = 0.13 * S;
  const skidH = 0.085 * S;
  const aFrameX = Math.max(0.42 * S, halfW - 0.28 * S);
  const spineY = 0.56 * S;
  const rSpine = 0.132 * S;
  const rSpike = 0.056 * S;
  const rPost = 0.052 * S;
  const rRivet = 0.013 * S;
  const rearBraceY = 0.25 * S;
  const rearBraceZ = -0.29 * S;
  const L = strictLayout({
    S, totalW, halfW, skidD, skidW, skidH, aFrameX, spineY,
    rSpine, rSpike, rPost, rRivet, rearBraceY, rearBraceZ,
    spikePairs, hasReinforcements
  });

  const matBark = makeMat('mat_log_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matCutWood = makeMat('mat_cut_wood', 'wood_natural', {
    color: pal.cutWood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_rope_burlap', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matEarth = makeMat('mat_earth_berm', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D6EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.timber_fort;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_log_bark) matByName.mat_log_bark.color.set(p.bark);
    if (matByName.mat_cut_wood) matByName.mat_cut_wood.color.set(p.cutWood);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_rope_burlap) matByName.mat_rope_burlap.color.set(p.rope);
    if (matByName.mat_earth_berm) matByName.mat_earth_berm.color.set(p.earth);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  const spinePts = [
    [0, -L.halfW],
    [L.rSpine * 0.94, -L.halfW],
    [L.rSpine * 1.02, -L.halfW * 0.72],
    [L.rSpine * 0.97, -L.halfW * 0.34],
    [L.rSpine * 1.04, 0],
    [L.rSpine * 0.96, L.halfW * 0.36],
    [L.rSpine * 1.03, L.halfW * 0.74],
    [L.rSpine * 0.93, L.halfW],
    [0, L.halfW]
  ];
  const spineGeo = makeLatheProfile(spinePts, 16, [1.0, 1.0, 0.96], 34);
  const spineMesh = markNamedPart(makeMesh('barricade_spine_log', spineGeo, matBark));
  spineMesh.rotation.z = -Math.PI * 0.5;
  spineMesh.position.set(0, L.spineY, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const matRingDecal = makeCanvasDecal('mat_log_end_rings', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = Math.min(w, h) * 0.48;
    ctx2d.fillStyle = pal.cutWood;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.bark;
    for (let k = 1; k <= 5; k++) {
      ctx2d.lineWidth = k === 5 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * (k / 5.2), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3E2716';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + maxR * 0.65, cy - maxR * 0.25);
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx - maxR * 0.45, cy + maxR * 0.55);
    ctx2d.stroke();
  }, { width: 128, height: 128, roughness: 0.76, metalness: 0.02, clipCircle: true });

  const endCapDiam = L.rSpine * 1.68;
  mountSurfaceDecal('spine_end_grain_l', spineMesh, matRingDecal, [endCapDiam, endCapDiam], {
    face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('spine_end_grain_r', spineMesh, matRingDecal, [endCapDiam, endCapDiam], {
    face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.018 * S, 1, 2.4, 0.94));
  const boltHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.044 * S, 0.008 * S, 1, 3.0));
  const strapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpine * 1.03, -0.032 * S],
    [L.rSpine * 1.12, -0.028 * S],
    [L.rSpine * 1.12, 0.028 * S],
    [L.rSpine * 1.03, 0.032 * S]
  ], 16, null, 24));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * L.aFrameX;

    const skid = markNamedPart(makeMesh(`barricade_skid_${tag}`, skidGeo, matBark));
    skid.position.set(xBase, L.skidH * 0.5, 0);
    animGroup.add(skid);

    const legFrontGeo = makeTaperedTube(
      [
        [xBase + sx * 0.048 * S, L.skidH * 0.55, L.skidD * 0.39],
        [xBase + sx * 0.048 * S, L.spineY, 0.0],
        [xBase + sx * 0.048 * S, L.spineY + 0.34 * S, -0.25 * S]
      ],
      [0.056 * S, 0.052 * S, 0.044 * S],
      6, 8, { profile: 'rect', squareness: 0.72, normalHint: [1, 0, 0] }
    );
    const legFront = markNamedPart(makeMesh(`aframe_leg_front_${tag}`, legFrontGeo, matBark));
    animGroup.add(legFront);
    legFrontGeo.dispose();

    const legRearGeo = makeTaperedTube(
      [
        [xBase - sx * 0.048 * S, L.skidH * 0.55, -L.skidD * 0.39],
        [xBase - sx * 0.048 * S, L.spineY, 0.0],
        [xBase - sx * 0.048 * S, L.spineY + 0.34 * S, 0.25 * S]
      ],
      [0.056 * S, 0.052 * S, 0.044 * S],
      6, 8, { profile: 'rect', squareness: 0.72, normalHint: [1, 0, 0] }
    );
    const legRear = markNamedPart(makeMesh(`aframe_leg_rear_${tag}`, legRearGeo, matBark));
    animGroup.add(legRear);
    legRearGeo.dispose();

    const clampBolt = makeMesh(`aframe_bolt_${tag}`, boltHeadGeo, matIron);
    clampBolt.position.set(xBase + sx * 0.098 * S, L.spineY, 0);
    animGroup.add(clampBolt);

    const band = makeMesh(`spine_iron_band_${tag}`, strapGeo, matIron);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(xBase - sx * 0.12 * S, L.spineY, 0);
    animGroup.add(band);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ang = rIdx * Math.PI * 0.5 + Math.PI * 0.25;
      const riv = makeMesh(`band_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(
        xBase - sx * 0.12 * S,
        L.spineY + Math.sin(ang) * (L.rSpine * 1.12),
        Math.cos(ang) * (L.rSpine * 1.12)
      );
      animGroup.add(riv);
    }
  }

  const midBand = makeMesh('spine_iron_band_center', strapGeo, matIron);
  midBand.rotation.z = -Math.PI * 0.5;
  midBand.position.set(0, L.spineY, 0);
  animGroup.add(midBand);
  skidGeo.dispose();
  boltHeadGeo.dispose();
  strapGeo.dispose();

  const rearBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.aFrameX * 2 + 0.14 * S, 0.088 * S, 0.082 * S, 0.015 * S, 1, 2.5));
  const rearBrace = markNamedPart(makeMesh('barricade_rear_brace', rearBraceGeo, matBark));
  rearBrace.position.set(0, L.rearBraceY, L.rearBraceZ);
  animGroup.add(rearBrace);
  rearBraceGeo.dispose();

  const fwdAngle = 0.80;
  const backAngle = -0.64;
  const fwdRearLen = (L.spineY - 0.04 * S) / Math.cos(fwdAngle);
  const fwdFrontLen = 0.66 * S;
  const backRearLen = (L.spineY - 0.04 * S) / Math.cos(Math.abs(backAngle));
  const backFrontLen = 0.54 * S;

  const makeSpikeGeo = (rearLen, frontLen, rad) => makeLatheProfile([
    [0, -rearLen],
    [rad * 0.94, -rearLen],
    [rad * 1.02, -rearLen * 0.35],
    [rad * 0.98, frontLen * 0.38],
    [rad * 0.84, frontLen * 0.62],
    [rad * 0.06, frontLen],
    [0, frontLen]
  ], 10, null, 30);

  const fwdSpikeGeo = makeSpikeGeo(fwdRearLen, fwdFrontLen, L.rSpike);
  const backSpikeGeo = makeSpikeGeo(backRearLen, backFrontLen, L.rSpike * 0.92);

  const tipCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpike * 0.80, fwdFrontLen * 0.58],
    [L.rSpike * 0.88, fwdFrontLen * 0.62],
    [L.rSpike * 0.42, fwdFrontLen * 0.84],
    [L.rSpike * 0.04, fwdFrontLen + 0.025 * S],
    [0, fwdFrontLen + 0.025 * S]
  ], 10, null, 24));

  const lashingGeo = new THREE.TorusGeometry(L.rSpine * 1.09, 0.024 * S, 7, 14);
  const spikeSpan = Math.max(0.55 * S, L.totalW - 0.58 * S);

  for (let i = 0; i < L.spikePairs; i++) {
    const t = L.spikePairs > 1 ? i / (L.spikePairs - 1) : 0.5;
    const xPair = -spikeSpan * 0.5 + t * spikeSpan;
    const tiltJitter = (rand() - 0.5) * 0.07;
    const yawJitter = (rand() - 0.5) * 0.08;

    const fwdSpike = makeMesh(`spike_assault_${i + 1}`, fwdSpikeGeo, i % 2 === 0 ? matCutWood : matBark);
    fwdSpike.position.set(xPair - 0.042 * S, L.spineY + 0.015 * S, 0.01 * S);
    fwdSpike.rotation.set(fwdAngle + tiltJitter, yawJitter, (rand() - 0.5) * 0.04);
    animGroup.add(fwdSpike);

    if (i === 0 || i === L.spikePairs - 1 || i % 2 === 0) {
      const tipCap = makeMesh(`spike_iron_tip_${i + 1}`, tipCapGeo, matIron);
      tipCap.position.copy(fwdSpike.position);
      tipCap.rotation.copy(fwdSpike.rotation);
      animGroup.add(tipCap);
    }

    const backSpike = makeMesh(`spike_counter_${i + 1}`, backSpikeGeo, matBark);
    backSpike.position.set(xPair + 0.042 * S, L.spineY + 0.01 * S, -0.01 * S);
    backSpike.rotation.set(backAngle - tiltJitter, -yawJitter, (rand() - 0.5) * 0.04);
    animGroup.add(backSpike);

    const coil = makeMesh(`rope_lashing_${i + 1}`, lashingGeo, matRope);
    coil.position.set(xPair, L.spineY, 0);
    coil.rotation.set(0.22 * (i % 2 === 0 ? 1 : -1), Math.PI * 0.5, 0);
    animGroup.add(coil);
  }
  fwdSpikeGeo.dispose();
  backSpikeGeo.dispose();
  tipCapGeo.dispose();
  lashingGeo.dispose();

  const bermGeo = makeSmoothBlob(0.22 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: L.totalW / (0.48 * S), scaleY: 0.28, scaleZ: 1.15, seed: 11
  });
  const bermMesh = makeMesh('barricade_earth_berm', bermGeo, matEarth);
  bermMesh.position.set(0, 0.042 * S, -0.14 * S);
  animGroup.add(bermMesh);
  bermGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 23
  })));
  const rockPlacements = [
    [-L.halfW * 0.62, 0.046 * S, 0.34 * S, 1.0],
    [L.halfW * 0.24, 0.040 * S, 0.40 * S, 0.85],
    [L.halfW * 0.72, 0.048 * S, -0.38 * S, 1.05],
    [-L.halfW * 0.18, 0.038 * S, -0.46 * S, 0.82]
  ];
  for (const [rIdx, [rx, ry, rz, rScale]] of rockPlacements.entries()) {
    const rock = makeMesh(`base_cobble_${rIdx + 1}`, rockGeo, matEarth);
    rock.position.set(rx, ry, rz);
    rock.scale.setScalar(rScale);
    rock.rotation.set(0.15 * rIdx, 0.9 * rIdx, 0.12 * rIdx);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  if (L.hasReinforcements) {
    const bagW = 0.34 * S;
    const bagH = 0.125 * S;
    const bagD = 0.21 * S;
    const bagGeo = makeRoundedBox(bagW, bagH, bagD, 0.048 * S, 2, 2.25);
    const bagLayout = [
      [-0.20 * S, bagH * 0.5, -0.36 * S, 0.08],
      [0.18 * S, bagH * 0.5, -0.38 * S, -0.06],
      [0.54 * S, bagH * 0.5, -0.34 * S, 0.14],
      [-0.01 * S, bagH * 1.44, -0.37 * S, -0.04],
      [0.36 * S, bagH * 1.44, -0.36 * S, 0.09]
    ];
    for (const [bIdx, [bx, by, bz, byaw]] of bagLayout.entries()) {
      const bag = makeMesh(`reinforce_sandbag_${bIdx + 1}`, bagGeo, matRope);
      bag.position.set(bx, by, bz);
      bag.rotation.set(0, byaw, (rand() - 0.5) * 0.04);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    const postX = L.aFrameX + 0.04 * S;
    const postZ = 0.22 * S;
    const postH = 1.24 * S;
    const postGeo = makeLatheProfile([
      [0, 0],
      [L.rPost * 1.12, 0],
      [L.rPost * 1.0, postH * 0.65],
      [L.rPost * 0.92, postH],
      [0, postH]
    ], 10, null, 30);
    const lanternPost = markNamedPart(makeMesh('lantern_timber_post', postGeo, matBark));
    lanternPost.position.set(postX, L.skidH * 0.45, postZ);
    animGroup.add(lanternPost);
    postGeo.dispose();

    const armY = L.skidH * 0.45 + postH - 0.07 * S;
    const lanternX = postX + 0.22 * S;
    const armGeo = makeTaperedTube(
      [
        [postX - 0.02 * S, armY - 0.12 * S, postZ],
        [postX + 0.04 * S, armY + 0.02 * S, postZ],
        [lanternX, armY + 0.04 * S, postZ],
        [lanternX, armY - 0.05 * S, postZ]
      ],
      [0.016 * S, 0.014 * S, 0.013 * S, 0.011 * S],
      10, 8, { profile: 'round' }
    );
    const armMesh = makeMesh('lantern_iron_bracket', armGeo, matIron);
    animGroup.add(armMesh);
    armGeo.dispose();

    const lanternTopY = armY - 0.05 * S;
    const lanternH = 0.22 * S;
    const lanternMidY = lanternTopY - lanternH * 0.55;
    const rLantern = 0.072 * S;

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0.01 * S],
      [rLantern * 0.82, 0.055 * S],
      [rLantern * 0.35, 0.095 * S],
      [0, 0.105 * S]
    ], 8, null, 22));
    const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.065 * S, postZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 0.78, 0.008 * S],
      [rLantern * 1.08, 0.042 * S],
      [0, 0.045 * S]
    ], 8, null, 22));
    const lanternBase = makeMesh('lantern_base_cup', baseCupGeo, matIron);
    lanternBase.position.set(lanternX, lanternMidY - lanternH * 0.42, postZ);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -lanternH * 0.32],
      [rLantern * 0.76, -lanternH * 0.32],
      [rLantern * 0.88, 0],
      [rLantern * 0.76, lanternH * 0.32],
      [0, lanternH * 0.32]
    ], 10, null, 28);
    const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternMidY, postZ);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.42, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternMidY, postZ);
    lanternCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
      const cx = lanternX + Math.cos(ang) * rLantern * 0.98;
      const cz = postZ + Math.sin(ang) * rLantern * 0.98;
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, lanternMidY - lanternH * 0.38, cz],
        [cx, lanternTopY - 0.055 * S, cz],
        0.008 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const signW = 0.44 * S;
    const signH = 0.20 * S;
    const signD = 0.032 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.6));
    const signBoard = markNamedPart(makeMesh('warning_sign_board', signGeo, matCutWood));
    signBoard.position.set(-L.aFrameX * 0.48, L.spineY + 0.02 * S, L.rSpine + 0.036 * S);
    signBoard.rotation.set(-0.08, -0.06, 0.04);
    animGroup.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_barricade_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#24272B';
      for (let sx = -h; sx < w + h; sx += 38) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 18, 0);
        ctx2d.lineTo(sx - 6, 22);
        ctx2d.lineTo(sx - 24, 22);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(sx, h - 22);
        ctx2d.lineTo(sx + 18, h - 22);
        ctx2d.lineTo(sx - 6, h);
        ctx2d.lineTo(sx - 24, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#24272B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#1E2024';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HALT!', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

    mountSurfaceDecal('warning_sign_stencil', signBoard, matSignDecal, [signW * 0.90, signH * 0.84], {
      face: '+z', surfaceOffset: 0.004 * S, parent: signBoard
    });

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
      bolt.position.set(sx * signW * 0.40, 0, signD * 0.5 + 0.004 * S);
      signBoard.add(bolt);
    }
  }
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.spineY + L.rSpine, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.halfW, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.halfW, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [0, 0, -L.skidD * 0.44], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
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