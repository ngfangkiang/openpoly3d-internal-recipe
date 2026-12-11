// Asset: acme_dynamite_plunger | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered cartoon oak blasting box + brass hardware + prismatic T-handle plunger + arming lever + optional side cable spool.

export const meta = {
  id: 'acme_dynamite_plunger',
  name: 'ACME Dynamite Plunger',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'kinetic_trigger', 'interactive_plunger', 'customizable_colorway'],
  sceneTags: ['cartoon', 'acme', 'plunger', 'detonator', 'trigger', 'trap', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the T-handle plunger crossbar for small props or spark effects',
    slot_1: 'Left brass binding post terminal for detonator wire or status spark VFX',
    slot_2: 'Right brass binding post terminal for detonator wire or status spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'canyon_oak', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.56,
      step: 0.02
    },
    hasCableSpool: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    plungerPressed: {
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
      label: 'Classic ACME Plunger',
      values: { colorway: 'classic_crimson', accentColor: '', boxWidth: 0.44, hasCableSpool: true, plungerPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Trigger',
      values: { colorway: 'canyon_oak', accentColor: '', boxWidth: 0.36, hasCableSpool: false, plungerPressed: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Hazard Detonator',
      values: { colorway: 'hazard_yellow', accentColor: '', boxWidth: 0.56, hasCableSpool: true, plungerPressed: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Charged Night Trigger',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', boxWidth: 0.48, hasCableSpool: true, plungerPressed: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slammed Canyon Box',
      values: { colorway: 'canyon_oak', accentColor: '#00E5FF', boxWidth: 0.50, hasCableSpool: false, plungerPressed: 1.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cartoon_dynamite_bundle',
    'wooden_tnt_crate',
    'canyon_warning_signpost',
    'brass_mine_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'canyon_oak', 'hazard_yellow'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.36, 0.56, 0.44);
  const hasCableSpool = options.hasCableSpool !== undefined ? Boolean(options.hasCableSpool) : true;
  const plungerPressed = clamp(options.plungerPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCableSpool, plungerPressed, nightMode, scale: scaleVal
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
    classic_crimson: {
      box: '#B8333D',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      iron: '#3A414A',
      steel: '#B8C4D0',
      rubber: '#2B3038',
      accent: '#E03E36',
      glow: '#FF9E2C',
      decalBg: '#F6E8C8',
      decalInk: '#1F1B18',
      decalBanner: '#C93B4B'
    },
    canyon_oak: {
      box: '#8D5B34',
      wood: '#6E4726',
      brass: '#CFA049',
      iron: '#363C44',
      steel: '#B2BECB',
      rubber: '#282C33',
      accent: '#C93B4B',
      glow: '#FF9E2C',
      decalBg: '#EFE0BE',
      decalInk: '#261C14',
      decalBanner: '#7A2B24'
    },
    hazard_yellow: {
      box: '#D9A426',
      wood: '#7E522E',
      brass: '#D88D48',
      iron: '#2E333B',
      steel: '#C0CCD8',
      rubber: '#23272E',
      accent: '#D93829',
      glow: '#00E5FF',
      decalBg: '#23272E',
      decalInk: '#F4C430',
      decalBanner: '#D93829'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.44 * S;
  const boxD = 0.34 * S;
  const footH = 0.036 * S;
  const topCapH = 0.042 * S;
  const topY = footH + boxH + topCapH;
  const collarH = 0.058 * S;
  const rCollar = 0.056 * S;
  const rShaft = 0.020 * S;
  const plungerStroke = 0.25 * S;
  const shaftAboveCollar = 0.31 * S;
  const handleHalfW = Math.max(0.18 * S, boxW * 0.44);
  const rHandle = 0.030 * S;
  const handleTopLocalY = shaftAboveCollar + rHandle * 1.15;
  const postX = boxW * 0.27;
  const postZ = boxD * 0.24;
  const rPost = 0.022 * S;
  const rGauge = 0.046 * S;
  const rLamp = 0.036 * S;
  const rSpool = 0.115 * S;
  const spoolW = 0.095 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, topCapH, topY, collarH,
    rCollar, rShaft, plungerStroke, shaftAboveCollar,
    handleHalfW, rHandle, handleTopLocalY,
    postX, postZ, rPost, rGauge, rLamp, rSpool, spoolW,
    hasCableSpool: hasCableSpool ? 1 : 0,
    plungerPressed
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matBox = makeMat('mat_plunger_box', 'wood_natural', {
    color: pal.box, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matWood = makeMat('mat_plunger_handle', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_plunger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_plunger_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_plunger_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_plunger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_plunger_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.44, metalness: 0.06
  });
  const matGlass = makeMat('mat_plunger_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_plunger_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plunger_box) matByName.mat_plunger_box.color.set(p.box);
    if (matByName.mat_plunger_handle) matByName.mat_plunger_handle.color.set(p.wood);
    if (matByName.mat_plunger_brass) matByName.mat_plunger_brass.color.set(p.brass);
    if (matByName.mat_plunger_iron) matByName.mat_plunger_iron.color.set(p.iron);
    if (matByName.mat_plunger_steel) matByName.mat_plunger_steel.color.set(p.steel);
    if (matByName.mat_plunger_rubber) matByName.mat_plunger_rubber.color.set(p.rubber);
    if (matByName.mat_plunger_accent) matByName.mat_plunger_accent.color.set(p.accent);
    if (matByName.mat_plunger_glow) {
      matByName.mat_plunger_glow.color.set(gHex);
      setDayEmissive(matByName.mat_plunger_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_plunger_glow, gHex, 1.55);
    }
  });

  // 1. Base Rubberized Feet & Lower Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.028 * S, L.footH * 0.68, L.boxD + 0.028 * S, 0.010 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('plunger_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.footH * 0.66, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.082 * S, L.footH * 0.85, 0.082 * S, 0.012 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plunger_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.032 * S), L.footH * 0.425, sz * (L.boxD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Main Tapered Wooden Blasting Box & Stepped Top Cap
  const boxGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94, taperAnchor: 'bottom'
  });
  const boxMesh = markNamedPart(makeMesh('plunger_box_body', boxGeo, matBox));
  boxMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.98, L.topCapH, L.boxD * 0.98, 0.012 * S, 2, smoothVal));
  const topCap = markNamedPart(makeMesh('plunger_top_cap', topCapGeo, matWood));
  topCap.position.set(0, L.footH + L.boxH + L.topCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // 3. Corner Brackets, Horizontal Bands & Chunky 1.5x Rivets (Front + Back)
  const bandBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.016 * S, 0.036 * S, L.boxD + 0.016 * S, 0.008 * S, 1, 2.8));
  const bandBot = makeMesh('plunger_band_lower', bandBotGeo, matIron);
  bandBot.position.set(0, L.footH + 0.045 * S, 0);
  animGroup.add(bandBot);
  bandBotGeo.dispose();

  const bandTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.955 + 0.016 * S, 0.034 * S, L.boxD * 0.955 + 0.016 * S, 0.008 * S, 1, 2.8));
  const bandTop = makeMesh('plunger_band_upper', bandTopGeo, matBrass);
  bandTop.position.set(0, L.footH + L.boxH - 0.038 * S, 0);
  animGroup.add(bandTop);
  bandTopGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.boxH - 0.016 * S, 0.038 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`plunger_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boxW * 0.48 - 0.006 * S), L.footH + L.boxH * 0.5, sz * (L.boxD * 0.48 - 0.006 * S));
      corner.rotation.z = sx * 0.028;
      corner.rotation.x = -sz * 0.022;
      animGroup.add(corner);

      for (const [rIdx, ry] of [[1, 0.14], [2, 0.86]]) {
        const rivet = makeMesh(`plunger_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rIdx}`, rivetGeo, matIron);
        rivet.position.set(
          sx * (L.boxW * (0.50 - ry * 0.028) - 0.014 * S),
          L.footH + L.boxH * ry,
          sz * (L.boxD * (0.50 - ry * 0.028) + 0.008 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 4. Front ACME Stencil Plate & Back Recessed Inspection Hatch (4-View Detail)
  const matFrontDecal = makeCanvasDecal('mat_acme_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.decalBanner;
    ctx2d.fillRect(22, 22, w - 44, h * 0.48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACME', w * 0.5, h * 0.22 + 26, w - 76);
    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TNT PLUNGER', w * 0.5, h * 0.69, w - 72);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL 99 · HIGH VOLT', w * 0.5, h * 0.85, w - 72);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('plunger_front_stencil', boxMesh, matFrontDecal, [L.boxW * 0.68, L.boxH * 0.50], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearHatchGeo = makeRecessedPanel(L.boxW * 0.62, L.boxH * 0.54, 0.030 * S, 0.028 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearHatch = markNamedPart(makeMesh('plunger_rear_hatch', rearHatchGeo, matIron));
  rearHatch.position.set(0, L.footH + L.boxH * 0.5, -L.boxD * 0.485 - 0.012 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_acme_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4C430';
    for (let i = -h; i < w + h; i += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 20, 0);
      ctx2d.lineTo(i - h + 20, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(26, h * 0.24, w - 52, h * 0.52);
    ctx2d.strokeStyle = '#F4C430';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(26, h * 0.24, w - 52, h * 0.52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAND CLEAR', w * 0.5, h * 0.44, w - 78);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAGNETO COIL', w * 0.5, h * 0.64, w - 78);
  }, { width: 256, height: 192, roughness: 0.44, metalness: 0.14 });

  mountSurfaceDecal('plunger_rear_warning', rearHatch, matRearDecal, [L.boxW * 0.46, L.boxH * 0.36], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.014 * S,
    parent: animGroup
  });

  // 5. Top Deck Hardware: Guide Bushing, Binding Posts, Charge Gauge & Pilot Lamp
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.24, 0],
    [L.rCollar * 1.24, L.collarH * 0.28],
    [L.rCollar * 0.92, L.collarH * 0.42],
    [L.rCollar * 0.86, L.collarH * 0.82],
    [L.rCollar * 0.98, L.collarH * 0.90],
    [L.rCollar * 0.96, L.collarH],
    [0, L.collarH]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('plunger_guide_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.topY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.25, 0],
    [L.rPost * 1.25, 0.014 * S],
    [L.rPost * 0.72, 0.018 * S],
    [L.rPost * 0.72, 0.042 * S],
    [L.rPost * 1.05, 0.048 * S],
    [L.rPost * 1.05, 0.066 * S],
    [L.rPost * 0.55, 0.072 * S],
    [0, 0.072 * S]
  ], 14));
  const insulatorGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.38, 0], [L.rPost * 1.38, 0.012 * S], [0, 0.012 * S]
  ], 14);
  for (const [pIdx, sx] of [[1, -1], [2, 1]]) {
    const px = sx * L.postX;
    const ins = makeMesh(`binding_insulator_${pIdx}`, insulatorGeo, sx < 0 ? matAccent : matRubber);
    ins.position.set(px, L.topY - 0.005 * S, L.postZ);
    animGroup.add(ins);

    const post = markNamedPart(makeMesh(`binding_post_${pIdx}`, postGeo, matBrass));
    post.position.set(px, L.topY + 0.005 * S, L.postZ);
    animGroup.add(post);
  }
  postGeo.dispose();
  insulatorGeo.dispose();

  // Round Analog Charge Gauge (Top Rear-Left)
  const gaugeX = -L.boxW * 0.28;
  const gaugeZ = -L.boxD * 0.22;
  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rGauge * 1.12, 0],
    [L.rGauge * 1.12, 0.018 * S],
    [L.rGauge * 1.02, 0.030 * S],
    [L.rGauge * 0.94, 0.030 * S],
    [0, 0.030 * S]
  ], 20));
  const gaugeMesh = markNamedPart(makeMesh('plunger_charge_gauge', gaugeGeo, matBrass));
  gaugeMesh.position.set(gaugeX, L.topY - 0.006 * S, gaugeZ);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_charge_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.85, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.45, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#22262E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VOLT', cx, cy + rad * 0.44, rad * 1.1);
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });

  const gaugeDialSize = L.rGauge * 1.66;
  mountSurfaceDecal('charge_gauge_dial', gaugeMesh, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Glowing Pilot Lamp (Top Rear-Right)
  const lampX = L.boxW * 0.28;
  const lampZ = -L.boxD * 0.22;
  const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLamp * 1.18, 0], [L.rLamp * 1.18, 0.016 * S], [L.rLamp * 0.92, 0.024 * S], [0, 0.024 * S]
  ], 16));
  const lampBase = makeMesh('pilot_lamp_base', lampBaseGeo, matIron);
  lampBase.position.set(lampX, L.topY - 0.006 * S, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(L.rLamp * 0.56, 12, 10);
  const bulbMesh = markNamedPart(makeMesh('pilot_lamp_core', bulbGeo, matGlow, false));
  bulbMesh.position.set(lampX, L.topY + 0.028 * S, lampZ);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rLamp * 0.90, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62);
  const domeMesh = makeMesh('pilot_lamp_glass', domeGeo, matGlass, false);
  domeMesh.position.set(lampX, L.topY + 0.016 * S, lampZ);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // 6. Hinged Safety Arming Lever (Front Upper-Right Bezel)
  const leverMountX = L.boxW * 0.30;
  const leverMountY = L.footH + L.boxH * 0.76;
  const leverMountZ = L.boxD * 0.48;
  const switchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const switchPlate = makeMesh('arming_switch_plate', switchPlateGeo, matIron);
  switchPlate.position.set(leverMountX, leverMountY, leverMountZ);
  animGroup.add(switchPlate);
  switchPlateGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverMountX, leverMountY, leverMountZ + 0.008 * S], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: plungerPressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(-0.45 + plungerPressed * 0.90), 0, 0] });

  const leverStem = makeStrutBetween('arming_lever_stem', [0, 0, -0.006 * S], [0, 0, 0.068 * S], [0.009 * S, 0.007 * S], matSteel, {
    embed: 0.004 * S, radialSeg: 10, parent: leverOffset
  });
  void leverStem;
  const leverKnobGeo = new THREE.SphereGeometry(0.020 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('arming_lever_knob', leverKnobGeo, matAccent));
  leverKnob.position.set(0, 0, 0.072 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Signature Kinetic Plunger Assembly (prismatic_slide along Y)
  const springBotY = L.topY + L.collarH - 0.010 * S;
  const springSpanH = Math.max(0.055 * S, (L.shaftAboveCollar - 0.045 * S) - plungerPressed * L.plungerStroke);
  const springGeo = wrapRibbonOnSurface(L.rShaft * 1.72, springBotY, springBotY + springSpanH, {
    turns: 5.5, samples: 72, thickness: 0.0075 * S, width: 0.0075 * S, profile: 'round'
  });
  const springMesh = markNamedPart(makeMesh('plunger_return_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.topY + L.collarH - 0.008 * S, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: plungerPressed
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -plungerPressed * L.plungerStroke, 0]
  });

  const shaftEmbed = 0.065 * S;
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -shaftEmbed],
    [L.rShaft, -shaftEmbed],
    [L.rShaft, L.shaftAboveCollar],
    [0, L.shaftAboveCollar]
  ], 14));
  const shaftMesh = markNamedPart(makeMesh('plunger_rack_shaft', shaftGeo, matSteel));
  plungerOffset.add(shaftMesh);
  shaftGeo.dispose();

  // Rack teeth along rear of plunger shaft (-Z)
  const toothGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.6);
  for (let ti = 0; ti < 6; ti++) {
    const ty = 0.032 * S + ti * 0.040 * S;
    if (ty < L.shaftAboveCollar - 0.035 * S) {
      const tooth = makeMesh(`plunger_rack_tooth_${ti + 1}`, toothGeo, matIron);
      tooth.position.set(0, ty, -L.rShaft - 0.004 * S);
      plungerOffset.add(tooth);
    }
  }
  toothGeo.dispose();

  // T-Handle Central Junction Collar
  const tCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, 0.068 * S, 0.014 * S, 2, 2.4));
  const tCollar = markNamedPart(makeMesh('plunger_t_junction', tCollarGeo, matIron));
  tCollar.position.set(0, L.shaftAboveCollar, 0);
  plungerOffset.add(tCollar);
  tCollarGeo.dispose();

  // Turned Hardwood T-Handle Crossbar (along X)
  const handleGeo = makeLatheProfile([
    [0, -L.handleHalfW],
    [L.rHandle * 0.72, -L.handleHalfW],
    [L.rHandle * 1.12, -L.handleHalfW * 0.86],
    [L.rHandle * 1.06, -L.handleHalfW * 0.35],
    [L.rHandle * 0.94, 0],
    [L.rHandle * 1.06, L.handleHalfW * 0.35],
    [L.rHandle * 1.12, L.handleHalfW * 0.86],
    [L.rHandle * 0.72, L.handleHalfW],
    [0, L.handleHalfW]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('plunger_t_handle', handleGeo, matWood));
  handleMesh.rotation.z = -Math.PI * 0.5;
  handleMesh.position.set(0, L.shaftAboveCollar + 0.006 * S, 0);
  plungerOffset.add(handleMesh);
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHandle * 1.18, 0], [L.rHandle * 1.18, 0.022 * S], [L.rHandle * 0.84, 0.032 * S], [0, 0.032 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`plunger_handle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ferrule.position.set(sx * (L.handleHalfW - 0.018 * S), L.shaftAboveCollar + 0.006 * S, 0);
    plungerOffset.add(ferrule);
  }
  ferruleGeo.dispose();

  // 8. Left Side Carry Handle (-X)
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.068 * S, 0.145 * S, 0.005 * S, 1, 2.8));
  const leftPlate = makeMesh('side_handle_plate_r', sidePlateGeo, matIron);
  leftPlate.position.set(-L.boxW * 0.49, L.footH + L.boxH * 0.54, 0);
  animGroup.add(leftPlate);

  const carryHandleGeo = makeTaperedTube([
    [-L.boxW * 0.48, L.footH + L.boxH * 0.54, -0.052 * S],
    [-L.boxW * 0.48 - 0.048 * S, L.footH + L.boxH * 0.50, -0.044 * S],
    [-L.boxW * 0.48 - 0.054 * S, L.footH + L.boxH * 0.48, 0],
    [-L.boxW * 0.48 - 0.048 * S, L.footH + L.boxH * 0.50, 0.044 * S],
    [-L.boxW * 0.48, L.footH + L.boxH * 0.54, 0.052 * S]
  ], 0.011 * S, 16, 10);
  const carryHandle = markNamedPart(makeMesh('side_carry_handle_r', carryHandleGeo, matIron));
  animGroup.add(carryHandle);
  carryHandleGeo.dispose();

  if (!hasCableSpool) {
    const rightPlate = makeMesh('side_handle_plate_l', sidePlateGeo, matIron);
    rightPlate.position.set(L.boxW * 0.49, L.footH + L.boxH * 0.54, 0);
    animGroup.add(rightPlate);

    const carryHandleLGeo = makeTaperedTube([
      [L.boxW * 0.48, L.footH + L.boxH * 0.54, -0.052 * S],
      [L.boxW * 0.48 + 0.048 * S, L.footH + L.boxH * 0.50, -0.044 * S],
      [L.boxW * 0.48 + 0.054 * S, L.footH + L.boxH * 0.48, 0],
      [L.boxW * 0.48 + 0.048 * S, L.footH + L.boxH * 0.50, 0.044 * S],
      [L.boxW * 0.48, L.footH + L.boxH * 0.54, 0.052 * S]
    ], 0.011 * S, 16, 10);
    const carryHandleL = makeMesh('side_carry_handle_l', carryHandleLGeo, matIron);
    animGroup.add(carryHandleL);
    carryHandleLGeo.dispose();
  }
  sidePlateGeo.dispose();

  // 9. Optional Side Cable Spool & Twin Detonator Wire Leads (+X Asymmetry)
  if (hasCableSpool) {
    const spoolCenterX = L.boxW * 0.50 + 0.082 * S;
    const spoolCenterY = L.footH + L.boxH * 0.46;
    const bracketTop = makeStrutBetween('spool_bracket_upper', [L.boxW * 0.46, spoolCenterY + 0.08 * S, 0], [spoolCenterX, spoolCenterY, 0], [0.016 * S, 0.014 * S], matIron, {
      embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });
    const bracketBot = makeStrutBetween('spool_bracket_lower', [L.boxW * 0.46, spoolCenterY - 0.08 * S, 0], [spoolCenterX, spoolCenterY, 0], [0.016 * S, 0.014 * S], matIron, {
      embed: 0.018 * S, radialSeg: 10, parent: animGroup
    });
    void bracketTop;
    void bracketBot;

    const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.spoolW * 0.5],
      [L.rSpool, -L.spoolW * 0.5],
      [L.rSpool, -L.spoolW * 0.36],
      [L.rSpool * 0.52, -L.spoolW * 0.34],
      [L.rSpool * 0.52, L.spoolW * 0.34],
      [L.rSpool, L.spoolW * 0.36],
      [L.rSpool, L.spoolW * 0.5],
      [0, L.spoolW * 0.5]
    ], 20));
    const spoolMesh = markNamedPart(makeMesh('detonator_cable_spool', spoolGeo, matWood));
    spoolMesh.rotation.z = -Math.PI * 0.5;
    spoolMesh.position.set(spoolCenterX, spoolCenterY, 0);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    const coilGeo = wrapRibbonOnSurface(L.rSpool * 0.76, -L.spoolW * 0.30, L.spoolW * 0.30, {
      turns: 6.0, samples: 84, thickness: 0.012 * S, width: 0.012 * S, profile: 'round'
    });
    const coilMesh = markNamedPart(makeMesh('detonator_wire_coil', coilGeo, matRubber));
    coilMesh.rotation.z = -Math.PI * 0.5;
    coilMesh.position.set(spoolCenterX, spoolCenterY, 0);
    animGroup.add(coilMesh);
    coilGeo.dispose();

    const crankArm = makeStrutBetween('spool_crank_arm', [spoolCenterX + L.spoolW * 0.44, spoolCenterY, 0], [spoolCenterX + L.spoolW * 0.58, spoolCenterY + 0.068 * S, 0.022 * S], [0.010 * S, 0.008 * S], matBrass, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });
    void crankArm;

    const crankGripGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.017 * S, 0.042 * S], [0.012 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const crankGrip = makeMesh('spool_crank_grip', crankGripGeo, matAccent);
    crankGrip.rotation.z = -Math.PI * 0.5;
    crankGrip.position.set(spoolCenterX + L.spoolW * 0.56, spoolCenterY + 0.068 * S, 0.022 * S);
    animGroup.add(crankGrip);
    crankGripGeo.dispose();

    // Twin insulated wire leads from top binding posts to the side spool
    const leadRightGeo = makeTaperedTube([
      [L.postX, L.topY + 0.036 * S, L.postZ],
      [L.boxW * 0.44, L.topY + 0.030 * S, L.postZ + 0.025 * S],
      [L.boxW * 0.52, L.topY - 0.040 * S, L.postZ * 0.7],
      [spoolCenterX - 0.01 * S, spoolCenterY + L.rSpool * 0.45, 0.04 * S]
    ], 0.007 * S, 16, 8);
    const leadRight = makeMesh('detonator_lead_wire_1', leadRightGeo, matAccent);
    animGroup.add(leadRight);
    leadRightGeo.dispose();

    const leadLeftGeo = makeTaperedTube([
      [-L.postX, L.topY + 0.036 * S, L.postZ],
      [0, L.topY + 0.022 * S, L.postZ + 0.062 * S],
      [L.boxW * 0.47, L.topY - 0.015 * S, L.postZ + 0.042 * S],
      [spoolCenterX + 0.01 * S, spoolCenterY + L.rSpool * 0.35, 0.055 * S]
    ], 0.007 * S, 18, 8);
    const leadLeft = makeMesh('detonator_lead_wire_2', leadLeftGeo, matRubber);
    animGroup.add(leadLeft);
    leadLeftGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', plungerOffset, [0, L.handleTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.postX, L.topY + 0.072 * S, L.postZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.postX, L.topY + 0.072 * S, L.postZ], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([plinthMesh, boxMesh, topCap], {
    name: 'col_plunger_box',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([tCollar, handleMesh], {
    name: 'col_plunger_handle',
    type: 'box',
    parentNode: plungerOffset,
    layer: 'mechanism'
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