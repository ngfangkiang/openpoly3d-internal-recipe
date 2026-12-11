// Asset: tailor_chalk_triangle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized beveled tailor's chalk triangle(s) with brass corner guard, silk tassel, optional walnut sharpener caddy, wool swatch, hem gauge, and pearl pins.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'tailor_chalk_triangle',
  name: 'Tailor Chalk Triangle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['tailor', 'chalk', 'sewing', 'crafting', 'atelier', 'triangle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hero tailor chalk triangle for stacking small pins or thimbles',
    front_entry: 'Front work edge facing the artisan for pairing with fabric swatches or shears'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_clay',
      options: ['atelier_clay', 'pastel_couture', 'indigo_denim']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chalkWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.44,
      max: 0.76,
      step: 0.04
    },
    chalkCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSharpenerCaddy: {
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
      label: 'Atelier Clay Duo',
      values: { colorway: 'atelier_clay', accentColor: '', chalkWidth: 0.58, chalkCount: 2, hasSharpenerCaddy: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Pocket Chalk',
      values: { colorway: 'indigo_denim', accentColor: '', chalkWidth: 0.44, chalkCount: 1, hasSharpenerCaddy: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Couture Trio',
      values: { colorway: 'pastel_couture', accentColor: '', chalkWidth: 0.76, chalkCount: 3, hasSharpenerCaddy: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Atelier Bench',
      values: { colorway: 'indigo_denim', accentColor: '#FF9E2C', chalkWidth: 0.60, chalkCount: 2, hasSharpenerCaddy: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Pastel Chalk Trio',
      values: { colorway: 'pastel_couture', accentColor: '#00E5FF', chalkWidth: 0.68, chalkCount: 3, hasSharpenerCaddy: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_tailor_shears',
    'wooden_thread_spool_rack',
    'tomato_pin_cushion',
    'folding_measuring_tape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_clay', 'pastel_couture', 'indigo_denim'], 'atelier_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chalkWidth = clamp(options.chalkWidth, 0.44, 0.76, 0.58);
  const chalkCount = clampInt(options.chalkCount, 1, 3, 2);
  const hasSharpenerCaddy = options.hasSharpenerCaddy !== undefined ? Boolean(options.hasSharpenerCaddy) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chalkWidth, chalkCount, hasSharpenerCaddy, nightMode, scale: scaleVal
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
    atelier_clay: {
      chalk1: '#F5EFE2',
      chalk2: '#7BB6E6',
      chalk3: '#E997A2',
      wood: '#8D5D38',
      woodDark: '#5E3B20',
      cloth: '#3B5C54',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      tassel: '#C93B4B',
      pearl: '#FFF4E2',
      glow: '#FF9E2C'
    },
    pastel_couture: {
      chalk1: '#F7C9D4',
      chalk2: '#F6E08E',
      chalk3: '#A8DDD1',
      wood: '#A6784E',
      woodDark: '#724E2D',
      cloth: '#4F4466',
      brass: '#E2B45A',
      steel: '#C4D0DC',
      tassel: '#E05A78',
      pearl: '#FFEBF0',
      glow: '#00E5FF'
    },
    indigo_denim: {
      chalk1: '#EBF2F7',
      chalk2: '#F2C96B',
      chalk3: '#8FB2D9',
      wood: '#6E4B32',
      woodDark: '#472E1D',
      cloth: '#2E4368',
      brass: '#C99642',
      steel: '#9EAAB8',
      tassel: '#D97B29',
      pearl: '#E6F4FF',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_clay;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rTri = chalkWidth * 0.50 * S;
  const chalkThick = 0.048 * S;
  const chalkBevel = 0.008 * S;
  const chalkTotalH = chalkThick + chalkBevel * 2;
  const trayH = hasSharpenerCaddy ? 0.042 * S : 0;
  const clothH = hasSharpenerCaddy ? 0.012 * S : 0;
  const surfaceY = hasSharpenerCaddy ? trayH + clothH - 0.004 * S : 0;
  const heroX = chalkCount > 1 ? -rTri * 0.36 : 0;
  const heroZ = hasSharpenerCaddy ? rTri * 0.24 : 0;
  const trayW = (chalkCount === 1 ? rTri * 2.85 : rTri * 3.85) + 0.10 * S;
  const trayD = (chalkCount === 3 ? rTri * 3.15 : rTri * 2.65) + 0.14 * S;
  const rRivet = 0.010 * S;
  const rPinHead = 0.018 * S;
  const rBead = 0.014 * S;

  const L = strictLayout({
    S,
    rTri,
    chalkThick,
    chalkBevel,
    chalkTotalH,
    trayH,
    clothH,
    surfaceY,
    heroX,
    heroZ,
    trayW,
    trayD,
    rRivet,
    rPinHead,
    rBead,
    chalkCount,
    hasSharpenerCaddy
  });

  const matChalk1 = makeMat('mat_chalk_primary', 'stone_mineral', {
    color: pal.chalk1, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'stone', normalScale: 0.32, weathering: 'subtle'
  });
  const matChalk2 = makeMat('mat_chalk_secondary', 'stone_mineral', {
    color: pal.chalk2, roughness: 0.87, metalness: 0.0, microTexture: true, microKind: 'stone', normalScale: 0.30, weathering: 'subtle'
  });
  const matChalk3 = makeMat('mat_chalk_tertiary', 'stone_mineral', {
    color: pal.chalk3, roughness: 0.87, metalness: 0.0, microTexture: true, microKind: 'stone', normalScale: 0.30, weathering: 'subtle'
  });
  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_caddy_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matCloth = makeMat('mat_swatch_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tailor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_sharpener_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTassel = makeMat('mat_tassel_silk', 'cloth_accent', {
    color: pal.tassel, roughness: 0.52, metalness: 0.04, microTexture: true, microKind: 'cloth'
  });
  const matPearl = makeMat('mat_pin_pearl', 'glass_clear', {
    color: pal.pearl, roughness: 0.12, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matGlow = makeMat('mat_chalk_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_clay;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chalk_primary) matByName.mat_chalk_primary.color.set(p.chalk1);
    if (matByName.mat_chalk_secondary) matByName.mat_chalk_secondary.color.set(p.chalk2);
    if (matByName.mat_chalk_tertiary) matByName.mat_chalk_tertiary.color.set(p.chalk3);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_caddy_wood_dark) matByName.mat_caddy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_swatch_cloth) matByName.mat_swatch_cloth.color.set(p.cloth);
    if (matByName.mat_tailor_brass) matByName.mat_tailor_brass.color.set(p.brass);
    if (matByName.mat_sharpener_steel) matByName.mat_sharpener_steel.color.set(p.steel);
    if (matByName.mat_tassel_silk) matByName.mat_tassel_silk.color.set(p.tassel);
    if (matByName.mat_pin_pearl) matByName.mat_pin_pearl.color.set(p.pearl);
    if (matByName.mat_chalk_glow) {
      matByName.mat_chalk_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chalk_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_chalk_glow, gHex, 1.35);
    }
  });

  const makeChalkTrianglePts = (radius) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI * 0.5 + (i * Math.PI) / 3;
      const rad = i % 2 === 0 ? radius : radius * 0.62;
      pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    return pts;
  };

  const matChalkStamp = makeCanvasDecal('mat_chalk_stamp_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.strokeStyle = 'rgba(78, 62, 48, 0.72)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([7, 6]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    ctx2d.strokeStyle = 'rgba(66, 52, 40, 0.80)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 28, cy - 22);
    ctx2d.lineTo(cx + 30, cy + 16);
    ctx2d.moveTo(cx + 28, cy - 22);
    ctx2d.lineTo(cx - 30, cy + 16);
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx - 34, cy + 20, 10, 0, Math.PI * 2);
    ctx2d.arc(cx + 34, cy + 20, 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(64, 48, 36, 0.85)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAILOR CHALK', cx, cy - 52, w * 0.62);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NO. 1 · 60MM', cx, cy + 56, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.04 });

  if (L.hasSharpenerCaddy) {
    const smoothVal = roleProfile.smoothness || 2.35;
    const trayGeo = makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.014 * S, 2, smoothVal, 0.96);
    const trayMesh = markNamedPart(makeMesh('caddy_wood_base', trayGeo, matWood));
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const plinthLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.022 * S, 0.014 * S, L.trayD + 0.022 * S, 0.006 * S, 1, 2.8));
    const plinthLip = makeMesh('caddy_base_trim', plinthLipGeo, matWoodDark);
    plinthLip.position.set(0, 0.007 * S, 0);
    animGroup.add(plinthLip);
    plinthLipGeo.dispose();

    const clothW = L.trayW - 0.11 * S;
    const clothD = L.trayD - 0.11 * S;
    const clothGeo = makeRoundedBox(clothW, L.clothH, clothD, 0.005 * S, 1, 2.4);
    const clothMesh = markNamedPart(makeMesh('caddy_cloth_swatch', clothGeo, matCloth));
    clothMesh.position.set(0, L.trayH + L.clothH * 0.5 - 0.004 * S, 0);
    animGroup.add(clothMesh);
    clothGeo.dispose();

    const matStitchDecal = makeCanvasDecal('mat_swatch_chalk_lines', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(245, 240, 230, 0.72)';
      ctx2d.lineWidth = 4;
      ctx2d.setLineDash([14, 10]);
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.beginPath();
      ctx2d.moveTo(36, h * 0.78);
      ctx2d.quadraticCurveTo(w * 0.5, h * 0.64, w - 36, h * 0.80);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = 'rgba(245, 240, 230, 0.82)';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('SEAM 1.5CM', 34, h - 30, w * 0.45);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('swatch_chalk_line_decal', clothMesh, matStitchDecal, [clothW * 0.90, clothD * 0.90], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.trayH + 0.008 * S, 0.068 * S, 0.008 * S, 1, 3.0));
    const cornerRivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const brk = makeMesh(`caddy_corner_${tag}`, bracketGeo, matBrass);
        brk.position.set(sx * (L.trayW * 0.5 - 0.020 * S), L.trayH * 0.5 + 0.003 * S, sz * (L.trayD * 0.5 - 0.020 * S));
        animGroup.add(brk);

        const rv = makeMesh(`caddy_corner_rivet_${tag}`, cornerRivetGeo, matBrass);
        rv.position.set(sx * (L.trayW * 0.5 - 0.020 * S), L.trayH + 0.009 * S, sz * (L.trayD * 0.5 - 0.020 * S));
        animGroup.add(rv);
      }
    }
    bracketGeo.dispose();
    cornerRivetGeo.dispose();

    const sharpX = L.trayW * 0.5 - 0.145 * S;
    const sharpZ = -L.trayD * 0.5 + 0.135 * S;
    const sharpH = 0.092 * S;
    const sharpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, sharpH, 0.125 * S, 0.014 * S, 2, 2.5, 0.92));
    const sharpBody = markNamedPart(makeMesh('sharpener_housing', sharpBodyGeo, matBrass));
    sharpBody.position.set(sharpX, L.surfaceY + sharpH * 0.5 - 0.006 * S, sharpZ);
    animGroup.add(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.095 * S, 0.003 * S, 1, 3.2));
    for (const [bIdx, bx, rotZ] of [[1, -0.020 * S, -0.34], [2, 0.020 * S, 0.34]]) {
      const blade = makeMesh(`sharpener_blade_${bIdx}`, bladeGeo, matSteel);
      blade.position.set(sharpX + bx, L.surfaceY + sharpH - 0.010 * S, sharpZ);
      blade.rotation.z = rotZ;
      animGroup.add(blade);
    }
    bladeGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0, 0.034 * S]
    ], 14);
    const knob = makeMesh('sharpener_thumb_knob', knobGeo, matWoodDark);
    knob.rotation.z = -Math.PI * 0.5;
    knob.position.set(sharpX + 0.068 * S, L.surfaceY + sharpH * 0.52, sharpZ);
    animGroup.add(knob);
    knobGeo.dispose();

    const lampPipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead, 0)));
    const lampPip = makeMesh('sharpener_status_gem', lampPipGeo, matGlow, false);
    lampPip.position.set(sharpX, L.surfaceY + sharpH * 0.54, sharpZ + 0.064 * S);
    animGroup.add(lampPip);
    lampPipGeo.dispose();

    const gaugeW = L.trayW * 0.56;
    const gaugeGeo = bakeConvexEdgeHighlight(makeRoundedBox(gaugeW, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.8));
    const gaugeMesh = markNamedPart(makeMesh('hem_gauge_bar', gaugeGeo, matBrass));
    gaugeMesh.position.set(-L.trayW * 0.14, L.surfaceY + 0.006 * S - 0.002 * S, L.trayD * 0.5 - 0.095 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_hem_gauge_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B2014';
      ctx2d.fillStyle = '#2B2014';
      for (let i = 0; i <= 20; i++) {
        const x = 14 + (i / 20) * (w - 28);
        const tickH = i % 5 === 0 ? h * 0.44 : h * 0.24;
        ctx2d.lineWidth = i % 5 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(x, 6);
        ctx2d.lineTo(x, 6 + tickH);
        ctx2d.stroke();
      }
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('0   1   2   3   4 CM', w * 0.5, h - 14, w - 28);
    }, { width: 256, height: 64, roughness: 0.34, metalness: 0.35 });
    mountSurfaceDecal('hem_gauge_ticks', gaugeMesh, matRulerDecal, [gaugeW * 0.90, 0.052 * S], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const pinShaftGeo = new THREE.CylinderGeometry(0.0035 * S, 0.002 * S, 0.135 * S, 8);
    const pinHeadGeo = new THREE.SphereGeometry(L.rPinHead, 12, 10);
    const pinConfigs = [
      [1, -L.trayW * 0.38, -L.trayD * 0.32, 0.46, 0.30],
      [2, -L.trayW * 0.31, -L.trayD * 0.38, 0.38, -0.22]
    ];
    for (const [pIdx, px, pz, rx, rz] of pinConfigs) {
      const pinGrp = new THREE.Group();
      pinGrp.name = `tailor_pin_grp_${pIdx}`;
      pinGrp.position.set(px, L.surfaceY + 0.004 * S, pz);
      pinGrp.rotation.set(rx, 0.25 * pIdx, rz);
      const shaft = makeMesh(`tailor_pin_shaft_${pIdx}`, pinShaftGeo, matSteel);
      shaft.position.set(0, 0.056 * S, 0);
      pinGrp.add(shaft);
      const head = makeMesh(`tailor_pin_head_${pIdx}`, pinHeadGeo, matPearl);
      head.position.set(0, 0.124 * S, 0);
      pinGrp.add(head);
      animGroup.add(pinGrp);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  }

  const triPtsHero = makeChalkTrianglePts(L.rTri);
  const heroGeo = makeBeveledExtrude(triPtsHero, L.chalkThick, L.chalkBevel, {
    axis: 'y',
    cornerRadius: L.rTri * 0.14,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.16
  });
  const heroChalkY = L.surfaceY + L.chalkTotalH * 0.5 - (L.hasSharpenerCaddy ? 0.003 * S : 0);
  const heroMesh = markNamedPart(makeMesh('chalk_hero_body', heroGeo, matChalk1));
  heroMesh.position.set(L.heroX, heroChalkY, L.heroZ);
  animGroup.add(heroMesh);
  heroGeo.dispose();

  const lipPts = makeChalkTrianglePts(L.rTri * 1.035);
  const lipGeo = makeBeveledExtrude(lipPts, 0.012 * S, 0.004 * S, {
    axis: 'y',
    cornerRadius: L.rTri * 0.13,
    cornerSegments: 4,
    bevelSegments: 1,
    smoothBevel: true,
    bevelHighlight: 0.14
  });
  const lipMesh = makeMesh('chalk_hero_bevel_lip', lipGeo, matChalk1);
  lipMesh.position.set(L.heroX, L.surfaceY + 0.010 * S, L.heroZ);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const gripRingGeo = new THREE.TorusGeometry(L.rTri * 0.34, 0.0085 * S, 10, 24);
  const gripTop = makeMesh('chalk_hero_grip_ring_top', gripRingGeo, matChalk1);
  gripTop.rotation.x = Math.PI * 0.5;
  gripTop.position.set(L.heroX, heroChalkY + L.chalkTotalH * 0.5 - 0.002 * S, L.heroZ);
  animGroup.add(gripTop);

  const gripBot = makeMesh('chalk_hero_grip_ring_bot', gripRingGeo, matChalk1);
  gripBot.rotation.x = Math.PI * 0.5;
  gripBot.position.set(L.heroX, heroChalkY - L.chalkTotalH * 0.5 + 0.007 * S, L.heroZ);
  animGroup.add(gripBot);
  gripRingGeo.dispose();

  const ribGeo = makeRoundedBox(0.018 * S, L.chalkThick * 0.66, 0.009 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sideSign = i < 2 ? -1 : 1;
    const localIdx = i % 2;
    const ang = sideSign < 0 ? Math.PI * 0.83 : Math.PI * 0.17;
    const dist = L.rTri * 0.60;
    const rib = makeMesh(`chalk_hero_grip_rib_${i + 1}`, ribGeo, matChalk1);
    rib.position.set(
      L.heroX + Math.cos(ang) * dist + sideSign * (localIdx - 0.5) * 0.028 * S,
      heroChalkY,
      L.heroZ + Math.sin(ang) * dist + (localIdx - 0.5) * 0.032 * S
    );
    rib.rotation.y = sideSign * 0.52;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  mountSurfaceDecal('chalk_hero_stamp_decal', heroMesh, matChalkStamp, [L.rTri * 0.58, L.rTri * 0.58], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const apexZ = L.heroZ - L.rTri * 0.78;
  const clipPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.068 * S], [0.062 * S, 0.044 * S], [-0.062 * S, 0.044 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const clipTop = markNamedPart(makeMesh('chalk_hero_clip_plate_top', clipPlateGeo, matBrass));
  clipTop.position.set(L.heroX, heroChalkY + L.chalkTotalH * 0.5 + 0.003 * S, apexZ);
  animGroup.add(clipTop);

  const clipBot = makeMesh('chalk_hero_clip_plate_bot', clipPlateGeo, matBrass);
  clipBot.position.set(L.heroX, heroChalkY - L.chalkTotalH * 0.5 + 0.008 * S, apexZ);
  animGroup.add(clipBot);
  clipPlateGeo.dispose();

  const clipBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.chalkTotalH + 0.012 * S, 0.030 * S, 0.007 * S, 1, 2.8));
  const clipBridge = makeMesh('chalk_hero_clip_bridge', clipBridgeGeo, matBrass);
  clipBridge.position.set(L.heroX, heroChalkY, apexZ - 0.046 * S);
  animGroup.add(clipBridge);
  clipBridgeGeo.dispose();

  const clipRivetGeo = new THREE.SphereGeometry(L.rRivet * 0.92, 8, 6);
  for (const [rIdx, rx, rz] of [[1, 0, -0.028 * S], [2, -0.028 * S, 0.020 * S], [3, 0.028 * S, 0.020 * S]]) {
    const rv = makeMesh(`chalk_hero_clip_rivet_${rIdx}`, clipRivetGeo, matBrass);
    rv.position.set(L.heroX + rx, heroChalkY + L.chalkTotalH * 0.5 + 0.010 * S, apexZ + rz);
    animGroup.add(rv);
  }
  clipRivetGeo.dispose();

  const clipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBead * 0.85, 0)));
  const clipGem = makeMesh('chalk_hero_glow_pip', clipGemGeo, matGlow, false);
  clipGem.position.set(L.heroX, heroChalkY + L.chalkTotalH * 0.5 + 0.013 * S, apexZ + 0.002 * S);
  animGroup.add(clipGem);
  clipGemGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 16);
  const eyelet = makeMesh('chalk_hero_lanyard_loop', eyeletGeo, matBrass);
  eyelet.rotation.x = Math.PI * 0.5;
  eyelet.position.set(L.heroX, heroChalkY, apexZ - 0.072 * S);
  animGroup.add(eyelet);
  eyeletGeo.dispose();

  const cordPts = [
    [L.heroX, heroChalkY, apexZ - 0.086 * S],
    [L.heroX - 0.032 * S, L.surfaceY + 0.024 * S, apexZ - 0.135 * S],
    [L.heroX - 0.072 * S, L.surfaceY + 0.016 * S, apexZ - 0.175 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.006 * S, 0.0055 * S, 0.006 * S], 10, 8);
  const cordMesh = makeMesh('chalk_hero_tassel_cord', cordGeo, matTassel);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const knotGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const knotMesh = makeMesh('chalk_hero_tassel_knot', knotGeo, matBrass);
  knotMesh.position.set(L.heroX - 0.076 * S, L.surfaceY + 0.018 * S, apexZ - 0.180 * S);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.004 * S], [0.022 * S, 0.036 * S], [0.012 * S, 0.068 * S], [0, 0.074 * S]
  ], 14);
  const skirtMesh = makeMesh('chalk_hero_tassel_skirt', skirtGeo, matTassel);
  skirtMesh.position.set(L.heroX - 0.125 * S, L.surfaceY + 0.024 * S, apexZ - 0.228 * S);
  skirtMesh.rotation.set(-Math.PI * 0.5, 0, -0.78);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const crumbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.014 * S, 0)));
  const crumbOffsets = [
    [1, -0.095 * S, L.rTri * 0.72, 1.0],
    [2, 0.062 * S, L.rTri * 0.78, 0.75],
    [3, 0.135 * S, L.rTri * 0.65, 0.62]
  ];
  for (const [cIdx, cx, cz, cScale] of crumbOffsets) {
    const crumb = makeMesh(`chalk_hero_dust_crumb_${cIdx}`, crumbGeo, matChalk1);
    crumb.scale.set(cScale, cScale * 0.55, cScale);
    crumb.position.set(L.heroX + cx, L.surfaceY + 0.006 * S, L.heroZ + cz);
    crumb.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
    animGroup.add(crumb);
  }
  crumbGeo.dispose();

  if (L.chalkCount >= 2) {
    const rSec = L.rTri * 0.88;
    const secGeo = makeBeveledExtrude(makeChalkTrianglePts(rSec), L.chalkThick * 0.92, L.chalkBevel * 0.9, {
      axis: 'y',
      cornerRadius: rSec * 0.14,
      cornerSegments: 4,
      bevelSegments: 2,
      smoothBevel: true,
      bevelHighlight: 0.15
    });
    const secRingGeo = new THREE.TorusGeometry(rSec * 0.33, 0.0075 * S, 10, 22);
    const secX = L.heroX + L.rTri * 1.48;
    const secZ = L.heroZ + 0.03 * S;
    const secY = L.surfaceY + (L.chalkThick * 0.92 + L.chalkBevel * 1.8) * 0.5 - (L.hasSharpenerCaddy ? 0.003 * S : 0);

    const secMesh = markNamedPart(makeMesh('chalk_secondary_body', secGeo, matChalk2));
    secMesh.position.set(secX, secY, secZ);
    secMesh.rotation.y = 0.42;
    animGroup.add(secMesh);

    const secRing = makeMesh('chalk_secondary_grip_ring', secRingGeo, matChalk2);
    secRing.rotation.x = Math.PI * 0.5;
    secRing.position.set(secX, secY + (L.chalkThick * 0.92 + L.chalkBevel * 1.8) * 0.5 - 0.002 * S, secZ);
    animGroup.add(secRing);

    mountSurfaceDecal('chalk_secondary_stamp_decal', secMesh, matChalkStamp, [rSec * 0.56, rSec * 0.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    if (L.chalkCount >= 3) {
      const triX = L.heroX + L.rTri * 0.56;
      const triZ = L.heroZ - L.rTri * 1.38;
      const triMesh = markNamedPart(makeMesh('chalk_tertiary_body', secGeo, matChalk3));
      triMesh.position.set(triX, secY, triZ);
      triMesh.rotation.y = -0.62;
      animGroup.add(triMesh);

      const triRing = makeMesh('chalk_tertiary_grip_ring', secRingGeo, matChalk3);
      triRing.rotation.x = Math.PI * 0.5;
      triRing.position.set(triX, secY + (L.chalkThick * 0.92 + L.chalkBevel * 1.8) * 0.5 - 0.002 * S, triZ);
      animGroup.add(triRing);

      mountSurfaceDecal('chalk_tertiary_stamp_decal', triMesh, matChalkStamp, [rSec * 0.56, rSec * 0.56], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
    secGeo.dispose();
    secRingGeo.dispose();
  }

  addSocket('top_stack', animGroup, [L.heroX, heroChalkY + L.chalkTotalH * 0.5, L.heroZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.surfaceY + 0.02 * S, L.trayD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addAutoCollider(animGroup, {
    name: 'col_chalk_assembly',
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