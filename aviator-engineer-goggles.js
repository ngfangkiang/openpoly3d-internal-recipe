// Asset: aviator_engineer_goggles | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (face_wear) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'aviator_engineer_goggles',
    name: 'Aviator Engineer Goggles',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'flip_up_optics', 'foldable_temples'],
    sceneTags: ['goggles', 'eyewear', 'wearable', 'face_wear', 'aviator', 'tactical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_aviator', options: ['brass_aviator', 'tactical_nvg', 'alpine_glacier'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasFlipLoupe: { type: 'boolean', group: 'structure', default: true },
        hasSideLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Aviator Hero', values: { colorway: 'brass_aviator', fitClearance: 1.0, openAmount: 0.0, hasFlipLoupe: true, hasSideLamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Alpine', values: { colorway: 'alpine_glacier', fitClearance: 0.95, openAmount: 0.0, hasFlipLoupe: false, hasSideLamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Helm Fit', values: { colorway: 'brass_aviator', fitClearance: 1.2, openAmount: 0.0, hasFlipLoupe: true, hasSideLamp: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night NVG Half-Flip', values: { colorway: 'tactical_nvg', fitClearance: 1.05, openAmount: 0.5, hasFlipLoupe: true, hasSideLamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flipped Tactical', values: { colorway: 'tactical_nvg', fitClearance: 1.0, openAmount: 1.0, hasFlipLoupe: true, hasSideLamp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['aviator_leather_cap', 'tactical_half_mask', 'field_engineer_backpack', 'brass_compass_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_aviator', 'tactical_nvg', 'alpine_glacier'], 'brass_aviator');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasFlipLoupe = options.hasFlipLoupe !== undefined ? Boolean(options.hasFlipLoupe) : true;
    const hasSideLamp = options.hasSideLamp !== undefined ? Boolean(options.hasSideLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasFlipLoupe, hasSideLamp, nightMode, scale: S });

    const PALETTES = {
        brass_aviator: { metal: '#D4A24C', leather: '#5A3A22', strap: '#8C6843', trim: '#3A414A', glass: '#8FD3F4', glow: '#FF9E2C' },
        tactical_nvg: { metal: '#47505C', leather: '#2E333B', strap: '#3F4D3E', trim: '#22262C', glass: '#58E6A0', glow: '#39FF88' },
        alpine_glacier: { metal: '#B8C4D0', leather: '#2B4C7E', strap: '#C93B4B', trim: '#525964', glass: '#9EE2FF', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_aviator;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = Math.max(0.205, clr.templeHalfW || 0.215) * S;
    const templeLen = Math.max(0.25, clr.templeLen || 0.27) * S;
    const bridgeZ = Math.max(0.018, clr.bridgeZ || 0.022) * S;

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        frameZ: bridgeZ,
        browY: 0.068 * S,
        eyeOffsetX: Math.min(templeHalfW * 0.44, 0.094 * S),
        rCup: 0.064 * S,
        rLens: 0.050 * S,
        cupDepth: 0.054 * S,
        rLoupe: 0.036 * S,
        rLamp: 0.024 * S,
        rPin: 0.008 * S,
        strapBackZ: bridgeZ - templeLen - 0.075 * S
    });

    const matMetal = makeMat('mat_goggle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_goggle_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matStrap = makeMat('mat_goggle_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_goggle_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72, microKind: 'knurled_grip'
    });
    const matGlass = makeMat('mat_goggle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.42, depthWrite: false, renderOrder: 2
    });
    const matGlow = makeMat('mat_goggle_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.10,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matReticle = makeCanvasDecal('mat_optic_reticle', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#141B22';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.36, 0, Math.PI * 2);
        ctx.moveTo(cx - rad * 0.72, cy);
        ctx.lineTo(cx - rad * 0.42, cy);
        ctx.moveTo(cx + rad * 0.42, cy);
        ctx.lineTo(cx + rad * 0.72, cy);
        ctx.moveTo(cx, cy - rad * 0.72);
        ctx.lineTo(cx, cy - rad * 0.42);
        ctx.moveTo(cx, cy + rad * 0.42);
        ctx.lineTo(cx, cy + rad * 0.72);
        ctx.stroke();
        ctx.fillStyle = pal.glow;
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('OPT-05', cx, cy + rad * 0.66, rad * 1.1);
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.12,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.15, nightUseAccent: true, renderOrder: 1
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_aviator;
        if (matByName.mat_goggle_metal) matByName.mat_goggle_metal.color.set(p.metal);
        if (matByName.mat_goggle_leather) matByName.mat_goggle_leather.color.set(p.leather);
        if (matByName.mat_goggle_strap) matByName.mat_goggle_strap.color.set(p.strap);
        if (matByName.mat_goggle_trim) matByName.mat_goggle_trim.color.set(p.trim);
        if (matByName.mat_goggle_glass) matByName.mat_goggle_glass.color.set(p.glass);
        if (matByName.mat_goggle_glow) {
            matByName.mat_goggle_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_goggle_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_goggle_glow, p.glow, 1.45);
        }
        if (matByName.mat_optic_reticle) {
            setDayEmissive(matByName.mat_optic_reticle, p.glow, 0.12);
            setNightEmissive(matByName.mat_optic_reticle, p.glow, 1.15);
        }
    });

    // --- 1. Stationary Brow Anchor & Nose Bridge Chassis (animGroup) ---
    const browPts = [
        [-L.templeHalfW, L.browY * 0.42, L.frameZ - 0.018 * S],
        [-L.templeHalfW * 0.72, L.browY * 0.88, L.frameZ + 0.004 * S],
        [0, L.browY, L.frameZ + 0.012 * S],
        [L.templeHalfW * 0.72, L.browY * 0.88, L.frameZ + 0.004 * S],
        [L.templeHalfW, L.browY * 0.42, L.frameZ - 0.018 * S]
    ];
    const browBar = markNamedPart(makeMesh('brow_chassis_bar', makeTaperedTube(browPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S], 18, 8, { profile: 'strap', aspect: 0.65 }), matTrim));
    animGroup.add(browBar);

    const noseSaddle = makeMesh('nose_bridge_saddle', makeRoundedBox(0.044 * S, 0.026 * S, 0.028 * S, 0.008 * S, 2, 2.4), matLeather);
    noseSaddle.position.set(0, 0.006 * S, L.frameZ - 0.006 * S);
    const noseStalk = makeMesh('nose_bridge_stalk', makeRoundedBox(0.022 * S, L.browY, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
    noseStalk.position.set(0, L.browY * 0.5, L.frameZ + 0.002 * S);
    animGroup.add(noseSaddle, noseStalk);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const browBracket = makeMesh(`brow_hinge_bracket_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.5), matMetal);
        browBracket.position.set(sgn * 0.036 * S, L.browY, L.frameZ + 0.014 * S);
        const knuckle = makeMesh(`temple_knuckle_${side}`, makeRoundedBox(0.026 * S, 0.030 * S, 0.030 * S, 0.007 * S, 2, 2.4), matMetal);
        knuckle.position.set(sgn * L.templeHalfW, L.browY * 0.42, L.frameZ - 0.018 * S);
        animGroup.add(browBracket, knuckle);
    }

    const hingePinGeo = makeLatheProfile([
        [0, -0.052 * S], [L.rPin, -0.052 * S], [L.rPin, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const hingePin = makeMesh('brow_hinge_pin', hingePinGeo, matTrim);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, L.browY, L.frameZ + 0.016 * S);
    animGroup.add(hingePin);

    // --- 2. Articulated Flip-Up Goggle Frame (frame_flip_pivot) ---
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browY, L.frameZ + 0.016 * S], {
        role: 'optics_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: 0
    }));
    const flipRad = -openAmount * (88 * Math.PI / 180);
    const frameHost = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [flipRad, 0, 0] });

    const centerBridge = makeMesh('frame_center_bridge', makeRoundedBox(L.eyeOffsetX * 1.15, 0.028 * S, 0.020 * S, 0.006 * S, 2, 2.4), matMetal);
    centerBridge.position.set(0, -L.browY + 0.010 * S, 0.008 * S);
    const noseGuard = makeMesh('frame_nose_guard', makeCurvedPatch(0.052 * S, 0.034 * S, 0.007 * S, 10.0 / S, 4.0 / S, { segX: 8, segY: 4, oval: 0.7 }), matLeather);
    noseGuard.position.set(0, -L.browY - 0.014 * S, 0.016 * S);
    frameHost.add(centerBridge, noseGuard);

    // Shared watertight cup, bezel, cushion, backing & lens profiles
    const cupGeo = makeLatheProfile([
        [0, -L.cupDepth * 0.5],
        [L.rCup * 0.90, -L.cupDepth * 0.5],
        [L.rCup, -L.cupDepth * 0.36],
        [L.rCup * 1.03, -L.cupDepth * 0.05],
        [L.rCup * 1.03, L.cupDepth * 0.32],
        [L.rCup * 0.96, L.cupDepth * 0.5],
        [L.rLens * 1.02, L.cupDepth * 0.5],
        [L.rLens, L.cupDepth * 0.10],
        [0, L.cupDepth * 0.10]
    ], 22);

    const bezelGeo = makeLatheProfile([
        [0, -0.009 * S],
        [L.rCup * 1.09, -0.009 * S],
        [L.rCup * 1.12, 0],
        [L.rCup * 1.07, 0.011 * S],
        [L.rLens * 1.02, 0.011 * S],
        [L.rLens * 1.02, -0.004 * S],
        [0, -0.004 * S]
    ], 22);

    const cushionGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rCup * 0.96, -0.014 * S],
        [L.rCup * 1.06, -0.004 * S],
        [L.rCup * 1.04, 0.012 * S],
        [L.rCup * 0.84, 0.012 * S],
        [0, 0.012 * S]
    ], 20);

    const lensGeo = makeLatheProfile([
        [0, -0.003 * S],
        [L.rLens * 0.98, -0.003 * S],
        [L.rLens * 0.96, 0.005 * S],
        [L.rLens * 0.68, 0.014 * S],
        [L.rLens * 0.32, 0.018 * S],
        [0, 0.019 * S]
    ], 20);

    const backingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        backingPts.push([Math.cos(a) * L.rLens * 0.92, Math.sin(a) * L.rLens * 0.92]);
    }
    const backingGeo = makeBeveledExtrude(backingPts, 0.008 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cx = sgn * L.eyeOffsetX;
        const cy = -L.browY;
        const cz = 0.012 * S;

        const hingeArm = makeMesh(`frame_hinge_arm_${side}`, makeRoundedBox(0.020 * S, L.browY * 0.85, 0.018 * S, 0.005 * S, 2, 2.4), matMetal);
        hingeArm.position.set(sgn * 0.036 * S, -L.browY * 0.35, 0.004 * S);
        hingeArm.rotation.z = sgn * -0.45;
        frameHost.add(hingeArm);

        const cup = markNamedPart(makeMesh(`goggle_cup_${side}`, cupGeo, matMetal));
        cup.rotation.x = Math.PI * 0.5;
        cup.position.set(cx, cy, cz);
        frameHost.add(cup);

        const bezel = makeMesh(`goggle_bezel_${side}`, bezelGeo, matTrim);
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(cx, cy, cz + L.cupDepth * 0.44);
        frameHost.add(bezel);

        const cushion = makeMesh(`goggle_cushion_${side}`, cushionGeo, matLeather);
        cushion.rotation.x = Math.PI * 0.5;
        cushion.position.set(cx, cy, cz - L.cupDepth * 0.48);
        frameHost.add(cushion);

        const backing = makeMesh(`goggle_backing_${side}`, backingGeo, matTrim);
        backing.position.set(cx, cy, cz + L.cupDepth * 0.16);
        frameHost.add(backing);

        mountSurfaceDecal(`goggle_reticle_${side}`, backing, matReticle, [L.rLens * 1.65, L.rLens * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: frameHost
        });

        const lens = markNamedPart(makeMesh(`goggle_lens_${side}`, lensGeo, matGlass, false));
        lens.rotation.x = Math.PI * 0.5;
        lens.position.set(cx, cy, cz + L.cupDepth * 0.42);
        frameHost.add(lens);

        const ventTop = makeMesh(`goggle_vent_top_${side}`, makeRoundedBox(0.026 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.4), matTrim);
        ventTop.position.set(cx, cy + L.rCup * 0.98, cz);
        const ventBot = makeMesh(`goggle_vent_bot_${side}`, makeRoundedBox(0.026 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.4), matTrim);
        ventBot.position.set(cx, cy - L.rCup * 0.98, cz);
        const rivet = makeMesh(`bridge_rivet_${side}`, makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.5), matTrim);
        rivet.position.set(sgn * 0.024 * S, cy + 0.010 * S, 0.018 * S);
        frameHost.add(ventTop, ventBot, rivet);
    }

    // --- 3. Optional Asymmetric Right-Eye Magnifying Loupe (hasFlipLoupe) ---
    if (hasFlipLoupe) {
        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', frameHost, [-L.eyeOffsetX - L.rCup * 0.98, -L.browY + 0.018 * S, 0.012 * S + L.cupDepth * 0.42], {
            role: 'loupe_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 0] }
        }));
        const loupeHost = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0, -0.18] });

        const loupeCollar = makeMesh('loupe_hinge_collar', makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal);
        const loupeArm = makeMesh('loupe_swing_arm', makeRoundedBox(L.rCup * 0.95, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matTrim);
        loupeArm.position.set(L.rCup * 0.48, -0.010 * S, 0.014 * S);
        loupeArm.rotation.z = -0.18;

        const loupeBarrelGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rLoupe, -0.016 * S], [L.rLoupe * 1.10, -0.002 * S],
            [L.rLoupe * 1.06, 0.018 * S], [L.rLoupe * 0.78, 0.018 * S], [L.rLoupe * 0.78, 0.002 * S], [0, 0.002 * S]
        ], 18);
        const loupeBarrel = makeMesh('loupe_barrel', loupeBarrelGeo, matMetal);
        loupeBarrel.rotation.x = Math.PI * 0.5;
        loupeBarrel.position.set(L.rCup * 0.96, -0.018 * S, 0.024 * S);

        const loupeGlassGeo = makeLatheProfile([
            [0, -0.002 * S], [L.rLoupe * 0.76, -0.002 * S], [L.rLoupe * 0.62, 0.009 * S], [0, 0.012 * S]
        ], 16);
        const loupeGlass = makeMesh('loupe_lens_glass', loupeGlassGeo, matGlass, false);
        loupeGlass.rotation.x = Math.PI * 0.5;
        loupeGlass.position.set(L.rCup * 0.96, -0.018 * S, 0.036 * S);

        const loupeRing = makeMesh('loupe_glow_ring', makeLatheProfile([
            [0, -0.004 * S], [L.rLoupe * 0.88, -0.004 * S], [L.rLoupe * 0.88, 0.004 * S], [0, 0.004 * S]
        ], 16), matGlow);
        loupeRing.rotation.x = Math.PI * 0.5;
        loupeRing.position.set(L.rCup * 0.96, -0.018 * S, 0.014 * S);

        loupeHost.add(loupeCollar, loupeArm, loupeBarrel, loupeGlass, loupeRing);
    }

    // --- 4. Foldable Temple Arms & Rear Interlocking Head Strap (temple_l/r_pivot) ---
    const templeLPivot = markNamedPart(mountPivotAtLocal('temple_l_pivot', animGroup, [L.templeHalfW, L.browY * 0.42, L.frameZ - 0.018 * S], {
        role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 90] }
    }));
    const templeRPivot = markNamedPart(mountPivotAtLocal('temple_r_pivot', animGroup, [-L.templeHalfW, L.browY * 0.42, L.frameZ - 0.018 * S], {
        role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 0] }
    }));

    const backSpanZ = L.strapBackZ - (L.frameZ - 0.018 * S);
    for (const [side, pivot] of [['l', templeLPivot], ['r', templeRPivot]]) {
        const sgn = side === 'l' ? 1 : -1;
        const armPts = [
            [0, 0, 0.008 * S],
            [sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.42],
            [sgn * 0.002 * S, -0.006 * S, -L.templeLen * 0.82],
            [-sgn * L.templeHalfW * 0.34, -0.014 * S, backSpanZ * 0.88],
            [-sgn * (L.templeHalfW - 0.012 * S), -0.016 * S, backSpanZ]
        ];
        const armMesh = markNamedPart(makeMesh(`temple_strap_${side}`, makeTaperedTube(armPts, [0.016 * S, 0.018 * S, 0.019 * S, 0.020 * S, 0.020 * S], 22, 8, { profile: 'strap', aspect: 0.42 }), matStrap));
        pivot.add(armMesh);

        const buckle = makeMesh(`temple_buckle_${side}`, makeRoundedBox(0.016 * S, 0.040 * S, 0.032 * S, 0.005 * S, 2, 2.4), matMetal);
        buckle.position.set(sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.38);
        const earPad = makeMesh(`temple_ear_pad_${side}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.064 * S, 0.006 * S, 2, 2.5), matLeather);
        earPad.position.set(sgn * 0.002 * S, -0.005 * S, -L.templeLen * 0.68);
        const claspHalf = makeMesh(`rear_clasp_${side}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4), matTrim);
        claspHalf.position.set(-sgn * (L.templeHalfW - 0.018 * S), -0.016 * S, backSpanZ);
        pivot.add(buckle, earPad, claspHalf);
    }

    // Asymmetric right-temple tension dial
    const dialGeo = makeLatheProfile([
        [0, -0.008 * S], [0.018 * S, -0.008 * S], [0.020 * S, 0], [0.017 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const tensionDial = makeMesh('temple_tension_dial_r', dialGeo, matMetal);
    tensionDial.rotation.z = Math.PI * 0.5;
    tensionDial.position.set(-0.014 * S, 0.002 * S, -L.templeLen * 0.38);
    templeRPivot.add(tensionDial);

    // --- 5. Optional Asymmetric Left-Temple Side Micro-Lamp (hasSideLamp) ---
    if (hasSideLamp) {
        const lampMount = makeMesh('side_lamp_mount', makeRoundedBox(0.026 * S, 0.028 * S, 0.036 * S, 0.006 * S, 2, 2.4), matTrim);
        lampMount.position.set(0.018 * S, 0.008 * S, -0.048 * S);

        const lampBodyGeo = makeLatheProfile([
            [0, -0.032 * S], [L.rLamp * 0.86, -0.032 * S], [L.rLamp, -0.018 * S],
            [L.rLamp * 1.08, 0.016 * S], [L.rLamp * 1.02, 0.032 * S], [L.rLamp * 0.78, 0.032 * S], [0, 0.020 * S]
        ], 16);
        const lampBody = markNamedPart(makeMesh('side_lamp_body', lampBodyGeo, matMetal));
        lampBody.rotation.x = Math.PI * 0.5;
        lampBody.position.set(0.034 * S, 0.012 * S, -0.032 * S);

        const lampEmitterGeo = makeLatheProfile([
            [0, -0.004 * S], [L.rLamp * 0.72, -0.004 * S], [L.rLamp * 0.58, 0.006 * S], [0, 0.008 * S]
        ], 14);
        const lampEmitter = makeMesh('side_lamp_emitter', lampEmitterGeo, matGlow);
        lampEmitter.rotation.x = Math.PI * 0.5;
        lampEmitter.position.set(0.034 * S, 0.012 * S, -0.006 * S);

        const lampLensGeo = makeLatheProfile([
            [0, -0.002 * S], [L.rLamp * 0.80, -0.002 * S], [L.rLamp * 0.56, 0.008 * S], [0, 0.010 * S]
        ], 14);
        const lampLens = makeMesh('side_lamp_lens', lampLensGeo, matGlass, false);
        lampLens.rotation.x = Math.PI * 0.5;
        lampLens.position.set(0.034 * S, 0.012 * S, 0.002 * S);

        const cablePts = [
            [0.030 * S, 0.010 * S, -0.062 * S],
            [0.018 * S, -0.008 * S, -0.095 * S],
            [0.008 * S, -0.004 * S, -L.templeLen * 0.42]
        ];
        const lampCable = makeMesh('side_lamp_cable', makeTaperedTube(cablePts, [0.005 * S, 0.0045 * S, 0.0045 * S], 10, 6), matTrim);
        templeLPivot.add(lampMount, lampBody, lampEmitter, lampLens, lampCable);
    }

    // --- 6. Sockets & Colliders ---
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_goggles_front', type: 'box', parentNode: frameHost,
        center: [0, -L.browY, 0.014 * S],
        halfExtents: [L.eyeOffsetX + L.rCup * 1.12, L.rCup * 1.15, L.cupDepth * 0.72],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_l', type: 'box', parentNode: templeLPivot,
        center: [-L.templeHalfW * 0.35, -0.006 * S, backSpanZ * 0.5],
        halfExtents: [L.templeHalfW * 0.55, 0.032 * S, Math.abs(backSpanZ) * 0.52],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_temple_r', type: 'box', parentNode: templeRPivot,
        center: [L.templeHalfW * 0.35, -0.006 * S, backSpanZ * 0.5],
        halfExtents: [L.templeHalfW * 0.55, 0.032 * S, Math.abs(backSpanZ) * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}