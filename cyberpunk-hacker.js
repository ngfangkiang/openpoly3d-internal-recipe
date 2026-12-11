// Asset: cyberpunk_hacker | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Style: vinyl_chibi

export const meta = {
    id: 'cyberpunk_hacker',
    name: 'Cyberpunk Hacker',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cyberpunk', 'hacker', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neon_midnight', options: ['neon_midnight', 'chrome_phantom', 'acid_street'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'ar_visor', options: ['ar_visor', 'cyber_hood', 'neural_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Neon Netrunner', values: { colorway: 'neon_midnight', accentColor: '', buildWidth: 1.0, pauldronsTier: 1, headgearStyle: 'ar_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ghost Splicer', values: { colorway: 'chrome_phantom', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'neural_crown', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'acid_street', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'ar_visor', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Proxy', values: { colorway: 'neon_midnight', accentColor: '#FF3B6B', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'cyber_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrome Runner', values: { colorway: 'chrome_phantom', accentColor: '#00E5FF', buildWidth: 0.95, pauldronsTier: 2, headgearStyle: 'neural_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyber_deck_tablet', 'neon_data_katana', 'holo_drone_companion', 'cyberpunk_street_terminal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neon_midnight', 'chrome_phantom', 'acid_street'], 'neon_midnight');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.16, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const headgearStyle = pick(options.headgearStyle, ['ar_visor', 'cyber_hood', 'neural_crown'], 'ar_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        neon_midnight: {
            jacket: '#252B3D', undersuit: '#1E222E', leather: '#332C3A', chrome: '#B8C4D0',
            darkMetal: '#353C48', skin: '#F4C6A8', hair: '#23283B', neon: '#00E5FF', visor: '#4CE8FF'
        },
        chrome_phantom: {
            jacket: '#D6DDE6', undersuit: '#2A303B', leather: '#3B3F4A', chrome: '#CBD5E1',
            darkMetal: '#3E4654', skin: '#F0C0A4', hair: '#2A2D38', neon: '#FF3B6B', visor: '#FF6B93'
        },
        acid_street: {
            jacket: '#2D3A34', undersuit: '#20262A', leather: '#42362C', chrome: '#C8B89A',
            darkMetal: '#373E44', skin: '#ECC09E', hair: '#2C2636', neon: '#A8FF35', visor: '#9EFF5E'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.neon_midnight;
    const neonHex = resolveHex(accentColor, pal.neon);
    const visorHex = resolveHex(accentColor, pal.visor);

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
        rEye: 0.065 * 0.42 * S,
        rBlush: 0.032 * S,
        rNeck: 0.056 * S
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matJacket = makeMat('mat_char_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.80, metalness: 0.04, microKind: 'cloth_fold' });
    const matUndersuit = makeMat('mat_char_undersuit', 'secondary_trim', { color: pal.undersuit, roughness: 0.72, metalness: 0.05, microKind: 'carbon_weave' });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matChrome = makeMat('mat_char_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDarkMetal = makeMat('mat_char_dark_metal', 'metal_hardware', { color: pal.darkMetal, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines' });
    const matHair = makeMat('mat_char_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_char_sole', 'primary_surface', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matVisorGlass = makeMat('mat_char_visor_glass', 'glass_clear', {
        color: visorHex, roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, depthWrite: false,
        emissive: visorHex, emissiveIntensity: nightMode ? 0.45 : 0.10,
        dayEmissive: visorHex, dayEmissiveIntensity: 0.10, nightEmissive: visorHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    const matNeon = makeMat('mat_char_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.10,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.35, nightEmissive: neonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matNeon, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matDeckScreen = makeCanvasDecal('mat_deck_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1220';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('ROOT://BREACH', 20, 48, w - 40);
        for (let i = 0; i < 4; i++) {
            const barW = (w - 48) * (0.45 + ((i * 37) % 50) / 100);
            ctx.fillStyle = i % 2 === 0 ? neonHex : '#FF9E2C';
            ctx.fillRect(22, 68 + i * 36, barW, 18);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.25,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matPackTelemetry = makeCanvasDecal('mat_pack_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#111622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = neonHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NODE 0x7F', 22, 46, w - 44);
        ctx.beginPath();
        ctx.moveTo(22, 140);
        ctx.lineTo(68, 96);
        ctx.lineTo(116, 152);
        ctx.lineTo(166, 82);
        ctx.lineTo(230, 124);
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(22, 192, w - 44, 18);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.06,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.80 : 0.22,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.80
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neon_midnight;
        const nHex = rHex(applied.accentColor, p.neon);
        const vHex = rHex(applied.accentColor, p.visor);
        if (matByName.mat_char_jacket) matByName.mat_char_jacket.color.set(p.jacket);
        if (matByName.mat_char_undersuit) matByName.mat_char_undersuit.color.set(p.undersuit);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_chrome) matByName.mat_char_chrome.color.set(p.chrome);
        if (matByName.mat_char_dark_metal) matByName.mat_char_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_char_hair) matByName.mat_char_hair.color.set(p.hair);
        if (matByName.mat_char_visor_glass) {
            matByName.mat_char_visor_glass.color.set(vHex);
            setDayEmissive(matByName.mat_char_visor_glass, vHex, 0.10);
            setNightEmissive(matByName.mat_char_visor_glass, vHex, 0.45);
        }
        if (matByName.mat_char_neon) {
            matByName.mat_char_neon.color.set(nHex);
            setDayEmissive(matByName.mat_char_neon, nHex, 0.35);
            setNightEmissive(matByName.mat_char_neon, nHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUndersuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matUndersuit));
    trunk.torsoPivot.add(torsoMesh);

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.07 * S, L.torsoH * 0.96, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 58, lapelFlare: 0.018 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_cyber_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.048 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('belt_buckle_frame', buckleGeo, matChrome, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleLedGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.010 * S, 0.004 * S, 2, 2.4);
    const buckleLed = makeMesh('belt_buckle_led', buckleLedGeo, matNeon, false);
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleLed);
    buckleLedGeo.dispose();

    const pouchRPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.42, 0.014 * S);
    const pouchRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.078 * S, 0.044 * S, 0.010 * S, 2, 2.4), 0.10);
    const pouchR = markNamedPart(makeMesh('hip_data_pouch_r', pouchRGeo, matDarkMetal));
    pouchR.position.set(pouchRPos[0], pouchRPos[1], pouchRPos[2]);
    pouchR.rotation.y = -Math.PI * 0.42;
    trunk.torsoPivot.add(pouchR);
    pouchRGeo.dispose();

    const pouchLPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, Math.PI * 0.36, 0.012 * S);
    const spoolGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.036 * S, 12);
    const spoolMesh = makeMesh('hip_cable_spool_l', spoolGeo, matChrome);
    spoolMesh.position.set(pouchLPos[0], pouchLPos[1], pouchLPos[2]);
    spoolMesh.rotation.z = Math.PI * 0.5;
    spoolMesh.rotation.y = Math.PI * 0.36;
    trunk.torsoPivot.add(spoolMesh);
    spoolGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.32, 0.008 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.28, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chest_bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const badgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, Math.PI * 0.18, 0.014 * S);
    const badgeGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const badgeMesh = makeMesh('bandolier_dongle', badgeGeo, matDarkMetal);
    badgeMesh.position.set(badgePos[0], badgePos[1], badgePos[2]);
    badgeMesh.rotation.y = Math.PI * 0.18;
    trunk.torsoPivot.add(badgeMesh);
    badgeGeo.dispose();

    const coreSurface = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0, 0.008 * S);
    const coreHousingGeo = makeRecessedPanel(0.088 * S, 0.072 * S, 0.026 * S, 0.012 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
    const coreHousing = markNamedPart(makeMesh('chest_core_housing', coreHousingGeo, matDarkMetal));
    coreHousing.position.set(0, trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2]);
    trunk.upperTorsoHost.add(coreHousing);
    coreHousingGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(coreSurface[1]), coreSurface[2] + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const coreGemGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    corePivot.add(makeMesh('chest_neural_core', coreGemGeo, matNeon, false));
    coreGemGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = (-0.72 + (i / 10) * 1.44) * Math.PI + Math.PI;
        const rCollar = 0.088 * S;
        collarPts.push([Math.sin(ang) * rCollar, trunk.toUpperTorsoY(L.torsoH + 0.024 * S), Math.cos(ang) * rCollar]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.020 * S, 18, 8, { profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0] });
    trunk.upperTorsoHost.add(markNamedPart(makeMesh('cyber_tech_collar', collarGeo, matJacket)));
    collarGeo.dispose();

    const collarPipingPts = collarPts.map(([x, y, z]) => [x * 0.92, y + 0.016 * S, z * 0.92]);
    const collarPipingGeo = makeTaperedTube(collarPipingPts, 0.0055 * S, 16, 6);
    trunk.upperTorsoHost.add(makeMesh('collar_neon_piping', collarPipingGeo, matNeon, false));
    collarPipingGeo.dispose();

    const backSurface = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.56, Math.PI, 0.004 * S);
    const backPackW = 0.21 * S * buildWidth;
    const backPackH = 0.24 * S;
    const backPackD = 0.088 * S;
    const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPackW, backPackH, backPackD, 0.018 * S, 2, 2.5, 0.92), 0.14);
    const backPack = markNamedPart(makeMesh('spinal_server_pack', backPackGeo, matDarkMetal));
    backPack.position.set(0, trunk.toUpperTorsoY(backSurface[1]), backSurface[2] - backPackD * 0.42);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    mountSurfaceDecal('pack_telemetry_screen', backPack, matPackTelemetry, [backPackW * 0.56, backPackH * 0.46], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.018 * S]
    });

    for (const sgn of [-1, 1]) {
        const finGeo = makeRoundedBox(0.022 * S, 0.16 * S, 0.042 * S, 0.006 * S, 2, 2.4);
        const finMesh = makeMesh(`pack_heatsink_${sgn > 0 ? 'l' : 'r'}`, finGeo, matChrome);
        finMesh.position.set(sgn * (backPackW * 0.44), trunk.toUpperTorsoY(backSurface[1]), backSurface[2] - backPackD * 0.52);
        trunk.upperTorsoHost.add(finMesh);
        finGeo.dispose();

        const cablePts = [
            [sgn * (backPackW * 0.26), trunk.toUpperTorsoY(backSurface[1] + backPackH * 0.36), backSurface[2] - backPackD * 0.28],
            [sgn * (backPackW * 0.34), trunk.toUpperTorsoY(L.torsoH - 0.01 * S), backSurface[2] - backPackD * 0.12],
            [sgn * 0.055 * S, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), -0.068 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.009 * S, 10, 6);
        trunk.upperTorsoHost.add(makeMesh(`neural_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matLeather));
        cableGeo.dispose();
    }

    const neckGeo = new THREE.CylinderGeometry(L.rNeck, L.rNeck * 1.12, 0.11 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: neonHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blushGeo = new THREE.SphereGeometry(L.rBlush, 10, 8);
        blushGeo.scale(1.25, 0.65, 0.35);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'upturned_cute', mouthStyle: 'sculpted_cavity'
    });

    if (headgearStyle === 'ar_visor') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + 0.005 * S, 0.03 * S], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-65, 5] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

        const visorLensGeo = makeCurvedPatch(L.headRx * 1.72, 0.088 * S, 0.010 * S, 3.6 / Math.max(0.1, L.headRx * 1.72), 0.3, { segX: 14, segY: 4, oval: 0.18 });
        const visorLens = markNamedPart(makeMesh('ar_visor_lens', visorLensGeo, matVisorGlass, false));
        visorLens.position.set(0, -0.010 * S, L.headRz - 0.008 * S);
        visorOffset.add(visorLens);
        visorLensGeo.dispose();

        const browBridgePts = [];
        for (let i = 0; i <= 8; i++) {
            const az = -68 + (i / 8) * 136;
            const pt = evalVinylHeadPoint(L.headH, az, 12, 0.020 * S);
            browBridgePts.push([pt[0], pt[1] - 0.005 * S, pt[2] - 0.03 * S]);
        }
        const browGeo = makeTaperedTube(browBridgePts, 0.011 * S, 16, 6, { profile: 'rect', aspect: 1.4, normalHint: [0, 1, 0] });
        visorOffset.add(makeMesh('ar_visor_frame', browGeo, matDarkMetal));
        browGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPt = evalVinylHeadPoint(L.headH, sgn * 72, 2, 0.018 * S);
            const podGeo = makeRoundedBox(0.024 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.4);
            const podMesh = makeMesh(`visor_temple_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matChrome);
            podMesh.position.set(podPt[0], podPt[1] - 0.005 * S, podPt[2] - 0.03 * S);
            visorOffset.add(podMesh);
            podGeo.dispose();

            const ledGeo = makeRoundedBox(0.008 * S, 0.026 * S, 0.026 * S, 0.003 * S, 2, 2.2);
            const ledMesh = makeMesh(`visor_temple_led_${sgn > 0 ? 'l' : 'r'}`, ledGeo, matNeon, false);
            ledMesh.position.set(podPt[0] + sgn * 0.011 * S, podPt[1] - 0.005 * S, podPt[2] - 0.03 * S);
            visorOffset.add(ledMesh);
            ledGeo.dispose();
        }

        const earPt = evalVinylHeadPoint(L.headH, 86, -6, 0.014 * S);
        const headsetGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.024 * S, 14);
        const headsetMesh = markNamedPart(makeMesh('ear_comm_headset_l', headsetGeo, matDarkMetal));
        headsetMesh.rotation.z = Math.PI * 0.5;
        headsetMesh.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(headsetMesh);
        headsetGeo.dispose();

        const micTip = evalVinylHeadPoint(L.headH, 26, -24, 0.024 * S);
        const micGeo = makeTaperedTube([
            [earPt[0], L.headH * 0.46 + earPt[1] - 0.012 * S, earPt[2] + 0.010 * S],
            [earPt[0] * 0.85, L.headH * 0.46 + micTip[1] - 0.004 * S, (earPt[2] + micTip[2]) * 0.5 + 0.022 * S],
            [micTip[0], L.headH * 0.46 + micTip[1], micTip[2]]
        ], [0.006 * S, 0.005 * S, 0.008 * S], 10, 6);
        trunk.headPivot.add(makeMesh('comm_boom_mic_l', micGeo, matChrome));
        micGeo.dispose();
    } else if (headgearStyle === 'cyber_hood') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'assassin_cowl', expand: 1.13, crownExpand: 1.14, sideExpand: 1.13, backExpand: 1.15,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 32, wallThick: 0.016 * S, browPeak: 0.014 * S, tailLength: 0.06 * S
        });
        const hoodMesh = markNamedPart(makeMesh('cyber_hood_shell', hoodGeo, matJacket));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const monoclePt = evalVinylHeadPoint(L.headH, -22, -4, 0.022 * S);
        const monocleGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.010 * S, 0.006 * S, 2, 2.4);
        const monocleMesh = markNamedPart(makeMesh('ar_tactical_monocle_r', monocleGeo, matVisorGlass, false));
        monocleMesh.position.set(monoclePt[0], L.headH * 0.46 + monoclePt[1], monoclePt[2]);
        monocleMesh.rotation.y = -0.34;
        trunk.headPivot.add(monocleMesh);
        monocleGeo.dispose();

        const monocleArmPt = evalVinylHeadPoint(L.headH, -62, -2, 0.014 * S);
        makeStrutBetween('monocle_strut_r',
            [monoclePt[0] - 0.032 * S, L.headH * 0.46 + monoclePt[1], monoclePt[2]],
            [monocleArmPt[0], L.headH * 0.46 + monocleArmPt[1], monocleArmPt[2]],
            0.006 * S, matChrome, { embed: 0.006 * S, parent: trunk.headPivot }
        );
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matChrome });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = 64 + (i / 12) * 232;
            const pt = evalVinylHeadPoint(L.headH, az, 16, 0.014 * S);
            crownPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.014 * S, 18, 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        trunk.headPivot.add(markNamedPart(makeMesh('neural_crown_band', crownGeo, matDarkMetal)));
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const nodePt = evalVinylHeadPoint(L.headH, sgn * 74, 14, 0.016 * S);
            const nodeGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.016 * S, 10);
            const nodeMesh = makeMesh(`neural_temple_node_${sgn > 0 ? 'l' : 'r'}`, nodeGeo, matNeon, false);
            nodeMesh.rotation.z = Math.PI * 0.5;
            nodeMesh.position.set(nodePt[0], L.headH * 0.46 + nodePt[1], nodePt[2]);
            trunk.headPivot.add(nodeMesh);
            nodeGeo.dispose();

            const antBase = evalVinylHeadPoint(L.headH, sgn * 116, 22, 0.012 * S);
            const antTip = [antBase[0] + sgn * 0.045 * S, L.headH * 0.46 + antBase[1] + 0.13 * S, antBase[2] - 0.055 * S];
            makeStrutBetween(`neural_antenna_${sgn > 0 ? 'l' : 'r'}`,
                [antBase[0], L.headH * 0.46 + antBase[1], antBase[2]], antTip,
                [0.008 * S, 0.0035 * S], matChrome, { embedA: 0.010 * S, embedB: 0, parent: trunk.headPivot }
            );
            const tipGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
            const tipMesh = makeMesh(`antenna_led_${sgn > 0 ? 'l' : 'r'}`, tipGeo, matNeon, false);
            tipMesh.position.set(antTip[0], antTip[1], antTip[2]);
            trunk.headPivot.add(tipMesh);
            tipGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const armMat = side === 'r' ? matDarkMetal : matJacket;
        const arm = makeSkinnedLimb(`arm_${side}`, armMat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`cyber_bracer_${side}`, cuffGeo, side === 'r' ? matChrome : matLeather)));
        cuffGeo.dispose();

        if (side === 'l') {
            const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.032 * S, 0.008 * S, 2, 2.5), 0.12);
            const deckMesh = markNamedPart(makeMesh('wrist_cyberdeck_l', deckGeo, matDarkMetal));
            deckMesh.position.set(0.048 * S, -L.lowerArmLen * 0.48, 0.008 * S);
            deckMesh.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(deckMesh);
            deckGeo.dispose();

            mountSurfaceDecal('wrist_cyberdeck_screen', deckMesh, matDeckScreen, [0.052 * S, 0.088 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
            });
        } else {
            const stripGeo = makeRoundedBox(0.012 * S, 0.095 * S, 0.012 * S, 0.004 * S, 2, 2.2);
            const stripMesh = makeMesh('cyber_arm_led_r', stripGeo, matNeon, false);
            stripMesh.position.set(-0.054 * S, -L.lowerArmLen * 0.46, 0.006 * S);
            arm.lowerAttachFrame.add(stripMesh);
            stripGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, side === 'r' ? matChrome : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.65 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`cyber_pauldron_${side}`, pGeo, matDarkMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.088 * S, 0.004 * S, 2, 2.2);
            const pTrim = makeMesh(`pauldron_led_${side}`, pTrimGeo, matNeon, false);
            pTrim.position.set(sgn * (pW * 0.44), 0.038 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.016 * S, 0.072 * S, 0.048 * S, 0.005 * S, 2, 2.4);
                const finMesh = makeMesh(`pauldron_stabilizer_${side}`, finGeo, matChrome);
                finMesh.position.set(sgn * (pW * 0.24), 0.068 * S, -0.024 * S);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndersuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.078 * S, 0.028 * S, 0.012 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matDarkMetal);
        kneeMesh.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const shinStrapGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.18, yEndFrac: 0.44, clearance: 0.013 * S, flareTop: 0.006 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_strap_${side}`, shinStrapGeo, matLeather));
        shinStrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootHost = footPivot ?? leg.lowerAttachFrame;
        buildStylizedBoot(side, bootHost, { leather: matLeather, sole: matSole, hardware: matChrome }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });

        const heelLedGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.2);
        const heelLed = makeMesh(`boot_heel_led_${side}`, heelLedGeo, matNeon, false);
        const heelY = footPivot ? -L.soleH * 0.45 : -L.lowerLegLen + L.soleH * 0.42;
        heelLed.position.set(0, heelY, -0.068 * S);
        bootHost.add(heelLed);
        heelLedGeo.dispose();
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), backSurface[2] - backPackD * 0.88], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.092 * S), 0.01 * S, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.092 * S, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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