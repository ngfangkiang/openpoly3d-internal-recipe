// Asset: iron_inquisitor_mask | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Slot: face_wear | Rig: hinge_mechanism (articulated mask_jaw_pivot + foldable temple_l/r_pivot)

export const meta = {
    id: 'iron_inquisitor_mask',
    name: 'Iron Inquisitor Mask',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'articulated_jaw', 'foldable_temples'],
    sceneTags: ['mask', 'inquisitor', 'iron', 'medieval', 'gothic', 'wearable', 'face_wear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_absolution', 'crimson_zealot'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        browCrestHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownHalo: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Inquisitor', values: { colorway: 'forged_iron', fitClearance: 1.0, browCrestHeight: 1.0, hasCrownHalo: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Visor Compact', values: { colorway: 'forged_iron', fitClearance: 0.9, browCrestHeight: 0.75, hasCrownHalo: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Absolution', values: { colorway: 'gilded_absolution', fitClearance: 1.15, browCrestHeight: 1.35, hasCrownHalo: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Crimson Vigil Night', values: { colorway: 'crimson_zealot', fitClearance: 1.05, browCrestHeight: 1.1, hasCrownHalo: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Confessor', values: { colorway: 'gilded_absolution', fitClearance: 1.0, browCrestHeight: 1.25, hasCrownHalo: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['inquisitor_wide_brim_hat', 'witch_hunter_cloak', 'sanctified_iron_crosier', 'reliquary_belt_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'gilded_absolution', 'crimson_zealot'], 'forged_iron');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const browCrestHeight = clamp(options.browCrestHeight, 0.75, 1.35, 1.0);
    const hasCrownHalo = options.hasCrownHalo !== undefined ? Boolean(options.hasCrownHalo) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, browCrestHeight, hasCrownHalo, openAmount, nightMode, scale: S });

    const PALETTES = {
        forged_iron: { iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', seal: '#C93B4B', parchment: '#E2C285', glass: '#FF9E2C', ember: '#FF9E2C' },
        gilded_absolution: { iron: '#525964', brass: '#E2B659', leather: '#4B3220', seal: '#2F6FD6', parchment: '#FFF6E5', glass: '#8FD3F4', ember: '#00E5FF' },
        crimson_zealot: { iron: '#2E333B', brass: '#C48A3D', leather: '#47251E', seal: '#B8293A', parchment: '#DFC59B', glass: '#FF3B6B', ember: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        bridgeZ: (clr.bridgeZ ?? 0.024) * S,
        templeHalfW: (clr.templeHalfW ?? 0.195) * S,
        templeLen: (clr.templeLen ?? 0.22) * S,
        maskW: (clr.templeHalfW ?? 0.195) * 2.02 * S,
        upperH: 0.145 * S,
        wallThick: 0.016 * S,
        eyeX: 0.068 * S,
        eyeY: 0.008 * S,
        eyeZ: 0.022 * S,
        jawHingeY: -0.056 * S,
        jawHingeZ: -0.048 * S,
        jawW: (clr.templeHalfW ?? 0.195) * 1.48 * S,
        jawH: 0.118 * S,
        crestScale: browCrestHeight,
        rBoss: 0.026 * S,
        rTrunnion: 0.020 * S,
        rCanister: 0.022 * S,
        rSeal: 0.021 * S,
        rRivet: 0.0075 * S
    });

    const matIron = makeMat('mat_iron_plate', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_liner', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather'
    });
    const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
        color: pal.seal, roughness: 0.52, metalness: 0.04
    });
    const matParchment = makeMat('mat_parchment_ribbon', 'cloth_accent', {
        color: pal.parchment, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_eye_lens', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: pal.ember, roughness: 0.12, metalness: 0.10,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matDecalSeal = makeCanvasDecal('mat_inquisitor_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2F36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rOut = i % 2 === 0 ? w * 0.36 : w * 0.25;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.16) * w * 0.10, cy + Math.sin(ang - 0.16) * w * 0.10);
            ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
            ctx.lineTo(cx + Math.cos(ang + 0.16) * w * 0.10, cy + Math.sin(ang + 0.16) * w * 0.10);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.04, w * 0.085, 0, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42, dayEmissive: pal.ember, dayEmissiveIntensity: 0.12, nightEmissive: pal.ember, nightEmissiveIntensity: 0.65, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_iron_plate) matByName.mat_iron_plate.color.set(p.iron);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
        if (matByName.mat_parchment_ribbon) matByName.mat_parchment_ribbon.color.set(p.parchment);
        if (matByName.mat_eye_lens) matByName.mat_eye_lens.color.set(p.glass);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(p.ember);
            setDayEmissive(matByName.mat_ember_core, p.ember, 0.25);
            setNightEmissive(matByName.mat_ember_core, p.ember, 1.45);
        }
        if (matByName.mat_inquisitor_crest) {
            setDayEmissive(matByName.mat_inquisitor_crest, p.ember, 0.12);
            setNightEmissive(matByName.mat_inquisitor_crest, p.ember, 0.65);
        }
    });

    const upperFace = markNamedPart(makeMesh(
        'mask_upper_plate',
        makeCurvedPatch(L.maskW, L.upperH, L.wallThick, 2.55 / S, 0.55 / S, { segX: 16, segY: 10, oval: 0.28 }),
        matIron
    ));
    upperFace.position.set(0, 0.018 * S, L.bridgeZ);
    animGroup.add(upperFace);

    const innerLiner = makeMesh(
        'mask_inner_liner',
        makeCurvedPatch(L.maskW * 0.92, L.upperH * 0.86, 0.010 * S, 2.58 / S, 0.52 / S, { segX: 14, segY: 8, oval: 0.30 }),
        matLeather
    );
    innerLiner.position.set(0, 0.018 * S, L.bridgeZ - 0.013 * S);
    animGroup.add(innerLiner);

    const nasalPts = [
        [0, 0.095 * S],
        [0.022 * S, 0.068 * S],
        [0.016 * S, -0.048 * S],
        [0, -0.072 * S],
        [-0.016 * S, -0.048 * S],
        [-0.022 * S, 0.068 * S]
    ];
    const nasalRidge = markNamedPart(makeMesh(
        'mask_nasal_ridge',
        makeBeveledExtrude(nasalPts, 0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matBrass
    ));
    nasalRidge.position.set(0, 0.010 * S, L.bridgeZ + 0.010 * S);
    animGroup.add(nasalRidge);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    const foreheadBoss = markNamedPart(makeMesh(
        'mask_forehead_boss',
        makeBeveledExtrude(octPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }),
        matBrass
    ));
    foreheadBoss.position.set(0, 0.064 * S, L.bridgeZ + 0.014 * S);
    animGroup.add(foreheadBoss);

    mountSurfaceDecal('mask_forehead_decal', foreheadBoss, matDecalSeal, [L.rBoss * 1.62, L.rBoss * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    for (const [idx, sgn] of [-1, 1].entries()) {
        const side = sgn > 0 ? 'l' : 'r';
        const browBar = makeMesh(
            `mask_brow_bar_${side}`,
            makeTaperedTube([
                [sgn * 0.014 * S, 0.032 * S, L.bridgeZ + 0.014 * S],
                [sgn * 0.072 * S, 0.050 * S, L.bridgeZ + 0.004 * S],
                [sgn * 0.148 * S, 0.042 * S, L.bridgeZ - 0.032 * S]
            ], [0.012 * S, 0.013 * S, 0.010 * S], 10, 8),
            matBrass
        );
        animGroup.add(browBar);

        const cheekGuard = makeMesh(
            `mask_cheek_guard_${side}`,
            makeRoundedBox(0.088 * S, 0.052 * S, 0.022 * S, 0.007 * S, 2, 2.4),
            matIron
        );
        cheekGuard.position.set(sgn * 0.102 * S, -0.032 * S, L.bridgeZ - 0.018 * S);
        cheekGuard.rotation.set(0.08, sgn * 0.42, -sgn * 0.14);
        animGroup.add(cheekGuard);

        const eyeBezel = makeMesh(
            `mask_eye_bezel_${side}`,
            makeRecessedPanel(0.064 * S, 0.034 * S, 0.018 * S, 0.008 * S, 0.009 * S, 0.003 * S, { upAxis: '+z' }),
            matBrass
        );
        eyeBezel.position.set(sgn * L.eyeX, L.eyeY, L.eyeZ);
        eyeBezel.rotation.set(0.04, sgn * 0.24, -sgn * 0.16);
        animGroup.add(eyeBezel);

        const eyeEmber = makeMesh(
            `mask_eye_ember_${side}`,
            makeRoundedBox(0.044 * S, 0.014 * S, 0.006 * S, 0.002 * S, 2, 2.2),
            matEmber,
            false
        );
        eyeEmber.position.set(0, 0, 0.002 * S);
        eyeBezel.add(eyeEmber);

        const eyeLens = makeMesh(
            `mask_eye_lens_${side}`,
            makeRoundedBox(0.048 * S, 0.019 * S, 0.004 * S, 0.0015 * S, 2, 2.2),
            matGlass,
            false
        );
        eyeLens.position.set(0, 0, 0.009 * S);
        eyeBezel.add(eyeLens);

        for (let r = 0; r < 3; r++) {
            const rAng = 0.35 + r * 0.24;
            const rivet = makeMesh(
                `mask_rivet_${side}_${r + 1}`,
                makeLatheProfile([
                    [0, 0],
                    [L.rRivet, 0],
                    [L.rRivet * 0.92, 0.004 * S],
                    [L.rRivet * 0.45, 0.008 * S],
                    [0, 0.009 * S]
                ], 8),
                matBrass
            );
            rivet.position.set(
                sgn * (0.048 + r * 0.046) * S,
                (0.068 - r * 0.009) * S,
                L.bridgeZ + (0.009 - r * 0.018) * S
            );
            rivet.rotation.set(Math.PI * 0.5, 0, -sgn * rAng);
            animGroup.add(rivet);
        }
        if (idx === 0) {
            const cheekStud = makeMesh(
                'mask_cheek_rivet_r',
                makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4),
                matBrass
            );
            cheekStud.position.set(-0.125 * S, -0.028 * S, L.bridgeZ - 0.020 * S);
            animGroup.add(cheekStud);
        }
    }

    const jawPivot = markNamedPart(mountPivotAtLocal('mask_jaw_pivot', animGroup, [0, L.jawHingeY, L.jawHingeZ], {
        role: 'mask_jaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 28] }, defaultOpenRatio: openAmount
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'mask_jaw_offset', {
        rot: [openAmount * (28 * Math.PI / 180), 0, 0]
    });

    const jawPlate = markNamedPart(makeMesh(
        'mask_jaw_plate',
        makeCurvedPatch(L.jawW, L.jawH, L.wallThick, 2.85 / S, 0.72 / S, { segX: 14, segY: 8, oval: 0.34 }),
        matIron
    ));
    jawPlate.position.set(0, -0.046 * S, 0.070 * S);
    jawOffset.add(jawPlate);

    const jawLiner = makeMesh(
        'mask_jaw_liner',
        makeCurvedPatch(L.jawW * 0.90, L.jawH * 0.84, 0.009 * S, 2.88 / S, 0.68 / S, { segX: 12, segY: 6, oval: 0.34 }),
        matLeather
    );
    jawLiner.position.set(0, -0.046 * S, 0.058 * S);
    jawOffset.add(jawLiner);

    const grillePanel = markNamedPart(makeMesh(
        'mask_jaw_grille',
        makeRecessedPanel(0.118 * S, 0.068 * S, 0.020 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }),
        matIron
    ));
    grillePanel.position.set(0, -0.048 * S, 0.082 * S);
    jawOffset.add(grillePanel);

    for (let i = -2; i <= 2; i++) {
        const slat = makeMesh(
            `mask_grille_slat_${i + 3}`,
            makeRoundedBox(0.009 * S, 0.056 * S, 0.014 * S, 0.003 * S, 2, 2.4),
            matBrass
        );
        slat.position.set(i * 0.021 * S, -0.048 * S, 0.089 * S);
        jawOffset.add(slat);
    }

    const chinTrim = makeMesh(
        'mask_chin_trim',
        makeRoundedBox(0.082 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5),
        matBrass
    );
    chinTrim.position.set(0, -0.102 * S, 0.072 * S);
    jawOffset.add(chinTrim);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const trunnion = makeMesh(
            `mask_jaw_trunnion_${side}`,
            makeLatheProfile([
                [0, -0.014 * S],
                [L.rTrunnion, -0.014 * S],
                [L.rTrunnion, 0.008 * S],
                [L.rTrunnion * 0.65, 0.014 * S],
                [0, 0.014 * S]
            ], 12),
            matBrass
        );
        trunnion.position.set(sgn * (L.templeHalfW * 0.78), 0, 0.008 * S);
        trunnion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        jawOffset.add(trunnion);

        const canister = makeMesh(
            `mask_vent_canister_${side}`,
            makeLatheProfile([
                [0, -0.022 * S],
                [L.rCanister * 0.85, -0.022 * S],
                [L.rCanister, -0.010 * S],
                [L.rCanister, 0.012 * S],
                [L.rCanister * 0.72, 0.022 * S],
                [0, 0.022 * S]
            ], 12),
            matBrass
        );
        canister.position.set(sgn * 0.088 * S, -0.056 * S, 0.058 * S);
        canister.rotation.set(Math.PI * 0.5, sgn * 0.52, 0);
        jawOffset.add(canister);

        const ventCore = makeMesh(
            `mask_vent_core_${side}`,
            makeLatheProfile([
                [0, 0],
                [L.rCanister * 0.45, 0],
                [L.rCanister * 0.45, 0.006 * S],
                [0, 0.007 * S]
            ], 10),
            matEmber,
            false
        );
        ventCore.position.set(0, 0.020 * S, 0);
        canister.add(ventCore);
    }

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const limitsY = sgn > 0 ? [0, 90] : [-90, 0];
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, 0.012 * S, -0.052 * S], {
            role: 'temple_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }
        }));

        const knuckle = makeMesh(
            `temple_knuckle_${side}`,
            makeRoundedBox(0.026 * S, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        templePivot.add(knuckle);

        const armTube = makeMesh(
            `temple_arm_${side}`,
            makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.008 * S, 0.004 * S, -L.templeLen * 0.45],
                [sgn * 0.004 * S, -0.008 * S, -L.templeLen * 0.85],
                [-sgn * 0.016 * S, -0.042 * S, -L.templeLen]
            ], [0.012 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 8, { profile: 'strap', aspect: 1.4 }),
            matIron
        );
        templePivot.add(armTube);

        const earPad = makeMesh(
            `temple_ear_pad_${side}`,
            makeRoundedBox(0.016 * S, 0.046 * S, 0.042 * S, 0.006 * S, 2, 2.4),
            matLeather
        );
        earPad.position.set(-sgn * 0.006 * S, -0.024 * S, -L.templeLen * 0.88);
        templePivot.add(earPad);

        const strapBuckle = makeMesh(
            `temple_strap_buckle_${side}`,
            makeRoundedBox(0.018 * S, 0.026 * S, 0.024 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        strapBuckle.position.set(sgn * 0.006 * S, 0.002 * S, -L.templeLen * 0.45);
        templePivot.add(strapBuckle);
    }

    if (hasCrownHalo) {
        const crownArch = markNamedPart(makeMesh(
            'mask_crown_arch',
            makeTaperedTube([
                [-0.145 * S, 0.068 * S, L.bridgeZ - 0.030 * S],
                [-0.082 * S, 0.104 * S, L.bridgeZ + 0.002 * S],
                [0, 0.118 * S, L.bridgeZ + 0.014 * S],
                [0.082 * S, 0.104 * S, L.bridgeZ + 0.002 * S],
                [0.145 * S, 0.068 * S, L.bridgeZ - 0.030 * S]
            ], [0.010 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.010 * S], 14, 8),
            matBrass
        ));
        animGroup.add(crownArch);

        const spikeSpecs = [
            { x: 0, y: 0.114 * S, z: L.bridgeZ + 0.014 * S, h: 0.115 * S * L.crestScale, rz: 0, rx: -0.10 },
            { x: 0.056 * S, y: 0.104 * S, z: L.bridgeZ + 0.006 * S, h: 0.085 * S * L.crestScale, rz: -0.34, rx: -0.08 },
            { x: -0.056 * S, y: 0.104 * S, z: L.bridgeZ + 0.006 * S, h: 0.085 * S * L.crestScale, rz: 0.34, rx: -0.08 },
            { x: 0.108 * S, y: 0.088 * S, z: L.bridgeZ - 0.012 * S, h: 0.062 * S * L.crestScale, rz: -0.66, rx: -0.06 },
            { x: -0.108 * S, y: 0.088 * S, z: L.bridgeZ - 0.012 * S, h: 0.062 * S * L.crestScale, rz: 0.66, rx: -0.06 }
        ];
        for (const [i, sp] of spikeSpecs.entries()) {
            const spike = makeMesh(
                `mask_crown_spike_${i + 1}`,
                makeLatheProfile([
                    [0, 0],
                    [0.014 * S, 0],
                    [0.011 * S, sp.h * 0.25],
                    [0.004 * S, sp.h * 0.85],
                    [0, sp.h]
                ], 6),
                i === 0 ? matBrass : matIron
            );
            spike.position.set(sp.x, sp.y, sp.z);
            spike.rotation.set(sp.rx, 0, sp.rz);
            animGroup.add(spike);
        }

        const waxSeal = markNamedPart(makeMesh(
            'purity_wax_seal_l',
            makeLatheProfile([
                [0, -0.005 * S],
                [L.rSeal, -0.005 * S],
                [L.rSeal * 0.94, 0.005 * S],
                [L.rSeal * 0.65, 0.009 * S],
                [0, 0.009 * S]
            ], 12),
            matSeal
        ));
        waxSeal.position.set(L.templeHalfW * 0.92, -0.018 * S, -0.032 * S);
        waxSeal.rotation.set(0.08, 0.12, -Math.PI * 0.5);
        animGroup.add(waxSeal);

        const parchment = makeMesh(
            'purity_parchment_l',
            makeSubdividedSheet(0.026 * S, 0.115 * S, 0.004 * S, {
                segX: 4, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
                curveZ: -0.018 * S, pleatAmp: 0.003 * S, pleatCount: 2, centered: false
            }),
            matParchment
        );
        parchment.position.set(L.templeHalfW * 0.96, -0.020 * S, -0.034 * S);
        parchment.rotation.set(0.05, Math.PI * 0.5 + 0.12, (rand() - 0.5) * 0.08);
        animGroup.add(parchment);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });

    addCollider({
        name: 'col_mask_face', type: 'box', parentNode: animGroup,
        center: [0, 0.018 * S, L.bridgeZ - 0.015 * S],
        halfExtents: [L.templeHalfW * 0.98, L.upperH * 0.58, 0.068 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_jaw', type: 'box', parentNode: jawOffset,
        center: [0, -0.048 * S, 0.058 * S],
        halfExtents: [L.jawW * 0.48, L.jawH * 0.52, 0.048 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_mask_temples', type: 'box', parentNode: animGroup,
        center: [0, 0.005 * S, -0.052 * S - L.templeLen * 0.5],
        halfExtents: [L.templeHalfW * 1.04, 0.036 * S, L.templeLen * 0.52],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}