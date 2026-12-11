// Asset: hibachi_charcoal_brazier | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hibachi_charcoal_brazier',
  name: 'Hibachi Charcoal Brazier',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cooking_station', 'heat_source', 'customizable_colorway'],
  sceneTags: ['hibachi', 'brazier', 'charcoal', 'grill', 'camping', 'outdoor', 'cooking', 'japanese', 'fire'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside firebox ash bed for charcoal bundles, embers, or fire VFX',
    top_stack: 'Center of the hinged cooking grate for kettles, pots, or skewers',
    slot_1: 'Side wooden rest ledge for teacups, seasoning jars, or small utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_brass',
      options: ['hinoki_brass', 'lacquer_vermilion', 'kuro_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    brazierWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.60,
      max: 0.96,
      step: 0.04
    },
    hasCookingGrate: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hinoki & Brass Hibachi',
      values: { colorway: 'hinoki_brass', accentColor: '', brazierWidth: 0.76, hasCookingGrate: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Kuro Firebox',
      values: { colorway: 'kuro_iron', accentColor: '', brazierWidth: 0.60, hasCookingGrate: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Vermilion Feast',
      values: { colorway: 'lacquer_vermilion', accentColor: '', brazierWidth: 0.96, hasCookingGrate: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glowing Embers',
      values: { colorway: 'kuro_iron', accentColor: '#FF6B1A', brazierWidth: 0.80, hasCookingGrate: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Hearth',
      values: { colorway: 'lacquer_vermilion', accentColor: '#FF9E2C', brazierWidth: 0.92, hasCookingGrate: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cast_iron_tetsubin_kettle',
    'binchotan_charcoal_basket',
    'camp_bamboo_skewer_tray',
    'folding_wooden_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_brass', 'lacquer_vermilion', 'kuro_iron'], 'hinoki_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const brazierWidth = clamp(options.brazierWidth, 0.60, 0.96, 0.76);
  const hasCookingGrate = options.hasCookingGrate !== undefined ? Boolean(options.hasCookingGrate) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, brazierWidth, hasCookingGrate, openAmount, nightMode, scale: scaleVal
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
    hinoki_brass:      { wood: '#A67244', darkWood: '#6E4726', brass: '#D4A24C', iron: '#3A414A', copper: '#B86B43', ash: '#9EA3AA', coal: '#2B2E33', ember: '#FF7A1A' },
    lacquer_vermilion: { wood: '#9E2B2B', darkWood: '#3A1D1B', brass: '#E2B44B', iron: '#2F343C', copper: '#C7784C', ash: '#A4A7AD', coal: '#25272C', ember: '#FF8C24' },
    kuro_iron:         { wood: '#4A3B31', darkWood: '#2E2621', brass: '#B68A45', iron: '#343A42', copper: '#9C5C3B', ash: '#969CA3', coal: '#22252A', ember: '#FF6418' }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_brass;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const bodyW = brazierWidth * S;
  const bodyD = 0.50 * S;
  const footH = 0.052 * S;
  const lowerW = bodyW - 0.024 * S;
  const lowerH = 0.145 * S;
  const lowerD = bodyD - 0.024 * S;
  const lowerBorder = 0.024 * S;
  const collarH = 0.024 * S;
  const upperH = 0.235 * S;
  const wallT = 0.048 * S;
  const cavityDepth = upperH * 0.78;
  const lowerY = footH + lowerH * 0.5;
  const collarY = footH + lowerH + collarH * 0.35;
  const upperBaseY = footH + lowerH + collarH * 0.55;
  const upperY = upperBaseY + upperH * 0.5;
  const rimY = upperBaseY + upperH;
  const cavityFloorY = rimY - cavityDepth;
  const drawerW = lowerW - lowerBorder * 2 - 0.012 * S;
  const drawerH = lowerH - lowerBorder * 2 - 0.012 * S;
  const drawerD = lowerD * 0.58;
  const drawerSlideMax = 0.17 * S;
  const shelfW = 0.145 * S;
  const shelfD = bodyD * 0.78;
  const shelfY = rimY - 0.036 * S;
  const lidHingeY = rimY + 0.014 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.022 * S;
  const grateW = bodyW - wallT * 1.15;
  const grateD = bodyD - wallT * 1.15;

  const L = strictLayout({
    S, bodyW, bodyD, footH, lowerW, lowerH, lowerD, lowerBorder,
    collarH, upperH, wallT, cavityDepth, lowerY, collarY, upperBaseY, upperY,
    rimY, cavityFloorY, drawerW, drawerH, drawerD, drawerSlideMax,
    shelfW, shelfD, shelfY, lidHingeY, lidHingeZ, grateW, grateD
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_hibachi_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_hibachi_darkwood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_hibachi_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hibachi_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matCopper = makeMat('mat_hibachi_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAsh = makeMat('mat_hibachi_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matCharcoal = makeMat('mat_hibachi_charcoal', 'stone_mineral', {
    color: pal.coal, roughness: 0.88, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_hibachi_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.05,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.55,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_brass;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_hibachi_wood) matByName.mat_hibachi_wood.color.set(p.wood);
    if (matByName.mat_hibachi_darkwood) matByName.mat_hibachi_darkwood.color.set(p.darkWood);
    if (matByName.mat_hibachi_brass) matByName.mat_hibachi_brass.color.set(p.brass);
    if (matByName.mat_hibachi_iron) matByName.mat_hibachi_iron.color.set(p.iron);
    if (matByName.mat_hibachi_copper) matByName.mat_hibachi_copper.color.set(p.copper);
    if (matByName.mat_hibachi_ash) matByName.mat_hibachi_ash.color.set(p.ash);
    if (matByName.mat_hibachi_charcoal) matByName.mat_hibachi_charcoal.color.set(p.coal);
    if (matByName.mat_hibachi_ember) {
      matByName.mat_hibachi_ember.color.set(eHex);
      setDayEmissive(matByName.mat_hibachi_ember, eHex, 0.55);
      setNightEmissive(matByName.mat_hibachi_ember, eHex, 1.65);
    }
  });

  // 1. Sculpted Corner Bracket Feet & Under-Skirt
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.012 * S, 0.095 * S, 0.012 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`hibachi_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.lowerW * 0.5 - 0.052 * S), L.footH * 0.5 + 0.004 * S, sz * (L.lowerD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const apronGeo = makeRoundedBox(L.lowerW - 0.11 * S, L.footH * 0.42, L.lowerD - 0.11 * S, 0.008 * S, { segments: 1, smoothness: smooth });
  const apronMesh = makeMesh('hibachi_base_apron', apronGeo, matIron);
  apronMesh.position.set(0, L.footH * 0.76, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // 2. Lower Drawer Cabinet (True Recessed Front Alcove)
  const lowerGeo = makeRecessedPanel(L.lowerW, L.lowerH, L.lowerD, L.lowerBorder, L.lowerD * 0.62, 0.010 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('hibachi_lower_cabinet', lowerGeo, matDarkWood));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  // Sliding Ash & Tool Drawer (Prismatic Slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ash_pivot', animGroup, [0, L.lowerY, L.lowerD * 0.5 - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_ash_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.70, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('hibachi_ash_drawer', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerAshGeo = makeSmoothBlob(L.drawerW * 0.24, { wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.8, scaleX: 1.45, scaleY: 0.22, scaleZ: 0.72, seed: 11 });
  const drawerAsh = makeMesh('hibachi_drawer_ash_bed', drawerAshGeo, matAsh);
  drawerAsh.position.set(0, -L.drawerH * 0.14, 0);
  drawerOffset.add(drawerAsh);
  drawerAshGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.056 * S, 0], [0.048 * S, -0.022 * S], [-0.048 * S, -0.022 * S], [-0.056 * S, 0]],
    0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const drawerEsc = makeMesh('hibachi_drawer_escutcheon', escGeo, matBrass);
  drawerEsc.position.set(0, 0, L.drawerD * 0.5 + 0.005 * S);
  drawerOffset.add(drawerEsc);
  escGeo.dispose();

  const pullGeo = makeTaperedTube(
    [[-0.034 * S, 0.004 * S, 0], [-0.034 * S, -0.018 * S, 0.018 * S], [0, -0.024 * S, 0.022 * S], [0.034 * S, -0.018 * S, 0.018 * S], [0.034 * S, 0.004 * S, 0]],
    0.0055 * S, 12, 8
  );
  const drawerPull = makeMesh('hibachi_drawer_pull', pullGeo, matIron);
  drawerPull.position.set(0, -0.002 * S, L.drawerD * 0.5 + 0.006 * S);
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  // 3. Stepped Brass Waist Collar
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.collarH, L.bodyD + 0.016 * S, 0.008 * S, { segments: 2, smoothness: smooth }));
  const collarMesh = markNamedPart(makeMesh('hibachi_waist_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4. Upper Firebox Vessel (Hollow Upward Cavity)
  const upperGeo = makeRecessedPanel(L.bodyW, L.upperH, L.bodyD, L.wallT, L.cavityDepth, 0.013 * S, { upAxis: '+y' });
  const upperMesh = markNamedPart(makeMesh('hibachi_firebox_body', upperGeo, matWood));
  upperMesh.position.set(0, L.upperY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Copper Inner Liner Rim (4 stepped strips around cavity edge, zero coplanar overlap)
  const rimThick = 0.012 * S;
  const rimW = 0.032 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, rimThick, rimW, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimW, rimThick, L.bodyD - rimW * 2 - 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  for (const [sz, tag] of [[-1, 'b'], [1, 'f']]) {
    const rFB = makeMesh(`hibachi_copper_rim_${tag}`, rimFBGeo, matCopper);
    rFB.position.set(0, L.rimY + rimThick * 0.35, sz * (L.bodyD * 0.5 - L.wallT * 0.52));
    animGroup.add(rFB);
  }
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const rLR = makeMesh(`hibachi_copper_rim_${tag}`, rimLRGeo, matCopper);
    rLR.position.set(sx * (L.bodyW * 0.5 - L.wallT * 0.52), L.rimY + rimThick * 0.35, 0);
    animGroup.add(rLR);
  }
  rimFBGeo.dispose(); rimLRGeo.dispose();

  // Corner Brass Brackets, Domed Rivets & Side Carrying Handles
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.upperH - 0.014 * S, 0.038 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`hibachi_corner_${cTag}`, cornerPostGeo, matBrass);
      corner.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.upperY, sz * (L.bodyD * 0.5 - 0.010 * S));
      animGroup.add(corner);

      for (const [ri, ryOff] of [[1, 0.30], [2, -0.30]]) {
        const riv = makeMesh(`hibachi_rivet_${cTag}_${ri}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.upperY + L.upperH * ryOff, sz * (L.bodyD * 0.5 + 0.009 * S));
        animGroup.add(riv);
      }
    }

    const rHandle = 0.044 * S;
    const roseGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.014 * S, 10));
    const rose = makeMesh(`hibachi_handle_rose_${sx > 0 ? 'l' : 'r'}`, roseGeo, matBrass);
    rose.rotation.z = Math.PI / 2;
    rose.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.upperY + 0.012 * S, 0);
    animGroup.add(rose);
    roseGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(rHandle, 0.0085 * S, 8, 14);
    const ring = markNamedPart(makeMesh(`hibachi_handle_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron));
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sx * 0.16;
    ring.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.upperY - 0.024 * S, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  cornerPostGeo.dispose(); rivetGeo.dispose();

  // Front Brass Kamon Crest Plaque Decal
  const matCrestDecal = makeCanvasDecal('mat_hibachi_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + Math.cos(a) * h * 0.14, h * 0.5 + Math.sin(a) * h * 0.14, h * 0.09, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('hibachi_front_crest', upperMesh, matCrestDecal, [0.19 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Brass Air-Intake Damper Louver (-Z)
  const ventW = Math.min(L.bodyW * 0.44, 0.32 * S);
  const ventH = 0.092 * S;
  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ventFrame = markNamedPart(makeMesh('hibachi_rear_vent_frame', ventFrameGeo, matBrass));
  ventFrame.position.set(0, L.upperY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.032 * S, 0.011 * S, 0.012 * S, 0.003 * S, { segments: 1, smoothness: 2.5 });
  for (const [si, sy] of [[1, 0.022], [2, 0], [3, -0.022]]) {
    const slat = makeMesh(`hibachi_rear_vent_slat_${si}`, slatGeo, matIron);
    slat.rotation.x = 0.28;
    slat.position.set(0, L.upperY + sy * S, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 5. Asymmetric Hero Accent (+X Left Side Wooden Ledge + Iron Hibashi Tongs)
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.028 * S, L.shelfD, 0.008 * S, { segments: 2, smoothness: smooth }));
  const shelfMesh = markNamedPart(makeMesh('hibachi_side_shelf', shelfGeo, matWood));
  shelfMesh.position.set(L.bodyW * 0.5 + L.shelfW * 0.5 - 0.012 * S, L.shelfY, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const [bi, bz] of [[1, -L.shelfD * 0.30], [2, L.shelfD * 0.30]]) {
    makeStrutBetween(
      `hibachi_shelf_brace_${bi}`,
      [L.bodyW * 0.5 - 0.008 * S, L.upperBaseY + 0.045 * S, bz],
      [L.bodyW * 0.5 + L.shelfW * 0.72, L.shelfY - 0.008 * S, bz],
      0.011 * S, matIron, { embed: 0.012 * S, parent: animGroup }
    );
  }

  // Hanging Iron Charcoal Tongs (Hibashi) on front-left of shelf
  const tongA = makeTaperedTube(
    [[0, 0, 0], [0.008 * S, -0.10 * S, 0.005 * S], [0.012 * S, -0.22 * S, 0.009 * S]],
    [0.006 * S, 0.005 * S, 0.004 * S], 10, 6
  );
  const tongB = makeTaperedTube(
    [[0, 0, 0], [0.016 * S, -0.10 * S, -0.006 * S], [0.024 * S, -0.22 * S, -0.011 * S]],
    [0.006 * S, 0.005 * S, 0.004 * S], 10, 6
  );
  const tongAnchorX = L.bodyW * 0.5 + L.shelfW - 0.014 * S;
  const tongAnchorZ = L.shelfD * 0.24;
  const tongMeshA = markNamedPart(makeMesh('hibachi_tongs_arm_a', tongA, matIron));
  tongMeshA.position.set(tongAnchorX, L.shelfY, tongAnchorZ);
  animGroup.add(tongMeshA);
  const tongMeshB = makeMesh('hibachi_tongs_arm_b', tongB, matIron);
  tongMeshB.position.set(tongAnchorX, L.shelfY, tongAnchorZ);
  animGroup.add(tongMeshB);
  tongA.dispose(); tongB.dispose();

  const hookGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 10);
  const hookMesh = makeMesh('hibachi_tongs_hook', hookGeo, matBrass);
  hookMesh.position.set(tongAnchorX, L.shelfY + 0.002 * S, tongAnchorZ);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // 6. Interior Ash Bed & Binchotan Charcoal Mound
  const ashGeo = makeSmoothBlob(Math.min(L.bodyW, L.bodyD) * 0.34, {
    wSeg: 14, hSeg: 8, amp: 0.07, freq: 3.2,
    scaleX: (L.bodyW - L.wallT * 2.1) / (Math.min(L.bodyW, L.bodyD) * 0.66),
    scaleY: 0.30,
    scaleZ: (L.bodyD - L.wallT * 2.1) / (Math.min(L.bodyW, L.bodyD) * 0.66),
    seed: 19
  });
  const ashMesh = markNamedPart(makeMesh('hibachi_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.cavityFloorY + 0.048 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const coalLogGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.145 * S, 6)));
  const coalPlacements = [
    [-0.12, 0.088, 0.05, 1.48, 0.42, 0.18, false],
    [0.11, 0.086, -0.06, 1.52, -0.55, -0.20, false],
    [-0.08, 0.084, -0.08, 1.56, 1.15, 0.14, false],
    [0.13, 0.085, 0.07, 1.45, -1.08, -0.15, false],
    [-0.03, 0.102, 0.02, 1.38, 0.25, 0.28, true],
    [0.04, 0.104, -0.02, 1.42, -0.45, -0.24, true],
    [0.0, 0.114, 0.01, 1.50, 0.92, 0.18, true]
  ];
  for (let i = 0; i < coalPlacements.length; i++) {
    const [cx, cy, cz, rx, ry, rz, isGlowing] = coalPlacements[i];
    const coal = makeMesh(
      isGlowing ? `hibachi_ember_log_${i + 1}` : `hibachi_charcoal_log_${i + 1}`,
      coalLogGeo,
      isGlowing ? matEmber : matCharcoal,
      !isGlowing
    );
    const jitter = (rand() - 0.5) * 0.05;
    coal.position.set(cx * (L.bodyW / (0.76 * S)) * S, L.cavityFloorY + cy * S, cz * S);
    coal.rotation.set(rx + jitter, ry + jitter, rz);
    animGroup.add(coal);
  }
  coalLogGeo.dispose();

  const emberChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (const [ei, ex, ez] of [[1, -0.06, -0.02], [2, 0.06, 0.03], [3, 0.0, -0.05]]) {
    const chunk = makeMesh(`hibachi_ember_coal_${ei}`, emberChunkGeo, matEmber, false);
    chunk.position.set(ex * S, L.cavityFloorY + 0.095 * S, ez * S);
    chunk.rotation.set(0.4 * ei, 0.9 * ei, 0.3 * ei);
    animGroup.add(chunk);
  }
  emberChunkGeo.dispose();

  // Optional Interior Iron Gotoku Trivet (When Cooking Grate Enabled)
  if (hasCookingGrate) {
    const rTrivet = 0.082 * S;
    const trivetRingGeo = new THREE.TorusGeometry(rTrivet, 0.0085 * S, 8, 16);
    const trivetRing = markNamedPart(makeMesh('hibachi_gotoku_ring', trivetRingGeo, matIron));
    trivetRing.rotation.x = Math.PI / 2;
    trivetRing.position.set(0, L.cavityFloorY + 0.148 * S, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    for (let ti = 0; ti < 3; ti++) {
      const ang = (ti * Math.PI * 2) / 3 + Math.PI / 6;
      const px = Math.cos(ang) * rTrivet;
      const pz = Math.sin(ang) * rTrivet;
      makeStrutBetween(
        `hibachi_gotoku_claw_${ti + 1}`,
        [px * 1.12, L.cavityFloorY + 0.052 * S, pz * 1.12],
        [px, L.cavityFloorY + 0.172 * S, pz],
        0.008 * S, matIron, { embed: 0.010 * S, parent: animGroup }
      );
    }
  }

  // 7. Hinged Upper Frame & Forged-Iron Cooking Grate (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Rear Hinge Knuckles
  const knuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 10);
  for (const [ki, kx] of [[1, -L.grateW * 0.34], [2, L.grateW * 0.34]]) {
    const knuckle = makeMesh(`hibachi_hinge_knuckle_${ki}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(kx, 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Outer Perimeter Guard Frame (Always mounted on lidPivot so hinge always articulates cleanly)
  const frameBarT = 0.014 * S;
  const grateCenterZ = L.bodyD * 0.5 - 0.022 * S;
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, frameBarT, frameBarT, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, frameBarT, L.grateD, 0.004 * S, { segments: 1, smoothness: 2.5 }));

  const frameBack = markNamedPart(makeMesh('hibachi_grate_frame_b', frameFBGeo, matIron));
  frameBack.position.set(0, 0, grateCenterZ - L.grateD * 0.5);
  lidOffset.add(frameBack);

  const frameFront = makeMesh('hibachi_grate_frame_f', frameFBGeo, matIron);
  frameFront.position.set(0, 0, grateCenterZ + L.grateD * 0.5);
  lidOffset.add(frameFront);

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const frameSide = makeMesh(`hibachi_grate_frame_${tag}`, frameLRGeo, matIron);
    frameSide.position.set(sx * (L.grateW * 0.5 - frameBarT * 0.5), 0, grateCenterZ);
    lidOffset.add(frameSide);
  }
  frameFBGeo.dispose(); frameLRGeo.dispose();

  // Front Wooden Lift Grip on Hinged Frame
  const liftGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: smooth }));
  const liftGrip = markNamedPart(makeMesh('hibachi_grate_lift_grip', liftGripGeo, matDarkWood));
  liftGrip.position.set(0, 0.006 * S, grateCenterZ + L.grateD * 0.5 + 0.018 * S);
  lidOffset.add(liftGrip);
  liftGripGeo.dispose();

  // Forged-Iron Grill Bars + Cross Brace (Toggled by hasCookingGrate)
  if (hasCookingGrate) {
    const barCount = Math.max(6, Math.round(brazierWidth * 11));
    const spanW = L.grateW - frameBarT * 2.4;
    const grillBarGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, L.grateD - frameBarT * 0.6, 8);
    for (let bi = 0; bi < barCount; bi++) {
      const u = barCount > 1 ? bi / (barCount - 1) : 0.5;
      const bx = -spanW * 0.5 + u * spanW;
      const bar = makeMesh(`hibachi_grill_bar_${bi + 1}`, grillBarGeo, matIron);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(bx, 0.003 * S, grateCenterZ);
      lidOffset.add(bar);
    }
    grillBarGeo.dispose();

    const crossBarGeo = new THREE.CylinderGeometry(0.0052 * S, 0.0052 * S, L.grateW - frameBarT * 0.6, 8);
    const crossBar = makeMesh('hibachi_grill_crossbar', crossBarGeo, matBrass);
    crossBar.rotation.z = Math.PI / 2;
    crossBar.position.set(0, -0.004 * S, grateCenterZ);
    lidOffset.add(crossBar);
    crossBarGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, grateCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + L.shelfW * 0.5 - 0.012 * S, L.shelfY + 0.014 * S, -L.shelfD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hibachi_body',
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