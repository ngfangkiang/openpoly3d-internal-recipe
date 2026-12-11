// Asset: clear_safety_glasses | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'clear_safety_glasses',
    name: 'Clear Safety Glasses',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples'],
    sceneTags: ['glasses', 'safety', 'eyewear', 'ppe', 'lab', 'workshop', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lab_clear', options: ['lab_clear', 'amber_workshop', 'tactical_smoke'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasSideShields: { type: 'boolean', group: 'structure', default: true },
        hasBrowGuard: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lab Clear Shield', values: { colorway: 'lab_clear', fitClearance: 1.0, scale: 1.0, hasSideShields: true, hasBrowGuard: true, foldAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Folded Slim', values: { colorway: 'lab_clear', fitClearance: 0.9, scale: 0.85, hasSideShields: false, hasBrowGuard: false, foldAmount: 0.8, nightMode: false } },
        grand_max: { label: 'Heavy Workshop', values: { colorway: 'amber_workshop', fitClearance: 1.2, scale: 1.2, hasSideShields: true, hasBrowGuard: true, foldAmount: 0.0, nightMode: false } },
        night_or_state: { label: 'Night Inspection', values: { colorway: 'tactical_smoke', fitClearance: 1.05, scale: 1.0, hasSideShields: true, hasBrowGuard: true, foldAmount: 0.0, nightMode: true } },
        alt_silhouette: { label: 'Open Brow Amber', values: { colorway: 'amber_workshop', fitClearance: 1.0, scale: 1.0, hasSideShields: true, hasBrowGuard: false, foldAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['industrial_hard_hat', 'hazmat_respirator_mask', 'lab_utility_belt', 'workshop_tool_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lab_clear', 'amber_workshop', 'tactical_smoke'], 'lab_clear');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasSideShields = options.hasSideShields !== undefined ? Boolean(options.hasSideShields) : true;
    const hasBrowGuard = options.hasBrowGuard !== undefined ? Boolean(options.hasBrowGuard) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasSideShields, hasBrowGuard, foldAmount, nightMode });

    const PALETTES = {
        lab_clear: { frame: '#2F6FD6', rubber: '#3A414A', metal: '#B8C4D0', lens: '#D9F4FF', lensOpacity: 0.30, led: '#00E5FF', stripe: '#FF9E2C' },
        amber_workshop: { frame: '#525964', rubber: '#2E333B', metal: '#D4A24C', lens: '#FFE08A', lensOpacity: 0.36, led: '#FF9E2C', stripe: '#FF9E2C' },
        tactical_smoke: { frame: '#3A414A', rubber: '#2E333B', metal: '#9AA6B4', lens: '#8FA6BA', lensOpacity: 0.44, led: '#00E5FF', stripe: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.lab_clear;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfWBase = Math.max(0.185, clr.templeHalfW || 0.215) * S;
    const templeLenBase = Math.max(0.28, clr.templeLen || 0.34) * S;
    const bridgeZBase = (clr.bridgeZ !== undefined ? clr.bridgeZ : 0.032) * S;
    const wrapZBase = 0.056 * S;
    const lensHBase = 0.112 * S;

    const L = strictLayout({
        S,
        templeHalfW: templeHalfWBase,
        templeLen: templeLenBase,
        bridgeZ: bridgeZBase,
        wrapZ: wrapZBase,
        hingeZ: bridgeZBase - wrapZBase,
        lensW: templeHalfWBase * 0.84,
        lensH: lensHBase,
        lensThick: 0.008 * S,
        browY: lensHBase * 0.48,
        hingeY: lensHBase * 0.24,
        rHingeBarrel: 0.011 * S,
        rScrewHead: 0.008 * S,
        rTempleTube: 0.011 * S,
        rNoseWire: 0.004 * S
    });

    const matFrame = makeMat('mat_frame_body', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matStripe = makeMat('mat_accent_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.48, metalness: 0.06
    });
    const matMetal = makeMat('mat_metal_hinge', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLens = makeMat('mat_lens_clear', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: pal.lensOpacity, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 6, transparentLayer: 'outer'
    });
    const matLed = makeMat('mat_optic_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.20,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const matBadgeDecal = makeCanvasDecal('mat_ansi_badge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2E333B';
        ctx.fillRect(8, 12, w - 16, h - 24);
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 18, w - 28, h - 36);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Z87+', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lab_clear;
        if (matByName.mat_frame_body) matByName.mat_frame_body.color.set(p.frame);
        if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
        if (matByName.mat_accent_stripe) matByName.mat_accent_stripe.color.set(p.stripe);
        if (matByName.mat_metal_hinge) matByName.mat_metal_hinge.color.set(p.metal);
        if (matByName.mat_lens_clear) {
            matByName.mat_lens_clear.color.set(p.lens);
            matByName.mat_lens_clear.opacity = p.lensOpacity;
        }
        if (matByName.mat_optic_led) {
            matByName.mat_optic_led.color.set(p.led);
            setDayEmissive(matByName.mat_optic_led, p.led, 0.20);
            setNightEmissive(matByName.mat_optic_led, p.led, 1.5);
        }
    });

    const browPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = -1 + (i / 8) * 2;
        browPts.push([
            t * L.templeHalfW * 0.985,
            L.browY - 0.008 * S * t * t,
            L.bridgeZ - L.wrapZ * t * t + 0.004 * S
        ]);
    }
    const frameBrowBar = markNamedPart(makeMesh('frame_brow_bar', makeTaperedTube(browPts, 0.013 * S, 18, 10, {
        profile: 'rect', aspect: 1.35, squareness: 0.45, normalHint: [0, 1, 0]
    }), matFrame));
    animGroup.add(frameBrowBar);

    const noseArchPts = [
        [-0.044 * S, -0.026 * S, L.bridgeZ - 0.003 * S],
        [-0.028 * S, 0.012 * S, L.bridgeZ + 0.002 * S],
        [0, 0.028 * S, L.bridgeZ + 0.005 * S],
        [0.028 * S, 0.012 * S, L.bridgeZ + 0.002 * S],
        [0.044 * S, -0.026 * S, L.bridgeZ - 0.003 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('frame_nose_arch', makeTaperedTube(noseArchPts, 0.009 * S, 14, 8, {
        profile: 'd_trim', normalHint: [0, 0, 1]
    }), matFrame)));

    const lensBridgeWeb = makeMesh('lens_bridge_web', makeRoundedBox(0.056 * S, 0.036 * S, L.lensThick, 0.003 * S, 2, 2.3), matLens, false);
    lensBridgeWeb.position.set(0, 0.022 * S, L.bridgeZ - 0.001 * S);
    animGroup.add(lensBridgeWeb);

    const hingeLathePts = [
        [0, -0.019 * S],
        [L.rHingeBarrel, -0.019 * S],
        [L.rHingeBarrel * 1.12, -0.006 * S],
        [L.rHingeBarrel, 0],
        [L.rHingeBarrel * 1.12, 0.006 * S],
        [L.rHingeBarrel, 0.019 * S],
        [0, 0.019 * S]
    ];
    const screwLathePts = [
        [0, 0],
        [L.rScrewHead, 0],
        [L.rScrewHead, 0.004 * S],
        [L.rScrewHead * 0.65, 0.0065 * S],
        [0, 0.0065 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const lensMesh = markNamedPart(makeMesh(`lens_shield_${side}`, makeCurvedPatch(
            L.lensW, L.lensH, L.lensThick, 0.20, 0.06, { segX: 12, segY: 8, oval: 0.34 }
        ), matLens, false));
        lensMesh.position.set(sgn * L.templeHalfW * 0.48, -0.002 * S, L.bridgeZ - L.wrapZ * 0.24);
        lensMesh.rotation.set(0, -sgn * 0.24, 0);
        animGroup.add(lensMesh);

        const lowerRimPts = [
            [sgn * 0.042 * S, -0.024 * S, L.bridgeZ - 0.003 * S],
            [sgn * L.templeHalfW * 0.46, -L.lensH * 0.50, L.bridgeZ - L.wrapZ * 0.24],
            [sgn * L.templeHalfW * 0.88, -L.lensH * 0.28, L.hingeZ + 0.014 * S],
            [sgn * (L.templeHalfW - 0.008 * S), L.hingeY, L.hingeZ + 0.006 * S]
        ];
        animGroup.add(makeMesh(`lens_lower_rim_${side}`, makeTaperedTube(lowerRimPts, [0.007 * S, 0.008 * S, 0.0085 * S, 0.010 * S], 14, 8, {
            profile: 'round'
        }), matFrame));

        const padArmPts = [
            [sgn * 0.026 * S, 0.004 * S, L.bridgeZ - 0.002 * S],
            [sgn * 0.024 * S, -0.008 * S, L.bridgeZ - 0.014 * S],
            [sgn * 0.022 * S, -0.014 * S, L.bridgeZ - 0.022 * S]
        ];
        animGroup.add(makeMesh(`nose_pad_arm_${side}`, makeTaperedTube(padArmPts, L.rNoseWire, 8, 6), matMetal));

        const nosePad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.5), matRubber);
        nosePad.position.set(sgn * 0.021 * S, -0.014 * S, L.bridgeZ - 0.024 * S);
        nosePad.rotation.set(0.18, sgn * 0.42, -sgn * 0.16);
        animGroup.add(nosePad);

        const hingeLug = markNamedPart(makeMesh(`hinge_lug_${side}`, makeRoundedBox(0.028 * S, (L.browY - L.hingeY) + 0.028 * S, 0.030 * S, 0.008 * S, 2, 2.4), matFrame));
        hingeLug.position.set(sgn * (L.templeHalfW - 0.008 * S), (L.browY + L.hingeY) * 0.5, L.hingeZ + 0.006 * S);
        animGroup.add(hingeLug);

        const hingeKnuckle = makeMesh(`hinge_knuckle_${side}`, makeLatheProfile(hingeLathePts, 10), matMetal);
        hingeKnuckle.position.set(sgn * L.templeHalfW, L.hingeY, L.hingeZ);
        animGroup.add(hingeKnuckle);

        const hingeScrew = makeMesh(`hinge_screw_${side}`, makeLatheProfile(screwLathePts, 8), matMetal);
        hingeScrew.position.set(sgn * L.templeHalfW, L.hingeY + 0.018 * S, L.hingeZ);
        animGroup.add(hingeScrew);

        if (hasSideShields) {
            const shieldMesh = markNamedPart(makeMesh(`side_shield_${side}`, makeCurvedPatch(
                0.088 * S, 0.086 * S, 0.007 * S, 0.14, 0.05, { segX: 8, segY: 6, oval: 0.25 }
            ), matLens, false));
            shieldMesh.position.set(sgn * (L.templeHalfW - 0.004 * S), 0.004 * S, L.hingeZ - 0.036 * S);
            shieldMesh.rotation.set(0, sgn * Math.PI * 0.5, 0);
            animGroup.add(shieldMesh);

            const shieldRimPts = [
                [sgn * (L.templeHalfW - 0.006 * S), L.hingeY + 0.016 * S, L.hingeZ + 0.004 * S],
                [sgn * (L.templeHalfW - 0.002 * S), 0.040 * S, L.hingeZ - 0.072 * S],
                [sgn * (L.templeHalfW - 0.002 * S), -0.034 * S, L.hingeZ - 0.070 * S],
                [sgn * (L.templeHalfW - 0.008 * S), -0.032 * S, L.hingeZ + 0.008 * S]
            ];
            animGroup.add(makeMesh(`side_shield_frame_${side}`, makeTaperedTube(shieldRimPts, 0.0065 * S, 12, 6), matFrame));

            for (let v = 0; v < 2; v++) {
                const ventRib = makeMesh(`side_vent_rib_${side}_${v + 1}`, makeRoundedBox(0.010 * S, 0.010 * S, 0.038 * S, 0.003 * S, 2, 2.3), matRubber);
                ventRib.position.set(sgn * (L.templeHalfW + 0.001 * S), (0.014 - v * 0.024) * S, L.hingeZ - 0.044 * S);
                animGroup.add(ventRib);
            }
        }

        const foldRad = side === 'l'
            ? foldAmount * (Math.PI * 0.42)
            : -foldAmount * (Math.PI * 0.46);
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.hingeY, L.hingeZ], {
            role: 'temple_fold',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side === 'l' ? [0, 90] : [-90, 0] },
            defaultOpenRatio: foldAmount
        }));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`, { rot: [0, foldRad, 0] });

        const hingeLeaf = makeMesh(`temple_hinge_leaf_${side}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.032 * S, 0.005 * S, 2, 2.3), matMetal);
        hingeLeaf.position.set(0, 0, -0.016 * S);
        templeOffset.add(hingeLeaf);

        const armPts = [
            [0, 0, -0.010 * S],
            [sgn * 0.009 * S, 0.003 * S, -L.templeLen * 0.34],
            [sgn * 0.006 * S, 0.001 * S, -L.templeLen * 0.66],
            [sgn * 0.002 * S, -0.016 * S, -L.templeLen * 0.85],
            [-sgn * 0.006 * S, -0.056 * S, -L.templeLen]
        ];
        const armMesh = markNamedPart(makeMesh(`temple_arm_main_${side}`, makeTaperedTube(armPts, [
            L.rTempleTube * 1.15, L.rTempleTube, L.rTempleTube * 0.92, L.rTempleTube * 0.85, L.rTempleTube * 0.72
        ], 16, 8, { profile: 'rect', aspect: 1.55, squareness: 0.45, normalHint: [0, 1, 0] }), matFrame));
        templeOffset.add(armMesh);

        const ratchetCollar = makeMesh(`temple_ratchet_collar_${side}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.048 * S, 0.007 * S, 2, 2.4), matRubber);
        ratchetCollar.position.set(sgn * 0.008 * S, 0.002 * S, -L.templeLen * 0.42);
        templeOffset.add(ratchetCollar);

        const ratchetPin = makeMesh(`temple_ratchet_pin_${side}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.016 * S, 0.003 * S, 2, 2.2), matMetal);
        ratchetPin.position.set(sgn * 0.018 * S, 0.002 * S, -L.templeLen * 0.42);
        templeOffset.add(ratchetPin);

        const inlayStripe = makeMesh(`temple_vent_inlay_${side}`, makeRoundedBox(0.007 * S, 0.010 * S, 0.072 * S, 0.003 * S, 2, 2.2), matStripe);
        inlayStripe.position.set(sgn * 0.012 * S, 0.002 * S, -L.templeLen * 0.21);
        templeOffset.add(inlayStripe);

        const earSockPts = [
            [sgn * 0.006 * S, 0.001 * S, -L.templeLen * 0.64],
            [sgn * 0.002 * S, -0.016 * S, -L.templeLen * 0.85],
            [-sgn * 0.007 * S, -0.060 * S, -L.templeLen * 1.02]
        ];
        templeOffset.add(makeMesh(`temple_rubber_tip_${side}`, makeTaperedTube(earSockPts, [
            L.rTempleTube * 1.16, L.rTempleTube * 1.12, L.rTempleTube * 0.96
        ], 12, 8, { profile: 'rect', aspect: 1.45, squareness: 0.4, normalHint: [0, 1, 0] }), matRubber));

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: templeOffset,
            center: [0, -0.010 * S, -L.templeLen * 0.50],
            halfExtents: [0.018 * S, 0.036 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    if (hasBrowGuard) {
        const bumperPts = browPts.map(([x, y, z]) => [x * 0.96, y + 0.011 * S, z - 0.006 * S]);
        animGroup.add(markNamedPart(makeMesh('brow_guard_bumper', makeTaperedTube(bumperPts, 0.012 * S, 16, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        }), matRubber)));

        const browBadge = makeMesh('brow_center_badge', makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4), matFrame);
        browBadge.position.set(0, L.browY + 0.012 * S, L.bridgeZ + 0.008 * S);
        animGroup.add(browBadge);
        mountSurfaceDecal('ansi_z87_decal', browBadge, matBadgeDecal, [0.044 * S, 0.016 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const ledX = L.templeHalfW * 0.70;
        const ledZ = L.bridgeZ - L.wrapZ * 0.49 + 0.006 * S;
        const ledPod = markNamedPart(makeMesh('optic_led_pod_l', makeRoundedBox(0.034 * S, 0.022 * S, 0.036 * S, 0.007 * S, 2, 2.4), matRubber));
        ledPod.position.set(ledX, L.browY + 0.014 * S, ledZ);
        ledPod.rotation.set(0, -0.22, 0);
        animGroup.add(ledPod);

        const ledBezel = makeMesh('optic_led_bezel_l', makeRoundedBox(0.024 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.3), matMetal);
        ledBezel.position.set(ledX - 0.003 * S, L.browY + 0.014 * S, ledZ + 0.016 * S);
        ledBezel.rotation.set(0, -0.22, 0);
        animGroup.add(ledBezel);

        const ledLens = makeMesh('optic_led_lens_l', makeRoundedBox(0.016 * S, 0.010 * S, 0.006 * S, 0.003 * S, 2, 2.5), matLed, false);
        ledLens.position.set(ledX - 0.004 * S, L.browY + 0.014 * S, ledZ + 0.020 * S);
        ledLens.rotation.set(0, -0.22, 0);
        animGroup.add(ledLens);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_front_frame', type: 'box', parentNode: animGroup,
        center: [0, 0.012 * S, L.bridgeZ - L.wrapZ * 0.45],
        halfExtents: [L.templeHalfW + 0.015 * S, L.lensH * 0.62, L.wrapZ * 0.65 + 0.015 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}