// Asset: dividers_brass_drafting | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Precision articulated brass drafting dividers with hinged legs, optional calibration arc, and walnut ruler plinth.
export const meta = {
  id: 'dividers_brass_drafting',
  name: 'Brass Drafting Dividers',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'precision_tool', 'customizable_colorway'],
  sceneTags: ['drafting', 'brass', 'dividers', 'compass', 'architecture', 'navigation', 'retro_tech', 'precision'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center span between divider legs or on the calibration ruler deck',
    top_stack: 'Top crown finial of the knurled brass handle for floating status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'polished_nav_brass', 'blued_architect']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasCalibrationArc: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Antique Architect Dividers',
      values: {
        colorway: 'antique_brass',
        accentColor: '',
        hasCalibrationArc: true,
        hasDisplayPlinth: true,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pocket Dividers',
      values: {
        colorway: 'blued_architect',
        accentColor: '',
        hasCalibrationArc: false,
        hasDisplayPlinth: false,
        openAmount: 0.15,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Master Navigator Set',
      values: {
        colorway: 'polished_nav_brass',
        accentColor: '#FF9E2C',
        hasCalibrationArc: true,
        hasDisplayPlinth: true,
        openAmount: 0.75,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Luminous Night Drafting',
      values: {
        colorway: 'blued_architect',
        accentColor: '#00E5FF',
        hasCalibrationArc: true,
        hasDisplayPlinth: true,
        openAmount: 0.50,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Standalone Marine Bow Dividers',
      values: {
        colorway: 'polished_nav_brass',
        accentColor: '',
        hasCalibrationArc: true,
        hasDisplayPlinth: false,
        openAmount: 0.60,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'brass_drafting_protractor',
    'walnut_drafting_t_square',
    'antique_brass_calipers',
    'architect_ink_bottle_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'polished_nav_brass', 'blued_architect'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasCalibrationArc = options.hasCalibrationArc !== undefined ? Boolean(options.hasCalibrationArc) : true;
  const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasCalibrationArc, hasDisplayPlinth, openAmount, nightMode, scale: scaleVal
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
    antique_brass: {
      brass: '#D4A24C',
      knurl: '#A6782E',
      steel: '#B8C4D0',
      iron: '#3A414A',
      wood: '#6E4726',
      felt: '#26463B',
      lume: '#FF9E2C'
    },
    polished_nav_brass: {
      brass: '#E5B95C',
      knurl: '#BC8D35',
      steel: '#CBD6E2',
      iron: '#454C56',
      wood: '#8A562E',
      felt: '#1F3A56',
      lume: '#FFD166'
    },
    blued_architect: {
      brass: '#C99B4E',
      knurl: '#8F6A2E',
      steel: '#7D92AA',
      iron: '#29323E',
      wood: '#523828',
      felt: '#2D2A38',
      lume: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const legLen = 0.56 * S;
  const halfSpreadDeg = 8.0 + openAmount * 30.0;
  const halfSpreadRad = halfSpreadDeg * (Math.PI / 180);
  const plinthFootH = 0.016 * S;
  const plinthBodyH = 0.044 * S;
  const plinthH = plinthFootH + plinthBodyH;
  const plinthW = 0.84 * S;
  const plinthD = 0.24 * S;
  const plinthTopY = hasDisplayPlinth ? plinthH : 0.0;
  const tipEmbed = hasDisplayPlinth ? 0.004 * S : 0.0;
  const hingeY = plinthTopY + legLen * Math.cos(halfSpreadRad) - tipEmbed;
  const tipHalfSpanX = legLen * Math.sin(halfSpreadRad);
  const rHinge = 0.046 * S;
  const hingeThick = 0.036 * S;
  const handleH = 0.115 * S;
  const rHandle = 0.017 * S;
  const rArc = legLen * 0.46;
  const shankLen = legLen * 0.68;
  const needleLen = legLen - shankLen;

  const L = strictLayout({
    S, legLen, halfSpreadRad, plinthFootH, plinthBodyH, plinthH, plinthW, plinthD,
    plinthTopY, tipEmbed, hingeY, tipHalfSpanX, rHinge, hingeThick, handleH,
    rHandle, rArc, shankLen, needleLen
  });

  const matBrass = makeMat('mat_dividers_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matKnurl = makeMat('mat_dividers_knurl', 'secondary_trim', {
    color: pal.knurl,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_dividers_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_dividers_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matFelt = makeMat('mat_plinth_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_vernier_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matLume = makeMat('mat_vernier_lume', 'emissive_core', {
    color: lumeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lumeHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: lumeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: lumeHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_dividers_brass) matByName.mat_dividers_brass.color.set(p.brass);
    if (matByName.mat_dividers_knurl) matByName.mat_dividers_knurl.color.set(p.knurl);
    if (matByName.mat_dividers_steel) matByName.mat_dividers_steel.color.set(p.steel);
    if (matByName.mat_dividers_iron) matByName.mat_dividers_iron.color.set(p.iron);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_felt) matByName.mat_plinth_felt.color.set(p.felt);
    if (matByName.mat_vernier_lume) {
      matByName.mat_vernier_lume.color.set(lHex);
      setDayEmissive(matByName.mat_vernier_lume, lHex, 0.14);
      setNightEmissive(matByName.mat_vernier_lume, lHex, 1.35);
    }
  });

  const matHingeDial = makeCanvasDecal('mat_hinge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#B8893A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B280E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const len = i % 3 === 0 ? r * 0.16 : r * 0.09;
      ctx2d.strokeStyle = i % 3 === 0 ? '#2A1B08' : '#563B16';
      ctx2d.lineWidth = i % 3 === 0 ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r * 0.88 - len), cy + Math.sin(a) * (r * 0.88 - len));
      ctx2d.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A1B08';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRECISION', cx, cy - r * 0.36, r * 1.15);
    ctx2d.fillText('DIVIDERS', cx, cy + r * 0.38, r * 1.15);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.48 });

  const sLegUpper = [
    [-0.015 * S, 0.015 * S], [0.015 * S, 0.015 * S],
    [0.020 * S, 0.006 * S], [0.020 * S, -0.006 * S],
    [0.015 * S, -0.015 * S], [-0.015 * S, -0.015 * S],
    [-0.020 * S, -0.006 * S], [-0.020 * S, 0.006 * S]
  ];
  const sLegMid = [
    [-0.011 * S, 0.011 * S], [0.011 * S, 0.011 * S],
    [0.014 * S, 0.004 * S], [0.014 * S, -0.004 * S],
    [0.011 * S, -0.011 * S], [-0.011 * S, -0.011 * S],
    [-0.014 * S, -0.004 * S], [-0.014 * S, 0.004 * S]
  ];
  const sLegBot = [
    [-0.0075 * S, 0.0075 * S], [0.0075 * S, 0.0075 * S],
    [0.0095 * S, 0.003 * S], [0.0095 * S, -0.003 * S],
    [0.0075 * S, -0.0075 * S], [-0.0075 * S, -0.0075 * S],
    [-0.0095 * S, -0.003 * S], [-0.0095 * S, 0.003 * S]
  ];

  // --- 1. Central Hinge Head & Knurled Top Handle ---
  const hingeDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hingeThick * 0.5],
    [L.rHinge * 0.88, -L.hingeThick * 0.5],
    [L.rHinge, -L.hingeThick * 0.34],
    [L.rHinge, L.hingeThick * 0.34],
    [L.rHinge * 0.88, L.hingeThick * 0.5],
    [0, L.hingeThick * 0.5]
  ], lodSeg(24, 14)));
  const hingeDisc = markNamedPart(makeMesh('hinge_head_disc', hingeDiscGeo, matBrass));
  hingeDisc.rotation.x = Math.PI * 0.5;
  hingeDisc.position.set(0, L.hingeY, 0);
  animGroup.add(hingeDisc);
  hingeDiscGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHinge * 0.78, 0],
    [L.rHinge * 0.82, 0.004 * S],
    [L.rHinge * 0.72, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(20, 12)));
  const screwCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.017 * S, 0.005 * S],
    [0.013 * S, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10)));
  const screwSlotGeo = makeRoundedBox(0.022 * S, 0.0035 * S, 0.004 * S, 0.0008 * S, 1, 2.2);

  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const cheek = makeMesh(`hinge_cheek_${tag}`, cheekGeo, matKnurl);
    cheek.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cheek.position.set(0, L.hingeY, sz * (L.hingeThick * 0.5 - 0.002 * S));
    animGroup.add(cheek);

    const screwCap = makeMesh(`hinge_screw_${tag}`, screwCapGeo, matSteel);
    screwCap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    screwCap.position.set(0, L.hingeY, sz * (L.hingeThick * 0.5 + 0.005 * S));
    animGroup.add(screwCap);

    const slot = makeMesh(`hinge_screw_slot_${tag}`, screwSlotGeo, matIron);
    slot.position.set(0, L.hingeY, sz * (L.hingeThick * 0.5 + 0.013 * S));
    slot.rotation.z = sz > 0 ? 0.35 : -0.35;
    animGroup.add(slot);

    mountSurfaceDecal(`hinge_dial_${tag}`, hingeDisc, matHingeDial, [L.rHinge * 1.48, L.rHinge * 1.48], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.0085 * S,
      parent: animGroup
    });
  }
  cheekGeo.dispose(); screwCapGeo.dispose(); screwSlotGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.026 * S, 0.009 * S],
    [0.020 * S, 0.020 * S],
    [0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(18, 12)));
  const neckCollar = makeMesh('handle_neck_collar', collarGeo, matBrass);
  neckCollar.position.set(0, L.hingeY + L.rHinge * 0.82, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.82, 0],
    [L.rHandle, 0.008 * S],
    [L.rHandle * 1.06, L.handleH * 0.22],
    [L.rHandle * 0.94, L.handleH * 0.50],
    [L.rHandle * 1.06, L.handleH * 0.78],
    [L.rHandle * 0.96, L.handleH * 0.92],
    [L.rHandle * 0.65, L.handleH],
    [0, L.handleH]
  ], lodSeg(20, 12)));
  const topHandle = markNamedPart(makeMesh('top_knurled_handle', handleGeo, matKnurl));
  topHandle.position.set(0, L.hingeY + L.rHinge * 0.82 + 0.022 * S, 0);
  animGroup.add(topHandle);
  handleGeo.dispose();

  const finialY = L.hingeY + L.rHinge * 0.82 + 0.022 * S + L.handleH;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [L.rHandle * 0.75, -0.004 * S],
    [L.rHandle * 0.88, 0.006 * S],
    [L.rHandle * 0.55, 0.018 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10)));
  const finial = makeMesh('handle_crown_finial', finialGeo, matBrass);
  finial.position.set(0, finialY, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const crownGem = makeMesh('handle_crown_lume', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matLume, false);
  crownGem.position.set(0, finialY + 0.022 * S, 0);
  animGroup.add(crownGem);

  // --- 2. Articulated Brass Legs (leg_l_pivot & leg_r_pivot) ---
  const shankGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, -0.036 * S, 0], [0, -L.shankLen * 0.48, 0], [0, -L.shankLen, 0]],
    [
      { t: 0.0, profile: sLegUpper },
      { t: 0.48, profile: sLegMid },
      { t: 1.0, profile: sLegBot }
    ],
    { tubularSeg: lodSeg(14, 8), radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
  ));
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.026 * S, 0.018 * S], [0.026 * S, 0.018 * S],
      [0.024 * S, -0.048 * S], [0.016 * S, -0.068 * S],
      [-0.016 * S, -0.068 * S], [-0.024 * S, -0.048 * S]
    ],
    0.032 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const fluteGeo = makeRoundedBox(0.010 * S, L.shankLen * 0.56, 0.030 * S, 0.003 * S, 1, 2.4);
  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [0.016 * S, -0.014 * S],
    [0.019 * S, -0.006 * S],
    [0.019 * S, 0.006 * S],
    [0.016 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10)));
  const colletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.034 * S],
    [0.0085 * S, -0.034 * S],
    [0.0125 * S, -0.020 * S],
    [0.0135 * S, 0.006 * S],
    [0.0105 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(16, 10)));
  const setScrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.005 * S, 0],
    [0.005 * S, 0.011 * S],
    [0.009 * S, 0.012 * S],
    [0.009 * S, 0.019 * S],
    [0, 0.019 * S]
  ], lodSeg(12, 8)));
  const needleGeo = makeLatheProfile([
    [0, -L.needleLen],
    [0.0014 * S, -L.needleLen * 0.96],
    [0.0056 * S, -L.needleLen * 0.25],
    [0.0066 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10));
  const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

  const legLPivot = markNamedPart(mountPivotAtLocal('leg_l_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'divider_leg_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-10, 32] },
    defaultOpenRatio: openAmount
  }));
  const legLOffset = makeOffsetGroup(legLPivot, 'leg_l_offset', { rot: [0, 0, L.halfSpreadRad] });

  const legRPivot = markNamedPart(mountPivotAtLocal('leg_r_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'divider_leg_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-32, 10] },
    defaultOpenRatio: openAmount
  }));
  const legROffset = makeOffsetGroup(legRPivot, 'leg_r_offset', { rot: [0, 0, -L.halfSpreadRad] });

  for (const [side, host, sgn] of [['l', legLOffset, 1], ['r', legROffset, -1]]) {
    const yoke = markNamedPart(makeMesh(`leg_yoke_${side}`, yokeGeo, matBrass));
    yoke.position.set(0, -0.022 * S, 0);
    host.add(yoke);

    const shank = markNamedPart(makeMesh(`leg_shank_${side}`, shankGeo, matBrass));
    host.add(shank);

    const flute = makeMesh(`leg_flute_${side}`, fluteGeo, matKnurl);
    flute.position.set(0, -L.shankLen * 0.44, 0);
    host.add(flute);

    const midCollar = makeMesh(`leg_collar_${side}`, midCollarGeo, matKnurl);
    midCollar.position.set(0, -L.rArc, 0);
    host.add(midCollar);

    const collet = markNamedPart(makeMesh(`leg_collet_${side}`, colletGeo, matBrass));
    collet.position.set(0, -L.shankLen, 0);
    host.add(collet);

    const setScrew = makeMesh(`leg_set_screw_${side}`, setScrewGeo, matIron);
    setScrew.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    setScrew.position.set(sgn * 0.008 * S, -L.shankLen - 0.008 * S, 0);
    host.add(setScrew);

    const needle = markNamedPart(makeMesh(`leg_needle_${side}`, needleGeo, matSteel));
    needle.position.set(0, -L.shankLen, 0);
    host.add(needle);

    const stud = makeMesh(`leg_accent_stud_${side}`, studGeo, matLume, false);
    stud.position.set(sgn * 0.015 * S, -0.052 * S, 0.014 * S);
    host.add(stud);
  }
  shankGeo.dispose(); yokeGeo.dispose(); fluteGeo.dispose(); midCollarGeo.dispose();
  colletGeo.dispose(); setScrewGeo.dispose(); needleGeo.dispose(); studGeo.dispose();

  // --- 3. Calibration Quadrant Arc & Locking Lever (lever_pivot) ---
  if (hasCalibrationArc) {
    const arcPts = [];
    const arcSteps = 18;
    const arcMinRad = -0.06;
    const arcMaxRad = 1.40;
    for (let i = 0; i <= arcSteps; i++) {
      const a = arcMinRad + (i / arcSteps) * (arcMaxRad - arcMinRad);
      arcPts.push([L.rArc * Math.sin(a), -L.rArc * Math.cos(a), 0]);
    }
    const arcGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.0085 * S, lodSeg(24, 14), 8, {
      profile: 'strap',
      aspect: 1.85,
      normalHint: [0, 0, 1],
      capEnds: true
    }));
    const arcMesh = markNamedPart(makeMesh('calibration_quadrant_arc', arcGeo, matBrass));
    legROffset.add(arcMesh);
    arcGeo.dispose();

    const arcEndPos = arcPts[arcPts.length - 1];
    const stopCap = makeMesh('arc_end_stop', new THREE.SphereGeometry(0.011 * S, 10, 8), matKnurl);
    stopCap.position.set(arcEndPos[0], arcEndPos[1], arcEndPos[2]);
    legROffset.add(stopCap);

    const guideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.006 * S, 1, 2.5));
    const guideBlock = markNamedPart(makeMesh('arc_guide_block', guideGeo, matIron));
    guideBlock.position.set(0.014 * S, -L.rArc, 0);
    legLOffset.add(guideBlock);
    guideGeo.dispose();

    const sightGlass = makeMesh('vernier_sight_glass', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.006 * S, 14), matGlass, false);
    sightGlass.rotation.x = Math.PI * 0.5;
    sightGlass.position.set(0.014 * S, -L.rArc, 0.023 * S);
    legLOffset.add(sightGlass);

    const indexPip = makeMesh('vernier_lume_pip', new THREE.BoxGeometry(0.003 * S, 0.014 * S, 0.003 * S), matLume, false);
    indexPip.position.set(0.014 * S, -L.rArc, 0.022 * S);
    legLOffset.add(indexPip);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', legLOffset, [0.036 * S, -L.rArc, 0], {
      role: 'lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 90] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0.35, 0, 0] });

    const thumbKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.006 * S, 0],
      [0.006 * S, 0.014 * S],
      [0.018 * S, 0.017 * S],
      [0.018 * S, 0.028 * S],
      [0.014 * S, 0.032 * S],
      [0, 0.032 * S]
    ], lodSeg(16, 10)));
    const thumbKnob = makeMesh('lock_thumbwheel', thumbKnobGeo, matKnurl);
    thumbKnob.rotation.z = -Math.PI * 0.5;
    leverOffset.add(thumbKnob);
    thumbKnobGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    const wingBar = makeMesh('lock_wing_lever', wingGeo, matBrass);
    wingBar.position.set(0.025 * S, 0, 0);
    leverOffset.add(wingBar);
    wingGeo.dispose();
  } else {
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeThick * 0.5 + 0.010 * S], {
      role: 'tension_lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-90, 90] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [0, 0, 0.35] });
    const tensionWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const tensionWing = makeMesh('hinge_tension_wing', tensionWingGeo, matBrass);
    tensionWing.position.set(0, 0, 0.006 * S);
    leverOffset.add(tensionWing);
    tensionWingGeo.dispose();
  }

  // --- 4. Optional Walnut & Brass Calibration Rule Plinth ---
  if (hasDisplayPlinth) {
    const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthBodyH, L.plinthD, 0.026 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
    const plinthBase = markNamedPart(makeMesh('calibration_plinth_base', plinthGeo, matWood));
    plinthBase.position.set(0, L.plinthFootH + L.plinthBodyH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthGeo.dispose();

    const feltGeo = makeRoundedBox(L.plinthW - 0.058 * S, 0.006 * S, L.plinthD - 0.058 * S, 0.002 * S, 1, 2.2);
    const feltPad = makeMesh('plinth_felt_inlay', feltGeo, matFelt);
    feltPad.position.set(0, L.plinthH - 0.009 * S, 0);
    animGroup.add(feltPad);
    feltGeo.dispose();

    const rulePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.078 * S, 0.009 * S, 0.072 * S, 0.002 * S, 1, 2.4));
    const rulePlate = markNamedPart(makeMesh('plinth_brass_rule_plate', rulePlateGeo, matBrass));
    rulePlate.position.set(0, L.plinthH - 0.004 * S, 0);
    animGroup.add(rulePlate);
    rulePlateGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_plinth_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C6';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C1B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      const padX = 28;
      const span = w - padX * 2;
      for (let i = 0; i <= 60; i++) {
        const x = padX + (i / 60) * span;
        const isMajor = i % 10 === 0;
        const isMid = i % 5 === 0 && !isMajor;
        const tickH = isMajor ? h * 0.40 : (isMid ? h * 0.28 : h * 0.16);
        ctx2d.strokeStyle = '#2A1D0C';
        ctx2d.lineWidth = isMajor ? 3 : 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 6);
        ctx2d.lineTo(x, 6 + tickH);
        ctx2d.stroke();
        if (isMajor) {
          ctx2d.fillStyle = '#2A1D0C';
          ctx2d.font = 'bold 18px monospace';
          ctx2d.textAlign = 'center';
          ctx2d.textBaseline = 'top';
          ctx2d.fillText(`${i * 5}`, x, 10 + tickH, 42);
        }
      }
      ctx2d.fillStyle = '#5C3D14';
      ctx2d.font = 'bold 16px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'bottom';
      ctx2d.fillText('CALIBRATION SCALE  0 - 300 MM', w * 0.5, h - 10, w - 40);
    }, { width: 512, height: 128, transparent: false, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('plinth_ruler_scale', rulePlate, matRulerDecal, [L.plinthW - 0.095 * S, 0.058 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const pFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.022 * S, L.plinthFootH * 0.45],
      [0.017 * S, L.plinthFootH],
      [0, L.plinthFootH]
    ], lodSeg(12, 8)));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pf = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matBrass);
        pf.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
        animGroup.add(pf);
      }
    }
    pFootGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.016 * S, 0.005 * S],
      [0.010 * S, 0.007 * S],
      [0, 0.003 * S]
    ], lodSeg(14, 10)));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cup = makeMesh(`plinth_point_cup_${side}`, cupGeo, matKnurl);
      cup.position.set(sx * L.tipHalfSpanX, L.plinthH - 0.002 * S, 0);
      animGroup.add(cup);
    }
    cupGeo.dispose();
  }

  // --- 5. Sockets & Physics Colliders ---
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, finialY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dividers_body',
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