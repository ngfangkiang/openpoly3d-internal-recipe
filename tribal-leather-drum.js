// Asset: tribal_leather_drum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted hourglass tribal leather drum with tension lacing, painted hide motif,
// interchangeable stand silhouettes, rune inlays, and optional crossed mallets & feather charms.

export const meta = {
  id: 'tribal_leather_drum',
  name: 'Tribal Leather Drum',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'playable_percussion', 'camp_gathering_prop', 'customizable_colorway'],
  sceneTags: ['tribal', 'drum', 'leather', 'percussion', 'camp', 'prop', 'music', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the stretched leather drumhead for impact VFX or small ritual offerings',
    slot_1: 'Side percussion anchor for mallets, drumsticks, or resonance status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_ochre',
      options: ['savanna_ochre', 'obsidian_ritual', 'crimson_war']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    standStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod_cradle',
      options: ['tripod_cradle', 'carved_pedestal', 'floor_footed']
    },
    hasDrumsticksAndCharms: {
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
      label: 'Savanna Camp Djembe',
      values: {
        colorway: 'savanna_ochre',
        accentColor: '',
        drumHeight: 0.78,
        standStyle: 'tripod_cradle',
        hasDrumsticksAndCharms: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Floor Drum',
      values: {
        colorway: 'obsidian_ritual',
        accentColor: '',
        drumHeight: 0.56,
        standStyle: 'floor_footed',
        hasDrumsticksAndCharms: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand War Pedestal Drum',
      values: {
        colorway: 'crimson_war',
        accentColor: '',
        drumHeight: 1.04,
        standStyle: 'carved_pedestal',
        hasDrumsticksAndCharms: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Ember Ritual Night Drum',
      values: {
        colorway: 'obsidian_ritual',
        accentColor: '#FF9E2C',
        drumHeight: 0.84,
        standStyle: 'tripod_cradle',
        hasDrumsticksAndCharms: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Ceremonial Pedestal Drum',
      values: {
        colorway: 'crimson_war',
        accentColor: '#00E5FF',
        drumHeight: 0.68,
        standStyle: 'carved_pedestal',
        hasDrumsticksAndCharms: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'tribal_campfire_pit',
    'carved_totem_lantern',
    'woven_camp_rug',
    'rawhide_instrument_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeFeatherGeo,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_ochre', 'obsidian_ritual', 'crimson_war'], 'savanna_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.56, 1.04, 0.78);
  const standStyle = pick(options.standStyle, ['tripod_cradle', 'carved_pedestal', 'floor_footed'], 'tripod_cradle');
  const hasDrumsticksAndCharms = options.hasDrumsticksAndCharms !== undefined ? Boolean(options.hasDrumsticksAndCharms) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, standStyle, hasDrumsticksAndCharms, nightMode, scale: scaleVal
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
    savanna_ochre: {
      wood: '#8F5A34',
      darkWood: '#4E311D',
      hide: '#DFC092',
      rope: '#B89566',
      brass: '#D4A24C',
      bone: '#EFE4CE',
      feather: '#C94B3B',
      paintA: '#5A2D18',
      paintB: '#C94B3B',
      glow: '#FF9E2C'
    },
    obsidian_ritual: {
      wood: '#4A3C35',
      darkWood: '#292322',
      hide: '#CDB89D',
      rope: '#7D6A56',
      brass: '#C49A52',
      bone: '#E6DEC8',
      feather: '#2F6FD6',
      paintA: '#241E1C',
      paintB: '#00B8D4',
      glow: '#00E5FF'
    },
    crimson_war: {
      wood: '#6E3526',
      darkWood: '#3B1E18',
      hide: '#D9B68C',
      rope: '#A88254',
      brass: '#E0AE48',
      bone: '#F2E8D5',
      feather: '#B52B3A',
      paintA: '#3A1510',
      paintB: '#B52B3A',
      glow: '#FF5E3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.savanna_ochre;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = drumHeight * S;
  const baseLift = standStyle === 'tripod_cradle'
    ? 0.14 * S
    : (standStyle === 'carved_pedestal' ? 0.12 * S : 0.042 * S);
  const bodyH = totalH - baseLift - 0.032 * S;
  const rTop = Math.min(0.27 * S, totalH * 0.31);
  const rBelly = rTop * 1.07;
  const rWaist = rTop * 0.62;
  const rBot = rTop * 0.78;
  const rHead = rTop * 1.045;
  const headRimH = 0.055 * S;
  const bodyBotY = baseLift;
  const waistY = bodyBotY + bodyH * 0.40;
  const bellyY = bodyBotY + bodyH * 0.72;
  const bodyTopY = bodyBotY + bodyH;
  const headTopY = bodyTopY + 0.026 * S;
  const rCord = 0.0085 * S;
  const rStud = 0.011 * S;
  const rLeg = 0.026 * S;
  const rShaft = 0.011 * S;
  const rMalletHead = 0.032 * S;

  const L = strictLayout({
    S,
    totalH,
    baseLift,
    bodyH,
    rTop,
    rBelly,
    rWaist,
    rBot,
    rHead,
    headRimH,
    bodyBotY,
    waistY,
    bellyY,
    bodyTopY,
    headTopY,
    rCord,
    rStud,
    rLeg,
    rShaft,
    rMalletHead
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_drum_dark_wood', 'secondary_trim', {
    color: pal.darkWood,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide,
    roughness: 0.66,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBone = makeMat('mat_drum_bone', 'stone_mineral', {
    color: pal.bone,
    roughness: 0.44,
    metalness: 0.03,
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matFeather = makeMat('mat_drum_feather', 'cloth_accent', {
    color: pal.feather,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRuneGlow = makeMat('mat_drum_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_ochre;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_dark_wood) matByName.mat_drum_dark_wood.color.set(p.darkWood);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_bone) matByName.mat_drum_bone.color.set(p.bone);
    if (matByName.mat_drum_feather) matByName.mat_drum_feather.color.set(p.feather);
    if (matByName.mat_drum_rune_glow) {
      matByName.mat_drum_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drum_rune_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_drum_rune_glow, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Primary Sculpted Hourglass Drum Shell (watertight lathe)
  const shellPts = [
    [0, 0],
    [L.rBot * 0.88, 0],
    [L.rBot, 0.025 * L.bodyH],
    [L.rBot * 0.96, 0.11 * L.bodyH],
    [L.rWaist * 1.12, 0.26 * L.bodyH],
    [L.rWaist, 0.40 * L.bodyH],
    [L.rWaist * 1.08, 0.50 * L.bodyH],
    [L.rBelly * 0.94, 0.62 * L.bodyH],
    [L.rBelly, 0.74 * L.bodyH],
    [L.rBelly * 0.985, 0.88 * L.bodyH],
    [L.rTop, L.bodyH],
    [0, L.bodyH]
  ];
  const shellGeo = makeLatheProfile(shellPts, radialSeg, null, 38);
  const shellMesh = markNamedPart(makeMesh('drum_wood_shell', shellGeo, matWood));
  shellMesh.position.set(0, L.bodyBotY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  // Carved lower foot-ring molding on shell
  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 1.06, 0],
    [L.rBot * 1.09, 0.016 * S],
    [L.rBot * 1.06, 0.036 * S],
    [L.rBot * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], radialSeg, null, 35);
  const baseRing = markNamedPart(makeMesh('drum_lower_trim_ring', baseRingGeo, matDarkWood));
  baseRing.position.set(0, L.bodyBotY - 0.008 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Carved waist collar ring
  const waistCollarGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rWaist * 1.11, -0.024 * S],
    [L.rWaist * 1.17, -0.008 * S],
    [L.rWaist * 1.17, 0.012 * S],
    [L.rWaist * 1.11, 0.026 * S],
    [0, 0.026 * S]
  ], radialSeg, null, 35);
  const waistCollar = markNamedPart(makeMesh('drum_waist_collar', waistCollarGeo, matDarkWood));
  waistCollar.position.set(0, L.waistY, 0);
  animGroup.add(waistCollar);
  waistCollarGeo.dispose();

  // 2. Stretched Rawhide Drumhead & Folded Leather Rim Apron (watertight)
  const headPts = [
    [0, -L.headRimH],
    [L.rHead * 0.96, -L.headRimH],
    [L.rHead * 1.02, -L.headRimH * 0.45],
    [L.rHead * 1.03, 0.0],
    [L.rHead * 0.99, 0.018 * S],
    [L.rHead * 0.88, 0.024 * S],
    [L.rHead * 0.45, 0.026 * S],
    [0, 0.026 * S]
  ];
  const headGeo = makeLatheProfile(headPts, radialSeg, null, 35);
  const headMesh = markNamedPart(makeMesh('drum_leather_head', headGeo, matHide));
  headMesh.position.set(0, L.bodyTopY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Hand-painted circular tribal sun-spiral & chevron decal on drumhead
  const matHeadDecal = makeCanvasDecal('mat_drum_head_motif', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.47;

    ctx2d.clearRect(0, 0, w, h);

    // Subtle tanned hide vignette
    const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
    grad.addColorStop(0, 'rgba(245, 224, 185, 0.16)');
    grad.addColorStop(0.75, 'rgba(130, 74, 34, 0.10)');
    grad.addColorStop(1, 'rgba(80, 40, 18, 0.42)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer double ring
    ctx2d.strokeStyle = pal.paintA;
    ctx2d.lineWidth = w * 0.024;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.paintB;
    ctx2d.lineWidth = w * 0.014;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    // 12 Tribal zigzag chevrons around perimeter
    const teeth = 12;
    ctx2d.fillStyle = pal.paintA;
    for (let i = 0; i < teeth; i++) {
      const a0 = (i / teeth) * Math.PI * 2;
      const aMid = ((i + 0.5) / teeth) * Math.PI * 2;
      const a1 = ((i + 1) / teeth) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.77, cy + Math.sin(a0) * rMax * 0.77);
      ctx2d.lineTo(cx + Math.cos(aMid) * rMax * 0.56, cy + Math.sin(aMid) * rMax * 0.56);
      ctx2d.lineTo(cx + Math.cos(a1) * rMax * 0.77, cy + Math.sin(a1) * rMax * 0.77);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Inner painted ring & 8-ray tribal sun motif
    ctx2d.strokeStyle = pal.paintB;
    ctx2d.lineWidth = w * 0.02;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.paintA;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const px = cx + Math.cos(a) * rMax * 0.30;
      const py = cy + Math.sin(a) * rMax * 0.30;
      ctx2d.beginPath();
      ctx2d.arc(px, py, w * 0.022, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.paintB;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F8ECD4';
    ctx2d.lineWidth = w * 0.015;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.08, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.70,
    metalness: 0.02
  });

  const decalDiam = L.rHead * 1.72;
  mountSurfaceDecal('drum_head_tribal_decal', headMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Upper & Lower Tension Rope Hoops + Zig-Zag Lacing Cords + Brass Rim Studs
  const upperHoopY = L.bodyTopY - L.headRimH * 0.68;
  const upperHoopR = L.rHead * 1.035;
  const lowerHoopY = L.waistY + 0.022 * S;
  const lowerHoopR = L.rWaist * 1.18;

  const upperHoopGeo = new THREE.TorusGeometry(upperHoopR, 0.015 * S, 8, radialSeg);
  const upperHoop = markNamedPart(makeMesh('drum_upper_rope_hoop', upperHoopGeo, matRope));
  upperHoop.rotation.x = Math.PI / 2;
  upperHoop.position.set(0, upperHoopY, 0);
  animGroup.add(upperHoop);
  upperHoopGeo.dispose();

  const lowerHoopGeo = new THREE.TorusGeometry(lowerHoopR, 0.014 * S, 8, radialSeg);
  const lowerHoop = markNamedPart(makeMesh('drum_lower_rope_hoop', lowerHoopGeo, matRope));
  lowerHoop.rotation.x = Math.PI / 2;
  lowerHoop.position.set(0, lowerHoopY, 0);
  animGroup.add(lowerHoop);
  lowerHoopGeo.dispose();

  const cordPairs = 10;
  for (let i = 0; i < cordPairs; i++) {
    const angA = (i / cordPairs) * Math.PI * 2;
    const angMid = ((i + 0.5) / cordPairs) * Math.PI * 2;
    const angB = ((i + 1) / cordPairs) * Math.PI * 2;

    const pTopA = [Math.cos(angA) * upperHoopR, upperHoopY, Math.sin(angA) * upperHoopR];
    const pBotMid = [Math.cos(angMid) * lowerHoopR, lowerHoopY, Math.sin(angMid) * lowerHoopR];
    const pTopB = [Math.cos(angB) * upperHoopR, upperHoopY, Math.sin(angB) * upperHoopR];

    makeStrutBetween(`drum_lacing_a_${i + 1}`, pTopA, pBotMid, L.rCord, matRope, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`drum_lacing_b_${i + 1}`, pBotMid, pTopB, L.rCord, matRope, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });
  }

  // Hammered brass rim studs + carved bone tuning toggles around the drum
  const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
  const studCount = 12;
  const studY = L.bodyTopY - L.headRimH * 0.22;
  for (let i = 0; i < studCount; i++) {
    const a = (i / studCount) * Math.PI * 2;
    const stud = makeMesh(`drum_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * (L.rHead * 1.022), studY, Math.sin(a) * (L.rHead * 1.022));
    animGroup.add(stud);
  }
  studGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.5, 0.82));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const peg = makeMesh(`drum_tuning_wedge_${i + 1}`, pegGeo, matBone);
    peg.position.set(Math.cos(a) * (lowerHoopR + 0.008 * S), lowerHoopY - 0.006 * S, Math.sin(a) * (lowerHoopR + 0.008 * S));
    peg.rotation.set((rand() - 0.5) * 0.08, -a, 0.14);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // 4. Four Cardinal Tribal Spirit Rune Medallions (front/back/sides for 4-view polish & nightMode)
  const runeFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.044 * S], [0.032 * S, 0], [0, -0.044 * S], [-0.032 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const runeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const runeY = L.bellyY - 0.02 * S;
  const runeR = L.rBelly * 0.99;

  for (const [idx, ang] of [[1, 0], [2, Math.PI / 2], [3, Math.PI], [4, -Math.PI / 2]]) {
    const frame = makeMesh(`drum_rune_frame_${idx}`, runeFrameGeo, matBrass);
    frame.position.set(Math.sin(ang) * runeR, runeY, Math.cos(ang) * runeR);
    frame.rotation.y = ang;
    animGroup.add(frame);

    const core = makeMesh(`drum_rune_core_${idx}`, runeCoreGeo, matRuneGlow, false);
    core.position.set(Math.sin(ang) * (runeR + 0.014 * S), runeY, Math.cos(ang) * (runeR + 0.014 * S));
    core.rotation.set(0, ang, 0);
    core.scale.set(0.75, 1.35, 0.55);
    animGroup.add(core);
  }
  runeFrameGeo.dispose();
  runeCoreGeo.dispose();

  // 5. Structural Stand Silhouette Variants (tripod_cradle | carved_pedestal | floor_footed)
  if (standStyle === 'tripod_cradle') {
    const cradleRingY = L.waistY - 0.045 * S;
    const cradleRingR = L.rWaist * 1.24;
    const cradleRingGeo = new THREE.TorusGeometry(cradleRingR, 0.022 * S, 8, radialSeg);
    const cradleRing = markNamedPart(makeMesh('drum_tripod_cradle_ring', cradleRingGeo, matDarkWood));
    cradleRing.rotation.x = Math.PI / 2;
    cradleRing.position.set(0, cradleRingY, 0);
    animGroup.add(cradleRing);
    cradleRingGeo.dispose();

    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.072 * S, 0.008 * S, 1, 2.4));
    const braceR = L.rBot * 1.46;
    const legTopY = L.bellyY - 0.06 * S;
    const legTopR = L.rBelly * 1.02;

    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const footX = Math.cos(a) * braceR;
      const footZ = Math.sin(a) * braceR;
      const midX = Math.cos(a) * cradleRingR;
      const midZ = Math.sin(a) * cradleRingR;
      const topX = Math.cos(a) * legTopR;
      const topZ = Math.sin(a) * legTopR;

      const legGeo = makeTaperedTube(
        [[footX, 0.014 * S, footZ], [midX, cradleRingY, midZ], [topX, legTopY, topZ]],
        [L.rLeg * 1.05, L.rLeg, L.rLeg * 0.78],
        12, 8, { capEnds: true }
      );
      const legMesh = markNamedPart(makeMesh(`drum_tripod_leg_${i + 1}`, legGeo, matDarkWood));
      animGroup.add(legMesh);
      legGeo.dispose();

      // Ground-planted flat carved foot pad at y = 0
      const footPad = makeMesh(`drum_tripod_foot_${i + 1}`, footPadGeo, matBrass);
      footPad.position.set(footX, 0.013 * S, footZ);
      footPad.rotation.y = -a;
      animGroup.add(footPad);

      // Rawhide lash wrap binding leg to cradle ring
      const lashGeo = new THREE.TorusGeometry(L.rLeg * 1.28, 0.011 * S, 6, 12);
      const lash = makeMesh(`drum_tripod_lash_${i + 1}`, lashGeo, matRope);
      lash.position.set(midX, cradleRingY, midZ);
      lash.rotation.set(Math.PI / 2, 0, -a);
      animGroup.add(lash);
      lashGeo.dispose();

      // Lower horizontal cross-strut to next leg
      const aNext = ((i + 1) / 3) * Math.PI * 2 + Math.PI / 6;
      const strutY = L.bodyBotY * 0.85;
      const sR = L.rBot * 1.22;
      makeStrutBetween(
        `drum_tripod_brace_${i + 1}`,
        [Math.cos(a) * sR, strutY, Math.sin(a) * sR],
        [Math.cos(aNext) * sR, strutY, Math.sin(aNext) * sR],
        0.014 * S,
        matWood,
        { embed: 0.012 * S, radialSeg: 7, parent: animGroup }
      );
    }
    footPadGeo.dispose();
  } else if (standStyle === 'carved_pedestal') {
    const pedGeo = makeLatheProfile([
      [0, 0],
      [L.rBot * 1.48, 0],
      [L.rBot * 1.45, 0.036 * S],
      [L.rBot * 1.26, 0.056 * S],
      [L.rBot * 1.18, L.baseLift * 0.82],
      [L.rBot * 1.06, L.baseLift + 0.020 * S],
      [0, L.baseLift + 0.020 * S]
    ], 8, null, 28);
    const pedMesh = markNamedPart(makeMesh('drum_carved_pedestal', pedGeo, matDarkWood));
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.09 * S, 0], [0.055 * S, L.baseLift + 0.08 * S], [0, L.baseLift + 0.11 * S]],
      0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const fin = makeMesh(`drum_pedestal_fin_${i + 1}`, finGeo, matBrass);
      fin.position.set(Math.cos(a) * (L.rBot * 0.92), 0.012 * S, Math.sin(a) * (L.rBot * 0.92));
      fin.rotation.y = -a;
      animGroup.add(fin);
    }
    finGeo.dispose();
  } else {
    const stubFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseLift + 0.016 * S, 0.068 * S, 0.012 * S, 1, 2.4, 0.88));
    const capGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.012 * S, 8);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const fx = Math.cos(a) * (L.rBot * 0.84);
      const fz = Math.sin(a) * (L.rBot * 0.84);
      const foot = makeMesh(`drum_stub_foot_${i + 1}`, stubFootGeo, matDarkWood);
      foot.position.set(fx, (L.baseLift + 0.016 * S) * 0.5, fz);
      foot.rotation.y = -a;
      animGroup.add(foot);

      const cap = makeMesh(`drum_foot_cap_${i + 1}`, capGeo, matBrass);
      cap.position.set(fx, 0.006 * S, fz);
      animGroup.add(cap);
    }
    stubFootGeo.dispose();
    capGeo.dispose();
  }

  // 6. Optional Crossed Leather-Wrapped Mallets & Asymmetric Feather Talisman Charms
  if (hasDrumsticksAndCharms) {
    // Asymmetric side rawhide carry handle on +X flank
    const handlePts = [
      [L.rBelly * 0.95, L.bellyY + 0.04 * S, 0.055 * S],
      [L.rBelly * 1.18, L.bellyY + 0.01 * S, 0.065 * S],
      [L.rBelly * 1.18, L.bellyY - 0.06 * S, -0.065 * S],
      [L.rBelly * 0.95, L.bellyY - 0.04 * S, -0.055 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8, { capEnds: true });
    const carryHandle = markNamedPart(makeMesh('drum_side_carry_handle', handleGeo, matRope));
    animGroup.add(carryHandle);
    handleGeo.dispose();

    // Hanging bone ring + feather talisman cluster on +X/+Z flank
    const charmAnchor = [L.rHead * 1.03, upperHoopY - 0.01 * S, 0.06 * S];
    const charmRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
    const charmRing = markNamedPart(makeMesh('drum_talisman_ring', charmRingGeo, matBone));
    charmRing.position.set(charmAnchor[0] + 0.014 * S, charmAnchor[1] - 0.018 * S, charmAnchor[2]);
    charmRing.rotation.y = Math.PI / 3;
    animGroup.add(charmRing);
    charmRingGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const emberBead = makeMesh('drum_talisman_ember_bead', beadGeo, matRuneGlow, false);
    emberBead.position.set(charmAnchor[0] + 0.018 * S, charmAnchor[1] - 0.046 * S, charmAnchor[2] + 0.004 * S);
    animGroup.add(emberBead);
    beadGeo.dispose();

    for (const [fIdx, fLen, fYaw, fRoll] of [[1, 0.145 * S, 0.35, 0.18], [2, 0.115 * S, -0.25, -0.22]]) {
      const fGeo = makeFeatherGeo(fLen, 0.032 * S, 0.007 * S, {
        segL: 5, ringPts: 6, droop: 0.018 * S, side: fIdx === 1 ? 'l' : 'r', style: 'avian_organic'
      });
      const feather = makeMesh(`drum_talisman_feather_${fIdx}`, fGeo, fIdx === 1 ? matFeather : matBone);
      feather.position.set(charmAnchor[0] + 0.018 * S, charmAnchor[1] - 0.056 * S, charmAnchor[2] + (fIdx === 1 ? 0.012 * S : -0.010 * S));
      feather.rotation.set(Math.PI * 0.48, fYaw, fRoll);
      animGroup.add(feather);
      fGeo.dispose();
    }

    // Two crossed leather-wrapped drumsticks resting cleanly on the drumhead rim
    const stickLen = L.rHead * 1.95;
    const malletConfigs = [
      { id: 1, yOff: L.headTopY + L.rShaft * 0.95, yaw: 0.42, zShift: -L.rHead * 0.38 },
      { id: 2, yOff: L.headTopY + L.rShaft * 2.85, yaw: -0.48, zShift: -L.rHead * 0.32 }
    ];
    for (const cfg of malletConfigs) {
      const c = Math.cos(cfg.yaw);
      const s = Math.sin(cfg.yaw);
      const halfL = stickLen * 0.5;
      const pStart = [-c * halfL, cfg.yOff, cfg.zShift - s * halfL];
      const pEnd = [c * halfL, cfg.yOff + 0.008 * S, cfg.zShift + s * halfL];

      const shaftGeo = makeTaperedTube([pStart, pEnd], [L.rShaft * 1.05, L.rShaft * 0.85], 10, 8, { capEnds: true });
      const shaft = markNamedPart(makeMesh(`drum_mallet_shaft_${cfg.id}`, shaftGeo, matWood));
      animGroup.add(shaft);
      shaftGeo.dispose();

      // Leather grip wrap near handle end
      const gripA = [pStart[0] + c * stickLen * 0.08, pStart[1], pStart[2] + s * stickLen * 0.08];
      const gripB = [pStart[0] + c * stickLen * 0.28, pStart[1] + 0.002 * S, pStart[2] + s * stickLen * 0.28];
      makeStrutBetween(`drum_mallet_grip_${cfg.id}`, gripA, gripB, L.rShaft * 1.28, matRope, {
        embed: 0.002 * S, radialSeg: 8, parent: animGroup
      });

      // Padded rawhide mallet head
      const headBlobGeo = makeSmoothBlob(L.rMalletHead, {
        wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.0, seed: 11 + cfg.id
      });
      const malletHead = markNamedPart(makeMesh(`drum_mallet_head_${cfg.id}`, headBlobGeo, matHide));
      malletHead.position.set(pEnd[0], pEnd[1] + L.rMalletHead * 0.28, pEnd[2]);
      malletHead.rotation.y = -cfg.yaw;
      animGroup.add(malletHead);
      headBlobGeo.dispose();
    }
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.headTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rHead * 1.08, L.bellyY, 0], [0, Math.PI / 2, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_drum_body',
    type: 'capsule',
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