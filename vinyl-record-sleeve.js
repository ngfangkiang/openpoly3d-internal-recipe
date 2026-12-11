// Asset: vinyl_record_sleeve | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Arch: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vinyl_record_sleeve',
  name: 'Vinyl Record Sleeve',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'display_collectible'],
  sceneTags: ['retro', 'vinyl', 'record', 'sleeve', 'music', 'album', 'audio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sleeve pocket for liner notes or collectible vinyl disc',
    top_stack: 'Top edge of jacket for gallery tags, price stickers, or small accents',
    slot_1: 'Front display ledge for stylus brush, record weight, or mini prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'synthwave_sunset',
      options: ['synthwave_sunset', 'midnight_jazz', 'city_pop_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sleeveSize: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasObiStrip: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Synthwave Collector LP',
      values: {
        colorway: 'synthwave_sunset',
        accentColor: '',
        sleeveSize: 0.36,
        hasDisplayStand: true,
        hasObiStrip: true,
        openAmount: 0.45,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Bare 10-Inch Sleeve',
      values: {
        colorway: 'midnight_jazz',
        accentColor: '',
        sleeveSize: 0.28,
        hasDisplayStand: false,
        hasObiStrip: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Deluxe Box-Edition LP',
      values: {
        colorway: 'city_pop_cream',
        accentColor: '',
        sleeveSize: 0.46,
        hasDisplayStand: true,
        hasObiStrip: true,
        openAmount: 0.75,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Listening Booth',
      values: {
        colorway: 'synthwave_sunset',
        accentColor: '#00E5FF',
        sleeveSize: 0.38,
        hasDisplayStand: true,
        hasObiStrip: false,
        openAmount: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Obi-Wrapped Standing LP',
      values: {
        colorway: 'midnight_jazz',
        accentColor: '#FF9E2C',
        sleeveSize: 0.34,
        hasDisplayStand: false,
        hasObiStrip: true,
        openAmount: 0.35,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vintage_turntable_deck',
    'cassette_tape_case',
    'studio_monitor_speaker',
    'vinyl_crate_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['synthwave_sunset', 'midnight_jazz', 'city_pop_cream'], 'synthwave_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sleeveSize = clamp(options.sleeveSize, 0.28, 0.46, 0.36);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasObiStrip = options.hasObiStrip !== undefined ? Boolean(options.hasObiStrip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, sleeveSize, hasDisplayStand, hasObiStrip, openAmount, nightMode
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
    synthwave_sunset: {
      jacket: '#2B2244',
      coverBg: '#1C1433',
      coverSecondary: '#5A2D82',
      obi: '#E84A7A',
      obiInk: '#FFF6E5',
      vinyl: '#1D2028',
      label: '#FF7B54',
      wood: '#7E5233',
      metal: '#D4A24C',
      rubber: '#2A2E36',
      paper: '#F4EDE1',
      glow: '#00E5FF',
      title: 'NEON HORIZON',
      subtitle: 'ANALOG STEREO 33 RPM',
      catNo: 'OP3D-084'
    },
    midnight_jazz: {
      jacket: '#1F3044',
      coverBg: '#142233',
      coverSecondary: '#2C4A6E',
      obi: '#D4A24C',
      obiInk: '#1A1E24',
      vinyl: '#1A1C22',
      label: '#E0A83B',
      wood: '#664026',
      metal: '#C8A052',
      rubber: '#262A30',
      paper: '#EFE6D5',
      glow: '#FF9E2C',
      title: 'MIDNIGHT BLUE',
      subtitle: 'HI-FI QUARTET SESSION',
      catNo: 'OP3D-059'
    },
    city_pop_cream: {
      jacket: '#EDE2CE',
      coverBg: '#F6EFE2',
      coverSecondary: '#3E8E9E',
      obi: '#2F6FD6',
      obiInk: '#FFF6E5',
      vinyl: '#232730',
      label: '#FF6B6B',
      wood: '#9C6B3F',
      metal: '#B8C4D0',
      rubber: '#343A44',
      paper: '#FBF7F0',
      glow: '#FF3B6B',
      title: 'TOKYO BREEZE',
      subtitle: 'LIMITED COLLECTOR LP',
      catNo: 'OP3D-091'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.synthwave_sunset;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = sleeveSize;
  const jacketW = S;
  const jacketH = S;
  const jacketD = S * 0.095;
  const wallT = S * 0.020;
  const jacketBevel = S * 0.008;
  const rDisc = S * 0.452;
  const rLabel = rDisc * 0.34;
  const rSpindle = rDisc * 0.042;
  const discThick = S * 0.015;
  const discRestX = S * 0.045;
  const discSlideMax = S * 0.60;
  const standFootH = hasDisplayStand ? S * 0.024 : 0;
  const standBaseH = hasDisplayStand ? S * 0.068 : 0;
  const standBaseW = S * 0.92;
  const standBaseD = S * 0.44;
  const standTiltX = hasDisplayStand ? 0.14 : 0.0;
  const jacketBaseY = hasDisplayStand ? (standFootH + standBaseH - S * 0.006) : 0;
  const jacketCenterY = jacketBaseY + jacketH * 0.5;
  const jacketCenterZ = hasDisplayStand ? S * 0.015 : 0;
  const cornerGuardS = S * 0.088;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, jacketW, jacketH, jacketD, wallT, jacketBevel,
    rDisc, rLabel, rSpindle, discThick, discRestX, discSlideMax,
    standFootH, standBaseH, standBaseW, standBaseD, standTiltX,
    jacketBaseY, jacketCenterY, jacketCenterZ, cornerGuardS, smoothVal
  });

  const matJacket = makeMat('mat_sleeve_jacket', 'primary_surface', {
    color: pal.jacket,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matVinyl = makeMat('mat_vinyl_disc', 'secondary_trim', {
    color: pal.vinyl,
    roughness: 0.16,
    metalness: 0.18,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12
  });
  const matGroove = makeMat('mat_vinyl_groove', 'secondary_trim', {
    color: '#2A2F3A',
    roughness: 0.24,
    metalness: 0.26,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18
  });
  const matObi = makeMat('mat_obi_band', 'cloth_accent', {
    color: pal.obi,
    roughness: 0.74,
    metalness: 0.02
  });
  const matPaper = makeMat('mat_inner_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.01
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_led_accent', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.synthwave_sunset;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sleeve_jacket) matByName.mat_sleeve_jacket.color.set(p.jacket);
    if (matByName.mat_vinyl_disc) matByName.mat_vinyl_disc.color.set(p.vinyl);
    if (matByName.mat_obi_band) matByName.mat_obi_band.color.set(p.obi);
    if (matByName.mat_inner_paper) matByName.mat_inner_paper.color.set(p.paper);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(gHex);
      setDayEmissive(matByName.mat_led_accent, gHex, 0.16);
      setNightEmissive(matByName.mat_led_accent, gHex, 1.35);
    }
  });

  const jacketHost = makeGroup('jacket_assembly_group');
  animGroup.add(jacketHost);

  const jacketGeo = makeRecessedPanel(
    L.jacketW, L.jacketH, L.jacketD, L.wallT, L.jacketW * 0.92, L.jacketBevel, { upAxis: '+x' }
  );
  const jacketMesh = markNamedPart(makeMesh('record_sleeve_jacket', jacketGeo, matJacket));
  jacketHost.add(jacketMesh);
  jacketGeo.dispose();

  const spineBeadGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.S * 0.022, L.jacketH - L.S * 0.024, L.jacketD + L.S * 0.010, L.S * 0.006, 2, L.smoothVal)
  );
  const spineBead = markNamedPart(makeMesh('sleeve_spine_ridge', spineBeadGeo, matJacket));
  spineBead.position.set(-L.jacketW * 0.5 + L.S * 0.004, 0, 0);
  jacketHost.add(spineBead);
  spineBeadGeo.dispose();

  const lipTrimGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.S * 0.018, L.wallT * 1.15, L.jacketD + L.S * 0.008, L.S * 0.004, 1, L.smoothVal)
  );
  for (const [idx, sy] of [[-1, -1], [1, 1]]) {
    const lip = makeMesh(`sleeve_mouth_lip_${idx > 0 ? 'top' : 'bot'}`, lipTrimGeo, matMetal);
    lip.position.set(L.jacketW * 0.5 - L.S * 0.008, sy * (L.jacketH * 0.5 - L.wallT * 0.5), 0);
    jacketHost.add(lip);
  }
  lipTrimGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cornerGuardS, L.cornerGuardS, L.jacketD + L.S * 0.014, L.S * 0.010, 2, L.smoothVal)
  );
  const rivetGeo = new THREE.SphereGeometry(L.S * 0.011, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx < 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const guard = makeMesh(`sleeve_corner_guard_${tag}`, guardGeo, matMetal);
      guard.position.set(
        sx * (L.jacketW * 0.5 - L.cornerGuardS * 0.44),
        sy * (L.jacketH * 0.5 - L.cornerGuardS * 0.44),
        0
      );
      jacketHost.add(guard);

      const rivet = makeMesh(`sleeve_corner_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(
        sx * (L.jacketW * 0.5 - L.cornerGuardS * 0.46),
        sy * (L.jacketH * 0.5 - L.cornerGuardS * 0.46),
        L.jacketD * 0.5 + L.S * 0.008
      );
      jacketHost.add(rivet);
    }
  }
  guardGeo.dispose();
  rivetGeo.dispose();

  const matFrontCover = makeCanvasDecal('mat_front_cover_art', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.coverBg);
    grad.addColorStop(0.58, pal.coverSecondary);
    grad.addColorStop(1, pal.coverBg);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    const sunGrad = ctx2d.createLinearGradient(0, h * 0.22, 0, h * 0.62);
    sunGrad.addColorStop(0, pal.label);
    sunGrad.addColorStop(1, pal.obi);
    ctx2d.fillStyle = sunGrad;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.54, h * 0.44, w * 0.23, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.coverBg;
    for (let i = 0; i < 5; i++) {
      const sy = h * (0.45 + i * 0.042);
      ctx2d.fillRect(w * 0.26, sy, w * 0.56, 5 + i * 2.5);
    }

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    const horizonY = h * 0.66;
    for (let i = 0; i < 6; i++) {
      const y = horizonY + i * i * 5.2;
      if (y < h - 24) {
        ctx2d.beginPath();
        ctx2d.moveTo(24, y);
        ctx2d.lineTo(w - 24, y);
        ctx2d.stroke();
      }
    }
    for (let j = -4; j <= 4; j++) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.54 + j * 28, horizonY);
      ctx2d.lineTo(w * 0.54 + j * 96, h - 24);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = pal.paper;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.title, w * 0.54, h * 0.16, w * 0.72);
    ctx2d.font = '600 20px sans-serif';
    ctx2d.fillStyle = pal.metal;
    ctx2d.fillText(pal.subtitle, w * 0.54, h * 0.90, w * 0.76);
  }, { width: 512, height: 512, roughness: 0.56, metalness: 0.05 });

  mountSurfaceDecal('sleeve_front_artwork', jacketMesh, matFrontCover, [L.jacketW * 0.88, L.jacketH * 0.88], {
    face: '+z',
    surfaceOffset: L.S * 0.0045,
    parent: jacketHost
  });

  const matBackCover = makeCanvasDecal('mat_back_tracklist_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.coverBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.fillStyle = pal.paper;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(pal.title, 44, 78, w - 88);

    ctx2d.fillStyle = pal.label;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SIDE A', 44, 134, 180);
    ctx2d.fillText('SIDE B', w * 0.54, 134, 180);

    const tracksA = ['01. OVERTURE 84', '02. VELVET SIGNAL', '03. NIGHT DRIVE', '04. CHROME ECHO'];
    const tracksB = ['01. MIDNIGHT TAPE', '02. HARBOR LIGHTS', '03. ANALOG DREAM', '04. REPRISE'];
    ctx2d.fillStyle = pal.paper;
    ctx2d.font = '18px monospace';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillText(tracksA[i], 44, 174 + i * 38, w * 0.42);
      ctx2d.fillText(tracksB[i], w * 0.54, 174 + i * 38, w * 0.40);
    }

    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(w - 154, h - 112, 110, 66);
    ctx2d.fillStyle = '#181A20';
    for (let b = 0; b < 18; b++) {
      ctx2d.fillRect(w - 146 + b * 5.2, h - 104, (b % 3 === 0) ? 3.2 : 1.8, 46);
    }
    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText(`CAT: ${pal.catNo} · 180G`, 44, h - 66, w * 0.52);
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('sleeve_back_tracklist', jacketMesh, matBackCover, [L.jacketW * 0.88, L.jacketH * 0.88], {
    face: '-z',
    surfaceOffset: L.S * 0.0045,
    parent: jacketHost
  });

  const matSpineDecal = makeCanvasDecal('mat_spine_catalog', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.coverBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.obi;
    ctx2d.fillRect(0, 0, w, 64);
    ctx2d.fillRect(0, h - 64, w, 64);
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.5);
    ctx2d.rotate(-Math.PI / 2);
    ctx2d.fillStyle = pal.paper;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`${pal.catNo}  ${pal.title}`, 0, 8, h * 0.68);
    ctx2d.restore();
  }, { width: 64, height: 512, roughness: 0.64, metalness: 0.04 });

  mountSurfaceDecal('sleeve_spine_label', spineBead, matSpineDecal, [L.jacketD * 0.72, L.jacketH * 0.76], {
    face: '-x',
    surfaceOffset: L.S * 0.0035,
    parent: jacketHost
  });

  if (hasObiStrip) {
    const obiW = L.jacketW * 0.21;
    const obiX = -L.jacketW * 0.30;
    const obiFaceGeo = makeRoundedBox(obiW, L.jacketH + L.S * 0.008, L.S * 0.008, L.S * 0.002, 1, L.smoothVal);
    const obiFront = markNamedPart(makeMesh('obi_strip_front', obiFaceGeo, matObi));
    obiFront.position.set(obiX, 0, L.jacketD * 0.5 + L.S * 0.009);
    jacketHost.add(obiFront);

    const obiBack = makeMesh('obi_strip_back', obiFaceGeo, matObi);
    obiBack.position.set(obiX, 0, -(L.jacketD * 0.5 + L.S * 0.009));
    jacketHost.add(obiBack);
    obiFaceGeo.dispose();

    const obiEdgeGeo = makeRoundedBox(obiW, L.S * 0.008, L.jacketD + L.S * 0.022, L.S * 0.002, 1, L.smoothVal);
    const obiTop = makeMesh('obi_strip_top', obiEdgeGeo, matObi);
    obiTop.position.set(obiX, L.jacketH * 0.5 + L.S * 0.004, 0);
    jacketHost.add(obiTop);
    obiEdgeGeo.dispose();

    const matObiDecal = makeCanvasDecal('mat_obi_typography', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.obi;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.obiInk;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 14, w - 20, h - 28);
      ctx2d.fillStyle = pal.obiInk;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('STEREO', w * 0.5, 62, w - 24);
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText('33 RPM', w * 0.5, 98, w - 24);
      ctx2d.fillStyle = pal.metal;
      ctx2d.fillRect(18, 124, w - 36, 8);
      ctx2d.fillStyle = pal.obiInk;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('DELUXE', w * 0.5, h * 0.52, w - 24);
      ctx2d.fillText('180G LP', w * 0.5, h * 0.60, w - 24);
      ctx2d.font = 'bold 22px monospace';
      ctx2d.fillText(pal.catNo, w * 0.5, h - 42, w - 24);
    }, { width: 128, height: 512, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal('obi_front_print', obiFront, matObiDecal, [obiW * 0.90, L.jacketH * 0.94], {
      face: '+z',
      surfaceOffset: L.S * 0.003,
      parent: jacketHost
    });

    const matHypeSticker = makeCanvasDecal('mat_hype_sticker', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.metal;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.coverBg;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.coverBg;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('180G', w * 0.5, h * 0.45, w * 0.72);
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('AUDIOPHILE', w * 0.5, h * 0.64, w * 0.76);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    mountSurfaceDecal('sleeve_hype_sticker', jacketMesh, matHypeSticker, [L.S * 0.16, L.S * 0.16], {
      face: '+z',
      shape: 'circle',
      offsetUV: [L.jacketW * 0.28, L.jacketH * 0.27],
      surfaceOffset: L.S * 0.007,
      parent: jacketHost
    });

    const innerPaperGeo = makeRoundedBox(
      L.jacketW * 0.84, L.jacketH * 0.91, L.jacketD * 0.34, L.S * 0.004, 1, L.smoothVal
    );
    const innerPaper = markNamedPart(makeMesh('inner_dust_sleeve', innerPaperGeo, matPaper));
    innerPaper.position.set(L.S * 0.08, 0, 0);
    jacketHost.add(innerPaper);
    innerPaperGeo.dispose();
  }

  const discPivot = markNamedPart(mountPivotAtLocal('drawer_disc_pivot', jacketHost, [L.discRestX, 0, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    rotationMode: 'linear',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [0, L.discSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const discOffset = makeOffsetGroup(discPivot, 'disc_slide_offset', {
    rot: [0, 0, 0],
    pos: [openAmount * L.discSlideMax, 0, 0]
  });

  const hT = L.discThick * 0.5;
  const hG = hT * 0.82;
  const discProfile = [
    [0, -hT * 0.70],
    [L.rSpindle, -hT * 0.70],
    [L.rSpindle * 1.18, -hT * 0.98],
    [L.rLabel, -hT * 0.98],
    [L.rLabel * 1.06, -hG],
    [L.rDisc * 0.94, -hG],
    [L.rDisc * 0.985, -hT],
    [L.rDisc, -hT * 0.44],
    [L.rDisc, hT * 0.44],
    [L.rDisc * 0.985, hT],
    [L.rDisc * 0.94, hG],
    [L.rLabel * 1.06, hG],
    [L.rLabel, hT * 0.98],
    [L.rSpindle * 1.18, hT * 0.98],
    [L.rSpindle, hT * 0.70],
    [0, hT * 0.70]
  ];
  const discGeo = makeLatheProfile(discProfile, lodSeg(40, 24), null, 35);
  const discMesh = markNamedPart(makeMesh('vinyl_lp_disc', discGeo, matVinyl));
  discMesh.rotation.x = Math.PI * 0.5;
  discOffset.add(discMesh);
  discGeo.dispose();

  for (const [gIdx, gRatio] of [[1, 0.52], [2, 0.70], [3, 0.86]]) {
    const grooveRingGeo = new THREE.TorusGeometry(L.rDisc * gRatio, L.S * 0.0024, 6, lodSeg(36, 20));
    const grooveFront = makeMesh(`vinyl_groove_ring_f_${gIdx}`, grooveRingGeo, matGroove, false);
    grooveFront.position.set(0, 0, hG + L.S * 0.0008);
    discOffset.add(grooveFront);
    const grooveBack = makeMesh(`vinyl_groove_ring_b_${gIdx}`, grooveRingGeo, matGroove, false);
    grooveBack.position.set(0, 0, -(hG + L.S * 0.0008));
    discOffset.add(grooveBack);
    grooveRingGeo.dispose();
  }

  const spindleCollarGeo = new THREE.TorusGeometry(L.rSpindle * 1.12, L.S * 0.0032, 6, 16);
  const spindleCollar = makeMesh('vinyl_spindle_collar', spindleCollarGeo, matMetal, false);
  discOffset.add(spindleCollar);
  spindleCollarGeo.dispose();

  const buildLabelDecal = (matName, sideText) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.label;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.coverBg;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.coverBg;
    ctx2d.fillRect(0, h * 0.42, w, h * 0.16);
    ctx2d.fillStyle = pal.paper;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.28, w * 0.68);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText(sideText, w * 0.5, h * 0.78, w * 0.62);

    ctx2d.fillStyle = '#14161B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.05 });

  const matLabelA = buildLabelDecal('mat_vinyl_label_a', 'SIDE A · 33');
  const matLabelB = buildLabelDecal('mat_vinyl_label_b', 'SIDE B · 33');
  const labelDia = L.rLabel * 1.92;

  mountSurfaceDecal('vinyl_center_label_a', discMesh, matLabelA, [labelDia, labelDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: L.S * 0.0025,
    parent: discOffset
  });
  mountSurfaceDecal('vinyl_center_label_b', discMesh, matLabelB, [labelDia, labelDia], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: L.S * 0.0025,
    parent: discOffset
  });

  jacketHost.position.set(0, L.jacketCenterY, L.jacketCenterZ);
  jacketHost.rotation.x = -L.standTiltX;

  if (hasDisplayStand) {
    const standBaseGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.standBaseW, L.standBaseH, L.standBaseD, L.S * 0.014, 2, L.smoothVal, 0.94)
    );
    const standBase = markNamedPart(makeMesh('display_stand_base', standBaseGeo, matWood));
    standBase.position.set(0, L.standFootH + L.standBaseH * 0.5, 0);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const footGeo = makeRoundedBox(L.S * 0.085, L.standFootH, L.S * 0.085, L.S * 0.008, 1, L.smoothVal);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(
          sx * (L.standBaseW * 0.5 - L.S * 0.075),
          L.standFootH * 0.5,
          sz * (L.standBaseD * 0.5 - L.S * 0.065)
        );
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const lipW = L.standBaseW * 0.92;
    const lipH = L.S * 0.056;
    const lipD = L.S * 0.052;
    const frontLipGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(lipW, lipH, lipD, L.S * 0.010, 2, L.smoothVal)
    );
    const frontLip = markNamedPart(makeMesh('stand_front_lip', frontLipGeo, matWood));
    frontLip.position.set(0, L.standFootH + L.standBaseH + lipH * 0.36, L.jacketD * 0.5 + lipD * 0.68);
    animGroup.add(frontLip);
    frontLipGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.S * 0.42, L.S * 0.044, L.S * 0.014, L.S * 0.004, 1, L.smoothVal)
    );
    const plaque = markNamedPart(makeMesh('stand_now_playing_plaque', plaqueGeo, matMetal));
    plaque.position.set(0, L.standFootH + L.standBaseH * 0.54, L.standBaseD * 0.5 + L.S * 0.003);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_now_playing_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E1A16';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = pal.metal;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NOW PLAYING', w * 0.5, h * 0.65, w - 24);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.40 });

    mountSurfaceDecal('stand_plaque_text', plaque, matPlaqueDecal, [L.S * 0.38, L.S * 0.036], {
      face: '+z',
      surfaceOffset: L.S * 0.003,
      parent: animGroup
    });

    const ledBarGeo = makeRoundedBox(L.standBaseW * 0.78, L.S * 0.014, L.S * 0.016, L.S * 0.004, 1, L.smoothVal);
    const ledBar = markNamedPart(makeMesh('stand_led_strip', ledBarGeo, matGlow, false));
    ledBar.position.set(0, L.standFootH + L.standBaseH + L.S * 0.004, L.standBaseD * 0.5 - L.S * 0.025);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    const armH = L.jacketH * 0.52;
    const armGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(L.S * 0.044, armH, L.S * 0.042, L.S * 0.009, 2, L.smoothVal)
    );
    const padGeo = makeRoundedBox(L.S * 0.048, L.S * 0.070, L.S * 0.018, L.S * 0.005, 1, L.smoothVal);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const ax = sx * L.standBaseW * 0.30;
      const arm = makeMesh(`stand_back_arm_${sideTag}`, armGeo, matWood);
      arm.position.set(ax, L.standFootH + L.standBaseH + armH * 0.42, -(L.jacketD * 0.5 + L.S * 0.052));
      arm.rotation.x = -L.standTiltX;
      animGroup.add(arm);

      const pad = makeMesh(`stand_back_pad_${sideTag}`, padGeo, matRubber);
      pad.position.set(ax, L.standFootH + L.standBaseH + armH * 0.72, -(L.jacketD * 0.5 + L.S * 0.042));
      pad.rotation.x = -L.standTiltX;
      animGroup.add(pad);

      makeStrutBetween(
        `stand_brass_brace_${sideTag}`,
        [ax, L.standFootH + L.standBaseH * 0.75, -L.standBaseD * 0.42],
        [ax, L.standFootH + L.standBaseH + armH * 0.64, -(L.jacketD * 0.5 + L.S * 0.068)],
        L.S * 0.010,
        matMetal,
        { embed: L.S * 0.014, radialSeg: 8, parent: animGroup }
      );
    }
    armGeo.dispose();
    padGeo.dispose();
  }

  addSocket('interior_socket', discOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', jacketHost, [0, L.jacketH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.standFootH + L.standBaseH, L.standBaseD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vinyl_sleeve',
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