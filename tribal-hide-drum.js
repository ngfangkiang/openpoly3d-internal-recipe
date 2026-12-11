// Asset: tribal_hide_drum | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted tribal rawhide drum with crisscross tension lacing, carved waist totems, and holstered mallets.

export const meta = {
  id: 'tribal_hide_drum',
  name: 'Tribal Hide Drum',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_instrument', 'camp_gathering', 'customizable_colorway'],
  sceneTags: ['tribal', 'drum', 'camp', 'percussion', 'hide', 'wood', 'ritual', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the taut rawhide drumhead for placing small camp props or drumsticks',
    slot_1: 'Strike impact VFX anchor directly above the center of the drumhead'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'savanna_ochre',
      options: ['savanna_ochre', 'forest_cedar', 'obsidian_ritual']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    lacingCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasMalletsAndTalisman: {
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
      label: 'Savanna Ochre Drum',
      values: {
        colorway: 'savanna_ochre',
        accentColor: '',
        drumHeight: 0.72,
        lacingCount: 8,
        hasMalletsAndTalisman: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Hand Djembe',
      values: {
        colorway: 'forest_cedar',
        accentColor: '',
        drumHeight: 0.55,
        lacingCount: 6,
        hasMalletsAndTalisman: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Ceremonial War Drum',
      values: {
        colorway: 'savanna_ochre',
        accentColor: '#FF9E2C',
        drumHeight: 0.95,
        lacingCount: 12,
        hasMalletsAndTalisman: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Ember Ritual Night Drum',
      values: {
        colorway: 'obsidian_ritual',
        accentColor: '#00E5FF',
        drumHeight: 0.78,
        lacingCount: 10,
        hasMalletsAndTalisman: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall Stripped Cedar Drum',
      values: {
        colorway: 'forest_cedar',
        accentColor: '#FF3B6B',
        drumHeight: 0.85,
        lacingCount: 8,
        hasMalletsAndTalisman: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'campfire_stone_ring',
    'carved_totem_lantern',
    'wooden_camp_stool',
    'woven_tribal_rug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeFeatherGeo, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['savanna_ochre', 'forest_cedar', 'obsidian_ritual'], 'savanna_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.55, 0.95, 0.72);
  const lacingCount = clampInt(options.lacingCount, 6, 12, 8);
  const hasMalletsAndTalisman = options.hasMalletsAndTalisman !== undefined ? Boolean(options.hasMalletsAndTalisman) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumHeight, lacingCount, hasMalletsAndTalisman, nightMode, scale: scaleVal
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
      wood: '#8F5832',
      woodDark: '#5B351D',
      hide: '#E5CFA7',
      leather: '#6A3D22',
      rope: '#C8A56E',
      bone: '#EFE5CE',
      brass: '#D4A24C',
      featherA: '#C93B4B',
      featherB: '#E29834',
      ember: '#FF9E2C'
    },
    forest_cedar: {
      wood: '#7A4C2E',
      woodDark: '#472B19',
      hide: '#DDD0B4',
      leather: '#533522',
      rope: '#B59E76',
      bone: '#E6DFCE',
      brass: '#C49A4A',
      featherA: '#3B8C5A',
      featherB: '#D4A24C',
      ember: '#FF8A3D'
    },
    obsidian_ritual: {
      wood: '#3E383C',
      woodDark: '#262328',
      hide: '#C8B89E',
      leather: '#452E24',
      rope: '#8D7C68',
      bone: '#DDD5C5',
      brass: '#B89452',
      featherA: '#7A3B8C',
      featherB: '#C93B4B',
      ember: '#00E5FF'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.savanna_ochre;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const H = drumHeight * S;
  const footH = 0.048 * S;
  const bodyBaseY = footH * 0.72;
  const bodyTopY = H - 0.022 * S;
  const headTopY = H + 0.012 * S;
  const rBase = 0.175 * S;
  const rWaist = 0.148 * S;
  const rBelly = 0.242 * S;
  const rTop = 0.228 * S;
  const yWaist = bodyBaseY + (bodyTopY - bodyBaseY) * 0.26;
  const yBelly = bodyBaseY + (bodyTopY - bodyBaseY) * 0.64;
  const yUpperHoop = bodyTopY - 0.045 * S;
  const yLowerHoop = bodyBaseY + (bodyTopY - bodyBaseY) * 0.34;
  const rUpperHoop = rTop + 0.014 * S;
  const rLowerHoop = rWaist + 0.042 * S;
  const rLace = 0.0085 * S;
  const rStick = 0.012 * S;
  const rMallet = 0.032 * S;

  const L = strictLayout({
    S,
    H,
    footH,
    bodyBaseY,
    bodyTopY,
    headTopY,
    rBase,
    rWaist,
    rBelly,
    rTop,
    yWaist,
    yBelly,
    yUpperHoop,
    yLowerHoop,
    rUpperHoop,
    rLowerHoop,
    rLace,
    rStick,
    rMallet,
    lacingCount,
    hasMalletsAndTalisman
  });

  const matWood = makeMat('mat_drum_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_drum_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'bark',
    weathering: roleProfile.weatheringPreset
  });
  const matHide = makeMat('mat_drum_hide', 'organic_skin', {
    color: pal.hide,
    roughness: 0.66,
    metalness: 0.02,
    microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matLeather = makeMat('mat_drum_leather', 'secondary_trim', {
    color: pal.leather,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matRope = makeMat('mat_drum_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matBone = makeMat('mat_drum_bone', 'stone_mineral', {
    color: pal.bone,
    roughness: 0.54,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFeatherA = makeMat('mat_drum_feather_a', 'cloth_accent', {
    color: pal.featherA,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matFeatherB = makeMat('mat_drum_feather_b', 'cloth_accent', {
    color: pal.featherB,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_drum_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matHeadDecal = makeCanvasDecal('mat_drum_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hide;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer burnt-ochre ring
    ctx2d.strokeStyle = pal.woodDark;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    // Tribal zigzag chevron ring
    const chevrons = 16;
    ctx2d.strokeStyle = pal.leather;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    for (let i = 0; i <= chevrons * 2; i++) {
      const ang = (i / (chevrons * 2)) * Math.PI * 2;
      const rad = i % 2 === 0 ? rMax * 0.78 : rMax * 0.65;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();

    // Cardinal sun rays
    ctx2d.fillStyle = pal.featherA;
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const rIn = rMax * 0.34;
      const rOut = rMax * 0.57;
      const spread = 0.16;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang - spread) * rIn, cy + Math.sin(ang - spread) * rIn);
      ctx2d.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx2d.lineTo(cx + Math.cos(ang + spread) * rIn, cy + Math.sin(ang + spread) * rIn);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Center spirit-sun ring
    ctx2d.strokeStyle = emberHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.woodDark;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.bone;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.68,
    metalness: 0.02,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.savanna_ochre;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_drum_wood) matByName.mat_drum_wood.color.set(p.wood);
    if (matByName.mat_drum_wood_dark) matByName.mat_drum_wood_dark.color.set(p.woodDark);
    if (matByName.mat_drum_hide) matByName.mat_drum_hide.color.set(p.hide);
    if (matByName.mat_drum_leather) matByName.mat_drum_leather.color.set(p.leather);
    if (matByName.mat_drum_rope) matByName.mat_drum_rope.color.set(p.rope);
    if (matByName.mat_drum_bone) matByName.mat_drum_bone.color.set(p.bone);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_feather_a) matByName.mat_drum_feather_a.color.set(p.featherA);
    if (matByName.mat_drum_feather_b) matByName.mat_drum_feather_b.color.set(p.featherB);
    if (matByName.mat_drum_ember) {
      matByName.mat_drum_ember.color.set(eHex);
      setDayEmissive(matByName.mat_drum_ember, eHex, 0.14);
      setNightEmissive(matByName.mat_drum_ember, eHex, 1.35);
    }
    if (matByName.mat_drum_head_decal) {
      setDayEmissive(matByName.mat_drum_head_decal, eHex, 0.04);
      setNightEmissive(matByName.mat_drum_head_decal, eHex, 0.24);
    }
  });

  // 1. Sculpted Hollow-Log Goblet/Barrel Drum Body (Watertight Lathe)
  const bodyProfile = [
    [0, L.bodyBaseY],
    [L.rBase * 0.94, L.bodyBaseY],
    [L.rBase, L.bodyBaseY + 0.032 * S],
    [L.rWaist * 1.04, L.bodyBaseY + (L.bodyTopY - L.bodyBaseY) * 0.16],
    [L.rWaist, L.yWaist],
    [L.rWaist + 0.036 * S, L.yLowerHoop],
    [L.rBelly * 0.96, L.yBelly - 0.075 * S],
    [L.rBelly, L.yBelly],
    [L.rBelly * 0.985, L.yBelly + 0.065 * S],
    [L.rTop * 1.01, L.yUpperHoop],
    [L.rTop, L.bodyTopY],
    [0, L.bodyTopY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 24);
  const bodyMesh = markNamedPart(makeMesh('drum_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Carved Base Plinth Ring & Grounded Feet (y = 0)
  const baseRingGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rBase * 1.06, 0.004 * S],
    [L.rBase * 1.09, L.footH * 0.55],
    [L.rBase * 1.02, L.footH * 1.15],
    [0, L.footH * 1.15]
  ], 24);
  const baseRing = markNamedPart(makeMesh('drum_base_ring', baseRingGeo, matWoodDark));
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH, 0.072 * S, 0.012 * S, 2, 2.35, 0.90));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const foot = makeMesh(`drum_foot_${i + 1}`, footGeo, matWoodDark);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.96), L.footH * 0.5, Math.sin(ang) * (L.rBase * 0.96));
    foot.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 3. Taut Rawhide Drumhead + Rolled Hide Collar + 512px Tribal Top Decal
  const headGeo = makeLatheProfile([
    [0, L.bodyTopY - 0.018 * S],
    [L.rTop * 1.045, L.bodyTopY - 0.018 * S],
    [L.rTop * 1.065, L.bodyTopY + 0.006 * S],
    [L.rTop * 0.98, L.headTopY - 0.002 * S],
    [L.rTop * 0.55, L.headTopY],
    [0, L.headTopY]
  ], 28);
  const headMesh = markNamedPart(makeMesh('drum_head', headGeo, matHide));
  animGroup.add(headMesh);
  headGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rTop * 0.94, L.yUpperHoop - 0.022 * S],
    [L.rTop * 1.055, L.yUpperHoop - 0.022 * S],
    [L.rTop * 1.078, L.yUpperHoop + 0.014 * S],
    [L.rTop * 1.068, L.bodyTopY + 0.002 * S],
    [L.rTop * 0.94, L.bodyTopY + 0.002 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('drum_hide_collar', collarGeo, matLeather));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const decalDiam = L.rTop * 1.66;
  mountSurfaceDecal('drum_head_motif', headMesh, matHeadDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Braided Upper & Lower Tension Hoops
  const upperHoopGeo = new THREE.TorusGeometry(L.rUpperHoop, 0.015 * S, 8, 28);
  const upperHoop = markNamedPart(makeMesh('drum_upper_hoop', upperHoopGeo, matRope));
  upperHoop.rotation.x = Math.PI * 0.5;
  upperHoop.position.set(0, L.yUpperHoop, 0);
  animGroup.add(upperHoop);
  upperHoopGeo.dispose();

  const lowerHoopGeo = new THREE.TorusGeometry(L.rLowerHoop, 0.016 * S, 8, 28);
  const lowerHoop = markNamedPart(makeMesh('drum_lower_hoop', lowerHoopGeo, matRope));
  lowerHoop.rotation.x = Math.PI * 0.5;
  lowerHoop.position.set(0, L.yLowerHoop, 0);
  animGroup.add(lowerHoop);
  lowerHoopGeo.dispose();

  // 5. Carved Tribal Waist Relief Band & 4 Cardinal Totem Medallions (with Night Embers)
  const waistBandGeo = makeLatheProfile([
    [L.rBelly * 0.92, L.yBelly - 0.042 * S],
    [L.rBelly + 0.014 * S, L.yBelly - 0.036 * S],
    [L.rBelly + 0.018 * S, L.yBelly],
    [L.rBelly + 0.014 * S, L.yBelly + 0.036 * S],
    [L.rBelly * 0.92, L.yBelly + 0.042 * S]
  ], 24);
  const waistBand = markNamedPart(makeMesh('drum_waist_band', waistBandGeo, matWoodDark));
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.046 * S], [0.036 * S, 0], [0, -0.046 * S], [-0.036 * S, 0]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(0.011 * S, 6, 5)));

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const rMed = L.rBelly + 0.013 * S;
    const med = makeMesh(`drum_medallion_${i + 1}`, medallionGeo, matBone);
    med.position.set(Math.sin(ang) * rMed, L.yBelly, Math.cos(ang) * rMed);
    med.rotation.y = ang;
    animGroup.add(med);

    const rEmb = L.rBelly + 0.025 * S;
    const emb = makeMesh(`drum_ember_${i + 1}`, emberGeo, matEmber, false);
    emb.position.set(Math.sin(ang) * rEmb, L.yBelly, Math.cos(ang) * rEmb);
    emb.rotation.y = ang;
    animGroup.add(emb);

    const studAng = ang + Math.PI * 0.25;
    const rStud = L.rBelly + 0.016 * S;
    const stud = makeMesh(`drum_waist_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.sin(studAng) * rStud, L.yBelly, Math.cos(studAng) * rStud);
    animGroup.add(stud);
  }
  medallionGeo.dispose();
  emberGeo.dispose();
  studGeo.dispose();

  // 6. Crisscross Rawhide Tension Lacing & Carved Tuning Pegs (Structure Knob)
  const pegGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.007 * S, -0.028 * S],
    [0.013 * S, 0.018 * S],
    [0.015 * S, 0.028 * S],
    [0, 0.032 * S]
  ], 8);

  const stepAng = (Math.PI * 2) / L.lacingCount;
  for (let i = 0; i < L.lacingCount; i++) {
    const angA = i * stepAng;
    const angB = (i + 0.5) * stepAng;
    const angC = (i + 1.0) * stepAng;

    const pTopA = [Math.sin(angA) * (L.rUpperHoop + 0.004 * S), L.yUpperHoop, Math.cos(angA) * (L.rUpperHoop + 0.004 * S)];
    const pBotB = [Math.sin(angB) * (L.rLowerHoop + 0.004 * S), L.yLowerHoop, Math.cos(angB) * (L.rLowerHoop + 0.004 * S)];
    const pTopC = [Math.sin(angC) * (L.rUpperHoop + 0.004 * S), L.yUpperHoop, Math.cos(angC) * (L.rUpperHoop + 0.004 * S)];

    makeStrutBetween(`drum_lace_a_${i + 1}`, pTopA, pBotB, L.rLace, matRope, {
      embed: 0.012 * S,
      radialSeg: 6,
      parent: animGroup
    });
    makeStrutBetween(`drum_lace_b_${i + 1}`, pBotB, pTopC, L.rLace, matRope, {
      embed: 0.012 * S,
      radialSeg: 6,
      parent: animGroup
    });

    const peg = makeMesh(`drum_peg_${i + 1}`, pegGeo, matWoodDark);
    const rPegPos = L.rUpperHoop + 0.006 * S;
    peg.position.set(Math.sin(angA) * rPegPos, L.yUpperHoop - 0.018 * S, Math.cos(angA) * rPegPos);
    peg.rotation.set((rand() - 0.5) * 0.08, angA, 0.22 + (rand() - 0.5) * 0.06);
    animGroup.add(peg);
  }
  pegGeo.dispose();

  // 7. Back-Side Leather Carrying Handle (Asymmetric Back-3/4 Polish)
  const strapAng = Math.PI * 0.82;
  const strapDirX = Math.sin(strapAng);
  const strapDirZ = Math.cos(strapAng);
  const strapPts = [
    [strapDirX * (L.rBelly - 0.004 * S), L.yBelly + 0.085 * S, strapDirZ * (L.rBelly - 0.004 * S)],
    [strapDirX * (L.rBelly + 0.048 * S), L.yBelly + 0.032 * S, strapDirZ * (L.rBelly + 0.048 * S)],
    [strapDirX * (L.rBelly + 0.052 * S), L.yBelly - 0.032 * S, strapDirZ * (L.rBelly + 0.052 * S)],
    [strapDirX * (L.rBelly - 0.006 * S), L.yBelly - 0.085 * S, strapDirZ * (L.rBelly - 0.006 * S)]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 0.42 });
  const strapMesh = markNamedPart(makeMesh('drum_carry_strap', strapGeo, matLeather));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [ti, ty] of [[1, L.yBelly + 0.085 * S], [2, L.yBelly - 0.085 * S]]) {
    const tab = makeMesh(`drum_strap_tab_${ti}`, tabGeo, matBrass);
    tab.position.set(strapDirX * (L.rBelly + 0.004 * S), ty, strapDirZ * (L.rBelly + 0.004 * S));
    tab.rotation.y = strapAng;
    animGroup.add(tab);
  }
  tabGeo.dispose();

  // 8. Optional Side-Holstered Tribal Mallets & Hanging Feather Talisman (Structure Knob)
  if (L.hasMalletsAndTalisman) {
    // 8A. Hanging Feather & Bone Talisman on Front-Right (+X / +Z)
    const talAng = Math.PI * 0.36;
    const talX = Math.sin(talAng) * (L.rUpperHoop + 0.012 * S);
    const talZ = Math.cos(talAng) * (L.rUpperHoop + 0.012 * S);
    const talY = L.yUpperHoop - 0.008 * S;

    const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
    const talRing = markNamedPart(makeMesh('talisman_ring', ringGeo, matBrass));
    talRing.position.set(talX, talY, talZ);
    talRing.rotation.y = talAng + Math.PI * 0.5;
    animGroup.add(talRing);
    ringGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.SphereGeometry(0.014 * S, 7, 6)));
    for (let bi = 0; bi < 2; bi++) {
      const bead = makeMesh(`talisman_bead_${bi + 1}`, beadGeo, bi === 0 ? matBone : matBrass);
      bead.position.set(
        talX + Math.sin(talAng) * (0.010 * S),
        talY - (0.028 + bi * 0.026) * S,
        talZ + Math.cos(talAng) * (0.010 * S)
      );
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const featherConfigs = [
      { idx: 1, len: 0.145 * S, w: 0.036 * S, roll: -0.22, yaw: talAng - 0.18, mat: matFeatherA, side: 'l' },
      { idx: 2, len: 0.165 * S, w: 0.040 * S, roll: 0.04, yaw: talAng, mat: matFeatherB, side: 'r' },
      { idx: 3, len: 0.130 * S, w: 0.032 * S, roll: 0.26, yaw: talAng + 0.20, mat: matFeatherA, side: 'r' }
    ];
    for (const fc of featherConfigs) {
      const fGeo = makeFeatherGeo(fc.len, fc.w, 0.007 * S, {
        side: fc.side,
        droop: 0.014 * S,
        style: 'avian_organic'
      });
      const fMesh = makeMesh(`talisman_feather_${fc.idx}`, fGeo, fc.mat);
      fMesh.position.set(
        talX + Math.sin(talAng) * (0.012 * S),
        talY - 0.068 * S,
        talZ + Math.cos(talAng) * (0.012 * S)
      );
      fMesh.rotation.set(Math.PI * 0.5 + 0.12, fc.yaw, fc.roll);
      animGroup.add(fMesh);
      fGeo.dispose();
    }

    // 8B. Leather Side Holster & Pair of Sculpted Drum Mallets on Left (-X / +Z)
    const holAng = -Math.PI * 0.38;
    const hDirX = Math.sin(holAng);
    const hDirZ = Math.cos(holAng);
    const holYMid = L.yBelly - 0.01 * S;

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.044 * S, 0.009 * S, 2, 2.4));
    for (const [hi, hy] of [[1, holYMid + 0.055 * S], [2, holYMid - 0.055 * S]]) {
      const hol = makeMesh(`mallet_holster_${hi}`, holsterGeo, matLeather);
      hol.position.set(hDirX * (L.rBelly + 0.016 * S), hy, hDirZ * (L.rBelly + 0.016 * S));
      hol.rotation.y = holAng;
      animGroup.add(hol);
    }
    holsterGeo.dispose();

    const stickLen = Math.min(0.36 * S, L.H * 0.54);
    const shaftGeo = makeLatheProfile([
      [0, -stickLen * 0.5],
      [L.rStick * 0.85, -stickLen * 0.5],
      [L.rStick * 1.05, -stickLen * 0.15],
      [L.rStick * 0.92, stickLen * 0.44],
      [0, stickLen * 0.5]
    ], 10);
    const wrapGeo = wrapRibbonOnSurface(L.rStick * 0.98, -stickLen * 0.42, -stickLen * 0.14, {
      turns: 4,
      thickness: 0.004 * S,
      width: 0.012 * S,
      embed: 0.001 * S,
      profile: 'strap'
    });
    const beaterGeo = makeSmoothBlob(L.rMallet, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.05,
      freq: 2.5,
      scaleX: 0.96,
      scaleY: 1.15,
      scaleZ: 0.96,
      seed: 19
    });

    const tangX = Math.cos(holAng);
    const tangZ = -Math.sin(holAng);
    for (const [mi, mSide] of [[1, -1], [2, 1]]) {
      const mGroup = new THREE.Group();
      mGroup.name = `drum_mallet_${mi}`;
      const baseX = hDirX * (L.rBelly + 0.026 * S) + tangX * (mSide * 0.024 * S);
      const baseZ = hDirZ * (L.rBelly + 0.026 * S) + tangZ * (mSide * 0.024 * S);
      const baseY = Math.max(stickLen * 0.52 + 0.04 * S, holYMid + 0.02 * S);
      mGroup.position.set(baseX, baseY, baseZ);
      mGroup.rotation.set(0, holAng, mSide * 0.075);

      const shaft = markNamedPart(makeMesh(`mallet_shaft_${mi}`, shaftGeo, matWood));
      mGroup.add(shaft);

      const wrap = makeMesh(`mallet_grip_wrap_${mi}`, wrapGeo, matLeather);
      mGroup.add(wrap);

      const beater = makeMesh(`mallet_head_${mi}`, beaterGeo, matHide);
      beater.position.set(0, stickLen * 0.48, 0);
      mGroup.add(beater);

      animGroup.add(mGroup);
    }
    shaftGeo.dispose();
    wrapGeo.dispose();
    beaterGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.headTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.headTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_drum_body',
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