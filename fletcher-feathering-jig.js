// Asset: fletcher_feathering_jig | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tabletop artisan archery fletching jig with hinged clamp arm, 120-deg indexing dial, and workshop supplies.

export const meta = {
  id: 'fletcher_feathering_jig',
  name: 'Fletcher Feathering Jig',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'crafting_station', 'hinged_clamp', 'customizable_colorway'],
  sceneTags: ['crafting', 'fletcher', 'archery', 'jig', 'workbench', 'arrow', 'prop', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the arrow cradle aligned with the nock chuck and V-block rest',
    top_stack: 'Upper bridge of the hinged feather clamp arm',
    slot_1: 'Front-left workbench supply tray for glue pot or small fletching tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'royal_brass', 'iron_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jigWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasFletchingSupplies: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Artisan Oak Fletching Jig',
      values: {
        colorway: 'artisan_oak',
        accentColor: '',
        jigWidth: 0.68,
        hasFletchingSupplies: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Jig',
      values: {
        colorway: 'iron_forge',
        accentColor: '',
        jigWidth: 0.56,
        hasFletchingSupplies: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Master Bowyer Bench Jig',
      values: {
        colorway: 'royal_brass',
        accentColor: '',
        jigWidth: 0.84,
        hasFletchingSupplies: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Workshop Sight Jig',
      values: {
        colorway: 'iron_forge',
        accentColor: '#00E5FF',
        jigWidth: 0.72,
        hasFletchingSupplies: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Brass Bare Jig',
      values: {
        colorway: 'royal_brass',
        accentColor: '#FF9E2C',
        jigWidth: 0.80,
        hasFletchingSupplies: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'fletcher_arrow_bundle',
    'bowyer_tiller_tree',
    'archery_quiver_rack',
    'artisan_glue_and_wax_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'royal_brass', 'iron_forge'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jigWidth = clamp(options.jigWidth, 0.56, 0.84, 0.68);
  const hasFletchingSupplies = options.hasFletchingSupplies !== undefined ? Boolean(options.hasFletchingSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jigWidth, hasFletchingSupplies, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      leather: '#5A3A22',
      feather: '#C93B4B',
      featherAlt: '#FFF6E5',
      glow: '#FF9E2C'
    },
    royal_brass: {
      wood: '#7A4628',
      darkWood: '#4E2A17',
      iron: '#2F3640',
      brass: '#E5B954',
      steel: '#C8D3DF',
      leather: '#6B3E26',
      feather: '#2F6FD6',
      featherAlt: '#F2C94C',
      glow: '#FF9E2C'
    },
    iron_forge: {
      wood: '#5E4B3C',
      darkWood: '#3D3026',
      iron: '#323842',
      brass: '#B89552',
      steel: '#AAB6C2',
      leather: '#4A3324',
      feather: '#3B8C5A',
      featherAlt: '#E2C285',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = jigWidth * S;
  const baseD = 0.44 * S;
  const baseH = 0.068 * S;
  const footH = 0.020 * S;
  const baseTopY = footH + baseH;
  const shaftZ = -0.020 * S;
  const shaftY = baseTopY + 0.175 * S;
  const headstockX = baseW * 0.30;
  const tailstockX = -baseW * 0.30;
  const headstockW = 0.072 * S;
  const tailstockW = 0.056 * S;
  const hingeZ = -baseD * 0.34;
  const hingeY = shaftY + 0.088 * S;
  const clampReachZ = shaftZ - hingeZ;
  const rDial = 0.064 * S;
  const rShaft = 0.0095 * S;
  const rJar = 0.032 * S;
  const rSpool = 0.022 * S;
  const rCup = 0.030 * S;
  const trayX = -baseW * 0.23;
  const trayZ = baseD * 0.27;
  const cupX = baseW * 0.27;
  const cupZ = baseD * 0.26;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, baseTopY,
    shaftZ, shaftY, headstockX, tailstockX, headstockW, tailstockW,
    hingeZ, hingeY, clampReachZ,
    rDial, rShaft, rJar, rSpool, rCup, trayX, trayZ, cupX, cupZ, smoothness
  });

  const matWood = makeMat('mat_jig_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_jig_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_jig_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_jig_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_jig_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_jig_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matFeather = makeMat('mat_jig_feather', 'cloth_accent', {
    color: pal.feather, roughness: 0.64, metalness: 0.02, side: THREE.DoubleSide
  });
  const matFeatherAlt = makeMat('mat_jig_feather_alt', 'cloth_accent', {
    color: pal.featherAlt, roughness: 0.68, metalness: 0.02, side: THREE.DoubleSide
  });
  const matGlue = makeMat('mat_jig_glue', 'primary_surface', {
    color: '#D98A2B', roughness: 0.14, metalness: 0.04
  });
  const matGlass = makeMat('mat_jig_glass', 'glass_clear', {
    color: '#C7ECFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_jig_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jig_wood) matByName.mat_jig_wood.color.set(p.wood);
    if (matByName.mat_jig_dark_wood) matByName.mat_jig_dark_wood.color.set(p.darkWood);
    if (matByName.mat_jig_iron) matByName.mat_jig_iron.color.set(p.iron);
    if (matByName.mat_jig_brass) matByName.mat_jig_brass.color.set(p.brass);
    if (matByName.mat_jig_steel) matByName.mat_jig_steel.color.set(p.steel);
    if (matByName.mat_jig_leather) matByName.mat_jig_leather.color.set(p.leather);
    if (matByName.mat_jig_feather) matByName.mat_jig_feather.color.set(p.feather);
    if (matByName.mat_jig_feather_alt) matByName.mat_jig_feather_alt.color.set(p.featherAlt);
    if (matByName.mat_jig_glow) {
      matByName.mat_jig_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jig_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_jig_glow, gHex, 1.40);
    }
  });

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  });
  const baseMesh = markNamedPart(makeMesh('jig_base_plinth', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, L.baseH + 0.010 * S, 0.040 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`jig_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const corner = makeMesh(`jig_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`jig_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.56, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const bedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.12 * S, 0.018 * S, 0.125 * S, 0.005 * S, 1, 2.4));
  const bedRail = markNamedPart(makeMesh('jig_bed_rail', bedRailGeo, matIron));
  bedRail.position.set(0, L.baseTopY + 0.004 * S, L.shaftZ);
  animGroup.add(bedRail);
  bedRailGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_jig_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6DFA4';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLETCHER JIG · 120°', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('jig_front_nameplate', baseMesh, matNameplate, [0.22 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const headColH = L.shaftY - L.baseTopY + 0.068 * S;
  const headBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headstockW + 0.036 * S, 0.024 * S, 0.150 * S, 0.007 * S, 1, 2.5));
  const headBase = makeMesh('headstock_flange', headBaseGeo, matIron);
  headBase.position.set(L.headstockX, L.baseTopY + 0.012 * S, L.shaftZ);
  animGroup.add(headBase);
  headBaseGeo.dispose();

  const headColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headstockW, headColH, 0.112 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5, taper: 0.88
  }));
  const headCol = markNamedPart(makeMesh('headstock_tower', headColGeo, matIron));
  headCol.position.set(L.headstockX, L.baseTopY + headColH * 0.5 - 0.006 * S, L.shaftZ);
  animGroup.add(headCol);
  headColGeo.dispose();

  const chuckGeo = makeLatheProfile([
    [0, -0.046 * S], [0.018 * S, -0.046 * S], [0.022 * S, -0.036 * S],
    [0.022 * S, -0.012 * S], [0.030 * S, -0.008 * S], [0.030 * S, 0.042 * S],
    [0.020 * S, 0.048 * S], [0.020 * S, 0.072 * S], [0, 0.072 * S]
  ], 18);
  const chuckMesh = markNamedPart(makeMesh('nock_receiver_chuck', chuckGeo, matBrass));
  chuckMesh.rotation.z = -Math.PI * 0.5;
  chuckMesh.position.set(L.headstockX, L.shaftY, L.shaftZ);
  animGroup.add(chuckMesh);
  chuckGeo.dispose();

  const indexJewel = makeMesh('headstock_index_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matGlow, false);
  indexJewel.position.set(L.headstockX + L.headstockW * 0.25, L.shaftY + 0.056 * S, L.shaftZ + 0.036 * S);
  animGroup.add(indexJewel);

  const detentArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const detentArm = makeMesh('index_detent_pawl', detentArmGeo, matBrass);
  detentArm.position.set(L.headstockX + L.headstockW * 0.45, L.shaftY + L.rDial + 0.004 * S, L.shaftZ);
  detentArm.rotation.z = -0.18;
  animGroup.add(detentArm);
  detentArmGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [L.headstockX + L.headstockW * 0.5 + 0.028 * S, L.shaftY, L.shaftZ], {
    role: 'index_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const dialCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(24, L.rDial, L.rDial * 0.89, 0.54),
    0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const dialCog = makeMesh('index_dial_wheel', dialCogGeo, matBrass);
  dialPivot.add(dialCog);
  dialCogGeo.dispose();

  const dialCapGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rDial * 0.72, -0.014 * S], [L.rDial * 0.74, 0.016 * S],
    [L.rDial * 0.68, 0.020 * S], [0, 0.020 * S]
  ], 20);
  const dialCap = makeMesh('index_dial_cap', dialCapGeo, matIron);
  dialCap.rotation.z = -Math.PI * 0.5;
  dialPivot.add(dialCap);
  dialCapGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_jig_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B954';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      ctx2d.strokeStyle = isMajor ? '#FF9E2C' : '#D4A24C';
      ctx2d.lineWidth = isMajor ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r - (isMajor ? 26 : 16)), cy + Math.sin(a) * (r - (isMajor ? 26 : 16)));
      ctx2d.lineTo(cx + Math.cos(a) * (r - 8), cy + Math.sin(a) * (r - 8));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('120°', cx, cy, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('index_dial_face', dialCap, matDialDecal, [L.rDial * 1.24, L.rDial * 1.24], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: dialPivot
  });

  const tailColH = L.shaftY - L.baseTopY - 0.018 * S;
  const tailBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tailstockW + 0.032 * S, 0.022 * S, 0.132 * S, 0.006 * S, 1, 2.5));
  const tailBase = makeMesh('tailstock_flange', tailBaseGeo, matIron);
  tailBase.position.set(L.tailstockX, L.baseTopY + 0.011 * S, L.shaftZ);
  animGroup.add(tailBase);
  tailBaseGeo.dispose();

  const tailColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tailstockW, tailColH, 0.088 * S, 0.010 * S, {
    segments: 2, smoothness: 2.5, taper: 0.90
  }));
  const tailCol = markNamedPart(makeMesh('tailstock_pedestal', tailColGeo, matIron));
  tailCol.position.set(L.tailstockX, L.baseTopY + tailColH * 0.5 - 0.004 * S, L.shaftZ);
  animGroup.add(tailCol);
  tailColGeo.dispose();

  const vBlockPts = [
    [-0.038 * S, -0.012 * S], [0.038 * S, -0.012 * S], [0.038 * S, 0.034 * S],
    [0.024 * S, 0.034 * S], [0.008 * S, 0.006 * S], [-0.008 * S, 0.006 * S],
    [-0.024 * S, 0.034 * S], [-0.038 * S, 0.034 * S]
  ];
  const vBlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(vBlockPts, 0.044 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const vBlock = markNamedPart(makeMesh('tailstock_v_cradle', vBlockGeo, matBrass));
  vBlock.position.set(L.tailstockX, L.shaftY - 0.018 * S, L.shaftZ);
  animGroup.add(vBlock);
  vBlockGeo.dispose();

  const padGeo = makeRoundedBox(0.046 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.2);
  const cradlePad = makeMesh('tailstock_leather_pad', padGeo, matLeather);
  cradlePad.position.set(L.tailstockX, L.shaftY - L.rShaft - 0.003 * S, L.shaftZ);
  animGroup.add(cradlePad);
  padGeo.dispose();

  const thumbScrewGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.022 * S],
    [0.017 * S, 0.024 * S], [0.017 * S, 0.038 * S], [0.014 * S, 0.041 * S], [0, 0.041 * S]
  ], 14);
  const tailScrew = makeMesh('tailstock_lock_screw', thumbScrewGeo, matBrass);
  tailScrew.rotation.z = Math.PI * 0.5;
  tailScrew.position.set(L.tailstockX - L.tailstockW * 0.42, L.baseTopY + tailColH * 0.65, L.shaftZ);
  animGroup.add(tailScrew);

  const mastH = L.hingeY - L.baseTopY - 0.016 * S;
  const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.024 * S, 0.105 * S, 0.007 * S, 1, 2.5));
  const mastBase = makeMesh('yoke_mast_flange', mastBaseGeo, matIron);
  mastBase.position.set(0, L.baseTopY + 0.012 * S, L.hingeZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, mastH, 0.068 * S, 0.010 * S, {
    segments: 2, smoothness: 2.5, taper: 0.92
  }));
  const mastMesh = markNamedPart(makeMesh('clamp_yoke_mast', mastGeo, matIron));
  mastMesh.position.set(0, L.baseTopY + mastH * 0.5 - 0.004 * S, L.hingeZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  makeStrutBetween('yoke_rear_buttress_l', [-0.048 * S, L.baseTopY + 0.01 * S, -L.baseD * 0.44], [-0.048 * S, L.hingeY - 0.065 * S, L.hingeZ - 0.012 * S], [0.014 * S, 0.012 * S], matIron, { embed: 0.014 * S, parent: animGroup });
  makeStrutBetween('yoke_rear_buttress_r', [0.048 * S, L.baseTopY + 0.01 * S, -L.baseD * 0.44], [0.048 * S, L.hingeY - 0.065 * S, L.hingeZ - 0.012 * S], [0.014 * S, 0.012 * S], matIron, { embed: 0.014 * S, parent: animGroup });

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.056 * S, 0.058 * S, 0.007 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`yoke_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matIron);
    ear.position.set(sx * 0.058 * S, L.hingeY - 0.004 * S, L.hingeZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.082 * S], [0.015 * S, -0.082 * S], [0.015 * S, -0.072 * S],
    [0.011 * S, -0.070 * S], [0.011 * S, 0.070 * S],
    [0.015 * S, 0.072 * S], [0.015 * S, 0.082 * S], [0, 0.082 * S]
  ], 14);
  const hingePin = makeMesh('clamp_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'clamp_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.048 * S, 0.062 * S, 0.010 * S, 1, 2.4));
  const knuckle = makeMesh('clamp_arm_knuckle', knuckleGeo, matIron);
  knuckle.position.set(0, 0.002 * S, 0.012 * S);
  leverOffset.add(knuckle);
  knuckleGeo.dispose();

  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.038 * S, L.clampReachZ + 0.036 * S, 0.009 * S, 1, 2.4));
  const boomMesh = markNamedPart(makeMesh('clamp_arm_boom', boomGeo, matIron));
  boomMesh.position.set(0, 0.008 * S, L.clampReachZ * 0.5 + 0.012 * S);
  leverOffset.add(boomMesh);
  boomGeo.dispose();

  const railCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.205 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const railCross = makeMesh('clamp_offset_rail', railCrossGeo, matBrass);
  railCross.position.set(0, -0.016 * S, L.clampReachZ);
  leverOffset.add(railCross);
  railCrossGeo.dispose();

  for (const sx of [-1, 1]) {
    const adjScrew = makeMesh(`clamp_offset_screw_${sx > 0 ? 'l' : 'r'}`, thumbScrewGeo, matBrass);
    adjScrew.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    adjScrew.position.set(sx * 0.096 * S, -0.016 * S, L.clampReachZ);
    leverOffset.add(adjScrew);
  }
  thumbScrewGeo.dispose();

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.054 * S, 0.009 * S, 0.003 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const jaw = makeMesh(`clamp_jaw_${sz > 0 ? 'f' : 'b'}`, jawGeo, matSteel);
    jaw.position.set(0, -0.050 * S, L.clampReachZ + sz * 0.007 * S);
    leverOffset.add(jaw);
  }
  jawGeo.dispose();

  const activeFeatherGeo = makeFeatherGeo(0.155 * S, 0.032 * S, 0.005 * S, {
    segL: 6, ringPts: 6, droop: 0.004 * S, side: 'l', style: 'avian_organic'
  });
  const clampedVane = markNamedPart(makeMesh('clamped_feather_vane', activeFeatherGeo, matFeather));
  clampedVane.rotation.set(Math.PI * 0.5, Math.PI * 0.5, 0);
  clampedVane.position.set(-0.072 * S, -(L.hingeY - L.shaftY) + L.rShaft + 0.006 * S, L.clampReachZ);
  leverOffset.add(clampedVane);

  const vialFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const vialFrame = makeMesh('alignment_vial_bezel', vialFrameGeo, matBrass);
  vialFrame.position.set(0, 0.035 * S, L.clampReachZ * 0.68);
  leverOffset.add(vialFrame);
  vialFrameGeo.dispose();

  const vialCoreGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.068 * S, 10);
  const vialCore = makeMesh('alignment_vial_core', vialCoreGeo, matGlow, false);
  vialCore.rotation.z = Math.PI * 0.5;
  vialCore.position.set(0, 0.041 * S, L.clampReachZ * 0.68);
  leverOffset.add(vialCore);
  vialCoreGeo.dispose();

  const vialGlassGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.072 * S, 12);
  const vialGlass = makeMesh('alignment_vial_glass', vialGlassGeo, matGlass, false);
  vialGlass.rotation.z = Math.PI * 0.5;
  vialGlass.position.set(0, 0.041 * S, L.clampReachZ * 0.68);
  leverOffset.add(vialGlass);
  vialGlassGeo.dispose();

  const liftHandleGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.020 * S],
    [0.018 * S, 0.030 * S], [0.015 * S, 0.056 * S], [0.011 * S, 0.066 * S], [0, 0.068 * S]
  ], 14);
  const liftHandle = markNamedPart(makeMesh('clamp_lift_handle', liftHandleGeo, matDarkWood));
  liftHandle.rotation.x = 0.62;
  liftHandle.position.set(0, 0.020 * S, L.clampReachZ + 0.026 * S);
  leverOffset.add(liftHandle);
  liftHandleGeo.dispose();

  const shaftLen = L.baseW * 0.86;
  const shaftStartX = L.headstockX - L.headstockW * 0.45 - shaftLen;
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.92, 0.004 * S], [L.rShaft, 0.016 * S],
    [L.rShaft, shaftLen - 0.012 * S], [L.rShaft * 0.85, shaftLen], [0, shaftLen]
  ], 14);
  const arrowShaft = markNamedPart(makeMesh('loaded_arrow_shaft', shaftGeo, matDarkWood));
  arrowShaft.rotation.z = -Math.PI * 0.5;
  arrowShaft.position.set(shaftStartX, L.shaftY, L.shaftZ);
  animGroup.add(arrowShaft);
  shaftGeo.dispose();

  const nockGeo = makeRoundedBox(0.026 * S, L.rShaft * 2.1, L.rShaft * 2.1, 0.004 * S, 1, 2.3);
  const arrowNock = makeMesh('loaded_arrow_nock', nockGeo, matFeather);
  arrowNock.position.set(L.headstockX - L.headstockW * 0.45, L.shaftY, L.shaftZ);
  animGroup.add(arrowNock);
  nockGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.18, 0], [L.rShaft * 1.18, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const arrowFerrule = makeMesh('loaded_arrow_ferrule', ferruleGeo, matBrass);
  arrowFerrule.rotation.z = Math.PI * 0.5;
  arrowFerrule.position.set(shaftStartX + 0.016 * S, L.shaftY, L.shaftZ);
  animGroup.add(arrowFerrule);
  ferruleGeo.dispose();

  const broadheadPts = [
    [0.0, 0.0], [-0.018 * S, 0.022 * S], [-0.072 * S, 0.0], [-0.018 * S, -0.022 * S]
  ];
  const broadheadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(broadheadPts, 0.007 * S, 0.003 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const broadhead = markNamedPart(makeMesh('loaded_arrow_broadhead', broadheadGeo, matSteel));
  broadhead.position.set(shaftStartX + 0.004 * S, L.shaftY, L.shaftZ);
  animGroup.add(broadhead);
  broadheadGeo.dispose();

  for (const [vIdx, rollDeg, matV] of [[1, 120, matFeatherAlt], [2, -120, matFeatherAlt]]) {
    const rad = (rollDeg * Math.PI) / 180;
    const vane = makeMesh(`mounted_arrow_vane_${vIdx}`, activeFeatherGeo, matV);
    vane.position.set(
      -0.072 * S,
      L.shaftY + Math.cos(rad) * (L.rShaft + 0.004 * S),
      L.shaftZ + Math.sin(rad) * (L.rShaft + 0.004 * S)
    );
    vane.rotation.order = 'XYZ';
    vane.rotation.set(Math.PI * 0.5 - rad, Math.PI * 0.5, 0);
    animGroup.add(vane);
  }
  activeFeatherGeo.dispose();

  if (hasFletchingSupplies) {
    const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.016 * S, 0.115 * S, 0.005 * S, 1, 2.4));
    const trayRim = makeMesh('supply_tray_mat', trayRimGeo, matLeather);
    trayRim.position.set(L.trayX, L.baseTopY + 0.004 * S, L.trayZ);
    animGroup.add(trayRim);
    trayRimGeo.dispose();

    const jarX = L.trayX - 0.036 * S;
    const jarZ = L.trayZ;
    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.88, 0], [L.rJar, 0.012 * S], [L.rJar, 0.056 * S],
      [L.rJar * 0.62, 0.072 * S], [L.rJar * 0.62, 0.088 * S], [0, 0.088 * S]
    ], 14);
    const glueJar = markNamedPart(makeMesh('fletching_glue_jar', jarGeo, matGlass, false));
    glueJar.position.set(jarX, L.baseTopY + 0.009 * S, jarZ);
    animGroup.add(glueJar);
    jarGeo.dispose();

    const glueCoreGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.78, 0], [L.rJar * 0.84, 0.008 * S], [L.rJar * 0.84, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const glueCore = makeMesh('fletching_glue_liquid', glueCoreGeo, matGlue);
    glueCore.position.set(jarX, L.baseTopY + 0.013 * S, jarZ);
    animGroup.add(glueCore);
    glueCoreGeo.dispose();

    const jarCollarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.68, 0], [L.rJar * 0.68, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const jarCollar = makeMesh('fletching_glue_collar', jarCollarGeo, matBrass);
    jarCollar.position.set(jarX, L.baseTopY + 0.084 * S, jarZ);
    animGroup.add(jarCollar);
    jarCollarGeo.dispose();

    const brushGeo = makeTaperedTube([[0, 0, 0], [0.016 * S, 0.068 * S, 0.008 * S]], [0.005 * S, 0.003 * S], 6, 8);
    const glueBrush = makeMesh('fletching_glue_brush', brushGeo, matDarkWood);
    glueBrush.position.set(jarX, L.baseTopY + 0.088 * S, jarZ);
    animGroup.add(glueBrush);
    brushGeo.dispose();

    const spoolX = jarX + L.rJar + L.rSpool + 0.018 * S;
    const spoolGeo = makeLatheProfile([
      [0, 0], [L.rSpool, 0], [L.rSpool, 0.009 * S], [L.rSpool * 0.68, 0.011 * S],
      [L.rSpool * 0.68, 0.042 * S], [L.rSpool, 0.044 * S], [L.rSpool, 0.053 * S], [0, 0.053 * S]
    ], 14);
    const sinewSpool = markNamedPart(makeMesh('sinew_thread_spool', spoolGeo, matDarkWood));
    sinewSpool.position.set(spoolX, L.baseTopY + 0.009 * S, jarZ + 0.004 * S);
    animGroup.add(sinewSpool);
    spoolGeo.dispose();

    const threadGeo = new THREE.CylinderGeometry(L.rSpool * 0.86, L.rSpool * 0.86, 0.030 * S, 12);
    const sinewWrap = makeMesh('sinew_thread_wrap', threadGeo, matFeatherAlt);
    sinewWrap.position.set(spoolX, L.baseTopY + 0.035 * S, jarZ + 0.004 * S);
    animGroup.add(sinewWrap);
    threadGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.85, 0], [L.rCup, 0.010 * S], [L.rCup * 0.94, 0.072 * S],
      [L.rCup * 1.06, 0.080 * S], [L.rCup * 0.84, 0.080 * S], [L.rCup * 0.78, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const quillCup = markNamedPart(makeMesh('brass_quill_cup', cupGeo, matBrass));
    quillCup.position.set(L.cupX, L.baseTopY - 0.004 * S, L.cupZ);
    animGroup.add(quillCup);
    cupGeo.dispose();

    const spareFeatherGeo = makeFeatherGeo(0.118 * S, 0.026 * S, 0.0045 * S, {
      segL: 5, ringPts: 6, droop: 0.008 * S, side: 'r', style: 'avian_organic'
    });
    const featherSpecs = [
      [1, -0.008 * S, 0.005 * S, -0.22, 0.35, matFeather],
      [2, 0.007 * S, -0.006 * S, 0.18, 1.45, matFeatherAlt],
      [3, 0.002 * S, 0.008 * S, 0.12, -0.85, matFeather]
    ];
    for (const [fIdx, fx, fz, tiltZ, yawY, fMat] of featherSpecs) {
      const sp = makeMesh(`spare_feather_${fIdx}`, spareFeatherGeo, fMat);
      sp.position.set(L.cupX + fx, L.baseTopY + 0.044 * S, L.cupZ + fz);
      sp.rotation.set(-Math.PI * 0.5 + (rand() - 0.5) * 0.12, yawY, tiltZ);
      animGroup.add(sp);
    }
    spareFeatherGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.shaftY, L.shaftZ], [0, 0, 0], {
    accepts: ['projectile', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', leverOffset, [0, 0.056 * S, L.clampReachZ * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.baseTopY + 0.012 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_jig_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_jig_bounds',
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