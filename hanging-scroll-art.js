// Asset: hanging_scroll_art | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted East Asian silk brocade hanging scroll with turned jade-capped rollers,
// procedural ink-wash landscape decal, silk tassels, and optional brass gallery picture light.

export const meta = {
  id: 'hanging_scroll_art',
  name: 'Hanging Scroll Art',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_art', 'gallery_lighting', 'customizable_colorway'],
  sceneTags: ['scroll', 'art', 'painting', 'calligraphy', 'wall_decor', 'gallery', 'east_asian'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor point behind the scroll center for flush wall placement',
    vfx_status: 'Front center focal point for highlight shimmer or inspection markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ink_mountain',
      options: ['ink_mountain', 'crimson_koi', 'jade_bamboo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.56,
      max: 1.04,
      step: 0.08
    },
    hasGalleryLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTassels: {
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
      label: 'Ink Mountain Gallery Scroll',
      values: { colorway: 'ink_mountain', accentColor: '', scrollWidth: 0.76, hasGalleryLight: true, hasTassels: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Bamboo Study Scroll',
      values: { colorway: 'jade_bamboo', accentColor: '', scrollWidth: 0.56, hasGalleryLight: false, hasTassels: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Koi Scroll',
      values: { colorway: 'crimson_koi', accentColor: '', scrollWidth: 1.04, hasGalleryLight: true, hasTassels: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Gallery Spotlight',
      values: { colorway: 'ink_mountain', accentColor: '#FF9E2C', scrollWidth: 0.80, hasGalleryLight: true, hasTassels: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Crimson Hanging Scroll',
      values: { colorway: 'crimson_koi', accentColor: '#00E5FF', scrollWidth: 0.88, hasGalleryLight: false, hasTassels: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'calligraphy_brush_stand',
    'ceramic_incense_burner',
    'wooden_folding_screen',
    'paper_wall_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ink_mountain', 'crimson_koi', 'jade_bamboo'], 'ink_mountain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.56, 1.04, 0.76);
  const hasGalleryLight = options.hasGalleryLight !== undefined ? Boolean(options.hasGalleryLight) : true;
  const hasTassels = options.hasTassels !== undefined ? Boolean(options.hasTassels) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, hasGalleryLight, hasTassels, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ink_mountain: {
      silk: '#D8C7A6', border: '#B58D4C', paper: '#F5EEDC', wood: '#4E3222',
      brass: '#D4A24C', jade: '#4F8A72', cord: '#8C3B32', glow: '#FF9E2C',
      inkDark: '#232B33', inkMid: '#586775', inkMist: '#9BA8B4', sun: '#C93B4B'
    },
    crimson_koi: {
      silk: '#7E282C', border: '#D4A24C', paper: '#F8EFE0', wood: '#3A231B',
      brass: '#DFB054', jade: '#E8D7B2', cord: '#C99B3B', glow: '#FFB347',
      inkDark: '#1E252D', inkMid: '#C93B4B', inkMist: '#E2975D', sun: '#D94336'
    },
    jade_bamboo: {
      silk: '#446A5B', border: '#C9B178', paper: '#F4F1E4', wood: '#5D4028',
      brass: '#C99E4E', jade: '#7EB89E', cord: '#4D3B2C', glow: '#FFE08A',
      inkDark: '#1F3A2E', inkMid: '#3E6E54', inkMist: '#8FB29C', sun: '#B84237'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ink_mountain;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const scrollW = scrollWidth * S;
  const scrollH = 1.28 * S;
  const silkThick = 0.016 * S;
  const borderW = scrollW * 0.84;
  const borderH = scrollH * 0.72;
  const artW = scrollW * 0.77;
  const artH = scrollH * 0.64;
  const rRoller = 0.028 * S;
  const rFinial = 0.032 * S;
  const topRodH = 0.034 * S;
  const topRodD = 0.032 * S;
  const backZ = 0.024 * S;
  const centerY = 0;
  const topRodY = centerY + scrollH * 0.5;
  const botRollerY = centerY - scrollH * 0.5;
  const pegY = topRodY + 0.16 * S;
  const lightY = pegY + 0.14 * S;
  const artFrontZ = backZ + silkThick * 0.5 + 0.013 * S;

  const L = strictLayout({
    S, scrollW, scrollH, silkThick, borderW, borderH, artW, artH,
    rRoller, rFinial, topRodH, topRodD, backZ, centerY,
    topRodY, botRollerY, pegY, lightY, artFrontZ
  });

  const matSilk = makeMat('mat_scroll_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBorder = makeMat('mat_scroll_border', 'cloth_accent', {
    color: pal.border, roughness: 0.76, metalness: 0.08, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_scroll_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.66, metalness: 0.04
  });
  const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matJade = makeMat('mat_scroll_jade', 'secondary_trim', {
    color: pal.jade, roughness: 0.16, metalness: 0.12, hdrClearcoat: 0.65
  });
  const matCord = makeMat('mat_scroll_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_scroll_light_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ink_mountain;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scroll_silk) matByName.mat_scroll_silk.color.set(p.silk);
    if (matByName.mat_scroll_border) matByName.mat_scroll_border.color.set(p.border);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
    if (matByName.mat_scroll_jade) matByName.mat_scroll_jade.color.set(p.jade);
    if (matByName.mat_scroll_cord) matByName.mat_scroll_cord.color.set(p.cord);
    if (matByName.mat_scroll_light_glow) {
      matByName.mat_scroll_light_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scroll_light_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_scroll_light_glow, gHex, 1.55);
    }
  });

  const smooth = roleProfile.smoothness || 2.4;

  // 1. Primary Silk Brocade Backing & Layered Canvas Panel
  const silkGeo = makeRoundedBox(L.scrollW, L.scrollH, L.silkThick, 0.006 * S, 2, smooth);
  const silkMesh = markNamedPart(makeMesh('scroll_silk_mount', silkGeo, matSilk));
  silkMesh.position.set(0, L.centerY, L.backZ);
  animGroup.add(silkMesh);
  silkGeo.dispose();

  const borderGeo = makeRoundedBox(L.borderW, L.borderH, 0.008 * S, 0.003 * S, 1, 2.6);
  const borderMesh = markNamedPart(makeMesh('scroll_inner_border', borderGeo, matBorder));
  borderMesh.position.set(0, L.centerY + 0.02 * S, L.backZ + L.silkThick * 0.5 + 0.003 * S);
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const artPanelGeo = makeRoundedBox(L.artW, L.artH, 0.008 * S, 0.0025 * S, 1, 2.6);
  const artPanel = markNamedPart(makeMesh('scroll_art_panel', artPanelGeo, matPaper));
  artPanel.position.set(0, L.centerY + 0.02 * S, L.backZ + L.silkThick * 0.5 + 0.009 * S);
  animGroup.add(artPanel);
  artPanelGeo.dispose();

  // Procedural 512x768 Ink-Wash Painting Decal
  const matArtDecal = makeCanvasDecal('mat_scroll_art_decal', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, pal.paper);
    bgGrad.addColorStop(0.65, '#EFE5CE');
    bgGrad.addColorStop(1, '#E2D4B7');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle aged paper fibers
    ctx2d.strokeStyle = 'rgba(120, 96, 68, 0.08)';
    ctx2d.lineWidth = 1;
    for (let i = 0; i < 42; i++) {
      const yLine = (i / 42) * h;
      ctx2d.beginPath();
      ctx2d.moveTo(0, yLine);
      ctx2d.lineTo(w, yLine + Math.sin(i * 1.7) * 6);
      ctx2d.stroke();
    }

    // Inner gold hairline border
    ctx2d.strokeStyle = pal.border;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Rising sun / crimson moon disc
    ctx2d.fillStyle = pal.sun;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.24, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();

    if (colorway === 'crimson_koi') {
      // Stylized concentric water ripples
      ctx2d.strokeStyle = 'rgba(88, 103, 117, 0.28)';
      ctx2d.lineWidth = 3;
      for (let r = 45; r <= 195; r += 38) {
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.58, r, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      // Twin curved koi silhouettes
      const drawKoi = (cx, cy, rot, bodyCol, scaleK) => {
        ctx2d.save();
        ctx2d.translate(cx, cy);
        ctx2d.rotate(rot);
        ctx2d.scale(scaleK, scaleK);
        ctx2d.fillStyle = bodyCol;
        ctx2d.beginPath();
        ctx2d.moveTo(0, -76);
        ctx2d.bezierCurveTo(36, -42, 34, 24, 0, 74);
        ctx2d.bezierCurveTo(-34, 24, -36, -42, 0, -76);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(0, 68);
        ctx2d.quadraticCurveTo(38, 108, 18, 128);
        ctx2d.quadraticCurveTo(0, 96, -18, 128);
        ctx2d.quadraticCurveTo(-38, 108, 0, 68);
        ctx2d.fill();
        ctx2d.restore();
      };
      drawKoi(w * 0.44, h * 0.50, -0.45, pal.inkMid, 1.05);
      drawKoi(w * 0.58, h * 0.66, 2.55, pal.inkDark, 0.90);
    } else if (colorway === 'jade_bamboo') {
      // Distant misty ridge
      ctx2d.fillStyle = pal.inkMist;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.78);
      ctx2d.quadraticCurveTo(w * 0.35, h * 0.52, w * 0.65, h * 0.68);
      ctx2d.quadraticCurveTo(w * 0.82, h * 0.58, w - 16, h * 0.74);
      ctx2d.lineTo(w - 16, h - 16);
      ctx2d.lineTo(16, h - 16);
      ctx2d.closePath();
      ctx2d.fill();
      // Bamboo stalks & leaf clusters
      for (const [bx, lean, thick, col] of [
        [w * 0.28, 22, 11, pal.inkDark],
        [w * 0.40, -14, 9, pal.inkMid],
        [w * 0.56, 18, 7, pal.inkMid]
      ]) {
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = thick;
        ctx2d.beginPath();
        ctx2d.moveTo(bx, h - 22);
        ctx2d.quadraticCurveTo(bx + lean, h * 0.55, bx + lean * 1.4, h * 0.14);
        ctx2d.stroke();
        ctx2d.fillStyle = col;
        for (let k = 0; k < 5; k++) {
          const ly = h * (0.24 + k * 0.12);
          const lx = bx + lean * (1.2 - k * 0.16);
          for (const ang of [-0.55, -0.15, 0.35]) {
            ctx2d.save();
            ctx2d.translate(lx, ly);
            ctx2d.rotate(ang);
            ctx2d.beginPath();
            ctx2d.ellipse(26, 0, 28, 6, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
          }
        }
      }
    } else {
      // Layered misty Shan-Shui ink mountains
      ctx2d.fillStyle = pal.inkMist;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.62);
      ctx2d.lineTo(w * 0.24, h * 0.38);
      ctx2d.lineTo(w * 0.48, h * 0.54);
      ctx2d.lineTo(w * 0.76, h * 0.34);
      ctx2d.lineTo(w - 16, h * 0.56);
      ctx2d.lineTo(w - 16, h - 16);
      ctx2d.lineTo(16, h - 16);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.inkMid;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.72);
      ctx2d.lineTo(w * 0.32, h * 0.48);
      ctx2d.lineTo(w * 0.58, h * 0.66);
      ctx2d.lineTo(w * 0.82, h * 0.52);
      ctx2d.lineTo(w - 16, h * 0.70);
      ctx2d.lineTo(w - 16, h - 16);
      ctx2d.lineTo(16, h - 16);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = pal.inkDark;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.84);
      ctx2d.quadraticCurveTo(w * 0.26, h * 0.68, w * 0.52, h * 0.80);
      ctx2d.quadraticCurveTo(w * 0.78, h * 0.70, w - 16, h * 0.86);
      ctx2d.lineTo(w - 16, h - 16);
      ctx2d.lineTo(16, h - 16);
      ctx2d.closePath();
      ctx2d.fill();
    }

    // Vertical calligraphy inscription + red hanko seal chop
    ctx2d.fillStyle = pal.inkDark;
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    const glyphs = colorway === 'crimson_koi' ? ['錦', '鯉', '戲', '水'] : (colorway === 'jade_bamboo' ? ['清', '風', '翠', '竹'] : ['山', '水', '清', '韻']);
    glyphs.forEach((ch, idx) => {
      ctx2d.fillText(ch, w * 0.16, h * 0.17 + idx * 36, 42);
    });

    ctx2d.fillStyle = '#B8322E';
    ctx2d.fillRect(w * 0.125, h * 0.36, 34, 34);
    ctx2d.strokeStyle = '#F5EEDC';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.125 + 4, h * 0.36 + 4, 26, 26);
  }, { width: 512, height: 768, roughness: 0.78, metalness: 0.02, transparent: false });

  mountSurfaceDecal('scroll_art_decal', artPanel, matArtDecal, [L.artW * 0.96, L.artH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Rear Backing Paper & Tension Battens (Back 3/4 Polish)
  const backLiningGeo = makeRoundedBox(L.scrollW * 0.90, L.scrollH * 0.90, 0.006 * S, 0.002 * S, 1, 2.5);
  const backLining = makeMesh('scroll_back_lining', backLiningGeo, matPaper);
  backLining.position.set(0, L.centerY, L.backZ - L.silkThick * 0.5 - 0.003 * S);
  animGroup.add(backLining);
  backLiningGeo.dispose();

  const battenGeo = makeRoundedBox(L.scrollW * 0.84, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [bIdx, by] of [[1, L.centerY + L.scrollH * 0.24], [2, L.centerY - L.scrollH * 0.24]]) {
    const batten = makeMesh(`scroll_back_batten_${bIdx}`, battenGeo, matWood);
    batten.position.set(0, by, L.backZ - L.silkThick * 0.5 - 0.008 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  // 3. Top Batten Rod, Brass End Caps, Eyelets & Twin Futai Wind-Strips
  const topRodW = L.scrollW + 0.044 * S;
  const topRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(topRodW, L.topRodH, L.topRodD, 0.011 * S, 2, 2.3));
  const topRod = markNamedPart(makeMesh('scroll_top_rod', topRodGeo, matWood));
  topRod.position.set(0, L.topRodY, L.backZ);
  animGroup.add(topRod);
  topRodGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.topRodH * 0.52, 0], [L.topRodH * 0.54, 0.012 * S], [L.topRodH * 0.42, 0.024 * S], [0, 0.028 * S]
  ], 12));
  const eyeletGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 12);
  const futaiGeo = makeRoundedBox(0.042 * S, L.scrollH * 0.20, 0.007 * S, 0.002 * S, 1, 2.5);
  const futaiWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const eyeletX = L.scrollW * 0.34;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const topCap = makeMesh(`scroll_top_cap_${side}`, topCapGeo, matBrass);
    topCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    topCap.position.set(sx * (topRodW * 0.5 - 0.004 * S), L.topRodY, L.backZ);
    animGroup.add(topCap);

    const eyelet = makeMesh(`scroll_eyelet_${side}`, eyeletGeo, matBrass);
    eyelet.position.set(sx * eyeletX, L.topRodY + L.topRodH * 0.5 + 0.008 * S, L.backZ);
    animGroup.add(eyelet);

    const futai = makeMesh(`scroll_futai_${side}`, futaiGeo, matBorder);
    futai.position.set(sx * L.scrollW * 0.24, L.topRodY - L.scrollH * 0.11, L.backZ + L.silkThick * 0.5 + 0.016 * S);
    animGroup.add(futai);

    const fWeight = makeMesh(`scroll_futai_weight_${side}`, futaiWeightGeo, matBrass);
    fWeight.position.set(sx * L.scrollW * 0.24, L.topRodY - L.scrollH * 0.21, L.backZ + L.silkThick * 0.5 + 0.016 * S);
    animGroup.add(fWeight);
  }
  topCapGeo.dispose(); eyeletGeo.dispose(); futaiGeo.dispose(); futaiWeightGeo.dispose();

  // 4. Bottom Weighted Roller, Brass Collars, Turned Jade Finials & Wall Spacers
  const botRollerLen = L.scrollW + 0.056 * S;
  const botRollerGeo = makeLatheProfile([
    [0, -botRollerLen * 0.5], [L.rRoller, -botRollerLen * 0.5],
    [L.rRoller, botRollerLen * 0.5], [0, botRollerLen * 0.5]
  ], 16);
  const botRoller = markNamedPart(makeMesh('scroll_bot_roller', botRollerGeo, matWood));
  botRoller.rotation.z = -Math.PI * 0.5;
  botRoller.position.set(0, L.botRollerY, L.backZ + 0.004 * S);
  animGroup.add(botRoller);
  botRollerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 1.12, 0], [L.rRoller * 1.16, 0.012 * S],
    [L.rRoller * 1.12, 0.022 * S], [0, 0.022 * S]
  ], 14));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 0.96, 0], [L.rFinial, 0.014 * S],
    [L.rFinial * 0.94, 0.048 * S], [L.rFinial * 0.72, 0.064 * S],
    [L.rFinial * 0.42, 0.072 * S], [0, 0.076 * S]
  ], 16));
  const spacerGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`scroll_roller_collar_${side}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (botRollerLen * 0.5 - 0.004 * S), L.botRollerY, L.backZ + 0.004 * S);
    animGroup.add(collar);

    const finial = markNamedPart(makeMesh(`scroll_finial_${side}`, finialGeo, matJade));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (botRollerLen * 0.5 + 0.014 * S), L.botRollerY, L.backZ + 0.004 * S);
    animGroup.add(finial);

    for (const [spTag, spY] of [['top', L.topRodY], ['bot', L.botRollerY]]) {
      const spacer = makeMesh(`scroll_spacer_${spTag}_${side}`, spacerGeo, matWood);
      spacer.position.set(sx * L.scrollW * 0.36, spY, L.backZ - L.rRoller * 0.75);
      animGroup.add(spacer);
    }
  }
  collarGeo.dispose(); finialGeo.dispose(); spacerGeo.dispose();

  // 5. Wall Peg Rosette & Braided Hanging Cord
  const pegRosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.010 * S], [0.016 * S, 0.016 * S],
    [0.012 * S, 0.036 * S], [0.017 * S, 0.044 * S], [0, 0.048 * S]
  ], 14));
  const pegMount = markNamedPart(makeMesh('scroll_wall_peg', pegRosetteGeo, matBrass));
  pegMount.rotation.x = Math.PI * 0.5;
  pegMount.position.set(0, L.pegY, L.backZ - 0.022 * S);
  animGroup.add(pegMount);
  pegRosetteGeo.dispose();

  const cordPts = [
    [-eyeletX, L.topRodY + L.topRodH * 0.5 + 0.008 * S, L.backZ],
    [-eyeletX * 0.45, (L.topRodY + L.pegY) * 0.52, L.backZ],
    [0, L.pegY + 0.008 * S, L.backZ],
    [eyeletX * 0.45, (L.topRodY + L.pegY) * 0.52, L.backZ],
    [eyeletX, L.topRodY + L.topRodH * 0.5 + 0.008 * S, L.backZ]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 18, 8);
  const cordMesh = markNamedPart(makeMesh('scroll_hang_cord', cordGeo, matCord));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 6. Optional Silk Tassels & Jade Beads (Structure Knob 1)
  if (hasTassels) {
    const beadGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    const tasselCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.014 * S, 0.012 * S], [0.007 * S, 0.020 * S], [0, 0.022 * S]
    ], 10));
    const tasselSkirtGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.017 * S, 0.048 * S], [0.011 * S, 0.095 * S], [0, 0.102 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const tx = sx * (botRollerLen * 0.5 + 0.044 * S);
      const tz = L.backZ + 0.004 * S;

      makeStrutBetween(`scroll_tassel_cord_${side}`, [tx, L.botRollerY - 0.006 * S, tz], [tx, L.botRollerY - 0.088 * S, tz], 0.0045 * S, matCord, { parent: animGroup, embed: 0.006 * S });

      const bead = makeMesh(`scroll_tassel_bead_${side}`, beadGeo, matJade);
      bead.position.set(tx, L.botRollerY - 0.064 * S, tz);
      animGroup.add(bead);

      const tCap = makeMesh(`scroll_tassel_cap_${side}`, tasselCapGeo, matBrass);
      tCap.position.set(tx, L.botRollerY - 0.100 * S, tz);
      animGroup.add(tCap);

      const skirt = markNamedPart(makeMesh(`scroll_tassel_${side}`, tasselSkirtGeo, matCord));
      skirt.position.set(tx, L.botRollerY - 0.196 * S, tz);
      animGroup.add(skirt);
    }
    beadGeo.dispose(); tasselCapGeo.dispose(); tasselSkirtGeo.dispose();
  }

  // 7. Optional Overhead Brass Gallery Picture Light (Structure Knob 2)
  if (hasGalleryLight) {
    const plateW = Math.min(L.scrollW * 0.46, 0.34 * S);
    const hoodW = Math.min(L.scrollW * 0.68, 0.52 * S);
    const armOutZ = 0.21 * S;
    const hoodY = L.lightY - 0.035 * S;
    const hoodZ = L.backZ + armOutZ;

    const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.068 * S, 0.022 * S, 0.008 * S, 2, 2.4));
    const wallPlate = markNamedPart(makeMesh('light_wall_plate', wallPlateGeo, matBrass));
    wallPlate.position.set(0, L.lightY, L.backZ - 0.011 * S);
    animGroup.add(wallPlate);
    wallPlateGeo.dispose();

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const ax = sx * (plateW * 0.36);
      const armGeo = makeTaperedTube([
        [ax, L.lightY, L.backZ - 0.005 * S],
        [ax, L.lightY + 0.028 * S, L.backZ + armOutZ * 0.55],
        [ax, hoodY + 0.012 * S, hoodZ]
      ], 0.009 * S, 14, 8);
      const arm = makeMesh(`light_arm_${side}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.038 * S, 0.056 * S, 0.014 * S, 2, 2.2));
    const hood = markNamedPart(makeMesh('light_shade_hood', hoodGeo, matBrass));
    hood.position.set(0, hoodY, hoodZ);
    hood.rotation.x = 0.34;
    animGroup.add(hood);
    hoodGeo.dispose();

    const knobGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`light_hood_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
      knob.position.set(sx * (hoodW * 0.5 + 0.006 * S), hoodY, hoodZ);
      animGroup.add(knob);
    }
    knobGeo.dispose();

    const diffGeo = makeRoundedBox(hoodW * 0.86, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('light_diffuser', diffGeo, matGlow, false));
    diffuser.position.set(0, hoodY - 0.016 * S, hoodZ - 0.006 * S);
    diffuser.rotation.x = 0.34;
    animGroup.add(diffuser);
    diffGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.centerY, L.backZ - 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_status', animGroup, [0, L.centerY, L.artFrontZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_scroll_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}