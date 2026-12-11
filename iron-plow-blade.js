// Asset: iron_plow_blade | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted curved moldboard, sharpened plowshare, landside plate, cast frog, optional oak beam stub & sickle coulter.
export const meta = {
  id: 'iron_plow_blade',
  name: 'Iron Plow Blade',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'agricultural_tool', 'customizable_colorway'],
  sceneTags: ['farm', 'blacksmith', 'forge', 'plow', 'iron', 'crafting', 'tool', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper standard collar or beam deck for stacking small tools or accessories',
    custom_hitch_mount: 'Front clevis or neck hitch point for attaching yoke chains or draft beams'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'weathered_bronze', 'tempered_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasBeamStub: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCoulter: {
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
      label: 'Forged Iron Field Plow',
      values: { colorway: 'forged_iron', accentColor: '', bladeLength: 1.05, hasBeamStub: true, hasCoulter: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Replacement Share',
      values: { colorway: 'tempered_steel', accentColor: '', bladeLength: 0.85, hasBeamStub: false, hasCoulter: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Bronze Deep-Furrow Plow',
      values: { colorway: 'weathered_bronze', accentColor: '', bladeLength: 1.35, hasBeamStub: true, hasCoulter: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Hearth-Tempered Forge Blade',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', bladeLength: 1.10, hasBeamStub: true, hasCoulter: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Steel Coulter Assembly',
      values: { colorway: 'tempered_steel', accentColor: '#00E5FF', bladeLength: 1.20, hasBeamStub: false, hasCoulter: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'blacksmith_quenching_trough',
    'wooden_ox_yoke',
    'forged_iron_ingot_stack',
    'farm_seed_sack_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'weathered_bronze', 'tempered_steel'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.85, 1.35, 1.05);
  const hasBeamStub = options.hasBeamStub !== undefined ? Boolean(options.hasBeamStub) : true;
  const hasCoulter = options.hasCoulter !== undefined ? Boolean(options.hasCoulter) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasBeamStub, hasCoulter, nightMode, scale: scaleVal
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
    forged_iron:      { iron: '#3A414A', cast: '#2C3138', edge: '#B8C4D0', brass: '#D4A24C', wood: '#8C5B32', ember: '#FF9E2C' },
    weathered_bronze: { iron: '#6B533B', cast: '#46382B', edge: '#D6B67C', brass: '#E0AE4F', wood: '#724928', ember: '#FF7B29' },
    tempered_steel:   { iron: '#566270', cast: '#37404A', edge: '#D4DFEB', brass: '#C49A45', wood: '#9C6B3F', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const lenZ = bladeLength * S;
  const soleH = 0.032 * S;
  const landX = -0.115 * S;
  const landThick = 0.028 * S;
  const landH = 0.21 * S;
  const landZFront = lenZ * 0.24;
  const landZRear = -lenZ * 0.44;
  const frogX = -0.025 * S;
  const frogY = soleH + 0.115 * S;
  const frogZ = -lenZ * 0.04;
  const stdTopY = soleH + 0.41 * S;
  const stdTopZ = lenZ * 0.07;
  const beamH = 0.088 * S;
  const beamW = 0.092 * S;
  const beamStartZ = -lenZ * 0.18;
  const beamEndZ = lenZ * 0.56;
  const beamY = stdTopY + beamH * 0.46;
  const rBolt = 0.014 * S;
  const rClevis = 0.044 * S;

  const L = strictLayout({
    S, lenZ, soleH, landX, landThick, landH, landZFront, landZRear,
    frogX, frogY, frogZ, stdTopY, stdTopZ,
    beamH, beamW, beamStartZ, beamEndZ, beamY, rBolt, rClevis,
    hasBeamStub: hasBeamStub ? 1 : 0,
    hasCoulter: hasCoulter ? 1 : 0
  });

  const matIron = makeMat('mat_plow_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.42, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matCast = makeMat('mat_plow_cast', 'stone_mineral', {
    color: pal.cast, roughness: 0.76, metalness: 0.14, hdrMetalness: 0.35,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matEdge = makeMat('mat_plow_edge', 'secondary_trim', {
    color: pal.edge, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_plow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_plow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matEmber = makeMat('mat_plow_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.18,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_plow_iron) matByName.mat_plow_iron.color.set(p.iron);
    if (matByName.mat_plow_cast) matByName.mat_plow_cast.color.set(p.cast);
    if (matByName.mat_plow_edge) matByName.mat_plow_edge.color.set(p.edge);
    if (matByName.mat_plow_brass) matByName.mat_plow_brass.color.set(p.brass);
    if (matByName.mat_plow_wood) matByName.mat_plow_wood.color.set(p.wood);
    if (matByName.mat_plow_ember) {
      matByName.mat_plow_ember.color.set(eHex);
      setDayEmissive(matByName.mat_plow_ember, eHex, 0.15);
      setNightEmissive(matByName.mat_plow_ember, eHex, 1.35);
    }
  });

  // 1. Sole Shoe & Heel Pad (grounded flat on y = 0)
  const soleLen = L.landZFront - L.landZRear + 0.08 * S;
  const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.soleH, soleLen, 0.008 * S, 2, 2.5));
  const soleMesh = markNamedPart(makeMesh('plow_sole_shoe', soleGeo, matCast));
  soleMesh.position.set(L.landX + 0.024 * S, L.soleH * 0.5, (L.landZFront + L.landZRear) * 0.5 + 0.02 * S);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.soleH * 1.45, 0.11 * S, 0.010 * S, 2, 2.4));
  const heelMesh = markNamedPart(makeMesh('plow_heel_pad', heelGeo, matIron));
  heelMesh.position.set(L.landX + 0.030 * S, L.soleH * 0.725, L.landZRear + 0.035 * S);
  animGroup.add(heelMesh);
  heelGeo.dispose();

  // 2. Vertical Landside Plate (flat stabilizing iron plate on -X)
  const landPts = [
    [L.landZRear, L.soleH * 0.7],
    [L.landZFront + 0.09 * S, L.soleH * 0.7],
    [L.landZFront + 0.02 * S, L.soleH + L.landH * 0.92],
    [L.landZRear + 0.04 * S, L.soleH + L.landH * 0.72],
    [L.landZRear, L.soleH + L.landH * 0.52]
  ];
  const landGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(landPts, L.landThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const landMesh = markNamedPart(makeMesh('plow_landside_plate', landGeo, matIron));
  landMesh.position.set(L.landX, 0, 0);
  animGroup.add(landMesh);
  landGeo.dispose();

  // 3. Sharpened Plowshare Blade & Bright Steel Cutting Edge (+Z nose sweeping to +X)
  const sharePts = [
    [-0.125 * S, L.lenZ * 0.48],
    [0.015 * S, L.lenZ * 0.44],
    [0.245 * S, L.lenZ * 0.05],
    [0.195 * S, -L.lenZ * 0.04],
    [-0.105 * S, L.lenZ * 0.16]
  ];
  const shareGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sharePts, 0.024 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const shareMesh = markNamedPart(makeMesh('plow_share_blade', shareGeo, matIron));
  shareMesh.position.set(0, L.soleH + 0.022 * S, 0);
  shareMesh.rotation.set(0.06, 0, -0.14);
  animGroup.add(shareMesh);
  shareGeo.dispose();

  const edgePts = [
    [-0.132 * S, L.lenZ * 0.51],
    [-0.088 * S, L.lenZ * 0.46],
    [0.258 * S, L.lenZ * 0.065],
    [0.232 * S, L.lenZ * 0.028],
    [-0.112 * S, L.lenZ * 0.43]
  ];
  const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, 0.016 * S, 0.005 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const edgeMesh = markNamedPart(makeMesh('plow_share_edge', edgeGeo, matEdge));
  edgeMesh.position.set(0.006 * S, L.soleH + 0.015 * S, 0.006 * S);
  edgeMesh.rotation.set(0.06, 0, -0.14);
  animGroup.add(edgeMesh);
  edgeGeo.dispose();

  // 4. Sculpted Curved Moldboard Wing (hero twisted loft sweeping from +Z nose to +X/-Z wingtip)
  const moldPath = [
    [-0.085 * S, L.soleH + 0.075 * S, L.lenZ * 0.34],
    [-0.015 * S, L.soleH + 0.135 * S, L.lenZ * 0.18],
    [0.085 * S, L.soleH + 0.215 * S, -L.lenZ * 0.02],
    [0.205 * S, L.soleH + 0.285 * S, -L.lenZ * 0.22],
    [0.295 * S, L.soleH + 0.325 * S, -L.lenZ * 0.39]
  ];
  const slabProfile = [
    [-0.5, -0.42], [0.5, -0.46], [0.56, 0.0], [0.5, 0.46], [-0.5, 0.42], [-0.56, 0.0]
  ];
  const moldStations = [
    { t: 0.00, profile: slabProfile, scaleX: 0.115 * S, scaleY: 0.026 * S, twistDeg: -14 },
    { t: 0.25, profile: slabProfile, scaleX: 0.215 * S, scaleY: 0.025 * S, twistDeg: 4 },
    { t: 0.55, profile: slabProfile, scaleX: 0.265 * S, scaleY: 0.024 * S, twistDeg: 22 },
    { t: 0.82, profile: slabProfile, scaleX: 0.235 * S, scaleY: 0.022 * S, twistDeg: 36 },
    { t: 1.00, profile: slabProfile, scaleX: 0.145 * S, scaleY: 0.018 * S, twistDeg: 46 }
  ];
  const moldGeo = bakeConvexEdgeHighlight(makeLoftSurface(moldPath, moldStations, {
    tubularSeg: 18,
    radialSeg: 12,
    normalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: true
  }));
  const moldMesh = markNamedPart(makeMesh('plow_moldboard', moldGeo, matIron));
  animGroup.add(moldMesh);
  moldGeo.dispose();

  // Moldboard top bright forged rim strip
  const rimPath = [
    [-0.070 * S, L.soleH + 0.135 * S, L.lenZ * 0.31],
    [0.025 * S, L.soleH + 0.235 * S, L.lenZ * 0.12],
    [0.145 * S, L.soleH + 0.325 * S, -L.lenZ * 0.12],
    [0.275 * S, L.soleH + 0.382 * S, -L.lenZ * 0.37]
  ];
  const rimGeo = makeTaperedTube(rimPath, [0.013 * S, 0.015 * S, 0.014 * S, 0.010 * S], 14, 8, {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
  });
  const rimMesh = markNamedPart(makeMesh('plow_moldboard_rim', rimGeo, matEdge));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 5. Central Cast-Iron Frog & Structural Rear Braces (rich back_34 & top_down silhouette)
  const frogGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.155 * S, 0.26 * S, 0.016 * S, 2, 2.3));
  const frogMesh = markNamedPart(makeMesh('plow_frog_body', frogGeo, matCast));
  frogMesh.position.set(L.frogX, L.frogY, L.frogZ);
  animGroup.add(frogMesh);
  frogGeo.dispose();

  const braceUpper = markNamedPart(makeStrutBetween(
    'plow_rear_brace_upper',
    [L.landX + 0.015 * S, L.soleH + L.landH * 0.62, L.landZRear + 0.08 * S],
    [0.215 * S, L.soleH + 0.295 * S, -L.lenZ * 0.26],
    [0.016 * S, 0.014 * S],
    matCast,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  ));

  const braceLower = markNamedPart(makeStrutBetween(
    'plow_rear_brace_lower',
    [L.frogX + 0.03 * S, L.frogY - 0.02 * S, L.frogZ - 0.07 * S],
    [0.165 * S, L.soleH + 0.195 * S, -L.lenZ * 0.18],
    [0.015 * S, 0.013 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  ));
  void braceUpper; void braceLower;

  const gussetPts = [
    [-0.08 * S, 0.0],
    [0.14 * S, 0.0],
    [0.11 * S, 0.12 * S],
    [-0.06 * S, 0.09 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const gussetMesh = markNamedPart(makeMesh('plow_gusset_rib', gussetGeo, matCast));
  gussetMesh.position.set(0.015 * S, L.soleH + 0.065 * S, L.frogZ - 0.06 * S);
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  // 6. Forged Vertical Standard Neck & Mounting Collar
  const stdPts = [
    [L.frogX - 0.015 * S, L.frogY + 0.02 * S, L.frogZ - 0.02 * S],
    [L.frogX - 0.020 * S, L.frogY + 0.14 * S, L.frogZ + 0.02 * S],
    [L.frogX - 0.020 * S, L.stdTopY - 0.04 * S, L.stdTopZ - 0.01 * S],
    [L.frogX - 0.020 * S, L.stdTopY + 0.015 * S, L.stdTopZ]
  ];
  const stdGeo = makeTaperedTube(stdPts, [0.042 * S, 0.038 * S, 0.036 * S, 0.040 * S], 12, 8, {
    profile: 'rect', aspect: 1.35, squareness: 0.65, normalHint: [0, 0, 1]
  });
  const stdMesh = markNamedPart(makeMesh('plow_standard_post', stdGeo, matIron));
  animGroup.add(stdMesh);
  stdGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.042 * S, 0.165 * S, 0.010 * S, 2, 2.5));
  const collarMesh = markNamedPart(makeMesh('plow_standard_collar', collarGeo, matBrass));
  collarMesh.position.set(L.frogX - 0.020 * S, L.stdTopY, L.stdTopZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 7. Forged Hearth-Ember Crest Medallion (localized <= 10% accent & nightMode hot-reload)
  const crestHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  const crestHousing = markNamedPart(makeMesh('plow_crest_housing', crestHousingGeo, matBrass));
  crestHousing.position.set(L.frogX - 0.020 * S, L.stdTopY - 0.095 * S, L.stdTopZ + 0.038 * S);
  animGroup.add(crestHousing);
  crestHousingGeo.dispose();

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const emberMesh = markNamedPart(makeMesh('plow_ember_core', emberGeo, matEmber, false));
  emberMesh.position.set(L.frogX - 0.020 * S, L.stdTopY - 0.095 * S, L.stdTopZ + 0.056 * S);
  emberMesh.scale.set(0.85, 1.15, 0.55);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // 8. Chunky 1.5x Forged Carriage Bolts & Rear Hex Nuts
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const boltPositions = [
    [1, -0.052 * S, L.soleH + 0.105 * S, L.lenZ * 0.25],
    [2, 0.032 * S, L.soleH + 0.165 * S, L.lenZ * 0.11],
    [3, 0.125 * S, L.soleH + 0.235 * S, -L.lenZ * 0.06],
    [4, L.landX - L.landThick * 0.45, L.soleH + L.landH * 0.58, L.landZFront - 0.04 * S],
    [5, L.landX - L.landThick * 0.45, L.soleH + L.landH * 0.48, L.landZRear + 0.09 * S],
    [6, L.landX - L.landThick * 0.45, L.soleH + L.landH * 0.24, L.frogZ]
  ];
  for (const [bIdx, bx, by, bz] of boltPositions) {
    const bolt = makeMesh(`plow_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.position.set(bx, by, bz);
    bolt.scale.set(1.0, 0.72, 1.0);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const nutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.016 * S, 6)));
  for (const [nIdx, ny, nz] of [[1, L.frogY + 0.03 * S, L.frogZ - 0.128 * S], [2, L.frogY - 0.03 * S, L.frogZ - 0.128 * S]]) {
    const nut = makeMesh(`plow_rear_nut_${nIdx}`, nutGeo, matBrass);
    nut.rotation.x = Math.PI * 0.5;
    nut.position.set(L.frogX, ny, nz);
    animGroup.add(nut);
  }
  nutGeo.dispose();

  // 9. Blacksmith Maker's Stamp Decal on Unobstructed Outer Landside (-X)
  const matStampDecal = makeCanvasDecal('mat_plow_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FORGE NO. 4', w * 0.5, h * 0.72, w - 52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('plow_landside_decal', landMesh, matStampDecal, [0.22 * S, 0.092 * S], {
    face: '-x',
    offsetUV: [-0.04 * S, -0.005 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Optional Oak Plow-Beam Stub, Iron U-Straps & Front Clevis Hitch (Structure Knob)
  let beamMeshRef = null;
  if (hasBeamStub) {
    const beamLen = L.beamEndZ - L.beamStartZ;
    const beamMidZ = (L.beamStartZ + L.beamEndZ) * 0.5;
    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, beamLen, 0.014 * S, 2, 2.35));
    beamMeshRef = markNamedPart(makeMesh('plow_oak_beam', beamGeo, matWood));
    beamMeshRef.position.set(L.frogX - 0.020 * S, L.beamY, beamMidZ);
    beamMeshRef.rotation.z = (rand() - 0.5) * 0.025;
    animGroup.add(beamMeshRef);
    beamGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.024 * S, L.beamH + 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const strapBoltGeo = new THREE.SphereGeometry(L.rBolt * 0.9, 8, 6);
    for (const [sIdx, sz] of [[1, L.stdTopZ - 0.052 * S], [2, L.stdTopZ + 0.052 * S], [3, L.beamEndZ - 0.075 * S]]) {
      const strap = makeMesh(`plow_beam_strap_${sIdx}`, strapGeo, matIron);
      strap.position.set(L.frogX - 0.020 * S, L.beamY, sz);
      animGroup.add(strap);

      for (const sx of [-1, 1]) {
        const sBolt = makeMesh(`plow_strap_bolt_${sIdx}_${sx > 0 ? 'l' : 'r'}`, strapBoltGeo, matBrass);
        sBolt.position.set(L.frogX - 0.020 * S + sx * (L.beamW * 0.5 + 0.014 * S), L.beamY, sz);
        animGroup.add(sBolt);
      }
    }
    strapGeo.dispose();
    strapBoltGeo.dispose();

    // Front Clevis Hitch Bracket, Pin & Ring
    const clevisJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.095 * S, 0.006 * S, 1, 2.6));
    for (const [jIdx, jy] of [[1, L.beamY + 0.032 * S], [2, L.beamY - 0.032 * S]]) {
      const jaw = makeMesh(`plow_clevis_jaw_${jIdx}`, clevisJawGeo, matIron);
      jaw.position.set(L.frogX - 0.020 * S, jy, L.beamEndZ + 0.025 * S);
      animGroup.add(jaw);
    }
    clevisJawGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.105 * S, 8);
    const pinMesh = markNamedPart(makeMesh('plow_clevis_pin', pinGeo, matBrass));
    pinMesh.position.set(L.frogX - 0.020 * S, L.beamY, L.beamEndZ + 0.052 * S);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    const hitchRingGeo = new THREE.TorusGeometry(L.rClevis, 0.011 * S, 8, 16);
    const hitchRing = markNamedPart(makeMesh('plow_hitch_ring', hitchRingGeo, matEdge));
    hitchRing.rotation.x = Math.PI * 0.5;
    hitchRing.position.set(L.frogX - 0.020 * S, L.beamY, L.beamEndZ + 0.092 * S);
    animGroup.add(hitchRing);
    hitchRingGeo.dispose();
  }

  // 11. Optional Vertical Sickle Coulter Knife & Mounting Arm (Structure Knob — zero floating with or without beam!)
  if (hasCoulter) {
    const coulterX = L.frogX - 0.020 * S;
    const coulterMountZ = hasBeamStub ? L.beamEndZ - 0.16 * S : L.stdTopZ + 0.015 * S;
    const coulterMountY = hasBeamStub ? L.beamY : L.stdTopY;
    const coulterTipZ = L.lenZ * 0.44;

    if (!hasBeamStub) {
      makeStrutBetween(
        'plow_coulter_arm',
        [coulterX, coulterMountY, coulterMountZ],
        [coulterX, coulterMountY - 0.015 * S, coulterTipZ - 0.04 * S],
        [0.024 * S, 0.020 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.062 * S, 0.008 * S, 2, 2.5));
    const clampZ = hasBeamStub ? coulterMountZ : coulterTipZ - 0.05 * S;
    const clampY = hasBeamStub ? coulterMountY : coulterMountY - 0.015 * S;
    const clampMesh = markNamedPart(makeMesh('plow_coulter_clamp', clampGeo, matBrass));
    clampMesh.position.set(coulterX, clampY, clampZ);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    makeStrutBetween(
      'plow_coulter_shank',
      [coulterX, clampY, clampZ],
      [coulterX, L.soleH + 0.21 * S, clampZ + 0.02 * S],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const coulterPts = [
      [clampZ + 0.048 * S, L.soleH + 0.22 * S],
      [clampZ + 0.010 * S, L.soleH + 0.22 * S],
      [clampZ - 0.012 * S, L.soleH + 0.065 * S],
      [clampZ + 0.042 * S, L.soleH + 0.028 * S],
      [clampZ + 0.078 * S, L.soleH + 0.095 * S]
    ];
    const coulterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coulterPts, 0.018 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const coulterMesh = markNamedPart(makeMesh('plow_coulter_knife', coulterGeo, matEdge));
    coulterMesh.position.set(coulterX, 0, 0);
    animGroup.add(coulterMesh);
    coulterGeo.dispose();
  }

  // 12. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.frogX - 0.020 * S, hasBeamStub ? L.beamY + L.beamH * 0.5 : L.stdTopY + 0.022 * S, L.stdTopZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_hitch_mount', animGroup, [
    L.frogX - 0.020 * S,
    hasBeamStub ? L.beamY : L.stdTopY,
    hasBeamStub ? L.beamEndZ + 0.135 * S : L.stdTopZ + 0.085 * S
  ], [0, 0, 0], {
    accepts: ['tool', 'prop_small'],
    provides: 'tool'
  });

  addAutoCollider([soleMesh, landMesh, shareMesh, moldMesh, frogMesh], {
    name: 'col_plow_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (beamMeshRef) {
    addAutoCollider(beamMeshRef, {
      name: 'col_plow_beam',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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