// Asset: bouncer_velvet_rope | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// VIP stanchion crowd-control barrier with weighted domed bases, articulated velvet rope gate, and optional backlit VIP sign topper.
// Archetype: interactive_prop | Rig: hinge_mechanism (door_l_pivot) | Style: vinyl_chibi

export const meta = {
  id: 'bouncer_velvet_rope',
  name: 'Bouncer Velvet Rope',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_barrier', 'crowd_control', 'vip_signage', 'customizable_colorway'],
  sceneTags: ['vip', 'club', 'velvet_rope', 'stanchion', 'bouncer', 'barrier', 'signage', 'red_carpet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor threshold between stanchions for carpet markers or queue trigger VFX',
    top_stack: 'Top of left stanchion finial or VIP sign frame for small topper props',
    slot_1: 'Top of right stanchion finial for secondary beacon, sign, or decor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'chrome_nightclub', 'obsidian_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ropeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.95,
      step: 0.05
    },
    hasVipSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDoubleRope: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Brass VIP Barrier',
      values: { colorway: 'royal_brass', accentColor: '', ropeSpan: 1.45, hasVipSign: true, hasDoubleRope: false, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Chrome Stanchion',
      values: { colorway: 'chrome_nightclub', accentColor: '', ropeSpan: 1.05, hasVipSign: false, hasDoubleRope: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Double-Rope Gala',
      values: { colorway: 'royal_brass', accentColor: '#FF9E2C', ropeSpan: 1.90, hasVipSign: true, hasDoubleRope: true, openAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Nightclub Open VIP Gate',
      values: { colorway: 'obsidian_vip', accentColor: '#FF3B6B', ropeSpan: 1.50, hasVipSign: true, hasDoubleRope: false, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Chrome Double-Tier',
      values: { colorway: 'chrome_nightclub', accentColor: '#00E5FF', ropeSpan: 1.65, hasVipSign: false, hasDoubleRope: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'red_carpet_runner',
    'vip_bouncer_podium',
    'club_neon_entrance_sign',
    'valet_key_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'chrome_nightclub', 'obsidian_vip'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ropeSpan = clamp(options.ropeSpan, 1.05, 1.95, 1.45);
  const hasVipSign = options.hasVipSign !== undefined ? Boolean(options.hasVipSign) : true;
  const hasDoubleRope = options.hasDoubleRope !== undefined ? Boolean(options.hasDoubleRope) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ropeSpan, hasVipSign, hasDoubleRope, openAmount, nightMode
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
    royal_brass: {
      metal: '#D4A24C',
      metalDark: '#5A4326',
      velvet: '#A61C34',
      velvetTrim: '#E2B659',
      rubber: '#2B2F36',
      frame: '#261E24',
      glow: '#FF9E2C'
    },
    chrome_nightclub: {
      metal: '#C2CCD6',
      metalDark: '#47505C',
      velvet: '#2C3F99',
      velvetTrim: '#D8E2EC',
      rubber: '#262A30',
      frame: '#232832',
      glow: '#00E5FF'
    },
    obsidian_vip: {
      metal: '#3E4552',
      metalDark: '#232730',
      velvet: '#8E1A46',
      velvetTrim: '#D4A24C',
      rubber: '#1E2128',
      frame: '#1A1C22',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = ropeSpan * 0.5;
  const postH = 0.96;
  const bumperH = 0.020;
  const baseH = 0.076;
  const rBase = 0.175;
  const rShaft = 0.030;
  const rCollar = 0.048;
  const rFinial = 0.056;
  const ringY = postH - 0.115;
  const lowRingY = postH * 0.50;
  const rLug = 0.016;
  const lugOffset = rCollar + 0.011;
  const pivotX = -halfSpan + lugOffset;
  const ropeClearSpan = ropeSpan - lugOffset * 2;
  const claspLen = 0.078;
  const rRope = 0.024;
  const ropeSag = Math.min(0.30, ropeClearSpan * 0.21);
  const lowRopeSag = Math.min(0.22, ropeClearSpan * 0.16);
  const signW = 0.34;
  const signH = 0.24;
  const signD = 0.036;
  const signNeckH = 0.068;
  const signCenterY = postH + signNeckH + signH * 0.5;
  const finialTopY = postH + rFinial * 1.92;
  const leftTopY = hasVipSign ? (signCenterY + signH * 0.5) : finialTopY;
  const rightTopY = finialTopY;

  const L = strictLayout({
    ropeSpan, halfSpan, postH, bumperH, baseH,
    rBase, rShaft, rCollar, rFinial, ringY, lowRingY,
    rLug, lugOffset, pivotX, ropeClearSpan, claspLen, rRope,
    ropeSag, lowRopeSag, signW, signH, signD, signNeckH,
    signCenterY, finialTopY, leftTopY, rightTopY
  });

  const matMetal = makeMat('mat_stanchion_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matMetalDark = makeMat('mat_stanchion_dark', 'secondary_trim', {
    color: pal.metalDark, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72
  });
  const matVelvet = makeMat('mat_velvet_rope', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRopeTrim = makeMat('mat_rope_cord_trim', 'metal_hardware', {
    color: pal.velvetTrim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_base_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.16
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#A5DCFA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.24, depthWrite: false
  });
  const matGlow = makeMat('mat_vip_led_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stanchion_metal) matByName.mat_stanchion_metal.color.set(p.metal);
    if (matByName.mat_stanchion_dark) matByName.mat_stanchion_dark.color.set(p.metalDark);
    if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(p.velvet);
    if (matByName.mat_rope_cord_trim) matByName.mat_rope_cord_trim.color.set(p.velvetTrim);
    if (matByName.mat_base_rubber) matByName.mat_base_rubber.color.set(p.rubber);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_vip_led_glow) {
      matByName.mat_vip_led_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vip_led_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_vip_led_glow, gHex, 1.45);
    }
  });

  const latheSeg = lodSeg(22, 14);
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [L.rBase + 0.008, 0],
    [L.rBase + 0.012, L.bumperH * 0.45],
    [L.rBase + 0.006, L.bumperH],
    [0, L.bumperH]
  ], latheSeg);

  const domeBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bumperH - 0.004],
    [L.rBase - 0.002, L.bumperH - 0.004],
    [L.rBase - 0.002, L.bumperH + 0.014],
    [L.rBase * 0.90, L.bumperH + 0.022],
    [L.rBase * 0.84, L.bumperH + 0.036],
    [L.rBase * 0.56, L.baseH - 0.008],
    [L.rShaft * 1.65, L.baseH + 0.010],
    [L.rShaft * 1.40, L.baseH + 0.024],
    [0, L.baseH + 0.024]
  ], latheSeg));

  const shaftGeo = makeLatheProfile([
    [0, L.baseH + 0.012],
    [L.rShaft * 1.18, L.baseH + 0.012],
    [L.rShaft * 1.02, L.baseH + 0.042],
    [L.rShaft, L.postH * 0.46],
    [L.rShaft * 1.12, L.postH * 0.48],
    [L.rShaft * 1.12, L.postH * 0.52],
    [L.rShaft, L.postH * 0.54],
    [L.rShaft * 0.96, L.ringY - 0.035],
    [L.rShaft * 1.08, L.postH - 0.020],
    [L.rShaft * 1.24, L.postH],
    [0, L.postH]
  ], latheSeg);

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028],
    [L.rCollar * 0.88, -0.028],
    [L.rCollar, -0.018],
    [L.rCollar, 0.018],
    [L.rCollar * 0.88, 0.028],
    [0, 0.028]
  ], latheSeg));

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010],
    [L.rShaft * 1.15, -0.010],
    [L.rShaft * 0.88, 0.012],
    [L.rFinial * 0.72, 0.024],
    [L.rFinial, 0.056],
    [L.rFinial * 0.96, 0.078],
    [L.rFinial * 0.68, 0.098],
    [L.rFinial * 0.28, 0.106],
    [0, 0.108]
  ], latheSeg));

  const baseLedGeo = new THREE.TorusGeometry(L.rBase * 0.915, 0.0055, 8, lodSeg(24, 14));
  baseLedGeo.rotateX(Math.PI * 0.5);
  const baseStudGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  const lugGeo = new THREE.TorusGeometry(L.rLug, 0.0055, 8, lodSeg(14, 10));

  const buildStanchion = (sideTag, xPos, mountSign) => {
    const postGroup = markNamedPart(makeGroup(`stanchion_${sideTag}`));
    postGroup.position.set(xPos, 0, 0);
    animGroup.add(postGroup);

    const bumper = makeMesh(`stanchion_bumper_${sideTag}`, bumperGeo, matRubber);
    postGroup.add(bumper);

    const base = makeMesh(`stanchion_base_${sideTag}`, domeBaseGeo, matMetal);
    postGroup.add(base);

    const baseLed = makeMesh(`stanchion_base_glow_${sideTag}`, baseLedGeo, matGlow, false);
    baseLed.position.set(0, L.bumperH + 0.018, 0);
    postGroup.add(baseLed);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const stud = makeMesh(`stanchion_base_stud_${sideTag}_${i + 1}`, baseStudGeo, matMetalDark);
      stud.position.set(Math.cos(ang) * L.rBase * 0.68, L.bumperH + 0.044, Math.sin(ang) * L.rBase * 0.68);
      postGroup.add(stud);
    }

    const shaft = makeMesh(`stanchion_shaft_${sideTag}`, shaftGeo, matMetal);
    postGroup.add(shaft);

    const mountCollarAt = (yVal, tierTag) => {
      const collar = makeMesh(`stanchion_collar_${sideTag}_${tierTag}`, collarGeo, matMetalDark);
      collar.position.set(0, yVal, 0);
      postGroup.add(collar);

      for (const [lIdx, lx, lz, ry] of [
        [1, L.lugOffset, 0, 0],
        [2, -L.lugOffset, 0, 0],
        [3, 0, L.lugOffset, Math.PI * 0.5],
        [4, 0, -L.lugOffset, Math.PI * 0.5]
      ]) {
        const lug = makeMesh(`stanchion_lug_${sideTag}_${tierTag}_${lIdx}`, lugGeo, matMetal);
        lug.position.set(lx, yVal, lz);
        lug.rotation.y = ry;
        postGroup.add(lug);
      }
    };

    mountCollarAt(L.ringY, 'top');
    if (hasDoubleRope) {
      mountCollarAt(L.lowRingY, 'low');
    }

    if (!mountSign) {
      const finial = makeMesh(`stanchion_finial_${sideTag}`, finialGeo, matMetal);
      finial.position.set(0, L.postH - 0.004, 0);
      postGroup.add(finial);
    } else {
      const neckGeo = makeLatheProfile([
        [0, -0.008],
        [L.rShaft * 1.30, -0.008],
        [L.rShaft * 1.05, 0.018],
        [L.rShaft * 0.92, L.signNeckH - 0.010],
        [L.rShaft * 1.45, L.signNeckH + 0.008],
        [0, L.signNeckH + 0.008]
      ], lodSeg(16, 10));
      const neck = makeMesh('vip_sign_neck', neckGeo, matMetal);
      neck.position.set(0, L.postH - 0.004, 0);
      postGroup.add(neck);
      neckGeo.dispose();

      const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        L.signW, L.signH, L.signD, 0.022, 0.014, 0.006, { upAxis: '+z' }
      ));
      const signFrame = markNamedPart(makeMesh('vip_sign_frame', frameGeo, matMetal));
      signFrame.position.set(0, L.signCenterY, 0);
      postGroup.add(signFrame);
      frameGeo.dispose();

      const backPlateGeo = makeRoundedBox(L.signW - 0.024, L.signH - 0.024, 0.012, 0.004, 2, 2.5);
      const backPlate = makeMesh('vip_sign_backplate', backPlateGeo, matFrame);
      backPlate.position.set(0, L.signCenterY, -L.signD * 0.5 - 0.003);
      postGroup.add(backPlate);
      backPlateGeo.dispose();

      const screwGeo = new THREE.CylinderGeometry(0.0065, 0.0065, 0.008, 8);
      screwGeo.rotateX(Math.PI * 0.5);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const screw = makeMesh(`vip_sign_bolt_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
          screw.position.set(
            sx * (L.signW * 0.5 - 0.026),
            L.signCenterY + sy * (L.signH * 0.5 - 0.026),
            -L.signD * 0.5 - 0.009
          );
          postGroup.add(screw);
        }
      }
      screwGeo.dispose();

      const ledBarGeo = makeRoundedBox(L.signW - 0.056, 0.008, 0.008, 0.003, 1, 2.4);
      for (const [bTag, sy] of [['top', 1], ['bot', -1]]) {
        const ledBar = makeMesh(`vip_sign_led_${bTag}`, ledBarGeo, matGlow, false);
        ledBar.position.set(0, L.signCenterY + sy * (L.signH * 0.5 - 0.011), L.signD * 0.5 + 0.002);
        postGroup.add(ledBar);
      }
      ledBarGeo.dispose();

      const matVipFrontDecal = makeCanvasDecal('mat_vip_sign_front', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#1B1622');
        grad.addColorStop(1, '#2D1A2B');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#E5B856';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = 'rgba(229, 184, 86, 0.45)';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);

        ctx2d.fillStyle = '#F5CF6B';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('VIP', w * 0.5, h * 0.44, w - 96);

        ctx2d.fillStyle = '#FFF2D6';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MEMBERS ONLY', w * 0.5, h * 0.74, w - 96);
      }, {
        width: 512,
        height: 360,
        roughness: 0.34,
        metalness: 0.12,
        transparent: false,
        dayEmissive: '#FFF0CC',
        dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFE099',
        nightEmissiveIntensity: 0.55
      });

      mountSurfaceDecal('vip_sign_front_plaque', signFrame, matVipFrontDecal, [L.signW - 0.052, L.signH - 0.052], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.011,
        surfaceOffset: 0.0025,
        parent: postGroup
      });

      const glassGeo = makeRoundedBox(L.signW - 0.048, L.signH - 0.048, 0.004, 0.002, 1, 2.2);
      const glassPane = makeMesh('vip_sign_glass', glassGeo, matGlass, false);
      glassPane.position.set(0, L.signCenterY, L.signD * 0.5 - 0.003);
      postGroup.add(glassPane);
      glassGeo.dispose();

      const matVipBackDecal = makeCanvasDecal('mat_vip_sign_back', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9EA7B3';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#E5B856';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STAFF ACCESS', w * 0.5, h * 0.42, w - 72);
        ctx2d.fillStyle = '#C8CFD8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CHECK GUEST LIST', w * 0.5, h * 0.66, w - 72);
      }, { width: 384, height: 256, roughness: 0.42, metalness: 0.14, transparent: false });

      mountSurfaceDecal('vip_sign_back_plaque', backPlate, matVipBackDecal, [L.signW - 0.082, L.signH - 0.082], {
        face: '-z',
        surfaceOffset: 0.004,
        parent: postGroup
      });
    }

    return postGroup;
  };

  const stanchionL = buildStanchion('l', -L.halfSpan, hasVipSign);
  const stanchionR = buildStanchion('r', L.halfSpan, false);

  bumperGeo.dispose();
  domeBaseGeo.dispose();
  shaftGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  baseLedGeo.dispose();
  baseStudGeo.dispose();
  lugGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.pivotX, L.ringY, 0], {
    role: 'rope_gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const ropeOpenOffset = makeOffsetGroup(doorLPivot, 'rope_open_offset', {
    rot: [0, openAmount * 1.38, 0]
  });

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.012, 0],
    [0.015, 0.014],
    [0.022, 0.032],
    [L.rRope + 0.0045, 0.058],
    [L.rRope + 0.0055, 0.072],
    [L.rRope * 0.92, 0.078],
    [0, 0.078]
  ], lodSeg(14, 10)));
  const claspHookGeo = new THREE.TorusGeometry(0.016, 0.0048, 8, lodSeg(14, 10), Math.PI * 1.68);
  const triggerGeo = makeRoundedBox(0.010, 0.016, 0.009, 0.003, 1, 2.4);
  const cordWrapGeo = new THREE.TorusGeometry(L.rRope + 0.0025, 0.0045, 8, lodSeg(14, 10));

  const buildVelvetRopeTier = (tierTag, yRel, sagDepth) => {
    const samples = 16;
    const xStart = L.claspLen * 0.88;
    const xEnd = L.ropeClearSpan - L.claspLen * 0.88;
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const x = xStart + (xEnd - xStart) * t;
      const sag = Math.sin(Math.PI * t);
      const y = yRel - sagDepth * (0.86 * sag + 0.14 * sag * sag);
      pts.push([x, y, 0]);
    }

    const ropeGeo = makeTaperedTube(pts, L.rRope, {
      tubularSeg: lodSeg(26, 16),
      radialSeg: lodSeg(12, 8),
      profile: 'round',
      capEnds: true
    });
    const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${tierTag}`, ropeGeo, matVelvet));
    ropeOpenOffset.add(ropeMesh);
    ropeGeo.dispose();

    const dyEnd = pts[1][1] - pts[0][1];
    const dxEnd = pts[1][0] - pts[0][0];
    const slopeAng = Math.atan2(dyEnd, dxEnd);

    const mountClaspEnd = (endTag, xAnchor, dirSign) => {
      const endGroup = makeGroup(`rope_clasp_${tierTag}_${endTag}`);
      endGroup.position.set(xAnchor, yRel, 0);
      endGroup.rotation.z = dirSign > 0 ? slopeAng : -slopeAng;
      ropeOpenOffset.add(endGroup);

      const ferrule = makeMesh(`rope_ferrule_${tierTag}_${endTag}`, ferruleGeo, matMetal);
      ferrule.rotation.z = dirSign > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      ferrule.position.set(dirSign * 0.010, 0, 0);
      endGroup.add(ferrule);

      const wrap = makeMesh(`rope_cord_wrap_${tierTag}_${endTag}`, cordWrapGeo, matRopeTrim);
      wrap.rotation.y = Math.PI * 0.5;
      wrap.position.set(dirSign * (L.claspLen + 0.008), 0, 0);
      endGroup.add(wrap);

      const hook = makeMesh(`rope_hook_${tierTag}_${endTag}`, claspHookGeo, matMetal);
      hook.position.set(-dirSign * 0.004, 0, 0);
      hook.rotation.z = dirSign > 0 ? 0.55 : Math.PI - 0.55;
      endGroup.add(hook);

      const trigger = makeMesh(`rope_trigger_${tierTag}_${endTag}`, triggerGeo, matMetalDark);
      trigger.position.set(dirSign * 0.016, 0.015, 0);
      endGroup.add(trigger);
    };

    mountClaspEnd('l', 0, 1);
    mountClaspEnd('r', L.ropeClearSpan, -1);
  };

  buildVelvetRopeTier('upper', 0, L.ropeSag);
  if (hasDoubleRope) {
    buildVelvetRopeTier('lower', L.lowRingY - L.ringY, L.lowRopeSag);
  }

  ferruleGeo.dispose();
  claspHookGeo.dispose();
  triggerGeo.dispose();
  cordWrapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, 0.02, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.halfSpan, L.leftTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfSpan, L.rightTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(stanchionL, {
    name: 'col_stanchion_l',
    type: 'capsule',
    parentNode: stanchionL,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(stanchionR, {
    name: 'col_stanchion_r',
    type: 'capsule',
    parentNode: stanchionR,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(ropeOpenOffset, {
    name: 'col_velvet_rope',
    type: 'box',
    parentNode: ropeOpenOffset,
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