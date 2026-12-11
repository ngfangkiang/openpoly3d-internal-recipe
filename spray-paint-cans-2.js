// Asset: spray_paint_cans | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized aerosol spray paint can cluster with optional stamped steel carry caddy, removable cap, spare nozzles, and UV glow accents.

export const meta = {
  id: 'spray_paint_cans',
  name: 'Spray Paint Cans',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['spray', 'paint', 'graffiti', 'art', 'workshop', 'crafting', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top handle or hero can crown anchor for tag/signifier attachment',
    slot_1: 'Front-right tray slot for spare nozzle or marker pickup',
    slot_2: 'Back-left tray slot for extra paint can or rag prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_vibrant',
      options: ['street_vibrant', 'cyber_neon', 'studio_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCarryCaddy: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Street Art Caddy',
      values: { colorway: 'street_vibrant', accentColor: '', canCount: 4, hasCarryCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Loose Trio Set',
      values: { colorway: 'studio_pastel', accentColor: '', canCount: 3, hasCarryCaddy: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Full Crew 5-Pack',
      values: { colorway: 'street_vibrant', accentColor: '#FF9E2C', canCount: 5, hasCarryCaddy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'UV Glow Night Kit',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', canCount: 4, hasCarryCaddy: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose 5-Can Cluster',
      values: { colorway: 'cyber_neon', accentColor: '#FF3B6B', canCount: 5, hasCarryCaddy: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'paint_roller_tray',
    'graffiti_stencil_kit',
    'workshop_tool_caddy',
    'wooden_artist_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeRecessedPanel, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_vibrant', 'cyber_neon', 'studio_pastel'], 'street_vibrant');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canCount = clampInt(options.canCount, 3, 5, 4);
  const hasCarryCaddy = options.hasCarryCaddy !== undefined ? Boolean(options.hasCarryCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, canCount, hasCarryCaddy, nightMode, scale: scaleVal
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
    street_vibrant: {
      hero: '#E63946',
      sec: '#2F6FD6',
      tert: '#F4A236',
      primer: '#3A414A',
      slim: '#3B8C5A',
      caddy: '#4A525E',
      rubber: '#262A30',
      glow: '#FF9E2C'
    },
    cyber_neon: {
      hero: '#FF3B6B',
      sec: '#00B4D8',
      tert: '#9B5DE5',
      primer: '#2B303A',
      slim: '#00E676',
      caddy: '#353C48',
      rubber: '#1F2329',
      glow: '#00E5FF'
    },
    studio_pastel: {
      hero: '#F28482',
      sec: '#6C9BCF',
      tert: '#F6BD60',
      primer: '#5C6470',
      slim: '#84A59D',
      caddy: '#D8CFC4',
      rubber: '#4A4642',
      glow: '#FF8A80'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_vibrant;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = hasCarryCaddy ? 0.018 * S : 0;
  const caddyW = 0.54 * S;
  const caddyD = 0.36 * S;
  const caddyH = 0.082 * S;
  const caddyBorder = 0.028 * S;
  const caddyRecess = 0.056 * S;
  const floorY = hasCarryCaddy ? (footH + caddyH - caddyRecess) : 0;
  const handleArchY = floorY + 0.365 * S;
  const rHero = 0.056 * S;
  const hHero = 0.275 * S;
  const rMed = 0.054 * S;
  const hMed = 0.255 * S;
  const rSmall = 0.048 * S;
  const hSmall = 0.215 * S;
  const rTall = 0.054 * S;
  const hTall = 0.285 * S;
  const rSlim = 0.046 * S;
  const hSlim = 0.240 * S;
  const rCap = 0.044 * S;

  const L = strictLayout({
    S, canCount, hasCarryCaddy,
    footH, caddyW, caddyD, caddyH, caddyBorder, caddyRecess, floorY, handleArchY,
    rHero, hHero, rMed, hMed, rSmall, hSmall, rTall, hTall, rSlim, hSlim, rCap
  });

  const matHero = makeMat('mat_can_hero', 'primary_surface', {
    color: pal.hero, roughness: 0.42, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matSec = makeMat('mat_can_secondary', 'primary_surface', {
    color: pal.sec, roughness: 0.42, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matTert = makeMat('mat_can_tertiary', 'primary_surface', {
    color: pal.tert, roughness: 0.42, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matPrimer = makeMat('mat_can_primer', 'secondary_trim', {
    color: pal.primer, roughness: 0.72, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matSlim = makeMat('mat_can_slim', 'primary_surface', {
    color: pal.slim, roughness: 0.42, metalness: 0.06, weathering: roleProfile.weatheringPreset
  });
  const matLabel = makeMat('mat_can_label_paper', 'cloth_accent', {
    color: '#F5EFE6', roughness: 0.76, metalness: 0.02
  });
  const matChrome = makeMat('mat_can_chrome', 'metal_hardware', {
    color: '#C8D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCaddy = makeMat('mat_caddy_steel', 'metal_hardware', {
    color: pal.caddy, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_caddy_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matNozzle = makeMat('mat_nozzle_plastic', 'secondary_trim', {
    color: '#F8F4EC', roughness: 0.52, metalness: 0.02
  });
  const matCapHero = makeMat('mat_cap_hero', 'primary_surface', {
    color: pal.hero, roughness: 0.16, metalness: 0.06
  });
  const matCapSec = makeMat('mat_cap_sec', 'primary_surface', {
    color: pal.sec, roughness: 0.16, metalness: 0.06
  });
  const matCapTert = makeMat('mat_cap_tert', 'primary_surface', {
    color: pal.tert, roughness: 0.16, metalness: 0.06
  });
  const matCapPrimer = makeMat('mat_cap_primer', 'secondary_trim', {
    color: '#22262C', roughness: 0.24, metalness: 0.05
  });
  const matCapSlim = makeMat('mat_cap_slim', 'primary_surface', {
    color: pal.slim, roughness: 0.16, metalness: 0.06
  });
  const matUvGlow = makeMat('mat_uv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_vibrant;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_can_hero) matByName.mat_can_hero.color.set(p.hero);
    if (matByName.mat_cap_hero) matByName.mat_cap_hero.color.set(p.hero);
    if (matByName.mat_can_secondary) matByName.mat_can_secondary.color.set(p.sec);
    if (matByName.mat_cap_sec) matByName.mat_cap_sec.color.set(p.sec);
    if (matByName.mat_can_tertiary) matByName.mat_can_tertiary.color.set(p.tert);
    if (matByName.mat_cap_tert) matByName.mat_cap_tert.color.set(p.tert);
    if (matByName.mat_can_primer) matByName.mat_can_primer.color.set(p.primer);
    if (matByName.mat_can_slim) matByName.mat_can_slim.color.set(p.slim);
    if (matByName.mat_cap_slim) matByName.mat_cap_slim.color.set(p.slim);
    if (matByName.mat_caddy_steel) matByName.mat_caddy_steel.color.set(p.caddy);
    if (matByName.mat_caddy_rubber) matByName.mat_caddy_rubber.color.set(p.rubber);
    if (matByName.mat_uv_glow) {
      matByName.mat_uv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uv_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_uv_glow, gHex, 1.35);
    }
  });

  const matLabelDecal = makeCanvasDecal('mat_spray_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(10, 58, w - 20, 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHROMA', w * 0.5, 42, w - 32);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SPRAY 400ML', w * 0.5, 96, w - 32);
    ctx2d.fillStyle = '#E63946';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.28, 122, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, 122, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, 122, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 148, roughness: 0.48, metalness: 0.04 });

  const matStencilDecal = makeCanvasDecal('mat_caddy_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4A236';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8F4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ART LAB 04', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 64, roughness: 0.44, metalness: 0.12 });

  const canSegs = lodSeg(18, 12);
  const cupSegs = lodSeg(14, 10);

  function buildSprayCan(cfg) {
    const canGrp = makeGroup(`can_group_${cfg.id}`);
    const r = cfg.radius;
    const h = cfg.height;
    const hBody = h * 0.76;
    const hDome = h * 0.92;

    const bodyGeo = makeLatheProfile([
      [0, 0],
      [r * 0.90, 0],
      [r * 0.98, 0.008 * S],
      [r * 1.01, 0.016 * S],
      [r * 0.99, 0.024 * S],
      [r, hBody - 0.012 * S],
      [r * 1.02, hBody],
      [r * 0.97, hBody + 0.008 * S],
      [r * 0.84, hBody + (hDome - hBody) * 0.48],
      [r * 0.56, hDome],
      [0, hDome]
    ], canSegs);
    const bodyMesh = markNamedPart(makeMesh(`spray_can_${cfg.id}_body`, bodyGeo, cfg.bodyMat));
    canGrp.add(bodyMesh);
    bodyGeo.dispose();

    const labelGeo = makeLatheProfile([
      [r * 1.006, hBody * 0.16],
      [r * 1.014, hBody * 0.19],
      [r * 1.014, hBody * 0.82],
      [r * 1.006, hBody * 0.85]
    ], canSegs);
    const labelBand = makeMesh(`spray_can_${cfg.id}_label_band`, labelGeo, matLabel);
    canGrp.add(labelBand);
    labelGeo.dispose();

    mountSurfaceDecal(`spray_can_${cfg.id}_label_decal`, bodyMesh, matLabelDecal, [r * 1.38, hBody * 0.48], {
      face: cfg.decalFace || '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: canGrp
    });

    const donutGeo = makeLatheProfile([
      [r * 0.52, hDome - 0.004 * S],
      [r * 0.72, hDome - 0.002 * S],
      [r * 0.74, hDome + 0.007 * S],
      [r * 0.54, hDome + 0.010 * S],
      [r * 0.50, hDome + 0.004 * S]
    ], cupSegs);
    const donutMesh = makeMesh(`spray_can_${cfg.id}_donut`, donutGeo, cfg.isUvHero ? matUvGlow : cfg.capMat);
    canGrp.add(donutMesh);
    donutGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, hDome - 0.002 * S],
      [r * 0.52, hDome - 0.002 * S],
      [r * 0.55, hDome + 0.014 * S],
      [r * 0.46, hDome + 0.022 * S],
      [r * 0.24, hDome + 0.024 * S],
      [0, hDome + 0.024 * S]
    ], cupSegs);
    const cupMesh = makeMesh(`spray_can_${cfg.id}_valve_cup`, cupGeo, matChrome);
    canGrp.add(cupMesh);
    cupGeo.dispose();

    if (cfg.capped) {
      const capH = h * 0.22;
      const capGeo = makeLatheProfile([
        [0, hBody + 0.004 * S],
        [r * 0.94, hBody + 0.004 * S],
        [r * 0.98, hBody + 0.014 * S],
        [r * 0.95, hBody + capH * 0.78],
        [r * 0.84, hBody + capH * 0.95],
        [r * 0.62, hBody + capH],
        [0, hBody + capH]
      ], canSegs);
      const capMesh = markNamedPart(makeMesh(`spray_can_${cfg.id}_cap`, capGeo, cfg.capMat));
      canGrp.add(capMesh);
      capGeo.dispose();
    } else {
      const stemGeo = makeLatheProfile([
        [0, hDome + 0.016 * S],
        [r * 0.14, hDome + 0.016 * S],
        [r * 0.14, hDome + 0.036 * S],
        [0, hDome + 0.036 * S]
      ], 10);
      const stemMesh = makeMesh(`spray_can_${cfg.id}_stem`, stemGeo, matNozzle);
      canGrp.add(stemMesh);
      stemGeo.dispose();

      const nozGeo = makeLatheProfile([
        [0, hDome + 0.030 * S],
        [r * 0.34, hDome + 0.030 * S],
        [r * 0.36, hDome + 0.044 * S],
        [r * 0.33, hDome + 0.064 * S],
        [r * 0.24, hDome + 0.070 * S],
        [0, hDome + 0.068 * S]
      ], cupSegs);
      const nozMesh = markNamedPart(makeMesh(`spray_can_${cfg.id}_nozzle`, nozGeo, matNozzle));
      canGrp.add(nozMesh);
      nozGeo.dispose();

      const dotGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
      const dotMesh = makeMesh(`spray_can_${cfg.id}_nozzle_dot`, dotGeo, cfg.isUvHero ? matUvGlow : cfg.bodyMat, false);
      dotMesh.position.set(0, hDome + 0.050 * S, r * 0.33);
      canGrp.add(dotMesh);
      dotGeo.dispose();
    }

    canGrp.position.set(cfg.x, L.floorY, cfg.z);
    canGrp.rotation.y = cfg.yaw || 0;
    animGroup.add(canGrp);
  }

  if (L.hasCarryCaddy) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, L.caddyBorder, L.caddyRecess, 0.012 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('spray_caddy_tray', caddyGeo, matCaddy));
    caddyMesh.position.set(0, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.footH + 0.008 * S, 0.064 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`caddy_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.caddyW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.caddyD * 0.5 - 0.048 * S));
        animGroup.add(foot);

        const rivet = makeMesh(`caddy_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
        rivet.position.set(sx * (L.caddyW * 0.5 - 0.036 * S), L.footH + L.caddyH * 0.62, sz * (L.caddyD * 0.5 + 0.004 * S));
        animGroup.add(rivet);
      }
    }
    footGeo.dispose();
    rivetGeo.dispose();

    const handlePts = [
      [-L.caddyW * 0.48, L.footH + L.caddyH * 0.72, 0],
      [-L.caddyW * 0.48, L.handleArchY - 0.055 * S, 0],
      [-L.caddyW * 0.34, L.handleArchY, 0],
      [L.caddyW * 0.34, L.handleArchY, 0],
      [L.caddyW * 0.48, L.handleArchY - 0.055 * S, 0],
      [L.caddyW * 0.48, L.footH + L.caddyH * 0.72, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, lodSeg(22, 14), lodSeg(10, 8), { capEnds: true });
    const handleMesh = markNamedPart(makeMesh('caddy_carry_handle', handleGeo, matChrome));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.095 * S],
      [0.018 * S, -0.095 * S],
      [0.022 * S, -0.078 * S],
      [0.023 * S, 0],
      [0.022 * S, 0.078 * S],
      [0.018 * S, 0.095 * S],
      [0, 0.095 * S]
    ], lodSeg(14, 10));
    const gripMesh = markNamedPart(makeMesh('caddy_handle_grip', gripGeo, matRubber));
    gripMesh.rotation.z = Math.PI * 0.5;
    gripMesh.position.set(0, L.handleArchY, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.048 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const brk = makeMesh(`caddy_handle_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matCaddy);
      brk.position.set(sx * (L.caddyW * 0.5 - 0.008 * S), L.footH + L.caddyH * 0.76, 0);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    mountSurfaceDecal('caddy_front_stencil', caddyMesh, matStencilDecal, [0.22 * S, 0.048 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('caddy_back_stencil', caddyMesh, matStencilDecal, [0.22 * S, 0.048 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  buildSprayCan({
    id: 'hero',
    x: -0.062 * S,
    z: 0.068 * S,
    radius: L.rHero,
    height: L.hHero,
    yaw: 0.14,
    capped: false,
    isUvHero: true,
    decalFace: '+z',
    bodyMat: matHero,
    capMat: matCapHero
  });

  buildSprayCan({
    id: 'secondary',
    x: 0.058 * S,
    z: -0.066 * S,
    radius: L.rMed,
    height: L.hMed,
    yaw: -0.26,
    capped: true,
    isUvHero: false,
    decalFace: '-z',
    bodyMat: matSec,
    capMat: matCapSec
  });

  buildSprayCan({
    id: 'pocket',
    x: 0.095 * S,
    z: 0.068 * S,
    radius: L.rSmall,
    height: L.hSmall,
    yaw: -0.42,
    capped: true,
    isUvHero: false,
    decalFace: '+z',
    bodyMat: matTert,
    capMat: matCapTert
  });

  if (L.canCount >= 4) {
    buildSprayCan({
      id: 'primer',
      x: -0.092 * S,
      z: -0.068 * S,
      radius: L.rTall,
      height: L.hTall,
      yaw: 0.35,
      capped: true,
      isUvHero: false,
      decalFace: '-z',
      bodyMat: matPrimer,
      capMat: matCapPrimer
    });
  }

  if (L.canCount >= 5) {
    buildSprayCan({
      id: 'slim',
      x: -0.188 * S,
      z: 0.024 * S,
      radius: L.rSlim,
      height: L.hSlim,
      yaw: 0.58,
      capped: true,
      isUvHero: false,
      decalFace: '+z',
      bodyMat: matSlim,
      capMat: matCapSlim
    });
  }

  const looseCapH = 0.056 * S;
  const looseCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap, 0.008 * S],
    [L.rCap * 0.96, looseCapH * 0.78],
    [L.rCap * 0.82, looseCapH * 0.95],
    [L.rCap * 0.60, looseCapH],
    [0, looseCapH]
  ], canSegs);
  const looseCapMesh = markNamedPart(makeMesh('spray_loose_cap', looseCapGeo, matCapHero));
  looseCapMesh.position.set(0.186 * S, L.floorY, -0.038 * S);
  animGroup.add(looseCapMesh);
  looseCapGeo.dispose();

  const looseNozGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.016 * S, 0.014 * S],
    [0.014 * S, 0.024 * S],
    [0.009 * S, 0.028 * S],
    [0, 0.027 * S]
  ], 10);
  for (const [ni, nx, nz, nyaw] of [[1, 0.016, 0.108, 0.4], [2, 0.186, 0.058, -0.8]]) {
    const spareNoz = makeMesh(`spare_nozzle_${ni}`, looseNozGeo, matNozzle);
    spareNoz.position.set(nx * S, L.floorY, nz * S);
    spareNoz.rotation.y = nyaw;
    animGroup.add(spareNoz);
  }
  looseNozGeo.dispose();

  const splatterGeo = makeSmoothBlob(0.024 * S, {
    wSeg: 10, hSeg: 6, amp: 0.18, freq: 3.4, scaleX: 1.25, scaleY: 0.16, scaleZ: 0.92, seed: 19
  });
  const splatterMesh = makeMesh('uv_paint_splatter', splatterGeo, matUvGlow, false);
  splatterMesh.position.set(0.022 * S, L.floorY + 0.004 * S, 0.012 * S);
  animGroup.add(splatterMesh);
  splatterGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.hasCarryCaddy ? L.handleArchY + 0.024 * S : L.hHero + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.186 * S, L.floorY + 0.01 * S, 0.058 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.092 * S, L.floorY + 0.01 * S, -0.068 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_spray_cans_cluster',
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