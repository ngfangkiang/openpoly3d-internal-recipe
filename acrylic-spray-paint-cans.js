// Asset: acrylic_spray_paint_cans | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Studio cluster of acrylic spray paint cans with color-coded donuts, uncapped hero nozzle, and optional carry caddy.

export const meta = {
  id: 'acrylic_spray_paint_cans',
  name: 'Acrylic Spray Paint Cans',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway', 'night_glow'],
  sceneTags: ['crafting', 'art', 'paint', 'spray_can', 'acrylic', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center above the caddy handle or hero cans for light prop placement',
    slot_1: 'Spray nozzle tip on the uncapped hero acrylic can for mist VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_street',
      options: ['neon_street', 'pastel_studio', 'metallic_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
      step: 0.02
    },
    canCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCaddyTray: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Street 4-Pack Caddy',
      values: { colorway: 'neon_street', accentColor: '', canHeight: 0.24, canCount: 4, hasCaddyTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Trio',
      values: { colorway: 'pastel_studio', accentColor: '', canHeight: 0.20, canCount: 3, hasCaddyTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Metallic 5-Pack Caddy',
      values: { colorway: 'metallic_pro', accentColor: '', canHeight: 0.30, canCount: 5, hasCaddyTray: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'UV Fluorescent Studio Set',
      values: { colorway: 'neon_street', accentColor: '#00E5FF', canHeight: 0.26, canCount: 4, hasCaddyTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Loose 5-Can Cluster',
      values: { colorway: 'pastel_studio', accentColor: '#FF3B6B', canHeight: 0.28, canCount: 5, hasCaddyTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artist_paint_palette_set',
    'wooden_studio_easel',
    'spray_paint_stencil_kit',
    'paint_roller_and_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_street', 'pastel_studio', 'metallic_pro'], 'neon_street');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canHeight = clamp(options.canHeight, 0.20, 0.30, 0.24);
  const canCount = clampInt(options.canCount, 3, 5, 4);
  const hasCaddyTray = options.hasCaddyTray !== undefined ? Boolean(options.hasCaddyTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, canHeight, canCount, hasCaddyTray, nightMode, scale: scaleVal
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
    neon_street: {
      cans: ['#E83B68', '#18B8D8', '#F0C830', '#7A4BD6', '#48C858'],
      wood: '#9C6B3F',
      metal: '#3A414A',
      brass: '#D4A24C',
      tin: '#C4CFD9',
      nozzle: '#F4F6F8',
      glow: '#FF3B6B'
    },
    pastel_studio: {
      cans: ['#E27A64', '#68B498', '#F0D478', '#7894D8', '#D884A4'],
      wood: '#AD8055',
      metal: '#5E6672',
      brass: '#D9AE5B',
      tin: '#CFD8E0',
      nozzle: '#FFF6E5',
      glow: '#FF9E2C'
    },
    metallic_pro: {
      cans: ['#C8323B', '#2B68C8', '#D8A23C', '#2E9468', '#586270'],
      wood: '#6E4726',
      metal: '#2F3540',
      brass: '#B8C4D0',
      tin: '#D0DBE4',
      nozzle: '#E6ECF2',
      glow: '#00E5FF'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.neon_street;
  const heroHex = resolveHex(accentColor, pal.cans[0]);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCan = 0.036 * S;
  const rCap = 0.0355 * S;
  const rNozzle = 0.0115 * S;
  const rHandle = 0.013 * S;
  const rRivet = 0.0055 * S;
  const hCan = canHeight * S;
  const hCap = 0.044 * S;
  const footH = 0.012 * S;
  const trayH = 0.056 * S;
  const trayBorder = 0.016 * S;
  const trayRecess = trayH * 0.62;
  const trayInnerW = 0.288 * S;
  const trayInnerD = 0.192 * S;
  const trayW = trayInnerW + trayBorder * 2;
  const trayD = trayInnerD + trayBorder * 2;
  const canBaseY = hasCaddyTray ? (footH + trayH - trayRecess) : 0;
  const handleY = canBaseY + hCan + 0.068 * S;
  const topSocketY = hasCaddyTray ? (handleY + rHandle) : (canBaseY + hCan + hCap * 0.28);

  const L = strictLayout({
    S, rCan, rCap, rNozzle, rHandle, rRivet, hCan, hCap,
    footH, trayH, trayBorder, trayRecess, trayInnerW, trayInnerD, trayW, trayD,
    canBaseY, handleY, topSocketY, canCount, hasCaddyTray
  });

  const canMats = [];
  for (let i = 0; i < 5; i++) {
    const baseHex = i === 0 ? heroHex : pal.cans[i];
    const isMetalPro = colorway === 'metallic_pro';
    canMats.push(makeMat(`mat_can_paint_${i}`, 'primary_surface', {
      color: baseHex,
      roughness: isMetalPro ? 0.28 : 0.38,
      metalness: isMetalPro ? 0.42 : 0.08,
      hdrMetalness: isMetalPro ? 0.72 : 0.14,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18
    }));
  }

  const matHeroDonut = makeMat('mat_hero_uv_donut', 'emissive_core', {
    color: heroHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matTin = makeMat('mat_can_tinplate', 'metal_hardware', {
    color: pal.tin,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matNozzle = makeMat('mat_can_nozzle', 'secondary_trim', {
    color: pal.nozzle,
    roughness: 0.48,
    metalness: 0.04
  });

  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });

  const matMetal = makeMat('mat_caddy_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });

  const matBrass = makeMat('mat_caddy_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });

  const matCard = makeMat('mat_swatch_card', 'cloth_accent', {
    color: '#F2EDE2',
    roughness: 0.82,
    metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_street;
    const hHex = rHex(applied.accentColor, p.cans[0]);
    const gHex = rHex(applied.accentColor, p.glow);
    const metalMode = applied.colorway === 'metallic_pro';
    for (let i = 0; i < 5; i++) {
      const m = matByName[`mat_can_paint_${i}`];
      if (m) {
        m.color.set(i === 0 ? hHex : p.cans[i]);
        setBasePbr(m, {
          roughness: metalMode ? 0.28 : 0.38,
          metalness: metalMode ? 0.42 : 0.08,
          hdrMetalness: metalMode ? 0.72 : 0.14
        });
      }
    }
    if (matByName.mat_hero_uv_donut) {
      matByName.mat_hero_uv_donut.color.set(hHex);
      setDayEmissive(matByName.mat_hero_uv_donut, gHex, 0.10);
      setNightEmissive(matByName.mat_hero_uv_donut, gHex, 1.25);
    }
    if (matByName.mat_can_tinplate) matByName.mat_can_tinplate.color.set(p.tin);
    if (matByName.mat_can_nozzle) matByName.mat_can_nozzle.color.set(p.nozzle);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_caddy_metal) matByName.mat_caddy_metal.color.set(p.metal);
    if (matByName.mat_caddy_brass) matByName.mat_caddy_brass.color.set(p.brass);
  });

  const segLathe = lodSeg(20, 12);
  const canBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rCan * 0.84, 0],
    [L.rCan * 0.94, 0.004 * S],
    [L.rCan, 0.011 * S],
    [L.rCan, L.hCan * 0.74],
    [L.rCan * 1.028, L.hCan * 0.748],
    [L.rCan * 0.96, L.hCan * 0.758],
    [0, L.hCan * 0.758]
  ], segLathe);

  const canShoulderGeo = makeLatheProfile([
    [0, L.hCan * 0.745],
    [L.rCan * 0.97, L.hCan * 0.750],
    [L.rCan * 0.90, L.hCan * 0.802],
    [L.rCan * 0.70, L.hCan * 0.855],
    [L.rCan * 0.46, L.hCan * 0.888],
    [L.rCan * 0.49, L.hCan * 0.902],
    [L.rCan * 0.35, L.hCan * 0.902],
    [L.rCan * 0.30, L.hCan * 0.880],
    [0, L.hCan * 0.880]
  ], segLathe);

  const canDonutGeo = makeLatheProfile([
    [L.rCan * 0.74, L.hCan * 0.754],
    [L.rCan * 0.99, L.hCan * 0.754],
    [L.rCan * 0.995, L.hCan * 0.778],
    [L.rCan * 0.94, L.hCan * 0.804],
    [L.rCan * 0.76, L.hCan * 0.808],
    [L.rCan * 0.72, L.hCan * 0.780],
    [L.rCan * 0.74, L.hCan * 0.754]
  ], segLathe);

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, L.hCap * 0.78],
    [L.rCap * 0.94, L.hCap * 0.93],
    [L.rCap * 0.78, L.hCap],
    [0, L.hCap]
  ], segLathe);

  const valveStemGeo = makeLatheProfile([
    [0, L.hCan * 0.875],
    [0.0045 * S, L.hCan * 0.875],
    [0.0045 * S, L.hCan * 0.925],
    [0, L.hCan * 0.925]
  ], 10);

  const nozzleCapGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 0.92, 0],
    [L.rNozzle, 0.003 * S],
    [L.rNozzle, 0.014 * S],
    [L.rNozzle * 0.86, 0.018 * S],
    [0, 0.018 * S]
  ], 14);

  const nozzleOrificeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.006 * S, 0.004 * S, 0.0015 * S, 1, 2.4));

  const labelTitles = ['ACRYLIC PRO', 'STUDIO MIST', 'CHROMA 400', 'ULTRA MATTE', 'STREET GLOSS'];
  const labelCodes = ['A-01', 'B-14', 'Y-08', 'V-22', 'G-05'];

  const canSlots = [
    { x: 0, z: 0.048 * S, yaw: 0.04, uncapped: true },
    { x: -0.096 * S, z: 0.048 * S, yaw: -0.18, uncapped: false },
    { x: 0.096 * S, z: -0.048 * S, yaw: 0.22, uncapped: false },
    { x: -0.096 * S, z: -0.048 * S, yaw: -0.12, uncapped: false },
    { x: 0, z: -0.048 * S, yaw: 0.08, uncapped: false }
  ];

  for (let i = 0; i < L.canCount; i++) {
    const slot = canSlots[i];
    const jitterX = L.hasCaddyTray ? 0 : (rand() - 0.5) * 0.008 * S;
    const jitterZ = L.hasCaddyTray ? 0 : (rand() - 0.5) * 0.008 * S;
    const cx = slot.x + jitterX;
    const cz = slot.z + jitterZ;
    const cy = L.hasCaddyTray ? (L.canBaseY - 0.002 * S) : 0;

    const canBody = markNamedPart(makeMesh(`spray_can_body_${i + 1}`, canBodyGeo, canMats[i]));
    canBody.position.set(cx, cy, cz);
    canBody.rotation.y = slot.yaw;
    animGroup.add(canBody);

    const canShoulder = makeMesh(`spray_can_shoulder_${i + 1}`, canShoulderGeo, matTin);
    canShoulder.position.set(cx, cy, cz);
    canShoulder.rotation.y = slot.yaw;
    animGroup.add(canShoulder);

    const donutMat = i === 0 ? matHeroDonut : canMats[i];
    const canDonut = makeMesh(`spray_can_donut_${i + 1}`, canDonutGeo, donutMat);
    canDonut.position.set(cx, cy, cz);
    canDonut.rotation.y = slot.yaw;
    animGroup.add(canDonut);

    const matLabel = makeCanvasDecal(`mat_can_label_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E222A';
      ctx2d.fillRect(0, 0, w, h * 0.24);
      ctx2d.fillStyle = i === 0 ? heroHex : pal.cans[i];
      ctx2d.fillRect(0, h * 0.24, w, h * 0.14);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(labelTitles[i], w * 0.5, h * 0.16, w - 24);
      ctx2d.fillStyle = '#222630';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(labelCodes[i], w * 0.5, h * 0.58, w - 28);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillStyle = '#555E6B';
      ctx2d.fillText('400ML · HIGH PIGMENT', w * 0.5, h * 0.74, w - 24);
      ctx2d.fillStyle = '#1E222A';
      for (let b = 0; b < 14; b++) {
        const bw = (b % 3 === 0) ? 6 : 3;
        ctx2d.fillRect(36 + b * 13, h * 0.82, bw, h * 0.12);
      }
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

    mountSurfaceDecal(`spray_can_label_${i + 1}`, canBody, matLabel, [L.rCan * 1.48, L.hCan * 0.46], {
      face: '+z',
      offsetUV: [0, -L.hCan * 0.02],
      surfaceOffset: 0.0022 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    if (slot.uncapped) {
      const stem = makeMesh(`spray_can_stem_${i + 1}`, valveStemGeo, matNozzle);
      stem.position.set(cx, cy, cz);
      animGroup.add(stem);

      const nozzle = markNamedPart(makeMesh(`spray_can_nozzle_${i + 1}`, nozzleCapGeo, matNozzle));
      nozzle.position.set(cx, cy + L.hCan * 0.915, cz);
      nozzle.rotation.y = slot.yaw;
      animGroup.add(nozzle);

      const orifice = makeMesh(`spray_can_orifice_${i + 1}`, nozzleOrificeGeo, matHeroDonut);
      orifice.position.set(
        cx + Math.sin(slot.yaw) * (L.rNozzle + 0.001 * S),
        cy + L.hCan * 0.915 + 0.009 * S,
        cz + Math.cos(slot.yaw) * (L.rNozzle + 0.001 * S)
      );
      orifice.rotation.y = slot.yaw;
      animGroup.add(orifice);

      const looseCap = markNamedPart(makeMesh('hero_can_loose_cap', capGeo, canMats[0]));
      looseCap.position.set(0.096 * S, cy, 0.048 * S);
      looseCap.rotation.y = 0.45;
      animGroup.add(looseCap);
    } else {
      const cap = markNamedPart(makeMesh(`spray_can_cap_${i + 1}`, capGeo, canMats[i]));
      cap.position.set(cx, cy + L.hCan * 0.752, cz);
      cap.rotation.y = slot.yaw;
      animGroup.add(cap);
    }
  }

  canBodyGeo.dispose();
  canShoulderGeo.dispose();
  canDonutGeo.dispose();
  capGeo.dispose();
  valveStemGeo.dispose();
  nozzleCapGeo.dispose();
  nozzleOrificeGeo.dispose();

  if (L.hasCaddyTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('paint_caddy_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.005 * S, 1, roleProfile.smoothness));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.trayH + 0.004 * S, 0.024 * S, 0.004 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.024 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.024 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`caddy_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matMetal);
        bracket.position.set(sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.006 * S));
        animGroup.add(bracket);

        const rivet = makeMesh(`caddy_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.72, sz * (L.trayD * 0.5 + 0.006 * S));
        animGroup.add(rivet);
      }

      const uprightH = L.handleY - (L.footH + L.trayH * 0.55);
      const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, uprightH, 0.022 * S, 0.004 * S, 1, 2.6));
      const upright = markNamedPart(makeMesh(`caddy_upright_${sx > 0 ? 'l' : 'r'}`, uprightGeo, matMetal));
      upright.position.set(sx * (L.trayW * 0.5 - 0.007 * S), L.footH + L.trayH * 0.55 + uprightH * 0.5, 0);
      animGroup.add(upright);
      uprightGeo.dispose();

      const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 1.18, 0],
        [L.rHandle * 1.18, 0.018 * S],
        [0, 0.018 * S]
      ], 12);
      const ferrule = makeMesh(`caddy_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
      ferrule.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      ferrule.position.set(sx * (L.trayW * 0.5 - 0.014 * S), L.handleY, 0);
      animGroup.add(ferrule);
      ferruleGeo.dispose();
    }
    footGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    const gripLen = L.trayW - 0.044 * S;
    const gripGeo = makeLatheProfile([
      [0, -gripLen * 0.5],
      [L.rHandle * 0.92, -gripLen * 0.5],
      [L.rHandle, -gripLen * 0.35],
      [L.rHandle * 1.06, 0],
      [L.rHandle, gripLen * 0.35],
      [L.rHandle * 0.92, gripLen * 0.5],
      [0, gripLen * 0.5]
    ], 14);
    const gripMesh = markNamedPart(makeMesh('caddy_carry_handle', gripGeo, matWood));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0, L.handleY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const dividerBar = makeStrutBetween(
      'caddy_center_divider',
      [-L.trayW * 0.5 + 0.012 * S, L.canBaseY + 0.056 * S, 0],
      [L.trayW * 0.5 - 0.012 * S, L.canBaseY + 0.056 * S, 0],
      0.004 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(dividerBar);

    const matPlaque = makeCanvasDecal('mat_caddy_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#232832';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ACRYLIC STUDIO', w * 0.5, h * 0.64, w - 28);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28 });

    mountSurfaceDecal('caddy_front_plaque', trayMesh, matPlaque, [0.14 * S, 0.032 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  } else {
    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.005 * S, 0.068 * S, 0.002 * S, 1, 2.2));
    const cardMesh = markNamedPart(makeMesh('paint_swatch_card', cardGeo, matCard));
    cardMesh.position.set(-0.072 * S, 0.0025 * S, 0.132 * S);
    cardMesh.rotation.y = 0.22;
    animGroup.add(cardMesh);
    cardGeo.dispose();

    const matSwatch = makeCanvasDecal('mat_swatch_dots', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5F0E4';
      ctx2d.fillRect(0, 0, w, h);
      const swatchColors = [heroHex, pal.cans[1], pal.cans[2], pal.cans[3]];
      for (let k = 0; k < swatchColors.length; k++) {
        ctx2d.fillStyle = swatchColors[k];
        ctx2d.beginPath();
        ctx2d.arc(40 + k * 58, h * 0.48, 20, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#333A44';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('COLOR TEST', w * 0.5, h * 0.88, w - 20);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.0 });

    mountSurfaceDecal('swatch_card_decal', cardMesh, matSwatch, [0.095 * S, 0.058 * S], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0018 * S,
      parent: animGroup
    });
  }

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.canBaseY + L.hCan * 0.94, 0.048 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spray_paint_cans',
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