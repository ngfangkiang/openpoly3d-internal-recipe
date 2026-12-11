// Asset: wooden_coffin_lid | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized hexagonal wooden coffin lid with stepped crown, forged iron cross-straps, flank carry rings, and swappable center emblem.

export const meta = {
  id: 'wooden_coffin_lid',
  name: 'Wooden Coffin Lid',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'coffin', 'lid', 'wood', 'gothic', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat lower-deck surface on the coffin lid for candles, skulls, or small pickups',
    front_entry: 'Head-end rim anchor facing +Z for alignment with crypt plinths or bases'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_oak',
      options: ['aged_oak', 'ebony_crypt', 'mossy_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lidLength: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.50,
      max: 2.20,
      step: 0.05
    },
    strapCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    emblemStyle: {
      type: 'select',
      group: 'structure',
      default: 'iron_cross',
      options: ['iron_cross', 'arcane_sigil', 'brass_plaque']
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
      label: 'Aged Oak Iron Cross Lid',
      values: { colorway: 'aged_oak', accentColor: '', lidLength: 1.88, strapCount: 3, emblemStyle: 'iron_cross', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mossy Reliquary Lid',
      values: { colorway: 'mossy_pine', accentColor: '', lidLength: 1.50, strapCount: 2, emblemStyle: 'brass_plaque', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ebony Crypt Lid',
      values: { colorway: 'ebony_crypt', accentColor: '', lidLength: 2.20, strapCount: 4, emblemStyle: 'iron_cross', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Sealed Crypt Lid',
      values: { colorway: 'ebony_crypt', accentColor: '#00E5FF', lidLength: 1.90, strapCount: 3, emblemStyle: 'arcane_sigil', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reinforced Epitaph Lid',
      values: { colorway: 'aged_oak', accentColor: '#FF9E2C', lidLength: 1.75, strapCount: 4, emblemStyle: 'brass_plaque', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_coffin_base',
    'crypt_stone_plinth',
    'iron_candelabra_stand',
    'dungeon_iron_chain_lock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_oak', 'ebony_crypt', 'mossy_pine'], 'aged_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lidLength = clamp(options.lidLength, 1.50, 2.20, 1.88);
  const strapCount = clampInt(options.strapCount, 2, 4, 3);
  const emblemStyle = pick(options.emblemStyle, ['iron_cross', 'arcane_sigil', 'brass_plaque'], 'iron_cross');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lidLength, strapCount, emblemStyle, nightMode, scale: scaleVal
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
    aged_oak:    { wood: '#8A5B36', darkWood: '#5D3B21', iron: '#3A414B', brass: '#CFA049', gem: '#FF9E2C', plaqueBg: '#4A311B' },
    ebony_crypt: { wood: '#483D39', darkWood: '#2F2826', iron: '#323842', brass: '#9CA8B8', gem: '#00E5FF', plaqueBg: '#262B33' },
    mossy_pine:  { wood: '#6A5A3E', darkWood: '#47432B', iron: '#3E4742', brass: '#B89B54', gem: '#4AD66D', plaqueBg: '#373B2A' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const len = lidLength * S;
  const halfL = len * 0.5;
  const halfW = 0.38 * S;
  const wHead = halfW * 0.64;
  const wFoot = halfW * 0.50;
  const zShoulder = halfL * 0.36;
  const battenH = 0.032 * S;
  const slabH = 0.068 * S;
  const slabBotY = battenH - 0.006 * S;
  const slabTopY = slabBotY + slabH;
  const crownInset = 0.072 * S;
  const crownH = 0.048 * S;
  const crownBotY = slabTopY - 0.006 * S;
  const crownTopY = crownBotY + crownH;
  const strapW = 0.054 * S;
  const strapH = 0.016 * S;
  const zEmblem = halfL * 0.24;
  const rRivet = 0.011 * S;
  const rHandle = 0.044 * S;
  const rGem = 0.026 * S;

  const L = strictLayout({
    S, len, halfL, halfW, wHead, wFoot, zShoulder,
    battenH, slabH, slabBotY, slabTopY,
    crownInset, crownH, crownBotY, crownTopY,
    strapW, strapH, zEmblem, rRivet, rHandle, rGem
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);
  const matWood = makeMat('mat_coffin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_coffin_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_coffin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_coffin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_coffin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coffin_wood) matByName.mat_coffin_wood.color.set(p.wood);
    if (matByName.mat_coffin_dark_wood) matByName.mat_coffin_dark_wood.color.set(p.darkWood);
    if (matByName.mat_coffin_iron) matByName.mat_coffin_iron.color.set(p.iron);
    if (matByName.mat_coffin_brass) matByName.mat_coffin_brass.color.set(p.brass);
    if (matByName.mat_coffin_gem) {
      matByName.mat_coffin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coffin_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_coffin_gem, gHex, 1.45);
    }
  });

  const evalHalfWidthAtZ = (z) => {
    if (z >= L.zShoulder) {
      const t = clamp((z - L.zShoulder) / Math.max(0.001, L.halfL - L.zShoulder), 0, 1, 0);
      return L.halfW + (L.wHead - L.halfW) * t;
    }
    const t = clamp((z + L.halfL) / Math.max(0.001, L.zShoulder + L.halfL), 0, 1, 0);
    return L.wFoot + (L.halfW - L.wFoot) * t;
  };

  const makeHexPolygon = (insetX, insetZ) => {
    const zH = L.halfL - insetZ;
    const zF = -L.halfL + insetZ;
    const zS = L.zShoulder;
    const wH = Math.max(0.08 * S, L.wHead - insetX);
    const wS = Math.max(0.12 * S, L.halfW - insetX);
    const wF = Math.max(0.07 * S, L.wFoot - insetX);
    return [
      [-wH, zH],
      [-wS, zS],
      [-wF, zF],
      [wF, zF],
      [wS, zS],
      [wH, zH]
    ];
  };

  const slabGeo = makeBeveledExtrude(makeHexPolygon(0, 0), L.slabH - 0.014 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  });
  slabGeo.rotateX(Math.PI * 0.5);
  const slabMesh = markNamedPart(makeMesh('coffin_lid_slab', slabGeo, matWood));
  slabMesh.position.set(0, L.slabBotY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const crownGeo = makeBeveledExtrude(
    makeHexPolygon(L.crownInset, L.crownInset * 1.15),
    L.crownH - 0.012 * S,
    0.006 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  );
  crownGeo.rotateX(Math.PI * 0.5);
  const crownMesh = markNamedPart(makeMesh('coffin_lid_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.crownBotY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const battenZs = [-L.halfL * 0.58, -L.halfL * 0.02, L.halfL * 0.48];
  for (const [bIdx, bz] of battenZs.entries()) {
    const bw = Math.max(0.18 * S, evalHalfWidthAtZ(bz) * 2 - 0.14 * S);
    const bGeo = makeRoundedBox(bw, L.battenH, 0.082 * S, 0.008 * S, 2, smoothVal);
    const bMesh = makeMesh(`coffin_batten_${bIdx + 1}`, bGeo, matDarkWood);
    bMesh.position.set(0, L.battenH * 0.5, bz);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  const plankXs = [-0.095 * S, 0, 0.095 * S];
  for (const [pIdx, px] of plankXs.entries()) {
    const pLen = (pIdx === 1 ? L.len - L.crownInset * 2.8 : L.len - L.crownInset * 3.5);
    const pGeo = makeRoundedBox(0.018 * S, 0.014 * S, pLen, 0.004 * S, 1, 2.5);
    const pMesh = makeMesh(`coffin_plank_rib_${pIdx + 1}`, pGeo, matDarkWood);
    const microTilt = (rand() - 0.5) * 0.018;
    pMesh.position.set(px, L.crownTopY + 0.001 * S, 0);
    pMesh.rotation.z = microTilt;
    animGroup.add(pMesh);
    pGeo.dispose();
  }

  const strapZPresets = {
    2: [-L.halfL * 0.52, L.halfL * 0.62],
    3: [-L.halfL * 0.60, -L.halfL * 0.14, L.halfL * 0.62],
    4: [-L.halfL * 0.70, -L.halfL * 0.34, -L.halfL * 0.04, L.halfL * 0.62]
  };
  const strapZs = strapZPresets[strapCount] || strapZPresets[3];
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sIdx, sz] of strapZs.entries()) {
    const outerHW = evalHalfWidthAtZ(sz);
    const crownHW = Math.max(0.08 * S, outerHW - L.crownInset + 0.008 * S);

    const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownHW * 2, L.strapH, L.strapW, 0.005 * S, 1, 2.6));
    const topBar = makeMesh(`coffin_strap_top_${sIdx + 1}`, topBarGeo, matIron);
    topBar.position.set(0, L.crownTopY + L.strapH * 0.5 - 0.003 * S, sz);
    animGroup.add(topBar);
    topBarGeo.dispose();

    const stepDropH = L.crownTopY - L.slabTopY + L.strapH + 0.008 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, stepDropH, L.strapW - 0.006 * S, 0.004 * S, 1, 2.6));
    const tabW = Math.max(0.04 * S, outerHW - crownHW + 0.016 * S);
    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabW, L.strapH, L.strapW - 0.004 * S, 0.005 * S, 1, 2.6));
    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.slabH * 0.78, L.strapW - 0.008 * S, 0.004 * S, 1, 2.6));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const step = makeMesh(`coffin_strap_step_${sIdx + 1}_${sideTag}`, stepGeo, matIron);
      step.position.set(sx * (crownHW - 0.004 * S), L.slabTopY + stepDropH * 0.5 - 0.008 * S, sz);
      animGroup.add(step);

      const tab = makeMesh(`coffin_strap_tab_${sIdx + 1}_${sideTag}`, tabGeo, matIron);
      tab.position.set(sx * (crownHW + tabW * 0.5 - 0.006 * S), L.slabTopY + L.strapH * 0.5 - 0.003 * S, sz);
      animGroup.add(tab);

      const lip = makeMesh(`coffin_strap_lip_${sIdx + 1}_${sideTag}`, lipGeo, matIron);
      lip.position.set(sx * (outerHW + 0.003 * S), L.slabBotY + L.slabH * 0.62, sz);
      animGroup.add(lip);

      const rTop = makeMesh(`coffin_strap_rivet_top_${sIdx + 1}_${sideTag}`, rivetGeo, matBrass);
      rTop.position.set(sx * (crownHW - 0.045 * S), L.crownTopY + L.strapH - 0.002 * S, sz);
      animGroup.add(rTop);

      const rRim = makeMesh(`coffin_strap_rivet_rim_${sIdx + 1}_${sideTag}`, rivetGeo, matBrass);
      rRim.position.set(sx * (outerHW - 0.028 * S), L.slabTopY + L.strapH - 0.002 * S, sz);
      animGroup.add(rRim);
    }
    stepGeo.dispose();
    tabGeo.dispose();
    lipGeo.dispose();
  }

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.slabH * 0.88, 0.056 * S, 0.009 * S, 1, 2.8));
  const corners = [
    ['head_l', L.wHead - 0.018 * S, L.halfL - 0.018 * S],
    ['head_r', -L.wHead + 0.018 * S, L.halfL - 0.018 * S],
    ['shoulder_l', L.halfW - 0.016 * S, L.zShoulder],
    ['shoulder_r', -L.halfW + 0.016 * S, L.zShoulder],
    ['foot_l', L.wFoot - 0.018 * S, -L.halfL + 0.018 * S],
    ['foot_r', -L.wFoot + 0.018 * S, -L.halfL + 0.018 * S]
  ];
  for (const [cTag, cx, cz] of corners) {
    const cap = makeMesh(`coffin_corner_${cTag}`, cornerGeo, matIron);
    cap.position.set(cx, L.slabBotY + L.slabH * 0.56, cz);
    animGroup.add(cap);

    const cRiv = makeMesh(`coffin_corner_rivet_${cTag}`, rivetGeo, matBrass);
    cRiv.position.set(cx, L.slabTopY + 0.008 * S, cz);
    animGroup.add(cRiv);
  }
  cornerGeo.dispose();

  const flankYaw = Math.atan2(L.halfW - L.wFoot, L.zShoulder + L.halfL);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.076 * S, 0.006 * S, 1, 2.8));
  const ringGeo = new THREE.TorusGeometry(L.rHandle, 0.010 * S, 8, 16);
  const handleZs = [-L.halfL * 0.44, -L.halfL * 0.04];

  for (const [hIdx, hz] of handleZs.entries()) {
    const hw = evalHalfWidthAtZ(hz);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const esc = makeMesh(`coffin_handle_plate_${hIdx + 1}_${sideTag}`, escutcheonGeo, matIron);
      esc.position.set(sx * (hw + 0.002 * S), L.slabBotY + L.slabH * 0.5, hz);
      esc.rotation.y = sx * flankYaw;
      animGroup.add(esc);

      const ring = makeMesh(`coffin_handle_ring_${hIdx + 1}_${sideTag}`, ringGeo, matBrass);
      ring.position.set(sx * (hw + 0.022 * S), L.slabBotY + L.slabH * 0.42, hz);
      ring.rotation.set(0, sx * flankYaw + Math.PI * 0.5, sx * 0.28);
      animGroup.add(ring);
    }
  }
  escutcheonGeo.dispose();
  ringGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));

  if (emblemStyle === 'iron_cross') {
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.30 * S, 0.006 * S, 1, 2.8));
    const vBar = markNamedPart(makeMesh('coffin_cross_vertical', vBarGeo, matIron));
    vBar.position.set(0, L.crownTopY + 0.009 * S, L.zEmblem);
    animGroup.add(vBar);
    vBarGeo.dispose();

    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.026 * S, 0.064 * S, 0.006 * S, 1, 2.8));
    const hBar = markNamedPart(makeMesh('coffin_cross_horizontal', hBarGeo, matIron));
    hBar.position.set(0, L.crownTopY + 0.011 * S, L.zEmblem + 0.045 * S);
    animGroup.add(hBar);
    hBarGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rGem * 1.32, L.rGem * 1.48, 0.018 * S, 8));
    const bezel = makeMesh('coffin_cross_bezel', bezelGeo, matBrass);
    bezel.position.set(0, L.crownTopY + 0.026 * S, L.zEmblem + 0.045 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const centerGem = markNamedPart(makeMesh('coffin_emblem_gem', gemGeo, matGem, false));
    centerGem.position.set(0, L.crownTopY + 0.040 * S, L.zEmblem + 0.045 * S);
    centerGem.scale.set(1.0, 0.72, 1.0);
    animGroup.add(centerGem);

    const tipOffsets = [[0, 0.125 * S], [0, -0.125 * S], [-0.088 * S, 0.045 * S], [0.088 * S, 0.045 * S]];
    for (const [tIdx, [tx, tz]] of tipOffsets.entries()) {
      const tipRiv = makeMesh(`coffin_cross_rivet_${tIdx + 1}`, rivetGeo, matBrass);
      tipRiv.position.set(tx, L.crownTopY + 0.024 * S, L.zEmblem + tz);
      animGroup.add(tipRiv);
    }
  } else if (emblemStyle === 'arcane_sigil') {
    const rOuter = 0.135 * S;
    const rInner = 0.105 * S;
    const octOuter = [];
    const octInner = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octOuter.push([Math.cos(a) * rOuter, Math.sin(a) * rOuter]);
      octInner.push([Math.cos(a) * rInner, Math.sin(a) * rInner]);
    }
    const ringFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octOuter, 0.020 * S, 0.005 * S, {
      axis: 'z', bevelSegments: 1, holes: [octInner]
    }));
    ringFrameGeo.rotateX(Math.PI * 0.5);
    const ringFrame = markNamedPart(makeMesh('coffin_sigil_frame', ringFrameGeo, matBrass));
    ringFrame.position.set(0, L.crownTopY + 0.011 * S, L.zEmblem);
    animGroup.add(ringFrame);
    ringFrameGeo.dispose();

    const discGeo = new THREE.CylinderGeometry(rInner + 0.004 * S, rInner + 0.008 * S, 0.014 * S, 16);
    const discMesh = markNamedPart(makeMesh('coffin_sigil_disc', discGeo, matIron));
    discMesh.position.set(0, L.crownTopY + 0.005 * S, L.zEmblem);
    animGroup.add(discMesh);
    discGeo.dispose();

    const matSigilDecal = makeCanvasDecal('mat_coffin_sigil_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#252A33';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = gemHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
        const px = w * 0.5 + Math.cos(a) * w * 0.32;
        const py = h * 0.5 + Math.sin(a) * h * 0.32;
        if (k === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.stroke();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.24,
      dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
      nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const dSize = rInner * 1.76;
    mountSurfaceDecal('coffin_sigil_decal', discMesh, matSigilDecal, [dSize, dSize], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const sigilGem = markNamedPart(makeMesh('coffin_emblem_gem', gemGeo, matGem, false));
    sigilGem.position.set(0, L.crownTopY + 0.028 * S, L.zEmblem);
    sigilGem.scale.set(1.1, 0.85, 1.1);
    animGroup.add(sigilGem);
  } else {
    const plaqueW = 0.24 * S;
    const plaqueD = 0.14 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, 0.020 * S, plaqueD, 0.006 * S, 1, 2.8));
    const plaqueMesh = markNamedPart(makeMesh('coffin_brass_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(0, L.crownTopY + 0.008 * S, L.zEmblem);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_coffin_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.plaqueBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#CFA049';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F2D08B';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('R.I.P.', w * 0.5, h * 0.44, w - 44);
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.fillStyle = '#CFA049';
      ctx2d.fillText('CRYPT IV', w * 0.5, h * 0.76, w - 44);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.28 });
    mountSurfaceDecal('coffin_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.82, plaqueD * 0.76], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pRiv = makeMesh(`coffin_plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        pRiv.position.set(sx * (plaqueW * 0.42), L.crownTopY + 0.019 * S, L.zEmblem + sz * (plaqueD * 0.38));
        animGroup.add(pRiv);
      }
    }

    const sealGem = markNamedPart(makeMesh('coffin_emblem_gem', gemGeo, matGem, false));
    sealGem.position.set(0, L.crownTopY + 0.022 * S, L.zEmblem + plaqueD * 0.54);
    sealGem.scale.set(0.75, 0.60, 0.75);
    animGroup.add(sealGem);
  }

  gemGeo.dispose();
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.012 * S, -L.halfL * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.battenH, L.halfL], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_coffin_lid',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}