// Asset: cotton_canvas | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy-duty woven cotton canvas bolts stacked on an oak workshop cradle with leather cinch straps, draped fabric flap, mill stamp plaque, optional stretched sample frame, and brass inspection lantern.

export const meta = {
  id: 'cotton_canvas',
  name: 'Cotton Canvas',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['crafting', 'textile', 'cotton', 'canvas', 'fabric', 'workshop', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of canvas bundle for stacking folded cloth, spools, or small workshop props',
    slot_1: 'Front-left cradle deck slot for artisan tools, dye jars, or measuring weights',
    slot_2: 'Front-right cradle deck slot for wax seal tags, lanterns, or thread spools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_ecru',
      options: ['natural_ecru', 'sailcloth_ivory', 'indigo_dyed']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boltWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.64,
      max: 1.14,
      step: 0.05
    },
    rollCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasSampleFrame: {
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
      label: 'Natural Ecru Workshop Bundle',
      values: { colorway: 'natural_ecru', accentColor: '', boltWidth: 0.86, rollCount: 3, hasSampleFrame: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Sailcloth Bolt',
      values: { colorway: 'sailcloth_ivory', accentColor: '', boltWidth: 0.64, rollCount: 1, hasSampleFrame: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Mill Stockpile',
      values: { colorway: 'natural_ecru', accentColor: '', boltWidth: 1.14, rollCount: 3, hasSampleFrame: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Indigo Dyed Night Atelier',
      values: { colorway: 'indigo_dyed', accentColor: '#FF9E2C', boltWidth: 0.90, rollCount: 2, hasSampleFrame: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Twin Sailcloth Stack',
      values: { colorway: 'sailcloth_ivory', accentColor: '#00E5FF', boltWidth: 1.04, rollCount: 2, hasSampleFrame: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weaving_loom',
    'dyed_linen_spool_rack',
    'tailor_cutting_table',
    'tanned_leather_hide_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_ecru', 'sailcloth_ivory', 'indigo_dyed'], 'natural_ecru');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boltWidth = clamp(options.boltWidth, 0.64, 1.14, 0.86);
  const rollCount = clampInt(options.rollCount, 1, 3, 3);
  const hasSampleFrame = options.hasSampleFrame !== undefined ? Boolean(options.hasSampleFrame) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boltWidth, rollCount, hasSampleFrame, nightMode, scale: scaleVal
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
    natural_ecru: {
      canvas: '#E7DCC4',
      canvasAlt: '#DDD0B4',
      selvage: '#B6493B',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      leather: '#5A3A22',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    sailcloth_ivory: {
      canvas: '#F4EFE2',
      canvasAlt: '#E6DFCF',
      selvage: '#2F6FD6',
      wood: '#A67A4B',
      woodDark: '#73502D',
      leather: '#6A4428',
      brass: '#DFB158',
      glow: '#FFAE42'
    },
    indigo_dyed: {
      canvas: '#445C84',
      canvasAlt: '#384D70',
      selvage: '#E2C285',
      wood: '#855834',
      woodDark: '#59391F',
      leather: '#4A2F1C',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_ecru;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boltW = boltWidth * S;
  const rBolt = 0.142 * S;
  const rCore = 0.036 * S;
  const rFerrule = 0.041 * S;
  const coreExt = 0.044 * S;
  const cradleW = boltW + 0.18 * S;
  const cradleD = 0.80 * S;
  const runnerH = 0.048 * S;
  const runnerW = 0.082 * S;
  const slatH = 0.032 * S;
  const deckTopY = runnerH + slatH - 0.006 * S;
  const boltFrontZ = rollCount === 1 ? -0.02 * S : 0.082 * S;
  const boltRearZ = -0.214 * S;
  const boltBaseY = deckTopY + rBolt - 0.008 * S;
  const halfSepZ = (boltFrontZ - boltRearZ) * 0.5;
  const boltTopY = boltBaseY + Math.sqrt(Math.max(0.001, (2 * rBolt - 0.008 * S) ** 2 - halfSepZ ** 2));
  const boltTopZ = (boltFrontZ + boltRearZ) * 0.5;
  const topStackY = rollCount === 3 ? boltTopY + rBolt : boltBaseY + rBolt;
  const topStackZ = rollCount === 3 ? boltTopZ : boltFrontZ;
  const rRivet = 0.010 * S;
  const rLantern = 0.042 * S;
  const rSpool = 0.030 * S;

  const L = strictLayout({
    S, boltW, rBolt, rCore, rFerrule, coreExt,
    cradleW, cradleD, runnerH, runnerW, slatH, deckTopY,
    boltFrontZ, boltRearZ, boltBaseY, boltTopY, boltTopZ,
    topStackY, topStackZ, rRivet, rLantern, rSpool,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matCanvas = makeMat('mat_canvas_primary', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matCanvasAlt = makeMat('mat_canvas_secondary', 'cloth_accent', {
    color: pal.canvasAlt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matSelvage = makeMat('mat_canvas_selvage', 'secondary_trim', {
    color: pal.selvage, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matWood = makeMat('mat_wood_cradle', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matLeather = makeMat('mat_leather_strap', 'primary_surface', {
    color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_ecru;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canvas_primary) matByName.mat_canvas_primary.color.set(p.canvas);
    if (matByName.mat_canvas_secondary) matByName.mat_canvas_secondary.color.set(p.canvasAlt);
    if (matByName.mat_canvas_selvage) matByName.mat_canvas_selvage.color.set(p.selvage);
    if (matByName.mat_wood_cradle) matByName.mat_wood_cradle.color.set(p.wood);
    if (matByName.mat_wood_dark) matByName.mat_wood_dark.color.set(p.woodDark);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // --- 1. Wooden Workshop Cradle Base ---
  const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.cradleD - 0.024 * S, 0.010 * S, 2, L.smoothness);
  for (const sx of [-1, 1]) {
    const runner = makeMesh(`cradle_runner_${sx > 0 ? 'l' : 'r'}`, runnerGeo, matWoodDark);
    runner.position.set(sx * (L.cradleW * 0.5 - L.runnerW * 0.65), L.runnerH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatCount = 5;
  const slatD = 0.132 * S;
  const slatSpanZ = L.cradleD - slatD;
  const slatGeo = makeRoundedBox(L.cradleW, L.slatH, slatD, 0.008 * S, 2, L.smoothness);
  for (let i = 0; i < slatCount; i++) {
    const t = i / (slatCount - 1);
    const sz = -slatSpanZ * 0.5 + t * slatSpanZ;
    const slat = makeMesh(`cradle_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.runnerH + L.slatH * 0.5 - 0.006 * S, sz);
    slat.rotation.y = (rand() - 0.5) * 0.018;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Rear & side bolster chocks that prevent the rolls from sliding
  const chockW = L.boltW * 0.88;
  const chockGeo = makeRoundedBox(chockW, 0.056 * S, 0.048 * S, 0.010 * S, 2, 2.5, 0.82);
  const rearChock = markNamedPart(makeMesh('cradle_rear_chock', chockGeo, matWoodDark));
  rearChock.position.set(0, L.deckTopY + 0.022 * S, -L.cradleD * 0.5 + 0.042 * S);
  animGroup.add(rearChock);
  chockGeo.dispose();

  // Front brass-trimmed mill stamp plaque mounted on the front face of the cradle
  const plaqueW = Math.min(0.32 * S, L.boltW * 0.42);
  const plaqueH = 0.068 * S;
  const plaqueD = 0.018 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.005 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('cradle_mill_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.runnerH + 0.006 * S, L.cradleD * 0.5 + plaqueD * 0.35);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMillDecal = makeCanvasDecal('mat_cotton_mill_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#B6493B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#4A2F1C';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COTTON CANVAS', w * 0.5, h * 0.40, w - 76);
    ctx2d.fillStyle = '#B6493B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('14 OZ · WOVEN GRADE A', w * 0.5, h * 0.72, w - 84);
  }, { width: 512, height: 192, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('mill_stamp_decal', plaqueMesh, matMillDecal, [plaqueW * 0.90, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Brass corner brackets + domed rivets on cradle
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.slatH + 0.014 * S, 0.056 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`cradle_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.cradleW * 0.5 - 0.020 * S), L.runnerH + L.slatH * 0.5 - 0.004 * S, sz * (L.cradleD * 0.5 - 0.020 * S));
      animGroup.add(br);

      const rv = makeMesh(`cradle_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cradleW * 0.5 - 0.020 * S), L.deckTopY + 0.008 * S, sz * (L.cradleD * 0.5 - 0.020 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // --- 2. Rolled Cotton Canvas Bolts (1 to 3 Pyramid Stack) ---
  const halfBW = L.boltW * 0.5;
  const boltGeo = makeLatheProfile([
    [0, -halfBW],
    [L.rBolt * 0.92, -halfBW],
    [L.rBolt, -halfBW + 0.016 * S],
    [L.rBolt * 0.992, -halfBW * 0.55],
    [L.rBolt * 1.006, 0],
    [L.rBolt * 0.992, halfBW * 0.55],
    [L.rBolt, halfBW - 0.016 * S],
    [L.rBolt * 0.92, halfBW],
    [0, halfBW]
  ], 24);

  const halfCore = halfBW + L.coreExt;
  const coreGeo = makeLatheProfile([
    [0, -halfCore],
    [L.rCore * 0.85, -halfCore],
    [L.rCore, -halfCore + 0.008 * S],
    [L.rCore, halfCore - 0.008 * S],
    [L.rCore * 0.85, halfCore],
    [0, halfCore]
  ], 14);

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFerrule, 0],
    [L.rFerrule, 0.024 * S],
    [L.rFerrule * 0.86, 0.030 * S],
    [0, 0.030 * S]
  ], 14));

  const spiralRingOuterGeo = new THREE.TorusGeometry(L.rBolt * 0.72, 0.007 * S, 6, 20);
  const spiralRingInnerGeo = new THREE.TorusGeometry(L.rBolt * 0.48, 0.006 * S, 6, 16);

  const boltConfigs = [
    { id: 'hero', y: L.boltBaseY, z: L.boltFrontZ, yaw: 0, mat: matCanvas }
  ];
  if (rollCount >= 2) {
    boltConfigs.push({ id: 'rear', y: L.boltBaseY, z: L.boltRearZ, yaw: -0.018, mat: matCanvasAlt });
  }
  if (rollCount >= 3) {
    boltConfigs.push({ id: 'top', y: L.boltTopY, z: L.boltTopZ, yaw: 0.032, mat: matCanvas });
  }

  for (const cfg of boltConfigs) {
    const rollMesh = markNamedPart(makeMesh(`canvas_bolt_${cfg.id}`, boltGeo, cfg.mat));
    rollMesh.position.set(0, cfg.y, cfg.z);
    rollMesh.rotation.set(0, cfg.yaw, -Math.PI * 0.5);
    animGroup.add(rollMesh);

    const coreMesh = makeMesh(`canvas_core_${cfg.id}`, coreGeo, matWoodDark);
    coreMesh.position.set(0, cfg.y, cfg.z);
    coreMesh.rotation.set(0, cfg.yaw, -Math.PI * 0.5);
    animGroup.add(coreMesh);

    const cosY = Math.cos(cfg.yaw);
    const sinY = Math.sin(cfg.yaw);
    for (const sx of [-1, 1]) {
      const fOffset = halfCore - 0.026 * S;
      const fx = sx * fOffset * cosY;
      const fz = cfg.z - sx * fOffset * sinY;
      const ferrule = makeMesh(`canvas_ferrule_${cfg.id}_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
      ferrule.position.set(fx, cfg.y, fz);
      ferrule.rotation.set(0, cfg.yaw, sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
      animGroup.add(ferrule);

      const endOffset = halfBW - 0.002 * S;
      const ex = sx * endOffset * cosY;
      const ez = cfg.z - sx * endOffset * sinY;
      const ringO = makeMesh(`canvas_spiral_o_${cfg.id}_${sx > 0 ? 'l' : 'r'}`, spiralRingOuterGeo, matCanvasAlt);
      ringO.position.set(ex, cfg.y, ez);
      ringO.rotation.set(0, Math.PI * 0.5 + cfg.yaw, 0);
      animGroup.add(ringO);

      const ringI = makeMesh(`canvas_spiral_i_${cfg.id}_${sx > 0 ? 'l' : 'r'}`, spiralRingInnerGeo, matWood);
      ringI.position.set(ex, cfg.y, ez);
      ringI.rotation.set(0, Math.PI * 0.5 + cfg.yaw, 0);
      animGroup.add(ringI);
    }
  }
  boltGeo.dispose();
  coreGeo.dispose();
  ferruleGeo.dispose();
  spiralRingOuterGeo.dispose();
  spiralRingInnerGeo.dispose();

  // --- 3. Leather Cinch Straps & Brass Buckles ---
  const rStrap = L.rBolt + 0.006 * S;
  const strapPts = [];
  const strapSegs = 20;
  for (let i = 0; i < strapSegs; i++) {
    const a = (i / strapSegs) * Math.PI * 2;
    strapPts.push([0, Math.cos(a) * rStrap, Math.sin(a) * rStrap]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.015 * S, 24, 8, {
    closed: true,
    profile: 'strap',
    aspect: 0.42,
    normalHint: [1, 0, 0]
  });
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.018 * S, 0.052 * S, 0.005 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);

  const strapHosts = [{ id: 'hero', y: L.boltBaseY, z: L.boltFrontZ, yaw: 0 }];
  if (rollCount === 3) {
    strapHosts.push({ id: 'top', y: L.boltTopY, z: L.boltTopZ, yaw: 0.032 });
  }
  for (const host of strapHosts) {
    const cosY = Math.cos(host.yaw);
    const sinY = Math.sin(host.yaw);
    for (const sx of [-1, 1]) {
      const localX = sx * L.boltW * 0.30;
      const wx = localX * cosY;
      const wz = host.z - localX * sinY;
      const strap = makeMesh(`leather_strap_${host.id}_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
      strap.position.set(wx, host.y, wz);
      strap.rotation.y = host.yaw;
      animGroup.add(strap);

      // Brass buckle mounted on upper-front of strap (angle 36 deg forward from +Y)
      const bAng = 0.62;
      const bR = rStrap + 0.006 * S;
      const bLocalZ = Math.sin(bAng) * bR;
      const bLocalY = Math.cos(bAng) * bR;
      const bWx = wx + bLocalZ * sinY;
      const bWz = wz + bLocalZ * cosY;

      const buckle = makeMesh(`strap_buckle_${host.id}_${sx > 0 ? 'l' : 'r'}`, buckleFrameGeo, matBrass);
      buckle.position.set(bWx, host.y + bLocalY, bWz);
      buckle.rotation.set(bAng, host.yaw, 0);
      animGroup.add(buckle);

      const pin = makeMesh(`strap_pin_${host.id}_${sx > 0 ? 'l' : 'r'}`, bucklePinGeo, matBrass);
      pin.position.set(bWx, host.y + bLocalY + 0.006 * S, bWz + 0.004 * S);
      pin.rotation.set(bAng, host.yaw, 0);
      animGroup.add(pin);
    }
  }
  strapGeo.dispose();
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();

  // --- 4. Unrolled Draped Cotton Canvas Flap (Macro Asymmetry) ---
  const flapW = L.boltW * 0.36;
  const flapCenterX = L.boltW * 0.10;
  const flapThick = 0.014 * S;
  const flapPath = [
    [flapCenterX, L.boltBaseY + L.rBolt * 0.88, L.boltFrontZ + L.rBolt * 0.30],
    [flapCenterX, L.boltBaseY + L.rBolt * 0.42, L.boltFrontZ + L.rBolt * 0.96],
    [flapCenterX, L.boltBaseY - L.rBolt * 0.25, L.boltFrontZ + L.rBolt * 1.10],
    [flapCenterX, L.deckTopY + 0.022 * S, L.boltFrontZ + L.rBolt * 1.24],
    [flapCenterX, L.deckTopY + 0.011 * S, L.cradleD * 0.36],
    [flapCenterX, L.deckTopY + 0.015 * S, L.cradleD * 0.45]
  ];
  const flapGeo = makeLoftSurface(flapPath, [
    { t: 0.0, profile: 'rect', scaleX: flapW * 0.5, scaleY: flapThick * 0.5 },
    { t: 0.5, profile: 'rect', scaleX: flapW * 0.51, scaleY: flapThick * 0.52 },
    { t: 1.0, profile: 'rect', scaleX: flapW * 0.52, scaleY: flapThick * 0.55 }
  ], {
    tubularSeg: 18,
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: true
  });
  const flapMesh = markNamedPart(makeMesh('canvas_draped_flap', flapGeo, matCanvas));
  animGroup.add(flapMesh);
  flapGeo.dispose();

  // Woven selvage edge piping along both sides of the draped flap
  for (const sx of [-1, 1]) {
    const edgePts = flapPath.map((p) => [p[0] + sx * (flapW * 0.48), p[1] + 0.004 * S, p[2] + 0.002 * S]);
    const edgeGeo = makeTaperedTube(edgePts, 0.007 * S, 16, 6, { profile: 'round' });
    const edgeMesh = makeMesh(`canvas_selvage_edge_${sx > 0 ? 'l' : 'r'}`, edgeGeo, matSelvage);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();
  }

  // --- 5. Brass Workshop Inspection Lantern (Front-Right Corner, Night Affordance) ---
  const lanX = L.boltW * 0.42;
  const lanZ = L.cradleD * 0.39;
  const lanBaseY = L.deckTopY;
  const lanH = 0.148 * S;

  const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern, 0],
    [L.rLantern * 0.94, 0.022 * S],
    [L.rLantern * 0.78, 0.032 * S],
    [0, 0.032 * S]
  ], 14));
  const lanBase = markNamedPart(makeMesh('workshop_lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, lanBaseY - 0.006 * S, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.96, 0],
    [L.rLantern * 0.72, 0.024 * S],
    [L.rLantern * 0.34, 0.044 * S],
    [0, 0.048 * S]
  ], 14));
  const lanCap = makeMesh('workshop_lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, lanBaseY + lanH - 0.044 * S, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rLantern * 0.70, 0],
    [L.rLantern * 0.74, 0.038 * S],
    [L.rLantern * 0.70, 0.076 * S],
    [0, 0.076 * S]
  ], 14);
  const lanGlass = makeMesh('workshop_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanBaseY + 0.026 * S, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanCoreGeo = new THREE.SphereGeometry(L.rLantern * 0.36, 10, 8);
  const lanCore = markNamedPart(makeMesh('workshop_lantern_core', lanCoreGeo, matGlow, false));
  lanCore.position.set(lanX, lanBaseY + 0.064 * S, lanZ);
  animGroup.add(lanCore);
  lanCoreGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rCage = L.rLantern * 0.84;
    const pA = [lanX + Math.cos(a) * rCage, lanBaseY + 0.020 * S, lanZ + Math.sin(a) * rCage];
    const pB = [lanX + Math.cos(a) * rCage, lanBaseY + lanH - 0.040 * S, lanZ + Math.sin(a) * rCage];
    makeStrutBetween(`lantern_cage_strut_${i + 1}`, pA, pB, 0.005 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  }

  const lanBail = makeMesh('workshop_lantern_bail', new THREE.TorusGeometry(L.rLantern * 0.42, 0.0055 * S, 6, 14), matBrass);
  lanBail.position.set(lanX, lanBaseY + lanH + 0.012 * S, lanZ);
  animGroup.add(lanBail);

  // --- 6. Optional Stretched Cotton Sample Frame & Thread Spool (Structure Knob) ---
  if (hasSampleFrame) {
    const frameW = 0.16 * S;
    const frameH = 0.20 * S;
    const frameD = 0.022 * S;
    const railThick = 0.020 * S;
    const frameX = -L.boltW * 0.24;
    const frameZ = L.cradleD * 0.39;
    const tiltX = -0.20;

    // Wooden stop cleat on the cradle deck
    const cleatGeo = makeRoundedBox(frameW + 0.02 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    const cleat = makeMesh('sample_frame_cleat', cleatGeo, matWoodDark);
    cleat.position.set(frameX, L.deckTopY + 0.006 * S, frameZ + 0.022 * S);
    animGroup.add(cleat);
    cleatGeo.dispose();

    const frameGroup = new THREE.Group();
    frameGroup.name = 'stretched_sample_frame_group';
    frameGroup.position.set(frameX, L.deckTopY + frameH * 0.5 - 0.006 * S, frameZ);
    frameGroup.rotation.set(tiltX, 0.14, 0);
    animGroup.add(frameGroup);

    // Taut stretched cotton canvas panel inside wooden stretcher bars
    const swatchGeo = makeRoundedBox(frameW - railThick * 1.1, frameH - railThick * 1.1, frameD * 0.62, 0.004 * S, 1, 2.2);
    const swatch = markNamedPart(makeMesh('sample_canvas_swatch', swatchGeo, matCanvas));
    swatch.position.set(0, 0, 0.003 * S);
    frameGroup.add(swatch);
    swatchGeo.dispose();

    const hRailGeo = makeRoundedBox(frameW, railThick, frameD, 0.004 * S, 1, 2.6);
    const vRailGeo = makeRoundedBox(railThick, frameH - railThick * 1.8, frameD, 0.004 * S, 1, 2.6);
    for (const sy of [-1, 1]) {
      const hr = makeMesh(`sample_rail_${sy > 0 ? 'top' : 'bot'}`, hRailGeo, matWood);
      hr.position.set(0, sy * (frameH * 0.5 - railThick * 0.5), 0);
      frameGroup.add(hr);
    }
    for (const sx of [-1, 1]) {
      const vr = makeMesh(`sample_rail_${sx > 0 ? 'l' : 'r'}`, vRailGeo, matWood);
      vr.position.set(sx * (frameW * 0.5 - railThick * 0.5), 0, 0);
      frameGroup.add(vr);

      // Brass upholstery tacks on frame sides
      for (const sy of [-0.30, 0.30]) {
        const tack = makeMesh(`sample_tack_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'u' : 'd'}`, rivetGeo, matBrass);
        tack.scale.setScalar(0.68);
        tack.position.set(sx * (frameW * 0.5 + 0.003 * S), sy * frameH, 0);
        frameGroup.add(tack);
      }
    }
    hRailGeo.dispose();
    vRailGeo.dispose();

    // Rear diagonal stretcher cross-brace visible in back_34 view
    makeStrutBetween(
      'sample_rear_brace',
      [-frameW * 0.36, -frameH * 0.36, -frameD * 0.35],
      [frameW * 0.36, frameH * 0.36, -frameD * 0.35],
      0.006 * S,
      matWoodDark,
      { parent: frameGroup, embed: 0.006 * S }
    );

    // Chunky wooden spool of waxed cotton thread at front-left corner
    const spoolX = -L.boltW * 0.44;
    const spoolZ = L.cradleD * 0.39;
    const spoolH = 0.072 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.012 * S],
      [L.rSpool * 0.52, 0.016 * S],
      [L.rSpool * 0.52, spoolH - 0.016 * S],
      [L.rSpool, spoolH - 0.012 * S],
      [L.rSpool, spoolH],
      [0, spoolH]
    ], 14);
    const spoolWood = markNamedPart(makeMesh('cotton_thread_spool', spoolWoodGeo, matWoodDark));
    spoolWood.position.set(spoolX, L.deckTopY - 0.006 * S, spoolZ);
    animGroup.add(spoolWood);
    spoolWoodGeo.dispose();

    const threadCoilGeo = makeLatheProfile([
      [0, 0.014 * S],
      [L.rSpool * 0.86, 0.016 * S],
      [L.rSpool * 0.90, spoolH * 0.5],
      [L.rSpool * 0.86, spoolH - 0.016 * S],
      [0, spoolH - 0.014 * S]
    ], 14);
    const threadCoil = makeMesh('cotton_thread_coil', threadCoilGeo, matSelvage);
    threadCoil.position.set(spoolX, L.deckTopY - 0.006 * S, spoolZ);
    animGroup.add(threadCoil);
    threadCoilGeo.dispose();
  }
  rivetGeo.dispose();

  // --- 7. Standard Sockets & Physics Collider ---
  addSocket('top_stack', animGroup, [0, L.topStackY, L.topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.boltW * 0.34, L.deckTopY, L.cradleD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [L.boltW * 0.34, L.deckTopY, L.cradleD * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cotton_canvas',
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