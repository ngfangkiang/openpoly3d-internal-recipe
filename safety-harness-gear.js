// Asset: safety_harness_gear | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Full-body industrial safety harness with dorsal D-ring, shock-absorber pack & conformed straps

export const meta = {
    id: 'safety_harness_gear',
    name: 'Industrial Safety Harness Gear',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_lanyard_pack', 'safety_gear'],
    sceneTags: ['harness', 'safety', 'industrial', 'wearable', 'back_mount', 'rescue'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hi_vis_amber', options: ['hi_vis_amber', 'rescue_crimson', 'tactical_slate'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasToolKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hi-Vis Field Ready', values: { colorway: 'hi_vis_amber', strapMode: 'worn', pauldronsTier: 1, openAmount: 0.0, hasToolKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Harness', values: { colorway: 'hi_vis_amber', strapMode: 'tucked', pauldronsTier: 1, openAmount: 0.0, hasToolKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Rescue Rig', values: { colorway: 'rescue_crimson', strapMode: 'worn', pauldronsTier: 3, openAmount: 0.5, hasToolKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Deployed', values: { colorway: 'tactical_slate', strapMode: 'worn', pauldronsTier: 2, openAmount: 0.75, hasToolKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Compact Rescue Pack', values: { colorway: 'rescue_crimson', strapMode: 'tucked', pauldronsTier: 2, openAmount: 0.25, hasToolKit: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_hard_hat', 'tactical_safety_goggles', 'rescue_utility_belt', 'fall_arrest_lanyard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hi_vis_amber', 'rescue_crimson', 'tactical_slate'], 'hi_vis_amber');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, pauldronsTier, openAmount, hasToolKit, nightMode, scale: S });

    const PALETTES = {
        hi_vis_amber: { webbing: '#E69A24', shell: '#3A414A', pad: '#2B3038', steel: '#B8C4D0', accent: '#D4A24C', led: '#FF9E2C' },
        rescue_crimson: { webbing: '#C93B4B', shell: '#2E343E', pad: '#232830', steel: '#C2CDD8', accent: '#E8B647', led: '#FF3B6B' },
        tactical_slate: { webbing: '#4B5B6E', shell: '#2A3038', pad: '#1F242B', steel: '#A8B4C0', accent: '#D4A24C', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.hi_vis_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const backZ = Math.max(0.022 * S, (clr.backClearZ || 0.025) * S);
    const torsoHalfW = (clr.torsoHalfW || 0.21) * S;
    const L = strictLayout({
        S,
        backZ,
        torsoHalfW,
        plateW: 0.28 * S,
        plateH: 0.34 * S,
        plateD: 0.036 * S,
        lumbarW: 0.34 * S,
        lumbarH: 0.11 * S,
        lumbarD: 0.044 * S,
        lumbarY: -0.21 * S,
        packW: 0.21 * S,
        packH: 0.23 * S,
        packD: 0.105 * S,
        packTopY: 0.06 * S,
        packPivotZ: backZ + 0.026 * S,
        dRingY: 0.135 * S,
        dRingZ: backZ + 0.036 * S,
        shStrapX: Math.min(0.145 * S, torsoHalfW * 0.66),
        shTopY: 0.155 * S,
        waistStrapX: Math.min(0.165 * S, torsoHalfW * 0.78),
        waistY: -0.21 * S,
        chestY: 0.03 * S,
        strapZ: backZ + 0.012 * S,
        rDRing: 0.046 * S,
        rTube: 0.0085 * S,
        rBeacon: 0.024 * S,
        rRivet: 0.009 * S,
        rCoil: 0.008 * S
    });

    const matWebbing = makeMat('mat_harness_webbing', 'cloth_accent', { color: pal.webbing, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matShell = makeMat('mat_pack_shell', 'primary_surface', { color: pal.shell, roughness: 0.62, metalness: 0.05, microKind: 'leather' });
    const matPad = makeMat('mat_pad_foam', 'secondary_trim', { color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_forged_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_buckle_accent', 'metal_hardware', { color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_beacon_lens', 'glass_clear', { color: '#D8F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false });
    const matLed = makeMat('mat_beacon_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_safety_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E232A';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#E69A24';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#E69A24';
        ctx.fillRect(32, 32, w - 64, 68);
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FALL ARREST', w * 0.5, 68, w - 84);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('22 kN', w * 0.5, 164, w - 84);
        ctx.fillStyle = '#9AA6B4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('ANSI Z359 · EN361', w * 0.5, 226, w - 84);
        for (let i = 0; i < 6; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#E69A24' : '#2C323B';
            ctx.fillRect(36 + i * 74, 266, 62, 30);
        }
    }, { width: 512, height: 320, roughness: 0.48, metalness: 0.04, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hi_vis_amber;
        if (matByName.mat_harness_webbing) matByName.mat_harness_webbing.color.set(p.webbing);
        if (matByName.mat_pack_shell) matByName.mat_pack_shell.color.set(p.shell);
        if (matByName.mat_pad_foam) matByName.mat_pad_foam.color.set(p.pad);
        if (matByName.mat_forged_steel) matByName.mat_forged_steel.color.set(p.steel);
        if (matByName.mat_buckle_accent) matByName.mat_buckle_accent.color.set(p.accent);
        if (matByName.mat_beacon_led) {
            matByName.mat_beacon_led.color.set(p.led);
            setDayEmissive(matByName.mat_beacon_led, p.led, 0.22);
            setNightEmissive(matByName.mat_beacon_led, p.led, 1.45);
        }
    });

    // 1. Dorsal Anchor Plate & Breathable Foam Cushion (animGroup)
    const dorsalPad = markNamedPart(makeMesh('dorsal_cushion_pad', makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.014 * S, 2, 2.4), matPad));
    dorsalPad.position.set(0, -0.02 * S, L.backZ * 0.55);
    animGroup.add(dorsalPad);

    const dorsalFrame = markNamedPart(makeMesh('dorsal_x_frame', makeRoundedBox(L.plateW * 0.86, L.plateH * 0.82, 0.024 * S, 0.010 * S, 2, 2.4, 1.06), matShell));
    dorsalFrame.position.set(0, -0.01 * S, L.backZ + 0.008 * S);
    animGroup.add(dorsalFrame);

    // Crossed high-vis dorsal webbing bands embedded on X-frame
    for (const sgn of [-1, 1]) {
        const diagStrap = makeMesh(
            `dorsal_cross_strap_${sgn < 0 ? 'l' : 'r'}`,
            makeTaperedTube(
                [[sgn * L.shStrapX * 0.88, L.shTopY - 0.015 * S, L.backZ + 0.014 * S], [0, 0.01 * S, L.backZ + 0.024 * S], [-sgn * L.waistStrapX * 0.72, L.lumbarY + 0.03 * S, L.backZ + 0.016 * S]],
                [0.020 * S, 0.022 * S, 0.020 * S],
                12, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, 1] }
            ),
            matWebbing
        );
        animGroup.add(diagStrap);

        const guideBuckle = makeMesh(`shoulder_guide_buckle_${sgn < 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.3), matSteel);
        guideBuckle.position.set(sgn * L.shStrapX * 0.82, L.shTopY - 0.022 * S, L.backZ + 0.020 * S);
        animGroup.add(guideBuckle);

        const rivet = makeMesh(`dorsal_rivet_${sgn < 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet, 0.006 * S], [L.rRivet * 0.65, 0.012 * S], [0, 0.012 * S]], 8), matBrass);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(sgn * 0.075 * S, 0.085 * S, L.backZ + 0.018 * S);
        animGroup.add(rivet);
    }

    // Lower lumbar cushion & side work-positioning D-rings
    const lumbarPad = markNamedPart(makeMesh('lumbar_support_pad', makeRoundedBox(L.lumbarW, L.lumbarH, L.lumbarD, 0.018 * S, 2, 2.45), matPad));
    lumbarPad.position.set(0, L.lumbarY, L.backZ + 0.006 * S);
    animGroup.add(lumbarPad);

    const lumbarBeltBand = makeMesh('lumbar_webbing_band', makeRoundedBox(L.lumbarW * 1.03, 0.048 * S, L.lumbarD + 0.012 * S, 0.010 * S, 2, 2.3), matWebbing);
    lumbarBeltBand.position.set(0, L.lumbarY, L.backZ + 0.008 * S);
    animGroup.add(lumbarBeltBand);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const sideKeeper = makeMesh(`lumbar_ring_keeper_${tag}`, makeRoundedBox(0.032 * S, 0.056 * S, 0.026 * S, 0.007 * S, 2, 2.3), matShell);
        sideKeeper.position.set(sgn * (L.lumbarW * 0.48), L.lumbarY, L.backZ + 0.012 * S);
        animGroup.add(sideKeeper);

        const sideRingPts = [
            [0, -0.026 * S, 0], [sgn * 0.036 * S, -0.024 * S, 0], [sgn * 0.046 * S, 0, 0],
            [sgn * 0.036 * S, 0.024 * S, 0], [0, 0.026 * S, 0]
        ];
        const sideRing = makeMesh(`side_position_ring_${tag}`, makeTaperedTube(sideRingPts, 0.0075 * S, 12, 8, { closed: true }), matSteel);
        sideRing.position.set(sgn * (L.lumbarW * 0.49), L.lumbarY, L.backZ + 0.014 * S);
        animGroup.add(sideRing);
    }

    // 2. Articulated Forged Steel Dorsal D-Ring (d_ring_pivot -> d_ring_offset)
    const dRingMount = makeMesh('dorsal_dring_bracket', makeRoundedBox(0.088 * S, 0.044 * S, 0.030 * S, 0.009 * S, 2, 2.4), matShell);
    dRingMount.position.set(0, L.dRingY, L.backZ + 0.020 * S);
    animGroup.add(dRingMount);

    const dRingPivot = markNamedPart(mountPivotAtLocal('d_ring_pivot', animGroup, [0, L.dRingY, L.dRingZ], {
        role: 'dorsal_anchor_ring', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-10, 75] }, defaultOpenRatio: openAmount
    }));
    const dRingOffset = makeOffsetGroup(dRingPivot, 'd_ring_offset', { rot: [openAmount * 0.95, 0, 0] });

    const dRingBar = makeMesh('dorsal_dring_bar', makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.006 * S, 2, 2.3), matSteel);
    dRingOffset.add(dRingBar);

    const dRingPts = [
        [-L.rDRing * 0.78, 0, 0],
        [-L.rDRing * 0.92, L.rDRing * 0.62, 0.006 * S],
        [-L.rDRing * 0.48, L.rDRing * 1.24, 0.010 * S],
        [0, L.rDRing * 1.38, 0.012 * S],
        [L.rDRing * 0.48, L.rDRing * 1.24, 0.010 * S],
        [L.rDRing * 0.92, L.rDRing * 0.62, 0.006 * S],
        [L.rDRing * 0.78, 0, 0]
    ];
    const dRingLoop = markNamedPart(makeMesh('dorsal_dring_loop', makeTaperedTube(dRingPts, L.rTube, 16, 8, { closed: true }), matSteel));
    dRingOffset.add(dRingLoop);

    const dRingKeeper = makeMesh('dorsal_dring_keeper', makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.3), matBrass);
    dRingKeeper.position.set(0, 0.002 * S, 0.002 * S);
    dRingOffset.add(dRingKeeper);

    // 3. Articulated Shock-Absorber Lanyard Pack (pack_sway_pivot -> recessed bay + flap_lid_pivot)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.packTopY, L.packPivotZ], {
        role: 'backpack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Twin suspension hanger straps bridging dorsal plate to pack body
    for (const sgn of [-1, 1]) {
        const hanger = makeStrutBetween(
            `pack_hanger_strap_${sgn < 0 ? 'l' : 'r'}`,
            [sgn * 0.062 * S, 0.022 * S, -0.012 * S],
            [sgn * 0.062 * S, -0.032 * S, 0.026 * S],
            0.014 * S, matWebbing, { embed: 0.015 * S, parent: packSwayPivot }
        );
        hanger.scale.set(1.6, 1.0, 0.55);
    }

    // Recessed main shock-absorber pouch body (top +y openable bay prevents blind sealed lid)
    const packBody = markNamedPart(makeMesh(
        'shock_pack_body',
        makeRecessedPanel(L.packW, L.packH, L.packD, 0.020 * S, 0.055 * S, 0.014 * S, { face: '+y' }),
        matShell
    ));
    packBody.position.set(0, -L.packH * 0.52, L.packD * 0.52);
    packSwayPivot.add(packBody);

    // Folded accordion shock-absorber webbing visible inside recessed bay when lid opens
    for (let i = 0; i < 3; i++) {
        const foldSlab = makeMesh(`shock_webbing_fold_${i + 1}`, makeRoundedBox(L.packW * 0.70, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.2), i === 1 ? matBrass : matWebbing);
        foldSlab.position.set(0, -0.036 * S, L.packD * 0.34 + i * 0.021 * S);
        packSwayPivot.add(foldSlab);
    }

    // High-vis horizontal retention cinch band + side corner bumpers on pack
    const packCinch = makeMesh('pack_cinch_band', makeRoundedBox(L.packW + 0.012 * S, 0.034 * S, L.packD + 0.010 * S, 0.008 * S, 2, 2.3), matWebbing);
    packCinch.position.set(0, -L.packH * 0.72, L.packD * 0.52);
    packSwayPivot.add(packCinch);

    const packBuckle = makeMesh('pack_front_clasp', makeRoundedBox(0.048 * S, 0.046 * S, 0.022 * S, 0.007 * S, 2, 2.4), matSteel);
    packBuckle.position.set(0, -L.packH * 0.72, L.packD + 0.008 * S);
    packSwayPivot.add(packBuckle);

    // 512px ANSI/OSHA safety rating decal on outer +Z face
    mountSurfaceDecal('safety_spec_decal', packBody, matSpecDecal, [L.packW * 0.76, L.packH * 0.44], {
        face: '+z', shape: 'rect', surfaceOffset: 0.005 * S, offsetUV: [0, 0.022 * S], conformToSurface: 'auto', parent: packSwayPivot
    });

    // Articulated Top Flap Lid (flap_lid_pivot -> flap_lid_offset)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, -0.004 * S, 0.010 * S], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const lidCap = markNamedPart(makeMesh('shock_pack_lid', makeRoundedBox(L.packW + 0.008 * S, 0.028 * S, L.packD + 0.010 * S, 0.011 * S, 2, 2.4), matPad));
    lidCap.position.set(0, 0.012 * S, L.packD * 0.46);
    flapLidOffset.add(lidCap);

    const lidLip = makeMesh('shock_pack_lid_lip', makeRoundedBox(L.packW * 0.62, 0.048 * S, 0.016 * S, 0.006 * S, 2, 2.3), matWebbing);
    lidLip.position.set(0, -0.012 * S, L.packD + 0.002 * S);
    flapLidOffset.add(lidLip);

    const lidTab = makeMesh('shock_pack_pull_tab', makeRoundedBox(0.034 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
    lidTab.position.set(0, -0.036 * S, L.packD + 0.008 * S);
    flapLidOffset.add(lidTab);

    // 4. Localized Asymmetric LED Safety Beacon (upper-right of pack_sway_pivot)
    const beaconBase = makeMesh('safety_beacon_housing', makeRoundedBox(0.054 * S, 0.054 * S, 0.028 * S, 0.010 * S, 2, 2.4), matPad);
    beaconBase.position.set(L.packW * 0.34, 0.018 * S, L.packD * 0.62);
    flapLidOffset.add(beaconBase);

    const beaconCoreGeo = makeLatheProfile([
        [0, 0], [L.rBeacon * 0.72, 0], [L.rBeacon * 0.68, 0.014 * S], [L.rBeacon * 0.36, 0.022 * S], [0, 0.024 * S]
    ], 12);
    const beaconLed = markNamedPart(makeMesh('safety_beacon_led', beaconCoreGeo, matLed, false));
    beaconLed.position.set(L.packW * 0.34, 0.038 * S, L.packD * 0.62);
    flapLidOffset.add(beaconLed);

    const beaconLensGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.018 * S], [L.rBeacon * 0.55, 0.030 * S], [0, 0.033 * S]
    ], 14);
    const beaconLens = makeMesh('safety_beacon_lens', beaconLensGeo, matGlass, false);
    beaconLens.position.set(L.packW * 0.34, 0.036 * S, L.packD * 0.62);
    flapLidOffset.add(beaconLens);

    // 5. Torso-Conformed Harness Straps ('worn') OR Stowed Loops ('tucked')
    if (strapMode === 'worn') {
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const shoulderGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.shStrapX, L.shTopY, L.strapZ],
                [sgn * L.waistStrapX, L.waistY, L.strapZ],
                { mode: 'over_shoulder', strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: true, zeroOrigin: false }
            );
            const shoulderMesh = markNamedPart(makeMesh(`harness_shoulder_strap_${tag}`, shoulderGeo, matWebbing));
            animGroup.add(shoulderMesh);

            // Comfort shoulder pad sleeve near upper back anchor
            const shPad = makeMesh(`shoulder_comfort_pad_${tag}`, makeRoundedBox(0.062 * S, 0.088 * S, 0.024 * S, 0.009 * S, 2, 2.4), matPad);
            shPad.position.set(sgn * L.shStrapX, L.shTopY - 0.010 * S, L.strapZ - 0.008 * S);
            shPad.rotation.x = -0.35;
            animGroup.add(shPad);
        }

        const chestStrapGeo = makeTorsoConformedStrap(
            clr,
            [-L.shStrapX * 0.92, L.chestY, L.strapZ],
            [L.shStrapX * 0.92, L.chestY, L.strapZ],
            { mode: 'cross_chest', strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: true, zeroOrigin: false }
        );
        const chestMesh = markNamedPart(makeMesh('harness_sternum_strap', chestStrapGeo, matWebbing));
        animGroup.add(chestMesh);

        // Quick-release front chest buckle positioned on the front of the torso envelope
        const frontChestZ = -((clr.torsoDepth || 0.24) * S + 0.032 * S);
        const chestBuckle = markNamedPart(makeMesh('sternum_quick_buckle', makeRoundedBox(0.064 * S, 0.044 * S, 0.022 * S, 0.008 * S, 2, 2.4), matSteel));
        chestBuckle.position.set(0, L.chestY, frontChestZ);
        animGroup.add(chestBuckle);

        const chestReleaseTab = makeMesh('sternum_release_tab', makeRoundedBox(0.024 * S, 0.050 * S, 0.026 * S, 0.006 * S, 2, 2.3), matBrass);
        chestReleaseTab.position.set(0, L.chestY, frontChestZ - 0.004 * S);
        animGroup.add(chestReleaseTab);
    } else {
        // Stowed / tucked webbing loops neatly clipped to dorsal plate flanks
        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'l' : 'r';
            const stowedLoop = makeMesh(
                `stowed_strap_loop_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * (L.plateW * 0.44), 0.11 * S, L.backZ + 0.008 * S],
                        [sgn * (L.plateW * 0.56), 0.02 * S, L.backZ + 0.016 * S],
                        [sgn * (L.plateW * 0.54), -0.10 * S, L.backZ + 0.014 * S],
                        [sgn * (L.plateW * 0.44), -0.17 * S, L.backZ + 0.008 * S]
                    ],
                    0.018 * S, 12, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 0, 1] }
                ),
                matWebbing
            );
            animGroup.add(stowedLoop);

            const stowClip = makeMesh(`stowed_retention_clip_${tag}`, makeRoundedBox(0.034 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3), matSteel);
            stowClip.position.set(sgn * (L.plateW * 0.54), -0.04 * S, L.backZ + 0.016 * S);
            animGroup.add(stowClip);
        }
    }

    // 6. Asymmetric Storytelling Field Kit (hasToolKit: left coiled lanyard + scaffold hook, right tool pouch)
    if (hasToolKit) {
        // Left side (-X): coiled bungee fall-arrest lanyard + forged scaffold snap hook
        const coilPts = [
            [-L.packW * 0.44, -L.packH * 0.30, L.packD * 0.48],
            [-L.packW * 0.64, -L.packH * 0.42, L.packD * 0.58],
            [-L.packW * 0.58, -L.packH * 0.58, L.packD * 0.44],
            [-L.packW * 0.68, -L.packH * 0.74, L.packD * 0.56],
            [-L.packW * 0.56, -L.packH * 0.90, L.packD * 0.48],
            [-L.packW * 0.62, -L.packH * 1.04, L.packD * 0.52]
        ];
        const lanyardCoil = markNamedPart(makeMesh('coiled_safety_lanyard', makeTaperedTube(coilPts, L.rCoil, 18, 8), matWebbing));
        packSwayPivot.add(lanyardCoil);

        const hookY = -L.packH * 1.12;
        const hookX = -L.packW * 0.62;
        const hookZ = L.packD * 0.52;
        const hookCollar = makeMesh('scaffold_hook_collar', makeRoundedBox(0.026 * S, 0.036 * S, 0.022 * S, 0.007 * S, 2, 2.3), matBrass);
        hookCollar.position.set(hookX, hookY + 0.026 * S, hookZ);
        packSwayPivot.add(hookCollar);

        const hookPts = [
            [0, 0.02 * S, 0], [-0.028 * S, -0.006 * S, 0], [-0.032 * S, -0.056 * S, 0],
            [0.006 * S, -0.078 * S, 0], [0.032 * S, -0.052 * S, 0], [0.024 * S, -0.012 * S, 0], [0, 0.02 * S, 0]
        ];
        const snapHook = markNamedPart(makeMesh('scaffold_snap_hook', makeTaperedTube(hookPts, 0.0075 * S, 16, 8, { closed: true }), matSteel));
        snapHook.position.set(hookX, hookY, hookZ);
        packSwayPivot.add(snapHook);

        // Right side (+X): asymmetric rugged radio / carabiner tool holster
        const toolPouch = markNamedPart(makeMesh('side_tool_holster', makeRoundedBox(0.072 * S, 0.125 * S, 0.068 * S, 0.014 * S, 2, 2.4), matPad));
        toolPouch.position.set(L.packW * 0.62, -L.packH * 0.56, L.packD * 0.50);
        packSwayPivot.add(toolPouch);

        const pouchStrap = makeMesh('tool_holster_strap', makeRoundedBox(0.078 * S, 0.026 * S, 0.074 * S, 0.006 * S, 2, 2.3), matWebbing);
        pouchStrap.position.set(L.packW * 0.62, -L.packH * 0.44, L.packD * 0.50);
        packSwayPivot.add(pouchStrap);

        const radioAntenna = makeMesh('holster_radio_antenna', makeTaperedTube([[0, 0, 0], [0.006 * S, 0.095 * S, -0.008 * S]], [0.006 * S, 0.003 * S], 8, 6), matShell);
        radioAntenna.position.set(L.packW * 0.66, -L.packH * 0.28, L.packD * 0.44);
        packSwayPivot.add(radioAntenna);

        const miniCarabiner = makeMesh('gear_carabiner_r', makeTaperedTube([[0, 0, 0], [0.022 * S, -0.016 * S, 0], [0.018 * S, -0.048 * S, 0], [-0.010 * S, -0.044 * S, 0], [-0.012 * S, -0.012 * S, 0]], 0.0055 * S, 12, 6, { closed: true }), matBrass);
        miniCarabiner.position.set(L.packW * 0.62, -L.packH * 0.84, L.packD * 0.56);
        packSwayPivot.add(miniCarabiner);
    }

    // 7. Standard Sockets & Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('lanyard_anchor', dRingOffset, [0, L.rDRing * 1.38, 0.012 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_harness_back', type: 'box', parentNode: animGroup,
        center: [0, -0.04 * S, L.backZ + 0.015 * S],
        halfExtents: [L.lumbarW * 0.52, L.plateH * 0.68, 0.045 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_shock_pack', type: 'box', parentNode: packSwayPivot,
        center: [0, -L.packH * 0.52, L.packD * 0.52],
        halfExtents: [L.packW * 0.62, L.packH * 0.58, L.packD * 0.58],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}