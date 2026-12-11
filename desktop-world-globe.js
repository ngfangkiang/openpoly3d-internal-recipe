// Asset: desktop_world_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted desktop cartographic globe with 23.5-deg tilted meridian arc, rotating sphere, horizon ring & brass compass
export const meta = {
  id: 'desktop_world_globe',
  name: 'Desktop World Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_globe', 'rotating_sphere', 'illuminated_night'],
  sceneTags: ['globe', 'world', 'geography', 'science', 'education', 'desktop', 'cartography', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout or telemetry badge above the North Pole finial'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'cobalt_modern', 'emerald_scholar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseCompass: {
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
      label: 'Antique Brass Globe',
      values: { colorway: 'antique_brass', accentColor: '', globeRadius: 0.36, hasHorizonRing: true, hasBaseCompass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Modern Desk Globe',
      values: { colorway: 'cobalt_modern', accentColor: '', globeRadius: 0.28, hasHorizonRing: false, hasBaseCompass: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Scholar Armillary Globe',
      values: { colorway: 'emerald_scholar', accentColor: '', globeRadius: 0.44, hasHorizonRing: true, hasBaseCompass: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Telemetry Globe',
      values: { colorway: 'cobalt_modern', accentColor: '#00E5FF', globeRadius: 0.38, hasHorizonRing: true, hasBaseCompass: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Meridian Study Globe',
      values: { colorway: 'antique_brass', accentColor: '#FF9E2C', globeRadius: 0.34, hasHorizonRing: false, hasBaseCompass: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_desk_telescope',
    'laboratory_microscope',
    'wooden_study_desk',
    'celestial_orrery_model'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'cobalt_modern', 'emerald_scholar'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.28, 0.44, 0.36);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasBaseCompass = options.hasBaseCompass !== undefined ? Boolean(options.hasBaseCompass) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, globeRadius, hasHorizonRing, hasBaseCompass, nightMode, scale: S });

  const PALETTES = {
    antique_brass:   { wood: '#6E4726', metal: '#D4A24C', darkMetal: '#4A3A2E', felt: '#7A2834', glow: '#FF9E2C', mapTint: '#FFF8EC' },
    cobalt_modern:   { wood: '#2B3240', metal: '#B8C4D0', darkMetal: '#3A414A', felt: '#23344A', glow: '#00E5FF', mapTint: '#EBF4FF' },
    emerald_scholar: { wood: '#4D3320', metal: '#E0B454', darkMetal: '#2E3D35', felt: '#275940', glow: '#3FB950', mapTint: '#F4FAF2' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.044 * S;
  const rBase = 0.30 * S;
  const rDeck = 0.25 * S;
  const baseH = 0.14 * S;
  const stemH = 0.22 * S;
  const stemTopY = baseH + stemH;
  const globeCenterY = stemTopY + 0.055 * S + rMeridian;
  const tiltRad = 23.5 * Math.PI / 180;
  const rHorizonIn = rMeridian + 0.036 * S;
  const rHorizonOut = rHorizonIn + 0.072 * S;
  const rCompass = 0.064 * S;

  const L = strictLayout({
    S, rGlobe, rMeridian, rBase, rDeck, baseH, stemH, stemTopY,
    globeCenterY, tiltRad, rHorizonIn, rHorizonOut, rCompass,
    hasHorizonRing, hasBaseCompass
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matMetal = makeMat('mat_globe_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDarkMetal = makeMat('mat_globe_dark_metal', 'secondary_trim', { color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
  const matFelt = makeMat('mat_globe_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGlobeMap = makeCanvasDecal('mat_globe_map', (ctx, w, h) => {
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, h);
    oceanGrad.addColorStop(0.0, '#D8E6E8');
    oceanGrad.addColorStop(0.14, '#568CA8');
    oceanGrad.addColorStop(0.50, '#3D7898');
    oceanGrad.addColorStop(0.86, '#568CA8');
    oceanGrad.addColorStop(1.0, '#DCE8EB');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 245, 220, 0.22)';
    ctx.lineWidth = 1.2;
    for (let i = 1; i < 12; i++) {
      const gx = (w / 12) * i;
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (let j = 1; j < 6; j++) {
      const gy = (h / 6) * j;
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    const drawLand = (pts, fillCol) => {
      ctx.beginPath();
      pts.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px * w, py * h);
        else ctx.lineTo(px * w, py * h);
      });
      ctx.closePath();
      ctx.fillStyle = fillCol;
      ctx.fill();
      ctx.strokeStyle = '#6E5535';
      ctx.lineWidth = 2.0;
      ctx.stroke();
    };

    // North America
    drawLand([[0.09, 0.16], [0.22, 0.14], [0.31, 0.22], [0.27, 0.34], [0.22, 0.43], [0.16, 0.40], [0.11, 0.28]], '#C9B37E');
    // Greenland
    drawLand([[0.32, 0.08], [0.39, 0.08], [0.38, 0.17], [0.33, 0.16]], '#E6E4D8');
    // South America
    drawLand([[0.24, 0.47], [0.32, 0.51], [0.34, 0.62], [0.29, 0.78], [0.25, 0.80], [0.23, 0.64], [0.21, 0.53]], '#9DB576');
    // Europe
    drawLand([[0.46, 0.17], [0.56, 0.15], [0.59, 0.25], [0.54, 0.31], [0.45, 0.30], [0.44, 0.23]], '#D2BA84');
    // Africa
    drawLand([[0.45, 0.34], [0.56, 0.34], [0.61, 0.46], [0.58, 0.66], [0.52, 0.72], [0.47, 0.58], [0.42, 0.45]], '#D6AF70');
    // Asia
    drawLand([[0.57, 0.15], [0.81, 0.14], [0.88, 0.22], [0.84, 0.36], [0.76, 0.44], [0.68, 0.42], [0.60, 0.34]], '#B8B778');
    // Southeast Asia & Maritime islands
    drawLand([[0.75, 0.46], [0.81, 0.48], [0.79, 0.54], [0.74, 0.52]], '#A4B572');
    // Australia
    drawLand([[0.77, 0.60], [0.87, 0.60], [0.89, 0.72], [0.81, 0.75], [0.75, 0.68]], '#D4A56A');
    // Antarctica
    drawLand([[0.0, 0.90], [1.0, 0.90], [1.0, 1.0], [0.0, 1.0]], '#EAECEB');

    // Equator & Tropics dashed line
    ctx.strokeStyle = 'rgba(212, 162, 76, 0.65)';
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.moveTo(0, h * 0.5); ctx.lineTo(w, h * 0.5); ctx.stroke();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.38)';
    ctx.beginPath(); ctx.moveTo(0, h * 0.37); ctx.lineTo(w, h * 0.37); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, h * 0.63); ctx.lineTo(w, h * 0.63); ctx.stroke();
    ctx.setLineDash([]);

    // Decorative Pacific Compass Rose
    const cx = w * 0.11;
    const cy = h * 0.62;
    ctx.strokeStyle = 'rgba(255, 232, 180, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      const len = k % 2 === 0 ? 22 : 12;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len); ctx.stroke();
    }
  }, { width: 512, height: 256, tint: pal.mapTint, transparent: false, roughness: 0.36, metalness: 0.04 });

  const matPlaque = makeCanvasDecal('mat_globe_plaque_decal', (ctx, w, h) => {
    ctx.fillStyle = '#1E1A16';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#F6E8CC';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('TERRA · 23.5°', w * 0.5, h * 0.42, w - 64);
    ctx.fillStyle = glowHex;
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('WORLD ATLAS EDITION', w * 0.5, h * 0.74, w - 72);
  }, {
    width: 512, height: 160, transparent: false, roughness: 0.30, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_metal) matByName.mat_globe_metal.color.set(p.metal);
    if (matByName.mat_globe_dark_metal) matByName.mat_globe_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_globe_felt) matByName.mat_globe_felt.color.set(p.felt);
    if (matByName.mat_globe_map) matByName.mat_globe_map.color.set(p.mapTint);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_globe_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_globe_glow, gHex, 1.45);
    }
    if (matByName.mat_globe_plaque_decal) {
      setDayEmissive(matByName.mat_globe_plaque_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_globe_plaque_decal, gHex, 1.15);
    }
  });

  // 1. Stepped Lathe Pedestal Base & Feet
  const pedestalGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rBase, 0.014 * S],
    [L.rBase, 0.044 * S],
    [L.rBase * 0.94, 0.056 * S],
    [L.rBase * 0.86, 0.072 * S],
    [L.rDeck * 1.02, 0.105 * S],
    [L.rDeck, L.baseH - 0.008 * S],
    [L.rDeck - 0.012 * S, L.baseH],
    [0, L.baseH]
  ], 28);
  const pedestal = markNamedPart(makeMesh('globe_pedestal', pedestalGeo, matWood));
  animGroup.add(pedestal);
  pedestalGeo.dispose();

  const baseTrimRing = makeMesh('globe_base_trim_ring', new THREE.TorusGeometry(L.rBase * 0.955, 0.011 * S, 8, 28), matMetal);
  baseTrimRing.rotation.x = Math.PI * 0.5;
  baseTrimRing.position.set(0, 0.048 * S, 0);
  animGroup.add(baseTrimRing);

  const feltPadGeo = makeLatheProfile([
    [0, L.baseH - 0.002 * S],
    [L.rDeck * 0.90, L.baseH - 0.002 * S],
    [L.rDeck * 0.88, L.baseH + 0.006 * S],
    [0, L.baseH + 0.006 * S]
  ], 24);
  const feltPad = makeMesh('globe_felt_pad', feltPadGeo, matFelt);
  animGroup.add(feltPad);
  feltPadGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const foot = makeMesh(`globe_foot_${i + 1}`, footGeo, matDarkMetal);
    foot.position.set(Math.cos(ang) * L.rBase * 0.80, 0.011 * S, Math.sin(ang) * L.rBase * 0.80);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Front Brass Spec Plaque (mounted strictly on pedestal bounds)
  const plaqueHousing = markNamedPart(makeMesh('globe_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.185 * S, 0.060 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matMetal));
  mountOnBounds(plaqueHousing, pedestal, '+z', 0.012 * S, [0, -0.026 * S, 0], animGroup);
  mountSurfaceDecal('globe_plaque_face', plaqueHousing, matPlaque, [0.158 * S, 0.046 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Optional Recessed Base Compass on Front Pedestal Deck
  if (L.hasBaseCompass) {
    const compZ = 0.162 * S;
    const compHousingGeo = makeLatheProfile([
      [0, 0],
      [L.rCompass, 0],
      [L.rCompass, 0.018 * S],
      [L.rCompass * 0.90, 0.024 * S],
      [L.rCompass * 0.82, 0.024 * S],
      [L.rCompass * 0.82, 0.014 * S],
      [0, 0.014 * S]
    ], 22);
    const compHousing = markNamedPart(makeMesh('globe_compass_housing', compHousingGeo, matMetal));
    compHousing.position.set(0, L.baseH + 0.002 * S, compZ);
    animGroup.add(compHousing);
    compHousingGeo.dispose();

    const matCompassDial = makeCanvasDecal('mat_globe_compass_dial', (ctx, w, h) => {
      ctx.fillStyle = '#F4E9D2';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#3A2E20';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const rOut = i % 2 === 0 ? w * 0.36 : w * 0.22;
        ctx.fillStyle = i === 6 ? '#C93B4B' : '#3A2E20';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.5 + Math.cos(a - 0.18) * w * 0.10, h * 0.5 + Math.sin(a - 0.18) * w * 0.10);
        ctx.lineTo(w * 0.5 + Math.cos(a) * rOut, h * 0.5 + Math.sin(a) * rOut);
        ctx.lineTo(w * 0.5 + Math.cos(a + 0.18) * w * 0.10, h * 0.5 + Math.sin(a + 0.18) * w * 0.10);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#2B2218';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('N', w * 0.5, h * 0.16, w * 0.25);
      ctx.fillText('S', w * 0.5, h * 0.85, w * 0.25);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.06 });

    mountSurfaceDecal('globe_compass_dial', compHousing, matCompassDial, [L.rCompass * 1.48, L.rCompass * 1.48], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const compGlassGeo = new THREE.SphereGeometry(L.rCompass * 0.84, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.32);
    const compGlass = makeMesh('globe_compass_glass', compGlassGeo, matGlass, false);
    compGlass.position.set(0, L.baseH + 0.004 * S, compZ);
    animGroup.add(compGlass);
    compGlassGeo.dispose();

    const compNeedle = makeMesh('globe_compass_needle', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGlow, false);
    compNeedle.scale.set(0.55, 0.35, 3.0);
    compNeedle.position.set(0, L.baseH + 0.022 * S, compZ);
    animGroup.add(compNeedle);

    const sideStudGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const stud = makeMesh(`globe_deck_stud_${sx > 0 ? 'l' : 'r'}`, sideStudGeo, matMetal);
      stud.position.set(sx * L.rDeck * 0.68, L.baseH + 0.008 * S, 0.04 * S);
      animGroup.add(stud);
    }
    sideStudGeo.dispose();
  }

  // 2. Turned Central Stem & Meridian Yoke Clamp
  const stemGeo = makeLatheProfile([
    [0, L.baseH - 0.012 * S],
    [0.072 * S, L.baseH - 0.012 * S],
    [0.066 * S, L.baseH + 0.024 * S],
    [0.040 * S, L.baseH + 0.056 * S],
    [0.054 * S, L.baseH + 0.110 * S],
    [0.034 * S, L.baseH + 0.165 * S],
    [0.052 * S, L.stemTopY - 0.012 * S],
    [0.044 * S, L.stemTopY + 0.016 * S],
    [0, L.stemTopY + 0.016 * S]
  ], 22);
  const stem = markNamedPart(makeMesh('globe_stem', stemGeo, matWood));
  animGroup.add(stem);
  stemGeo.dispose();

  const stemCollarBot = makeMesh('globe_stem_collar_bot', new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 22), matMetal);
  stemCollarBot.rotation.x = Math.PI * 0.5;
  stemCollarBot.position.set(0, L.baseH + 0.014 * S, 0);
  const stemCollarTop = makeMesh('globe_stem_collar_top', new THREE.TorusGeometry(0.050 * S, 0.011 * S, 8, 22), matMetal);
  stemCollarTop.rotation.x = Math.PI * 0.5;
  stemCollarTop.position.set(0, L.stemTopY - 0.014 * S, 0);
  animGroup.add(stemCollarBot, stemCollarTop);

  const yokeCup = markNamedPart(makeMesh('globe_yoke_cup', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.064 * S, 0.014 * S, 2, 2.5)), matMetal));
  yokeCup.position.set(0, L.stemTopY + 0.032 * S, 0);
  animGroup.add(yokeCup);

  const knobGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.018 * S], [0.020 * S, 0.022 * S], [0.020 * S, 0.034 * S], [0, 0.036 * S]], 12);
  for (const sz of [-1, 1]) {
    const knob = makeMesh(`globe_clamp_knob_${sz > 0 ? 'f' : 'b'}`, knobGeo, matDarkMetal);
    knob.rotation.x = sz * Math.PI * 0.5;
    knob.position.set(0, L.stemTopY + 0.044 * S, sz * 0.026 * S);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  // 3. Tilted Brass Half-Meridian Arc (66.5 deg North Pole -> 180 deg -> 246.5 deg South Pole -> 270 deg Yoke)
  const angNorth = Math.PI * 0.5 - L.tiltRad;
  const angSouth = Math.PI * 1.5 - L.tiltRad;
  const angBottom = Math.PI * 1.5;
  const arcPts = [];
  const arcSteps = 28;
  for (let i = 0; i <= arcSteps; i++) {
    const t = i / arcSteps;
    const th = angNorth + t * (angBottom - angNorth);
    arcPts.push([Math.cos(th) * L.rMeridian, L.globeCenterY + Math.sin(th) * L.rMeridian, 0]);
  }
  const meridianGeo = makeTaperedTube(arcPts, 0.015 * S, {
    profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1], tubularSeg: 32, radialSeg: 8
  });
  const meridianArc = markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matMetal));
  animGroup.add(meridianArc);
  meridianGeo.dispose();

  // Degree Tick Notches along outer meridian edge
  const tickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.6));
  for (let i = 1; i <= 7; i++) {
    const th = angNorth + (i / 8) * (angSouth - angNorth);
    const tick = makeMesh(`globe_meridian_tick_${i}`, tickGeo, matDarkMetal);
    tick.position.set(Math.cos(th) * (L.rMeridian + 0.010 * S), L.globeCenterY + Math.sin(th) * (L.rMeridian + 0.010 * S), 0);
    tick.rotation.z = th;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // Polar Hubs, Axles, Hour Dial & North Finial Spire
  const nDir = [Math.sin(L.tiltRad), Math.cos(L.tiltRad), 0];
  const sDir = [-Math.sin(L.tiltRad), -Math.cos(L.tiltRad), 0];
  const pNorthMeridian = [nDir[0] * L.rMeridian, L.globeCenterY + nDir[1] * L.rMeridian, 0];
  const pSouthMeridian = [sDir[0] * L.rMeridian, L.globeCenterY + sDir[1] * L.rMeridian, 0];
  const pNorthSphere = [nDir[0] * (L.rGlobe - 0.025 * S), L.globeCenterY + nDir[1] * (L.rGlobe - 0.025 * S), 0];
  const pSouthSphere = [sDir[0] * (L.rGlobe - 0.025 * S), L.globeCenterY + sDir[1] * (L.rGlobe - 0.025 * S), 0];

  makeStrutBetween('globe_axle_n', pNorthMeridian, pNorthSphere, 0.011 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('globe_axle_s', pSouthMeridian, pSouthSphere, 0.011 * S, matDarkMetal, { embed: 0.008 * S, radialSeg: 10, parent: animGroup });

  const poleCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const poleCapN = makeMesh('globe_pole_cap_n', poleCapGeo, matMetal);
  poleCapN.position.set(pNorthMeridian[0], pNorthMeridian[1], 0);
  poleCapN.rotation.z = -L.tiltRad;
  const poleCapS = makeMesh('globe_pole_cap_s', poleCapGeo, matMetal);
  poleCapS.position.set(pSouthMeridian[0], pSouthMeridian[1], 0);
  poleCapS.rotation.z = Math.PI - L.tiltRad;
  animGroup.add(poleCapN, poleCapS);
  poleCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.012 * S, 0.020 * S], [0.018 * S, 0.036 * S], [0.008 * S, 0.056 * S], [0, 0.066 * S]
  ], 14);
  const finialN = markNamedPart(makeMesh('globe_north_finial', finialGeo, matMetal));
  finialN.position.set(pNorthMeridian[0] + nDir[0] * 0.016 * S, pNorthMeridian[1] + nDir[1] * 0.016 * S, 0);
  finialN.rotation.z = -L.tiltRad;
  animGroup.add(finialN);
  finialGeo.dispose();

  const hourDialGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.008 * S], [0.044 * S, 0.011 * S], [0, 0.011 * S]
  ], 18);
  const hourDial = makeMesh('globe_hour_dial', hourDialGeo, matMetal);
  hourDial.position.set(nDir[0] * (L.rGlobe + 0.008 * S), L.globeCenterY + nDir[1] * (L.rGlobe + 0.008 * S), 0);
  hourDial.rotation.z = -L.tiltRad;
  animGroup.add(hourDial);
  hourDialGeo.dispose();

  // 4. Optional Equatorial Horizon Ring & 4 Curved Cantilever Support Arms
  if (L.hasHorizonRing) {
    const hThick = 0.022 * S;
    const horizonGeo = makeLatheProfile([
      [L.rHorizonIn, -hThick * 0.5],
      [L.rHorizonOut, -hThick * 0.5],
      [L.rHorizonOut + 0.006 * S, -hThick * 0.25],
      [L.rHorizonOut + 0.006 * S, hThick * 0.25],
      [L.rHorizonOut, hThick * 0.5],
      [L.rHorizonIn, hThick * 0.5],
      [L.rHorizonIn - 0.005 * S, hThick * 0.25],
      [L.rHorizonIn - 0.005 * S, -hThick * 0.25],
      [L.rHorizonIn, -hThick * 0.5]
    ], 36);
    const horizonRing = markNamedPart(makeMesh('globe_horizon_ring', horizonGeo, matWood));
    horizonRing.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonRing);
    horizonGeo.dispose();

    const horizonTrimOuter = makeMesh('globe_horizon_trim_outer', new THREE.TorusGeometry(L.rHorizonOut + 0.005 * S, 0.008 * S, 8, 36), matMetal);
    horizonTrimOuter.rotation.x = Math.PI * 0.5;
    horizonTrimOuter.position.set(0, L.globeCenterY, 0);
    animGroup.add(horizonTrimOuter);

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.5));
    const rHorizMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
    for (let i = 0; i < 4; i++) {
      const cardAng = (i * Math.PI) / 2;
      const plaque = makeMesh(`globe_cardinal_plaque_${i + 1}`, cardGeo, matMetal);
      plaque.position.set(Math.cos(cardAng) * rHorizMid, L.globeCenterY + hThick * 0.5 + 0.003 * S, Math.sin(cardAng) * rHorizMid);
      plaque.rotation.y = -cardAng;
      animGroup.add(plaque);

      const armAng = cardAng + Math.PI / 4;
      const ca = Math.cos(armAng);
      const sa = Math.sin(armAng);
      const armPts = [
        [ca * 0.042 * S, L.stemTopY - 0.020 * S, sa * 0.042 * S],
        [ca * (rHorizMid * 0.56), L.stemTopY + 0.015 * S, sa * (rHorizMid * 0.56)],
        [ca * (rHorizMid * 0.94), L.globeCenterY - L.rMeridian * 0.42, sa * (rHorizMid * 0.94)],
        [ca * rHorizMid, L.globeCenterY - hThick * 0.35, sa * rHorizMid]
      ];
      const armGeo = makeTaperedTube(armPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.013 * S], {
        profile: 'strap', aspect: 0.55, tubularSeg: 14, radialSeg: 6
      });
      animGroup.add(makeMesh(`globe_horizon_arm_${i + 1}`, armGeo, matMetal));
      armGeo.dispose();
    }
    cardGeo.dispose();
  }

  // 5. Tilted Spinning World Globe Sphere (Zeroed Rest Pose on core_pivot)
  const globeTiltOffset = makeOffsetGroup(animGroup, 'globe_tilt_offset', {
    rot: [0, 0, -L.tiltRad],
    pos: [0, L.globeCenterY, 0]
  });
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', globeTiltOffset, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const sphereGeo = new THREE.SphereGeometry(L.rGlobe, 32, 22);
  const sphereMesh = markNamedPart(makeMesh('globe_sphere', sphereGeo, matGlobeMap));
  corePivot.add(sphereMesh);
  sphereGeo.dispose();

  const equatorRing = makeMesh('globe_equator_band', new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.007 * S, 8, 32), matMetal);
  equatorRing.rotation.x = Math.PI * 0.5;
  corePivot.add(equatorRing);

  const glowRing = makeMesh('globe_equator_glow_strip', new THREE.TorusGeometry(L.rGlobe + 0.006 * S, 0.0035 * S, 6, 32), matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  corePivot.add(glowRing);

  // 4 Iconic Landmark Beacon Pins embedded on the Globe Surface
  const pinStemGeo = new THREE.CylinderGeometry(0.005 * S, 0.007 * S, 0.026 * S, 8);
  const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const pinCoords = [
    [35, 18],   // Mediterranean / Europe
    [22, 114],  // East Asia
    [38, -95],  // North America
    [-25, 134]  // Oceania
  ];
  for (let i = 0; i < pinCoords.length; i++) {
    const [latDeg, lonDeg] = pinCoords[i];
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    const nx = Math.cos(lat) * Math.cos(lon);
    const ny = Math.sin(lat);
    const nz = Math.cos(lat) * Math.sin(lon);
    const dirVec = new THREE.Vector3(nx, ny, nz).normalize();
    const qPin = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec);

    const pinStem = makeMesh(`globe_pin_stem_${i + 1}`, pinStemGeo, matMetal);
    pinStem.position.copy(dirVec).multiplyScalar(L.rGlobe + 0.004 * S);
    pinStem.quaternion.copy(qPin);
    corePivot.add(pinStem);

    const pinGem = makeMesh(`globe_pin_beacon_${i + 1}`, pinGemGeo, matGlow, false);
    pinGem.position.copy(dirVec).multiplyScalar(L.rGlobe + 0.022 * S);
    pinGem.quaternion.copy(qPin);
    corePivot.add(pinGem);
  }
  pinStemGeo.dispose();
  pinGemGeo.dispose();

  // Sockets & Colliders
  const topLabelY = L.globeCenterY + L.rMeridian + 0.14 * S;
  addSocket('label_anchor', animGroup, [nDir[0] * 0.12 * S, topLabelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_globe_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_globe_sphere',
    type: 'sphere',
    parentNode: corePivot,
    center: [0, 0, 0],
    radius: L.rGlobe + 0.02 * S,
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