// Asset: siege_war_drum | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy iron-bound oak siege war drum on splayed A-frame sled trestle with dual articulated striker mallets & optional war banner/braziers.
// Rig: hinge_mechanism (drum_pivot + lever_pivot striker yoke) | Zeroed Rest Pose | 4-View Stylized Vinyl-Chibi Polish.

export const meta = {
  id: 'siege_war_drum',
  name: 'Siege War Drum',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'rally_buff_prop', 'customizable_colorway'],
  sceneTags: ['siege', 'war_drum', 'medieval', 'dungeon', 'fortress', 'battlefield', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the war drum barrel for banners, trophies, or status VFX',
    interior_socket: 'Lower trestle deck beneath the drum for spare mallets, ammo crates, or buff auras',
    slot_1: 'Striker mallet impact point at the front drumhead for shockwave or soundwave VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_siege',
      options: ['iron_siege', 'royal_vanguard', 'nordic_raider']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasWarBanner: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strikeReady: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Iron Siege Drum',
      values: { colorway: 'iron_siege', accentColor: '', drumDiameter: 1.12, hasWarBanner: true, strikeReady: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Raider Drum',
      values: { colorway: 'nordic_raider', accentColor: '', drumDiameter: 0.85, hasWarBanner: false, strikeReady: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vanguard War Drum',
      values: { colorway: 'royal_vanguard', accentColor: '', drumDiameter: 1.40, hasWarBanner: true, strikeReady: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Ember Drum',
      values: { colorway: 'iron_siege', accentColor: '#FF9E2C', drumDiameter: 1.15, hasWarBanner: true, strikeReady: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heavy Runic Siege Drum',
      values: { colorway: 'nordic_raider', accentColor: '#00E5FF', drumDiameter: 1.25, hasWarBanner: false, strikeReady: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'siege_battering_ram',
    'fortress_war_banner',
    'iron_fire_brazier',
    'wooden_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_siege', 'royal_vanguard', 'nordic_raider'], 'iron_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.85, 1.45, 1.12);
  const hasWarBanner = options.hasWarBanner !== undefined ? Boolean(options.hasWarBanner) : true;
  const strikeReady = clamp(options.strikeReady, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, hasWarBanner, strikeReady, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    iron_siege: {
      barrelWood: '#7A4B2A',
      frameWood: '#5E3920',
      hide: '#DFC59B',
      rope: '#9C7B52',
      iron: '#3A414A',
      brass: '#D4A24C',
      banner: '#C93B4B',
      emissive: '#FF9E2C'
    },
    royal_vanguard: {
      barrelWood: '#965F36',
      frameWood: '#724626',
      hide: '#EAD4AD',
      rope: '#B69260',
      iron: '#48515D',
      brass: '#E6B84C',
      banner: '#2F6FD6',
      emissive: '#FFB732'
    },
    nordic_raider: {
      barrelWood: '#6E5A48',
      frameWood: '#504236',
      hide: '#D8C7A8',
      rope: '#8D7A62',
      iron: '#7F8B99',
      brass: '#C69D59',
      banner: '#3B8C5A',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_siege;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const rHead = drumDiameter * 0.5 * S;
  const rBelly = rHead * 1.15;
  const barrelLen = drumDiameter * 0.84 * S;
  const halfBarrelLen = barrelLen * 0.5;
  const skidH = 0.12 * S;
  const skidW = 0.13 * S;
  const skidLen = Math.max(1.48 * S, barrelLen + 0.62 * S);
  const frameHalfX = rBelly + 0.17 * S;
  const drumCenterY = skidH + rBelly + 0.24 * S;
  const yokeTopY = drumCenterY + 0.14 * S;
  const strikerHingeY = skidH + 0.11 * S;
  const strikerHingeZ = halfBarrelLen + 0.24 * S;
  const malletArmLen = (drumCenterY - strikerHingeY) * 0.96;
  const rMalletHead = 0.075 * S;
  const rTrunnion = 0.048 * S;
  const rRivet = 0.014 * S;
  const rBrazier = 0.135 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rHead, rBelly, barrelLen, halfBarrelLen,
    skidH, skidW, skidLen, frameHalfX, drumCenterY, yokeTopY,
    strikerHingeY, strikerHingeZ, malletArmLen, rMalletHead, rTrunnion, rRivet, rBrazier,
    smoothness, hasWarBanner
  });

  const matBarrelWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.barrelWood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matFrameWood = makeMat('mat_frame_wood', 'primary_surface', {
    color: pal.frameWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide, roughness: 0.66, metalness: 0.01,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matRope = makeMat('mat_rope_lace', 'secondary_trim', {
    color: pal.rope, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_iron_forge', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBanner = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.banner, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDrumDecal = makeCanvasDecal('mat_drum_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);

    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, 'rgba(246, 232, 200, 0.18)');
    grad.addColorStop(0.75, 'rgba(138, 92, 52, 0.16)');
    grad.addColorStop(1, 'rgba(72, 42, 20, 0.42)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#6B2424';
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.014;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const rIn = rad * 0.74;
      const rOut = rad * 0.82;
      ctx2d.strokeStyle = '#3B2316';
      ctx2d.lineWidth = w * 0.016;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#8C232C';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const rr = i % 2 === 0 ? rad * 0.56 : rad * 0.24;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B1A12';
    ctx2d.lineWidth = w * 0.014;
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2316';
    ctx2d.lineWidth = w * 0.012;
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.62, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_siege;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.barrelWood);
    if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.frameWood);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_rope_lace) matByName.mat_rope_lace.color.set(p.rope);
    if (matByName.mat_iron_forge) matByName.mat_iron_forge.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.banner);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(gHex);
      setDayEmissive(matByName.mat_ember_core, gHex, 0.20);
      setNightEmissive(matByName.mat_ember_core, gHex, 1.45);
    }
    if (matByName.mat_drum_emblem_decal) {
      setDayEmissive(matByName.mat_drum_emblem_decal, gHex, 0.0);
      setNightEmissive(matByName.mat_drum_emblem_decal, gHex, 0.35);
    }
  });

  // ---- 1. Splayed Timber Sled Base & A-Frame Trestle ----
  const halfSkidLen = L.skidLen * 0.5;
  const skidPts = [
    [-halfSkidLen, L.skidH * 0.85],
    [-halfSkidLen + 0.14 * S, 0],
    [halfSkidLen - 0.14 * S, 0],
    [halfSkidLen, L.skidH * 0.85],
    [halfSkidLen - 0.09 * S, L.skidH * 1.15],
    [-halfSkidLen + 0.09 * S, L.skidH * 1.15]
  ];
  const skidGeo = makeBeveledExtrude(skidPts, L.skidW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  const ironCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.022 * S, L.skidH * 0.92, 0.14 * S, 0.014 * S, 2, L.smoothness));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.17 * S, 0.24 * S, 0.022 * S, 2, L.smoothness));
  const yokeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.26 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const spikeGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.022 * S, 0.04 * S], [0, 0.11 * S]
  ], lodSeg(10, 8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xSkid = sx * L.frameHalfX;

    const skid = markNamedPart(makeMesh(`trestle_skid_${tag}`, skidGeo, matFrameWood));
    skid.position.set(xSkid, 0, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`skid_iron_cap_${tag}_${zTag}`, ironCapGeo, matIron);
      cap.position.set(xSkid, L.skidH * 0.58, sz * (halfSkidLen - 0.07 * S));
      animGroup.add(cap);

      const spike = makeMesh(`skid_ram_spike_${tag}_${zTag}`, spikeGeo, matBrass);
      spike.rotation.x = sz * Math.PI * 0.5;
      spike.position.set(xSkid, L.skidH * 0.62, sz * (halfSkidLen - 0.01 * S));
      animGroup.add(spike);

      makeStrutBetween(
        `trestle_leg_${tag}_${zTag}`,
        [xSkid, L.skidH * 0.72, sz * (halfSkidLen - 0.24 * S)],
        [xSkid, L.yokeTopY - 0.02 * S, sz * 0.055 * S],
        [0.056 * S, 0.046 * S],
        matFrameWood,
        { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
      );

      const bolt = makeMesh(`trestle_bolt_${tag}_${zTag}`, rivetGeo, matBrass);
      bolt.position.set(xSkid + sx * 0.078 * S, L.yokeTopY - 0.02 * S, sz * 0.075 * S);
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `trestle_side_tie_${tag}`,
      [xSkid, L.skidH + (L.yokeTopY - L.skidH) * 0.42, -halfSkidLen * 0.50],
      [xSkid, L.skidH + (L.yokeTopY - L.skidH) * 0.42, halfSkidLen * 0.50],
      0.034 * S,
      matFrameWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const yoke = markNamedPart(makeMesh(`trestle_yoke_${tag}`, yokeGeo, matIron));
    yoke.position.set(xSkid, L.yokeTopY, 0);
    animGroup.add(yoke);

    const yokeCap = makeMesh(`trestle_yoke_cap_${tag}`, yokeCapGeo, matBrass);
    yokeCap.position.set(xSkid, L.yokeTopY + 0.088 * S, 0);
    animGroup.add(yokeCap);

    makeStrutBetween(
      `trunnion_pin_${tag}`,
      [sx * (L.rBelly - 0.04 * S), L.drumCenterY, 0],
      [xSkid + sx * 0.09 * S, L.drumCenterY, 0],
      L.rTrunnion,
      matIron,
      { embed: 0.02 * S, radialSeg: lodSeg(14, 10), parent: animGroup }
    );

    const trunnionCap = makeMesh(`trunnion_cap_${tag}`, rivetGeo, matBrass);
    trunnionCap.scale.set(1.5, 1.5, 1.5);
    trunnionCap.position.set(xSkid + sx * 0.10 * S, L.drumCenterY, 0);
    animGroup.add(trunnionCap);
  }
  skidGeo.dispose();
  ironCapGeo.dispose();
  yokeGeo.dispose();
  yokeCapGeo.dispose();
  spikeGeo.dispose();

  const crossSpan = L.frameHalfX * 2 + L.skidW * 0.4;
  const crossBeamGeo = makeRoundedBox(crossSpan, 0.095 * S, 0.13 * S, 0.014 * S, 2, L.smoothness);
  const deckPlankGeo = makeRoundedBox(L.frameHalfX * 1.72, 0.046 * S, 0.24 * S, 0.010 * S, 2, L.smoothness);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.15 * S, 0.012 * S, 2, L.smoothness));

  for (const [zIdx, zPos] of [[1, halfSkidLen * 0.54], [2, -halfSkidLen * 0.54]]) {
    const beam = markNamedPart(makeMesh(`trestle_cross_beam_${zIdx}`, crossBeamGeo, matFrameWood));
    beam.position.set(0, L.skidH + 0.035 * S, zPos);
    animGroup.add(beam);

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`cross_bracket_${zIdx}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.frameHalfX - L.skidW * 0.52), L.skidH + 0.038 * S, zPos);
      animGroup.add(brk);
    }
  }
  const lowerDeck = makeMesh('trestle_lower_deck', deckPlankGeo, matBarrelWood);
  lowerDeck.position.set(0, L.skidH + 0.092 * S, 0);
  animGroup.add(lowerDeck);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trestle_diag_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.frameHalfX - 0.02 * S), L.skidH + 0.06 * S, -halfSkidLen * 0.52],
      [sx * (L.frameHalfX * 0.58), L.skidH + 0.06 * S, halfSkidLen * 0.52],
      0.026 * S,
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  crossBeamGeo.dispose();
  deckPlankGeo.dispose();
  bracketGeo.dispose();

  // ---- 2. Suspended War Drum Body (drum_pivot) ----
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_pivot', animGroup, [0, L.drumCenterY, 0], {
    role: 'drum_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] }
  }));

  const barrelPairs = [
    [0, -L.halfBarrelLen],
    [L.rHead * 0.96, -L.halfBarrelLen],
    [L.rHead, -L.halfBarrelLen + 0.025 * S],
    [L.rHead * 1.09, -L.halfBarrelLen * 0.52],
    [L.rBelly, 0],
    [L.rHead * 1.09, L.halfBarrelLen * 0.52],
    [L.rHead, L.halfBarrelLen - 0.025 * S],
    [L.rHead * 0.96, L.halfBarrelLen],
    [0, L.halfBarrelLen]
  ];
  const barrelGeo = makeLatheProfile(barrelPairs, lodSeg(28, 18));
  const barrelMesh = markNamedPart(makeMesh('war_drum_barrel', barrelGeo, matBarrelWood));
  barrelMesh.rotation.x = Math.PI * 0.5;
  drumPivot.add(barrelMesh);
  barrelGeo.dispose();

  const hideHeadPairs = [
    [0, -0.022 * S],
    [L.rHead + 0.012 * S, -0.022 * S],
    [L.rHead + 0.016 * S, 0.004 * S],
    [L.rHead * 0.94, 0.016 * S],
    [L.rHead * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ];
  const hideHeadGeo = makeLatheProfile(hideHeadPairs, lodSeg(28, 18));

  const frontHead = markNamedPart(makeMesh('drum_head_front', hideHeadGeo, matHide));
  frontHead.rotation.x = Math.PI * 0.5;
  frontHead.position.set(0, 0, L.halfBarrelLen);
  drumPivot.add(frontHead);

  const backHead = markNamedPart(makeMesh('drum_head_back', hideHeadGeo, matHide));
  backHead.rotation.x = -Math.PI * 0.5;
  backHead.position.set(0, 0, -L.halfBarrelLen);
  drumPivot.add(backHead);
  hideHeadGeo.dispose();

  const decalDiam = L.rHead * 1.62;
  mountSurfaceDecal('drum_emblem_front', frontHead, matDrumDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: drumPivot
  });
  mountSurfaceDecal('drum_emblem_back', backHead, matDrumDecal, [decalDiam, decalDiam], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: drumPivot
  });

  const hoopGeoEnd = new THREE.TorusGeometry(L.rHead + 0.022 * S, 0.024 * S, 10, lodSeg(28, 18));
  const hoopGeoMid = new THREE.TorusGeometry(L.rBelly + 0.014 * S, 0.020 * S, 10, lodSeg(28, 18));

  for (const [hIdx, hz] of [[1, L.halfBarrelLen - 0.032 * S], [2, -L.halfBarrelLen + 0.032 * S]]) {
    const hoop = markNamedPart(makeMesh(`drum_iron_hoop_${hIdx}`, hoopGeoEnd, matIron));
    hoop.position.set(0, 0, hz);
    drumPivot.add(hoop);
  }
  const midHoop = markNamedPart(makeMesh('drum_center_hoop', hoopGeoMid, matBrass));
  drumPivot.add(midHoop);
  hoopGeoEnd.dispose();
  hoopGeoMid.dispose();

  const lugCount = 10;
  const rLace = L.rHead + 0.036 * S;
  const zLaceFront = L.halfBarrelLen - 0.032 * S;
  const zLaceBack = -L.halfBarrelLen + 0.032 * S;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < lugCount; i++) {
    const a0 = (i / lugCount) * Math.PI * 2;
    const aMid = ((i + 0.5) / lugCount) * Math.PI * 2;
    const a1 = ((i + 1) / lugCount) * Math.PI * 2;

    const pFront = [Math.cos(a0) * rLace, Math.sin(a0) * rLace, zLaceFront];
    const pBack = [Math.cos(aMid) * rLace, Math.sin(aMid) * rLace, zLaceBack];
    const pNextFront = [Math.cos(a1) * rLace, Math.sin(a1) * rLace, zLaceFront];

    makeStrutBetween(`drum_rope_a_${i}`, pFront, pBack, 0.011 * S, matRope, {
      embed: 0.008 * S, radialSeg: 6, parent: drumPivot
    });
    makeStrutBetween(`drum_rope_b_${i}`, pBack, pNextFront, 0.011 * S, matRope, {
      embed: 0.008 * S, radialSeg: 6, parent: drumPivot
    });

    const lugF = makeMesh(`drum_lug_f_${i}`, lugGeo, matBrass);
    lugF.position.set(Math.cos(a0) * (L.rHead + 0.022 * S), Math.sin(a0) * (L.rHead + 0.022 * S), zLaceFront);
    lugF.rotation.z = a0;
    drumPivot.add(lugF);

    const lugB = makeMesh(`drum_lug_b_${i}`, lugGeo, matBrass);
    lugB.position.set(Math.cos(aMid) * (L.rHead + 0.022 * S), Math.sin(aMid) * (L.rHead + 0.022 * S), zLaceBack);
    lugB.rotation.z = aMid;
    drumPivot.add(lugB);
  }
  lugGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`drum_trunnion_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matIron);
    collar.position.set(sx * (L.rBelly + 0.012 * S), 0, 0);
    drumPivot.add(collar);
  }
  collarGeo.dispose();

  // ---- 3. Articulated Dual Striker Mallet Yoke (lever_pivot) ----
  const strikerMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.095 * S, 0.11 * S, 0.016 * S, 2, L.smoothness));
  const strikerMount = markNamedPart(makeMesh('striker_hinge_housing', strikerMountGeo, matIron));
  strikerMount.position.set(0, L.strikerHingeY, L.strikerHingeZ);
  animGroup.add(strikerMount);
  strikerMountGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.strikerHingeY, L.strikerHingeZ], {
    role: 'striker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 34] },
    defaultOpenRatio: strikeReady
  }));

  const strikeAngleRad = (0.34 - strikeReady * 0.62);
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_strike_offset', { rot: [strikeAngleRad, 0, 0] });

  const axleGeo = makeLatheProfile([
    [0, -0.22 * S], [0.028 * S, -0.22 * S], [0.028 * S, 0.22 * S], [0, 0.22 * S]
  ], lodSeg(12, 8));
  const strikerAxle = makeMesh('striker_axle', axleGeo, matBrass);
  strikerAxle.rotation.z = Math.PI * 0.5;
  leverOffset.add(strikerAxle);
  axleGeo.dispose();

  const malletHeadGeo = makeLatheProfile([
    [0, -L.rMalletHead * 1.15],
    [L.rMalletHead * 0.72, -L.rMalletHead * 1.05],
    [L.rMalletHead, -L.rMalletHead * 0.35],
    [L.rMalletHead, L.rMalletHead * 0.35],
    [L.rMalletHead * 0.72, L.rMalletHead * 1.05],
    [0, L.rMalletHead * 1.15]
  ], lodSeg(16, 12));
  const malletBandGeo = new THREE.TorusGeometry(L.rMalletHead * 0.96, 0.013 * S, 8, lodSeg(16, 12));

  const malletSpreadX = Math.min(0.24 * S, L.rHead * 0.42);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * 0.16 * S;
    const xTip = sx * malletSpreadX;

    makeStrutBetween(
      `striker_arm_${tag}`,
      [xBase, 0, 0],
      [xTip, L.malletArmLen, -0.02 * S],
      [0.024 * S, 0.018 * S],
      matBarrelWood,
      { embed: 0.015 * S, radialSeg: 8, parent: leverOffset }
    );

    const head = markNamedPart(makeMesh(`striker_mallet_head_${tag}`, malletHeadGeo, matHide));
    head.rotation.x = Math.PI * 0.5;
    head.position.set(xTip, L.malletArmLen, -0.065 * S);
    leverOffset.add(head);

    const band = makeMesh(`striker_mallet_band_${tag}`, malletBandGeo, matIron);
    band.position.set(xTip, L.malletArmLen, -0.065 * S);
    leverOffset.add(band);
  }
  makeStrutBetween(
    'striker_crossbar',
    [-0.17 * S, L.malletArmLen * 0.36, -0.008 * S],
    [0.17 * S, L.malletArmLen * 0.36, -0.008 * S],
    0.018 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  malletHeadGeo.dispose();
  malletBandGeo.dispose();

  // ---- 4. Asymmetric Side Holster & Spare Beater (+X Left Flank) ----
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.18 * S, 0.11 * S, 0.014 * S, 2, L.smoothness));
  const holster = makeMesh('spare_beater_holster', holsterGeo, matIron);
  holster.position.set(L.frameHalfX + 0.085 * S, L.skidH + (L.yokeTopY - L.skidH) * 0.45, -0.18 * S);
  holster.rotation.z = -0.12 + (rand() - 0.5) * 0.04;
  animGroup.add(holster);
  holsterGeo.dispose();

  makeStrutBetween(
    'spare_beater_handle',
    [L.frameHalfX + 0.095 * S, L.skidH + 0.16 * S, -0.18 * S],
    [L.frameHalfX + 0.135 * S, L.yokeTopY - 0.05 * S, -0.22 * S],
    [0.016 * S, 0.020 * S],
    matBarrelWood,
    { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  const spareHead = makeMesh('spare_beater_head', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.4, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 11 }), matHide);
  spareHead.position.set(L.frameHalfX + 0.138 * S, L.yokeTopY - 0.03 * S, -0.225 * S);
  animGroup.add(spareHead);

  // ---- 5. Optional Siege War Banner & Flanking Ember Braziers (hasWarBanner) ----
  if (L.hasWarBanner) {
    const poleX = -L.frameHalfX - 0.02 * S;
    const poleZ = -0.08 * S;
    const poleTopY = L.yokeTopY + 1.08 * S;

    makeStrutBetween(
      'war_banner_pole',
      [poleX, L.yokeTopY - 0.04 * S, poleZ],
      [poleX - 0.06 * S, poleTopY, poleZ - 0.06 * S],
      [0.026 * S, 0.020 * S],
      matFrameWood,
      { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
    );

    const finialGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.025 * S], [0.024 * S, 0.09 * S], [0, 0.21 * S]
    ], lodSeg(10, 8));
    const finial = markNamedPart(makeMesh('war_banner_finial', finialGeo, matBrass));
    finial.position.set(poleX - 0.062 * S, poleTopY - 0.01 * S, poleZ - 0.062 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    const crossArmW = 0.42 * S;
    makeStrutBetween(
      'war_banner_crossbar',
      [poleX - 0.06 * S - crossArmW * 0.5, poleTopY - 0.08 * S, poleZ - 0.06 * S],
      [poleX - 0.06 * S + crossArmW * 0.5, poleTopY - 0.08 * S, poleZ - 0.06 * S],
      0.016 * S,
      matIron,
      { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
    );

    const pennantGeo = makeSubdividedSheet(crossArmW * 0.88, 0.68 * S, 0.012 * S, {
      segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.62,
      curveZ: -0.08 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const pennant = markNamedPart(makeMesh('war_banner_pennant', pennantGeo, matBanner));
    pennant.position.set(poleX - 0.06 * S, poleTopY - 0.09 * S, poleZ - 0.06 * S);
    pennant.receiveShadow = false;
    animGroup.add(pennant);
    pennantGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.45, 0],
      [L.rBrazier * 0.88, 0.055 * S],
      [L.rBrazier, 0.13 * S],
      [L.rBrazier * 0.86, 0.135 * S],
      [L.rBrazier * 0.72, 0.065 * S],
      [0, 0.052 * S]
    ], lodSeg(16, 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBrazier * 0.64, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0, seed: 23
    })));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.frameHalfX + 0.12 * S);
      const by = L.yokeTopY + 0.10 * S;
      const bz = 0.04 * S;

      makeStrutBetween(
        `brazier_bracket_${tag}`,
        [sx * L.frameHalfX, L.yokeTopY + 0.02 * S, 0],
        [bx, by + 0.02 * S, bz],
        0.020 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`siege_brazier_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, by, bz);
      animGroup.add(bowl);

      const ember = markNamedPart(makeMesh(`brazier_embers_${tag}`, emberGeo, matEmber, false));
      ember.position.set(bx, by + 0.095 * S, bz);
      animGroup.add(ember);
    }
    bowlGeo.dispose();
    emberGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', drumPivot, [0, L.rBelly + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.skidH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0, L.malletArmLen, -0.10 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_war_drum_trestle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drumPivot, {
    name: 'col_war_drum_barrel',
    type: 'box',
    parentNode: drumPivot,
    layer: 'prop'
  });
  addAutoCollider(leverPivot, {
    name: 'col_striker_yoke',
    type: 'box',
    parentNode: leverPivot,
    layer: 'mechanism'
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