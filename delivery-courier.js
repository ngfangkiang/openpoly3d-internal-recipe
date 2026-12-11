// Asset: delivery_courier | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi
// Features: Articulated thermal delivery box / crossbody sling, 3 headgear variants, hi-vis night LEDs

export const meta = {
    id: 'delivery_courier',
    name: 'Delivery Courier',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'cargo_carrier'],
    sceneTags: ['character', 'courier', 'delivery', 'urban', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'express_orange', options: ['express_orange', 'metro_green', 'night_runner'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        headgearStyle: { type: 'select', group: 'structure', default: 'scooter_helmet', options: ['scooter_helmet', 'courier_cap', 'visor_helmet'] },
        hasDeliveryBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Express Rider',
            values: { colorway: 'express_orange', accentColor: '', buildWidth: 1.0, headgearStyle: 'scooter_helmet', hasDeliveryBox: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bike Sprinter',
            values: { colorway: 'metro_green', accentColor: '', buildWidth: 0.88, headgearStyle: 'courier_cap', hasDeliveryBox: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Freight',
            values: { colorway: 'express_orange', accentColor: '', buildWidth: 1.16, headgearStyle: 'visor_helmet', hasDeliveryBox: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Shift',
            values: { colorway: 'night_runner', accentColor: '#00E5FF', buildWidth: 1.04, headgearStyle: 'scooter_helmet', hasDeliveryBox: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Metro Cap',
            values: { colorway: 'metro_green', accentColor: '#FF9E2C', buildWidth: 0.96, headgearStyle: 'courier_cap', hasDeliveryBox: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['electric_delivery_scooter', 'insulated_cargo_crate', 'handheld_parcel_scanner', 'urban_parcel_locker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['express_orange', 'metro_green', 'night_runner'], 'express_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const headgearStyle = pick(options.headgearStyle, ['scooter_helmet', 'courier_cap', 'visor_helmet'], 'scooter_helmet');
    const hasDeliveryBox = options.hasDeliveryBox !== undefined ? Boolean(options.hasDeliveryBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, headgearStyle, hasDeliveryBox, nightMode, scale: S });

    const PALETTES = {
        express_orange: {
            jacket: '#E66A2C', pants: '#2E3542', trim: '#3A414A', metal: '#B8C4D0',
            skin: '#F4C6A8', hair: '#2B2624', helmet: '#FFF6E5', box: '#E66A2C',
            hiVis: '#F5C438', led: '#FF9E2C', eye: '#3B7DD8'
        },
        metro_green: {
            jacket: '#2FA36B', pants: '#2A323D', trim: '#363D47', metal: '#C4CED8',
            skin: '#F2C1A0', hair: '#262A34', helmet: '#EEF5FB', box: '#2FA36B',
            hiVis: '#DCE84A', led: '#39E58C', eye: '#2E8B57'
        },
        night_runner: {
            jacket: '#2E3B52', pants: '#1E242E', trim: '#2D333D', metal: '#9AA6B5',
            skin: '#EBC0A3', hair: '#232732', helmet: '#252D3D', box: '#252D3D',
            hiVis: '#8FD3F4', led: '#00E5FF', eye: '#00B8D4'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.express_orange;
    const ledHex = resolveHex(accentColor, pal.led);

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
        boxW: 0.38 * S,
        boxH: 0.42 * S,
        boxD: 0.30 * S,
        boxCenterY: 0.25 * S,
        boxBackZ: -(0.12 * S + 0.15 * S + 0.03 * S)
    });

    const matSkin = makeMat('mat_courier_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_courier_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matJacket = makeMat('mat_courier_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_courier_pants', 'primary_surface', { color: pal.pants, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_courier_trim', 'secondary_trim', { color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_courier_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_courier_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matHelmet = makeMat('mat_courier_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.34, metalness: 0.08, clearcoat: 0.35, clearcoatRoughness: 0.22 });
    const matBox = makeMat('mat_courier_box', 'primary_surface', { color: pal.box, roughness: 0.54, metalness: 0.04, microKind: 'cloth_fold' });
    const matHiVis = makeMat('mat_courier_hivis', 'secondary_trim', { color: pal.hiVis, roughness: 0.42, metalness: 0.12 });
    const matVisor = makeMat('mat_courier_visor', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.20,
        transparent: true, opacity: 0.66, depthWrite: false
    });
    const matLed = makeMat('mat_courier_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.10,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const chestBadgeDecal = makeCanvasDecal('decal_courier_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252D3D';
        ctx.beginPath();
        ctx.roundRect(12, 32, w - 24, h - 64, 24);
        ctx.fill();
        ctx.strokeStyle = pal.hiVis;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.hiVis;
        ctx.beginPath();
        ctx.moveTo(46, h * 0.50);
        ctx.lineTo(86, h * 0.28);
        ctx.lineTo(78, h * 0.46);
        ctx.lineTo(106, h * 0.46);
        ctx.lineTo(66, h * 0.72);
        ctx.lineTo(74, h * 0.54);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXP', 118, h * 0.52, w - 144);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

    const boxLogoDecal = makeCanvasDecal('decal_delivery_box_logo', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(16, 16, w - 32, h - 32, 28);
        ctx.fill();
        ctx.strokeStyle = '#252D3D';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.jacket;
        ctx.beginPath();
        ctx.moveTo(w * 0.24, h * 0.40);
        ctx.lineTo(w * 0.62, h * 0.40);
        ctx.lineTo(w * 0.62, h * 0.26);
        ctx.lineTo(w * 0.80, h * 0.48);
        ctx.lineTo(w * 0.62, h * 0.70);
        ctx.lineTo(w * 0.62, h * 0.56);
        ctx.lineTo(w * 0.24, h * 0.56);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#252D3D';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EXPRESS', w * 0.50, h * 0.80, w - 56);
    }, { width: 256, height: 256, roughness: 0.40, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.express_orange;
        const g = rHex(applied.accentColor, p.led);
        if (matByName.mat_courier_jacket) matByName.mat_courier_jacket.color.set(p.jacket);
        if (matByName.mat_courier_pants) matByName.mat_courier_pants.color.set(p.pants);
        if (matByName.mat_courier_trim) matByName.mat_courier_trim.color.set(p.trim);
        if (matByName.mat_courier_metal) matByName.mat_courier_metal.color.set(p.metal);
        if (matByName.mat_courier_helmet) matByName.mat_courier_helmet.color.set(p.helmet);
        if (matByName.mat_courier_box) matByName.mat_courier_box.color.set(p.box);
        if (matByName.mat_courier_hivis) matByName.mat_courier_hivis.color.set(p.hiVis);
        if (matByName.mat_courier_led) {
            matByName.mat_courier_led.color.set(g);
            setDayEmissive(matByName.mat_courier_led, g, 0.22);
            setNightEmissive(matByName.mat_courier_led, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('courier_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.020 * S, openFrontDeg: 14, lapelFlare: 0.008 * S
    });
    const jacketMesh = markNamedPart(makeMesh('courier_jacket', jacketGeo, matJacket));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    const zipPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.50, 0, 0.002 * S);
    const zipStripGeo = makeRoundedBox(0.018 * S, L.torsoH * 0.74, 0.014 * S, 0.004 * S, 2, 2.4);
    const zipStrip = makeMesh('jacket_zip_strip', zipStripGeo, matTrim);
    zipStrip.position.set(0, L.torsoH * 0.50, zipPos[2] - 0.004 * S);
    trunk.torsoPivot.add(zipStrip);
    zipStripGeo.dispose();

    const zipPullPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, 0, 0.006 * S);
    const zipPullGeo = makeRoundedBox(0.014 * S, 0.026 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const zipPull = makeMesh('jacket_zip_pull', zipPullGeo, matMetal, false);
    zipPull.position.set(0, zipPullPos[1], zipPullPos[2]);
    trunk.torsoPivot.add(zipPull);
    zipPullGeo.dispose();

    const hiVisBandGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.65, {
        isTrimBand: true, thickness: 0.010 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_hivis_band', hiVisBandGeo, matHiVis)));
    hiVisBandGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.13 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('courier_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.003 * S);
    const buckleGeo = makeRoundedBox(0.056 * S, 0.046 * S, 0.020 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('courier_belt_buckle', buckleGeo, matMetal, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Hero Asymmetry #1: Left hip utility pouch + Right hip scanner holster
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, Math.PI * 0.52, 0.012 * S);
    const pouchGeo = makeRoundedBox(0.064 * S, 0.105 * S, 0.092 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('hip_pouch_l', pouchGeo, matTrim));
    pouchMesh.position.set(pouchPos[0] + 0.018 * S, pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.098 * S, 0.010 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matHiVis);
    pouchFlap.position.set(pouchPos[0] + 0.022 * S, pouchPos[1] + 0.038 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchFlap);
    pouchFlapGeo.dispose();

    const holsterPos = torsoSpec.evalOuterSurfaceAt(0.06 * S, -Math.PI * 0.50, 0.012 * S);
    const holsterGeo = makeRoundedBox(0.056 * S, 0.115 * S, 0.072 * S, 0.014 * S, 2, 2.4);
    const holsterMesh = markNamedPart(makeMesh('scanner_holster_r', holsterGeo, matTrim));
    holsterMesh.position.set(holsterPos[0] - 0.016 * S, holsterPos[1], holsterPos[2]);
    trunk.torsoPivot.add(holsterMesh);
    holsterGeo.dispose();

    const scannerTopGeo = makeRoundedBox(0.042 * S, 0.048 * S, 0.052 * S, 0.010 * S, 2, 2.4);
    const scannerTop = makeMesh('scanner_grip_r', scannerTopGeo, matLed, false);
    scannerTop.position.set(holsterPos[0] - 0.018 * S, holsterPos[1] + 0.062 * S, holsterPos[2] + 0.008 * S);
    trunk.torsoPivot.add(scannerTop);
    scannerTopGeo.dispose();

    // Hero Asymmetry #2: Chest badge on right + clip-on radio on left chest
    mountSurfaceDecal('decal_chest_exp', jacketMesh, chestBadgeDecal, [0.088 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.005, offsetUV: [-0.058 * S, 0.125 * S], conformToSurface: 'auto'
    });

    const radioPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.78, 0.42, 0.010 * S);
    const radioGeo = makeRoundedBox(0.044 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const radioMesh = markNamedPart(makeMesh('chest_radio_l', radioGeo, matTrim));
    radioMesh.position.set(radioPos[0], trunk.toUpperTorsoY(radioPos[1]), radioPos[2]);
    radioMesh.rotation.y = 0.34;
    trunk.upperTorsoHost.add(radioMesh);
    radioGeo.dispose();

    const radioAntGeo = new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.068 * S, 6);
    const radioAnt = makeMesh('chest_radio_antenna', radioAntGeo, matMetal, false);
    radioAnt.position.set(radioPos[0] + 0.012 * S, trunk.toUpperTorsoY(radioPos[1] + 0.056 * S), radioPos[2] - 0.004 * S);
    trunk.upperTorsoHost.add(radioAnt);
    radioAntGeo.dispose();

    const radioLedGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    const radioLed = makeMesh('chest_radio_led', radioLedGeo, matLed, false);
    radioLed.position.set(radioPos[0] + 0.004 * S, trunk.toUpperTorsoY(radioPos[1] + 0.018 * S), radioPos[2] + 0.014 * S);
    trunk.upperTorsoHost.add(radioLed);
    radioLedGeo.dispose();

    // Neck & Sculpted Jacket Collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.092 * S, 0], [0.098 * S, 0.024 * S], [0.088 * S, 0.056 * S], [0.072 * S, 0.062 * S], [0, 0.062 * S]
    ], 16, [1.08, 1.0, 1.02]);
    const collarMesh = markNamedPart(makeMesh('jacket_collar', collarGeo, matJacket));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.004 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes, Blush & Facial Morphs
    const headMesh = markNamedPart(makeMesh('courier_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.eye, highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.044 * L.headH, 0.022 * L.headH, 0.012 * L.headH, 0.006 * L.headH, 2, 2.5);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * L.headH
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: roleProfile.noseStyle,
        mouthStyle: 'sculpted_cavity'
    });

    // Headgear Variants
    if (headgearStyle === 'scooter_helmet') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'open_face', faceOpenHalfWDeg: 60, faceTopElevDeg: 32, faceBotElevDeg: -34,
            expand: 1.12, crownExpand: 1.14, wallThick: 0.018 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('scooter_helmet_shell', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const stripeGeo = makeTaperedTube([
            [0, L.headH * 0.80, 0.16 * S],
            [0, L.headH * 0.99, 0.02 * S],
            [0, L.headH * 0.84, -0.19 * S],
            [0, L.headH * 0.56, -0.23 * S]
        ], [0.014 * S, 0.018 * S, 0.018 * S, 0.014 * S], 14, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] });
        trunk.headPivot.add(makeMesh('helmet_racing_stripe', stripeGeo, matJacket));
        stripeGeo.dispose();

        const visorPivotOrigin = [0, 0.04 * L.headH, 0.02 * L.headH];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOrigin[0], L.headH * 0.46 + visorPivotOrigin[1], visorPivotOrigin[2]
        ], { role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] } });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.30, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'riot_shield', pivotOrigin: visorPivotOrigin });
        visorOffset.add(markNamedPart(makeMesh('helmet_visor_glass', visorGeo, matVisor, false)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const studGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 10);
            const stud = makeMesh(`visor_hinge_cap_${sgn > 0 ? 'l' : 'r'}`, studGeo, matMetal, false);
            stud.rotation.z = Math.PI * 0.5;
            stud.position.set(sgn * (L.headRx * 1.13), L.headH * 0.50, 0.02 * L.headH);
            trunk.headPivot.add(stud);
            studGeo.dispose();
        }

        const rearLedGeo = makeRoundedBox(0.072 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const rearLed = makeMesh('helmet_rear_beacon', rearLedGeo, matLed, false);
        rearLed.position.set(0, L.headH * 0.44, -(L.headRz * 1.15));
        trunk.headPivot.add(rearLed);
        rearLedGeo.dispose();
    } else if (headgearStyle === 'visor_helmet') {
        const helmCfg = {
            style: 'combat_helm', chinGuard: true, faceOpenHalfWDeg: 56, faceTopElevDeg: 30, faceBotElevDeg: -22,
            expand: 1.14, crownExpand: 1.16, wallThick: 0.020 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
        const helmMesh = markNamedPart(makeMesh('full_helmet_shell', helmGeo, matHelmet));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
        const visorMesh = markNamedPart(makeMesh('tactical_helmet_visor', visorGeo, matVisor, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const commPodGeo = makeRoundedBox(0.032 * S, 0.066 * S, 0.088 * S, 0.010 * S, 2, 2.4);
        const commPod = makeMesh('helmet_comm_pod_l', commPodGeo, matTrim);
        commPod.position.set(L.headRx * 1.15, L.headH * 0.42, -0.01 * S);
        trunk.headPivot.add(commPod);
        commPodGeo.dispose();

        const commLedGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.044 * S, 0.003 * S, 2, 2.4);
        const commLed = makeMesh('helmet_comm_led_l', commLedGeo, matLed, false);
        commLed.position.set(L.headRx * 1.22, L.headH * 0.42, -0.01 * S);
        trunk.headPivot.add(commLed);
        commLedGeo.dispose();

        const rearLedGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const rearLed = makeMesh('helmet_rear_beacon', rearLedGeo, matLed, false);
        rearLed.position.set(0, L.headH * 0.42, -(L.headRz * 1.18));
        trunk.headPivot.add(rearLed);
        rearLedGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const capCfg = {
            style: 'dome_helm', faceOpenHalfWDeg: 66, faceTopElevDeg: 28, faceBotElevDeg: -42,
            bottomCutRatio: 0.14, expand: 1.07, crownExpand: 1.09, wallThick: 0.012 * S
        };
        const capGeo = makeHelmetShell(L.headH, capCfg);
        const capMesh = markNamedPart(makeMesh('courier_cap_crown', capGeo, matJacket));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const brimGeo = makeCurvedPatch(0.24 * S, 0.15 * S, 0.014 * S, 2.4 / (0.24 * S), 0.6 / (0.15 * S), { oval: 0.85 });
        const brimMesh = markNamedPart(makeMesh('courier_cap_brim', brimGeo, matTrim));
        brimMesh.rotation.set(Math.PI * 0.56, 0, 0);
        brimMesh.position.set(0, L.headH * 0.72, L.headRz * 1.12);
        trunk.headPivot.add(brimMesh);
        brimGeo.dispose();

        const rCapBtn = 0.016 * S;
        const capBtnGeo = new THREE.SphereGeometry(rCapBtn, 10, 8);
        const capBtn = makeMesh('courier_cap_button', capBtnGeo, matHiVis, false);
        capBtn.position.set(0, L.headH * 1.01, 0);
        trunk.headPivot.add(capBtn);
        capBtnGeo.dispose();
    }

    // Skinned Arms, Cuffs, Mitten Hands & Left Wrist Delivery Tracker
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.52, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matTrim));
        cuffGeo.dispose();

        if (side === 'l') {
            const watchGeo = makeRoundedBox(0.044 * S, 0.046 * S, 0.022 * S, 0.008 * S, 2, 2.4);
            const watchMesh = markNamedPart(makeMesh('wrist_tracker_l', watchGeo, matTrim));
            watchMesh.position.set(0.036 * S, -L.lowerArmLen * 0.72, 0.012 * S);
            watchMesh.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(watchMesh);
            watchGeo.dispose();

            const watchScreenGeo = makeRoundedBox(0.030 * S, 0.032 * S, 0.006 * S, 0.003 * S, 2, 2.4);
            const watchScreen = makeMesh('wrist_tracker_screen_l', watchScreenGeo, matLed, false);
            watchScreen.position.set(0.045 * S, -L.lowerArmLen * 0.72, 0.014 * S);
            watchScreen.rotation.y = Math.PI * 0.42;
            arm.lowerAttachFrame.add(watchScreen);
            watchScreenGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['tool', 'weapon_melee', 'weapon_ranged'] : ['tool', 'shield', 'weapon_melee'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Skinned Legs, Knee Guards & Chunky Urban Sneakers
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePadGeo = makeCurvedPatch(0.088 * S, 0.092 * S, 0.016 * S, 3.2 / (0.088 * S), 1.6 / (0.092 * S), { oval: 0.78 });
        const kneePad = makeMesh(`knee_pad_${side}`, kneePadGeo, matTrim);
        kneePad.position.set(0, -0.025 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneePadGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matTrim, sole: matHelmet, hardware: matHiVis
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: false });
    }

    // Back Focal Anchor: Insulated Thermal Delivery Box OR Crossbody Sling Satchel
    if (hasDeliveryBox) {
        const boxHostY = trunk.toUpperTorsoY(L.boxCenterY);

        for (const sgn of [-1, 1]) {
            const strapGeo = makeTorsoConformedStrap(
                torsoSpec,
                [sgn * 0.105 * S, L.torsoH * 0.90, -0.08 * S],
                [sgn * 0.115 * S, 0.12 * S, -0.09 * S],
                { mode: 'over_shoulder', clearance: 0.018 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false }
            );
            const strapMesh = makeMesh(`pack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
            trunk.torsoPivot.add(strapMesh);
            strapGeo.dispose();
        }

        const chestBucklePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.016 * S);
        const sternumStrapGeo = makeRoundedBox(0.22 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4);
        const sternumStrap = makeMesh('pack_sternum_strap', sternumStrapGeo, matTrim);
        sternumStrap.position.set(0, trunk.toUpperTorsoY(chestBucklePos[1]), chestBucklePos[2]);
        trunk.upperTorsoHost.add(sternumStrap);
        sternumStrapGeo.dispose();

        const cushionGeo = makeRoundedBox(L.boxW * 0.78, L.boxH * 0.76, 0.050 * S, 0.018 * S, 2, 2.4);
        const cushionMesh = makeMesh('delivery_box_cushion', cushionGeo, matTrim);
        cushionMesh.position.set(0, boxHostY, L.boxBackZ + L.boxD * 0.5 + 0.012 * S);
        trunk.upperTorsoHost.add(cushionMesh);
        cushionGeo.dispose();

        const boxBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.036 * S, 2, 2.4), 0.10);
        const boxBody = markNamedPart(makeMesh('delivery_box_body', boxBodyGeo, matBox));
        boxBody.position.set(0, boxHostY, L.boxBackZ);
        trunk.upperTorsoHost.add(boxBody);
        boxBodyGeo.dispose();

        mountSurfaceDecal('decal_delivery_box_back', boxBody, boxLogoDecal, [L.boxW * 0.64, L.boxW * 0.64], {
            face: '-z', surfaceOffset: 0.005, offsetUV: [0, 0.02 * S]
        });

        // Corner bumper guards on bottom of thermal box
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bumperGeo = makeRoundedBox(0.062 * S, 0.056 * S, 0.062 * S, 0.014 * S, 2, 2.4);
                const bumper = makeMesh(`box_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
                bumper.position.set(
                    sx * (L.boxW * 0.5 - 0.020 * S),
                    boxHostY - L.boxH * 0.5 + 0.022 * S,
                    L.boxBackZ + sz * (L.boxD * 0.5 - 0.020 * S)
                );
                trunk.upperTorsoHost.add(bumper);
                bumperGeo.dispose();
            }
        }

        // Rear hi-vis safety LED bar
        const rearBarFrameGeo = makeRoundedBox(L.boxW * 0.72, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const rearBarFrame = makeMesh('box_led_frame', rearBarFrameGeo, matTrim);
        rearBarFrame.position.set(0, boxHostY - L.boxH * 0.34, L.boxBackZ - L.boxD * 0.5 - 0.006 * S);
        trunk.upperTorsoHost.add(rearBarFrame);
        rearBarFrameGeo.dispose();

        const rearBarLedGeo = makeRoundedBox(L.boxW * 0.64, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const rearBarLed = markNamedPart(makeMesh('box_rear_safety_led', rearBarLedGeo, matLed, false));
        rearBarLed.position.set(0, boxHostY - L.boxH * 0.34, L.boxBackZ - L.boxD * 0.5 - 0.014 * S);
        trunk.upperTorsoHost.add(rearBarLed);
        rearBarLedGeo.dispose();

        // Side drink pocket & thermos on right side of box
        const pocketGeo = makeRoundedBox(0.068 * S, 0.135 * S, 0.115 * S, 0.016 * S, 2, 2.4);
        const pocketMesh = makeMesh('box_side_pocket_r', pocketGeo, matTrim);
        pocketMesh.position.set(-(L.boxW * 0.5 + 0.024 * S), boxHostY - 0.06 * S, L.boxBackZ);
        trunk.upperTorsoHost.add(pocketMesh);
        pocketGeo.dispose();

        const rBottle = 0.032 * S;
        const thermosGeo = makeLatheProfile([
            [0, 0], [rBottle, 0], [rBottle, 0.13 * S], [rBottle * 0.72, 0.15 * S], [rBottle * 0.72, 0.18 * S], [0, 0.18 * S]
        ], 12);
        const thermosMesh = markNamedPart(makeMesh('box_side_thermos', thermosGeo, matMetal));
        thermosMesh.position.set(-(L.boxW * 0.5 + 0.028 * S), boxHostY - 0.09 * S, L.boxBackZ);
        trunk.upperTorsoHost.add(thermosMesh);
        thermosGeo.dispose();

        // Hinged Thermal Box Lid
        const packLidPivot = mountPivotAtLocal('pack_lid_pivot', trunk.upperTorsoHost, [
            0, boxHostY + L.boxH * 0.5 - 0.01 * S, L.boxBackZ + L.boxD * 0.5 - 0.01 * S
        ], { role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] } });
        const lidOffset = makeOffsetGroup(packLidPivot, 'pack_lid_offset', { rot: [0, 0, 0] });

        const lidGeo = makeRoundedBox(L.boxW + 0.024 * S, 0.062 * S, L.boxD + 0.024 * S, 0.018 * S, 2, 2.4);
        const lidMesh = markNamedPart(makeMesh('delivery_box_lid', lidGeo, matTrim));
        lidMesh.position.set(0, 0.028 * S, -L.boxD * 0.5 + 0.01 * S);
        lidOffset.add(lidMesh);
        lidGeo.dispose();

        const lidTrimGeo = makeRoundedBox(L.boxW * 0.84, 0.018 * S, L.boxD * 0.76, 0.008 * S, 2, 2.4);
        const lidTrim = makeMesh('delivery_box_lid_inlay', lidTrimGeo, matHiVis);
        lidTrim.position.set(0, 0.058 * S, -L.boxD * 0.5 + 0.01 * S);
        lidOffset.add(lidTrim);
        lidTrimGeo.dispose();

        const handleGeo = makeTaperedTube([
            [-0.08 * S, 0.058 * S, -L.boxD * 0.5 + 0.01 * S],
            [-0.06 * S, 0.105 * S, -L.boxD * 0.5 + 0.01 * S],
            [0.06 * S, 0.105 * S, -L.boxD * 0.5 + 0.01 * S],
            [0.08 * S, 0.058 * S, -L.boxD * 0.5 + 0.01 * S]
        ], 0.012 * S, 12, 8);
        lidOffset.add(makeMesh('delivery_box_handle', handleGeo, matTrim));
        handleGeo.dispose();

        addSocket('top_stack', lidOffset, [0, 0.072 * S, -L.boxD * 0.5 + 0.01 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });

        addCollider({
            name: 'col_delivery_box',
            type: 'box',
            parentNode: trunk.upperTorsoHost,
            center: [0, boxHostY + 0.02 * S, L.boxBackZ],
            halfExtents: [L.boxW * 0.52, (L.boxH + 0.06 * S) * 0.5, L.boxD * 0.52],
            layer: 'character'
        });
    } else {
        const slingGeo = makeTorsoConformedStrap(
            torsoSpec,
            [0.10 * S, L.torsoH * 0.90, 0.04 * S],
            [-0.14 * S, 0.12 * S, -0.06 * S],
            { mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.048 * S, strapThick: 0.012 * S, inBackMountSpace: false }
        );
        trunk.torsoPivot.add(markNamedPart(makeMesh('courier_sling_strap', slingGeo, matTrim)));
        slingGeo.dispose();

        const satchelGeo = makeRoundedBox(0.24 * S, 0.18 * S, 0.10 * S, 0.024 * S, 2, 2.4);
        const satchelMesh = markNamedPart(makeMesh('courier_satchel_back', satchelGeo, matBox));
        satchelMesh.position.set(-0.04 * S, trunk.toUpperTorsoY(0.18 * S), -(L.torsoD * 0.5 + 0.058 * S));
        satchelMesh.rotation.z = -0.18;
        trunk.upperTorsoHost.add(satchelMesh);
        satchelGeo.dispose();

        const satchelFlapGeo = makeRoundedBox(0.25 * S, 0.068 * S, 0.11 * S, 0.016 * S, 2, 2.4);
        const satchelFlap = makeMesh('courier_satchel_flap', satchelFlapGeo, matTrim);
        satchelFlap.position.set(-0.05 * S, trunk.toUpperTorsoY(0.24 * S), -(L.torsoD * 0.5 + 0.062 * S));
        satchelFlap.rotation.z = -0.18;
        trunk.upperTorsoHost.add(satchelFlap);
        satchelFlapGeo.dispose();

        const satchelLedGeo = makeRoundedBox(0.14 * S, 0.020 * S, 0.010 * S, 0.004 * S, 2, 2.4);
        const satchelLed = makeMesh('satchel_safety_led', satchelLedGeo, matLed, false);
        satchelLed.position.set(-0.04 * S, trunk.toUpperTorsoY(0.13 * S), -(L.torsoD * 0.5 + 0.112 * S));
        satchelLed.rotation.z = -0.18;
        trunk.upperTorsoHost.add(satchelLed);
        satchelLedGeo.dispose();
    }

    // Standard & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier: 1, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.58, 0.08 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-L.torsoW * 0.58, 0.08 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['tool', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_courier_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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