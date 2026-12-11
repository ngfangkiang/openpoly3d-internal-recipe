// Asset: pilot | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Conformal Flight Helmet + Hinged Visor, Bomber Jacket & Harness, Dorsal Survival Pack, 6-Channel Facial Morphs

export const meta = {
    id: 'pilot',
    name: 'Ace Flight Pilot',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hinged_visor'],
    sceneTags: ['character', 'pilot', 'aviator', 'flight_crew', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'navy_ace', options: ['navy_ace', 'rescue_orange', 'stealth_night'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'flight_helmet', options: ['flight_helmet', 'open_visor', 'goggles_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Navy Ace', values: { colorway: 'navy_ace', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'flight_helmet', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cadet Aviator', values: { colorway: 'navy_ace', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'goggles_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue', values: { colorway: 'rescue_orange', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'flight_helmet', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'stealth_night', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'flight_helmet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Visor', values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 2, headgearStyle: 'open_visor', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['fighter_jet_cockpit', 'aviator_flight_helmet', 'tactical_parachute_pack', 'airport_control_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['navy_ace', 'rescue_orange', 'stealth_night'], 'navy_ace');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['flight_helmet', 'open_visor', 'goggles_only'], 'flight_helmet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        navy_ace: {
            suit: '#2F4F6F', jacket: '#5A3A22', helmet: '#E8EEF5', trim: '#FFF6E5',
            metal: '#D4A24C', skin: '#F4C6A8', hair: '#3B2820', visor: '#1E3C5A', glow: '#00E5FF'
        },
        rescue_orange: {
            suit: '#D65E2A', jacket: '#3D3530', helmet: '#FFF6E5', trim: '#E5E9F0',
            metal: '#B8C4D0', skin: '#F2C1A0', hair: '#2B303C', visor: '#2C4256', glow: '#FF9E2C'
        },
        stealth_night: {
            suit: '#28303D', jacket: '#1F242E', helmet: '#394250', trim: '#525B6B',
            metal: '#8A96A8', skin: '#EBC0A4', hair: '#232732', visor: '#163547', glow: '#00E5FF'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.navy_ace;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        packW: 0.22 * S * Math.min(1.12, buildWidth),
        packH: 0.25 * S,
        packD: 0.095 * S
    });

    const matSkin = makeMat('mat_pilot_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_pilot_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matSuit = makeMat('mat_pilot_suit', 'cloth_accent', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matJacket = makeMat('mat_pilot_jacket', 'secondary_trim', { color: pal.jacket, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHelmet = makeMat('mat_pilot_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.40, metalness: 0.06, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22 });
    const matCollar = makeMat('mat_pilot_collar', 'cloth_accent', { color: pal.trim, roughness: 0.88, metalness: 0.01 });
    const matMetal = makeMat('mat_pilot_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_pilot_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_pilot_sole', 'stone_mineral', { color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matVisor = makeMat('mat_pilot_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.35, transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pilot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matWingsDecal = makeCanvasDecal('mat_pilot_wings_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2A3A';
        ctx.beginPath();
        ctx.roundRect(12, 24, w - 24, h - 48, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sgn * 22, h * 0.42);
            ctx.lineTo(w * 0.5 + sgn * 102, h * 0.32);
            ctx.lineTo(w * 0.5 + sgn * 84, h * 0.52);
            ctx.lineTo(w * 0.5 + sgn * 22, h * 0.56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.48, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ACE-01', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 192, roughness: 0.45, metalness: 0.15 });

    const matGaugeDecal = makeCanvasDecal('mat_pilot_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.70), cy + Math.sin(a) * (r * 0.70));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.55, cy - r * 0.35);
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALT', cx, cy + r * 0.48, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.navy_ace;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pilot_suit) matByName.mat_pilot_suit.color.set(p.suit);
        if (matByName.mat_pilot_jacket) matByName.mat_pilot_jacket.color.set(p.jacket);
        if (matByName.mat_pilot_helmet) matByName.mat_pilot_helmet.color.set(p.helmet);
        if (matByName.mat_pilot_collar) matByName.mat_pilot_collar.color.set(p.trim);
        if (matByName.mat_pilot_metal) matByName.mat_pilot_metal.color.set(p.metal);
        if (matByName.mat_pilot_visor) matByName.mat_pilot_visor.color.set(p.visor);
        if (matByName.mat_pilot_glow) {
            matByName.mat_pilot_glow.color.set(g);
            setDayEmissive(matByName.mat_pilot_glow, g, 0.25);
            setNightEmissive(matByName.mat_pilot_glow, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('pilot_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 26, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('pilot_bomber_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(makeMesh('pilot_harness_belt', beltGeo, matHelmet));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const rBuckle = 0.030 * S;
    const buckleGeo = makeLatheProfile([[0, -0.012 * S], [rBuckle, -0.012 * S], [rBuckle, 0.010 * S], [rBuckle * 0.72, 0.015 * S], [0, 0.015 * S]], 16);
    const buckle = makeMesh('pilot_harness_buckle', buckleGeo, matMetal);
    buckle.rotation.x = Math.PI * 0.5;
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const buckleLed = makeMesh('pilot_buckle_led', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 10), matGlow, false);
    buckleLed.rotation.x = Math.PI * 0.5;
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.015 * S);
    trunk.torsoPivot.add(buckleLed);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.55, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.62, 0.006 * S);
    const harnessStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.016 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(makeMesh('pilot_cross_strap', harnessStrapGeo, matHelmet));
    harnessStrapGeo.dispose();

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.42, 0.016 * S);
    const radioBox = markNamedPart(makeMesh('pilot_chest_radio', makeRoundedBox(0.056 * S, 0.082 * S, 0.032 * S, 0.009 * S, 2, 2.4), matJacket));
    radioBox.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioBox.rotation.y = 0.34;
    trunk.upperTorsoHost.add(radioBox);

    const radioAnt = makeMesh('pilot_radio_antenna', makeTaperedTube([[0, 0, 0], [0.005 * S, 0.075 * S, -0.008 * S]], [0.004 * S, 0.002 * S], 6, 8), matMetal);
    radioAnt.position.set(0.016 * S, 0.036 * S, 0);
    radioBox.add(radioAnt);

    const radioLed = makeMesh('pilot_radio_led', new THREE.SphereGeometry(0.006 * S, 8, 8), matGlow, false);
    radioLed.position.set(-0.014 * S, 0.024 * S, 0.016 * S);
    radioBox.add(radioLed);

    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, -0.36, 0.008 * S);
    const rGauge = 0.026 * S;
    const gaugeGeo = makeLatheProfile([[0, -0.008 * S], [rGauge, -0.008 * S], [rGauge, 0.010 * S], [rGauge * 0.85, 0.013 * S], [0, 0.013 * S]], 16);
    const gaugeHousing = makeMesh('pilot_chest_altimeter', gaugeGeo, matMetal);
    gaugeHousing.rotation.set(Math.PI * 0.5, 0, 0.28);
    gaugeHousing.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    trunk.upperTorsoHost.add(gaugeHousing);
    gaugeGeo.dispose();
    mountSurfaceDecal('pilot_altimeter_face', gaugeHousing, matGaugeDecal, [rGauge * 1.65, rGauge * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: gaugeHousing
    });

    const collarPts = [];
    const rCollar = 0.088 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, Math.cos(a) * -0.012 * S, Math.cos(a) * rCollar * 0.92]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.028 * S, 24, 10, { closed: true });
    const collarMesh = markNamedPart(makeMesh('pilot_shearling_collar', collarGeo, matCollar));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.008 * S), 0.005 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const packZ = -(L.torsoD * 0.5 + L.packD * 0.5 + 0.010 * S);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.35), 0.10);
    const survivalPack = markNamedPart(makeMesh('pilot_survival_pack', packGeo, matHelmet));
    survivalPack.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(survivalPack);
    packGeo.dispose();

    mountSurfaceDecal('pilot_pack_wings', survivalPack, matWingsDecal, [L.packW * 0.72, L.packH * 0.42], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], parent: survivalPack
    });

    const rCan = 0.028 * S;
    const canGeo = makeLatheProfile([[0, -0.08 * S], [rCan, -0.075 * S], [rCan, 0.065 * S], [rCan * 0.55, 0.082 * S], [0, 0.085 * S]], 12);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const oxyCan = makeMesh(`pilot_oxy_can_${side}`, canGeo, matMetal);
        oxyCan.position.set(sgn * (L.packW * 0.34), -0.01 * S, -L.packD * 0.36);
        survivalPack.add(oxyCan);
    }
    canGeo.dispose();

    makeStrutBetween('pilot_oxy_manifold', [-L.packW * 0.34, 0.068 * S, -L.packD * 0.36], [L.packW * 0.34, 0.068 * S, -L.packD * 0.36], 0.009 * S, matJacket, { parent: survivalPack });

    const packBeacon = makeMesh('pilot_pack_beacon', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.016 * S, 10), matGlow, false);
    packBeacon.position.set(L.packW * 0.24, L.packH * 0.5 + 0.006 * S, 0);
    survivalPack.add(packBeacon);

    const headMesh = markNamedPart(makeMesh('pilot_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        blushGeo.scale(1.3, 0.72, 0.35);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, {
        underHelmet: headgearStyle !== 'goggles_only',
        hasAhoge: headgearStyle === 'goggles_only'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    if (headgearStyle === 'flight_helmet' || headgearStyle === 'open_visor') {
        const helmCfg = {
            style: 'combat_helm',
            expand: 0.022 * S,
            crownExpand: 0.026 * S,
            wallThick: 0.014 * S,
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 34,
            faceBotElevDeg: -26
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('pilot_flight_helmet', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const rCup = 0.052 * S;
        const cupGeo = makeLatheProfile([[0, -0.018 * S], [rCup, -0.016 * S], [rCup * 0.94, 0.014 * S], [rCup * 0.62, 0.024 * S], [0, 0.026 * S]], 14);
        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.024 * S);
            const earCup = makeMesh(`pilot_ear_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matJacket);
            earCup.rotation.z = -sgn * Math.PI * 0.5;
            earCup.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            trunk.headPivot.add(earCup);
        }
        cupGeo.dispose();

        const micBase = evalVinylHeadPoint(L.headH, 86, -12, 0.032 * S);
        const micMid = evalVinylHeadPoint(L.headH, 48, -22, 0.044 * S);
        const micTip = evalVinylHeadPoint(L.headH, 12, -26, 0.038 * S);
        const micGeo = makeTaperedTube([
            [micBase[0], L.headH * 0.46 + micBase[1], micBase[2]],
            [micMid[0], L.headH * 0.46 + micMid[1], micMid[2]],
            [micTip[0], L.headH * 0.46 + micTip[1], micTip[2]]
        ], [0.008 * S, 0.006 * S, 0.013 * S], 12, 8);
        trunk.headPivot.add(makeMesh('pilot_boom_mic', micGeo, matMetal));
        micGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 180, 74, 0.032 * S);
        const helmBeacon = makeMesh('pilot_helmet_beacon', makeRoundedBox(0.028 * S, 0.018 * S, 0.044 * S, 0.006 * S, 2, 2.2), matGlow, false);
        helmBeacon.position.set(crestPt[0], L.headH * 0.46 + crestPt[1], crestPt[2]);
        trunk.headPivot.add(helmBeacon);

        const visorPivotLocal = [0, L.headH * 0.46 + 0.02 * S, 0.01 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-58, 0] }
        });
        const visorOpenRad = headgearStyle === 'open_visor' ? -0.78 : 0;
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [visorOpenRad, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'combat_goggle',
            pivotOrigin: [0, 0.02 * S, 0.01 * S]
        });
        const visorMesh = markNamedPart(makeMesh('pilot_flight_visor', visorGeo, matVisor, false));
        visorOffset.add(visorMesh);
        visorGeo.dispose();
    } else {
        const rLens = 0.048 * S;
        const bezelGeo = makeLatheProfile([[0, -0.016 * S], [rLens, -0.016 * S], [rLens, 0.014 * S], [rLens * 0.82, 0.018 * S], [0, 0.018 * S]], 16);
        const lensGeo = new THREE.CylinderGeometry(rLens * 0.80, rLens * 0.80, 0.008 * S, 16);
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 26, 36, 0.018 * S);
            const gBezel = markNamedPart(makeMesh(`pilot_goggle_bezel_${sgn > 0 ? 'l' : 'r'}`, bezelGeo, matMetal));
            gBezel.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            gBezel.rotation.set(Math.PI * 0.34, sgn * 0.28, 0);
            trunk.headPivot.add(gBezel);

            const gLens = makeMesh(`pilot_goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matVisor, false);
            gLens.position.set(0, 0.016 * S, 0);
            gBezel.add(gLens);
        }
        bezelGeo.dispose();
        lensGeo.dispose();

        const gStrapPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -180 + (i / 12) * 360;
            const el = 34 - Math.cos((az * Math.PI) / 180) * 6;
            const p = evalVinylHeadPoint(L.headH, az, el, 0.018 * S);
            gStrapPts.push([p[0], L.headH * 0.46 + p[1], p[2]]);
        }
        const gStrapGeo = makeTaperedTube(gStrapPts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(makeMesh('pilot_goggle_strap', gStrapGeo, matJacket));
        gStrapGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`pilot_sleeve_cuff_${side}`, cuffGeo, matJacket));
        cuffGeo.dispose();

        if (side === 'l') {
            const wristUnit = makeMesh('pilot_wrist_nav', makeRoundedBox(0.036 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.2), matMetal);
            wristUnit.position.set(0.034 * S, -L.lowerArmLen * 0.62, 0.012 * S);
            wristUnit.rotation.y = 0.5;
            arm.lowerAttachFrame.add(wristUnit);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matJacket, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.12 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.13 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pilot_pauldron_${side}`, pGeo, matHelmet);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const chevron = makeMesh(`pilot_rank_bar_${side}`, makeRoundedBox(0.048 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.2), matMetal);
            chevron.position.set(sgn * (pW * 0.36), 0.036 * S, 0);
            chevron.rotation.z = -sgn * 0.35;
            pPivot.add(chevron);
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.68, yEndFrac: 0.98, clearance: 0.013 * S, flareTop: 0.005 * S, flareBot: 0.005 * S
        });
        leg.upperAttachFrame.add(makeMesh(`pilot_gsuit_pad_${side}`, kneePadGeo, matJacket));
        kneePadGeo.dispose();

        if (side === 'r') {
            const kneeboard = makeMesh('pilot_thigh_kneeboard', makeRoundedBox(0.052 * S, 0.095 * S, 0.026 * S, 0.008 * S, 2, 2.2), matHelmet);
            kneeboard.position.set(-0.058 * S, -L.upperLegLen * 0.48, 0.036 * S);
            kneeboard.rotation.y = -0.52;
            leg.upperAttachFrame.add(kneeboard);
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matJacket, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-pelvisW * 0.54, 0.02 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_pilot_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}