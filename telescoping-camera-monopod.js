// Asset: telescoping_camera_monopod | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 4-section carbon telescoping monopod with prismatic slide joints, flip-locks, optional 3-leg fluid tripod base, wrist lanyard, and pan-tilt Arca-Swiss ball head.
export const meta = {
    id: 'telescoping_camera_monopod',
    name: 'Telescoping Camera Monopod',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'telescoping_extend', 'tilt_head'],
    sceneTags: ['camera', 'monopod', 'photography', 'ecommerce', 'product', 'telescoping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carbon_pro', options: ['carbon_pro', 'titanium_silver', 'safari_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendRatio: { type: 'number', group: 'proportion', default: 0.55, min: 0.0, max: 1.0, step: 0.05 },
        hasTripodBase: { type: 'boolean', group: 'structure', default: true },
        hasWristStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carbon Pro Studio Monopod',
            values: { colorway: 'carbon_pro', accentColor: '', extendRatio: 0.55, hasTripodBase: true, hasWristStrap: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Collapsed Travel Monopod',
            values: { colorway: 'titanium_silver', accentColor: '', extendRatio: 0.0, hasTripodBase: false, hasWristStrap: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Height Broadcast Rig',
            values: { colorway: 'carbon_pro', accentColor: '#FF9E2C', extendRatio: 1.0, hasTripodBase: true, hasWristStrap: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Low-Light Leveler',
            values: { colorway: 'carbon_pro', accentColor: '#00E5FF', extendRatio: 0.65, hasTripodBase: true, hasWristStrap: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Field Safari Spike Pod',
            values: { colorway: 'safari_olive', accentColor: '#D4A24C', extendRatio: 0.35, hasTripodBase: false, hasWristStrap: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mirrorless_cinema_camera', 'led_studio_key_light', 'shotgun_boom_microphone', 'carbon_camera_gimbal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carbon_pro', 'titanium_silver', 'safari_olive'], 'carbon_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendRatio = clamp(options.extendRatio, 0.0, 1.0, 0.55);
    const hasTripodBase = options.hasTripodBase !== undefined ? Boolean(options.hasTripodBase) : true;
    const hasWristStrap = options.hasWristStrap !== undefined ? Boolean(options.hasWristStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extendRatio, hasTripodBase, hasWristStrap, nightMode, scale: S });

    const PALETTES = {
        carbon_pro: {
            tube: '#2B303A',
            metal: '#48505E',
            grip: '#1E2229',
            rubber: '#262A30',
            accent: '#D93B48',
            glow: '#00E5FF',
            chrome: '#C8D2DC'
        },
        titanium_silver: {
            tube: '#7C8794',
            metal: '#A8B4C2',
            grip: '#2B3038',
            rubber: '#242830',
            accent: '#2F6FD6',
            glow: '#00E5FF',
            chrome: '#DCE4EC'
        },
        safari_olive: {
            tube: '#465442',
            metal: '#3A4038',
            grip: '#2A2723',
            rubber: '#252624',
            accent: '#D4A24C',
            glow: '#FF9E2C',
            chrome: '#B8C2CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carbon_pro;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const baseTopY = (hasTripodBase ? 0.128 : 0.058) * S;
    const seg1H = 0.24 * S;
    const seg2VisH = 0.075 * S;
    const seg3VisH = 0.075 * S;
    const slideStep = 0.21 * S;
    const gripH = 0.22 * S;
    const gripTopY = 0.055 * S + gripH + 0.032 * S;

    const L = strictLayout({
        S,
        baseTopY,
        seg1H,
        seg1TopY: baseTopY + seg1H,
        seg2VisH,
        seg3VisH,
        slideStep,
        slideCur: extendRatio * slideStep,
        rTube1: 0.025 * S,
        rTube2: 0.0215 * S,
        rTube3: 0.0182 * S,
        rTube4: 0.0152 * S,
        rGrip: 0.0275 * S,
        gripH,
        gripTopY,
        rBaseHub: 0.036 * S,
        tripodReach: 0.215 * S,
        rPanBase: 0.038 * S,
        rBall: 0.025 * S,
        ballCenterY: 0.074 * S,
        clampY: 0.044 * S,
        qrPlateTopY: 0.072 * S,
        smooth: roleProfile.smoothness
    });

    const matCarbon = makeMat('mat_monopod_carbon', 'primary_surface', {
        color: pal.tube,
        roughness: 0.34,
        metalness: 0.14,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.22,
        microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_monopod_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_monopod_accent', 'secondary_trim', {
        color: accentHex,
        roughness: 0.26,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matGrip = makeMat('mat_monopod_grip', 'secondary_trim', {
        color: pal.grip,
        roughness: 0.84,
        metalness: 0.03,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_monopod_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matChrome = makeMat('mat_monopod_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_monopod_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matGlow = makeMat('mat_monopod_level_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carbon_pro;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monopod_carbon) matByName.mat_monopod_carbon.color.set(p.tube);
        if (matByName.mat_monopod_metal) matByName.mat_monopod_metal.color.set(p.metal);
        if (matByName.mat_monopod_grip) matByName.mat_monopod_grip.color.set(p.grip);
        if (matByName.mat_monopod_rubber) matByName.mat_monopod_rubber.color.set(p.rubber);
        if (matByName.mat_monopod_chrome) matByName.mat_monopod_chrome.color.set(p.chrome);
        if (matByName.mat_monopod_accent) matByName.mat_monopod_accent.color.set(aHex);
        if (matByName.mat_monopod_level_glow) {
            matByName.mat_monopod_level_glow.color.set(gHex);
            setDayEmissive(matByName.mat_monopod_level_glow, gHex, 0.30);
            setNightEmissive(matByName.mat_monopod_level_glow, gHex, 1.45);
        }
    });

    const latheSeg = lodSeg(20, 12);
    const pinSeg = lodSeg(8, 6);

    const makeSolidTubeGeo = (rOuter, yBot, yTop) => makeLatheProfile([
        [0, yBot],
        [rOuter * 0.92, yBot],
        [rOuter, yBot + 0.004 * S],
        [rOuter, yTop - 0.004 * S],
        [rOuter * 0.92, yTop],
        [0, yTop]
    ], latheSeg);

    const buildFlipLockCollar = (prefix, parent, yCenter, rHost) => {
        const collarH = 0.046 * S;
        const rSleeve = rHost + 0.0075 * S;
        const sleeveGeo = makeLatheProfile([
            [0, -collarH * 0.5],
            [rSleeve * 0.94, -collarH * 0.5],
            [rSleeve, -collarH * 0.38],
            [rSleeve * 1.04, -collarH * 0.14],
            [rSleeve * 1.04, collarH * 0.14],
            [rSleeve, collarH * 0.38],
            [rSleeve * 0.92, collarH * 0.5],
            [0, collarH * 0.5]
        ], latheSeg);
        const sleeve = makeMesh(`${prefix}_sleeve`, sleeveGeo, matMetal);
        sleeve.position.set(0, yCenter, 0);
        parent.add(sleeve);

        const ringGeo = makeLatheProfile([
            [0, -0.0045 * S],
            [rSleeve * 1.06, -0.0045 * S],
            [rSleeve * 1.08, 0],
            [rSleeve * 1.06, 0.0045 * S],
            [0, 0.0045 * S]
        ], latheSeg);
        const accentRing = makeMesh(`${prefix}_accent_ring`, ringGeo, matAccent);
        accentRing.position.set(0, yCenter - collarH * 0.32, 0);
        parent.add(accentRing);

        const boss = makeMesh(
            `${prefix}_hinge_boss`,
            makeRoundedBox(0.022 * S, collarH * 0.78, 0.024 * S, 0.004 * S, 2, L.smooth),
            matMetal
        );
        boss.position.set(0, yCenter, rSleeve + 0.004 * S);
        parent.add(boss);

        const lever = makeMesh(
            `${prefix}_flip_lever`,
            makeRoundedBox(0.028 * S, collarH * 0.96, 0.013 * S, 0.004 * S, 2, L.smooth),
            matGrip
        );
        lever.position.set(0.009 * S, yCenter + 0.002 * S, rSleeve + 0.014 * S);
        lever.rotation.y = 0.24;
        parent.add(lever);

        const leverTab = makeMesh(
            `${prefix}_lever_tab`,
            makeRoundedBox(0.010 * S, collarH * 0.52, 0.008 * S, 0.002 * S, 2, L.smooth),
            matAccent
        );
        leverTab.position.set(0.018 * S, yCenter + 0.002 * S, rSleeve + 0.017 * S);
        leverTab.rotation.y = 0.24;
        parent.add(leverTab);

        const pinGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.026 * S, pinSeg);
        const pin = makeMesh(`${prefix}_hinge_pin`, pinGeo, matChrome);
        pin.position.set(-0.004 * S, yCenter, rSleeve + 0.010 * S);
        parent.add(pin);
        pinGeo.dispose();
    };

    // --- 1. BASE ASSEMBLY (Tripod Stabilizer Base OR Compact Spike Foot) ---
    if (hasTripodBase) {
        const hubGeo = makeLatheProfile([
            [0, 0.036 * S],
            [0.022 * S, 0.036 * S],
            [L.rBaseHub, 0.052 * S],
            [L.rBaseHub * 1.05, 0.088 * S],
            [L.rBaseHub * 0.88, 0.106 * S],
            [L.rTube1 + 0.009 * S, 0.118 * S],
            [L.rTube1 + 0.007 * S, L.baseTopY + 0.008 * S],
            [0, L.baseTopY + 0.008 * S]
        ], latheSeg);
        const hub = markNamedPart(makeMesh('monopod_tripod_hub', hubGeo, matMetal));
        animGroup.add(hub);

        const bumperGeo = makeLatheProfile([
            [0, 0.028 * S],
            [0.018 * S, 0.030 * S],
            [0.022 * S, 0.042 * S],
            [0, 0.042 * S]
        ], latheSeg);
        animGroup.add(makeMesh('monopod_hub_bumper', bumperGeo, matRubber));

        const swivelRingGeo = makeLatheProfile([
            [0, 0.094 * S],
            [L.rBaseHub * 0.98, 0.094 * S],
            [L.rBaseHub * 1.02, 0.101 * S],
            [L.rBaseHub * 0.98, 0.108 * S],
            [0, 0.108 * S]
        ], latheSeg);
        animGroup.add(makeMesh('monopod_swivel_accent', swivelRingGeo, matAccent));

        const baseLockLever = makeMesh(
            'monopod_base_lock_lever',
            makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, L.smooth),
            matAccent
        );
        baseLockLever.position.set(L.rBaseHub + 0.012 * S, 0.102 * S, 0);
        animGroup.add(baseLockLever);

        const footGeo = makeLatheProfile([
            [0, 0],
            [0.020 * S, 0],
            [0.023 * S, 0.007 * S],
            [0.018 * S, 0.020 * S],
            [0.012 * S, 0.026 * S],
            [0, 0.026 * S]
        ], latheSeg);
        const pinGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.028 * S, pinSeg);
        pinGeo.rotateX(Math.PI * 0.5);

        const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
        for (let i = 0; i < legAngles.length; i++) {
            const ang = legAngles[i];
            const dirX = Math.sin(ang);
            const dirZ = Math.cos(ang);
            const tag = i === 0 ? 'rear' : i === 1 ? 'fl' : 'fr';

            const clevis = makeMesh(
                `tripod_clevis_${tag}`,
                makeRoundedBox(0.024 * S, 0.030 * S, 0.028 * S, 0.004 * S, 2, L.smooth),
                matMetal
            );
            clevis.position.set(dirX * (L.rBaseHub * 0.92), 0.072 * S, dirZ * (L.rBaseHub * 0.92));
            clevis.rotation.y = ang;
            animGroup.add(clevis);

            const legPin = makeMesh(`tripod_pin_${tag}`, pinGeo, matChrome);
            legPin.position.set(dirX * (L.rBaseHub * 1.08), 0.072 * S, dirZ * (L.rBaseHub * 1.08));
            legPin.rotation.y = ang + Math.PI * 0.5;
            animGroup.add(legPin);

            const pA = [dirX * (L.rBaseHub * 1.02), 0.072 * S, dirZ * (L.rBaseHub * 1.02)];
            const pB = [dirX * L.tripodReach, 0.020 * S, dirZ * L.tripodReach];
            const legStrut = makeStrutBetween(`tripod_leg_${tag}`, pA, pB, [0.0125 * S, 0.0095 * S], matCarbon, {
                embedA: 0.012 * S,
                embedB: 0.010 * S,
                radialSeg: 10,
                parent: animGroup
            });
            legStrut.castShadow = true;

            const foot = makeMesh(`tripod_foot_${tag}`, footGeo, matRubber);
            foot.position.set(dirX * L.tripodReach, 0, dirZ * L.tripodReach);
            animGroup.add(foot);
        }
        footGeo.dispose();
        pinGeo.dispose();
    } else {
        const compactFootGeo = makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.030 * S, 0.010 * S],
            [0.033 * S, 0.026 * S],
            [0.029 * S, 0.044 * S],
            [L.rTube1 + 0.005 * S, L.baseTopY + 0.006 * S],
            [0, L.baseTopY + 0.006 * S]
        ], latheSeg);
        animGroup.add(markNamedPart(makeMesh('monopod_rubber_foot', compactFootGeo, matRubber)));

        const footRingGeo = makeLatheProfile([
            [0, 0.042 * S],
            [0.031 * S, 0.042 * S],
            [0.032 * S, 0.049 * S],
            [0.030 * S, 0.056 * S],
            [0, 0.056 * S]
        ], latheSeg);
        animGroup.add(makeMesh('monopod_foot_accent_ring', footRingGeo, matAccent));

        const spikeCapGeo = makeLatheProfile([
            [0, 0.001 * S],
            [0.012 * S, 0.001 * S],
            [0.015 * S, 0.008 * S],
            [0, 0.008 * S]
        ], latheSeg);
        animGroup.add(makeMesh('monopod_spike_ferrule', spikeCapGeo, matChrome));
    }

    // --- 2. SECTION 1 (Lower Outer Carbon Tube + Flip-Lock #1) ---
    const tube1 = markNamedPart(makeMesh('monopod_tube_1', makeSolidTubeGeo(L.rTube1, L.baseTopY - 0.014 * S, L.seg1TopY), matCarbon));
    animGroup.add(tube1);
    buildFlipLockCollar('lock_collar_1', animGroup, L.seg1TopY - 0.006 * S, L.rTube1);

    // --- 3. SECTION 2 (Prismatic Slide Pivot + Tube 2 + Flip-Lock #2) ---
    const sec2Pivot = markNamedPart(mountPivotAtLocal('section_2_pivot', animGroup, [0, L.seg1TopY, 0], {
        role: 'telescoping_stage',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.slideStep] },
        defaultOpenRatio: extendRatio
    }));
    const sec2Offset = makeOffsetGroup(sec2Pivot, 'section_2_offset', { rot: [0, 0, 0], pos: [0, L.slideCur, 0] });
    const tube2 = makeMesh('monopod_tube_2', makeSolidTubeGeo(L.rTube2, -(L.slideStep + 0.036 * S), L.seg2VisH), matCarbon);
    sec2Offset.add(tube2);
    buildFlipLockCollar('lock_collar_2', sec2Offset, L.seg2VisH - 0.006 * S, L.rTube2);

    // --- 4. SECTION 3 (Prismatic Slide Pivot + Tube 3 + Flip-Lock #3) ---
    const sec3Pivot = markNamedPart(mountPivotAtLocal('section_3_pivot', sec2Offset, [0, L.seg2VisH, 0], {
        role: 'telescoping_stage',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.slideStep] },
        defaultOpenRatio: extendRatio
    }));
    const sec3Offset = makeOffsetGroup(sec3Pivot, 'section_3_offset', { rot: [0, 0, 0], pos: [0, L.slideCur, 0] });
    const tube3 = makeMesh('monopod_tube_3', makeSolidTubeGeo(L.rTube3, -(L.slideStep + 0.036 * S), L.seg3VisH), matCarbon);
    sec3Offset.add(tube3);
    buildFlipLockCollar('lock_collar_3', sec3Offset, L.seg3VisH - 0.006 * S, L.rTube3);

    // --- 5. SECTION 4 (Prismatic Slide Pivot + Upper Shaft + Ergonomic Grip + Brand Plaque + Wrist Strap) ---
    const sec4Pivot = markNamedPart(mountPivotAtLocal('section_4_pivot', sec3Offset, [0, L.seg3VisH, 0], {
        role: 'telescoping_stage',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.slideStep] },
        defaultOpenRatio: extendRatio
    }));
    const sec4Offset = makeOffsetGroup(sec4Pivot, 'section_4_offset', { rot: [0, 0, 0], pos: [0, L.slideCur, 0] });
    const tube4 = makeMesh('monopod_tube_4', makeSolidTubeGeo(L.rTube4, -(L.slideStep + 0.036 * S), L.gripTopY + 0.012 * S), matCarbon);
    sec4Offset.add(tube4);

    const gripBotY = 0.055 * S;
    const gripEndY = gripBotY + L.gripH;
    const gripGeo = makeLatheProfile([
        [0, gripBotY],
        [L.rTube4 + 0.004 * S, gripBotY],
        [L.rGrip * 0.96, gripBotY + 0.014 * S],
        [L.rGrip * 1.03, gripBotY + L.gripH * 0.25],
        [L.rGrip * 0.94, gripBotY + L.gripH * 0.56],
        [L.rGrip * 1.04, gripBotY + L.gripH * 0.86],
        [L.rGrip * 0.96, gripEndY - 0.010 * S],
        [L.rTube4 + 0.004 * S, gripEndY],
        [0, gripEndY]
    ], latheSeg);
    const gripMesh = markNamedPart(makeMesh('monopod_ergonomic_grip', gripGeo, matGrip));
    sec4Offset.add(gripMesh);

    const botFerruleGeo = makeLatheProfile([
        [0, gripBotY - 0.012 * S],
        [L.rTube4 + 0.006 * S, gripBotY - 0.012 * S],
        [L.rGrip * 0.92, gripBotY - 0.002 * S],
        [L.rGrip * 0.92, gripBotY + 0.006 * S],
        [0, gripBotY + 0.006 * S]
    ], latheSeg);
    sec4Offset.add(makeMesh('grip_ferrule_bot', botFerruleGeo, matMetal));

    const topCollarY = gripEndY + 0.016 * S;
    const topFerruleGeo = makeLatheProfile([
        [0, gripEndY - 0.004 * S],
        [L.rGrip * 0.98, gripEndY - 0.004 * S],
        [L.rGrip * 1.04, gripEndY + 0.008 * S],
        [L.rGrip * 1.04, L.gripTopY + 0.004 * S],
        [L.rPanBase * 0.85, L.gripTopY + 0.008 * S],
        [0, L.gripTopY + 0.008 * S]
    ], latheSeg);
    const topFerrule = makeMesh('grip_ferrule_top', topFerruleGeo, matMetal);
    sec4Offset.add(topFerrule);

    const topAccentRingGeo = makeLatheProfile([
        [0, gripEndY + 0.002 * S],
        [L.rGrip * 1.08, gripEndY + 0.002 * S],
        [L.rGrip * 1.10, gripEndY + 0.007 * S],
        [L.rGrip * 1.08, gripEndY + 0.012 * S],
        [0, gripEndY + 0.012 * S]
    ], latheSeg);
    sec4Offset.add(makeMesh('grip_top_accent_ring', topAccentRingGeo, matAccent));

    // Front Brand Spec Plaque + 512px Canvas Decal
    const brandPlaque = makeMesh(
        'monopod_brand_plaque',
        makeRoundedBox(0.032 * S, 0.056 * S, 0.010 * S, 0.0025 * S, 2, L.smooth),
        matMetal
    );
    brandPlaque.position.set(0, gripBotY + L.gripH * 0.72, L.rGrip * 0.92);
    sec4Offset.add(brandPlaque);

    const matBrandDecal = makeCanvasDecal('mat_monopod_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = accentHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(28, 34, w - 56, 26);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MP-400', w * 0.5, h * 0.44, w - 48);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CARBON PRO', w * 0.5, h * 0.60, w - 48);
        ctx2d.fillStyle = glowHex;
        for (let t = 0; t < 5; t++) {
            const ty = h * 0.72 + t * 24;
            ctx2d.fillRect(42, ty, t % 2 === 0 ? w - 84 : (w - 84) * 0.65, 8);
        }
    }, {
        width: 256,
        height: 448,
        roughness: 0.28,
        metalness: 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });
    mountSurfaceDecal('monopod_brand_decal_face', brandPlaque, matBrandDecal, [0.026 * S, 0.048 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: sec4Offset
    });

    // Rear Hex-Tool Clip Bay (Back-3/4 Polish)
    const rearToolBay = makeMesh(
        'monopod_rear_tool_bay',
        makeRecessedPanel(0.024 * S, 0.068 * S, 0.012 * S, 0.004 * S, 0.006 * S, 0.002 * S),
        matMetal
    );
    rearToolBay.rotation.y = Math.PI;
    rearToolBay.position.set(0, gripBotY + L.gripH * 0.50, -(L.rGrip * 0.90));
    sec4Offset.add(rearToolBay);

    const stowedHexKey = makeMesh(
        'monopod_stowed_hex_key',
        makeRoundedBox(0.007 * S, 0.052 * S, 0.007 * S, 0.002 * S, 2, L.smooth),
        matChrome
    );
    stowedHexKey.position.set(0, gripBotY + L.gripH * 0.50, -(L.rGrip * 0.98));
    sec4Offset.add(stowedHexKey);

    // Optional Wrist Lanyard Strap
    if (hasWristStrap) {
        const lug = makeMesh(
            'wrist_strap_lug',
            makeRoundedBox(0.018 * S, 0.014 * S, 0.014 * S, 0.003 * S, 2, L.smooth),
            matMetal
        );
        lug.position.set(-(L.rGrip + 0.004 * S), topCollarY, 0);
        sec4Offset.add(lug);

        const dRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 8, 16);
        const dRing = makeMesh('wrist_strap_dring', dRingGeo, matChrome);
        dRing.position.set(-(L.rGrip + 0.014 * S), topCollarY - 0.003 * S, 0);
        dRing.rotation.y = Math.PI * 0.5;
        sec4Offset.add(dRing);
        dRingGeo.dispose();

        const strapPts = [
            [-(L.rGrip + 0.016 * S), topCollarY - 0.008 * S, 0.004 * S],
            [-(L.rGrip + 0.058 * S), topCollarY - 0.045 * S, 0.022 * S],
            [-(L.rGrip + 0.088 * S), topCollarY - 0.115 * S, 0.028 * S],
            [-(L.rGrip + 0.072 * S), topCollarY - 0.185 * S, 0.002 * S],
            [-(L.rGrip + 0.042 * S), topCollarY - 0.172 * S, -0.024 * S],
            [-(L.rGrip + 0.036 * S), topCollarY - 0.095 * S, -0.022 * S],
            [-(L.rGrip + 0.016 * S), topCollarY - 0.012 * S, -0.004 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 22, 8, {
            profile: 'strap',
            aspect: 0.36,
            widthHint: [0, 1, 0]
        });
        sec4Offset.add(markNamedPart(makeMesh('monopod_wrist_strap', strapGeo, matGrip)));

        const toggle = makeMesh(
            'wrist_strap_toggle',
            makeRoundedBox(0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, L.smooth),
            matAccent
        );
        toggle.position.set(-(L.rGrip + 0.036 * S), topCollarY - 0.032 * S, 0.002 * S);
        toggle.rotation.z = -0.35;
        sec4Offset.add(toggle);
    }

    // --- 6. PAN-TILT FLUID BALL HEAD ---
    const headPanPivot = markNamedPart(mountPivotAtLocal('head_pan_pivot', sec4Offset, [0, L.gripTopY, 0], {
        role: 'pan_turret',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));

    const panBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPanBase * 0.92, 0],
        [L.rPanBase, 0.006 * S],
        [L.rPanBase, 0.028 * S],
        [L.rPanBase * 0.94, 0.034 * S],
        [L.rPanBase * 0.88, 0.038 * S],
        [L.rPanBase * 0.86, 0.068 * S],
        [L.rBall * 1.12, 0.078 * S],
        [0, 0.078 * S]
    ], latheSeg);
    headPanPivot.add(markNamedPart(makeMesh('head_pan_housing', panBaseGeo, matMetal)));

    const panScaleRingGeo = makeLatheProfile([
        [0, 0.011 * S],
        [L.rPanBase * 1.03, 0.011 * S],
        [L.rPanBase * 1.04, 0.017 * S],
        [L.rPanBase * 1.03, 0.023 * S],
        [0, 0.023 * S]
    ], latheSeg);
    headPanPivot.add(makeMesh('head_pan_accent_ring', panScaleRingGeo, matAccent));

    // Main Tension Knob (+X)
    const mainKnobStemGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.016 * S],
        [0.019 * S, 0.019 * S],
        [0.020 * S, 0.040 * S],
        [0.017 * S, 0.044 * S],
        [0, 0.044 * S]
    ], latheSeg);
    const mainKnob = markNamedPart(makeMesh('head_main_lock_knob', mainKnobStemGeo, matGrip));
    mainKnob.rotation.z = -Math.PI * 0.5;
    mainKnob.position.set(L.rPanBase * 0.72, 0.052 * S, 0);
    headPanPivot.add(mainKnob);

    const mainKnobCapGeo = makeLatheProfile([
        [0, 0],
        [0.014 * S, 0],
        [0.015 * S, 0.005 * S],
        [0, 0.005 * S]
    ], latheSeg);
    const mainKnobCap = makeMesh('head_main_knob_cap', mainKnobCapGeo, matAccent);
    mainKnobCap.rotation.z = -Math.PI * 0.5;
    mainKnobCap.position.set(L.rPanBase * 0.72 + 0.042 * S, 0.052 * S, 0);
    headPanPivot.add(mainKnobCap);

    // Pan Lock Knob (-X)
    const panKnobGeo = makeLatheProfile([
        [0, 0],
        [0.008 * S, 0],
        [0.008 * S, 0.012 * S],
        [0.014 * S, 0.015 * S],
        [0.014 * S, 0.030 * S],
        [0.011 * S, 0.033 * S],
        [0, 0.033 * S]
    ], latheSeg);
    const panKnob = makeMesh('head_pan_lock_knob', panKnobGeo, matGrip);
    panKnob.rotation.z = Math.PI * 0.5;
    panKnob.position.set(-(L.rPanBase * 0.78), 0.020 * S, 0.008 * S);
    headPanPivot.add(panKnob);

    // Rear Friction Micro-Dial (-Z)
    const frictionKnob = makeMesh('head_friction_dial', panKnobGeo, matMetal);
    frictionKnob.rotation.x = -Math.PI * 0.5;
    frictionKnob.position.set(0, 0.048 * S, -(L.rPanBase * 0.72));
    headPanPivot.add(frictionKnob);

    // Illuminated Bubble Spirit Level Bezel (+X, -Z shoulder)
    const levelPod = makeMesh(
        'head_spirit_level_pod',
        makeRoundedBox(0.022 * S, 0.014 * S, 0.022 * S, 0.004 * S, 2, L.smooth),
        matMetal
    );
    levelPod.position.set(L.rPanBase * 0.62, 0.034 * S, -(L.rPanBase * 0.62));
    headPanPivot.add(levelPod);

    const levelFluidGeo = makeLatheProfile([
        [0, 0],
        [0.0075 * S, 0],
        [0.0075 * S, 0.004 * S],
        [0, 0.004 * S]
    ], 14);
    const levelFluid = makeMesh('head_spirit_level_fluid', levelFluidGeo, matGlow, false);
    levelFluid.position.set(L.rPanBase * 0.62, 0.040 * S, -(L.rPanBase * 0.62));
    headPanPivot.add(levelFluid);

    const levelLensGeo = new THREE.SphereGeometry(0.0082 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const levelLens = makeMesh('head_spirit_level_lens', levelLensGeo, matGlass, false);
    levelLens.position.set(L.rPanBase * 0.62, 0.041 * S, -(L.rPanBase * 0.62));
    headPanPivot.add(levelLens);
    levelLensGeo.dispose();

    // --- 7. TILT BALL + ARCA-SWISS QUICK-RELEASE CLAMP ---
    const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', headPanPivot, [0, L.ballCenterY, 0], {
        role: 'tilt_head',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-90, 45], z: [-45, 45] }
    }));
    const headTiltOffset = makeOffsetGroup(headTiltPivot, 'head_tilt_offset', { rot: [-0.12, 0, 0], pos: [0, 0, 0] });

    const ballGeo = new THREE.SphereGeometry(L.rBall, 16, 12);
    headTiltOffset.add(makeMesh('head_tilt_ball', ballGeo, matChrome));
    ballGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, L.rBall * 0.65],
        [0.011 * S, L.rBall * 0.65],
        [0.010 * S, L.clampY - 0.006 * S],
        [0.018 * S, L.clampY + 0.004 * S],
        [0, L.clampY + 0.004 * S]
    ], latheSeg);
    headTiltOffset.add(makeMesh('head_ball_neck', neckGeo, matMetal));

    const clampBase = markNamedPart(makeMesh(
        'head_arca_clamp',
        makeRoundedBox(0.094 * S, 0.022 * S, 0.070 * S, 0.005 * S, 2, L.smooth),
        matMetal
    ));
    clampBase.position.set(0, L.clampY + 0.006 * S, 0);
    headTiltOffset.add(clampBase);

    for (const sx of [-1, 1]) {
        const jawRail = makeMesh(
            `head_clamp_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.014 * S, 0.014 * S, 0.068 * S, 0.003 * S, 2, L.smooth),
            matMetal
        );
        jawRail.position.set(sx * 0.042 * S, L.clampY + 0.016 * S, 0);
        headTiltOffset.add(jawRail);
    }

    const clampKnob = makeMesh('head_clamp_screw_knob', panKnobGeo, matGrip);
    clampKnob.rotation.z = -Math.PI * 0.5;
    clampKnob.position.set(0.044 * S, L.clampY + 0.006 * S, 0);
    headTiltOffset.add(clampKnob);

    const safetyBtn = makeMesh(
        'head_clamp_safety_btn',
        makeRoundedBox(0.014 * S, 0.010 * S, 0.012 * S, 0.0025 * S, 2, L.smooth),
        matAccent
    );
    safetyBtn.position.set(-0.048 * S, L.clampY + 0.006 * S, 0.014 * S);
    headTiltOffset.add(safetyBtn);

    const statusLed = makeMesh(
        'head_lock_status_led',
        makeRoundedBox(0.016 * S, 0.005 * S, 0.005 * S, 0.0015 * S, 2, L.smooth),
        matGlow,
        false
    );
    statusLed.position.set(0.026 * S, L.clampY + 0.006 * S, 0.036 * S);
    headTiltOffset.add(statusLed);

    // Quick-Release Dovetail Plate + Rubber Pads + 1/4"-20 Camera Screw
    const qrPlate = markNamedPart(makeMesh(
        'head_qr_plate',
        makeRoundedBox(0.068 * S, 0.014 * S, 0.058 * S, 0.0035 * S, 2, L.smooth),
        matCarbon
    ));
    qrPlate.position.set(0, L.clampY + 0.020 * S, 0);
    headTiltOffset.add(qrPlate);

    for (const sz of [-1, 1]) {
        const pad = makeMesh(
            `qr_rubber_pad_${sz > 0 ? 'f' : 'b'}`,
            makeRoundedBox(0.056 * S, 0.005 * S, 0.015 * S, 0.0015 * S, 2, L.smooth),
            matRubber
        );
        pad.position.set(0, L.clampY + 0.028 * S, sz * 0.016 * S);
        headTiltOffset.add(pad);
    }

    const mountScrewGeo = makeLatheProfile([
        [0, L.clampY + 0.026 * S],
        [0.010 * S, L.clampY + 0.026 * S],
        [0.010 * S, L.clampY + 0.031 * S],
        [0.0052 * S, L.clampY + 0.032 * S],
        [0.0052 * S, L.clampY + 0.046 * S],
        [0.0040 * S, L.clampY + 0.048 * S],
        [0, L.clampY + 0.048 * S]
    ], latheSeg);
    headTiltOffset.add(markNamedPart(makeMesh('head_camera_mount_screw', mountScrewGeo, matChrome)));

    // --- 8. SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('label_anchor', sec4Offset, [0, L.gripTopY + 0.24 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('camera_mount', headTiltOffset, [0, L.qrPlateTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_monopod_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headTiltOffset, { name: 'col_monopod_head', type: 'box', parentNode: headTiltOffset, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}