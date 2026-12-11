// Asset: eva_astronaut | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi EVA Space Astronaut with Conformal Dome Helmet, Hinged Visor, DCM Telemetry Chest Pack & PLSS Thruster Backpack
export const meta = {
    id: 'eva_astronaut',
    name: 'EVA Space Astronaut',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'hinged_visor'],
    sceneTags: ['character', 'astronaut', 'scifi', 'space', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_white', options: ['lunar_white', 'mars_orange', 'orbital_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.22, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'eva_sealed', options: ['eva_sealed', 'visor_raised', 'open_collar'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lunar EVA', values: { colorway: 'lunar_white', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'eva_sealed', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Crew', values: { colorway: 'lunar_white', accentColor: '', buildWidth: 0.92, pauldronsTier: 1, headgearStyle: 'open_collar', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Mars EVA', values: { colorway: 'mars_orange', accentColor: '', buildWidth: 1.22, pauldronsTier: 3, headgearStyle: 'eva_sealed', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Orbital Night', values: { colorway: 'orbital_navy', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 3, headgearStyle: 'visor_raised', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Recon Visor-Up', values: { colorway: 'mars_orange', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'visor_raised', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_mining_tool', 'lunar_rover_buggy', 'orbital_supply_crate', 'mars_habitat_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_white', 'mars_orange', 'orbital_navy'], 'lunar_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.92, 1.22, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['eva_sealed', 'visor_raised', 'open_collar'], 'eva_sealed');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        lunar_white: {
            suit: '#EEF3F8', trim: '#3A4352', stripe: '#D94B38', metal: '#B8C4D0',
            visor: '#E2A93B', skin: '#F4C6A8', hair: '#3B2820', core: '#00E5FF', bootSole: '#2B313B'
        },
        mars_orange: {
            suit: '#E26A2C', trim: '#383E4A', stripe: '#F4E8D4', metal: '#C4CCD4',
            visor: '#D4A24C', skin: '#F2C1A0', hair: '#2A2D36', core: '#FF9E2C', bootSole: '#2A2E35'
        },
        orbital_navy: {
            suit: '#2E4366', trim: '#222A38', stripe: '#E8B84A', metal: '#9AA8BA',
            visor: '#56C8E8', skin: '#F0C2A4', hair: '#252934', core: '#00E5FF', bootSole: '#1E232B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.lunar_white;
    const coreHex = resolveHex(accentColor, pal.core);
    const hasHelmet = headgearStyle !== 'open_collar';

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        plssW: (0.28 + pauldronsTier * 0.025) * S,
        plssH: (0.34 + pauldronsTier * 0.02) * S,
        plssD: (0.14 + pauldronsTier * 0.015) * S
    });

    const matSuit = makeMat('mat_eva_suit', 'primary_surface', {
        color: pal.suit, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_eva_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_eva_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_eva_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.35
    });
    const matSole = makeMat('mat_eva_sole', 'secondary_trim', {
        color: pal.bootSole, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matVisor = makeMat('mat_eva_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.72,
        transparent: true, opacity: headgearStyle === 'eva_sealed' ? 0.86 : 0.62,
        depthWrite: false, side: THREE.FrontSide
    });
    const matSkin = makeMat('mat_char_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_char_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.52, metalness: 0.0, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matCore = makeMat('mat_eva_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPortRed = makeMat('mat_port_red', 'cloth_accent', { color: '#D94238', roughness: 0.32, metalness: 0.35 });
    const matPortBlue = makeMat('mat_port_blue', 'cloth_accent', { color: '#2F76D6', roughness: 0.32, metalness: 0.35 });

    const matDcmDecal = makeCanvasDecal('mat_dcm_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 42px monospace';
        ctx.fillText('O2  98%', 28, 72, w - 56);
        ctx.fillStyle = '#56E39F';
        ctx.fillRect(28, 92, w - 90, 22);
        ctx.fillStyle = '#24364B';
        ctx.fillRect(w - 62, 92, 34, 22);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(28, 175);
        ctx.lineTo(95, 175);
        ctx.lineTo(120, 138);
        ctx.lineTo(148, 205);
        ctx.lineTo(175, 165);
        ctx.lineTo(w - 28, 165);
        ctx.stroke();
        ctx.fillStyle = '#DCE8F5';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('EVA-01 NOMINAL', 28, 232, w - 56);
    }, {
        width: 320, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matPlssDecal = makeCanvasDecal('mat_plss_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2733';
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(12, 12, w - 24, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('PLSS-07', 26, 50, w - 52);
        ctx.fillStyle = '#FFCC33';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(22 + i * 38, h - 54, 20, 28);
        }
        ctx.fillStyle = '#C8D6E5';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('O2 / RCS PRESS', 24, 118, w - 48);
        ctx.fillText('MAX 4.3 PSI', 24, 158, w - 48);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_eva_suit) matByName.mat_eva_suit.color.set(p.suit);
        if (matByName.mat_eva_trim) matByName.mat_eva_trim.color.set(p.trim);
        if (matByName.mat_eva_stripe) matByName.mat_eva_stripe.color.set(p.stripe);
        if (matByName.mat_eva_metal) matByName.mat_eva_metal.color.set(p.metal);
        if (matByName.mat_eva_sole) matByName.mat_eva_sole.color.set(p.bootSole);
        if (matByName.mat_eva_visor) matByName.mat_eva_visor.color.set(p.visor);
        if (matByName.mat_eva_core) {
            matByName.mat_eva_core.color.set(c);
            setDayEmissive(matByName.mat_eva_core, c, 0.30);
            setNightEmissive(matByName.mat_eva_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Waist Bearing
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTrim));
    trunk.torsoPivot.add(torsoMesh);

    const suitShellGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.018 * S, hemFlare: 0.014 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('eva_suit_jacket', suitShellGeo, matSuit)));
    suitShellGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestHarness = markNamedPart(makeMesh('eva_chest_harness', harnessGeo, matSuit));
    chestHarness.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestHarness);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('eva_waist_belt', beltGeo, matTrim));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('eva_belt_buckle', buckleGeo, matMetal);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    // Hero Asymmetry 1: Left Hip Sample Pouch + Right Tether Carabiner
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.44, 0.004 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.092 * S, 0.088 * S, 0.014 * S, 2, 2.3);
    const pouch = markNamedPart(makeMesh('eva_hip_pouch_l', pouchGeo, matStripe));
    pouch.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] - 0.01 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouch);
    pouchGeo.dispose();

    const pouchLatch = makeMesh('eva_pouch_clasp', makeRoundedBox(0.016 * S, 0.024 * S, 0.032 * S, 0.004 * S, 2, 2.4), matMetal);
    pouchLatch.position.set(pouch.position.x + 0.024 * S, pouch.position.y + 0.018 * S, pouch.position.z);
    trunk.torsoPivot.add(pouchLatch);

    const carabinerPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.45, 0.008 * S);
    const carabinerGeo = makeTaperedTube([
        [0, 0.022 * S, -0.016 * S], [0, 0.022 * S, 0.016 * S], [0, -0.022 * S, 0.016 * S], [0, -0.022 * S, -0.016 * S]
    ], 0.006 * S, 16, 8, { closed: true });
    const carabiner = makeMesh('eva_tether_carabiner_r', carabinerGeo, matMetal);
    carabiner.position.set(carabinerPos[0] - 0.012 * S, carabinerPos[1] - 0.012 * S, carabinerPos[2]);
    trunk.torsoPivot.add(carabiner);
    carabinerGeo.dispose();

    // Hero Asymmetry 2: Diagonal Chest Safety Tether Strap
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, Math.PI * 0.28, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.34, 0.006 * S);
    const diagStrapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.028 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const diagStrap = makeMesh('eva_diagonal_strap', diagStrapGeo, matStripe);
    trunk.torsoPivot.add(diagStrap);
    diagStrapGeo.dispose();

    // Front Display & Control Module (DCM) + Core Pivot
    const dcmChestFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.002 * S);
    const dcmW = 0.165 * S;
    const dcmH = 0.145 * S;
    const dcmD = 0.068 * S;
    const dcmGeo = makeRecessedPanel(dcmW, dcmH, dcmD, 0.016 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
    const dcmBox = markNamedPart(makeMesh('eva_dcm_module', dcmGeo, matSuit));
    dcmBox.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), dcmChestFront[2] + dcmD * 0.32);
    trunk.upperTorsoHost.add(dcmBox);
    dcmGeo.dispose();

    mountSurfaceDecal('dcm_telemetry_screen', dcmBox, matDcmDecal, [dcmW * 0.74, dcmH * 0.52], {
        face: '+z', insideRecess: true, recessDepth: 0.012 * S, offsetUV: [0, 0.016 * S], surfaceOffset: 0.004 * S
    });

    for (let i = 0; i < 3; i++) {
        const btnX = (-0.044 + i * 0.044) * S;
        const btnMat = i === 1 ? matStripe : matMetal;
        const btn = makeMesh(`dcm_toggle_${i + 1}`, makeRoundedBox(0.022 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.4), btnMat);
        btn.position.set(btnX, dcmBox.position.y - dcmH * 0.30, dcmBox.position.z + dcmD * 0.48);
        trunk.upperTorsoHost.add(btn);
    }

    const rPort = 0.014 * S;
    const portProfile = [[0, 0], [rPort, 0], [rPort, 0.016 * S], [rPort * 0.72, 0.024 * S], [0, 0.024 * S]];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const portGeo = makeLatheProfile(portProfile, 12);
        const portMesh = makeMesh(`dcm_umbilical_${sgn > 0 ? 'l' : 'r'}`, portGeo, idx === 0 ? matPortRed : matPortBlue);
        portMesh.rotation.x = Math.PI * 0.5;
        portMesh.position.set(sgn * (dcmW * 0.32), dcmBox.position.y - dcmH * 0.48, dcmBox.position.z + dcmD * 0.16);
        trunk.upperTorsoHost.add(portMesh);
        portGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        dcmW * 0.36, dcmBox.position.y + dcmH * 0.32, dcmBox.position.z + dcmD * 0.46
    ], { role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] } });
    const coreBeacon = markNamedPart(makeMesh('chest_core_beacon', makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.007 * S, 2, 2.4), matCore, false));
    corePivot.add(coreBeacon);

    // Neck Column & EVA Helmet Disconnect Collar Ring
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rNeckInner = 0.066 * S;
    const rNeckOuter = 0.128 * S;
    const neckRingGeo = makeLatheProfile([
        [0, 0], [rNeckOuter * 0.94, 0], [rNeckOuter, 0.014 * S], [rNeckOuter * 0.96, 0.036 * S],
        [rNeckInner * 1.15, 0.042 * S], [0, 0.042 * S]
    ], 24);
    const neckRing = markNamedPart(makeMesh('eva_neck_ring', neckRingGeo, matMetal));
    neckRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckRing);
    neckRingGeo.dispose();

    // Head, Face, Eyes, Blush & 6-Channel Morphs
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: '#3A7BD5', highlightStyle: 'anime_dual', showLash: true, showEyelid: true,
            eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = makeRoundedBox(0.055 * L.headH, 0.026 * L.headH, 0.008 * L.headH, 0.010 * L.headH, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'sculpted_cavity'
    });

    // Headgear Styles: Sealed EVA Helmet, Hinged Raised Visor, or Open Collar with Hair & Comms Headset
    if (hasHelmet) {
        if (headgearStyle === 'visor_raised') {
            const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
            hairUnder.group.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(hairUnder.group);
        }

        const helmCfg = {
            style: 'eva_helmet',
            expand: 1.16,
            crownExpand: 1.18,
            sideExpand: 1.16,
            backExpand: 1.16,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 60,
            faceTopElevDeg: 38,
            faceBotElevDeg: -34,
            aperturePower: 2.6,
            rimBevel: 0.008 * S
        };

        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmShell = markNamedPart(makeMesh('eva_helmet_shell', helmGeo, matSuit));
        helmShell.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmShell);
        helmGeo.dispose();

        const visorPivotOffset = [0, 0.036 * S, -0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [
            visorPivotOffset[0], L.headH * 0.46 + visorPivotOffset[1], visorPivotOffset[2]
        ], { role: 'helmet_visor', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] } });

        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', {
            rot: [headgearStyle === 'visor_raised' ? -1.02 : 0, 0, 0]
        });

        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'eva_dome',
            domeBulge: 0.022 * S,
            pivotOrigin: visorPivotOffset
        });
        const visorMesh = markNamedPart(makeMesh('eva_visor_dome', visorGeo, matVisor, false));
        visorOffset.add(visorMesh);
        visorGeo.dispose();

        // Helmet Side Ear-Pod Hinges, Top Headlamp & Rear Cooling Vent
        for (const sgn of [-1, 1]) {
            const podGeo = makeLatheProfile([
                [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.040 * S, 0.032 * S], [0, 0.032 * S]
            ], 16);
            const podMesh = makeMesh(`helm_ear_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matTrim);
            podMesh.rotation.z = -sgn * Math.PI * 0.5;
            podMesh.position.set(sgn * (L.headRx * 1.13), L.headH * 0.46 + 0.02 * S, -0.01 * S);
            trunk.headPivot.add(podMesh);
            podGeo.dispose();
        }

        const lampHousing = makeMesh('helm_lamp_housing', makeRoundedBox(0.068 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.4), matTrim);
        lampHousing.position.set(0, L.headH * 0.99, 0.058 * S);
        trunk.headPivot.add(lampHousing);

        const lampLens = makeMesh('helm_lamp_lens', makeRoundedBox(0.048 * S, 0.020 * S, 0.012 * S, 0.005 * S, 2, 2.2), matCore, false);
        lampLens.position.set(0, L.headH * 0.99, 0.086 * S);
        trunk.headPivot.add(lampLens);

        const rearVent = makeMesh('helm_rear_vent', makeRoundedBox(0.11 * S, 0.075 * S, 0.028 * S, 0.008 * S, 2, 2.4), matTrim);
        rearVent.position.set(0, L.headH * 0.48, -L.headRz * 1.16);
        trunk.headPivot.add(rearVent);
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.52 + (i / 10) * Math.PI * 1.04;
            bandPts.push([Math.sin(ang) * L.headRx * 1.10, L.headH * 0.46 + Math.cos(ang) * L.headH * 0.56, 0.01 * S]);
        }
        const commBand = makeMesh('comms_headband', makeTaperedTube(bandPts, 0.010 * S, 18, 8, { profile: 'strap', aspect: 0.5 }), matTrim);
        trunk.headPivot.add(commBand);

        for (const sgn of [-1, 1]) {
            const cup = makeMesh(`comms_earcup_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.072 * S, 0.068 * S, 0.012 * S, 2, 2.3), matTrim);
            cup.position.set(sgn * (L.headRx * 1.04), L.headH * 0.44, 0.008 * S);
            trunk.headPivot.add(cup);
        }
        const micPts = [
            [L.headRx * 1.02, L.headH * 0.40, 0.02 * S],
            [L.headRx * 0.72, L.headH * 0.30, 0.16 * S],
            [0.04 * S, L.headH * 0.28, L.headRz * 1.08]
        ];
        trunk.headPivot.add(makeMesh('comms_mic_boom', makeTaperedTube(micPts, [0.006 * S, 0.005 * S, 0.009 * S], 12, 8), matMetal));
    }

    // Arms, Pressure Cuffs, Wrist Display, EVA Mitten Gloves & Articulated Pauldrons
    const armLimitScale = roleProfile.limitsScale || 1.0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.064 * S, rJoint: 0.054 * S, rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const elbowCuff = makeMesh(`elbow_rib_${side}`, makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.65, yEndFrac: 0.96, clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.006 * S
        }), matTrim);
        arm.upperAttachFrame.add(elbowCuff);

        const wristCuff = makeMesh(`wrist_cuff_${side}`, makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.94, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        }), matMetal);
        arm.lowerAttachFrame.add(wristCuff);

        if (side === 'l') {
            const wristPad = makeMesh('eva_wrist_checklist_l', makeRoundedBox(0.036 * S, 0.064 * S, 0.022 * S, 0.006 * S, 2, 2.4), matTrim);
            wristPad.position.set(0.046 * S, -L.lowerArmLen * 0.52, 0.026 * S);
            arm.lowerAttachFrame.add(wristPad);
            const wristLed = makeMesh('eva_wrist_led_l', makeRoundedBox(0.020 * S, 0.034 * S, 0.008 * S, 0.003 * S, 2, 2.2), matCore, false);
            wristLed.position.set(0.052 * S, -L.lowerArmLen * 0.52, 0.036 * S);
            arm.lowerAttachFrame.add(wristLed);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matTrim, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.06
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, Math.round(40 * armLimitScale)] } : { z: [-Math.round(40 * armLimitScale), 8] }
            });
            const pW = (0.125 + pauldronsTier * 0.016) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.135 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSuit));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const bandGeo = makeCurvedPatch(pW * 0.92, 0.032 * S, 0.012 * S, 2.4 / Math.max(0.05, pW), 0.6, { oval: 0.35 });
            const bandMesh = makeMesh(`pauldron_stripe_${side}`, bandGeo, matStripe);
            bandMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            bandMesh.position.set(sgn * (pW * 0.38), 0.032 * S, 0);
            pPivot.add(bandMesh);
            bandGeo.dispose();

            if (pauldronsTier >= 3 && side === 'l') {
                const pod = makeMesh('shoulder_sensor_pod_l', makeRoundedBox(0.044 * S, 0.048 * S, 0.068 * S, 0.010 * S, 2, 2.4), matMetal);
                pod.position.set(pW * 0.25, 0.058 * S, -0.01 * S);
                pPivot.add(pod);
                const lens = makeMesh('shoulder_sensor_lens_l', makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, 2, 2.2), matCore, false);
                lens.position.set(pW * 0.25, 0.058 * S, 0.026 * S);
                pPivot.add(lens);
            }
        }
    }

    // Legs, Knee Pressure Ribs & Heavy Lunar Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.052 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePad = makeMesh(`knee_rib_${side}`, makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.34, clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
        }), matTrim);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSuit, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Back Focal Anchor: PLSS Life Support Backpack, O2 Tanks, Antenna & Articulated RCS Thrusters
    const plssCenterY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const plssCenterZ = -(L.torsoD * 0.50 + L.plssD * 0.42);
    const plssGeo = makeRoundedBox(L.plssW, L.plssH, L.plssD, 0.028 * S, 2, 2.3);
    const plssMain = markNamedPart(makeMesh('eva_plss_backpack', plssGeo, matSuit));
    plssMain.position.set(0, plssCenterY, plssCenterZ);
    trunk.upperTorsoHost.add(plssMain);
    plssGeo.dispose();

    const plssCap = makeMesh('plss_top_cap', makeRoundedBox(L.plssW * 0.92, 0.044 * S, L.plssD * 0.88, 0.012 * S, 2, 2.4), matTrim);
    plssCap.position.set(0, plssCenterY + L.plssH * 0.5 + 0.012 * S, plssCenterZ);
    trunk.upperTorsoHost.add(plssCap);

    mountSurfaceDecal('plss_rear_badge', plssMain, matPlssDecal, [L.plssW * 0.62, L.plssH * 0.54], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`plss_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.plssW * 0.34, plssCenterY + L.plssH * 0.36, plssCenterZ + L.plssD * 0.38],
            [sgn * L.torsoW * 0.34, trunk.toUpperTorsoY(L.torsoH * 0.84), -L.torsoD * 0.28],
            0.016 * S, matTrim, { embed: 0.018 * S, parent: trunk.upperTorsoHost }
        );
    }

    if (pauldronsTier >= 2) {
        const rTank = 0.042 * S;
        const tankH = L.plssH * 0.82;
        const tankGeo = makeLatheProfile([
            [0, 0], [rTank * 0.72, 0.008 * S], [rTank, 0.032 * S], [rTank, tankH - 0.036 * S],
            [rTank * 0.68, tankH - 0.010 * S], [rTank * 0.32, tankH], [0, tankH]
        ], 16);
        for (const sgn of [-1, 1]) {
            const tank = makeMesh(`plss_o2_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matMetal);
            tank.position.set(sgn * (L.plssW * 0.44), plssCenterY - tankH * 0.5, plssCenterZ + 0.008 * S);
            trunk.upperTorsoHost.add(tank);
        }
        tankGeo.dispose();

        // Asymmetric Left Comms Whip Antenna
        const antBase = makeMesh('plss_antenna_base', makeRoundedBox(0.036 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.3), matTrim);
        antBase.position.set(L.plssW * 0.34, plssCenterY + L.plssH * 0.5 + 0.032 * S, plssCenterZ - 0.012 * S);
        trunk.upperTorsoHost.add(antBase);

        const antMast = makeMesh('plss_antenna_mast', makeTaperedTube([
            [0, 0, 0], [0.008 * S, 0.14 * S, -0.012 * S], [0.014 * S, 0.28 * S, -0.022 * S]
        ], [0.008 * S, 0.005 * S, 0.0035 * S], 10, 8), matMetal);
        antMast.position.set(antBase.position.x, antBase.position.y + 0.016 * S, antBase.position.z);
        trunk.upperTorsoHost.add(antMast);

        const antTip = makeMesh('plss_antenna_beacon', makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.2), matCore, false);
        antTip.position.set(antBase.position.x + 0.014 * S, antBase.position.y + 0.296 * S, antBase.position.z - 0.022 * S);
        trunk.upperTorsoHost.add(antTip);

        // Twin Articulated RCS Thruster Pods
        const nozzleGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.022 * S, 0.032 * S], [0.018 * S, 0.062 * S], [0, 0.062 * S]
        ], 14);
        let thrusterLPivot = null;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.plssW * 0.34), plssCenterY - L.plssH * 0.44, plssCenterZ - 0.01 * S
            ], { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] } });
            if (side === 'l') thrusterLPivot = tPivot;
            const nozzle = makeMesh(`rcs_nozzle_${side}`, nozzleGeo, matMetal);
            nozzle.position.set(0, -0.056 * S, 0);
            tPivot.add(nozzle);
            const glow = makeMesh(`rcs_glow_${side}`, makeRoundedBox(0.034 * S, 0.012 * S, 0.034 * S, 0.005 * S, 2, 2.2), matCore, false);
            glow.position.set(0, -0.054 * S, 0);
            tPivot.add(glow);
        }
        nozzleGeo.dispose();

        if (thrusterLPivot) {
            addSocket('thruster_fx', thrusterLPivot, [0, -0.065 * S, 0], [Math.PI * 0.5, 0, 0], {
                accepts: ['vfx_thruster']
            });
        }
    }

    // Standard & Role-Extended Sockets + Colliders
    addSocket('head_top', trunk.headPivot, [0, L.headH * (hasHelmet ? 1.05 : 0.94), 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: hasHelmet ? 1.18 : 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), plssCenterZ - L.plssD * 0.50], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [
        -(L.shoulderHalfW * 0.72), trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S
    ], [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_astronaut_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(plssMain, { name: 'col_plss_pack', type: 'box', parentNode: trunk.upperTorsoHost, layer: 'equipment' });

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