// Asset: giant_spool_thread | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Oversized turned-wood tailor spool with helical wound thread, vintage circular top label, trailing thread tail, brass rim hardware, embedded sewing needle, glowing pearl tailor pins, and floor-resting brass thimble.
// Rig: static_diorama | Pivot: bottom-center | AlignMode: bottom-only

export const meta = {
  id: 'giant_spool_thread',
  name: 'Giant Spool of Thread',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['crafting', 'sewing', 'spool', 'thread', 'tailor', 'miniature', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the upper wooden flange for stacking buttons, candles, or miniature props',
    slot_1: 'Central wooden spindle bore for mounting poles, axles, or glowing crafting signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_silk',
      options: ['crimson_silk', 'royal_indigo', 'emerald_linen', 'golden_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    threadFullness: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.55,
      max: 1.0,
      step: 0.05
    },
    hasSewingKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassRim: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Silk Spool',
      values: {
        colorway: 'crimson_silk',
        accentColor: '',
        spoolHeight: 1.15,
        threadFullness: 0.82,
        hasSewingKit: true,
        hasBrassRim: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Linen Bobbin',
      values: {
        colorway: 'emerald_linen',
        accentColor: '',
        spoolHeight: 0.85,
        threadFullness: 0.58,
        hasSewingKit: false,
        hasBrassRim: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Tailor Spool',
      values: {
        colorway: 'golden_amber',
        accentColor: '',
        spoolHeight: 1.50,
        threadFullness: 0.98,
        hasSewingKit: true,
        hasBrassRim: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Enchanted Indigo Spool',
      values: {
        colorway: 'royal_indigo',
        accentColor: '#00E5FF',
        spoolHeight: 1.20,
        threadFullness: 0.85,
        hasSewingKit: true,
        hasBrassRim: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Half-Used Workshop Spool',
      values: {
        colorway: 'crimson_silk',
        accentColor: '#FF9E2C',
        spoolHeight: 1.05,
        threadFullness: 0.65,
        hasSewingKit: true,
        hasBrassRim: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'giant_tailor_scissors',
    'wooden_button_stack',
    'plush_tomato_pincushion',
    'brass_sewing_thimble_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_silk', 'royal_indigo', 'emerald_linen', 'golden_amber'], 'crimson_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolHeight = clamp(options.spoolHeight, 0.85, 1.50, 1.15);
  const threadFullness = clamp(options.threadFullness, 0.55, 1.0, 0.82);
  const hasSewingKit = options.hasSewingKit !== undefined ? Boolean(options.hasSewingKit) : true;
  const hasBrassRim = options.hasBrassRim !== undefined ? Boolean(options.hasBrassRim) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spoolHeight, threadFullness, hasSewingKit, hasBrassRim, nightMode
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
    crimson_silk:  { thread: '#C93B4B', threadAlt: '#E05A68', wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0', pinGem: '#FF9E2C', labelBg: '#FFF6E5', labelInk: '#5A2A22' },
    royal_indigo:  { thread: '#2F6FD6', threadAlt: '#528DF0', wood: '#8B5E3C', woodDark: '#5B3A24', brass: '#CFA458', steel: '#C2CEDB', pinGem: '#00E5FF', labelBg: '#F4F0E4', labelInk: '#1F355C' },
    emerald_linen: { thread: '#3B8C5A', threadAlt: '#56A876', wood: '#A6784B', woodDark: '#724E2D', brass: '#D4A24C', steel: '#B4C0CC', pinGem: '#FFCA3A', labelBg: '#FBF4E2', labelInk: '#254D32' },
    golden_amber:  { thread: '#D98E2B', threadAlt: '#F0AE4A', wood: '#7D4E2D', woodDark: '#4F2F19', brass: '#E3B452', steel: '#C0CCD8', pinGem: '#FF3B6B', labelBg: '#FFF5DF', labelInk: '#5E3814' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_silk;
  const gemHex = resolveHex(accentColor, pal.pinGem);

  const S = spoolHeight / 1.15;
  const footH = 0.022 * S;
  const flangeH = 0.125 * S;
  const barrelH = spoolHeight - footH - flangeH * 2;
  const botFlangeTopY = footH + flangeH;
  const topFlangeBotY = botFlangeTopY + barrelH;
  const spoolTopY = footH + flangeH * 2 + barrelH;
  const barrelMidY = botFlangeTopY + barrelH * 0.5;
  const rFlange = 0.39 * S;
  const rCore = 0.145 * S;
  const rBore = 0.068 * S;
  const rThread = rCore + (rFlange - rCore) * (0.34 + 0.56 * threadFullness);
  const rLabelCap = rFlange * 0.78;
  const rThimble = 0.115 * S;
  const thimbleH = 0.21 * S;
  const thimbleDist = rFlange + rThimble + 0.055 * S;
  const thimbleX = -thimbleDist * 0.78;
  const thimbleZ = thimbleDist * 0.62;

  const L = strictLayout({
    S, footH, flangeH, barrelH, botFlangeTopY, topFlangeBotY, spoolTopY, barrelMidY,
    rFlange, rCore, rBore, rThread, rLabelCap, rThimble, thimbleH, thimbleDist, thimbleX, thimbleZ,
    hasSewingKit, hasBrassRim
  });

  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_spool_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matThread = makeMat('mat_spool_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matThreadAlt = makeMat('mat_spool_thread_alt', 'cloth_accent', {
    color: pal.threadAlt, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matBrass = makeMat('mat_spool_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_spool_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBoreDark = makeMat('mat_spool_bore_dark', 'secondary_trim', {
    color: '#2B1D14', roughness: 0.88, metalness: 0.02
  });
  const matPinGem = makeMat('mat_spool_pin_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_silk;
    const gHex = rHex(applied.accentColor, p.pinGem);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_spool_wood_dark) matByName.mat_spool_wood_dark.color.set(p.woodDark);
    if (matByName.mat_spool_thread) matByName.mat_spool_thread.color.set(p.thread);
    if (matByName.mat_spool_thread_alt) matByName.mat_spool_thread_alt.color.set(p.threadAlt);
    if (matByName.mat_spool_brass) matByName.mat_spool_brass.color.set(p.brass);
    if (matByName.mat_spool_steel) matByName.mat_spool_steel.color.set(p.steel);
    if (matByName.mat_spool_pin_gem) {
      matByName.mat_spool_pin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_spool_pin_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_spool_pin_gem, gHex, 1.35);
    }
  });

  // 1. Turned Wooden Spool Core & Flanges (watertight lathe)
  const segR = lodSeg(28, 16);
  const spoolProfile = [
    [0, L.footH],
    [L.rFlange * 0.90, L.footH],
    [L.rFlange * 0.98, L.footH + L.flangeH * 0.18],
    [L.rFlange, L.footH + L.flangeH * 0.48],
    [L.rFlange * 0.96, L.footH + L.flangeH * 0.76],
    [L.rFlange * 0.80, L.botFlangeTopY - 0.012 * S],
    [L.rCore + 0.025 * S, L.botFlangeTopY + 0.015 * S],
    [L.rCore, L.botFlangeTopY + 0.045 * S],
    [L.rCore, L.topFlangeBotY - 0.045 * S],
    [L.rCore + 0.025 * S, L.topFlangeBotY - 0.015 * S],
    [L.rFlange * 0.80, L.topFlangeBotY + 0.012 * S],
    [L.rFlange * 0.96, L.topFlangeBotY + L.flangeH * 0.24],
    [L.rFlange, L.topFlangeBotY + L.flangeH * 0.52],
    [L.rFlange * 0.98, L.spoolTopY - L.flangeH * 0.16],
    [L.rFlange * 0.90, L.spoolTopY],
    [0, L.spoolTopY]
  ];
  const spoolWoodGeo = makeLatheProfile(spoolProfile, segR, null, 38);
  const spoolWoodMesh = markNamedPart(makeMesh('spool_wooden_body', spoolWoodGeo, matWood));
  animGroup.add(spoolWoodMesh);
  spoolWoodGeo.dispose();

  // Carved dark-wood turned bead rings on upper & lower flanges
  const beadRingGeo = new THREE.TorusGeometry(L.rFlange * 0.87, 0.013 * S, 8, segR);
  const botBead = makeMesh('spool_flange_trim_bot', beadRingGeo, matWoodDark);
  botBead.rotation.x = Math.PI / 2;
  botBead.position.set(0, L.footH + L.flangeH * 0.78, 0);
  animGroup.add(botBead);

  const topBead = makeMesh('spool_flange_trim_top', beadRingGeo, matWoodDark);
  topBead.rotation.x = Math.PI / 2;
  topBead.position.set(0, L.topFlangeBotY + L.flangeH * 0.22, 0);
  animGroup.add(topBead);
  beadRingGeo.dispose();

  // 4 chunky floor-contact wood/rubber base pads (embedded into bottom flange)
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.014 * S, 0.085 * S, 0.008 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const pad = makeMesh(`spool_base_pad_${i + 1}`, padGeo, matWoodDark);
    pad.position.set(Math.cos(ang) * (L.rFlange * 0.72), (L.footH + 0.014 * S) * 0.5, Math.sin(ang) * (L.rFlange * 0.72));
    pad.rotation.y = -ang;
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 2. Top Label Medallion Cap, Vintage Paper Decal & Central Brass Spindle Ferrule
  const labelCapH = 0.012 * S;
  const labelCapGeo = makeLatheProfile([
    [0, 0],
    [L.rLabelCap, 0],
    [L.rLabelCap, labelCapH * 0.72],
    [L.rLabelCap * 0.96, labelCapH],
    [0, labelCapH]
  ], segR, null, 35);
  const labelCapMesh = markNamedPart(makeMesh('spool_top_label_cap', labelCapGeo, matWoodDark));
  labelCapMesh.position.set(0, L.spoolTopY - 0.002 * S, 0);
  animGroup.add(labelCapMesh);
  labelCapGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_spool_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.91, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.82, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL SILK', cx, cy - rOuter * 0.44, rOuter * 1.15);

    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('NO. 40 · 500M', cx, cy + rOuter * 0.46, rOuter * 1.15);

    ctx2d.fillStyle = pal.thread;
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + sx * rOuter * 0.52, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.06, clipCircle: true });

  const decalDiam = L.rLabelCap * 1.78;
  mountSurfaceDecal('spool_top_label_decal', labelCapMesh, matLabelDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Central recessed dark bore + brass ferrule eyelet proud of label center
  const borePlugGeo = makeLatheProfile([
    [0, 0],
    [L.rBore * 0.92, 0],
    [L.rBore * 0.92, 0.012 * S],
    [0, 0.012 * S]
  ], 16, null, 30);
  const borePlug = makeMesh('spool_bore_recess', borePlugGeo, matBoreDark);
  borePlug.position.set(0, L.spoolTopY + 0.006 * S, 0);
  animGroup.add(borePlug);
  borePlugGeo.dispose();

  const ferruleGeo = new THREE.TorusGeometry(L.rBore, 0.016 * S, 10, 20);
  const ferruleTop = markNamedPart(makeMesh('spool_bore_ferrule_top', ferruleGeo, matBrass));
  ferruleTop.rotation.x = Math.PI / 2;
  ferruleTop.position.set(0, L.spoolTopY + 0.016 * S, 0);
  animGroup.add(ferruleTop);

  const ferruleBot = makeMesh('spool_bore_ferrule_bot', ferruleGeo, matBrass);
  ferruleBot.rotation.x = Math.PI / 2;
  ferruleBot.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(ferruleBot);
  ferruleGeo.dispose();

  // 3. Plump Wound Thread Barrel + Continuous Helical Geometric Coils
  const bulge = 0.022 * S * threadFullness;
  const threadProfile = [
    [0, L.botFlangeTopY - 0.008 * S],
    [L.rThread * 0.92, L.botFlangeTopY - 0.008 * S],
    [L.rThread * 0.985, L.botFlangeTopY + L.barrelH * 0.12],
    [L.rThread + bulge, L.barrelMidY],
    [L.rThread * 0.985, L.topFlangeBotY - L.barrelH * 0.12],
    [L.rThread * 0.92, L.topFlangeBotY + 0.008 * S],
    [0, L.topFlangeBotY + 0.008 * S]
  ];
  const threadBarrelGeo = makeLatheProfile(threadProfile, segR, null, 45);
  const threadBarrelMesh = markNamedPart(makeMesh('spool_thread_barrel', threadBarrelGeo, matThread));
  animGroup.add(threadBarrelMesh);
  threadBarrelGeo.dispose();

  const evalBarrelRadius = (_y, t) => {
    const arch = Math.sin(t * Math.PI);
    return L.rThread * (0.955 + 0.045 * arch) + bulge * arch;
  };
  const coilTurns = Math.round(9 + 4 * (L.barrelH / (0.88 * S)));
  const coilGeo = wrapRibbonOnSurface(
    evalBarrelRadius,
    L.botFlangeTopY + 0.032 * S,
    L.topFlangeBotY - 0.032 * S,
    {
      turns: coilTurns,
      samples: lodSeg(132, 72),
      thickness: 0.018 * S,
      width: 0.022 * S,
      embed: 0.005 * S,
      startDeg: 18,
      profile: 'round'
    }
  );
  const coilMesh = markNamedPart(makeMesh('spool_thread_coil_wrap', coilGeo, matThreadAlt));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Cross-wound diagonal silk accent strands (front & back-3/4 visual texture)
  const crossStrand1Pts = [];
  const crossStrand2Pts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const y = L.botFlangeTopY + (0.06 + 0.88 * t) * L.barrelH;
    const r = evalBarrelRadius(y, t) + 0.008 * S;
    const a1 = -0.35 + t * 2.15;
    crossStrand1Pts.push([Math.cos(a1) * r, y, Math.sin(a1) * r]);
    const a2 = Math.PI + 0.25 - t * 2.05;
    crossStrand2Pts.push([Math.cos(a2) * r, y, Math.sin(a2) * r]);
  }
  const crossGeo1 = makeTaperedTube(crossStrand1Pts, 0.012 * S, 18, 6, { profile: 'round' });
  const cross1 = makeMesh('spool_thread_cross_strand_1', crossGeo1, matThreadAlt);
  animGroup.add(cross1);
  crossGeo1.dispose();

  const crossGeo2 = makeTaperedTube(crossStrand2Pts, 0.012 * S, 18, 6, { profile: 'round' });
  const cross2 = makeMesh('spool_thread_cross_strand_2', crossGeo2, matThreadAlt);
  animGroup.add(cross2);
  crossGeo2.dispose();

  // 4. Trailing Thread Tail (peels off front-right barrel, curls gracefully on floor)
  const rTail = 0.014 * S;
  const tailPts = [
    [(L.rThread - 0.01 * S) * 0.78, L.botFlangeTopY + L.barrelH * 0.34, (L.rThread - 0.01 * S) * 0.62],
    [(L.rFlange + 0.03 * S) * 0.78, L.botFlangeTopY + L.barrelH * 0.14, (L.rFlange + 0.03 * S) * 0.62],
    [(L.rFlange + 0.075 * S) * 0.76, L.footH + L.flangeH * 0.45, (L.rFlange + 0.075 * S) * 0.65],
    [L.rFlange * 0.92, rTail + 0.004 * S, L.rFlange * 0.78],
    [L.rFlange * 1.18, rTail, L.rFlange * 0.62],
    [L.rFlange * 1.32, rTail, L.rFlange * 0.26],
    [L.rFlange * 1.12, rTail, L.rFlange * 0.04],
    [L.rFlange * 1.24, rTail, -L.rFlange * 0.18]
  ];
  const tailRadii = [rTail * 0.95, rTail, rTail, rTail, rTail, rTail * 0.92, rTail * 0.82, rTail * 0.48];
  const tailGeo = makeTaperedTube(tailPts, tailRadii, lodSeg(28, 16), 8, { profile: 'round' });
  const tailMesh = markNamedPart(makeMesh('spool_thread_tail', tailGeo, matThread));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // Back-left starter thread knot & front-right lower catch peg (back_34 detail)
  const knotGeo = makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0));
  const starterKnot = makeMesh('spool_starter_knot', knotGeo, matThreadAlt);
  starterKnot.position.set(-L.rFlange * 0.68, L.topFlangeBotY + L.flangeH * 0.22, -L.rFlange * 0.68);
  animGroup.add(starterKnot);
  knotGeo.dispose();

  const catchPegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.042 * S, 0.032 * S, 0.007 * S, 1, 2.5));
  const catchPeg = makeMesh('spool_notch_peg', catchPegGeo, matBrass);
  catchPeg.position.set(L.rFlange * 0.75, L.footH + L.flangeH * 0.52, L.rFlange * 0.64);
  catchPeg.rotation.y = -0.68;
  animGroup.add(catchPeg);
  catchPegGeo.dispose();

  // 5. Optional Brass Flange Hoops, Rivets & Thread-Guide Clasp (Structure Knob 1)
  if (L.hasBrassRim) {
    const hoopGeo = new THREE.TorusGeometry(L.rFlange + 0.006 * S, 0.015 * S, 8, segR);
    const botHoop = markNamedPart(makeMesh('spool_brass_band_bot', hoopGeo, matBrass));
    botHoop.rotation.x = Math.PI / 2;
    botHoop.position.set(0, L.footH + L.flangeH * 0.50, 0);
    animGroup.add(botHoop);

    const topHoop = markNamedPart(makeMesh('spool_brass_band_top', hoopGeo, matBrass));
    topHoop.rotation.x = Math.PI / 2;
    topHoop.position.set(0, L.topFlangeBotY + L.flangeH * 0.50, 0);
    animGroup.add(topHoop);
    hoopGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + 0.35;
      const rx = Math.cos(ang) * (L.rFlange + 0.017 * S);
      const rz = Math.sin(ang) * (L.rFlange + 0.017 * S);
      const rBot = makeMesh(`spool_rivet_bot_${i + 1}`, rivetGeo, matBrass);
      rBot.position.set(rx, L.footH + L.flangeH * 0.50, rz);
      animGroup.add(rBot);

      const rTop = makeMesh(`spool_rivet_top_${i + 1}`, rivetGeo, matBrass);
      rTop.position.set(rx, L.topFlangeBotY + L.flangeH * 0.50, rz);
      animGroup.add(rTop);
    }
    rivetGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0.044 * S], [0.036 * S, 0.044 * S], [0.026 * S, -0.048 * S], [-0.026 * S, -0.048 * S]],
      0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const clasp = markNamedPart(makeMesh('spool_thread_guide_clasp', claspGeo, matBrass));
    clasp.position.set(L.rFlange * 0.77, L.footH + L.flangeH * 0.52, L.rFlange * 0.65);
    clasp.rotation.y = 0.88;
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  // 6. Optional Giant Sewing Needle, Glowing Pearl Pins & Brass Thimble (Structure Knob 2)
  if (L.hasSewingKit) {
    // Giant Steel Sewing Needle embedded into barrel below upper flange and rising cleanly clear of rim
    const needleLen = 0.78 * S;
    const rNeedle = 0.021 * S;
    const needleProfile = [
      [0, 0],
      [rNeedle * 0.45, needleLen * 0.14],
      [rNeedle * 0.92, needleLen * 0.36],
      [rNeedle, needleLen * 0.82],
      [rNeedle * 1.16, needleLen * 0.91],
      [rNeedle * 0.82, needleLen * 0.97],
      [0, needleLen]
    ];
    const needleGeo = makeLatheProfile(needleProfile, 12, null, 35);
    const needleGroup = new THREE.Group();
    needleGroup.name = 'sewing_needle_assembly';
    const needleShaft = markNamedPart(makeMesh('needle_shaft', needleGeo, matSteel));
    needleGroup.add(needleShaft);
    needleGeo.dispose();

    const eyeSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(rNeedle * 2.35, 0.075 * S, rNeedle * 0.68, 0.004 * S, 1, 2.2));
    const eyeSlot = makeMesh('needle_eye_slot', eyeSlotGeo, matBoreDark);
    eyeSlot.position.set(0, needleLen * 0.90, 0);
    needleGroup.add(eyeSlot);
    eyeSlotGeo.dispose();

    const eyeThreadGeo = makeTaperedTube([
      [0, needleLen * 0.90, -0.008 * S],
      [-0.08 * S, needleLen * 0.96, 0.05 * S],
      [-0.16 * S, needleLen * 0.82, 0.11 * S],
      [-0.12 * S, needleLen * 0.64, 0.06 * S]
    ], [0.009 * S, 0.011 * S, 0.010 * S, 0.006 * S], 14, 6, { profile: 'round' });
    const eyeThread = makeMesh('needle_thread_ribbon', eyeThreadGeo, matThreadAlt);
    needleGroup.add(eyeThread);
    eyeThreadGeo.dispose();

    // Orient needle so its tip embeds cleanly inside barrel and shaft clears the upper flange
    const nDir = new THREE.Vector3(-0.72, 0.56, 0.40).normalize();
    needleGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nDir);
    needleGroup.position.set(-L.rThread * 0.56, L.barrelMidY - L.barrelH * 0.06, L.rThread * 0.22);
    animGroup.add(needleGroup);

    // 3 Hero Pearl-Headed Tailor Pins (front-left, front-right, and back-right for 4-view polish)
    const pinSpecs = [
      { id: 1, az: 0.95, yFrac: 0.72, tiltUp: 0.34, len: 0.24 * S },
      { id: 2, az: 2.35, yFrac: 0.62, tiltUp: 0.28, len: 0.22 * S },
      { id: 3, az: -1.65, yFrac: 0.48, tiltUp: 0.30, len: 0.23 * S }
    ];
    const pinShaftGeo = new THREE.CylinderGeometry(0.0075 * S, 0.005 * S, 1.0, 8);
    const pinHeadGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
    const pinCollarGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);

    for (const ps of pinSpecs) {
      const yPin = L.botFlangeTopY + L.barrelH * ps.yFrac;
      const rSurf = evalBarrelRadius(yPin, ps.yFrac);
      const outVec = new THREE.Vector3(Math.cos(ps.az), ps.tiltUp, Math.sin(ps.az)).normalize();
      const basePos = new THREE.Vector3(Math.cos(ps.az) * (rSurf - 0.055 * S), yPin - 0.018 * S, Math.sin(ps.az) * (rSurf - 0.055 * S));

      const pinGroup = new THREE.Group();
      pinGroup.name = `tailor_pin_${ps.id}`;
      pinGroup.position.copy(basePos);
      pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), outVec);

      const shaft = makeMesh(`pin_${ps.id}_shaft`, pinShaftGeo, matSteel);
      shaft.scale.set(1, ps.len, 1);
      shaft.position.set(0, ps.len * 0.5, 0);
      pinGroup.add(shaft);

      const collar = makeMesh(`pin_${ps.id}_collar`, pinCollarGeo, matBrass);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, ps.len - 0.024 * S, 0);
      pinGroup.add(collar);

      const head = markNamedPart(makeMesh(`pin_${ps.id}_head`, pinHeadGeo, matPinGem, false));
      head.position.set(0, ps.len, 0);
      pinGroup.add(head);

      animGroup.add(pinGroup);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
    pinCollarGeo.dispose();

    // Resting Brass Tailor Thimble on floor (strict sum-of-radii spacing from spool)
    const thimbleProfile = [
      [0, 0],
      [L.rThimble, 0],
      [L.rThimble * 1.05, 0.016 * S],
      [L.rThimble * 0.96, 0.032 * S],
      [L.rThimble * 0.84, L.thimbleH * 0.78],
      [L.rThimble * 0.68, L.thimbleH * 0.95],
      [0, L.thimbleH]
    ];
    const thimbleGeo = makeLatheProfile(thimbleProfile, 18, null, 36);
    const thimbleMesh = markNamedPart(makeMesh('thimble_body', thimbleGeo, matBrass));
    thimbleMesh.position.set(L.thimbleX, 0, L.thimbleZ);
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();

    const thimbleBandGeo = new THREE.TorusGeometry(L.rThimble * 0.94, 0.011 * S, 8, 18);
    const thimbleBand = makeMesh('thimble_rim', thimbleBandGeo, matWoodDark);
    thimbleBand.rotation.x = Math.PI / 2;
    thimbleBand.position.set(L.thimbleX, 0.034 * S, L.thimbleZ);
    animGroup.add(thimbleBand);
    thimbleBandGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.spoolTopY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.spoolTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addAutoCollider(spoolWoodMesh, {
    name: 'col_spool_body',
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