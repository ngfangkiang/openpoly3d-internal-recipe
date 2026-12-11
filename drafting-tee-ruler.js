// Asset: drafting_tee_ruler | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center
// Blueprint: Precision T-Square drafting ruler on weighted studio stand with optional protractor head & sliding vernier cursor

export const meta = {
  id: 'drafting_tee_ruler',
  name: 'Drafting Tee Ruler',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_instrument', 'customizable_colorway'],
  sceneTags: ['drafting', 'ruler', 't_square', 'architecture', 'geometry', 'education', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top center above the T-head crossbar for floating UI callout labels or tooltips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'anodized_studio', 'blueprint_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasProtractorHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSlidingCursor: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut T-Square',
      values: { colorway: 'artisan_walnut', accentColor: '', bladeLength: 0.96, hasProtractorHead: true, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic Ruler',
      values: { colorway: 'anodized_studio', accentColor: '', bladeLength: 0.72, hasProtractorHead: false, hasSlidingCursor: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Architect T-Square',
      values: { colorway: 'blueprint_cobalt', accentColor: '', bladeLength: 1.24, hasProtractorHead: true, hasSlidingCursor: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Backlit Blueprint Ruler',
      values: { colorway: 'blueprint_cobalt', accentColor: '#00E5FF', bladeLength: 1.00, hasProtractorHead: true, hasSlidingCursor: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Studio Vernier T-Square',
      values: { colorway: 'anodized_studio', accentColor: '#FF9E2C', bladeLength: 1.08, hasProtractorHead: false, hasSlidingCursor: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'architect_set_square',
    'brass_drafting_compass',
    'triangular_scale_ruler',
    'drafting_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'anodized_studio', 'blueprint_cobalt'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeLength = clamp(options.bladeLength, 0.72, 1.24, 0.96);
  const hasProtractorHead = options.hasProtractorHead !== undefined ? Boolean(options.hasProtractorHead) : true;
  const hasSlidingCursor = options.hasSlidingCursor !== undefined ? Boolean(options.hasSlidingCursor) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bladeLength, hasProtractorHead, hasSlidingCursor, nightMode, scale: S
  });

  const PALETTES = {
    artisan_walnut:   { head: '#6E4726', blade: '#D8B486', hardware: '#D4A24C', plinth: '#2A2F38', acrylic: '#B8E4F8', glow: '#FF9E2C', scaleBg: '#F4E8D2', scaleInk: '#2B1F14' },
    anodized_studio:  { head: '#3A414A', blade: '#DCE4EC', hardware: '#B8C4D0', plinth: '#232830', acrylic: '#9ED8F5', glow: '#00E5FF', scaleBg: '#EBF0F5', scaleInk: '#1C242E' },
    blueprint_cobalt: { head: '#244A8A', blade: '#E4EDF7', hardware: '#D4A24C', plinth: '#1E2533', acrylic: '#8FD3F4', glow: '#00E5FF', scaleBg: '#EEF5FC', scaleInk: '#162A4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.022 * S;
  const plinthW = 0.54 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.36 * S;
  const plinthTopY = footH + plinthH;
  const bladeLen = bladeLength * S;
  const bladeCoreW = 0.082 * S;
  const bladeEdgeW = 0.024 * S;
  const bladeTotalW = bladeCoreW + bladeEdgeW * 2 - 0.010 * S;
  const bladeD = 0.024 * S;
  const bladeEdgeD = 0.014 * S;
  const bladeZ = 0.012 * S;
  const bladeBotY = plinthTopY - 0.016 * S;
  const bladeTopY = bladeBotY + bladeLen;
  const headW = 0.62 * S;
  const headH = 0.112 * S;
  const headD = 0.048 * S;
  const headY = bladeTopY + headH * 0.24;
  const headZ = bladeZ - bladeD * 0.5 - headD * 0.5 + 0.008 * S;
  const rProt = 0.094 * S;
  const rRivet = 0.009 * S;
  const rGrommet = 0.017 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    bladeLen, bladeCoreW, bladeEdgeW, bladeTotalW, bladeD, bladeEdgeD,
    bladeZ, bladeBotY, bladeTopY, headW, headH, headD, headY, headZ,
    rProt, rRivet, rGrommet, hasProtractorHead, hasSlidingCursor
  });

  const isWood = colorway === 'artisan_walnut';
  const matHead = makeMat('mat_ruler_head', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.head, roughness: isWood ? 0.72 : 0.36, metalness: isWood ? 0.03 : 0.22,
    microKind: isWood ? 'wood' : 'panel_lines'
  });
  const matBlade = makeMat('mat_ruler_blade', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.blade, roughness: isWood ? 0.68 : 0.34, metalness: isWood ? 0.02 : 0.18,
    hdrClearcoat: isWood ? 0.25 : 0.55
  });
  const matHardware = makeMat('mat_ruler_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_ruler_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_ruler_acrylic', 'glass_clear', {
    color: pal.acrylic, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false
  });
  const matGlow = makeMat('mat_ruler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ruler_head) matByName.mat_ruler_head.color.set(p.head);
    if (matByName.mat_ruler_blade) matByName.mat_ruler_blade.color.set(p.blade);
    if (matByName.mat_ruler_hardware) matByName.mat_ruler_hardware.color.set(p.hardware);
    if (matByName.mat_ruler_plinth) matByName.mat_ruler_plinth.color.set(p.plinth);
    if (matByName.mat_ruler_acrylic) matByName.mat_ruler_acrylic.color.set(p.acrylic);
    if (matByName.mat_ruler_glow) {
      matByName.mat_ruler_glow.color.set(g);
      setDayEmissive(matByName.mat_ruler_glow, g, 0.25);
      setNightEmissive(matByName.mat_ruler_glow, g, 1.45);
    }
    if (matByName.mat_ruler_plaque_decal) {
      setDayEmissive(matByName.mat_ruler_plaque_decal, g, 0.18);
      setNightEmissive(matByName.mat_ruler_plaque_decal, g, 1.15);
    }
  });

  // 1. Weighted Studio Plinth & Feet
  const plinth = markNamedPart(makeMesh(
    'ruler_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.009 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ruler_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
      foot.position.set(sx * (L.plinthW * 0.39), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthCollar = makeMesh(
    'ruler_plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, 0.018 * S, L.plinthD * 0.74, 0.008 * S, 2, 2.5)),
    matHardware
  );
  plinthCollar.position.set(0, L.plinthTopY + 0.005 * S, 0);
  animGroup.add(plinthCollar);

  const plinthLed = makeMesh(
    'ruler_plinth_led_strip',
    makeRoundedBox(L.plinthW * 0.52, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4),
    matGlow,
    false
  );
  plinthLed.position.set(0, L.plinthTopY + 0.014 * S, L.plinthD * 0.37 - 0.004 * S);
  animGroup.add(plinthLed);

  // Front Spec Plaque mounted cleanly on plinth +Z face
  const plaqueHousing = markNamedPart(makeMesh(
    'ruler_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.072 * S, 0.032 * S, 0.009 * S, 2, 2.6)),
    matHardware
  ));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TEE RULER · 90°', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRECISION DRAFTING SCALE', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512, height: 144, roughness: 0.28, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('ruler_plaque_face', plaqueHousing, matPlaqueDecal, [0.24 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Base Blade Clamping Jaws & Rear Support Strut
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeTotalW + 0.036 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  const jawFront = markNamedPart(makeMesh('ruler_clamp_jaw_f', jawGeo, matHardware));
  jawFront.position.set(0, L.plinthTopY + 0.036 * S, L.bladeZ + L.bladeD * 0.5 + 0.011 * S);
  const jawBack = makeMesh('ruler_clamp_jaw_b', jawGeo, matHardware);
  jawBack.position.set(0, L.plinthTopY + 0.036 * S, L.bladeZ - L.bladeD * 0.5 - 0.011 * S);
  animGroup.add(jawFront, jawBack);
  jawGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.058 * S, 8);
  for (const sx of [-1, 1]) {
    const bolt = makeMesh(`ruler_clamp_bolt_${sx > 0 ? 'l' : 'r'}`, clampBoltGeo, matPlinth);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(sx * (L.bladeTotalW * 0.5 + 0.012 * S), L.plinthTopY + 0.038 * S, L.bladeZ);
    animGroup.add(bolt);
  }
  clampBoltGeo.dispose();

  const rearAnchor = makeMesh(
    'ruler_rear_strut_anchor',
    bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.062 * S, 0.009 * S, 2, 2.5)),
    matHardware
  );
  rearAnchor.position.set(0, L.plinthTopY + 0.018 * S, -L.plinthD * 0.30);
  animGroup.add(rearAnchor);

  const rearBossY = L.bladeBotY + L.bladeLen * 0.56;
  const rearBoss = makeMesh(
    'ruler_rear_blade_boss',
    bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.5)),
    matHardware
  );
  rearBoss.position.set(0, rearBossY, L.bladeZ - L.bladeD * 0.5 - 0.008 * S);
  animGroup.add(rearBoss);

  makeStrutBetween(
    'ruler_rear_support_strut',
    [0, L.plinthTopY + 0.024 * S, -L.plinthD * 0.30],
    [0, rearBossY, L.bladeZ - L.bladeD * 0.5 - 0.012 * S],
    [0.015 * S, 0.012 * S],
    matHardware,
    { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );

  // 2. Main Graduated Drafting Blade & Clear Acrylic Inking Edges
  const bladeCore = markNamedPart(makeMesh(
    'ruler_blade_core',
    makeRoundedBox(L.bladeCoreW, L.bladeLen, L.bladeD, 0.006 * S, 2, 2.5),
    matBlade
  ));
  bladeCore.position.set(0, L.bladeBotY + L.bladeLen * 0.5, L.bladeZ);
  animGroup.add(bladeCore);

  const edgeGeo = makeRoundedBox(L.bladeEdgeW, L.bladeLen - 0.016 * S, L.bladeEdgeD, 0.004 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const edgeMesh = makeMesh(`ruler_acrylic_edge_${sx > 0 ? 'l' : 'r'}`, edgeGeo, matAcrylic, false);
    edgeMesh.position.set(sx * (L.bladeCoreW * 0.5 + L.bladeEdgeW * 0.5 - 0.005 * S), L.bladeBotY + L.bladeLen * 0.5, L.bladeZ);
    animGroup.add(edgeMesh);
  }
  edgeGeo.dispose();

  // Front Metric & Imperial Graduation Scale Decal
  const matFrontScale = makeCanvasDecal('mat_ruler_front_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.scaleBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.scaleInk;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = pal.scaleInk;
    const majorCount = 12;
    const padY = 44;
    const spanY = h - padY * 2;
    for (let i = 0; i <= majorCount * 5; i++) {
      const y = padY + (i / (majorCount * 5)) * spanY;
      const isMajor = i % 5 === 0;
      const tickL = isMajor ? 46 : 24;
      ctx2d.fillRect(6, y - (isMajor ? 2 : 1), tickL, isMajor ? 4 : 2);
      ctx2d.fillRect(w - 6 - tickL, y - (isMajor ? 2 : 1), tickL, isMajor ? 4 : 2);
      if (isMajor) {
        const cmVal = (majorCount - i / 5) * 5;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`${cmVal}`, w * 0.5, y, w - 110);
      }
    }
    ctx2d.fillStyle = '#B84A27';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRIC · CM', w * 0.5, 24, w - 24);
  }, { width: 192, height: 1024, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('ruler_front_scale_decal', bladeCore, matFrontScale, [L.bladeCoreW * 0.86, L.bladeLen * 0.78], {
    face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Reference Conversion Table Decal (for back_34 richness)
  const matRearChart = makeCanvasDecal('mat_ruler_rear_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ISO 1:100', w * 0.5, 42, w - 24);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = '18px sans-serif';
    const rows = ['1 IN = 25.4 MM', '1 FT = 304.8 MM', '90° TRUE SQUARE', 'CLASS I TOOL'];
    rows.forEach((txt, idx) => {
      ctx2d.fillText(txt, w * 0.5, 96 + idx * 54, w - 28);
    });
  }, { width: 192, height: 320, roughness: 0.46, metalness: 0.12 });

  mountSurfaceDecal('ruler_rear_chart_decal', bladeCore, matRearChart, [L.bladeCoreW * 0.78, 0.22 * S], {
    face: '-z', offsetUV: [0, 0.20 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Hanging Grommet Ring at lower blade near clamp
  const grommetY = L.bladeBotY + 0.125 * S;
  const grommetRing = makeMesh('ruler_hang_grommet', new THREE.TorusGeometry(L.rGrommet, 0.005 * S, 8, 18), matHardware);
  grommetRing.position.set(0, grommetY, L.bladeZ + L.bladeD * 0.5 + 0.003 * S);
  const grommetCore = makeMesh('ruler_hang_recess', new THREE.CylinderGeometry(L.rGrommet * 0.76, L.rGrommet * 0.76, L.bladeD + 0.008 * S, 14), matPlinth);
  grommetCore.rotation.x = Math.PI * 0.5;
  grommetCore.position.set(0, grommetY, L.bladeZ);
  animGroup.add(grommetRing, grommetCore);

  // 3. Sculpted T-Head (Crossbar / Stock) with End-Caps, Rear Drafting Lip & Gusset
  const headBar = markNamedPart(makeMesh(
    'ruler_tee_head',
    makeRoundedBox(L.headW, L.headH, L.headD, 0.014 * S, 3, roleProfile.smoothness),
    matHead
  ));
  headBar.position.set(0, L.headY, L.headZ);
  animGroup.add(headBar);

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.headH + 0.008 * S, L.headD + 0.008 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`ruler_head_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHardware);
    cap.position.set(sx * (L.headW * 0.5 - 0.004 * S), L.headY, L.headZ);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Rear Drafting-Board Hook Lip & Matte Rubber Anti-Slip Pads
  const rearLip = markNamedPart(makeMesh(
    'ruler_head_rear_lip',
    makeRoundedBox(L.headW * 0.90, L.headH * 0.44, 0.032 * S, 0.008 * S, 2, 2.5),
    matHead
  ));
  rearLip.position.set(0, L.headY - L.headH * 0.24, L.headZ - L.headD * 0.5 - 0.010 * S);
  animGroup.add(rearLip);

  const gripPadGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`ruler_rear_grip_pad_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matPlinth);
    pad.position.set(sx * (L.headW * 0.28), L.headY - L.headH * 0.44, L.headZ - L.headD * 0.5 - 0.010 * S);
    animGroup.add(pad);
  }
  gripPadGeo.dispose();

  const rearBrandPlate = makeMesh(
    'ruler_head_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.040 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
    matHardware
  );
  rearBrandPlate.position.set(0, L.headY + L.headH * 0.16, L.headZ - L.headD * 0.5 - 0.003 * S);
  animGroup.add(rearBrandPlate);

  // Front Brass T-Joint Gusset Plate & 5 Chunky Domed Rivets
  const gussetPts = [
    [-0.105 * S, 0.044 * S], [0.105 * S, 0.044 * S],
    [0.105 * S, -0.016 * S], [0.052 * S, -0.022 * S],
    [0.046 * S, -0.088 * S], [-0.046 * S, -0.088 * S],
    [-0.052 * S, -0.022 * S], [-0.105 * S, -0.016 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const gussetMesh = markNamedPart(makeMesh('ruler_tee_gusset', gussetGeo, matHardware));
  gussetMesh.position.set(0, L.headY - 0.006 * S, L.bladeZ + L.bladeD * 0.5 + 0.004 * S);
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-0.078 * S, 0.014 * S], [0.078 * S, 0.014 * S],
    [0, 0.014 * S], [-0.024 * S, -0.062 * S], [0.024 * S, -0.062 * S]
  ];
  rivetCoords.forEach(([rx, ry], idx) => {
    const rv = makeMesh(`ruler_gusset_rivet_${idx + 1}`, rivetGeo, matHardware);
    rv.position.set(rx, L.headY - 0.006 * S + ry, L.bladeZ + L.bladeD * 0.5 + 0.012 * S);
    animGroup.add(rv);
  });
  rivetGeo.dispose();

  // 4. Optional Protractor Head & Knurled Locking Thumbscrew
  if (L.hasProtractorHead) {
    const protY = L.headY - 0.012 * S;
    const protZ = L.bladeZ + L.bladeD * 0.5 + 0.014 * S;

    const dialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.006 * S], [L.rProt, -0.006 * S], [L.rProt * 1.02, 0],
      [L.rProt * 0.96, 0.007 * S], [0, 0.007 * S]
    ], 28));
    const dialBase = markNamedPart(makeMesh('ruler_protractor_dial', dialBaseGeo, matHardware));
    dialBase.rotation.x = Math.PI * 0.5;
    dialBase.position.set(0, protY, protZ);
    animGroup.add(dialBase);
    dialBaseGeo.dispose();

    const matProtDecal = makeCanvasDecal('mat_ruler_protractor_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A2F38';
      ctx2d.lineWidth = 6;
      ctx2d.stroke();
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const isMajor = deg % 45 === 0;
        const rIn = isMajor ? r * 0.68 : r * 0.80;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(rad) * rIn, cy + Math.sin(rad) * rIn);
        ctx2d.lineTo(cx + Math.cos(rad) * (r * 0.94), cy + Math.sin(rad) * (r * 0.94));
        ctx2d.lineWidth = isMajor ? 5 : 2.5;
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#B84A27';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('90°', cx, cy - r * 0.44, 70);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.10 });

    const dialFace = mountSurfaceDecal('ruler_protractor_face', dialBase, matProtDecal, [L.rProt * 1.72, L.rProt * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    if (dialFace) dialFace.position.z = protZ + 0.010 * S;

    const knobGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S],
      [0.028 * S, 0.016 * S], [0.028 * S, 0.032 * S],
      [0.022 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const lockKnob = markNamedPart(makeMesh('ruler_protractor_knob', knobGeo, matHardware));
    lockKnob.rotation.x = Math.PI * 0.5;
    lockKnob.position.set(0, protY, protZ + 0.008 * S);
    animGroup.add(lockKnob);
    knobGeo.dispose();

    const lockCap = makeMesh('ruler_protractor_cap', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
    lockCap.position.set(0, protY, protZ + 0.044 * S);
    animGroup.add(lockCap);
  }

  // 5. Optional Sliding Vernier Cursor on Zeroed Prismatic Pivot
  if (L.hasSlidingCursor) {
    const cursorY = L.bladeBotY + L.bladeLen * 0.48;
    const cursorPivot = markNamedPart(mountPivotAtLocal('cursor_pivot', animGroup, [0, cursorY, L.bladeZ], {
      role: 'vernier_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-L.bladeLen * 0.24, L.bladeLen * 0.24] },
      defaultOpenRatio: 0
    }));

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.092 * S, L.bladeD + 0.024 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`ruler_cursor_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matHardware);
      cheek.position.set(sx * (L.bladeTotalW * 0.5 + 0.013 * S), 0, 0);
      cursorPivot.add(cheek);
    }
    cheekGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeTotalW + 0.040 * S, 0.020 * S, 0.014 * S, 0.004 * S, 1, 2.4));
    for (const sy of [-1, 1]) {
      const bridgeF = makeMesh(`ruler_cursor_bridge_f_${sy > 0 ? 't' : 'b'}`, bridgeGeo, matPlinth);
      bridgeF.position.set(0, sy * 0.036 * S, L.bladeD * 0.5 + 0.010 * S);
      cursorPivot.add(bridgeF);
    }
    bridgeGeo.dispose();

    const bridgeRear = makeMesh(
      'ruler_cursor_bridge_rear',
      makeRoundedBox(L.bladeTotalW + 0.040 * S, 0.078 * S, 0.012 * S, 0.004 * S, 1, 2.4),
      matPlinth
    );
    bridgeRear.position.set(0, 0, -L.bladeD * 0.5 - 0.010 * S);
    cursorPivot.add(bridgeRear);

    const lensGlass = makeMesh(
      'ruler_cursor_lens',
      makeRoundedBox(L.bladeCoreW + 0.012 * S, 0.052 * S, 0.008 * S, 0.002 * S, 1, 2.2),
      matAcrylic,
      false
    );
    lensGlass.position.set(0, 0, L.bladeD * 0.5 + 0.011 * S);
    cursorPivot.add(lensGlass);

    const hairline = makeMesh(
      'ruler_cursor_hairline',
      makeRoundedBox(L.bladeTotalW + 0.016 * S, 0.005 * S, 0.006 * S, 0.001 * S, 1, 2.2),
      matGlow,
      false
    );
    hairline.position.set(0, 0, L.bladeD * 0.5 + 0.016 * S);
    cursorPivot.add(hairline);

    const thumbGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S],
      [0.018 * S, 0.018 * S], [0.018 * S, 0.034 * S],
      [0.014 * S, 0.038 * S], [0, 0.038 * S]
    ], 14);
    const thumbScrew = makeMesh('ruler_cursor_thumbscrew', thumbGeo, matHardware);
    thumbScrew.rotation.z = -Math.PI * 0.5;
    thumbScrew.position.set(L.bladeTotalW * 0.5 + 0.022 * S, 0, 0);
    cursorPivot.add(thumbScrew);
    thumbGeo.dispose();
  }

  // 6. Standard Showcase Socket & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.headY + L.headH * 0.5 + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_drafting_tee_ruler',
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