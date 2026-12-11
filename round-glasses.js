// Asset: round_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'round_glasses',
    name: 'Scholar Round Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples'],
    sceneTags: ['glasses', 'eyewear', 'wearable', 'face_wear', 'scholar', 'retro'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'antique_brass', options: ['antique_brass', 'tortoiseshell_gold', 'obsidian_silver', 'rose_artisan'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        lensRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasFlipClip: { type: 'boolean', group: 'structure', default: false },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Antique Scholar', values: { colorway: 'antique_brass', fitClearance: 1.0, lensRatio: 1.0, hasFlipClip: false, foldAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Compact', values: { colorway: 'obsidian_silver', fitClearance: 0.9, lensRatio: 0.85, hasFlipClip: false, foldAmount: 0.8, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Sun-Clip', values: { colorway: 'tortoiseshell_gold', fitClearance: 1.15, lensRatio: 1.2, hasFlipClip: true, foldAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Optics', values: { colorway: 'obsidian_silver', fitClearance: 1.0, lensRatio: 1.05, hasFlipClip: true, foldAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rose Artisan', values: { colorway: 'rose_artisan', fitClearance: 1.05, lensRatio: 1.15, hasFlipClip: false, foldAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scholar_beret', 'brass_monocle', 'aviator_goggles', 'leather_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeFaceted,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['antique_brass', 'tortoiseshell_gold', 'obsidian_silver', 'rose_artisan'], 'antique_brass');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const lensRatio = clamp(options.lensRatio, 0.85, 1.2, 1.0);
    const hasFlipClip = Boolean(options.hasFlipClip);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lensRatio, hasFlipClip, foldAmount, nightMode, scale: S });

    const PALETTES = {
        antique_brass: { frame: '#D4A24C', trim: '#6E4726', hardware: '#E8C57B', grip: '#4A311E', lens: '#C8ECFA', sun: '#3D5245', optic: '#FF9E2C' },
        tortoiseshell_gold: { frame: '#8A4F24', trim: '#D4A24C', hardware: '#E5BC6A', grip: '#5A341A', lens: '#D2F0FB', sun: '#5C3D24', optic: '#FF9E2C' },
        obsidian_silver: { frame: '#3A414A', trim: '#B8C4D0', hardware: '#CFD8E3', grip: '#2B3038', lens: '#BFE4F8', sun: '#2A3342', optic: '#00E5FF' },
        rose_artisan: { frame: '#C98A7A', trim: '#7A4248', hardware: '#E6B5A8', grip: '#593238', lens: '#D8F1FC', sun: '#523446', optic: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.antique_brass;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = Math.max(0.165, clr.templeHalfW || 0.205) * S;
    const templeLen = Math.max(0.22, clr.templeLen || 0.28) * S;
    const frameZ = Math.max(0.018, clr.bridgeZ || 0.024) * S;
    const bridgeHalfW = 0.024 * S;
    const rLens = Math.min(0.068 * S * lensRatio, (templeHalfW - bridgeHalfW - 0.018 * S) * 0.48);

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        templeStraightLen: templeLen * 0.72,
        frameZ,
        bridgeHalfW,
        rLens,
        lensCx: bridgeHalfW + rLens,
        rRimOuter: 0.0082 * S,
        rRimInner: 0.0046 * S,
        rLensDisc: rLens - 0.003 * S,
        hingeY: rLens * 0.22,
        hingeZ: frameZ - 0.012 * S,
        browY: rLens * 0.94,
        clipPivotY: rLens * 0.96,
        clipOffsetZ: 0.015 * S
    });

    const matFrame = makeMat('mat_glasses_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_glasses_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.48, metalness: 0.06, microKind: 'leather'
    });
    const matHardware = makeMat('mat_glasses_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGrip = makeMat('mat_glasses_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matPad = makeMat('mat_nose_pad', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.62, metalness: 0.02
    });
    const matLens = makeMat('mat_glasses_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matSunLens = makeMat('mat_clip_sun_lens', 'glass_clear', {
        color: pal.sun, roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matOptic = makeMat('mat_optic_pip', 'emissive_core', {
        color: pal.optic, roughness: 0.12, metalness: 0.10,
        emissive: pal.optic, emissiveIntensity: nightMode ? 1.5 : 0.18,
        dayEmissive: pal.optic, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.optic, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
        if (matByName.mat_glasses_frame) matByName.mat_glasses_frame.color.set(p.frame);
        if (matByName.mat_glasses_trim) matByName.mat_glasses_trim.color.set(p.trim);
        if (matByName.mat_glasses_hardware) matByName.mat_glasses_hardware.color.set(p.hardware);
        if (matByName.mat_glasses_grip) matByName.mat_glasses_grip.color.set(p.grip);
        if (matByName.mat_glasses_lens) matByName.mat_glasses_lens.color.set(p.lens);
        if (matByName.mat_clip_sun_lens) matByName.mat_clip_sun_lens.color.set(p.sun);
        if (matByName.mat_optic_pip) {
            matByName.mat_optic_pip.color.set(p.optic);
            setDayEmissive(matByName.mat_optic_pip, p.optic, 0.18);
            setNightEmissive(matByName.mat_optic_pip, p.optic, 1.5);
        }
    });

    const ringPts = (radius, segs = 28) => {
        const out = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            out.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
        }
        return out;
    };

    const makeLensGeo = (rDisc) => {
        const geo = makeLatheProfile([
            [0, -0.0018 * S],
            [rDisc * 0.58, -0.0014 * S],
            [rDisc, -0.0009 * S],
            [rDisc, 0.0009 * S],
            [rDisc * 0.58, 0.0022 * S],
            [0, 0.0030 * S]
        ], 24);
        geo.rotateX(Math.PI * 0.5);
        return geo;
    };

    const frameGroup = markNamedPart(makeGroup('frame_front'));
    animGroup.add(frameGroup);

    const bridgeArchPts = [
        [L.bridgeHalfW + 0.006 * S, 0.004 * S, L.frameZ],
        [L.bridgeHalfW * 0.55, 0.017 * S, L.frameZ + 0.005 * S],
        [0, 0.022 * S, L.frameZ + 0.007 * S],
        [-L.bridgeHalfW * 0.55, 0.017 * S, L.frameZ + 0.005 * S],
        [-L.bridgeHalfW - 0.006 * S, 0.004 * S, L.frameZ]
    ];
    frameGroup.add(markNamedPart(makeMesh('bridge_arch', makeTaperedTube(bridgeArchPts, 0.0058 * S, 16, 8), matFrame)));

    const browSpanX = L.lensCx - L.rLens * 0.36;
    const browBarPts = [
        [browSpanX, L.browY - 0.004 * S, L.frameZ],
        [browSpanX * 0.45, L.browY + 0.004 * S, L.frameZ + 0.005 * S],
        [0, L.browY + 0.006 * S, L.frameZ + 0.006 * S],
        [-browSpanX * 0.45, L.browY + 0.004 * S, L.frameZ + 0.005 * S],
        [-browSpanX, L.browY - 0.004 * S, L.frameZ]
    ];
    frameGroup.add(markNamedPart(makeMesh('brow_bar', makeTaperedTube(browBarPts, 0.0046 * S, 16, 8), matHardware)));

    const bridgeCrest = makeMesh('bridge_crest', makeRoundedBox(0.018 * S, 0.012 * S, 0.011 * S, 0.0035 * S, 2, 2.4), matHardware);
    bridgeCrest.position.set(0, L.browY + 0.006 * S, L.frameZ + 0.006 * S);
    frameGroup.add(bridgeCrest);

    const outerRingGeo = makeTaperedTube(ringPts(L.rLens, 28), L.rRimOuter, 36, 10, { closed: true, profile: 'round' });
    const innerRingGeo = makeTaperedTube(ringPts(L.rLens - L.rRimOuter * 0.62, 28), L.rRimInner, 32, 8, { closed: true, profile: 'round' });
    const lensGeo = makeLensGeo(L.rLensDisc);
    const barrelGeo = makeLatheProfile([
        [0, -0.011 * S],
        [0.0068 * S, -0.011 * S],
        [0.0074 * S, -0.006 * S],
        [0.0074 * S, 0.006 * S],
        [0.0068 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 12);

    const templePivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const rimOuter = markNamedPart(makeMesh(`rim_outer_${side}`, outerRingGeo.clone(), matFrame));
        rimOuter.position.set(sgn * L.lensCx, 0, L.frameZ);
        frameGroup.add(rimOuter);

        const rimInner = makeMesh(`rim_inner_${side}`, innerRingGeo.clone(), matTrim);
        rimInner.position.set(sgn * L.lensCx, 0, L.frameZ + 0.0018 * S);
        frameGroup.add(rimInner);

        const lensMesh = markNamedPart(makeMesh(`lens_${side}`, lensGeo.clone(), matLens, false));
        lensMesh.position.set(sgn * L.lensCx, 0, L.frameZ);
        frameGroup.add(lensMesh);

        const opticPip = makeMesh(`optic_pip_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)), matOptic, false);
        opticPip.position.set(sgn * (L.lensCx + L.rLens * 0.72), L.rLens * 0.70, L.frameZ + 0.006 * S);
        frameGroup.add(opticPip);

        const noseArmPts = [
            [sgn * (L.bridgeHalfW + 0.004 * S), -0.010 * S, L.frameZ],
            [sgn * (L.bridgeHalfW * 0.88), -0.018 * S, L.frameZ - 0.012 * S],
            [sgn * (L.bridgeHalfW * 0.62), -0.020 * S, L.frameZ - 0.021 * S]
        ];
        frameGroup.add(makeMesh(`nose_arm_${side}`, makeTaperedTube(noseArmPts, [0.0030 * S, 0.0024 * S], 10, 6), matHardware));

        const nosePad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.011 * S, 0.024 * S, 0.007 * S, 0.0032 * S, 2, 2.5), matPad);
        nosePad.position.set(sgn * (L.bridgeHalfW * 0.56), -0.020 * S, L.frameZ - 0.022 * S);
        nosePad.rotation.set(0.14, sgn * 0.52, -sgn * 0.12);
        frameGroup.add(nosePad);

        const rimAttachX = L.lensCx + Math.sqrt(Math.max(0.0001, L.rLens * L.rLens - L.hingeY * L.hingeY)) - 0.005 * S;
        const endpiecePts = [
            [sgn * rimAttachX, L.hingeY, L.frameZ],
            [sgn * (L.templeHalfW - 0.004 * S), L.hingeY, L.frameZ - 0.002 * S],
            [sgn * L.templeHalfW, L.hingeY, L.hingeZ]
        ];
        frameGroup.add(makeMesh(`endpiece_${side}`, makeTaperedTube(endpiecePts, 0.0068 * S, 12, 8, { profile: 'strap', aspect: 1.55 }), matFrame));

        const endCap = makeMesh(`endpiece_cap_${side}`, makeRoundedBox(0.016 * S, 0.017 * S, 0.012 * S, 0.004 * S, 2, 2.4), matTrim);
        endCap.position.set(sgn * (L.templeHalfW - 0.008 * S), L.hingeY, L.frameZ + 0.002 * S);
        frameGroup.add(endCap);

        const endPin = makeMesh(`endpiece_pin_${side}`, makeRoundedBox(0.007 * S, 0.007 * S, 0.006 * S, 0.0022 * S, 2, 2.3), matHardware);
        endPin.position.set(sgn * (L.templeHalfW - 0.008 * S), L.hingeY, L.frameZ + 0.008 * S);
        frameGroup.add(endPin);

        const hingeBarrel = makeMesh(`hinge_barrel_${side}`, barrelGeo.clone(), matHardware);
        hingeBarrel.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        frameGroup.add(hingeBarrel);

        const limitsY = side === 'l' ? [0, 90] : [-90, 0];
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY, L.hingeZ], {
            role: 'eyewear_temple', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: limitsY }, defaultOpenRatio: foldAmount
        }));
        templePivots[side] = templePivot;

        const foldRad = side === 'l' ? (foldAmount * 84 * Math.PI) / 180 : (-foldAmount * 74 * Math.PI) / 180;
        const templeHost = makeOffsetGroup(templePivot, `temple_${side}_fold_offset`, { rot: [0, foldRad, 0] });

        const clevis = makeMesh(`temple_clevis_${side}`, makeRoundedBox(0.011 * S, 0.015 * S, 0.020 * S, 0.0035 * S, 2, 2.4), matHardware);
        clevis.position.set(0, 0, -0.008 * S);
        templeHost.add(clevis);

        const armPts = [
            [0, 0, -0.005 * S],
            [sgn * 0.005 * S, 0.002 * S, -L.templeStraightLen * 0.52],
            [0, 0.001 * S, -L.templeStraightLen]
        ];
        templeHost.add(markNamedPart(makeMesh(`temple_arm_${side}`, makeTaperedTube(armPts, [0.0058 * S, 0.0046 * S], 14, 8, { profile: 'strap', aspect: 1.5 }), matFrame)));

        const band = makeMesh(`temple_band_${side}`, makeRoundedBox(0.012 * S, 0.015 * S, 0.014 * S, 0.0035 * S, 2, 2.4), matTrim);
        band.position.set(sgn * 0.001 * S, 0.0005 * S, -0.028 * S);
        templeHost.add(band);

        const tipPts = [
            [0, 0.001 * S, -L.templeStraightLen + 0.014 * S],
            [-sgn * 0.002 * S, -0.004 * S, -L.templeStraightLen - (L.templeLen - L.templeStraightLen) * 0.35],
            [-sgn * 0.006 * S, -0.026 * S, -L.templeLen + 0.012 * S],
            [-sgn * 0.010 * S, -0.058 * S, -L.templeLen]
        ];
        templeHost.add(markNamedPart(makeMesh(`temple_tip_${side}`, makeTaperedTube(tipPts, [0.0066 * S, 0.0084 * S, 0.0076 * S, 0.0052 * S], 14, 8), matGrip)));

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: templePivot,
            center: [0, -0.012 * S, -L.templeLen * 0.5],
            halfExtents: [0.014 * S, 0.032 * S, L.templeLen * 0.52], layer: 'equipment'
        });
    }

    if (hasFlipClip) {
        const flipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.clipPivotY, L.frameZ + L.clipOffsetZ], {
            role: 'eyewear_clip_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: nightMode ? 0.4 : 0
        }));
        const flipHost = makeOffsetGroup(flipPivot, 'clip_flip_offset', { rot: [nightMode ? -0.65 : 0, 0, 0] });

        const clipClasp = makeMesh('clip_bridge_clasp', makeRoundedBox(0.034 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.4), matHardware);
        clipClasp.position.set(0, 0, -0.002 * S);
        flipHost.add(clipClasp);

        const clipBarPts = [
            [L.lensCx, -L.clipPivotY + L.rLens * 0.94, 0.002 * S],
            [0, 0.002 * S, 0.003 * S],
            [-L.lensCx, -L.clipPivotY + L.rLens * 0.94, 0.002 * S]
        ];
        flipHost.add(makeMesh('clip_bridge_bar', makeTaperedTube(clipBarPts, 0.0038 * S, 12, 8), matHardware));

        const clipRimGeo = makeTaperedTube(ringPts(L.rLens * 1.02, 28), 0.0048 * S, 32, 8, { closed: true, profile: 'round' });
        const sunLensGeo = makeLensGeo(L.rLens * 0.98);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const clipRim = makeMesh(`clip_rim_${side}`, clipRimGeo.clone(), matHardware);
            clipRim.position.set(sgn * L.lensCx, -L.clipPivotY, 0.003 * S);
            flipHost.add(clipRim);

            const sunLens = makeMesh(`clip_lens_${side}`, sunLensGeo.clone(), matSunLens, false);
            sunLens.position.set(sgn * L.lensCx, -L.clipPivotY, 0.003 * S);
            flipHost.add(sunLens);

            const clipClaw = makeMesh(`clip_claw_${side}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.3), matGrip);
            clipClaw.position.set(sgn * (L.lensCx + L.rLens * 1.01), -L.clipPivotY, -0.002 * S);
            flipHost.add(clipClaw);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_glasses_front', type: 'box', parentNode: animGroup,
        center: [0, 0.005 * S, L.frameZ],
        halfExtents: [L.templeHalfW + 0.01 * S, L.rLens + 0.014 * S, 0.028 * S], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}