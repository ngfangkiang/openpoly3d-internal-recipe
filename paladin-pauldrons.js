// Asset: paladin_pauldrons | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Paladin articulated shoulder pauldrons with gorget yoke, cascading lames, haute-piece & asymmetric heraldic besagew.

export const meta = {
    id: 'paladin_pauldrons',
    name: 'Paladin Shoulder Pauldrons',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shoulders', 'articulated_lames', 'wearable_armor'],
    sceneTags: ['pauldrons', 'shoulder_plates', 'armor', 'wearable', 'medieval', 'paladin', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gilded_steel', options: ['gilded_steel', 'obsidian_dread', 'royal_cobalt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lameTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSpikesAndCrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Paladin', values: { colorway: 'gilded_steel', fitClearance: 1.0, lameTiers: 3, hasSpikesAndCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Light Plate', values: { colorway: 'gilded_steel', fitClearance: 0.9, lameTiers: 2, hasSpikesAndCrest: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vanguard', values: { colorway: 'royal_cobalt', fitClearance: 1.15, lameTiers: 4, hasSpikesAndCrest: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Dread Knight Vigil', values: { colorway: 'obsidian_dread', fitClearance: 1.05, lameTiers: 3, hasSpikesAndCrest: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Tournament', values: { colorway: 'obsidian_dread', fitClearance: 1.0, lameTiers: 4, hasSpikesAndCrest: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paladin_greathelm', 'aegis_kite_shield', 'heraldic_war_cape', 'crusader_breastplate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gilded_steel', 'obsidian_dread', 'royal_cobalt'], 'gilded_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lameTiers = clampInt(options.lameTiers, 2, 4, 3);
    const hasSpikesAndCrest = options.hasSpikesAndCrest !== undefined ? Boolean(options.hasSpikesAndCrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lameTiers, hasSpikesAndCrest, openAmount, nightMode, scale: S });

    const PALETTES = {
        gilded_steel: { steel: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', padding: '#6B2A36', core: '#FF9E2C' },
        obsidian_dread: { steel: '#3A414A', trim: '#A88952', leather: '#2C2320', padding: '#4C1D28', core: '#FF3B6B' },
        royal_cobalt: { steel: '#2F5FA8', trim: '#E0B860', leather: '#4B3220', padding: '#E6DEC8', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.gilded_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 3 });

    const L = strictLayout({
        S,
        fitClearance,
        lameTiers,
        hasSpikesAndCrest,
        collarHalfW: Math.max(0.20, clr.collarHalfW || 0.215) * S,
        archLiftY: Math.max(0.036, clr.shoulderArchLiftY || 0.048) * S,
        neckDepth: 0.145 * S * fitClearance,
        hingeX: Math.max(0.185, (clr.collarHalfW || 0.215) * 0.88) * S,
        hingeY: Math.max(0.048, (clr.shoulderArchLiftY || 0.048) + 0.012) * S,
        domeW: 0.275 * S,
        domeH: 0.205 * S,
        domeThick: 0.022 * S,
        lameStepY: 0.056 * S,
        lameStepX: 0.010 * S,
        rRivet: 0.0085 * S,
        rPin: 0.011 * S,
        rRondel: 0.058 * S,
        rGem: 0.024 * S
    });

    const matSteel = makeMat('mat_pauldron_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pauldron_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matLeather = makeMat('mat_harness_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matPadding = makeMat('mat_quilted_padding', 'cloth_accent', {
        color: pal.padding, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22, nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBesagewDecal = makeCanvasDecal('mat_besagew_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#2B323C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B860';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        for (let k = 0; k < 8; k++) {
            const ang = (k * Math.PI) / 4;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.72);
            ctx.lineTo(r * 0.10, -r * 0.22);
            ctx.lineTo(-r * 0.10, -r * 0.22);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gilded_steel;
        if (matByName.mat_pauldron_steel) matByName.mat_pauldron_steel.color.set(p.steel);
        if (matByName.mat_pauldron_trim) matByName.mat_pauldron_trim.color.set(p.trim);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_quilted_padding) matByName.mat_quilted_padding.color.set(p.padding);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.22);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.015 * S, 0.010 * S], [0.008 * S, 0.036 * S], [0, 0.062 * S]
    ], 8);
    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.034 * S, 8);
    pinGeo.rotateX(Math.PI * 0.5);

    const collarPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, 0, 0], {
        role: 'collar_harness', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-6, 10] }
    }));

    const gorgetFront = markNamedPart(makeMesh('gorget_front_plate', makeCurvedPatch(L.collarHalfW * 1.48, 0.105 * S, 0.018 * S, 1.85, 0.35, { segX: 12, segY: 6, oval: 0.32 }), matSteel));
    gorgetFront.position.set(0, L.archLiftY - 0.052 * S, L.neckDepth);
    gorgetFront.rotation.x = -0.22;
    collarPivot.add(gorgetFront);

    const gorgetFrontTrim = makeMesh('gorget_front_trim', makeTaperedTube([
        [-L.collarHalfW * 0.68, L.archLiftY - 0.020 * S, L.neckDepth * 0.66],
        [-L.collarHalfW * 0.36, L.archLiftY - 0.088 * S, L.neckDepth * 0.98],
        [0, L.archLiftY - 0.102 * S, L.neckDepth * 1.07],
        [L.collarHalfW * 0.36, L.archLiftY - 0.088 * S, L.neckDepth * 0.98],
        [L.collarHalfW * 0.68, L.archLiftY - 0.020 * S, L.neckDepth * 0.66]
    ], 0.009 * S, 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim);
    collarPivot.add(gorgetFrontTrim);

    const gorgetBack = markNamedPart(makeMesh('gorget_back_plate', makeCurvedPatch(L.collarHalfW * 1.54, 0.125 * S, 0.018 * S, 1.75, 0.30, { segX: 12, segY: 6, oval: 0.28 }), matSteel));
    gorgetBack.position.set(0, L.archLiftY - 0.048 * S, -L.neckDepth);
    gorgetBack.rotation.y = Math.PI;
    gorgetBack.rotation.x = -0.18;
    collarPivot.add(gorgetBack);

    const backSpineCrest = makeMesh('gorget_back_spine_crest', makeRoundedBox(0.046 * S, 0.115 * S, 0.026 * S, 0.008 * S, 2, 2.4), matTrim);
    backSpineCrest.position.set(0, L.archLiftY - 0.052 * S, -L.neckDepth - 0.010 * S);
    collarPivot.add(backSpineCrest);

    const frontBezel = makeMesh('gorget_clasp_bezel', makeRoundedBox(0.064 * S, 0.068 * S, 0.024 * S, 0.012 * S, 2, 2.4), matTrim);
    frontBezel.position.set(0, L.archLiftY - 0.054 * S, L.neckDepth + 0.012 * S);
    collarPivot.add(frontBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarPivot, [0, L.archLiftY - 0.054 * S, L.neckDepth + 0.024 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('gorget_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    coreGem.scale.set(0.85, 1.08, 0.55);
    corePivot.add(coreGem);

    const lowerBuckleFront = makeMesh('harness_chest_buckle', makeRoundedBox(0.056 * S, 0.046 * S, 0.018 * S, 0.008 * S, 2, 2.4), matTrim);
    lowerBuckleFront.position.set(0, L.archLiftY - 0.155 * S, L.neckDepth * 0.94);
    collarPivot.add(lowerBuckleFront);

    const lowerBuckleBack = makeMesh('harness_back_buckle', makeRoundedBox(0.054 * S, 0.044 * S, 0.018 * S, 0.008 * S, 2, 2.4), matTrim);
    lowerBuckleBack.position.set(0, L.archLiftY - 0.158 * S, -L.neckDepth * 0.94);
    collarPivot.add(lowerBuckleBack);

    const neckPadRing = makeMesh('gorget_neck_padding', makeTaperedTube([
        [-L.collarHalfW * 0.56, L.archLiftY + 0.012 * S, L.neckDepth * 0.45],
        [0, L.archLiftY - 0.004 * S, L.neckDepth * 0.84],
        [L.collarHalfW * 0.56, L.archLiftY + 0.012 * S, L.neckDepth * 0.45],
        [L.collarHalfW * 0.58, L.archLiftY + 0.018 * S, -L.neckDepth * 0.42],
        [0, L.archLiftY + 0.006 * S, -L.neckDepth * 0.84],
        [-L.collarHalfW * 0.58, L.archLiftY + 0.018 * S, -L.neckDepth * 0.42]
    ], 0.015 * S, 20, 8, { closed: true }), matPadding);
    collarPivot.add(neckPadRing);

    const openRad = openAmount * (32 * Math.PI / 180);
    const pauldronOffsets = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const yokeStrap = makeMesh(`shoulder_yoke_strap_${side}`, makeTaperedTube([
            [sgn * L.collarHalfW * 0.62, L.archLiftY - 0.042 * S, L.neckDepth * 0.82],
            [sgn * L.collarHalfW * 0.82, L.archLiftY + 0.016 * S, L.neckDepth * 0.36],
            [sgn * L.hingeX, L.hingeY + 0.006 * S, 0],
            [sgn * L.collarHalfW * 0.82, L.archLiftY + 0.016 * S, -L.neckDepth * 0.36],
            [sgn * L.collarHalfW * 0.64, L.archLiftY - 0.038 * S, -L.neckDepth * 0.82]
        ], 0.020 * S, 14, 8, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matLeather);
        collarPivot.add(yokeStrap);

        const chestCinch = makeMesh(`chest_cinch_strap_${side}`, makeTaperedTube([
            [sgn * L.collarHalfW * 0.60, L.archLiftY - 0.056 * S, L.neckDepth * 0.84],
            [sgn * 0.070 * S, L.archLiftY - 0.118 * S, L.neckDepth * 0.94],
            [0, L.archLiftY - 0.155 * S, L.neckDepth * 0.93]
        ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1] }), matLeather);
        collarPivot.add(chestCinch);

        const backCinch = makeMesh(`back_cinch_strap_${side}`, makeTaperedTube([
            [sgn * L.collarHalfW * 0.62, L.archLiftY - 0.056 * S, -L.neckDepth * 0.84],
            [sgn * 0.072 * S, L.archLiftY - 0.120 * S, -L.neckDepth * 0.94],
            [0, L.archLiftY - 0.158 * S, -L.neckDepth * 0.93]
        ], 0.014 * S, 10, 6, { profile: 'strap', aspect: 0.38, normalHint: [0, 0, -1] }), matLeather);
        collarPivot.add(backCinch);

        const collarBuckle = makeMesh(`yoke_buckle_${side}`, makeRoundedBox(0.032 * S, 0.022 * S, 0.046 * S, 0.006 * S, 2, 2.4), matTrim);
        collarBuckle.position.set(sgn * (L.hingeX - 0.018 * S), L.hingeY + 0.008 * S, 0);
        collarPivot.add(collarBuckle);

        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, collarPivot, [sgn * L.hingeX, L.hingeY, 0], {
            role: 'shoulder_armor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] },
            defaultOpenRatio: openAmount
        }));
        const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, sgn * openRad] });
        pauldronOffsets[side] = pOffset;

        const hingeBridge = makeMesh(`pauldron_hinge_bridge_${side}`, makeRoundedBox(0.088 * S, 0.022 * S, 0.072 * S, 0.006 * S, 2, 2.4), matLeather);
        hingeBridge.position.set(sgn * 0.020 * S, 0.004 * S, 0);
        pOffset.add(hingeBridge);

        const hingePin = makeMesh(`pauldron_hinge_pin_${side}`, pinGeo, matTrim);
        hingePin.position.set(sgn * 0.004 * S, 0.010 * S, 0);
        pOffset.add(hingePin);

        const domeGroup = makeGroup(`pauldron_dome_grp_${side}`);
        domeGroup.position.set(sgn * 0.095 * S, -0.024 * S, 0);
        domeGroup.rotation.z = sgn * 0.42;
        pOffset.add(domeGroup);

        const mainDome = markNamedPart(makeMesh(`pauldron_main_dome_${side}`, makeCurvedPatch(L.domeW, L.domeH, L.domeThick, 2.45, 1.35, { segX: 12, segY: 8, oval: 0.34 }), matSteel));
        mainDome.rotation.y = sgn * Math.PI * 0.5;
        domeGroup.add(mainDome);

        const innerPad = makeMesh(`pauldron_inner_pad_${side}`, makeCurvedPatch(L.domeW * 0.88, L.domeH * 0.84, 0.014 * S, 2.35, 1.25, { segX: 10, segY: 6, oval: 0.30 }), matPadding);
        innerPad.position.set(-sgn * 0.014 * S, -0.004 * S, 0);
        innerPad.rotation.y = sgn * Math.PI * 0.5;
        domeGroup.add(innerPad);

        const domeRimFront = makeMesh(`pauldron_rim_front_${side}`, makeTaperedTube([
            [sgn * 0.006 * S, L.domeH * 0.40, L.domeW * 0.36],
            [sgn * 0.014 * S, 0, L.domeW * 0.46],
            [sgn * 0.008 * S, -L.domeH * 0.42, L.domeW * 0.38]
        ], 0.010 * S, 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
        const domeRimBack = makeMesh(`pauldron_rim_back_${side}`, makeTaperedTube([
            [sgn * 0.006 * S, L.domeH * 0.40, -L.domeW * 0.36],
            [sgn * 0.014 * S, 0, -L.domeW * 0.46],
            [sgn * 0.008 * S, -L.domeH * 0.42, -L.domeW * 0.38]
        ], 0.010 * S, 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
        const domeRimBot = makeMesh(`pauldron_rim_bot_${side}`, makeTaperedTube([
            [sgn * 0.004 * S, -L.domeH * 0.43, -L.domeW * 0.38],
            [sgn * 0.020 * S, -L.domeH * 0.46, 0],
            [sgn * 0.004 * S, -L.domeH * 0.43, L.domeW * 0.38]
        ], 0.010 * S, 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
        domeGroup.add(domeRimFront, domeRimBack, domeRimBot);

        for (const [rIdx, rz] of [-0.072 * S, 0, 0.072 * S].entries()) {
            const rv = makeMesh(`pauldron_dome_rivet_${side}_${rIdx}`, rivetGeo, matTrim);
            rv.position.set(sgn * (0.022 * S - Math.abs(rz) * 0.14), -L.domeH * 0.32, rz);
            domeGroup.add(rv);
        }

        if (hasSpikesAndCrest) {
            const hautePiece = markNamedPart(makeMesh(`pauldron_haute_piece_${side}`, makeCurvedPatch(0.145 * S, 0.078 * S, 0.016 * S, 2.2, 0.45, { segX: 10, segY: 5, oval: 0.28 }), matSteel));
            hautePiece.position.set(-sgn * 0.018 * S, L.domeH * 0.46, 0);
            hautePiece.rotation.y = sgn * Math.PI * 0.5;
            hautePiece.rotation.z = -sgn * 0.34;
            domeGroup.add(hautePiece);

            const hauteTrim = makeMesh(`pauldron_haute_trim_${side}`, makeTaperedTube([
                [-sgn * 0.032 * S, L.domeH * 0.62, -0.056 * S],
                [-sgn * 0.016 * S, L.domeH * 0.67, 0],
                [-sgn * 0.032 * S, L.domeH * 0.62, 0.056 * S]
            ], 0.008 * S, 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matTrim);
            domeGroup.add(hauteTrim);

            const ridgeKeel = makeMesh(`pauldron_ridge_keel_${side}`, makeTaperedTube([
                [sgn * 0.014 * S, L.domeH * 0.34, -0.095 * S],
                [sgn * 0.030 * S, L.domeH * 0.08, 0],
                [sgn * 0.014 * S, L.domeH * 0.34, 0.095 * S]
            ], 0.012 * S, 10, 8, { profile: 'd_trim', normalHint: [sgn, 0.4, 0] }), matTrim);
            domeGroup.add(ridgeKeel);

            for (const [sIdx, sz] of [-0.058 * S, 0, 0.058 * S].entries()) {
                const spk = makeMesh(`pauldron_spike_${side}_${sIdx}`, spikeGeo, matTrim);
                spk.position.set(sgn * (0.024 * S - Math.abs(sz) * 0.14), L.domeH * (sIdx === 1 ? 0.12 : 0.22), sz);
                spk.rotation.z = -sgn * (Math.PI * 0.5 - 0.18);
                domeGroup.add(spk);
            }

            const runePip = makeMesh(`pauldron_rune_pip_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
            runePip.position.set(sgn * 0.028 * S, -0.012 * S, 0);
            runePip.scale.set(0.55, 1.15, 0.85);
            domeGroup.add(runePip);
        }

        const totalLameDrop = L.lameTiers * L.lameStepY;
        for (const [stIdx, stZ] of [-0.054 * S, 0.054 * S].entries()) {
            const suspStrap = makeMesh(`lame_susp_strap_${side}_${stIdx}`, makeTaperedTube([
                [sgn * 0.112 * S, -0.045 * S, stZ],
                [sgn * (0.140 * S + L.lameTiers * L.lameStepX * 0.45), -0.095 * S - totalLameDrop * 0.48, stZ * 0.94],
                [sgn * (0.142 * S + (L.lameTiers - 1) * L.lameStepX), -0.095 * S - (L.lameTiers - 1) * L.lameStepY, stZ * 0.88]
            ], 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.36, normalHint: [sgn, 0, 0] }), matLeather);
            pOffset.add(suspStrap);
        }

        for (let i = 0; i < L.lameTiers; i++) {
            const frac = i / Math.max(1, L.lameTiers - 1);
            const lameW = (0.245 - frac * 0.052) * S;
            const lameH = 0.072 * S;
            const lameGroup = makeGroup(`pauldron_lame_grp_${side}_${i}`);
            lameGroup.position.set(sgn * (0.148 * S + i * L.lameStepX), -0.104 * S - i * L.lameStepY, 0);
            lameGroup.rotation.z = sgn * (0.18 - i * 0.035);
            pOffset.add(lameGroup);

            const lamePlate = markNamedPart(makeMesh(`pauldron_lame_${side}_${i}`, makeCurvedPatch(lameW, lameH, 0.015 * S, 2.35 + frac * 0.35, 0.32, { segX: 10, segY: 5, oval: 0.24 }), matSteel));
            lamePlate.rotation.y = sgn * Math.PI * 0.5;
            lameGroup.add(lamePlate);

            const lameLip = makeMesh(`pauldron_lame_trim_${side}_${i}`, makeTaperedTube([
                [sgn * 0.004 * S, -lameH * 0.44, -lameW * 0.40],
                [sgn * 0.014 * S, -lameH * 0.46, 0],
                [sgn * 0.004 * S, -lameH * 0.44, lameW * 0.40]
            ], 0.007 * S, 8, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] }), matTrim);
            lameGroup.add(lameLip);

            for (const [lrIdx, lrz] of [-lameW * 0.30, lameW * 0.30].entries()) {
                const lrv = makeMesh(`lame_rivet_${side}_${i}_${lrIdx}`, rivetGeo, matTrim);
                lrv.position.set(sgn * 0.014 * S, 0.004 * S, lrz);
                lameGroup.add(lrv);
            }
        }

        if (side === 'l') {
            const besagewGroup = makeGroup('heraldic_besagew_l');
            besagewGroup.position.set(0.068 * S, -0.078 * S, 0.132 * S);
            besagewGroup.rotation.y = 0.28;
            besagewGroup.rotation.x = 0.12;
            pOffset.add(besagewGroup);

            const rondelDisc = markNamedPart(makeMesh('besagew_rondel_disc', makeLatheProfile([
                [0, -0.008 * S], [L.rRondel * 0.94, -0.008 * S], [L.rRondel, 0], [L.rRondel * 0.92, 0.012 * S], [0, 0.014 * S]
            ], 16), matTrim));
            rondelDisc.rotation.x = Math.PI * 0.5;
            besagewGroup.add(rondelDisc);

            const rondelBoss = makeMesh('besagew_rondel_boss', new THREE.SphereGeometry(0.013 * S, 10, 8), matTrim);
            rondelBoss.position.set(0, 0, 0.015 * S);
            rondelBoss.scale.set(1, 1, 0.6);
            besagewGroup.add(rondelBoss);

            mountSurfaceDecal('besagew_heraldry_decal', rondelDisc, matBesagewDecal, [L.rRondel * 1.66, L.rRondel * 1.66], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: besagewGroup
            });

            const lanyardCord = makeMesh('heraldic_lanyard_l', makeTaperedTube([
                [0.018 * S, -0.056 * S, 0.105 * S],
                [0.044 * S, -0.088 * S, 0.122 * S],
                [0.066 * S, -0.074 * S, 0.128 * S]
            ], 0.007 * S, 10, 6), matTrim);
            pOffset.add(lanyardCord);
        } else {
            const sealBracket = makeMesh('purity_seal_bracket_r', makeRoundedBox(0.028 * S, 0.032 * S, 0.016 * S, 0.006 * S, 2, 2.4), matTrim);
            sealBracket.position.set(-0.078 * S, -0.064 * S, 0.128 * S);
            sealBracket.rotation.y = -0.26;
            pOffset.add(sealBracket);

            const sealRibbon = makeMesh('purity_seal_ribbon_r', makeTaperedTube([
                [-0.078 * S, -0.074 * S, 0.132 * S],
                [-0.088 * S, -0.124 * S, 0.138 * S],
                [-0.080 * S, -0.172 * S, 0.128 * S]
            ], [0.016 * S, 0.014 * S, 0.012 * S], 10, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] }), matPadding);
            pOffset.add(sealRibbon);
        }

        addSocket(`shoulder_fx_${side}`, pOffset, [sgn * 0.12 * S, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
        addCollider({
            name: `col_pauldron_${side}`, type: 'box', parentNode: pPivot,
            center: [sgn * 0.12 * S, -0.08 * S - L.lameTiers * 0.02 * S, 0],
            halfExtents: [0.10 * S, 0.13 * S + L.lameTiers * 0.024 * S, 0.145 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_gorget_hub', type: 'box', parentNode: collarPivot,
        center: [0, L.archLiftY - 0.04 * S, 0],
        halfExtents: [L.collarHalfW * 0.92, 0.11 * S, L.neckDepth + 0.03 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}