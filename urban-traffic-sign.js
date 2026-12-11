// Asset: urban_traffic_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi urban traffic sign post with octagonal/diamond/transit enamel board, rear U-bolt hardware, optional sub-plaque, street blade, crosswalk push-button box, and solar LED beacon.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'urban_traffic_sign',
  name: 'Urban Traffic Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'street_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'traffic', 'sign', 'signage', 'roadside', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of pole cap or solar beacon housing for status markers or bird perches',
    slot_1: 'Mid-pole side clamp point for auxiliary urban sensors or small street props',
    front_entry: 'Front sidewalk plinth reference point facing oncoming traffic (+Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stop_red',
      options: ['stop_red', 'warning_amber', 'transit_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasSolarBeacon: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'City Stop Sign & Beacon',
      values: { colorway: 'stop_red', accentColor: '', postHeight: 2.85, signCount: 2, hasSolarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Caution Sign',
      values: { colorway: 'warning_amber', accentColor: '', postHeight: 2.40, signCount: 1, hasSolarBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Transit Avenue Post',
      values: { colorway: 'transit_blue', accentColor: '', postHeight: 3.60, signCount: 3, hasSolarBeacon: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Stop Post',
      values: { colorway: 'stop_red', accentColor: '#FF9E2C', postHeight: 3.00, signCount: 2, hasSolarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Street Corner Warning Post',
      values: { colorway: 'warning_amber', accentColor: '#00E5FF', postHeight: 3.15, signCount: 3, hasSolarBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_traffic_light',
    'street_bollard_post',
    'pedestrian_crosswalk_signal',
    'city_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stop_red', 'warning_amber', 'transit_blue'], 'stop_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const signCount = clampInt(options.signCount, 1, 3, 2);
  const hasSolarBeacon = options.hasSolarBeacon !== undefined ? Boolean(options.hasSolarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasSolarBeacon, nightMode, scale: scaleVal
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
    stop_red: {
      primary: '#C93B4B',
      border: '#F6F4EE',
      subBg: '#C93B4B',
      subText: '#F6F4EE',
      bladeBg: '#2E6F40',
      beacon: '#FF9E2C',
      mainLabel: 'STOP',
      subLabel: 'ALL WAY',
      bladeLabel: 'MAIN ST'
    },
    warning_amber: {
      primary: '#E8A328',
      border: '#2E333B',
      subBg: '#E8A328',
      subText: '#2E333B',
      bladeBg: '#2F6FD6',
      beacon: '#FF9E2C',
      mainLabel: '!',
      subLabel: 'CAUTION',
      bladeLabel: 'OAK AVE'
    },
    transit_blue: {
      primary: '#2F6FD6',
      border: '#F6F4EE',
      subBg: '#F6F4EE',
      subText: '#2E333B',
      bladeBg: '#2E6F40',
      beacon: '#00E5FF',
      mainLabel: 'BUS',
      subLabel: 'LANE ONLY',
      bladeLabel: 'CENTRAL BLVD'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stop_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const H = postHeight * S;
  const plinthH = 0.14 * S;
  const rPlinth = 0.22 * S;
  const rFlange = 0.155 * S;
  const flangeH = 0.032 * S;
  const collarH = 0.22 * S;
  const rPole = 0.044 * S;
  const rSign = 0.38 * S;
  const signThick = 0.032 * S;
  const mainSignZ = rPole + signThick * 0.5 + 0.022 * S;
  const bladeH = 0.16 * S;
  const bladeW = 0.74 * S;
  const bladeD = 0.026 * S;
  const bladeY = H - 0.13 * S;
  const mainSignY = signCount >= 3 ? (H - 0.66 * S) : (H - 0.46 * S);
  const subW = 0.52 * S;
  const subH = 0.18 * S;
  const subD = 0.026 * S;
  const subSignY = mainSignY - rSign - 0.15 * S;
  const buttonBoxY = 1.02 * S;
  const buttonBoxX = rPole + 0.052 * S;
  const beaconBaseY = H - 0.015 * S;
  const beaconTotalH = hasSolarBeacon ? 0.34 * S : 0.065 * S;
  const rBolt = 0.014 * S;
  const rBeacon = 0.062 * S;
  const rButton = 0.028 * S;

  const L = strictLayout({
    S, H, plinthH, rPlinth, rFlange, flangeH, collarH, rPole,
    rSign, signThick, mainSignZ, bladeH, bladeW, bladeD, bladeY,
    mainSignY, subW, subH, subD, subSignY, buttonBoxY, buttonBoxX,
    beaconBaseY, beaconTotalH, rBolt, rBeacon, rButton, signCount, hasSolarBeacon
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: '#7A828E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matPole = makeMat('mat_sign_pole', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matDarkIron = makeMat('mat_sign_iron', 'secondary_trim', {
    color: '#3A414A',
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matSignPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.40,
    metalness: 0.10
  });
  const matSignTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.border,
    roughness: 0.36,
    metalness: 0.08
  });
  const matBladeBody = makeMat('mat_sign_blade', 'primary_surface', {
    color: pal.bladeBg,
    roughness: 0.42,
    metalness: 0.10
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSolarPanel = makeMat('mat_solar_panel', 'glass_clear', {
    color: '#1D3354',
    roughness: 0.12,
    metalness: 0.38,
    hdrMetalness: 0.72
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matMainDecal = makeCanvasDecal('mat_sign_main_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    if (colorway === 'stop_red') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rOut = w * 0.46;
      const rIn = w * 0.41;
      const drawOct = (rad) => {
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
          const ang = (i * Math.PI) / 4 + Math.PI / 8;
          const px = cx + Math.cos(ang) * rad;
          const py = cy + Math.sin(ang) * rad;
          if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
      };
      drawOct(rOut);
      ctx2d.fillStyle = pal.primary;
      ctx2d.fill();
      drawOct(rIn);
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = pal.border;
      ctx2d.stroke();
      ctx2d.fillStyle = pal.border;
      ctx2d.font = 'bold 138px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.mainLabel, cx, cy + 6, w * 0.68);
    } else if (colorway === 'warning_amber') {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const drawDia = (rad) => {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad);
        ctx2d.lineTo(cx + rad, cy);
        ctx2d.lineTo(cx, cy + rad);
        ctx2d.lineTo(cx - rad, cy);
        ctx2d.closePath();
      };
      drawDia(w * 0.45);
      ctx2d.fillStyle = pal.primary;
      ctx2d.fill();
      drawDia(w * 0.39);
      ctx2d.lineWidth = 16;
      ctx2d.strokeStyle = pal.border;
      ctx2d.stroke();
      ctx2d.fillStyle = pal.border;
      ctx2d.fillRect(cx - 22, cy - 118, 44, 145);
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 78, 28, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.fillStyle = pal.primary;
      ctx2d.fillRect(16, 16, w - 32, h - 32);
      ctx2d.lineWidth = 16;
      ctx2d.strokeStyle = pal.border;
      ctx2d.strokeRect(34, 34, w - 68, h - 68);
      ctx2d.fillStyle = pal.border;
      ctx2d.fillRect(w * 0.26, h * 0.20, w * 0.48, h * 0.34);
      ctx2d.fillStyle = pal.primary;
      ctx2d.fillRect(w * 0.31, h * 0.25, w * 0.38, h * 0.16);
      ctx2d.fillStyle = pal.border;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.56, 20, 0, Math.PI * 2);
      ctx2d.arc(w * 0.66, h * 0.56, 20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 92px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.mainLabel, w * 0.5, h * 0.77, w * 0.72);
    }
  }, {
    width: 512,
    height: 512,
    roughness: 0.32,
    metalness: 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.24
  });

  const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.subBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = pal.subText;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.subText;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.subLabel, w * 0.5, h * 0.52, w * 0.80);
  }, {
    width: 256,
    height: 128,
    roughness: 0.34,
    metalness: 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.18
  });

  const matBladeDecal = makeCanvasDecal('mat_sign_blade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bladeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.lineWidth = 8;
    ctx2d.strokeStyle = '#F6F4EE';
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F6F4EE';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.bladeLabel, w * 0.5, h * 0.52, w * 0.82);
  }, {
    width: 512,
    height: 128,
    roughness: 0.36,
    metalness: 0.08,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF6E5',
    nightEmissiveIntensity: 0.16
  });

  const matBackPlateDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD6DE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOT-042', w * 0.5, h * 0.38, w * 0.76);
    ctx2d.fillText('INSP 2026', w * 0.5, h * 0.70, w * 0.76);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stop_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.primary);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.border);
    if (matByName.mat_sign_blade) matByName.mat_sign_blade.color.set(p.bladeBg);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_sign_main_decal) {
      setDayEmissive(matByName.mat_sign_main_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_sign_main_decal, '#FFF6E5', 0.24);
    }
    if (matByName.mat_sign_sub_decal) {
      setDayEmissive(matByName.mat_sign_sub_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_sign_sub_decal, '#FFF6E5', 0.18);
    }
    if (matByName.mat_sign_blade_decal) {
      setDayEmissive(matByName.mat_sign_blade_decal, '#FFFFFF', 0.0);
      setNightEmissive(matByName.mat_sign_blade_decal, '#FFF6E5', 0.16);
    }
  });

  // 1. Concrete Sidewalk Plinth, Steel Base Flange, Anchor Bolts & Cast-Iron Collar
  const plinthPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    plinthPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangePts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    flangePts.push([Math.cos(ang) * L.rFlange, Math.sin(ang) * L.rFlange]);
  }
  const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, L.flangeH, 0.006 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const flangeMesh = markNamedPart(makeMesh('sign_base_flange', flangeGeo, matDarkIron));
  flangeMesh.position.set(0, L.plinthH + L.flangeH * 0.5 - 0.008 * S, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const anchorBoltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036 * S, 6);
  const boltRingR = L.rFlange * 0.72;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`sign_anchor_bolt_${i + 1}`, anchorBoltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * boltRingR, L.plinthH + L.flangeH + 0.006 * S, Math.sin(ang) * boltRingR);
    animGroup.add(bolt);
  }
  anchorBoltGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.092 * S, 0],
    [0.095 * S, 0.025 * S],
    [0.074 * S, 0.075 * S],
    [0.068 * S, 0.145 * S],
    [0.056 * S, 0.195 * S],
    [0.052 * S, L.collarH],
    [0, L.collarH]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('sign_base_collar', collarGeo, matDarkIron));
  collarMesh.position.set(0, L.plinthH + L.flangeH - 0.012 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Main Galvanized Steel Pole with Mid Decorative Rings
  const poleBottomY = L.plinthH + 0.02 * S;
  const poleLen = L.H - poleBottomY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPole * 1.06, 0],
    [L.rPole, 0.04 * S],
    [L.rPole, poleLen * 0.45],
    [L.rPole * 1.16, poleLen * 0.45 + 0.012 * S],
    [L.rPole * 1.16, poleLen * 0.45 + 0.036 * S],
    [L.rPole, poleLen * 0.45 + 0.048 * S],
    [L.rPole * 0.96, poleLen],
    [0, poleLen]
  ], 16);
  const poleMesh = markNamedPart(makeMesh('sign_main_pole', poleGeo, matPole));
  poleMesh.position.set(0, poleBottomY, 0);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  // 3. Pedestrian Crosswalk Push-Button Box (Side Hero Asymmetry on +X)
  const btnBoxGeo = makeRecessedPanel(0.088 * S, 0.21 * S, 0.125 * S, 0.018 * S, 0.022 * S, 0.010 * S, { upAxis: '+x' });
  const btnBoxMesh = markNamedPart(makeMesh('sign_crosswalk_box', btnBoxGeo, matDarkIron));
  btnBoxMesh.position.set(L.buttonBoxX, L.buttonBoxY, 0);
  animGroup.add(btnBoxMesh);
  btnBoxGeo.dispose();

  const btnBandGeo = new THREE.TorusGeometry(L.rPole + 0.008 * S, 0.009 * S, 8, 16);
  for (const [bi, dy] of [[1, 0.068 * S], [2, -0.068 * S]]) {
    const band = makeMesh(`sign_crosswalk_band_${bi}`, btnBandGeo, matPole);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, L.buttonBoxY + dy, 0);
    animGroup.add(band);
  }
  btnBandGeo.dispose();

  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 1.15, 0],
    [L.rButton * 1.15, 0.012 * S],
    [L.rButton * 0.88, 0.028 * S],
    [L.rButton * 0.72, 0.034 * S],
    [0, 0.036 * S]
  ], 14);
  const btnCapMesh = markNamedPart(makeMesh('sign_crosswalk_button', btnCapGeo, matBrass));
  btnCapMesh.rotation.z = -Math.PI / 2;
  btnCapMesh.position.set(L.buttonBoxX + 0.024 * S, L.buttonBoxY - 0.024 * S, 0);
  animGroup.add(btnCapMesh);
  btnCapGeo.dispose();

  const btnLedGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 10);
  const btnLedMesh = makeMesh('sign_crosswalk_led', btnLedGeo, matBeaconCore, false);
  btnLedMesh.rotation.z = -Math.PI / 2;
  btnLedMesh.position.set(L.buttonBoxX + 0.032 * S, L.buttonBoxY + 0.048 * S, 0);
  animGroup.add(btnLedMesh);
  btnLedGeo.dispose();

  // 4. Primary Hero Sign Board + Rear U-Bolt Hardware & Inspection Plate
  let mainSignPts = [];
  if (colorway === 'stop_red') {
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 + Math.PI / 8;
      mainSignPts.push([Math.cos(ang) * L.rSign, Math.sin(ang) * L.rSign]);
    }
  } else if (colorway === 'warning_amber') {
    mainSignPts = [
      [0, L.rSign],
      [L.rSign, 0],
      [0, -L.rSign],
      [-L.rSign, 0]
    ];
  } else {
    const hw = 0.32 * S;
    const hh = 0.36 * S;
    mainSignPts = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  }
  const mainSignGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mainSignPts, L.signThick, 0.008 * S, {
    axis: 'z',
    cornerRadius: colorway === 'stop_red' ? 0.022 * S : 0.055 * S,
    bevelSegments: 2
  }));
  const mainSignMesh = markNamedPart(makeMesh('sign_main_board', mainSignGeo, matSignPrimary));
  mainSignMesh.position.set(0, L.mainSignY, L.mainSignZ);
  animGroup.add(mainSignMesh);
  mainSignGeo.dispose();

  const decalDim = colorway === 'transit_blue' ? [0.58 * S, 0.66 * S] : [L.rSign * 1.84, L.rSign * 1.84];
  mountSurfaceDecal('sign_main_graphic', mainSignMesh, matMainDecal, decalDim, {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back stiffening channels, U-clamps, bolts & municipal inspection plate (back_34 detail)
  const channelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.044 * S, 0.028 * S, 0.007 * S, 1, roleProfile.smoothness));
  const clampRingGeo = new THREE.TorusGeometry(L.rPole + 0.010 * S, 0.010 * S, 8, 16);
  const backBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 6);
  for (const [ci, dy] of [[1, 0.145 * S], [2, -0.145 * S]]) {
    const ch = makeMesh(`sign_back_channel_${ci}`, channelGeo, matDarkIron);
    ch.position.set(0, L.mainSignY + dy, L.rPole + 0.012 * S);
    animGroup.add(ch);

    const clampRing = makeMesh(`sign_pole_uclamp_${ci}`, clampRingGeo, matDarkIron);
    clampRing.rotation.x = Math.PI / 2;
    clampRing.position.set(0, L.mainSignY + dy, 0);
    animGroup.add(clampRing);

    for (const [si, sx] of [['l', 0.115 * S], ['r', -0.115 * S]]) {
      const nut = makeMesh(`sign_back_nut_${ci}_${si}`, backBoltGeo, matBrass);
      nut.rotation.x = Math.PI / 2;
      nut.position.set(sx, L.mainSignY + dy, L.rPole - 0.004 * S);
      animGroup.add(nut);
    }
  }
  channelGeo.dispose();
  clampRingGeo.dispose();
  backBoltGeo.dispose();

  mountSurfaceDecal('sign_back_inspection_plate', mainSignMesh, matBackPlateDecal, [0.20 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Supplementary Sub-Plaque (signCount >= 2)
  if (L.signCount >= 2) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.012 * S, 2, roleProfile.smoothness));
    const subMesh = markNamedPart(makeMesh('sign_sub_plaque', subGeo, matSignPrimary));
    subMesh.position.set(0, L.subSignY, L.mainSignZ);
    animGroup.add(subMesh);
    subGeo.dispose();

    mountSurfaceDecal('sign_sub_graphic', subMesh, matSubDecal, [L.subW * 0.90, L.subH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const subBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.042 * S, 0.036 * S, 0.007 * S, 1, 2.4));
    const subBracket = makeMesh('sign_sub_bracket', subBracketGeo, matDarkIron);
    subBracket.position.set(0, L.subSignY, L.rPole + 0.008 * S);
    animGroup.add(subBracket);
    subBracketGeo.dispose();
  }

  // 6. Optional Top Cantilevered Street-Name Blade (signCount >= 3)
  if (L.signCount >= 3) {
    const bladeClampGeo = makeLatheProfile([
      [0, 0],
      [L.rPole + 0.018 * S, 0],
      [L.rPole + 0.022 * S, 0.025 * S],
      [L.rPole + 0.022 * S, L.bladeH * 0.85],
      [L.rPole + 0.016 * S, L.bladeH * 0.95],
      [0, L.bladeH * 0.95]
    ], 14);
    const bladeClamp = markNamedPart(makeMesh('sign_blade_clamp', bladeClampGeo, matDarkIron));
    bladeClamp.position.set(0, L.bladeY - L.bladeH * 0.475, 0);
    animGroup.add(bladeClamp);
    bladeClampGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.bladeH, L.bladeD, 0.010 * S, 2, roleProfile.smoothness));
    const bladeMesh = markNamedPart(makeMesh('sign_street_blade', bladeGeo, matBladeBody));
    bladeMesh.position.set(L.bladeW * 0.42, L.bladeY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    mountSurfaceDecal('sign_blade_graphic_front', bladeMesh, matBladeDecal, [L.bladeW * 0.88, L.bladeH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_blade_graphic_back', bladeMesh, matBladeDecal, [L.bladeW * 0.88, L.bladeH * 0.82], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Top Cap OR Solar-Powered LED Flashing Beacon Assembly
  if (L.hasSolarBeacon) {
    const beaconPedGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.38, 0],
      [L.rPole * 1.48, 0.03 * S],
      [L.rBeacon * 1.32, 0.068 * S],
      [L.rBeacon * 1.32, 0.105 * S],
      [0, 0.105 * S]
    ], 16);
    const beaconPed = markNamedPart(makeMesh('sign_beacon_pedestal', beaconPedGeo, matDarkIron));
    beaconPed.position.set(0, L.beaconBaseY, 0);
    animGroup.add(beaconPed);
    beaconPedGeo.dispose();

    const ledCoreY = L.beaconBaseY + 0.098 * S;
    const ledCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.68, 0],
      [L.rBeacon * 0.72, 0.025 * S],
      [L.rBeacon * 0.64, 0.088 * S],
      [L.rBeacon * 0.44, 0.118 * S],
      [0, 0.126 * S]
    ], 16);
    const ledCore = markNamedPart(makeMesh('sign_beacon_led_core', ledCoreGeo, matBeaconCore, false));
    ledCore.position.set(0, ledCoreY, 0);
    animGroup.add(ledCore);
    ledCoreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.12, 0],
      [L.rBeacon * 1.14, 0.045 * S],
      [L.rBeacon * 1.06, 0.105 * S],
      [L.rBeacon * 0.82, 0.145 * S],
      [0, 0.160 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('sign_beacon_dome', domeGeo, matBeaconGlass, false));
    domeMesh.position.set(0, ledCoreY - 0.004 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capY = ledCoreY + 0.148 * S;
    const solarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.032 * S, 0.22 * S, 0.010 * S, 2, 2.4));
    const solarCap = markNamedPart(makeMesh('sign_solar_cap', solarCapGeo, matDarkIron));
    solarCap.position.set(0, capY + 0.024 * S, 0);
    solarCap.rotation.x = 0.24;
    animGroup.add(solarCap);
    solarCapGeo.dispose();

    const solarCellGeo = makeRoundedBox(0.195 * S, 0.014 * S, 0.175 * S, 0.004 * S, 1, 2.2);
    const solarCell = makeMesh('sign_solar_cells', solarCellGeo, matSolarPanel, false);
    solarCell.position.set(0, 0.016 * S, 0);
    solarCap.add(solarCell);
    solarCellGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const rGuard = L.rBeacon * 1.24;
      makeStrutBetween(
        `sign_beacon_guard_${i + 1}`,
        [Math.cos(ang) * rGuard, ledCoreY - 0.008 * S, Math.sin(ang) * rGuard],
        [Math.cos(ang) * rGuard * 0.92, capY + 0.016 * S, Math.sin(ang) * rGuard * 0.92],
        0.008 * S,
        matDarkIron,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
  } else {
    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rPole * 1.28, 0],
      [L.rPole * 1.32, 0.022 * S],
      [L.rPole * 0.95, 0.052 * S],
      [0, 0.065 * S]
    ], 16);
    const capMesh = markNamedPart(makeMesh('sign_pole_finial_cap', capGeo, matDarkIron));
    capMesh.position.set(0, L.beaconBaseY, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beaconBaseY + L.beaconTotalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rPole - 0.01 * S, L.H * 0.56, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider([plinthMesh, poleMesh], {
    name: 'col_sign_post',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mainSignMesh, {
    name: 'col_sign_board',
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