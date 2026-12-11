// Asset: bookshelf_speakers | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Pair of Hi-Fi 2-way active/passive studio bookshelf speakers with optional angled isolation stands,
// removable magnetic acoustic grilles, rear bass-reflex ports, binding posts, and braided interconnect cable.

export const meta = {
  id: 'bookshelf_speakers',
  name: 'Hi-Fi Bookshelf Speakers',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'audio_equipment', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['retro_tech', 'audio', 'speakers', 'hifi', 'studio', 'bookshelf', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack_l: 'Top surface of left bookshelf speaker for small decor or headphones',
    top_stack_r: 'Top surface of right bookshelf speaker for small decor or headphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'studio_obsidian', 'cream_heritage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    speakerSpacing: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    hasIsolationStands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    grilleStyle: {
      type: 'select',
      group: 'structure',
      default: 'exposed_drivers',
      options: ['exposed_drivers', 'magnetic_grilles']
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Pair',
      values: { colorway: 'walnut_brass', accentColor: '', speakerSpacing: 0.56, hasIsolationStands: true, grilleStyle: 'exposed_drivers', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Pair',
      values: { colorway: 'studio_obsidian', accentColor: '', speakerSpacing: 0.44, hasIsolationStands: false, grilleStyle: 'magnetic_grilles', nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Reference Monitors',
      values: { colorway: 'walnut_brass', accentColor: '', speakerSpacing: 0.74, hasIsolationStands: true, grilleStyle: 'exposed_drivers', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Mastering Session',
      values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', speakerSpacing: 0.60, hasIsolationStands: true, grilleStyle: 'exposed_drivers', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cream Heritage Grilles',
      values: { colorway: 'cream_heritage', accentColor: '#FF9E2C', speakerSpacing: 0.52, hasIsolationStands: true, grilleStyle: 'magnetic_grilles', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vinyl_turntable',
    'tube_stereo_amplifier',
    'studio_headphone_stand',
    'vinyl_record_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'studio_obsidian', 'cream_heritage'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const speakerSpacing = clamp(options.speakerSpacing, 0.42, 0.78, 0.56);
  const hasIsolationStands = options.hasIsolationStands !== undefined ? Boolean(options.hasIsolationStands) : true;
  const grilleStyle = pick(options.grilleStyle, ['exposed_drivers', 'magnetic_grilles'], 'exposed_drivers');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, speakerSpacing, hasIsolationStands, grilleStyle, nightMode, scaleVal
  });

  const PALETTES = {
    walnut_brass:    { wood: '#875632', baffle: '#262A32', cone: '#C88D3B', metal: '#D4A24C', stand: '#303640', grille: '#383432', glow: '#FF9E2C' },
    studio_obsidian: { wood: '#2B3038', baffle: '#1C2026', cone: '#5A6574', metal: '#B8C4D0', stand: '#232830', grille: '#22262E', glow: '#00E5FF' },
    cream_heritage:  { wood: '#EDE3D2', baffle: '#3B3632', cone: '#B86E3C', metal: '#CFA052', stand: '#4B453F', grille: '#8A7B68', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const cabW = 0.22 * S;
  const cabH = 0.36 * S;
  const cabD = 0.26 * S;
  const halfSpan = Math.max(speakerSpacing * 0.5 * S, cabW * 0.65);
  const toeInRad = 0.14;
  const footH = 0.018 * S;
  const standBaseH = 0.014 * S;
  const standLiftH = 0.064 * S;
  const cabBaseY = hasIsolationStands ? (standBaseH + standLiftH) : footH;
  const tiltRad = hasIsolationStands ? -0.10 : 0.0;
  const rWoofer = 0.072 * S;
  const rTweeter = 0.036 * S;
  const rPort = 0.028 * S;
  const rKnob = 0.014 * S;
  const rBolt = 0.0045 * S;
  const rPost = 0.0085 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, halfSpan, toeInRad,
    footH, standBaseH, standLiftH, cabBaseY, tiltRad,
    rWoofer, rTweeter, rPort, rKnob, rBolt, rPost,
    hasIsolationStands: hasIsolationStands ? 1 : 0,
    hasGrilles: grilleStyle === 'magnetic_grilles' ? 1 : 0
  });

  const matWood = makeMat('mat_spk_cabinet', 'wood_natural', {
    color: pal.wood, roughness: colorway === 'walnut_brass' ? 0.72 : 0.62, metalness: 0.03
  });
  const matBaffle = makeMat('mat_spk_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.80, metalness: 0.04, microKind: 'rubber'
  });
  const matCone = makeMat('mat_spk_cone', 'primary_surface', {
    color: pal.cone, roughness: 0.44, metalness: 0.14, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_spk_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStand = makeMat('mat_spk_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGrille = makeMat('mat_spk_grille', 'cloth_accent', {
    color: pal.grille, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_spk_rubber', 'secondary_trim', {
    color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matDome = makeMat('mat_spk_dome', 'glass_clear', {
    color: '#2A303A', roughness: 0.14, metalness: 0.18
  });
  const matPostRed = makeMat('mat_spk_post_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.08
  });
  const matPostBlk = makeMat('mat_spk_post_blk', 'secondary_trim', {
    color: '#252930', roughness: 0.42, metalness: 0.08
  });
  const matGlow = makeMat('mat_spk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_spk_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLY-5 HI-FI', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });

  const matVuDecal = makeCanvasDecal('mat_spk_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4250';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const bars = 12;
    const barW = (w - 48) / bars;
    for (let i = 0; i < bars; i++) {
      const lit = i < 9;
      ctx2d.fillStyle = !lit ? '#242A36' : (i >= 7 ? '#FF5252' : glowHex);
      const bh = h * (0.28 + (i / bars) * 0.42);
      ctx2d.fillRect(24 + i * barW + 3, h * 0.78 - bh, barW - 6, bh);
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AUX  24-BIT', 24, 24, w - 48);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  const matRearSpecDecal = makeCanvasDecal('mat_spk_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6C7480';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8ECF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL P5-MONITOR', w * 0.5, 36, w - 28);
    ctx2d.fillStyle = '#9FA8B4';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('8 OHMS · 65W RMS', w * 0.5, 70, w - 28);
    ctx2d.fillText('45Hz - 22kHz', w * 0.5, 98, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_spk_cabinet) matByName.mat_spk_cabinet.color.set(p.wood);
    if (matByName.mat_spk_baffle) matByName.mat_spk_baffle.color.set(p.baffle);
    if (matByName.mat_spk_cone) matByName.mat_spk_cone.color.set(p.cone);
    if (matByName.mat_spk_metal) matByName.mat_spk_metal.color.set(p.metal);
    if (matByName.mat_spk_stand) matByName.mat_spk_stand.color.set(p.stand);
    if (matByName.mat_spk_grille) matByName.mat_spk_grille.color.set(p.grille);
    if (matByName.mat_spk_glow) {
      matByName.mat_spk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spk_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_spk_glow, gHex, 1.50);
    }
    if (matByName.mat_spk_vu_decal) {
      setDayEmissive(matByName.mat_spk_vu_decal, gHex, 0.30);
      setNightEmissive(matByName.mat_spk_vu_decal, gHex, 1.35);
    }
  });

  // Shared reusable sculpted geometries
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.020 * S, 3, roleProfile.smoothness);
  const baffleGeo = makeRecessedPanel(L.cabW * 0.88, L.cabH * 0.90, 0.022 * S, 0.015 * S, 0.011 * S, 0.005 * S, { upAxis: '+z' });

  const wooferBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S], [L.rWoofer * 1.15, -0.008 * S], [L.rWoofer * 1.17, 0.003 * S],
    [L.rWoofer * 1.07, 0.010 * S], [L.rWoofer * 0.96, 0.009 * S], [L.rWoofer * 0.94, 0.002 * S],
    [0, 0.002 * S]
  ], 24));
  const wooferConeGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rWoofer * 0.95, -0.010 * S], [L.rWoofer * 0.93, 0.008 * S],
    [L.rWoofer * 0.80, 0.004 * S], [L.rWoofer * 0.45, -0.012 * S], [L.rWoofer * 0.22, -0.014 * S],
    [0, -0.014 * S]
  ], 24);
  const wooferSurroundGeo = new THREE.TorusGeometry(L.rWoofer * 0.87, 0.0085 * S, 10, 24);
  const phasePlugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S], [L.rWoofer * 0.23, -0.014 * S], [L.rWoofer * 0.21, 0.004 * S],
    [L.rWoofer * 0.13, 0.014 * S], [0, 0.017 * S]
  ], 18));

  const tweeterWaveguideGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [L.rTweeter * 1.24, -0.006 * S], [L.rTweeter * 1.26, 0.004 * S],
    [L.rTweeter * 1.06, 0.009 * S], [L.rTweeter * 0.72, 0.001 * S], [L.rTweeter * 0.56, -0.004 * S],
    [0, -0.004 * S]
  ], 20));
  const tweeterDomeGeo = new THREE.SphereGeometry(L.rTweeter * 0.58, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.006 * S, 6);

  const portFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rPort * 1.32, -0.022 * S], [L.rPort * 1.34, 0.004 * S],
    [L.rPort * 1.12, 0.008 * S], [L.rPort * 0.88, 0.002 * S], [L.rPort * 0.84, -0.018 * S],
    [0, -0.018 * S]
  ], 20));
  const rearPlateGeo = makeRecessedPanel(L.cabW * 0.62, L.cabH * 0.44, 0.018 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' });
  const footConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.018 * S, 0.006 * S], [0.022 * S, L.footH], [0, L.footH]
  ], 14));
  const postBarrelGeo = new THREE.CylinderGeometry(L.rPost, L.rPost * 1.08, 0.022 * S, 10);
  const postCollarGeo = new THREE.TorusGeometry(L.rPost * 1.06, 0.0032 * S, 8, 14);
  const grilleFrameGeo = makeRoundedBox(L.cabW * 0.86, L.cabH * 0.84, 0.018 * S, 0.008 * S, 2, 2.5);
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const pegGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.016 * S, 8);

  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.92, L.standBaseH, L.cabD * 0.90, 0.005 * S, 2, 2.5));
  const standTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, 0.012 * S, L.cabD * 0.92, 0.005 * S, 2, 2.5));
  const standFoamGeo = makeRoundedBox(L.cabW * 0.88, 0.008 * S, L.cabD * 0.84, 0.003 * S, 1, 2.4);
  const standPadGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.005 * S, 10);

  const cableAnchors = [];

  for (const [idx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const isActive = sx > 0;
    const yawRad = -sx * L.toeInRad;

    const spkGroup = markNamedPart(makeGroup(`speaker_${sideTag}_assembly`));
    spkGroup.position.set(sx * L.halfSpan, 0, 0);
    spkGroup.rotation.y = yawRad;
    animGroup.add(spkGroup);

    if (hasIsolationStands) {
      const standBase = makeMesh(`speaker_${sideTag}_stand_base`, standBaseGeo, matStand);
      standBase.position.set(0, L.standBaseH * 0.5 + 0.003 * S, 0);
      spkGroup.add(standBase);

      for (const px of [-1, 1]) {
        for (const pz of [-1, 1]) {
          const pad = makeMesh(`speaker_${sideTag}_stand_pad_${px > 0 ? 'a' : 'b'}_${pz > 0 ? 'f' : 'r'}`, standPadGeo, matRubber);
          pad.position.set(px * L.cabW * 0.38, 0.0025 * S, pz * L.cabD * 0.36);
          spkGroup.add(pad);
        }
      }

      for (const px of [-1, 1]) {
        const strutX = px * L.cabW * 0.38;
        makeStrutBetween(
          `speaker_${sideTag}_stand_strut_f_${px > 0 ? 'a' : 'b'}`,
          [strutX, L.standBaseH, L.cabD * 0.32],
          [strutX, L.cabBaseY - 0.008 * S + L.cabD * 0.30 * Math.sin(-L.tiltRad), L.cabD * 0.30],
          0.009 * S, matStand, { embed: 0.012 * S, radialSeg: 8, parent: spkGroup }
        );
        makeStrutBetween(
          `speaker_${sideTag}_stand_strut_b_${px > 0 ? 'a' : 'b'}`,
          [strutX, L.standBaseH, -L.cabD * 0.30],
          [strutX, L.cabBaseY - 0.008 * S - L.cabD * 0.28 * Math.sin(-L.tiltRad), -L.cabD * 0.28],
          0.009 * S, matStand, { embed: 0.012 * S, radialSeg: 8, parent: spkGroup }
        );
        makeStrutBetween(
          `speaker_${sideTag}_stand_brace_${px > 0 ? 'a' : 'b'}`,
          [strutX, L.standBaseH + 0.006 * S, -L.cabD * 0.26],
          [strutX, L.cabBaseY - 0.010 * S + L.cabD * 0.26 * Math.sin(-L.tiltRad), L.cabD * 0.26],
          0.0065 * S, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: spkGroup }
        );
      }
    } else {
      for (const fx of [-1, 1]) {
        for (const fz of [-1, 1]) {
          const foot = makeMesh(`speaker_${sideTag}_foot_${fx > 0 ? 'a' : 'b'}_${fz > 0 ? 'f' : 'r'}`, footConeGeo, matMetal);
          foot.position.set(fx * (L.cabW * 0.36), 0, fz * (L.cabD * 0.36));
          spkGroup.add(foot);
        }
      }
    }

    const tiltGroup = makeGroup(`speaker_${sideTag}_cabinet_mount`);
    tiltGroup.position.set(0, L.cabBaseY, 0);
    tiltGroup.rotation.x = L.tiltRad;
    spkGroup.add(tiltGroup);

    if (hasIsolationStands) {
      const standTop = makeMesh(`speaker_${sideTag}_stand_top`, standTopGeo, matStand);
      standTop.position.set(0, -0.011 * S, 0);
      const standFoam = makeMesh(`speaker_${sideTag}_stand_foam`, standFoamGeo, matRubber);
      standFoam.position.set(0, -0.002 * S, 0);
      tiltGroup.add(standTop, standFoam);
    }

    // Main wood cabinet + recessed front baffle
    const cabMesh = markNamedPart(makeMesh(`speaker_${sideTag}_cabinet`, cabGeo, matWood));
    cabMesh.position.set(0, L.cabH * 0.5, 0);
    tiltGroup.add(cabMesh);

    const frontZ = L.cabD * 0.5;
    const baffleMesh = makeMesh(`speaker_${sideTag}_baffle`, baffleGeo, matBaffle);
    baffleMesh.position.set(0, L.cabH * 0.5, frontZ - 0.004 * S);
    tiltGroup.add(baffleMesh);

    // Lower 5.25" woofer driver
    const wooferY = L.cabH * 0.36;
    const wooferBezel = markNamedPart(makeMesh(`speaker_${sideTag}_woofer_bezel`, wooferBezelGeo, matMetal));
    wooferBezel.rotation.x = Math.PI * 0.5;
    wooferBezel.position.set(0, wooferY, frontZ + 0.004 * S);
    const wooferCone = makeMesh(`speaker_${sideTag}_woofer_cone`, wooferConeGeo, matCone);
    wooferCone.rotation.x = Math.PI * 0.5;
    wooferCone.position.set(0, wooferY, frontZ + 0.003 * S);
    const wooferSurround = makeMesh(`speaker_${sideTag}_woofer_surround`, wooferSurroundGeo, matRubber);
    wooferSurround.position.set(0, wooferY, frontZ + 0.006 * S);
    const phasePlug = makeMesh(`speaker_${sideTag}_phase_plug`, phasePlugGeo, matMetal);
    phasePlug.rotation.x = Math.PI * 0.5;
    phasePlug.position.set(0, wooferY, frontZ + 0.004 * S);
    tiltGroup.add(wooferBezel, wooferCone, wooferSurround, phasePlug);

    for (let bi = 0; bi < 4; bi++) {
      const ang = Math.PI * 0.25 + bi * Math.PI * 0.5;
      const bolt = makeMesh(`speaker_${sideTag}_wbolt_${bi + 1}`, boltGeo, matStand);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(ang) * L.rWoofer * 1.07, wooferY + Math.sin(ang) * L.rWoofer * 1.07, frontZ + 0.013 * S);
      tiltGroup.add(bolt);
    }

    // Upper 1" silk-dome tweeter + waveguide
    const tweeterY = L.cabH * 0.76;
    const tweeterWave = markNamedPart(makeMesh(`speaker_${sideTag}_tweeter_waveguide`, tweeterWaveguideGeo, matStand));
    tweeterWave.rotation.x = Math.PI * 0.5;
    tweeterWave.position.set(0, tweeterY, frontZ + 0.005 * S);
    const tweeterDome = makeMesh(`speaker_${sideTag}_tweeter_dome`, tweeterDomeGeo, matDome);
    tweeterDome.rotation.x = Math.PI * 0.5;
    tweeterDome.position.set(0, tweeterY, frontZ + 0.004 * S);
    tiltGroup.add(tweeterWave, tweeterDome);

    for (let bi = 0; bi < 4; bi++) {
      const ang = Math.PI * 0.25 + bi * Math.PI * 0.5;
      const bolt = makeMesh(`speaker_${sideTag}_tbolt_${bi + 1}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(Math.cos(ang) * L.rTweeter * 1.12, tweeterY + Math.sin(ang) * L.rTweeter * 1.12, frontZ + 0.012 * S);
      tiltGroup.add(bolt);
    }

    // Front lower badge / active controls
    if (grilleStyle === 'magnetic_grilles') {
      const grilleMesh = markNamedPart(makeMesh(`speaker_${sideTag}_grille`, grilleFrameGeo, matGrille));
      grilleMesh.position.set(0, L.cabH * 0.53, frontZ + 0.017 * S);
      tiltGroup.add(grilleMesh);

      for (const gx of [-1, 1]) {
        for (const gy of [-1, 1]) {
          const peg = makeMesh(`speaker_${sideTag}_gpeg_${gx > 0 ? 'a' : 'b'}_${gy > 0 ? 't' : 'b'}`, pegGeo, matMetal);
          peg.rotation.x = Math.PI * 0.5;
          peg.position.set(gx * L.cabW * 0.36, L.cabH * 0.53 + gy * L.cabH * 0.35, frontZ + 0.006 * S);
          tiltGroup.add(peg);
        }
      }

      const gBadge = makeMesh(`speaker_${sideTag}_grille_badge`, badgePlateGeo, matMetal);
      gBadge.position.set(0, L.cabH * 0.16, frontZ + 0.027 * S);
      tiltGroup.add(gBadge);
      mountSurfaceDecal(`speaker_${sideTag}_grille_logo`, gBadge, matBadgeDecal, [0.058 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tiltGroup
      });
    } else {
      const fBadge = makeMesh(`speaker_${sideTag}_front_badge`, badgePlateGeo, matMetal);
      fBadge.position.set(isActive ? -0.042 * S : 0, L.cabH * 0.095, frontZ + 0.009 * S);
      tiltGroup.add(fBadge);
      mountSurfaceDecal(`speaker_${sideTag}_front_logo`, fBadge, matBadgeDecal, [0.058 * S, 0.018 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tiltGroup
      });
    }

    // Asymmetric hero active-speaker telemetry strip, power LED, and rotary volume knob
    if (isActive) {
      const ledJewel = makeMesh('speaker_active_led', new THREE.SphereGeometry(0.0065 * S, 10, 8), matGlow, false);
      ledJewel.position.set(0.068 * S, L.cabH * 0.095, frontZ + 0.011 * S);
      tiltGroup.add(ledJewel);

      const vuBezel = makeMesh('speaker_active_vu_bezel', makeRoundedBox(0.062 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5), matStand);
      vuBezel.position.set(0.022 * S, L.cabH * 0.095, frontZ + 0.009 * S);
      tiltGroup.add(vuBezel);
      mountSurfaceDecal('speaker_active_vu_face', vuBezel, matVuDecal, [0.054 * S, 0.017 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tiltGroup
      });

      const knobPivot = markNamedPart(mountPivotAtLocal('volume_knob_pivot', tiltGroup, [L.cabW * 0.5 + 0.006 * S, L.cabH * 0.22, L.cabD * 0.24], {
        role: 'volume_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-140, 140] }
      }));
      const knobBody = makeMesh('speaker_volume_knob', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rKnob * 1.15, -0.008 * S], [L.rKnob * 1.15, 0.004 * S],
        [L.rKnob, 0.005 * S], [L.rKnob, 0.018 * S], [L.rKnob * 0.88, 0.020 * S], [0, 0.020 * S]
      ], 18)), matMetal);
      knobBody.rotation.z = -Math.PI * 0.5;
      const knobNotch = makeMesh('speaker_volume_notch', makeRoundedBox(0.006 * S, 0.004 * S, 0.009 * S, 0.001 * S, 1, 2.4), matGlow, false);
      knobNotch.position.set(0.020 * S, 0.006 * S, 0);
      knobPivot.add(knobBody, knobNotch);
    }

    // Back-3/4 detail: flared rear bass-reflex port + recessed terminal/amp plate + binding posts
    const backZ = -L.cabD * 0.5;
    const portMesh = markNamedPart(makeMesh(`speaker_${sideTag}_rear_port`, portFlangeGeo, matRubber));
    portMesh.rotation.x = -Math.PI * 0.5;
    portMesh.position.set(0, L.cabH * 0.74, backZ - 0.003 * S);
    tiltGroup.add(portMesh);

    const rearPlate = makeMesh(`speaker_${sideTag}_rear_plate`, rearPlateGeo, matStand);
    rearPlate.position.set(0, L.cabH * 0.30, backZ + 0.004 * S);
    tiltGroup.add(rearPlate);

    if (isActive) {
      for (let fi = 0; fi < 4; fi++) {
        const fx = (-0.042 + fi * 0.028) * S;
        const fin = makeMesh(`speaker_amp_fin_${fi + 1}`, makeRoundedBox(0.007 * S, L.cabH * 0.16, 0.016 * S, 0.002 * S, 1, 2.4), matStand);
        fin.position.set(fx, L.cabH * 0.40, backZ - 0.006 * S);
        tiltGroup.add(fin);
      }
    } else {
      mountSurfaceDecal('speaker_passive_spec_decal', rearPlate, matRearSpecDecal, [L.cabW * 0.46, L.cabH * 0.16], {
        face: '-z', offsetUV: [0, 0.036 * S], surfaceOffset: 0.0045 * S, parent: tiltGroup
      });
    }

    // Gold binding posts (+ red / - black)
    for (const [pi, px] of [-0.026 * S, 0.026 * S].entries()) {
      const pBarrel = makeMesh(`speaker_${sideTag}_post_${pi + 1}`, postBarrelGeo, matMetal);
      pBarrel.rotation.x = -Math.PI * 0.5;
      pBarrel.position.set(px, L.cabH * 0.22, backZ - 0.010 * S);
      const pCollar = makeMesh(`speaker_${sideTag}_post_collar_${pi + 1}`, postCollarGeo, pi === 0 ? matPostRed : matPostBlk);
      pCollar.position.set(px, L.cabH * 0.22, backZ - 0.012 * S);
      tiltGroup.add(pBarrel, pCollar);
    }

    // Exact world-space rear binding-post anchor for braided interconnect cable
    const localY = L.cabH * 0.22;
    const localZ = backZ - 0.012 * S;
    const ty = localY * Math.cos(L.tiltRad) - localZ * Math.sin(L.tiltRad);
    const tz = localY * Math.sin(L.tiltRad) + localZ * Math.cos(L.tiltRad);
    const anchorY = L.cabBaseY + ty;
    const anchorX = sx * L.halfSpan + tz * Math.sin(yawRad);
    const anchorZ = tz * Math.cos(yawRad);
    cableAnchors[idx] = [anchorX, anchorY, anchorZ];

    // Stackable top socket + per-speaker box collider
    addSocket(`top_stack_${sideTag}`, tiltGroup, [0, L.cabH, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
    addAutoCollider(spkGroup, {
      name: `col_speaker_${sideTag}`, type: 'box', parentNode: animGroup, layer: 'prop'
    });
  }

  // Braided audio interconnect cable physically linking left and right rear terminals
  const [pL, pR] = cableAnchors;
  const cablePts = [
    [pL[0], pL[1], pL[2] + 0.015 * S],
    [pL[0], pL[1] - 0.020 * S, pL[2] - 0.045 * S],
    [pL[0] * 0.48, 0.016 * S, Math.min(pL[2], pR[2]) - 0.085 * S],
    [0, 0.012 * S, Math.min(pL[2], pR[2]) - 0.095 * S],
    [pR[0] * 0.48, 0.016 * S, Math.min(pL[2], pR[2]) - 0.085 * S],
    [pR[0], pR[1] - 0.020 * S, pR[2] - 0.045 * S],
    [pR[0], pR[1], pR[2] + 0.015 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 20, 8, { profile: 'round' });
  const cableMesh = markNamedPart(makeMesh('speaker_interconnect_cable', cableGeo, matGrille));
  animGroup.add(cableMesh);

  // Dispose temporary shared geometries
  cabGeo.dispose(); baffleGeo.dispose();
  wooferBezelGeo.dispose(); wooferConeGeo.dispose(); wooferSurroundGeo.dispose(); phasePlugGeo.dispose();
  tweeterWaveguideGeo.dispose(); tweeterDomeGeo.dispose(); boltGeo.dispose();
  portFlangeGeo.dispose(); rearPlateGeo.dispose(); footConeGeo.dispose();
  postBarrelGeo.dispose(); postCollarGeo.dispose(); grilleFrameGeo.dispose();
  badgePlateGeo.dispose(); pegGeo.dispose();
  standBaseGeo.dispose(); standTopGeo.dispose(); standFoamGeo.dispose(); standPadGeo.dispose();
  cableGeo.dispose();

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