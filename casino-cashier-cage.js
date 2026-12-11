// Asset: casino_cashier_cage | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Ornate Art-Deco casino cashier booth with brass security bars, sliding cash drawer, outward rear cage door, and illuminated marquee.

export const meta = {
  id: 'casino_cashier_cage',
  name: 'Casino Cashier Cage',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'service_counter',
    'openable_drawer',
    'openable_door',
    'illuminated_signage',
    'customizable_colorway'
  ],
  sceneTags: ['casino', 'cashier', 'cage', 'counter', 'booth', 'retail', 'vault', 'chips', 'brass', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front marble deal tray surface for chip stacks, vouchers, or cash bundles',
    interior_socket: 'Inside sliding pass-through cash drawer for bankrolls, chips, or vault keys',
    slot_1: 'Left interior teller desk surface for chip racks or ledger',
    slot_2: 'Right interior teller desk surface for payout receipts or intercom'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'grand_bellagio',
      options: ['grand_bellagio', 'emerald_monte_carlo', 'noir_high_roller']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.25,
      step: 0.05
    },
    hasOverheadMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grand Bellagio Cage',
      values: {
        colorway: 'grand_bellagio',
        accentColor: '',
        cageWidth: 1.85,
        hasOverheadMarquee: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Teller Booth',
      values: {
        colorway: 'emerald_monte_carlo',
        accentColor: '',
        cageWidth: 1.50,
        hasOverheadMarquee: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand High-Limit Cage',
      values: {
        colorway: 'grand_bellagio',
        accentColor: '',
        cageWidth: 2.25,
        hasOverheadMarquee: true,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'After-Hours VIP Vault',
      values: {
        colorway: 'noir_high_roller',
        accentColor: '#FF9E2C',
        cageWidth: 1.95,
        hasOverheadMarquee: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Monte Carlo',
      values: {
        colorway: 'emerald_monte_carlo',
        accentColor: '#00E5FF',
        cageWidth: 2.10,
        hasOverheadMarquee: false,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'casino_chip_rack',
    'roulette_wheel_table',
    'velvet_stanchion_post',
    'vintage_slot_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['grand_bellagio', 'emerald_monte_carlo', 'noir_high_roller'], 'grand_bellagio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 1.50, 2.25, 1.85);
  const hasOverheadMarquee = options.hasOverheadMarquee !== undefined ? Boolean(options.hasOverheadMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasOverheadMarquee, openAmount, nightMode, scale: S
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
    grand_bellagio: {
      wood: '#6B2D22',
      marble: '#EFE6D5',
      brass: '#D8A648',
      iron: '#2E333B',
      velvet: '#A62436',
      glass: '#A9DCF2',
      glow: '#FFB347',
      signBg: '#2B1410'
    },
    emerald_monte_carlo: {
      wood: '#4A3525',
      marble: '#DCE5DC',
      brass: '#CFA65A',
      iron: '#25302B',
      velvet: '#1F6E4A',
      glass: '#A8E6CF',
      glow: '#FFE28A',
      signBg: '#12291E'
    },
    noir_high_roller: {
      wood: '#2B2930',
      marble: '#4D525E',
      brass: '#D48F6A',
      iron: '#1B1E24',
      velvet: '#5B2C6F',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      signBg: '#17151F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.grand_bellagio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boothW = cageWidth * S;
  const boothD = 1.04 * S;
  const plinthH = 0.08 * S;
  const counterH = 0.82 * S;
  const topThick = 0.062 * S;
  const lowerBodyH = counterH - topThick - plinthH;
  const cageH = 1.10 * S;
  const corniceH = 0.11 * S;
  const corniceY = counterH + cageH;
  const postW = 0.082 * S;
  const postOffsetX = boothW * 0.5 - 0.06 * S;
  const postOffsetZ = boothD * 0.5 - 0.06 * S;
  const drawerW = 0.46 * S;
  const drawerH = 0.11 * S;
  const drawerD = 0.42 * S;
  const drawerStroke = 0.28 * S;
  const rearDoorW = Math.min(0.58 * S, boothW * 0.34);
  const rearDoorH = lowerBodyH + topThick + cageH - 0.04 * S;
  const doorHingeX = -boothW * 0.5 + 0.11 * S;
  const doorHingeZ = -boothD * 0.5 + 0.02 * S;
  const passOpenW = 0.48 * S;
  const passOpenH = 0.22 * S;
  const marqueeW = Math.min(boothW * 0.68, 1.24 * S);
  const marqueeH = 0.28 * S;
  const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

  const L = strictLayout({
    S, boothW, boothD, plinthH, counterH, topThick, lowerBodyH,
    cageH, corniceH, corniceY, postW, postOffsetX, postOffsetZ,
    drawerW, drawerH, drawerD, drawerStroke,
    rearDoorW, rearDoorH, doorHingeX, doorHingeZ,
    passOpenW, passOpenH, marqueeW, marqueeH, smooth,
    hasOverheadMarquee
  });

  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matMarble = makeMat('mat_cage_marble', 'stone_mineral', {
    color: pal.marble, roughness: 0.42, metalness: 0.04
  });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cage_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_cage_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cage_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCash = makeMat('mat_cage_cash', 'secondary_trim', {
    color: '#4E8C57', roughness: 0.80, metalness: 0.02
  });

  const matMarqueeDecal = makeCanvasDecal('mat_cage_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF6E0';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASHIER', w * 0.5, h * 0.53, w - 120);
    for (const dx of [54, w - 54]) {
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.moveTo(dx, h * 0.5 - 16);
      ctx2d.lineTo(dx + 14, h * 0.5);
      ctx2d.lineTo(dx, h * 0.5 + 16);
      ctx2d.lineTo(dx - 14, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.14,
    transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_cage_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DF9E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHIPS & PAYOUT', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D8A648';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('WINDOW 01', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.32, transparent: false });

  const matSpeakerDecal = makeCanvasDecal('mat_cage_speaker_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B88934';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4C16';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#221B14';
    for (const [ringR, count] of [[0, 1], [24, 6], [48, 12], [72, 16]]) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(ang) * ringR, cy + Math.sin(ang) * ringR, 6.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });

  const matTerminalDecal = makeCanvasDecal('mat_cage_terminal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1C18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38B884';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7AF5BE';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('$25,000', w * 0.5, h * 0.46, w - 32);
    ctx2d.fillStyle = '#A8E6CF';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('VERIFIED', w * 0.5, h * 0.78, w - 40);
  }, {
    width: 256, height: 144, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#38B884', emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#38B884', dayEmissiveIntensity: 0.28,
    nightEmissive: '#38B884', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.grand_bellagio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_marble) matByName.mat_cage_marble.color.set(p.marble);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_velvet) matByName.mat_cage_velvet.color.set(p.velvet);
    if (matByName.mat_cage_glass) matByName.mat_cage_glass.color.set(p.glass);
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.45);
    }
    if (matByName.mat_cage_marquee_decal) {
      setDayEmissive(matByName.mat_cage_marquee_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_cage_marquee_decal, gHex, 1.15);
    }
    if (matByName.mat_cage_terminal_decal) {
      setDayEmissive(matByName.mat_cage_terminal_decal, '#38B884', 0.28);
      setNightEmissive(matByName.mat_cage_terminal_decal, '#38B884', 0.95);
    }
  });

  // --- 1. Base Plinth, Interior Floor & Lower Wainscoted Counter ---
  const plinthGeo = makeRoundedBox(L.boothW + 0.04 * S, L.plinthH, L.boothD + 0.04 * S, 0.014 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('cage_base_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const kickTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.016 * S, 0.024 * S, L.boothD + 0.016 * S, 0.006 * S, 1, 2.6));
  const kickTrim = makeMesh('cage_base_kick_trim', kickTrimGeo, matBrass);
  kickTrim.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(kickTrim);
  kickTrimGeo.dispose();

  const floorGeo = makeRoundedBox(L.boothW - 0.16 * S, 0.024 * S, L.boothD - 0.16 * S, 0.006 * S, 1, 2.6);
  const floorMesh = makeMesh('cage_interior_floor', floorGeo, matIron);
  floorMesh.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const frontWallW = L.boothW - 0.16 * S;
  const frontWallGeo = makeRecessedPanel(frontWallW, L.lowerBodyH, 0.088 * S, 0.062 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const frontWall = markNamedPart(makeMesh('cage_front_wall', frontWallGeo, matWood));
  frontWall.position.set(0, L.plinthH + L.lowerBodyH * 0.5, L.boothD * 0.5 - 0.064 * S);
  animGroup.add(frontWall);
  frontWallGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.lowerBodyH - 0.03 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const pil = makeMesh(`cage_front_pilaster_${sgn > 0 ? 'l' : 'r'}`, pilasterGeo, matWood);
    pil.position.set(sgn * (L.drawerW * 0.5 + 0.08 * S), L.plinthH + L.lowerBodyH * 0.5, L.boothD * 0.5 - 0.016 * S);
    animGroup.add(pil);
  }
  pilasterGeo.dispose();

  const sideWallD = L.boothD - 0.16 * S;
  const sideWallGeoL = makeRecessedPanel(0.088 * S, L.lowerBodyH, sideWallD, 0.062 * S, 0.024 * S, 0.010 * S, { upAxis: '+x' });
  const sideWallL = markNamedPart(makeMesh('cage_side_wall_l', sideWallGeoL, matWood));
  sideWallL.position.set(L.boothW * 0.5 - 0.064 * S, L.plinthH + L.lowerBodyH * 0.5, 0);
  animGroup.add(sideWallL);
  sideWallGeoL.dispose();

  const sideWallGeoR = makeRecessedPanel(0.088 * S, L.lowerBodyH, sideWallD, 0.062 * S, 0.024 * S, 0.010 * S, { upAxis: '-x' });
  const sideWallR = markNamedPart(makeMesh('cage_side_wall_r', sideWallGeoR, matWood));
  sideWallR.position.set(-L.boothW * 0.5 + 0.064 * S, L.plinthH + L.lowerBodyH * 0.5, 0);
  animGroup.add(sideWallR);
  sideWallGeoR.dispose();

  // Rear solid panel on +X half (leaving -X open for the outward-swinging security door)
  const rearSolidW = Math.max(0.42 * S, L.boothW - L.rearDoorW - 0.24 * S);
  const rearSolidX = L.boothW * 0.5 - 0.10 * S - rearSolidW * 0.5;
  const rearWallGeo = makeRecessedPanel(rearSolidW, L.lowerBodyH, 0.088 * S, 0.055 * S, 0.022 * S, 0.010 * S, { upAxis: '-z' });
  const rearWall = markNamedPart(makeMesh('cage_rear_wall', rearWallGeo, matWood));
  rearWall.position.set(rearSolidX, L.plinthH + L.lowerBodyH * 0.5, -L.boothD * 0.5 + 0.064 * S);
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  // Rear louver vent & electrical conduit box (BACK 3/4 detail)
  const ventFrameGeo = makeRecessedPanel(Math.min(0.30 * S, rearSolidW * 0.56), 0.18 * S, 0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const ventFrame = makeMesh('cage_rear_vent', ventFrameGeo, matBrass);
  ventFrame.position.set(rearSolidX, L.plinthH + L.lowerBodyH * 0.42, -L.boothD * 0.5 + 0.014 * S);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const conduitGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.042 * S, 0.008 * S, 1, 2.6);
  const conduitBox = makeMesh('cage_rear_conduit_box', conduitGeo, matIron);
  conduitBox.position.set(rearSolidX + rearSolidW * 0.26, L.plinthH + L.lowerBodyH * 0.72, -L.boothD * 0.5 + 0.004 * S);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  // --- 2. Marble Countertop, Deal Tray & Interior Side Wing Desk ---
  const topDepth = L.boothD * 0.58;
  const topGeo = makeRoundedBox(L.boothW + 0.09 * S, L.topThick, topDepth, 0.018 * S, 2, L.smooth);
  const topMesh = markNamedPart(makeMesh('cage_countertop', topGeo, matMarble));
  topMesh.position.set(0, L.counterH - L.topThick * 0.5, L.boothD * 0.5 - topDepth * 0.5 + 0.045 * S);
  animGroup.add(topMesh);
  topGeo.dispose();

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.05 * S, 0.022 * S, topDepth - 0.03 * S, 0.006 * S, 1, 2.6));
  const topTrim = makeMesh('cage_counter_trim', topTrimGeo, matBrass);
  topTrim.position.set(0, L.counterH - L.topThick - 0.011 * S, L.boothD * 0.5 - topDepth * 0.5 + 0.040 * S);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const sideDeskGeo = makeRoundedBox(rearSolidW - 0.02 * S, 0.044 * S, L.boothD * 0.42, 0.012 * S, 2, 2.5);
  const sideDesk = makeMesh('cage_interior_side_desk', sideDeskGeo, matWood);
  sideDesk.position.set(rearSolidX, L.counterH - 0.022 * S, -L.boothD * 0.5 + L.boothD * 0.25);
  animGroup.add(sideDesk);
  sideDeskGeo.dispose();

  const dealTrayGeo = makeRecessedPanel(0.42 * S, 0.024 * S, 0.20 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' });
  const dealTray = markNamedPart(makeMesh('cage_deal_tray', dealTrayGeo, matBrass));
  dealTray.position.set(0, L.counterH + 0.012 * S, L.boothD * 0.5 - 0.10 * S);
  animGroup.add(dealTray);
  dealTrayGeo.dispose();

  const dealFeltGeo = makeRoundedBox(0.36 * S, 0.008 * S, 0.145 * S, 0.003 * S, 1, 2.6);
  const dealFelt = makeMesh('cage_deal_tray_felt', dealFeltGeo, matVelvet);
  dealFelt.position.set(0, L.counterH + 0.012 * S, L.boothD * 0.5 - 0.10 * S);
  animGroup.add(dealFelt);
  dealFeltGeo.dispose();

  // Front Brass Plaque mounted strictly proud of front wainscoting via mountOnBounds
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.17 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('cage_front_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, frontWall, '+z', 0.003 * S, [0, -0.10 * S, 0], animGroup);
  plaqueFrameGeo.dispose();
  mountSurfaceDecal('cage_front_plaque_decal', plaqueFrame, matPlaqueDecal, [0.34 * S, 0.14 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 3. Sliding Pass-Through Cash Drawer (prismatic_slide) ---
  const drawerY = L.counterH - L.topThick - 0.095 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, drawerY, L.boothD * 0.5 - 0.016 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cage_drawer_box', drawerBoxGeo, matIron));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.024 * S, 0.008 * S, 2, 2.5));
  const drawerFront = makeMesh('cage_drawer_front', drawerFrontGeo, matBrass);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('cage_drawer_pull', drawerPullGeo, matIron);
  drawerPull.position.set(0, 0, 0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  // Bankroll & chip stacks inside drawer cavity
  const cashStackGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.062 * S, 0.005 * S, 1, 2.6);
  const cashBandGeo = makeRoundedBox(0.026 * S, 0.040 * S, 0.066 * S, 0.003 * S, 1, 2.6);
  const cashStack = makeMesh('cage_drawer_cash_stack', cashStackGeo, matCash);
  cashStack.position.set(-0.09 * S, -0.018 * S, -0.14 * S);
  const cashBand = makeMesh('cage_drawer_cash_band', cashBandGeo, matBrass);
  cashBand.position.set(-0.09 * S, -0.018 * S, -0.14 * S);
  drawerOff.add(cashStack, cashBand);
  cashStackGeo.dispose(); cashBandGeo.dispose();

  const rChip = 0.022 * S;
  const chipStackGeo = makeLatheProfile([[0, 0], [rChip, 0], [rChip, 0.042 * S], [0, 0.042 * S]], 10);
  for (const [ci, cx, cz, cMat] of [
    [1, 0.06 * S, -0.13 * S, matVelvet],
    [2, 0.12 * S, -0.15 * S, matBrass],
    [3, 0.09 * S, -0.20 * S, matMarble]
  ]) {
    const chip = makeMesh(`cage_drawer_chips_${ci}`, chipStackGeo, cMat);
    chip.position.set(cx, -0.034 * S, cz);
    drawerOff.add(chip);
  }
  chipStackGeo.dispose();

  // --- 4. Four Corner Columns, Brass Security Cage Grille & Bulletproof Glass ---
  const fullColH = L.lowerBodyH + L.topThick + L.cageH;
  const colGeo = makeRoundedBox(L.postW, fullColH, L.postW, 0.014 * S, 2, L.smooth);
  const capGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.046 * S, 0.036 * S], [0.058 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postOffsetX;
      const pz = sz * L.postOffsetZ;
      const col = markNamedPart(makeMesh(`cage_col_${tag}`, colGeo, matWood));
      col.position.set(px, L.plinthH + fullColH * 0.5, pz);
      const capTop = makeMesh(`cage_col_cap_${tag}`, capGeo, matBrass);
      capTop.position.set(px, L.corniceY - 0.052 * S, pz);
      const capMid = makeMesh(`cage_col_collar_${tag}`, capGeo, matBrass);
      capMid.position.set(px, L.counterH, pz);
      animGroup.add(col, capTop, capMid);
    }
  }
  colGeo.dispose(); capGeo.dispose();

  // Door jamb mullion on rear face separating rear door from rear wall
  const rearJambX = L.doorHingeX + L.rearDoorW + 0.032 * S;
  const rearJambGeo = makeRoundedBox(0.064 * S, fullColH, 0.068 * S, 0.010 * S, 1, 2.6);
  const rearJamb = makeMesh('cage_rear_door_jamb', rearJambGeo, matWood);
  rearJamb.position.set(rearJambX, L.plinthH + fullColH * 0.5, -L.postOffsetZ);
  animGroup.add(rearJamb);
  rearJambGeo.dispose();

  // Front bulletproof glass panel (above pass-through opening)
  const frontGlassH = L.cageH - L.passOpenH - 0.02 * S;
  const frontGlassGeo = makeRoundedBox(L.boothW - 0.18 * S, frontGlassH, 0.012 * S, 0.003 * S, 1, 2.6);
  const frontGlass = markNamedPart(makeMesh('cage_front_glass', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.counterH + L.passOpenH + frontGlassH * 0.5, L.boothD * 0.5 - 0.072 * S);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  // Side glass panels
  const sideGlassGeo = makeRoundedBox(0.012 * S, L.cageH - 0.06 * S, L.boothD - 0.18 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const sg = makeMesh(`cage_side_glass_${sgn > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sg.position.set(sgn * (L.boothW * 0.5 - 0.072 * S), L.counterH + L.cageH * 0.5, 0);
    animGroup.add(sg);
  }
  sideGlassGeo.dispose();

  // Turned brass vertical bars (Front, Sides, Rear-Right)
  const rBar = 0.0105 * S;
  const fullBarGeo = makeLatheProfile([
    [0, 0], [rBar * 1.45, 0], [rBar * 1.45, 0.024 * S], [rBar, 0.036 * S],
    [rBar, L.cageH * 0.46], [rBar * 1.65, L.cageH * 0.50], [rBar, L.cageH * 0.54],
    [rBar, L.cageH - 0.036 * S], [rBar * 1.45, L.cageH - 0.024 * S], [rBar * 1.45, L.cageH], [0, L.cageH]
  ], 8);
  const shortBarH = L.cageH - L.passOpenH;
  const shortBarGeo = makeLatheProfile([
    [0, 0], [rBar * 1.45, 0], [rBar * 1.45, 0.022 * S], [rBar, 0.032 * S],
    [rBar, shortBarH * 0.46], [rBar * 1.55, shortBarH * 0.50], [rBar, shortBarH * 0.54],
    [rBar, shortBarH - 0.032 * S], [rBar * 1.45, shortBarH - 0.022 * S], [rBar * 1.45, shortBarH], [0, shortBarH]
  ], 8);

  const frontSpan = L.boothW - 0.24 * S;
  const frontBarCount = Math.max(7, Math.round(frontSpan / (0.145 * S)));
  const frontBarZ = L.boothD * 0.5 - 0.044 * S;
  for (let i = 0; i < frontBarCount; i++) {
    const bx = -frontSpan * 0.5 + (frontSpan * (i + 0.5)) / frontBarCount;
    const isPassBay = Math.abs(bx) < L.passOpenW * 0.5;
    const bar = makeMesh(`cage_front_bar_${i + 1}`, isPassBay ? shortBarGeo : fullBarGeo, matBrass);
    bar.position.set(bx, isPassBay ? L.counterH + L.passOpenH : L.counterH, frontBarZ);
    animGroup.add(bar);
  }

  // Horizontal front brass tie-rails (stepped thicker than bars to prevent Z-fighting)
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.14 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  for (const [ri, ry] of [[1, L.counterH + L.passOpenH], [2, L.counterH + L.cageH - 0.12 * S]]) {
    const rail = makeMesh(`cage_front_rail_${ri}`, frontRailGeo, matBrass);
    rail.position.set(0, ry, frontBarZ);
    animGroup.add(rail);
  }
  frontRailGeo.dispose();

  // Pass-through arch frame uprights flanking the deal tray
  const archPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.passOpenH + 0.016 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const ap = makeMesh(`cage_pass_frame_${sgn > 0 ? 'l' : 'r'}`, archPostGeo, matBrass);
    ap.position.set(sgn * (L.passOpenW * 0.5 + 0.012 * S), L.counterH + L.passOpenH * 0.5, frontBarZ);
    animGroup.add(ap);
  }
  archPostGeo.dispose();

  // Brass speaking grille rosette at teller eye level
  const rSpeak = 0.072 * S;
  const speakGeo = makeLatheProfile([
    [0, 0], [rSpeak, 0], [rSpeak, 0.016 * S], [rSpeak * 0.88, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const speakRosette = markNamedPart(makeMesh('cage_speak_rosette', speakGeo, matBrass));
  speakRosette.rotation.x = Math.PI * 0.5;
  speakRosette.position.set(0, L.counterH + 0.58 * S, frontBarZ + 0.008 * S);
  animGroup.add(speakRosette);
  speakGeo.dispose();
  mountSurfaceDecal('cage_speak_grille_decal', speakRosette, matSpeakerDecal, [rSpeak * 1.65, rSpeak * 1.65], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Side brass bars & tie rails
  const sideSpan = L.boothD - 0.24 * S;
  const sideBarCount = 5;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, L.boothD - 0.14 * S, 0.006 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.boothW * 0.5 - 0.044 * S);
    for (let i = 0; i < sideBarCount; i++) {
      const bz = -sideSpan * 0.5 + (sideSpan * (i + 0.5)) / sideBarCount;
      const bar = makeMesh(`cage_side_bar_${tag}_${i + 1}`, fullBarGeo, matBrass);
      bar.position.set(sx, L.counterH, bz);
      animGroup.add(bar);
    }
    for (const [ri, ry] of [[1, L.counterH + L.passOpenH], [2, L.counterH + L.cageH - 0.12 * S]]) {
      const sRail = makeMesh(`cage_side_rail_${tag}_${ri}`, sideRailGeo, matBrass);
      sRail.position.set(sx, ry, 0);
      animGroup.add(sRail);
    }
  }
  sideRailGeo.dispose();

  // Rear upper bars over the rear solid wall (+X half)
  const rearBarCount = Math.max(3, Math.round(rearSolidW / (0.16 * S)));
  for (let i = 0; i < rearBarCount; i++) {
    const rx = rearSolidX - rearSolidW * 0.42 + (rearSolidW * 0.84 * (i + 0.5)) / rearBarCount;
    const rBarMesh = makeMesh(`cage_rear_bar_${i + 1}`, fullBarGeo, matBrass);
    rBarMesh.position.set(rx, L.counterH, -L.boothD * 0.5 + 0.044 * S);
    animGroup.add(rBarMesh);
  }
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearSolidW - 0.02 * S, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.6));
  const rearRail = makeMesh('cage_rear_rail', rearRailGeo, matBrass);
  rearRail.position.set(rearSolidX, L.counterH + L.cageH * 0.5, -L.boothD * 0.5 + 0.044 * S);
  animGroup.add(rearRail);
  rearRailGeo.dispose();
  fullBarGeo.dispose(); shortBarGeo.dispose();

  // --- 5. Articulated Rear Security Cage Door (door_r_pivot, swings outward -Z) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorHingeX, L.plinthH, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 100] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.45, 0] });

  const doorLowerH = L.lowerBodyH + L.topThick;
  const doorLowerGeo = makeRecessedPanel(L.rearDoorW - 0.02 * S, doorLowerH, 0.048 * S, 0.042 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const doorLower = markNamedPart(makeMesh('cage_door_lower', doorLowerGeo, matWood));
  doorLower.position.set(L.rearDoorW * 0.5, doorLowerH * 0.5, 0);
  doorOff.add(doorLower);
  doorLowerGeo.dispose();

  const doorUpperH = L.rearDoorH - doorLowerH;
  const doorStileGeo = makeRoundedBox(0.042 * S, doorUpperH, 0.042 * S, 0.006 * S, 1, 2.6);
  const doorTopRailGeo = makeRoundedBox(L.rearDoorW - 0.02 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.6);
  const stileL = makeMesh('cage_door_stile_l', doorStileGeo, matIron);
  stileL.position.set(0.028 * S, doorLowerH + doorUpperH * 0.5, 0);
  const stileR = makeMesh('cage_door_stile_r', doorStileGeo, matIron);
  stileR.position.set(L.rearDoorW - 0.028 * S, doorLowerH + doorUpperH * 0.5, 0);
  const doorTopRail = makeMesh('cage_door_top_rail', doorTopRailGeo, matIron);
  doorTopRail.position.set(L.rearDoorW * 0.5, L.rearDoorH - 0.022 * S, 0);
  doorOff.add(stileL, stileR, doorTopRail);
  doorStileGeo.dispose(); doorTopRailGeo.dispose();

  const doorBarGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, doorUpperH - 0.04 * S], [0, doorUpperH - 0.04 * S]], 8);
  for (let i = 0; i < 3; i++) {
    const db = makeMesh(`cage_door_bar_${i + 1}`, doorBarGeo, matBrass);
    db.position.set(L.rearDoorW * (0.25 + i * 0.25), doorLowerH, 0);
    doorOff.add(db);
  }
  doorBarGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const doorHandle = makeMesh('cage_door_handle', handleGeo, matBrass);
  doorHandle.position.set(L.rearDoorW - 0.08 * S, doorLowerH + 0.08 * S, -0.028 * S);
  doorOff.add(doorHandle);
  handleGeo.dispose();

  // --- 6. Upper Entablature Cornice, Roof Deck & Optional Overhead Marquee ---
  const corniceGeo = makeRoundedBox(L.boothW + 0.12 * S, L.corniceH, L.boothD + 0.12 * S, 0.018 * S, 2, L.smooth);
  const corniceMesh = markNamedPart(makeMesh('cage_cornice_base', corniceGeo, matWood));
  corniceMesh.position.set(0, L.corniceY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.16 * S, 0.036 * S, L.boothD + 0.16 * S, 0.010 * S, 2, 2.5));
  const crownMesh = markNamedPart(makeMesh('cage_cornice_crown', crownGeo, matBrass));
  crownMesh.position.set(0, L.corniceY + L.corniceH + 0.018 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const roofY = L.corniceY + L.corniceH + 0.036 * S;
  const roofGeo = makeRecessedPanel(L.boothW - 0.04 * S, 0.046 * S, L.boothD - 0.04 * S, 0.055 * S, 0.028 * S, 0.008 * S, { upAxis: '+y' });
  const roofMesh = markNamedPart(makeMesh('cage_roof_panel', roofGeo, matIron));
  roofMesh.position.set(0, roofY + 0.012 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Roof vent dome (TOP-DOWN architectural detail)
  const rRoofVent = 0.11 * S;
  const roofVentGeo = makeLatheProfile([
    [0, 0], [rRoofVent, 0], [rRoofVent, 0.036 * S], [rRoofVent * 1.12, 0.044 * S], [rRoofVent * 0.55, 0.085 * S], [0, 0.095 * S]
  ], 12);
  const roofVent = makeMesh('cage_roof_vent_dome', roofVentGeo, matBrass);
  roofVent.position.set(L.boothW * 0.22, roofY + 0.012 * S, -L.boothD * 0.14);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  const rFinial = 0.034 * S;
  const finialGeo = makeLatheProfile([
    [0, 0], [rFinial * 1.15, 0], [rFinial * 0.72, 0.028 * S],
    [rFinial, 0.068 * S], [rFinial * 0.58, 0.105 * S], [0, 0.128 * S]
  ], 10);

  if (L.hasOverheadMarquee) {
    const hw = L.marqueeW * 0.5;
    const hh = L.marqueeH * 0.5;
    const marqueeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-hw, -hh], [hw, -hh], [hw, hh * 0.62], [hw * 0.76, hh], [-hw * 0.76, hh], [-hw, hh * 0.62]
    ], 0.086 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }));
    const marqueeMesh = markNamedPart(makeMesh('cage_marquee_frame', marqueeGeo, matWood));
    marqueeMesh.position.set(0, roofY + hh - 0.014 * S, L.boothD * 0.5 - 0.03 * S);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    mountSurfaceDecal('cage_marquee_sign', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.86, L.marqueeH * 0.74], {
      face: '+z', offsetUV: [0, -0.012 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const bx = -L.marqueeW * 0.36 + (L.marqueeW * 0.72 * i) / 4;
      const bulb = makeMesh(`cage_marquee_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, roofY + L.marqueeH - 0.032 * S, L.boothD * 0.5 + 0.022 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    for (const sgn of [-1, 1]) {
      const mf = makeMesh(`cage_marquee_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      mf.position.set(sgn * (hw + 0.048 * S), roofY - 0.006 * S, L.boothD * 0.5 - 0.03 * S);
      animGroup.add(mf);
    }
  } else {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`cage_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        cf.position.set(sx * L.postOffsetX, roofY - 0.006 * S, sz * L.postOffsetZ);
        animGroup.add(cf);
      }
    }
  }
  finialGeo.dispose();

  // --- 7. Interior Teller Props & Hero Asymmetry ---
  // Banker's Brass Desk Lamp on left interior counter (+X)
  const lampX = L.boothW * 0.30;
  const lampZ = L.boothD * 0.14;
  const lampBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.062 * S, 0.018 * S], [0.024 * S, 0.038 * S], [0, 0.038 * S]], 10);
  const lampBase = markNamedPart(makeMesh('cage_teller_lamp_base', lampBaseGeo, matBrass));
  lampBase.position.set(lampX, L.counterH, lampZ);
  animGroup.add(lampBase);
  lampBaseGeo.dispose();

  makeStrutBetween('cage_teller_lamp_stem', [lampX, L.counterH + 0.03 * S, lampZ], [lampX - 0.02 * S, L.counterH + 0.25 * S, lampZ + 0.02 * S], 0.010 * S, matBrass, { parent: animGroup });

  const lampShadeGeo = makeRoundedBox(0.16 * S, 0.064 * S, 0.095 * S, 0.016 * S, 2, 2.4);
  const lampShade = makeMesh('cage_teller_lamp_shade', lampShadeGeo, matVelvet);
  lampShade.position.set(lampX - 0.02 * S, L.counterH + 0.26 * S, lampZ + 0.03 * S);
  lampShade.rotation.set(0.18, 0.25, 0);
  const lampBulb = makeMesh('cage_teller_lamp_bulb', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
  lampBulb.position.set(lampX - 0.02 * S, L.counterH + 0.23 * S, lampZ + 0.03 * S);
  animGroup.add(lampShade, lampBulb);
  lampShadeGeo.dispose();

  // Interior Casino Chip Rack on right counter (-X)
  const rackX = -L.boothW * 0.26;
  const rackZ = L.boothD * 0.16;
  const rackGeo = makeRecessedPanel(0.24 * S, 0.036 * S, 0.16 * S, 0.018 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
  const chipRack = markNamedPart(makeMesh('cage_chip_rack', rackGeo, matWood));
  chipRack.position.set(rackX, L.counterH + 0.018 * S, rackZ);
  chipRack.rotation.y = -0.18;
  animGroup.add(chipRack);
  rackGeo.dispose();

  const rackRollGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.11 * S], [0, 0.11 * S]], 10);
  for (const [ri, rxOff, rMat] of [
    [1, -0.068 * S, matVelvet],
    [2, -0.022 * S, matBrass],
    [3, 0.024 * S, matMarble],
    [4, 0.070 * S, matIron]
  ]) {
    const roll = makeMesh(`cage_chip_roll_${ri}`, rackRollGeo, rMat);
    roll.rotation.x = Math.PI * 0.5;
    roll.position.set(rackX + rxOff, L.counterH + 0.034 * S, rackZ - 0.055 * S);
    animGroup.add(roll);
  }
  rackRollGeo.dispose();

  // Payout Terminal on rear-left interior side desk
  const termX = rearSolidX;
  const termZ = -L.boothD * 0.16;
  const termGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.014 * S, 2, 2.5);
  const termMesh = markNamedPart(makeMesh('cage_payout_terminal', termGeo, matIron));
  termMesh.position.set(termX, L.counterH + 0.07 * S, termZ);
  termMesh.rotation.y = -0.35;
  animGroup.add(termMesh);
  termGeo.dispose();
  mountSurfaceDecal('cage_terminal_screen', termMesh, matTerminalDecal, [0.19 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Security Dome Camera tucked asymmetrically under upper-left ceiling
  const rCam = 0.048 * S;
  const camBaseGeo = makeLatheProfile([[0, 0], [rCam * 1.15, 0], [rCam * 1.15, 0.022 * S], [rCam, 0.036 * S], [0, 0.036 * S]], 10);
  const camBase = makeMesh('cage_security_cam_mount', camBaseGeo, matIron);
  camBase.position.set(L.boothW * 0.34, L.corniceY - 0.036 * S, -L.boothD * 0.22);
  const camLens = makeMesh('cage_security_cam_dome', new THREE.SphereGeometry(rCam * 0.85, 10, 8), matGlass, false);
  camLens.position.set(L.boothW * 0.34, L.corniceY - 0.042 * S, -L.boothD * 0.22);
  const camLed = makeMesh('cage_security_cam_led', new THREE.SphereGeometry(0.010 * S, 6, 6), matGlow, false);
  camLed.position.set(L.boothW * 0.34, L.corniceY - 0.024 * S, -L.boothD * 0.22 + rCam * 1.12);
  animGroup.add(camBase, camLens, camLed);
  camBaseGeo.dispose();

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.counterH + 0.016 * S, L.boothD * 0.5 - 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.boothW * 0.14, L.counterH, L.boothD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.boothW * 0.14, L.counterH, L.boothD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_cage_lower',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.counterH * 0.5, 0],
    halfExtents: [L.boothW * 0.52, L.counterH * 0.5, L.boothD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cage_upper',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.counterH + (L.cageH + L.corniceH) * 0.5, 0],
    halfExtents: [L.boothW * 0.52, (L.cageH + L.corniceH) * 0.5, L.boothD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cage_door',
    type: 'box',
    parentNode: doorOff,
    center: [L.rearDoorW * 0.5, L.rearDoorH * 0.5, 0],
    halfExtents: [L.rearDoorW * 0.5, L.rearDoorH * 0.5, 0.03 * S],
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