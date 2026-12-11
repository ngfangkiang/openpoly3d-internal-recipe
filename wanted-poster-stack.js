// Asset: wanted_poster_stack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wanted_poster_stack',
  name: 'Wanted Poster Stack',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'inspectable_signage', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['wanted', 'poster', 'bounty', 'signage', 'frontier', 'western', 'paper', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hero wanted poster for stacking small coins, stamps, or clues',
    slot_1: 'Front-left tray bay for placing extra props, keys, or ink bottles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frontier_parchment',
      options: ['frontier_parchment', 'outlaw_crimson', 'arcane_bounty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTwineWrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSheriffWeight: {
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
      label: 'Frontier Sheriff Stack',
      values: {
        colorway: 'frontier_parchment',
        accentColor: '',
        stackTiers: 4,
        hasTwineWrap: true,
        hasSheriffWeight: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Loose Stack',
      values: {
        colorway: 'frontier_parchment',
        accentColor: '',
        stackTiers: 2,
        hasTwineWrap: false,
        hasSheriffWeight: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Outlaw Bounty Pile',
      values: {
        colorway: 'outlaw_crimson',
        accentColor: '',
        stackTiers: 6,
        hasTwineWrap: true,
        hasSheriffWeight: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Arcane Bounty',
      values: {
        colorway: 'arcane_bounty',
        accentColor: '#00E5FF',
        stackTiers: 5,
        hasTwineWrap: true,
        hasSheriffWeight: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Unbound Marshal Desk',
      values: {
        colorway: 'outlaw_crimson',
        accentColor: '#FF9E2C',
        stackTiers: 3,
        hasTwineWrap: false,
        hasSheriffWeight: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wooden_bounty_notice_board',
    'sheriff_brass_desk_lamp',
    'frontier_inkwell_quill_set',
    'outlaw_bounty_strongbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frontier_parchment', 'outlaw_crimson', 'arcane_bounty'], 'frontier_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 2, 6, 4);
  const hasTwineWrap = options.hasTwineWrap !== undefined ? Boolean(options.hasTwineWrap) : true;
  const hasSheriffWeight = options.hasSheriffWeight !== undefined ? Boolean(options.hasSheriffWeight) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    stackTiers,
    hasTwineWrap,
    hasSheriffWeight,
    nightMode,
    scale: scaleVal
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
    frontier_parchment: {
      wood: '#8D5B34',
      paper: '#F2E2C2',
      paperAlt: '#E2CCA4',
      twine: '#6B4423',
      brass: '#D4A24C',
      iron: '#3A414A',
      wax: '#B8333A',
      glow: '#FF9E2C'
    },
    outlaw_crimson: {
      wood: '#683D24',
      paper: '#EFE0C6',
      paperAlt: '#D9BF96',
      twine: '#4D2B18',
      brass: '#E0AE4E',
      iron: '#2F353E',
      wax: '#C92A3E',
      glow: '#FF7A2F'
    },
    arcane_bounty: {
      wood: '#4E4458',
      paper: '#EAE3D2',
      paperAlt: '#D2C9B6',
      twine: '#3C3246',
      brass: '#B8C4D0',
      iron: '#2D3340',
      wax: '#6F3BD6',
      glow: '#00E5FF'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.frontier_parchment;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayW = 0.68 * S;
  const trayD = 0.56 * S;
  const trayH = 0.042 * S;
  const footH = 0.022 * S;
  const trayTopY = footH + trayH;
  const backRailH = 0.068 * S;
  const backRailD = 0.032 * S;

  const stackX = 0.078 * S;
  const stackZ = 0.022 * S;
  const posterW = 0.38 * S;
  const posterD = 0.45 * S;
  const tierH = 0.022 * S;
  const stackBaseY = trayTopY - 0.004 * S;
  const bundleTopY = stackBaseY + stackTiers * tierH;
  const heroSheetH = 0.014 * S;
  const heroCenterY = bundleTopY + heroSheetH * 0.5 - 0.001 * S;
  const heroTopSurfaceY = heroCenterY + heroSheetH * 0.5;

  const lanternX = -0.225 * S;
  const lanternZ = -0.145 * S;
  const rSaucer = 0.066 * S;
  const rGlass = 0.038 * S;
  const lanternGlassH = 0.092 * S;
  const rFlame = 0.015 * S;

  const sealX = -0.225 * S;
  const sealZ = -0.015 * S;
  const rSeal = 0.034 * S;
  const weightX = -0.225 * S;
  const weightZ = 0.135 * S;
  const rStar = 0.064 * S;

  const L = strictLayout({
    S,
    trayW,
    trayD,
    trayH,
    footH,
    trayTopY,
    backRailH,
    backRailD,
    stackX,
    stackZ,
    posterW,
    posterD,
    tierH,
    stackBaseY,
    bundleTopY,
    heroSheetH,
    heroCenterY,
    heroTopSurfaceY,
    lanternX,
    lanternZ,
    rSaucer,
    rGlass,
    lanternGlassH,
    rFlame,
    sealX,
    sealZ,
    rSeal,
    weightX,
    weightZ,
    rStar,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matPaper = makeMat('mat_parchment', 'primary_surface', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matPaperAlt = makeMat('mat_parchment_alt', 'secondary_trim', {
    color: pal.paperAlt,
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matTwine = makeMat('mat_twine_leather', 'cloth_accent', {
    color: pal.twine,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matWax = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.42,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matFlame = makeMat('mat_flame_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matWantedDecal = makeCanvasDecal('mat_wanted_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E3C2';
    ctx2d.fillRect(0, 0, w, h);

    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.22, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, 'rgba(255, 248, 232, 0.18)');
    grad.addColorStop(1, 'rgba(130, 88, 44, 0.24)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#4A2E1B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = '#3B2212';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 68px Georgia, serif';
    ctx2d.fillText('WANTED', w * 0.5, 86, w - 96);

    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillText('DEAD OR ALIVE', w * 0.5, 130, w - 120);

    const px = 112;
    const py = 152;
    const pw = w - 224;
    const ph = 204;
    ctx2d.fillStyle = '#E4CFA8';
    ctx2d.fillRect(px, py, pw, ph);
    ctx2d.strokeStyle = '#4A2E1B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(px, py, pw, ph);

    ctx2d.fillStyle = '#3D2618';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, py + 58, 92, 18, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.5 - 48, py + 16, 96, 44, 14);
    ctx2d.fill();

    ctx2d.fillStyle = '#CFA57A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, py + 104, 44, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2B1B12';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 16, py + 94, 6, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 16, py + 94, 6, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#B8333A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 42, py + 112);
    ctx2d.lineTo(w * 0.5 + 42, py + 112);
    ctx2d.lineTo(w * 0.5, py + 158);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#4A2E1B';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.5 - 66, py + 150, 132, 54, 18);
    ctx2d.fill();

    ctx2d.fillStyle = '#3B2212';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('$5,000 REWARD', w * 0.5, 408, w - 96);

    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.fillText('BY ORDER OF THE SHERIFF', w * 0.5, 452, w - 110);

    ctx2d.save();
    ctx2d.translate(w - 118, 392);
    ctx2d.rotate(-0.22);
    ctx2d.strokeStyle = 'rgba(184, 51, 58, 0.78)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(-44, -18, 88, 36);
    ctx2d.fillStyle = 'rgba(184, 51, 58, 0.82)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BOUNTY', 0, 1, 76);
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frontier_parchment;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.paper);
    if (matByName.mat_parchment_alt) matByName.mat_parchment_alt.color.set(p.paperAlt);
    if (matByName.mat_twine_leather) matByName.mat_twine_leather.color.set(p.twine);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(gHex);
      setDayEmissive(matByName.mat_flame_core, gHex, 0.25);
      setNightEmissive(matByName.mat_flame_core, gHex, 1.65);
    }
  });

  // 1. Primary Timber Sorting Tray, Corner Feet, Brass Brackets & Backstop Rail
  const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.012 * S, 2, L.smoothness);
  const trayMesh = markNamedPart(makeMesh('tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH + 0.006 * S, 0.072 * S, 0.010 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.trayH + 0.008 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.trayW * 0.5 - 0.054 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.trayD * 0.5 - 0.054 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`tray_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.022 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.trayTopY + 0.005 * S, sz * (L.trayD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  const backRailGeo = makeRoundedBox(L.trayW - 0.08 * S, L.backRailH, L.backRailD, 0.008 * S, 2, L.smoothness);
  const backRail = markNamedPart(makeMesh('tray_rail_back', backRailGeo, matWood));
  backRail.position.set(0, L.trayTopY + L.backRailH * 0.5 - 0.006 * S, -L.trayD * 0.5 + L.backRailD * 0.5 + 0.004 * S);
  animGroup.add(backRail);
  backRailGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('tray_nameplate_back', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.trayTopY + L.backRailH * 0.5 - 0.004 * S, -L.trayD * 0.5 - 0.001 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  // 2. Multi-Tiered Staggered Wanted Poster Stack & Hero Top Sheet
  for (let i = 0; i < stackTiers; i++) {
    const isAlt = i % 2 === 1;
    const wStep = L.posterW - (isAlt ? 0.008 * S : 0.0);
    const dStep = L.posterD - (isAlt ? 0.008 * S : 0.0);
    const tierGeo = makeRoundedBox(wStep, L.tierH, dStep, 0.0045 * S, 1, 2.4);
    const tierMesh = markNamedPart(makeMesh(`poster_tier_${i}`, tierGeo, isAlt ? matPaperAlt : matPaper));
    const jitterX = (rand() - 0.5) * 0.010 * S;
    const jitterZ = (rand() - 0.5) * 0.010 * S;
    const jitterYaw = (rand() - 0.5) * 0.085;
    tierMesh.position.set(L.stackX + jitterX, L.stackBaseY + (i + 0.5) * L.tierH, L.stackZ + jitterZ);
    tierMesh.rotation.y = jitterYaw;
    animGroup.add(tierMesh);
    tierGeo.dispose();
  }

  const heroGeo = makeRoundedBox(L.posterW, L.heroSheetH, L.posterD, 0.0035 * S, 1, 2.4);
  const heroMesh = markNamedPart(makeMesh('poster_hero_sheet', heroGeo, matPaper));
  heroMesh.position.set(L.stackX, L.heroCenterY, L.stackZ);
  animGroup.add(heroMesh);
  heroGeo.dispose();

  mountSurfaceDecal('poster_wanted_decal', heroMesh, matWantedDecal, [L.posterW * 0.90, L.posterD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const curlGeo = makeCurvedPatch(0.085 * S, 0.085 * S, 0.004 * S, 0.018 * S, 0.018 * S, { segX: 6, segY: 6 });
  const curlMesh = markNamedPart(makeMesh('poster_curl_flap', curlGeo, matPaperAlt));
  curlMesh.position.set(L.stackX + L.posterW * 0.39, L.heroTopSurfaceY + 0.005 * S, L.stackZ + L.posterD * 0.40);
  curlMesh.rotation.set(-Math.PI * 0.44, 0, -Math.PI * 0.22);
  animGroup.add(curlMesh);
  curlGeo.dispose();

  // 3. Compact Frontier Brass Desk Candle-Lantern (Rear-Left Bay)
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.85, 0],
    [L.rSaucer, 0.014 * S],
    [L.rSaucer * 0.92, 0.018 * S],
    [L.rGlass * 1.12, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const saucerMesh = markNamedPart(makeMesh('lantern_saucer', saucerGeo, matBrass));
  saucerMesh.position.set(L.lanternX, L.trayTopY - 0.003 * S, L.lanternZ);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const cageBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 1.18, 0],
    [L.rGlass * 1.08, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const cageBase = makeMesh('lantern_cage_base', cageBaseGeo, matIron);
  cageBase.position.set(L.lanternX, L.trayTopY + 0.006 * S, L.lanternZ);
  animGroup.add(cageBase);
  cageBaseGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 0.92, 0],
    [L.rGlass * 1.06, L.lanternGlassH * 0.48],
    [L.rGlass * 0.88, L.lanternGlassH],
    [0, L.lanternGlassH]
  ], 16);
  const glassMesh = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.lanternX, L.trayTopY + 0.026 * S, L.lanternZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.85, 0.008 * S],
    [L.rFlame, 0.022 * S],
    [L.rFlame * 0.45, 0.042 * S],
    [0, 0.054 * S]
  ], 12);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(L.lanternX, L.trayTopY + 0.032 * S, L.lanternZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass * 1.24, 0],
    [L.rGlass * 1.15, 0.012 * S],
    [L.rGlass * 0.52, 0.034 * S],
    [L.rGlass * 0.30, 0.044 * S],
    [0, 0.046 * S]
  ], 16);
  const capMesh = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
  capMesh.position.set(L.lanternX, L.trayTopY + 0.024 * S + L.lanternGlassH, L.lanternZ);
  animGroup.add(capMesh);
  capGeo.dispose();

  // 4. Optional Structure: Crossed Leather/Twine Bundle Straps & Brass Cinch Buckle
  if (hasTwineWrap) {
    const strapY0 = L.stackBaseY + 0.005 * S;
    const strapY1 = L.bundleTopY + 0.003 * S;
    const strapMidY = (strapY0 + strapY1) * 0.5;
    const strapXMin = L.stackX - L.posterW * 0.5 - 0.008 * S;
    const strapXMax = L.stackX + L.posterW * 0.5 + 0.008 * S;
    const strapZMin = L.stackZ - L.posterD * 0.5 - 0.008 * S;
    const strapZMax = L.stackZ + L.posterD * 0.5 + 0.008 * S;

    const strapZLoopGeo = makeTaperedTube([
      [L.stackX, strapY1, strapZMin],
      [L.stackX, strapY1, strapZMax],
      [L.stackX, strapY0, strapZMax],
      [L.stackX, strapY0, strapZMin]
    ], 0.012 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.38 });
    const strapZMesh = markNamedPart(makeMesh('twine_strap_z', strapZLoopGeo, matTwine));
    animGroup.add(strapZMesh);
    strapZLoopGeo.dispose();

    const strapXLoopGeo = makeTaperedTube([
      [strapXMin, strapY1, L.stackZ],
      [strapXMax, strapY1, L.stackZ],
      [strapXMax, strapY0, L.stackZ],
      [strapXMin, strapY0, L.stackZ]
    ], 0.012 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.38 });
    const strapXMesh = markNamedPart(makeMesh('twine_strap_x', strapXLoopGeo, matTwine));
    animGroup.add(strapXMesh);
    strapXLoopGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const buckleMesh = markNamedPart(makeMesh('twine_buckle_frame', buckleGeo, matBrass));
    buckleMesh.position.set(L.stackX, strapMidY, strapZMax + 0.004 * S);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.003 * S, 0.003 * S, 0.024 * S, 8);
    const pinMesh = makeMesh('twine_buckle_pin', pinGeo, matIron);
    pinMesh.position.set(L.stackX, strapMidY, strapZMax + 0.010 * S);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    const knotGeo = makeFaceted(new THREE.DodecahedronGeometry(0.014 * S, 0));
    const knotMesh = makeMesh('twine_side_knot', knotGeo, matTwine);
    knotMesh.position.set(strapXMax + 0.006 * S, strapMidY, L.stackZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();
  }

  // 5. Optional Structure: Brass Sheriff Star Paperweight, Crimson Wax Seal & Rear Bounty Slip
  if (hasSheriffWeight) {
    const starPts = [];
    const starTips = 6;
    for (let i = 0; i < starTips * 2; i++) {
      const ang = (i * Math.PI) / starTips;
      const rad = i % 2 === 0 ? L.rStar : L.rStar * 0.48;
      starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.004 * S, {
      axis: 'y',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const starMesh = markNamedPart(makeMesh('sheriff_star_weight', starGeo, matBrass));
    starMesh.position.set(L.weightX, L.trayTopY + 0.007 * S, L.weightZ);
    starMesh.rotation.y = 0.28;
    animGroup.add(starMesh);
    starGeo.dispose();

    const bossGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const bossMesh = makeMesh('sheriff_star_boss', bossGeo, matIron);
    bossMesh.scale.set(1, 0.55, 1);
    bossMesh.position.set(L.weightX, L.trayTopY + 0.018 * S, L.weightZ);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const sealPuckGeo = makeLatheProfile([
      [0, 0],
      [L.rSeal, 0],
      [L.rSeal * 0.96, 0.012 * S],
      [L.rSeal * 0.72, 0.014 * S],
      [L.rSeal * 0.68, 0.009 * S],
      [0, 0.009 * S]
    ], 16);
    const sealPuck = markNamedPart(makeMesh('wax_seal_puck', sealPuckGeo, matWax));
    sealPuck.position.set(L.sealX, L.trayTopY - 0.002 * S, L.sealZ);
    animGroup.add(sealPuck);
    sealPuckGeo.dispose();

    const sealRingGeo = new THREE.TorusGeometry(L.rSeal * 0.62, 0.0045 * S, 8, 16);
    const sealRing = makeMesh('wax_seal_ring', sealRingGeo, matBrass);
    sealRing.rotation.x = Math.PI * 0.5;
    sealRing.position.set(L.sealX, L.trayTopY + 0.011 * S, L.sealZ);
    animGroup.add(sealRing);
    sealRingGeo.dispose();

    const slipGeo = makeRoundedBox(0.11 * S, 0.008 * S, 0.14 * S, 0.002 * S, 1, 2.2);
    const slipMesh = markNamedPart(makeMesh('bounty_slip_rear', slipGeo, matPaperAlt));
    slipMesh.position.set(L.stackX + L.posterW * 0.34, L.stackBaseY + L.tierH * 1.15, L.stackZ - L.posterD * 0.42);
    slipMesh.rotation.y = 0.36;
    animGroup.add(slipMesh);
    slipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.stackX, L.heroTopSurfaceY, L.stackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.weightX, L.trayTopY, L.weightZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wanted_poster_stack',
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