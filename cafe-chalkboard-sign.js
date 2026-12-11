// Asset: cafe_chalkboard_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized artisan A-frame cafe chalkboard sign with recessed dual-sided slate boards,
// brass hinges, folding side stays, optional chalk tray, and gooseneck overhead lamp.

export const meta = {
  id: 'cafe_chalkboard_sign',
  name: 'Cafe Chalkboard Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'signage_display', 'light_source', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'chalkboard', 'sign', 'a_frame', 'street', 'cozy', 'menu', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex ridge of the A-frame for clip-on flags, mini garlands, or seasonal toppers',
    slot_1: 'Front chalk tray ledge for small cafe props, cups, or extra chalk accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'bistro_espresso', 'coastal_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.04
    },
    hasOverheadLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTray: {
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
      label: 'Warm Walnut Bistro',
      values: { colorway: 'warm_walnut', accentColor: '', boardWidth: 0.72, hasOverheadLamp: true, hasChalkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Slate',
      values: { colorway: 'coastal_cream', accentColor: '', boardWidth: 0.56, hasOverheadLamp: false, hasChalkTray: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Espresso Menu',
      values: { colorway: 'bistro_espresso', accentColor: '', boardWidth: 0.92, hasOverheadLamp: true, hasChalkTray: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Evening Glow Cafe',
      values: { colorway: 'bistro_espresso', accentColor: '#FF9E2C', boardWidth: 0.76, hasOverheadLamp: true, hasChalkTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Coastal Dayboard',
      values: { colorway: 'coastal_cream', accentColor: '#3B8C5A', boardWidth: 0.84, hasOverheadLamp: false, hasChalkTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_cafe_bistro_table',
    'sidewalk_potted_olive_tree',
    'hanging_coffee_shop_sign',
    'artisan_espresso_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'bistro_espresso', 'coastal_cream'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.56, 0.92, 0.72);
  const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
  const hasChalkTray = options.hasChalkTray !== undefined ? Boolean(options.hasChalkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasOverheadLamp, hasChalkTray, nightMode, scale: scaleVal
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
    warm_walnut:     { wood: '#8D5B34', woodDark: '#613C20', slate: '#262B30', brass: '#D4A24C', iron: '#3A414A', enamel: '#2E6F40', bulb: '#FF9E2C' },
    bistro_espresso: { wood: '#4D3222', woodDark: '#332016', slate: '#22262B', brass: '#DEB054', iron: '#2C3138', enamel: '#C93B4B', bulb: '#FFB347' },
    coastal_cream:   { wood: '#E8DAC2', woodDark: '#B89E7A', slate: '#2A3138', brass: '#C89B4B', iron: '#454F5B', enamel: '#2F6FD6', bulb: '#FFE082' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const lampHex = resolveHex(accentColor, pal.bulb);
  const enamelHex = accentColor ? resolveHex(accentColor, pal.enamel) : pal.enamel;

  const S = scaleVal;
  const frameW = boardWidth * S;
  const boardH = 1.18 * S;
  const legDrop = 0.22 * S;
  const framePanelH = boardH - legDrop;
  const stileW = 0.056 * S;
  const railH = 0.058 * S;
  const frameD = 0.044 * S;
  const panelW = frameW - stileW * 2;
  const panelH = framePanelH - railH * 2;
  const panelD = 0.032 * S;
  const panelRecess = 0.010 * S;
  const panelBorder = 0.022 * S;
  const tiltRad = 0.235;
  const sinT = Math.sin(tiltRad);
  const cosT = Math.cos(tiltRad);
  const leafZOff = frameD * 0.5 + 0.007 * S;
  const footH = 0.036 * S;
  const apexY = footH + boardH * cosT - leafZOff * sinT;
  const legX = frameW * 0.5 - stileW * 0.5;
  const footZ = boardH * sinT + leafZOff * cosT;
  const stayYLocal = -boardH * 0.64;
  const rHinge = 0.013 * S;
  const rStay = 0.0075 * S;
  const rChalk = 0.0065 * S;
  const rBulb = 0.028 * S;

  const L = strictLayout({
    S, frameW, boardH, legDrop, framePanelH, stileW, railH, frameD,
    panelW, panelH, panelD, panelRecess, panelBorder,
    tiltRad, sinT, cosT, leafZOff, footH, apexY, legX, footZ, stayYLocal,
    rHinge, rStay, rChalk, rBulb
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matSlate = makeMat('mat_sign_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matEnamel = makeMat('mat_sign_enamel', 'secondary_trim', {
    color: enamelHex, roughness: 0.38, metalness: 0.08
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#2B3036', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChalkWhite = makeMat('mat_sign_chalk_white', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.90, metalness: 0.0
  });
  const matChalkCoral = makeMat('mat_sign_chalk_coral', 'cloth_accent', {
    color: '#FF8A80', roughness: 0.90, metalness: 0.0
  });
  const matChalkMint = makeMat('mat_sign_chalk_mint', 'cloth_accent', {
    color: '#80CBC4', roughness: 0.90, metalness: 0.0
  });
  const matBulb = makeMat('mat_sign_bulb', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFrontChalk = makeCanvasDecal('mat_chalk_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.78)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    const innerW = w - 88;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.fillText('CAFÉ ROAST', w * 0.5, 86, innerW);

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(76, 122);
    ctx2d.lineTo(w - 76, 122);
    ctx2d.stroke();

    // Stylized chalk coffee cup illustration
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 48, 178);
    ctx2d.lineTo(w * 0.5 + 48, 178);
    ctx2d.quadraticCurveTo(w * 0.5 + 42, 242, w * 0.5, 244);
    ctx2d.quadraticCurveTo(w * 0.5 - 42, 242, w * 0.5 - 48, 178);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 50, 206, 17, -Math.PI * 0.45, Math.PI * 0.48);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 66, 250);
    ctx2d.lineTo(w * 0.5 + 66, 250);
    ctx2d.stroke();

    // Steam swirls
    ctx2d.strokeStyle = '#80CBC4';
    ctx2d.lineWidth = 3.5;
    for (const sx of [-20, 0, 20]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + sx, 166);
      ctx2d.quadraticCurveTo(w * 0.5 + sx - 9, 152, w * 0.5 + sx + 4, 138);
      ctx2d.stroke();
    }

    // Menu lines
    const items = [
      ['ESPRESSO', '$3.50'],
      ['OAT LATTE', '$4.80'],
      ['COLD BREW', '$4.50'],
      ['CROISSANT', '$3.90']
    ];
    ctx2d.font = 'bold 28px sans-serif';
    items.forEach(([label, price], idx) => {
      const y = 304 + idx * 44;
      ctx2d.textAlign = 'left';
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillText(label, 58, y, w * 0.54);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#FFE082';
      ctx2d.fillText(price, w - 58, y, w * 0.28);
    });

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FF8A80';
    ctx2d.font = 'italic bold 24px Georgia, serif';
    ctx2d.fillText('★ FRESH BAKED DAILY ★', w * 0.5, 474, innerW);
  }, {
    width: 512, height: 512, roughness: 0.86, metalness: 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.14
  });

  const matBackChalk = makeCanvasDecal('mat_chalk_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23282D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    const innerW = w - 92;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    ctx2d.fillStyle = '#80CBC4';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('WELCOME IN', w * 0.5, 112, innerW);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.fillText('OPEN', w * 0.5, 206, innerW);

    ctx2d.strokeStyle = '#FFE082';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(88, 264);
    ctx2d.lineTo(w - 88, 264);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFE082';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.fillText('7:00 AM - 8:00 PM', w * 0.5, 324, innerW);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '26px Georgia, serif';
    ctx2d.fillText('SINGLE ORIGIN BEANS', w * 0.5, 386, innerW);
    ctx2d.fillStyle = '#FF8A80';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FREE WI-FI INSIDE', w * 0.5, 434, innerW);
  }, {
    width: 512, height: 512, roughness: 0.86, metalness: 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const bHex = rHex(applied.accentColor, p.bulb);
    const eHex = applied.accentColor ? rHex(applied.accentColor, p.enamel) : p.enamel;
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_enamel) matByName.mat_sign_enamel.color.set(eHex);
    if (matByName.mat_sign_bulb) {
      matByName.mat_sign_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_sign_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_sign_bulb, bHex, 1.65);
    }
    if (matByName.mat_chalk_front_decal) {
      setDayEmissive(matByName.mat_chalk_front_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_chalk_front_decal, '#FFE8B8', 0.14);
    }
    if (matByName.mat_chalk_back_decal) {
      setDayEmissive(matByName.mat_chalk_back_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_chalk_back_decal, '#FFE8B8', 0.08);
    }
  });

  // Flat-bottom rubber/iron protective foot shoes planted at y = 0
  const shoeH = L.footH + 0.022 * S;
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW + 0.014 * S, shoeH, L.frameD + 0.020 * S, 0.008 * S, 2, 2.35));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`sign_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matRubber);
      shoe.position.set(sx * L.legX, shoeH * 0.5, sz * L.footZ);
      animGroup.add(shoe);
    }
  }
  footShoeGeo.dispose();

  // Shared leaf geometries
  const stileGeo = makeRoundedBox(L.stileW, L.boardH, L.frameD, 0.010 * S, 2, 2.35);
  const railGeo = makeRoundedBox(L.panelW + 0.008 * S, L.railH, L.frameD - 0.006 * S, 0.008 * S, 2, 2.35);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, lodSeg(8, 6), lodSeg(6, 5));

  const buildBoardLeaf = (isFront) => {
    const tag = isFront ? 'front' : 'back';
    const dir = isFront ? 1 : -1;
    const leafGroup = markNamedPart(makeGroup(`board_leaf_${tag}`));
    leafGroup.position.set(0, L.apexY, 0);
    leafGroup.rotation.x = isFront ? -L.tiltRad : L.tiltRad;
    animGroup.add(leafGroup);

    const zMid = dir * L.leafZOff;
    for (const sx of [-1, 1]) {
      const stile = makeMesh(`sign_stile_${tag}_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood);
      stile.position.set(sx * L.legX, -L.boardH * 0.5, zMid);
      leafGroup.add(stile);
    }

    const topRail = makeMesh(`sign_rail_top_${tag}`, railGeo, matWood);
    topRail.position.set(0, -L.railH * 0.5, zMid);
    leafGroup.add(topRail);

    const botRail = makeMesh(`sign_rail_bot_${tag}`, railGeo, matWood);
    botRail.position.set(0, -L.framePanelH + L.railH * 0.5, zMid);
    leafGroup.add(botRail);

    const panelGeo = makeRecessedPanel(
      L.panelW + 0.004 * S, L.panelH + 0.004 * S, L.panelD,
      L.panelBorder, L.panelRecess, 0.006 * S,
      { upAxis: isFront ? '+z' : '-z' }
    );
    const panelMesh = markNamedPart(makeMesh(`chalkboard_panel_${tag}`, panelGeo, matSlate));
    panelMesh.position.set(0, -L.framePanelH * 0.5, zMid);
    leafGroup.add(panelMesh);
    panelGeo.dispose();

    const decalW = L.panelW - L.panelBorder * 2 - 0.012 * S;
    const decalH = L.panelH - L.panelBorder * 2 - 0.012 * S;
    mountSurfaceDecal(
      `chalk_art_${tag}`,
      panelMesh,
      isFront ? matFrontChalk : matBackChalk,
      [decalW, decalH],
      {
        face: isFront ? '+z' : '-z',
        insideRecess: true,
        recessDepth: L.panelRecess,
        surfaceOffset: 0.0035 * S,
        parent: leafGroup
      }
    );

    // Corner brass reinforcement plates + domed rivets on outer face
    const outerZ = zMid + dir * (L.frameD * 0.5 + 0.004 * S);
    for (const sx of [-1, 1]) {
      for (const [cyTag, cy] of [['top', -L.railH * 0.55], ['bot', -L.framePanelH + L.railH * 0.55]]) {
        const brk = makeMesh(`sign_corner_${tag}_${sx > 0 ? 'l' : 'r'}_${cyTag}`, bracketGeo, matBrass);
        brk.position.set(sx * (L.frameW * 0.5 - 0.036 * S), cy, outerZ);
        leafGroup.add(brk);

        const riv = makeMesh(`sign_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${cyTag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.frameW * 0.5 - 0.034 * S), cy, outerZ + dir * 0.006 * S);
        leafGroup.add(riv);
      }
    }

    return { leafGroup, panelMesh, zMid };
  };

  const frontLeaf = buildBoardLeaf(true);
  const backLeaf = buildBoardLeaf(false);

  stileGeo.dispose();
  railGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Carved header crest badge on front top rail
  const crestPts = [
    [-0.14 * S, -0.022 * S],
    [0.14 * S, -0.022 * S],
    [0.115 * S, 0.028 * S],
    [0, 0.052 * S],
    [-0.115 * S, 0.028 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('sign_header_crest', crestGeo, matEnamel));
  crestMesh.position.set(0, 0.016 * S, frontLeaf.zMid + L.frameD * 0.5 + 0.004 * S);
  frontLeaf.leafGroup.add(crestMesh);
  crestGeo.dispose();

  const beanGeo = new THREE.SphereGeometry(0.014 * S, lodSeg(10, 8), lodSeg(8, 6));
  const beanBadge = makeMesh('sign_crest_emblem', beanGeo, matBrass);
  beanBadge.scale.set(1.2, 0.9, 0.45);
  beanBadge.position.set(0, 0.022 * S, frontLeaf.zMid + L.frameD * 0.5 + 0.018 * S);
  frontLeaf.leafGroup.add(beanBadge);
  beanGeo.dispose();

  // Twin brass apex barrel hinges connecting front & back leaves
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, lodSeg(12, 8));
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeCapGeo = new THREE.SphereGeometry(L.rHinge * 1.18, lodSeg(8, 6), lodSeg(6, 5));
  const hingeY = L.apexY + L.leafZOff * L.sinT;
  for (const sx of [-1, 1]) {
    const hx = sx * (L.frameW * 0.28);
    const barrel = markNamedPart(makeMesh(`apex_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass));
    barrel.position.set(hx, hingeY, 0);
    animGroup.add(barrel);

    const cap = makeMesh(`apex_hinge_cap_${sx > 0 ? 'l' : 'r'}`, hingeCapGeo, matIron);
    cap.position.set(hx + sx * 0.050 * S, hingeY, 0);
    animGroup.add(cap);
  }
  hingeBarrelGeo.dispose();
  hingeCapGeo.dispose();

  // Side brass folding spreader stays bridging front & back stiles
  const stayWorldY = L.apexY + L.stayYLocal * L.cosT + L.leafZOff * L.sinT;
  const stayWorldZ = -L.stayYLocal * L.sinT + L.leafZOff * L.cosT;
  const stayX = L.frameW * 0.5 + 0.008 * S;
  const bossGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.016 * S, lodSeg(10, 6));
  bossGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pFront = [sx * stayX, stayWorldY, stayWorldZ];
    const pBack = [sx * stayX, stayWorldY, -stayWorldZ];
    makeStrutBetween(`side_stay_${tag}`, pFront, pBack, L.rStay, matBrass, {
      embed: 0.006 * S, radialSeg: lodSeg(8, 6), parent: animGroup
    });
    for (const sz of [-1, 1]) {
      const boss = makeMesh(`stay_boss_${tag}_${sz > 0 ? 'f' : 'b'}`, bossGeo, matIron);
      boss.position.set(sx * (L.frameW * 0.5 + 0.004 * S), stayWorldY, sz * stayWorldZ);
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();

  // Optional Front Chalk Tray + Chalk Sticks + Felt Eraser
  const trayLocalY = -L.framePanelH + L.railH * 0.42;
  const trayDepth = 0.068 * S;
  const trayWidth = L.panelW * 0.86;
  const trayCenterZ = frontLeaf.zMid + L.frameD * 0.5 + trayDepth * 0.5 - 0.008 * S;

  if (hasChalkTray) {
    const trayGeo = makeRoundedBox(trayWidth, 0.020 * S, trayDepth, 0.005 * S, 2, 2.4);
    const trayMesh = markNamedPart(makeMesh('chalk_tray_ledge', trayGeo, matWoodDark));
    trayMesh.position.set(0, trayLocalY, trayCenterZ);
    frontLeaf.leafGroup.add(trayMesh);
    trayGeo.dispose();

    const lipGeo = makeRoundedBox(trayWidth - 0.006 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    const lipMesh = makeMesh('chalk_tray_lip', lipGeo, matWoodDark);
    lipMesh.position.set(0, trayLocalY + 0.016 * S, trayCenterZ + trayDepth * 0.5 - 0.007 * S);
    frontLeaf.leafGroup.add(lipMesh);
    lipGeo.dispose();

    const brkUnderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.044 * S, 0.004 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const uBrk = makeMesh(`tray_bracket_${sx > 0 ? 'l' : 'r'}`, brkUnderGeo, matBrass);
      uBrk.position.set(sx * (trayWidth * 0.34), trayLocalY - 0.022 * S, frontLeaf.zMid + L.frameD * 0.5 + 0.014 * S);
      frontLeaf.leafGroup.add(uBrk);
    }
    brkUnderGeo.dispose();

    // 3 colored chalk sticks resting on the tray
    const chalkGeo = new THREE.CylinderGeometry(L.rChalk, L.rChalk, 0.072 * S, lodSeg(8, 6));
    chalkGeo.rotateZ(Math.PI * 0.5);
    const chalkSpecs = [
      ['white', -trayWidth * 0.24, 0.08, matChalkWhite],
      ['coral', -trayWidth * 0.06, -0.14, matChalkCoral],
      ['mint', trayWidth * 0.07, 0.11, matChalkMint]
    ];
    for (const [cName, cx, cyaw, cMat] of chalkSpecs) {
      const stick = makeMesh(`chalk_stick_${cName}`, chalkGeo, cMat);
      stick.position.set(cx, trayLocalY + 0.010 * S + L.rChalk * 0.85, trayCenterZ + (rand() - 0.5) * 0.008 * S);
      stick.rotation.y = cyaw + (rand() - 0.5) * 0.06;
      frontLeaf.leafGroup.add(stick);
    }
    chalkGeo.dispose();

    // Artisan felt-and-wood chalkboard eraser on right side of tray
    const eraserX = trayWidth * 0.28;
    const feltGeo = makeRoundedBox(0.095 * S, 0.016 * S, 0.036 * S, 0.003 * S, 1, 2.5);
    const feltMesh = markNamedPart(makeMesh('chalk_eraser_felt', feltGeo, matRubber));
    feltMesh.position.set(eraserX, trayLocalY + 0.017 * S, trayCenterZ - 0.002 * S);
    feltMesh.rotation.y = -0.07;
    frontLeaf.leafGroup.add(feltMesh);
    feltGeo.dispose();

    const handleGeo = makeRoundedBox(0.098 * S, 0.018 * S, 0.038 * S, 0.005 * S, 2, 2.35);
    const handleMesh = makeMesh('chalk_eraser_wood', handleGeo, matWood);
    handleMesh.position.set(eraserX, trayLocalY + 0.032 * S, trayCenterZ - 0.002 * S);
    handleMesh.rotation.y = -0.07;
    frontLeaf.leafGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // Optional Asymmetric Gooseneck Cafe Overhead Lamp
  if (hasOverheadLamp) {
    const lampOffsetX = L.frameW * 0.16;
    const mountZ = frontLeaf.zMid + L.frameD * 0.5 - 0.004 * S;
    const lampBaseY = -L.railH * 0.45;

    const flangeGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.016 * S, lodSeg(12, 8));
    flangeGeo.rotateX(Math.PI * 0.5);
    const flange = markNamedPart(makeMesh('lamp_mount_flange', flangeGeo, matIron));
    flange.position.set(lampOffsetX, lampBaseY, mountZ + 0.006 * S);
    frontLeaf.leafGroup.add(flange);
    flangeGeo.dispose();

    const neckPts = [
      [lampOffsetX, lampBaseY, mountZ],
      [lampOffsetX * 0.85, lampBaseY + 0.085 * S, mountZ + 0.055 * S],
      [lampOffsetX * 0.45, lampBaseY + 0.155 * S, mountZ + 0.145 * S],
      [lampOffsetX * 0.18, lampBaseY + 0.145 * S, mountZ + 0.225 * S],
      [lampOffsetX * 0.12, lampBaseY + 0.095 * S, mountZ + 0.245 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, 0.011 * S, lodSeg(16, 10), lodSeg(8, 6));
    const neckMesh = markNamedPart(makeMesh('lamp_gooseneck_arm', neckGeo, matIron));
    frontLeaf.leafGroup.add(neckMesh);
    neckGeo.dispose();

    const lampHeadGroup = makeGroup('lamp_head_group');
    lampHeadGroup.position.set(lampOffsetX * 0.12, lampBaseY + 0.092 * S, mountZ + 0.245 * S);
    lampHeadGroup.rotation.x = -0.32;
    frontLeaf.leafGroup.add(lampHeadGroup);

    const collarGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.030 * S, lodSeg(10, 8));
    const collar = makeMesh('lamp_socket_collar', collarGeo, matBrass);
    collar.position.set(0, 0.004 * S, 0);
    lampHeadGroup.add(collar);
    collarGeo.dispose();

    const shadeProfile = [
      [0, 0.012 * S],
      [0.022 * S, 0.012 * S],
      [0.044 * S, -0.004 * S],
      [0.088 * S, -0.044 * S],
      [0.098 * S, -0.056 * S],
      [0.092 * S, -0.060 * S],
      [0.080 * S, -0.046 * S],
      [0.036 * S, -0.010 * S],
      [0, -0.006 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, lodSeg(18, 12));
    const shadeMesh = markNamedPart(makeMesh('lamp_enamel_shade', shadeGeo, matEnamel));
    lampHeadGroup.add(shadeMesh);
    shadeGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, lodSeg(12, 8), lodSeg(10, 6));
    const bulbMesh = markNamedPart(makeMesh('lamp_warm_bulb', bulbGeo, matBulb, false));
    bulbMesh.position.set(0, -0.036 * S, 0);
    lampHeadGroup.add(bulbMesh);
    bulbGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.011 * S, lodSeg(8, 6), lodSeg(6, 5));
    const finial = makeMesh('lamp_top_finial', finialGeo, matBrass);
    finial.position.set(0, 0.022 * S, 0);
    lampHeadGroup.add(finial);
    finialGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, hingeY + L.rHinge + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', frontLeaf.leafGroup, [0, trayLocalY + 0.020 * S, trayCenterZ], [L.tiltRad, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chalkboard_sign',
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