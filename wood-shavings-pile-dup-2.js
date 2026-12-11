// Asset: wood_shavings_pile | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Carpentry Sawdust & Curled Shavings Pile

export const meta = {
  id: 'wood_shavings_pile',
  name: 'Wood Shavings Pile',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'workshop_prop', 'customizable_colorway'],
  sceneTags: ['wood', 'shavings', 'sawdust', 'carpentry', 'workshop', 'crafting', 'resource', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the wood shavings mound for placing small workshop props or pickups',
    slot_1: 'Front-right cleared spot beside the shavings pile for a hand tool or wood block'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_pine',
      options: ['fresh_pine', 'warm_oak', 'cedar_workshop']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.40,
      step: 0.05
    },
    curlDensity: {
      type: 'select',
      group: 'structure',
      default: 'abundant',
      options: ['sparse', 'abundant', 'overflowing']
    },
    hasCarpenterTools: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fresh Pine Workshop Pile',
      values: { colorway: 'fresh_pine', accentColor: '', pileWidth: 1.05, curlDensity: 'abundant', hasCarpenterTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oak Sawdust Heap',
      values: { colorway: 'warm_oak', accentColor: '', pileWidth: 0.75, curlDensity: 'sparse', hasCarpenterTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overflowing Cedar Mill Pile',
      values: { colorway: 'cedar_workshop', accentColor: '', pileWidth: 1.40, curlDensity: 'overflowing', hasCarpenterTools: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Warm Amber Lantern Workshop',
      values: { colorway: 'cedar_workshop', accentColor: '#FF9E2C', pileWidth: 1.10, curlDensity: 'abundant', hasCarpenterTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unworked Shavings Mound',
      values: { colorway: 'warm_oak', accentColor: '#D4A24C', pileWidth: 1.25, curlDensity: 'overflowing', hasCarpenterTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'wood_plank_stack',
    'hand_plane_tool',
    'workshop_sawdust_broom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_pine', 'warm_oak', 'cedar_workshop'], 'fresh_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileWidth = clamp(options.pileWidth, 0.75, 1.40, 1.05);
  const curlDensity = pick(options.curlDensity, ['sparse', 'abundant', 'overflowing'], 'abundant');
  const hasCarpenterTools = options.hasCarpenterTools !== undefined ? Boolean(options.hasCarpenterTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileWidth, curlDensity, hasCarpenterTools, nightMode, scale: scaleVal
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
    fresh_pine: {
      sawdust: '#D6B07B',
      shavingLight: '#F3DFB6',
      shavingWarm: '#DFB67E',
      woodBlock: '#B6844E',
      bark: '#6E492A',
      planeBody: '#8E5A34',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      resin: '#FF9E2C',
      stampLabel: 'PINE A-1'
    },
    warm_oak: {
      sawdust: '#BA8F5D',
      shavingLight: '#E7CB98',
      shavingWarm: '#C99B63',
      woodBlock: '#9C6B3F',
      bark: '#5B3B22',
      planeBody: '#6E4726',
      steel: '#B2BEC9',
      brass: '#D9A74A',
      resin: '#FFB347',
      stampLabel: 'OAK NO.1'
    },
    cedar_workshop: {
      sawdust: '#B57B56',
      shavingLight: '#E6BD94',
      shavingWarm: '#C68860',
      woodBlock: '#9B5B3B',
      bark: '#553222',
      planeBody: '#733D26',
      steel: '#AEB9C6',
      brass: '#E2AF4E',
      resin: '#FF8A3D',
      stampLabel: 'CEDAR PRO'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_pine;
  const resinHex = resolveHex(accentColor, pal.resin);

  const S = scaleVal;
  const rMound = pileWidth * 0.46 * S;
  const moundH = (0.30 + (pileWidth - 0.75) * 0.14) * S;
  const curlCount = curlDensity === 'sparse' ? 8 : (curlDensity === 'overflowing' ? 20 : 14);
  const chipCount = curlDensity === 'sparse' ? 6 : (curlDensity === 'overflowing' ? 14 : 10);
  const lobeCount = curlDensity === 'overflowing' ? 4 : 2;
  const plankW = 0.28 * S;
  const plankH = 0.056 * S;
  const plankD = 0.16 * S;
  const planeL = 0.24 * S;
  const planeW = 0.088 * S;
  const planeH = 0.058 * S;
  const rKnob = 0.022 * S;
  const rWheel = 0.018 * S;

  const L = strictLayout({
    S, rMound, moundH, curlCount, chipCount, lobeCount,
    plankW, plankH, plankD, planeL, planeW, planeH, rKnob, rWheel,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matSawdust = makeMat('mat_sawdust_mound', 'wood_natural', {
    color: pal.sawdust, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cork', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
  });
  const matShavingLight = makeMat('mat_shaving_light', 'wood_natural', {
    color: pal.shavingLight, roughness: 0.66, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matShavingWarm = makeMat('mat_shaving_warm', 'wood_natural', {
    color: pal.shavingWarm, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodBlock = makeMat('mat_offcut_wood', 'wood_natural', {
    color: pal.woodBlock, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matBark = makeMat('mat_wood_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'bark', aoMode: 'warm'
  });
  const matPlaneBody = makeMat('mat_plane_body', 'primary_surface', {
    color: pal.planeBody, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matSteel = makeMat('mat_plane_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_plane_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matResin = makeMat('mat_amber_resin', 'emissive_core', {
    color: resinHex, roughness: 0.14, metalness: 0.12,
    emissive: resinHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: resinHex, dayEmissiveIntensity: 0.14,
    nightEmissive: resinHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_pine;
    const aHex = rHex(applied.accentColor, p.resin);
    if (matByName.mat_sawdust_mound) matByName.mat_sawdust_mound.color.set(p.sawdust);
    if (matByName.mat_shaving_light) matByName.mat_shaving_light.color.set(p.shavingLight);
    if (matByName.mat_shaving_warm) matByName.mat_shaving_warm.color.set(p.shavingWarm);
    if (matByName.mat_offcut_wood) matByName.mat_offcut_wood.color.set(p.woodBlock);
    if (matByName.mat_wood_bark) matByName.mat_wood_bark.color.set(p.bark);
    if (matByName.mat_plane_body) matByName.mat_plane_body.color.set(p.planeBody);
    if (matByName.mat_plane_steel) matByName.mat_plane_steel.color.set(p.steel);
    if (matByName.mat_plane_brass) matByName.mat_plane_brass.color.set(p.brass);
    if (matByName.mat_amber_resin) {
      matByName.mat_amber_resin.color.set(aHex);
      setDayEmissive(matByName.mat_amber_resin, aHex, 0.14);
      setNightEmissive(matByName.mat_amber_resin, aHex, 1.25);
    }
  });

  // Analytical mound height helper so curls and chips embed cleanly without floating
  const evalMoundY = (x, z) => {
    const nx = x / (L.rMound * 1.06);
    const nz = z / (L.rMound * 0.94);
    const d2 = nx * nx + nz * nz;
    if (d2 >= 1.0) return 0;
    const t = Math.sqrt(d2);
    return L.moundH * Math.pow(1 - t * t, 1.35);
  };

  // 1. Primary Sawdust Mound (Watertight Lathe Profile seated flush at y = 0)
  const mainProfile = [
    [0, 0],
    [L.rMound * 1.02, 0],
    [L.rMound * 0.94, L.moundH * 0.08],
    [L.rMound * 0.74, L.moundH * 0.34],
    [L.rMound * 0.48, L.moundH * 0.68],
    [L.rMound * 0.22, L.moundH * 0.93],
    [0, L.moundH]
  ];
  const mainMoundGeo = makeLatheProfile(mainProfile, 22, [1.06, 1.0, 0.94]);
  const mainMound = markNamedPart(makeMesh('sawdust_mound_main', mainMoundGeo, matSawdust));
  animGroup.add(mainMound);
  mainMoundGeo.dispose();

  // Secondary organic sawdust spill lobes (grounded flat at y = 0)
  const lobeSpecs = [
    { name: 'sawdust_lobe_fl', x: -L.rMound * 0.56, z: L.rMound * 0.38, r: L.rMound * 0.52, h: L.moundH * 0.44, sx: 1.12, sz: 0.88 },
    { name: 'sawdust_lobe_br', x: L.rMound * 0.48, z: -L.rMound * 0.44, r: L.rMound * 0.56, h: L.moundH * 0.50, sx: 0.92, sz: 1.10 },
    { name: 'sawdust_lobe_bl', x: -L.rMound * 0.46, z: -L.rMound * 0.42, r: L.rMound * 0.44, h: L.moundH * 0.36, sx: 1.08, sz: 0.94 },
    { name: 'sawdust_lobe_fr', x: L.rMound * 0.54, z: L.rMound * 0.32, r: L.rMound * 0.42, h: L.moundH * 0.34, sx: 1.04, sz: 0.90 }
  ];
  for (let i = 0; i < L.lobeCount; i++) {
    const lb = lobeSpecs[i];
    const lbProfile = [
      [0, 0],
      [lb.r, 0],
      [lb.r * 0.86, lb.h * 0.14],
      [lb.r * 0.56, lb.h * 0.58],
      [lb.r * 0.24, lb.h * 0.92],
      [0, lb.h]
    ];
    const lbGeo = makeLatheProfile(lbProfile, 14, [lb.sx, 1.0, lb.sz]);
    const lbMesh = markNamedPart(makeMesh(lb.name, lbGeo, matSawdust));
    lbMesh.position.set(lb.x, 0, lb.z);
    animGroup.add(lbMesh);
    lbGeo.dispose();
  }

  // 2. Sculpted Curled Wood Shaving Ribbons (Spiral Tapered Ribbon Tubes)
  for (let i = 0; i < L.curlCount; i++) {
    const goldenAng = i * 2.39996 + 0.35;
    const radFrac = i < 3 ? (0.12 + i * 0.10) : (0.28 + ((i * 0.173) % 0.62));
    const cx = Math.cos(goldenAng) * L.rMound * radFrac;
    const cz = Math.sin(goldenAng) * L.rMound * radFrac * 0.90;
    const surfY = evalMoundY(cx, cz);

    const turns = 1.25 + (i % 3) * 0.32;
    const rCurlOuter = (0.046 + (i % 4) * 0.008) * S;
    const ribbonW = (0.022 + (i % 3) * 0.005) * S;
    const curlLift = (0.036 + (i % 3) * 0.012) * S;
    const pts = [];
    const radii = [];
    const segs = 12;
    for (let k = 0; k <= segs; k++) {
      const u = k / segs;
      const theta = u * turns * Math.PI * 2;
      const rNow = rCurlOuter * (1.0 - 0.58 * u);
      const px = Math.cos(theta) * rNow;
      const pz = Math.sin(theta) * rNow;
      const py = u * curlLift + Math.sin(u * Math.PI) * 0.014 * S;
      pts.push([px, py, pz]);
      radii.push(ribbonW * (0.55 + 0.45 * Math.sin(u * Math.PI)));
    }

    const curlGeo = makeTaperedTube(pts, radii, 14, 5, {
      profile: 'ribbon',
      aspect: 0.16,
      capEnds: true,
      normalHint: [0, 1, 0]
    });
    const curlMat = i % 2 === 0 ? matShavingLight : matShavingWarm;
    const curlMesh = makeMesh(`wood_shaving_curl_${i + 1}`, curlGeo, curlMat);
    const yPlace = Math.max(0.016 * S, surfY - 0.010 * S);
    curlMesh.position.set(cx, yPlace, cz);
    const slopeTiltX = (cz / (L.rMound + 0.001)) * 0.34 + (rand() - 0.5) * 0.14;
    const slopeTiltZ = -(cx / (L.rMound + 0.001)) * 0.34 + (rand() - 0.5) * 0.14;
    curlMesh.rotation.set(slopeTiltX, goldenAng + (rand() - 0.5) * 0.8, slopeTiltZ);
    animGroup.add(curlMesh);
    curlGeo.dispose();
  }

  // 3. Scattered Perimeter Wood Chips & Bark Chunks (Zero floor-dip)
  const chipGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < L.chipCount; i++) {
    const ang = (i / L.chipCount) * Math.PI * 2 + 0.22 + (rand() - 0.5) * 0.25;
    const dist = L.rMound * (0.76 + (i % 3) * 0.16);
    const x = Math.cos(ang) * dist;
    const z = Math.sin(ang) * dist * 0.92;
    const baseSurfY = evalMoundY(x, z);
    const chip = makeMesh(`wood_chip_${i + 1}`, chipGeo, i % 3 === 0 ? matBark : (i % 2 === 0 ? matShavingWarm : matShavingLight));
    const sx = 0.85 + (i % 3) * 0.24;
    const sz = 0.80 + ((i + 1) % 3) * 0.26;
    chip.scale.set(sx, 1.0, sz);
    chip.position.set(x, Math.max(0.009 * S, baseSurfY - 0.003 * S), z);
    chip.rotation.set(0, ang + 0.5, 0);
    animGroup.add(chip);
  }
  chipGeo.dispose();

  const barkChunkGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085 * S, 0.038 * S, 0.056 * S, 0.010 * S, 1, 2.2)));
  const barkPlacements = [
    [-L.rMound * 0.62, L.rMound * 0.54, 0.45],
    [L.rMound * 0.24, -L.rMound * 0.72, 1.85]
  ];
  for (let i = 0; i < barkPlacements.length; i++) {
    const [bx, bz, byaw] = barkPlacements[i];
    const bSurf = evalMoundY(bx, bz);
    const barkMesh = markNamedPart(makeMesh(`bark_chunk_${i + 1}`, barkChunkGeo, matBark));
    barkMesh.position.set(bx, Math.max(0.019 * S, bSurf + 0.004 * S), bz);
    barkMesh.rotation.set(0, byaw, 0);
    animGroup.add(barkMesh);
  }
  barkChunkGeo.dispose();

  // Subtle amber wood-resin bead nestled near crest (localized <=10% accent & night glow)
  const resinGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
  const resinBead = markNamedPart(makeMesh('amber_resin_bead', resinGeo, matResin, false));
  const rx = -0.09 * S;
  const rz = 0.14 * S;
  resinBead.position.set(rx, Math.max(0.022 * S, evalMoundY(rx, rz) + 0.006 * S), rz);
  resinBead.scale.set(1.15, 0.78, 1.0);
  animGroup.add(resinBead);
  resinGeo.dispose();

  // 4. Optional Offcut Lumber Blocks + Stylized Carpenter's Hand Plane
  if (hasCarpenterTools) {
    // Offcut plank 1 (front-left, grounded flat at y = 0, outside mound crest)
    const plankGeo = makeRoundedBox(L.plankW, L.plankH, L.plankD, 0.008 * S, 2, L.smoothness);
    const offcutFront = markNamedPart(makeMesh('offcut_plank_front', plankGeo, matWoodBlock));
    const fpx = -L.rMound * 0.72;
    const fpz = L.rMound * 0.68;
    offcutFront.position.set(fpx, L.plankH * 0.5, fpz);
    offcutFront.rotation.y = 0.34;
    animGroup.add(offcutFront);

    // Lumber grade stencil decal on front offcut plank (+Y unobstructed top face)
    const matLumberDecal = makeCanvasDecal('mat_lumber_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4B2E18';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#4B2E18';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.stampLabel, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('lumber_grade_stamp', offcutFront, matLumberDecal, [L.plankW * 0.66, L.plankD * 0.56], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: offcutFront
    });

    // Offcut plank 2 (back-right counterbalance for 360-degree polish)
    const offcutBack = markNamedPart(makeMesh('offcut_plank_back', plankGeo, matWoodBlock));
    offcutBack.position.set(L.rMound * 0.74, L.plankH * 0.5, -L.rMound * 0.58);
    offcutBack.rotation.y = -0.52;
    animGroup.add(offcutBack);
    plankGeo.dispose();

    // Stylized Carpenter's Hand Plane resting cleanly at front-right (y = 0)
    const planeGroup = new THREE.Group();
    planeGroup.name = 'carpenter_hand_plane';
    planeGroup.position.set(L.rMound * 0.76, 0, L.rMound * 0.62);
    planeGroup.rotation.y = -0.58;
    animGroup.add(planeGroup);

    // Plane sole & recessed throat bed
    const planeSoleGeo = makeRecessedPanel(L.planeW, L.planeH, L.planeL, 0.014 * S, L.planeH * 0.42, 0.007 * S, { upAxis: '+y' });
    const planeSole = markNamedPart(makeMesh('hand_plane_body', planeSoleGeo, matPlaneBody));
    planeSole.position.set(0, L.planeH * 0.5, 0);
    planeGroup.add(planeSole);
    planeSoleGeo.dispose();

    // Brushed steel cutting iron blade angled 45 deg out of throat
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planeW * 0.62, 0.095 * S, 0.008 * S, 0.002 * S, 1, 2.8));
    const planeBlade = markNamedPart(makeMesh('hand_plane_blade', bladeGeo, matSteel));
    planeBlade.position.set(0, L.planeH * 0.92, -0.008 * S);
    planeBlade.rotation.x = -0.72;
    planeGroup.add(planeBlade);
    bladeGeo.dispose();

    // Brass lever cap clamping the blade
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.planeW * 0.56, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const leverCap = makeMesh('hand_plane_lever_cap', capGeo, matBrass);
    leverCap.position.set(0, L.planeH * 0.88, 0.004 * S);
    leverCap.rotation.x = -0.72;
    planeGroup.add(leverCap);
    capGeo.dispose();

    // Brass depth-adjustment wheel behind blade
    const wheelProfile = [
      [0, -0.006 * S],
      [L.rWheel, -0.006 * S],
      [L.rWheel, 0.006 * S],
      [0, 0.006 * S]
    ];
    const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile(wheelProfile, 14));
    const adjWheel = makeMesh('hand_plane_adjust_wheel', wheelGeo, matBrass);
    adjWheel.position.set(0, L.planeH * 0.86, -0.036 * S);
    adjWheel.rotation.x = 0.35;
    planeGroup.add(adjWheel);
    wheelGeo.dispose();

    // Front turned hardwood toe knob
    const knobProfile = [
      [0, 0],
      [L.rKnob * 0.65, 0],
      [L.rKnob * 0.48, 0.016 * S],
      [L.rKnob, 0.042 * S],
      [L.rKnob * 0.85, 0.064 * S],
      [0, 0.072 * S]
    ];
    const knobGeo = makeLatheProfile(knobProfile, 14);
    const frontKnob = makeMesh('hand_plane_front_knob', knobGeo, matBark);
    frontKnob.position.set(0, L.planeH * 0.82, L.planeL * 0.32);
    planeGroup.add(frontKnob);
    knobGeo.dispose();

    // Rear ergonomic tote handle
    const totePts = [
      [0, L.planeH * 0.78, -L.planeL * 0.34],
      [0, L.planeH * 1.48, -L.planeL * 0.42],
      [0, L.planeH * 2.02, -L.planeL * 0.30],
      [0, L.planeH * 2.15, -L.planeL * 0.16]
    ];
    const toteGeo = makeTaperedTube(totePts, [0.015 * S, 0.014 * S, 0.013 * S, 0.011 * S], 10, 8, {
      profile: 'round',
      capEnds: true
    });
    const rearTote = makeMesh('hand_plane_rear_tote', toteGeo, matBark);
    planeGroup.add(rearTote);
    toteGeo.dispose();

    // Fresh curling wood ribbon emerging directly from the hand plane throat
    const freshPts = [];
    const freshRadii = [];
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      const th = u * 1.35 * Math.PI * 2;
      const rr = (0.028 * (1 - 0.45 * u)) * S;
      freshPts.push([
        Math.sin(u * Math.PI) * 0.012 * S,
        L.planeH * 0.84 + u * 0.056 * S + Math.sin(th) * rr * 0.45,
        0.014 * S + Math.cos(th) * rr * 0.75
      ]);
      freshRadii.push((0.018 * (0.6 + 0.4 * Math.sin(u * Math.PI))) * S);
    }
    const freshCurlGeo = makeTaperedTube(freshPts, freshRadii, 12, 5, {
      profile: 'ribbon',
      aspect: 0.15,
      capEnds: true,
      normalHint: [1, 0, 0]
    });
    const freshCurl = makeMesh('hand_plane_fresh_curl', freshCurlGeo, matShavingLight);
    planeGroup.add(freshCurl);
    freshCurlGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.moundH * 0.94, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.rMound * 0.85, 0, L.rMound * 0.65], [0, -0.5, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wood_shavings_pile',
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