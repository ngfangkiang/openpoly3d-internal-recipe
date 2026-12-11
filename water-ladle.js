// Asset: water_ladle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Artisan hollow-carved wooden & brass water ladle with curved handle, optional spring water fill, and carved rest cradle.
export const meta = {
  id: 'water_ladle',
  name: 'Artisan Water Ladle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'handheld_utensil', 'liquid_scoop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'water', 'ladle', 'dipper', 'wood', 'bamboo', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Mid-handle grip anchor for character hand pickup or tool mounting',
    interior_socket: 'Inside the ladle bowl for water VFX, herbs, or floating petals',
    hang_loop: 'Rear handle eyelet for hanging on a camp rack or wooden peg'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_brass',
      options: ['cedar_brass', 'bamboo_zen', 'hammered_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.26,
      max: 0.52,
      step: 0.02
    },
    hasWaterFill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRestStand: {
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
      label: 'Cedar & Brass Water Ladle',
      values: { colorway: 'cedar_brass', accentColor: '', handleLength: 0.38, hasWaterFill: true, hasRestStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Camp Dipper',
      values: { colorway: 'bamboo_zen', accentColor: '', handleLength: 0.26, hasWaterFill: false, hasRestStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long-Reach Spring Ladle',
      values: { colorway: 'hammered_copper', accentColor: '', handleLength: 0.52, hasWaterFill: true, hasRestStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Spring Ladle',
      values: { colorway: 'bamboo_zen', accentColor: '#00E5FF', handleLength: 0.40, hasWaterFill: true, hasRestStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Copper Dipper',
      values: { colorway: 'hammered_copper', accentColor: '#FF9E2C', handleLength: 0.44, hasWaterFill: true, hasRestStand: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_water_bucket',
    'bamboo_water_spout',
    'camp_iron_kettle',
    'carved_wooden_mug'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeRoundedBox, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_brass', 'bamboo_zen', 'hammered_copper'], 'cedar_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.26, 0.52, 0.38);
  const hasWaterFill = options.hasWaterFill !== undefined ? Boolean(options.hasWaterFill) : true;
  const hasRestStand = options.hasRestStand !== undefined ? Boolean(options.hasRestStand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasWaterFill, hasRestStand, nightMode, scale: scaleVal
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
    cedar_brass: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      metal: '#D4A24C',
      iron: '#3A414A',
      cord: '#5A3A22',
      water: '#68CFF0',
      waterDeep: '#2A89B0',
      petal: '#FFF1D6',
      bead: '#00E5FF'
    },
    bamboo_zen: {
      wood: '#C7A667',
      woodDark: '#8C6E3B',
      metal: '#9C8354',
      iron: '#3E454D',
      cord: '#3B6E4C',
      water: '#7ADAF2',
      waterDeep: '#3296B3',
      petal: '#FFD1DC',
      bead: '#4AE8D0'
    },
    hammered_copper: {
      wood: '#7A4C2E',
      woodDark: '#52321E',
      metal: '#C97348',
      iron: '#3A3E46',
      cord: '#8C3B32',
      water: '#74D2F4',
      waterDeep: '#2E7FA6',
      petal: '#FFE4B5',
      bead: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_brass;
  const beadHex = resolveHex(accentColor, pal.bead);

  const S = scaleVal;
  const handleLen = handleLength * S;
  const rBowlOuter = 0.088 * S;
  const rBowlBase = 0.064 * S;
  const wallT = 0.011 * S;
  const rBowlInner = rBowlOuter - wallT;
  const bowlH = 0.098 * S;
  const bowlZ = handleLen * 0.34;
  const rHandleBase = 0.0145 * S;
  const rHandleMid = 0.0125 * S;
  const rHandleTip = 0.0165 * S;
  const handleAttachY = bowlH * 0.64;
  const handleAttachZ = bowlZ - rBowlOuter + 0.012 * S;
  const handleEndZ = bowlZ - rBowlOuter - handleLen;
  const handleMidZ = (handleAttachZ + handleEndZ) * 0.50;
  const handlePeakY = bowlH * 0.86;
  const handleEndY = bowlH * 0.72;
  const restZ = bowlZ - rBowlOuter - handleLen * 0.58;
  const restSaddleY = handlePeakY - 0.008 * S;

  const L = strictLayout({
    S,
    handleLen,
    rBowlOuter,
    rBowlBase,
    wallT,
    rBowlInner,
    bowlH,
    bowlZ,
    rHandleBase,
    rHandleMid,
    rHandleTip,
    handleAttachY,
    handleAttachZ,
    handleEndZ,
    handleMidZ,
    handlePeakY,
    handleEndY,
    restZ,
    restSaddleY
  });

  const matWood = makeMat('mat_ladle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_ladle_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_ladle_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ladle_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matCord = makeMat('mat_ladle_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matWaterDeep = makeMat('mat_ladle_water_deep', 'primary_surface', {
    color: pal.waterDeep,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beadHex,
    emissiveIntensity: nightMode ? 0.18 : 0.0,
    dayEmissive: beadHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: beadHex,
    nightEmissiveIntensity: 0.18,
    nightUseAccent: true
  });
  const matWaterSurface = makeMat('mat_ladle_water_surface', 'glass_clear', {
    color: pal.water,
    roughness: 0.09,
    metalness: 0.14,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const matPetal = makeMat('mat_ladle_petal', 'secondary_trim', {
    color: pal.petal,
    roughness: 0.48,
    metalness: 0.02
  });
  const matBead = makeMat('mat_ladle_bead', 'emissive_core', {
    color: beadHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: beadHex,
    emissiveIntensity: nightMode ? 1.30 : 0.16,
    dayEmissive: beadHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beadHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_brass;
    const bHex = rHex(applied.accentColor, p.bead);
    if (matByName.mat_ladle_wood) matByName.mat_ladle_wood.color.set(p.wood);
    if (matByName.mat_ladle_wood_dark) matByName.mat_ladle_wood_dark.color.set(p.woodDark);
    if (matByName.mat_ladle_metal) matByName.mat_ladle_metal.color.set(p.metal);
    if (matByName.mat_ladle_iron) matByName.mat_ladle_iron.color.set(p.iron);
    if (matByName.mat_ladle_cord) matByName.mat_ladle_cord.color.set(p.cord);
    if (matByName.mat_ladle_water_surface) matByName.mat_ladle_water_surface.color.set(p.water);
    if (matByName.mat_ladle_petal) matByName.mat_ladle_petal.color.set(p.petal);
    if (matByName.mat_ladle_water_deep) {
      matByName.mat_ladle_water_deep.color.set(p.waterDeep);
      setDayEmissive(matByName.mat_ladle_water_deep, bHex, 0.0);
      setNightEmissive(matByName.mat_ladle_water_deep, bHex, 0.18);
    }
    if (matByName.mat_ladle_bead) {
      matByName.mat_ladle_bead.color.set(bHex);
      setDayEmissive(matByName.mat_ladle_bead, bHex, 0.16);
      setNightEmissive(matByName.mat_ladle_bead, bHex, 1.30);
    }
  });

  // 1. Primary Hollow Ladle Bowl (watertight double-walled lathe profile)
  const bowlSeg = lodSeg(26, 16);
  const bowlProfile = [
    [0, 0],
    [L.rBowlBase * 0.84, 0],
    [L.rBowlBase, 0.008 * S],
    [L.rBowlOuter * 0.90, L.bowlH * 0.28],
    [L.rBowlOuter, L.bowlH * 0.66],
    [L.rBowlOuter * 0.99, L.bowlH * 0.93],
    [L.rBowlOuter - L.wallT * 0.35, L.bowlH],
    [L.rBowlInner + 0.002 * S, L.bowlH * 0.97],
    [L.rBowlInner, L.bowlH * 0.82],
    [L.rBowlOuter * 0.83 - L.wallT, L.bowlH * 0.38],
    [L.rBowlBase * 0.72, L.wallT * 1.25],
    [0, L.wallT]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, bowlSeg);
  const bowlMesh = markNamedPart(makeMesh('ladle_bowl', bowlGeo, matWood));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 2. Sculpted Pouring Spout Lip (+Z front rim)
  const spoutProfile = [
    [-0.022 * S, 0.006 * S],
    [-0.017 * S, -0.008 * S],
    [0, -0.012 * S],
    [0.017 * S, -0.008 * S],
    [0.022 * S, 0.006 * S],
    [0.015 * S, 0.007 * S],
    [0.010 * S, -0.003 * S],
    [0, -0.005 * S],
    [-0.010 * S, -0.003 * S],
    [-0.015 * S, 0.007 * S]
  ];
  const spoutGeo = makeLoftSurface(
    [
      [0, L.bowlH * 0.86, L.bowlZ + L.rBowlOuter - 0.012 * S],
      [0, L.bowlH * 0.91, L.bowlZ + L.rBowlOuter + 0.006 * S],
      [0, L.bowlH * 0.96, L.bowlZ + L.rBowlOuter + 0.022 * S]
    ],
    [
      { t: 0.0, profile: spoutProfile, scaleX: 1.05, scaleY: 1.05 },
      { t: 0.55, profile: spoutProfile, scaleX: 0.88, scaleY: 0.92 },
      { t: 1.0, profile: spoutProfile, scaleX: 0.62, scaleY: 0.74 }
    ],
    { tubularSeg: lodSeg(8, 5), normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const spoutMesh = markNamedPart(makeMesh('ladle_spout', spoutGeo, matWood));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 3. Twin Exterior Brass/Copper Barrel Hoops
  const makeHoopGeo = (rInner, yBot, yTop, thick) => {
    const ch = thick * 0.28;
    const pts = [
      [rInner, yBot],
      [rInner + thick - ch, yBot],
      [rInner + thick, yBot + ch],
      [rInner + thick, yTop - ch],
      [rInner + thick - ch, yTop],
      [rInner, yTop],
      [rInner, yBot]
    ];
    return bakeConvexEdgeHighlight(makeLatheProfile(pts, bowlSeg));
  };
  const hoopLowGeo = makeHoopGeo(L.rBowlOuter * 0.89, L.bowlH * 0.22, L.bowlH * 0.34, 0.0065 * S);
  const hoopLow = markNamedPart(makeMesh('ladle_hoop_lower', hoopLowGeo, matMetal));
  hoopLow.position.set(0, 0, L.bowlZ);
  animGroup.add(hoopLow);
  hoopLowGeo.dispose();

  const hoopHighGeo = makeHoopGeo(L.rBowlOuter * 0.985, L.bowlH * 0.72, L.bowlH * 0.84, 0.0068 * S);
  const hoopHigh = markNamedPart(makeMesh('ladle_hoop_upper', hoopHighGeo, matMetal));
  hoopHigh.position.set(0, 0, L.bowlZ);
  animGroup.add(hoopHigh);
  hoopHighGeo.dispose();

  // 4. Hoop Side Rivets (chunky 1.5x vinyl hardware)
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const hRivet = makeMesh(`ladle_hoop_rivet_${idx + 1}`, rivetGeo, matIron);
    hRivet.position.set(sx * (L.rBowlOuter * 0.985 + 0.006 * S), L.bowlH * 0.78, L.bowlZ);
    animGroup.add(hRivet);
  }

  // 5. Rear Handle Mounting Saddle Plate & Ferrule Socket
  const saddleGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.062 * S, 0.044 * S, 0.007 * S, 0.24, 0.06, { segX: 8, segY: 6, oval: 0.35 }));
  const saddleMesh = markNamedPart(makeMesh('ladle_saddle_plate', saddleGeo, matMetal));
  saddleMesh.position.set(0, L.handleAttachY, L.bowlZ - L.rBowlOuter - 0.001 * S);
  saddleMesh.rotation.y = Math.PI;
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  for (const [rIdx, rx, ry] of [
    [1, -0.021 * S, 0.011 * S],
    [2, 0.021 * S, 0.011 * S],
    [3, -0.021 * S, -0.011 * S],
    [4, 0.021 * S, -0.011 * S]
  ]) {
    const rMesh = makeMesh(`ladle_rivet_${rIdx}`, rivetGeo, matIron);
    rMesh.position.set(rx, L.handleAttachY + ry, L.bowlZ - L.rBowlOuter - 0.004 * S);
    animGroup.add(rMesh);
  }

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleBase * 1.48, 0],
    [L.rHandleBase * 1.48, 0.007 * S],
    [L.rHandleBase * 1.24, 0.014 * S],
    [L.rHandleBase * 1.18, 0.042 * S],
    [L.rHandleBase * 1.02, 0.046 * S],
    [0, 0.046 * S]
  ], lodSeg(16, 10)));
  const ferruleMesh = markNamedPart(makeMesh('ladle_ferrule', ferruleGeo, matMetal));
  ferruleMesh.position.set(0, L.handleAttachY, L.bowlZ - L.rBowlOuter + 0.006 * S);
  ferruleMesh.rotation.x = -Math.PI * 0.5 + 0.14;
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // 6. Ergonomic Swept Wooden Handle
  const handlePts = [
    [0, L.handleAttachY, L.handleAttachZ],
    [0, L.handleAttachY + 0.014 * S, L.bowlZ - L.rBowlOuter - L.handleLen * 0.22],
    [0, L.handlePeakY, L.handleMidZ],
    [0, L.handlePeakY - 0.004 * S, L.bowlZ - L.rBowlOuter - L.handleLen * 0.76],
    [0, L.handleEndY, L.handleEndZ]
  ];
  const handleRadii = [
    L.rHandleBase,
    L.rHandleMid * 1.02,
    L.rHandleMid,
    L.rHandleMid * 1.12,
    L.rHandleTip
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(20, 12), lodSeg(14, 10), {
    profile: 'round',
    aspect: 0.84,
    normalHint: [0, 1, 0],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('ladle_handle', handleGeo, matWoodDark));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 7. Helical Woven Cord Grip Wrap & Flanking Brass Grip Rings
  const gripZStart = L.bowlZ - L.rBowlOuter - L.handleLen * 0.28;
  const gripZEnd = L.bowlZ - L.rBowlOuter - L.handleLen * 0.52;
  const gripCenterY = L.handlePeakY - 0.002 * S;
  const wrapPts = [];
  const wrapSamples = lodSeg(42, 26);
  const turns = 4.5;
  for (let i = 0; i <= wrapSamples; i++) {
    const t = i / wrapSamples;
    const ang = t * Math.PI * 2 * turns;
    const zPos = gripZStart + (gripZEnd - gripZStart) * t;
    const yArch = gripCenterY - Math.pow((t - 0.5) * 2, 2) * 0.004 * S;
    const rX = L.rHandleMid + 0.0022 * S;
    const rY = L.rHandleMid * 0.84 + 0.0022 * S;
    wrapPts.push([Math.cos(ang) * rX, yArch + Math.sin(ang) * rY, zPos]);
  }
  const gripWrapGeo = makeTaperedTube(wrapPts, 0.0036 * S, lodSeg(40, 24), 6, { capEnds: true });
  const gripWrap = markNamedPart(makeMesh('ladle_grip_wrap', gripWrapGeo, matCord));
  animGroup.add(gripWrap);
  gripWrapGeo.dispose();

  const gripRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandleMid * 0.82, 0],
    [L.rHandleMid * 1.24, 0],
    [L.rHandleMid * 1.28, 0.004 * S],
    [L.rHandleMid * 1.28, 0.010 * S],
    [L.rHandleMid * 1.24, 0.014 * S],
    [L.rHandleMid * 0.82, 0.014 * S],
    [L.rHandleMid * 0.82, 0]
  ], lodSeg(14, 10)));
  const gripRingF = makeMesh('ladle_grip_ring_f', gripRingGeo, matMetal);
  gripRingF.position.set(0, gripCenterY - 0.003 * S, gripZStart + 0.006 * S);
  gripRingF.rotation.x = -Math.PI * 0.5;
  animGroup.add(gripRingF);

  const gripRingB = makeMesh('ladle_grip_ring_b', gripRingGeo, matMetal);
  gripRingB.position.set(0, gripCenterY - 0.002 * S, gripZEnd - 0.006 * S);
  gripRingB.rotation.x = Math.PI * 0.5;
  animGroup.add(gripRingB);
  gripRingGeo.dispose();

  // 8. Sculpted Pommel Cap, Hanging Eyelet Ring & Glowing Spirit-Water Talisman Bead
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleTip * 1.12, 0],
    [L.rHandleTip * 1.18, 0.010 * S],
    [L.rHandleTip * 1.08, 0.022 * S],
    [L.rHandleTip * 0.68, 0.032 * S],
    [0, 0.035 * S]
  ], lodSeg(16, 10)));
  const pommelMesh = markNamedPart(makeMesh('ladle_pommel_cap', pommelGeo, matMetal));
  pommelMesh.position.set(0, L.handleEndY + 0.002 * S, L.handleEndZ + 0.010 * S);
  pommelMesh.rotation.x = -Math.PI * 0.5 - 0.14;
  animGroup.add(pommelMesh);
  pommelGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.012 * S, 0.0034 * S, 8, 14);
  const eyeletMesh = markNamedPart(makeMesh('ladle_hang_ring', eyeletGeo, matIron));
  eyeletMesh.position.set(0, L.handleEndY - 0.002 * S, L.handleEndZ - 0.026 * S);
  eyeletMesh.rotation.y = Math.PI * 0.5;
  animGroup.add(eyeletMesh);
  eyeletGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 0)));
  const talismanBead = markNamedPart(makeMesh('ladle_talisman_bead', beadGeo, matBead, false));
  talismanBead.position.set(0, L.handleAttachY + L.rHandleBase * 1.25, L.bowlZ - L.rBowlOuter - 0.018 * S);
  talismanBead.rotation.set(0.35, 0.75, 0.2);
  animGroup.add(talismanBead);
  beadGeo.dispose();
  rivetGeo.dispose();

  // 9. Artisan Maker Crest Decal on Side of Ladle Bowl (between lower & upper hoops)
  const matStampDecal = makeCanvasDecal('mat_ladle_stamp_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#52341A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 10, r * 0.46, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 32, r * 0.46, Math.PI * 1.15, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING', cx, cy - 22, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.14 });

  mountSurfaceDecal('ladle_maker_stamp', bowlMesh, matStampDecal, [0.036 * S, 0.036 * S], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, 0.002 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Optional Spring Water Fill (opaque deep water + glossy surface meniscus + ripple + petals)
  if (hasWaterFill) {
    const rWater = L.rBowlInner - 0.003 * S;
    const waterY = L.bowlH * 0.71;

    const waterDeepGeo = makeLatheProfile([
      [0, L.wallT + 0.004 * S],
      [L.rBowlBase * 0.66, L.wallT + 0.004 * S],
      [rWater * 0.96, waterY - 0.006 * S],
      [0, waterY - 0.006 * S]
    ], lodSeg(20, 12));
    const waterDeep = markNamedPart(makeMesh('ladle_water_base', waterDeepGeo, matWaterDeep, false));
    waterDeep.position.set(0, 0, L.bowlZ);
    animGroup.add(waterDeep);
    waterDeepGeo.dispose();

    const waterSurfGeo = makeLatheProfile([
      [0, waterY],
      [rWater * 0.98, waterY + 0.0018 * S],
      [rWater, waterY + 0.004 * S],
      [0, waterY + 0.002 * S]
    ], lodSeg(22, 14));
    const waterSurf = markNamedPart(makeMesh('ladle_water_surface', waterSurfGeo, matWaterSurface, false));
    waterSurf.position.set(0, 0, L.bowlZ);
    animGroup.add(waterSurf);
    waterSurfGeo.dispose();

    const ripplePts = [];
    const ripSeg = lodSeg(18, 12);
    for (let i = 0; i < ripSeg; i++) {
      const a = (i / ripSeg) * Math.PI * 2;
      ripplePts.push([Math.cos(a) * rWater * 0.46, waterY + 0.0035 * S, L.bowlZ + Math.sin(a) * rWater * 0.46]);
    }
    const rippleGeo = makeTaperedTube(ripplePts, 0.0018 * S, ripSeg, 6, { closed: true });
    const rippleMesh = makeMesh('ladle_water_ripple', rippleGeo, matWaterSurface, false);
    animGroup.add(rippleMesh);
    rippleGeo.dispose();

    const petalGeo = makeBeveledExtrude(
      [[-0.009 * S, 0], [-0.004 * S, 0.011 * S], [0.004 * S, 0.011 * S], [0.009 * S, 0], [0, -0.009 * S]],
      0.0026 * S, 0.0008 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    );
    for (const [pIdx, px, pz, rotY] of [
      [1, 0.018 * S, 0.014 * S, 0.65],
      [2, -0.022 * S, -0.012 * S, 2.35]
    ]) {
      const petal = makeMesh(`ladle_petal_${pIdx}`, petalGeo, matPetal, false);
      petal.position.set(px, waterY + 0.0045 * S, L.bowlZ + pz);
      petal.rotation.y = rotY;
      animGroup.add(petal);
    }
    petalGeo.dispose();
  }

  // 11. Optional Carved Wooden Rest Cradle & Hanging Braided Cord Loop
  if (hasRestStand) {
    const standW = 0.082 * S;
    const standH = Math.max(0.045 * S, L.restSaddleY - L.rHandleMid * 0.72);
    const notchDepth = 0.014 * S;
    const notchHalfW = L.rHandleMid * 1.18;
    const standPts = [
      [-standW * 0.50, 0],
      [standW * 0.50, 0],
      [standW * 0.42, standH],
      [notchHalfW, standH],
      [notchHalfW * 0.55, standH - notchDepth],
      [-notchHalfW * 0.55, standH - notchDepth],
      [-notchHalfW, standH],
      [-standW * 0.42, standH]
    ];
    const standGeo = makeBeveledExtrude(standPts, 0.032 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 2
    });
    const standMesh = markNamedPart(makeMesh('ladle_rest_cradle', standGeo, matWood));
    standMesh.position.set(0, 0, L.restZ);
    animGroup.add(standMesh);
    standGeo.dispose();

    const footGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.058 * S, 0.005 * S, 2, 2.4);
    for (const [fIdx, sx] of [-1, 1].entries()) {
      const foot = makeMesh(`ladle_rest_foot_${fIdx === 0 ? 'r' : 'l'}`, footGeo, matWoodDark);
      foot.position.set(sx * standW * 0.36, 0.007 * S, L.restZ);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW * 0.52, 0.009 * S, 0.038 * S, 0.003 * S, 1, 2.6));
    const inlay = makeMesh('ladle_rest_inlay', inlayGeo, matMetal);
    inlay.position.set(0, standH * 0.40, L.restZ);
    animGroup.add(inlay);
    inlayGeo.dispose();

    const cordPts = [
      [0, L.handleEndY - 0.004 * S, L.handleEndZ - 0.034 * S],
      [0.010 * S, L.handleEndY - 0.022 * S, L.handleEndZ - 0.056 * S],
      [0, L.handleEndY - 0.044 * S, L.handleEndZ - 0.064 * S],
      [-0.010 * S, L.handleEndY - 0.022 * S, L.handleEndZ - 0.056 * S],
      [0, L.handleEndY - 0.004 * S, L.handleEndZ - 0.034 * S]
    ];
    const cordLoopGeo = makeTaperedTube(cordPts, 0.0034 * S, lodSeg(16, 10), 6, { capEnds: true });
    const cordLoop = markNamedPart(makeMesh('ladle_cord_loop', cordLoopGeo, matCord));
    animGroup.add(cordLoop);
    cordLoopGeo.dispose();

    const cordBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.008 * S, 0)));
    const cordBead = makeMesh('ladle_cord_bead', cordBeadGeo, matBead, false);
    cordBead.position.set(0, L.handleEndY - 0.044 * S, L.handleEndZ - 0.064 * S);
    animGroup.add(cordBead);
    cordBeadGeo.dispose();
  }

  // 12. Standard Semantic Sockets & Analytical Collider
  addSocket('grip', animGroup, [0, gripCenterY, (gripZStart + gripZEnd) * 0.5], [Math.PI * 0.5, 0, 0], {
    provides: 'tool'
  });
  addSocket('interior_socket', animGroup, [0, L.bowlH * 0.72, L.bowlZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('hang_loop', animGroup, [0, L.handleEndY - 0.002 * S, L.handleEndZ - 0.026 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladle_body',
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