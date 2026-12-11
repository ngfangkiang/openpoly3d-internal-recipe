// Asset: spiked_pauldrons | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated heavy-plate spiked pauldrons, gorget yoke, conformed harness & optional skinned war-mantle.
export const meta = {
    id: 'spiked_pauldrons',
    name: 'Spiked Pauldrons',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_pauldrons'],
    sceneTags: ['pauldrons', 'shoulder_armor', 'spiked', 'wearable', 'medieval', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_warlord', options: ['iron_warlord', 'paladin_gilt', 'obsidian_dread'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spikeLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasWarMantle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Warlord', values: { colorway: 'iron_warlord', pauldronsTier: 2, spikeLength: 1.0, liftAmount: 0.0, hasWarMantle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Skirmisher', values: { colorway: 'iron_warlord', pauldronsTier: 1, spikeLength: 0.65, liftAmount: 0.2, hasWarMantle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin', values: { colorway: 'paladin_gilt', pauldronsTier: 3, spikeLength: 1.45, liftAmount: 0.0, hasWarMantle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Dread Night', values: { colorway: 'obsidian_dread', pauldronsTier: 2, spikeLength: 1.2, liftAmount: 0.4, hasWarMantle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raised Guard Plate', values: { colorway: 'paladin_gilt', pauldronsTier: 3, spikeLength: 0.85, liftAmount: 0.6, hasWarMantle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['warlord_horned_helm', 'crimson_battle_cape', 'spiked_kite_shield', 'heavy_gauntlet_bracers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_warlord', 'paladin_gilt', 'obsidian_dread'], 'iron_warlord');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spikeLength = clamp(options.spikeLength, 0.65, 1.45, 1.0);
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const hasWarMantle = options.hasWarMantle !== undefined ? Boolean(options.hasWarMantle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spikeLength, liftAmount, hasWarMantle, nightMode, scale: S });

    const PALETTES = {
        iron_warlord: {
            plate: '#4A525E', trim: '#D4A24C', spike: '#B8C4D0',
            leather: '#5A3A22', cloth: '#9E2A35', core: '#FF9E2C'
        },
        paladin_gilt: {
            plate: '#C4CDD6', trim: '#E0B454', spike: '#DCE4EC',
            leather: '#6E4726', cloth: '#2F6FD6', core: '#00E5FF'
        },
        obsidian_dread: {
            plate: '#2E333C', trim: '#A86B4C', spike: '#7E8794',
            leather: '#3B2820', cloth: '#5C2438', core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_warlord;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const tierMul = 0.88 + pauldronsTier * 0.12;
    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.18 * S, (clr.collarHalfW || 0.20) * S),
        archLiftY: Math.max(0.06 * S, (clr.shoulderArchLiftY || 0.075) * S),
        backClearZ: Math.max(0.032 * S, (clr.backClearZ || 0.038) * S),
        yokeW: 0.24 * S * (0.92 + pauldronsTier * 0.04),
        yokeH: 0.15 * S,
        yokeD: 0.052 * S,
        copeW: 0.24 * S * tierMul,
        copeH: 0.175 * S * tierMul,
        copeThick: 0.022 * S,
        midLameW: 0.205 * S * tierMul,
        midLameH: 0.095 * S * tierMul,
        lowLameW: 0.175 * S * tierMul,
        lowLameH: 0.080 * S * tierMul,
        spikeMainLen: 0.165 * S * spikeLength * tierMul,
        spikeSideLen: 0.115 * S * spikeLength * tierMul,
        spikeFlankLen: 0.088 * S * spikeLength * tierMul,
        rSpikeBase: 0.020 * S * tierMul,
        rRivet: 0.010 * S,
        mantleW: 0.34 * S * (0.90 + pauldronsTier * 0.06),
        mantleLen: 0.44 * S,
        liftRad: liftAmount * (32 * Math.PI / 180)
    });

    const matPlate = makeMat('mat_pauldron_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_pauldron_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpike = makeMat('mat_pauldron_spike', 'metal_hardware', {
        color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLeather = makeMat('mat_pauldron_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_mantle_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_crest_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E2229';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.08);
        ctx.lineTo(cx, cy + rad * 0.58);
        ctx.lineTo(cx - rad * 0.28, cy + rad * 0.08);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.52, cy - rad * 0.06);
        ctx.lineTo(cx + rad * 0.52, cy - rad * 0.06);
        ctx.lineTo(cx, cy + rad * 0.16);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_warlord;
        if (matByName.mat_pauldron_plate) matByName.mat_pauldron_plate.color.set(p.plate);
        if (matByName.mat_pauldron_trim) matByName.mat_pauldron_trim.color.set(p.trim);
        if (matByName.mat_pauldron_spike) matByName.mat_pauldron_spike.color.set(p.spike);
        if (matByName.mat_pauldron_leather) matByName.mat_pauldron_leather.color.set(p.leather);
        if (matByName.mat_mantle_cloth) matByName.mat_mantle_cloth.color.set(p.cloth);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.25);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
    });

    // 1. Back-Mount Pad (z = 0 facing -Z) & Collar Clasp Yoke
    const mountPad = markNamedPart(makeMesh(
        'gorget_mount_pad',
        makeRoundedBox(0.18 * S, 0.13 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matLeather
    ));
    mountPad.position.set(0, L.archLiftY * 0.32, 0.013 * S);
    animGroup.add(mountPad);

    const collarPivot = markNamedPart(mountPivotAtLocal(
        'collar_clasp_pivot',
        animGroup,
        [0, L.archLiftY * 0.42, L.backClearZ],
        { role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] } }
    ));

    const yokePlate = markNamedPart(makeMesh(
        'gorget_yoke_plate',
        makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016 * S, 2, 2.45, 1.08),
        matPlate
    ));
    collarPivot.add(yokePlate);

    const yokeTrimTop = makeMesh(
        'gorget_yoke_trim_top',
        makeRoundedBox(L.yokeW * 0.88, 0.026 * S, L.yokeD + 0.012 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    yokeTrimTop.position.set(0, L.yokeH * 0.46, 0.004 * S);
    collarPivot.add(yokeTrimTop);

    const dorsalCrestGeo = makeBeveledExtrude([
        [-0.036 * S, -0.055 * S],
        [0.036 * S, -0.055 * S],
        [0.052 * S, 0.015 * S],
        [0.0, 0.068 * S],
        [-0.052 * S, 0.015 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 });
    const dorsalCrest = makeMesh('gorget_dorsal_crest', dorsalCrestGeo, matTrim);
    dorsalCrest.position.set(0, 0.005 * S, L.yokeD * 0.5 + 0.006 * S);
    collarPivot.add(dorsalCrest);

    const gorgetArchPts = [
        [-L.collarHalfW * 0.96, L.archLiftY * 0.34, -0.018 * S],
        [-L.collarHalfW * 0.56, L.archLiftY * 0.82, 0.010 * S],
        [0, L.archLiftY * 0.96, 0.020 * S],
        [L.collarHalfW * 0.56, L.archLiftY * 0.82, 0.010 * S],
        [L.collarHalfW * 0.96, L.archLiftY * 0.34, -0.018 * S]
    ];
    const gorgetArch = markNamedPart(makeMesh(
        'gorget_neck_arch',
        makeTaperedTube(gorgetArchPts, [0.024 * S, 0.028 * S, 0.030 * S, 0.028 * S, 0.024 * S], lodSeg(18, 12), lodSeg(10, 8), {
            profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0]
        }),
        matPlate
    ));
    collarPivot.add(gorgetArch);

    // Central Dorsal Rune Core
    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        collarPivot,
        [0, 0.008 * S, L.yokeD * 0.5 + 0.030 * S],
        {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }
    ));
    const coreBezelGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.034 * S, 0.010 * S], [0.022 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(8, 6));
    const coreBezel = makeMesh('dorsal_core_bezel', coreBezelGeo, matTrim);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0, -0.012 * S);
    const coreGem = makeMesh('dorsal_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    coreGem.position.set(0, 0, 0.008 * S);
    corePivot.add(coreBezel, coreGem);

    // Conformed Over-Shoulder Leather Straps + Brass Buckles
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const strapGeo = makeTorsoConformedStrap(
            clr,
            [sgn * L.yokeW * 0.34, L.archLiftY * 0.15, L.backClearZ + 0.010 * S],
            [sgn * L.collarHalfW * 0.68, -0.06 * S, -0.14 * S],
            { mode: 'over_shoulder', strapWidth: 0.036 * S, strapThick: 0.010 * S, clearance: 0.014 * S }
        );
        animGroup.add(makeMesh(`harness_strap_${side}`, strapGeo, matLeather));

        const buckle = makeMesh(
            `harness_buckle_${side}`,
            makeRoundedBox(0.044 * S, 0.034 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        buckle.position.set(sgn * L.yokeW * 0.34, L.archLiftY * 0.15, L.backClearZ + 0.018 * S);
        animGroup.add(buckle);
    }

    // Shared Helper Geometries (Rivet & Spike Collar)
    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.96, L.rRivet * 0.55],
        [L.rRivet * 0.52, L.rRivet * 0.95], [0, L.rRivet]
    ], lodSeg(8, 6));

    const spikeCollarGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rSpikeBase * 1.38, -0.010 * S],
        [L.rSpikeBase * 1.48, 0.008 * S], [L.rSpikeBase * 1.12, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(8, 6));

    // 2. Articulated Left (-X) & Right (+X) Spiked Pauldrons (Back-Mount Handedness Iron Law)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hingePos = [sgn * L.collarHalfW, L.archLiftY * 0.36, -0.018 * S];

        // Solid Mechanical Bridge from Dorsal Yoke to Pauldron Hinge
        makeStrutBetween(
            `yoke_hinge_bridge_${side}`,
            [sgn * L.yokeW * 0.42, L.archLiftY * 0.16, 0.004 * S],
            hingePos,
            [0.020 * S, 0.018 * S],
            matTrim,
            { embed: 0.018 * S, radialSeg: lodSeg(8, 6), parent: collarPivot }
        );

        const pPivot = markNamedPart(mountPivotAtLocal(
            `pauldron_${side}_pivot`,
            collarPivot,
            hingePos,
            {
                role: `pauldron_${side}`,
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-45, 10] } : { z: [-10, 45] }
            }
        ));

        const pHost = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, { rot: [0, 0, sgn * L.liftRad] });

        // Hinge Boss & Inner Leather Padding
        const hingeBoss = makeMesh(
            `pauldron_hinge_boss_${side}`,
            makeRoundedBox(0.056 * S, 0.052 * S, 0.072 * S, 0.014 * S, 2, 2.4),
            matTrim
        );
        pHost.add(hingeBoss);

        const padLiner = makeMesh(
            `pauldron_liner_${side}`,
            makeRoundedBox(0.058 * S, 0.11 * S, 0.15 * S, 0.018 * S, 2, 2.4),
            matLeather
        );
        padLiner.position.set(sgn * 0.036 * S, -0.048 * S, 0);
        pHost.add(padLiner);

        // Tier 1: Upper Hero Dome Cope (Convex outward along sgn * X, tilted upward)
        const domeFrame = new THREE.Group();
        domeFrame.name = `pauldron_dome_frame_${side}`;
        domeFrame.position.set(sgn * 0.068 * S, -0.018 * S, 0);
        domeFrame.rotation.z = sgn * 0.38;
        pHost.add(domeFrame);

        const copeMesh = markNamedPart(makeMesh(
            `pauldron_cope_${side}`,
            makeCurvedPatch(L.copeW, L.copeH, L.copeThick, 2.35, 1.85, { segX: lodSeg(12, 8), segY: lodSeg(10, 8), oval: 0.58 }),
            matPlate
        ));
        copeMesh.rotation.y = sgn * Math.PI * 0.5;
        domeFrame.add(copeMesh);

        // Rolled Brass Rim Band around Cope Lower Arc
        const rimPts = [
            [sgn * 0.008 * S, -L.copeH * 0.44, -L.copeW * 0.44],
            [sgn * 0.022 * S, -L.copeH * 0.48, -L.copeW * 0.22],
            [sgn * 0.028 * S, -L.copeH * 0.50, 0],
            [sgn * 0.022 * S, -L.copeH * 0.48, L.copeW * 0.22],
            [sgn * 0.008 * S, -L.copeH * 0.44, L.copeW * 0.44]
        ];
        const rimBand = makeMesh(
            `pauldron_rim_band_${side}`,
            makeTaperedTube(rimPts, 0.013 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'd_trim', normalHint: [sgn, 0, 0] }),
            matTrim
        );
        domeFrame.add(rimBand);

        // Haute-Piece (Upward Neck-Guard Flange, slightly taller on Right for subtle asymmetry)
        const flangeH = (side === 'r' ? 0.088 : 0.072) * S * tierMul;
        const flangeGeo = makeBeveledExtrude([
            [-L.copeW * 0.34, 0],
            [L.copeW * 0.34, 0],
            [L.copeW * 0.24, flangeH],
            [0, flangeH * 1.18],
            [-L.copeW * 0.24, flangeH]
        ], 0.018 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const hautePiece = makeMesh(`pauldron_hautepiece_${side}`, flangeGeo, matPlate);
        hautePiece.position.set(-sgn * 0.014 * S, L.copeH * 0.34, 0);
        hautePiece.rotation.z = sgn * 0.22;
        domeFrame.add(hautePiece);

        // Tier 2: Mid Overlapping Lame (stepped down & inset radially for zero Z-fighting)
        const midLame = makeMesh(
            `pauldron_lame_mid_${side}`,
            makeCurvedPatch(L.midLameW, L.midLameH, 0.018 * S, 2.2, 1.2, { segX: lodSeg(10, 8), segY: lodSeg(6, 5), oval: 0.42 }),
            matPlate
        );
        midLame.rotation.y = sgn * Math.PI * 0.5;
        midLame.position.set(sgn * 0.082 * S, -0.105 * S * tierMul, 0);
        midLame.rotation.z = sgn * 0.14;
        pHost.add(midLame);

        // Tier 3: Lower Articulated Lame + Brass Trim Strip
        const lowLame = makeMesh(
            `pauldron_lame_low_${side}`,
            makeCurvedPatch(L.lowLameW, L.lowLameH, 0.016 * S, 2.0, 1.0, { segX: lodSeg(10, 8), segY: lodSeg(6, 5), oval: 0.36 }),
            matPlate
        );
        lowLame.rotation.y = sgn * Math.PI * 0.5;
        lowLame.position.set(sgn * 0.088 * S, -0.170 * S * tierMul, 0);
        lowLame.rotation.z = sgn * 0.05;
        pHost.add(lowLame);

        const lowTrim = makeMesh(
            `pauldron_low_trim_${side}`,
            makeRoundedBox(0.018 * S, 0.016 * S, L.lowLameW * 0.78, 0.005 * S, 2, 2.2),
            matTrim
        );
        lowTrim.position.set(sgn * 0.098 * S, -0.204 * S * tierMul, 0);
        pHost.add(lowTrim);

        // Chunky 1.5x Brass Rivets along Cope & Lower Lame
        for (const [rIdx, zFrac] of [-0.30, 0.0, 0.30].entries()) {
            const rvTop = makeMesh(`pauldron_rivet_top_${rIdx}_${side}`, rivetGeo, matTrim);
            rvTop.position.set(sgn * 0.022 * S, -L.copeH * 0.34, zFrac * L.copeW);
            rvTop.rotation.z = -sgn * Math.PI * 0.5;
            domeFrame.add(rvTop);

            const rvLow = makeMesh(`pauldron_rivet_low_${rIdx}_${side}`, rivetGeo, matTrim);
            rvLow.position.set(sgn * 0.100 * S, -0.172 * S * tierMul, zFrac * L.lowLameW * 0.85);
            rvLow.rotation.z = -sgn * Math.PI * 0.5;
            pHost.add(rvLow);
        }

        // Hero Forged Spikes: 3 Upper Crest Spikes (Fore, Apex, Aft) + 2 Lower Flank Spikes
        const crestSpecs = [
            { tag: 'apex', pos: [sgn * 0.018 * S, 0.020 * S, 0], len: L.spikeMainLen, rMul: 1.08, tiltZ: 0.0, pitchX: 0.0 },
            { tag: 'fore', pos: [sgn * 0.006 * S, 0.006 * S, -L.copeW * 0.28], len: L.spikeSideLen, rMul: 0.88, tiltZ: -0.12, pitchX: -0.34 },
            { tag: 'aft', pos: [sgn * 0.006 * S, 0.006 * S, L.copeW * 0.28], len: L.spikeSideLen, rMul: 0.88, tiltZ: -0.12, pitchX: 0.34 }
        ];
        for (const sp of crestSpecs) {
            const spMount = new THREE.Group();
            spMount.name = `pauldron_spike_${sp.tag}_${side}`;
            spMount.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMount.rotation.set(sp.pitchX, 0, -sgn * (Math.PI * 0.5 - 0.18 - sp.tiltZ));
            domeFrame.add(spMount);

            const collar = makeMesh(`spike_collar_${sp.tag}_${side}`, spikeCollarGeo, matTrim);
            collar.scale.set(sp.rMul, 1, sp.rMul);
            spMount.add(collar);

            const curvePts = [
                [0, 0.006 * S, 0],
                [-sgn * 0.010 * S, sp.len * 0.52, 0],
                [-sgn * 0.028 * S, sp.len, 0]
            ];
            const bladeGeo = makeTaperedTube(
                curvePts,
                [L.rSpikeBase * sp.rMul, L.rSpikeBase * 0.48 * sp.rMul, 0.003 * S],
                lodSeg(10, 7),
                lodSeg(6, 5)
            );
            spMount.add(makeMesh(`spike_blade_${sp.tag}_${side}`, bladeGeo, matSpike));
        }

        for (const [fIdx, zSgn] of [-1, 1].entries()) {
            const flMount = new THREE.Group();
            flMount.name = `pauldron_flank_spike_${fIdx}_${side}`;
            flMount.position.set(sgn * 0.090 * S, -0.105 * S * tierMul, zSgn * L.midLameW * 0.24);
            flMount.rotation.set(zSgn * 0.28, 0, -sgn * (Math.PI * 0.5 + 0.12));
            pHost.add(flMount);

            const flCollar = makeMesh(`flank_collar_${fIdx}_${side}`, spikeCollarGeo, matTrim);
            flCollar.scale.set(0.76, 0.85, 0.76);
            flMount.add(flCollar);

            const flPts = [
                [0, 0.005 * S, 0],
                [-sgn * 0.008 * S, L.spikeFlankLen * 0.55, 0],
                [-sgn * 0.018 * S, L.spikeFlankLen, 0]
            ];
            flMount.add(makeMesh(
                `flank_blade_${fIdx}_${side}`,
                makeTaperedTube(flPts, [L.rSpikeBase * 0.74, L.rSpikeBase * 0.34, 0.0025 * S], lodSeg(8, 6), lodSeg(6, 5)),
                matSpike
            ));
        }

        // Hero Asymmetry: Left (-X) Heraldic Crest Escutcheon + Battle Chain | Right (+X) Breaker Rib + Glowing Rune Stud
        if (side === 'l') {
            const crestPlate = makeMesh(
                'pauldron_heraldic_shield_l',
                makeRoundedBox(0.016 * S, 0.072 * S, 0.072 * S, 0.008 * S, 2, 2.4),
                matTrim
            );
            crestPlate.position.set(sgn * 0.032 * S, -0.022 * S, -0.002 * S);
            domeFrame.add(crestPlate);

            mountSurfaceDecal('pauldron_sigil_decal_l', crestPlate, matCrestDecal, [0.056 * S, 0.056 * S], {
                face: '-x', shape: 'circle', surfaceOffset: 0.0045
            });

            const chainPts = [
                [sgn * 0.076 * S, -0.032 * S, -L.copeW * 0.38],
                [sgn * 0.106 * S, -0.095 * S, -L.copeW * 0.34],
                [sgn * 0.092 * S, -0.158 * S, -L.lowLameW * 0.34]
            ];
            pHost.add(makeMesh(
                'pauldron_war_chain_l',
                makeTaperedTube(chainPts, 0.009 * S, lodSeg(12, 8), lodSeg(6, 5)),
                matTrim
            ));
        } else {
            const breakerRib = makeMesh(
                'pauldron_breaker_rib_r',
                makeRoundedBox(0.024 * S, 0.11 * S, 0.026 * S, 0.006 * S, 2, 2.3),
                matTrim
            );
            breakerRib.position.set(sgn * 0.026 * S, -0.015 * S, -L.copeW * 0.14);
            domeFrame.add(breakerRib);

            const runeStud = makeMesh(
                'pauldron_rune_stud_r',
                makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)),
                matCore,
                false
            );
            runeStud.position.set(sgn * 0.034 * S, -0.016 * S, L.copeW * 0.12);
            domeFrame.add(runeStud);
        }

        // Dynamic VFX Socket & Collider per Pauldron
        addSocket(`shoulder_fx_${side}`, pHost, [sgn * 0.15 * S, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
        addCollider({
            name: `col_pauldron_${side}`, type: 'box', parentNode: pPivot,
            center: [sgn * 0.09 * S, -0.06 * S, 0],
            halfExtents: [0.11 * S * tierMul, 0.14 * S * tierMul, 0.13 * S * tierMul],
            layer: 'equipment'
        });
    }

    // 3. Optional Skinned War-Mantle Drape (Structure Toggle)
    if (hasWarMantle) {
        const capePivot = markNamedPart(mountPivotAtLocal(
            'cape_pivot',
            collarPivot,
            [0, -L.yokeH * 0.28, L.yokeD * 0.28],
            { role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 65], z: [-18, 18] } }
        ));

        const mantleGeo = makeSubdividedSheet(L.mantleW, L.mantleLen, 0.010 * S, {
            segX: lodSeg(8, 6),
            segY: lodSeg(10, 6),
            topWidthRatio: 0.68,
            bottomWidthRatio: 1.16,
            curveZ: 0.055 * S,
            wrapCurvX: 1.05,
            pleatAmp: 0.012 * S,
            pleatCount: 4,
            centered: false
        });
        const mantleRig = bindAutoSkinByAxis('war_mantle_drape', mantleGeo, matCloth, {
            boneCount: 3, bonePrefix: 'cape_', axis: 'y', invert: true, pinRoot: true, parent: capePivot
        });
        if (mantleRig && mantleRig.mesh) {
            mantleRig.mesh.receiveShadow = false;
        }
        if (mantleRig && mantleRig.bones) {
            for (const bone of mantleRig.bones) {
                registerJoint(bone, {
                    role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                    axes: ['x', 'z'], limitsDeg: { x: [-12, 75], z: [-20, 20] }
                });
            }
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? -1 : 1;
            const claspPin = makeMesh(`mantle_clasp_${side}`, rivetGeo, matTrim);
            claspPin.scale.set(1.5, 1.5, 1.5);
            claspPin.position.set(sgn * L.yokeW * 0.34, -L.yokeH * 0.26, L.yokeD * 0.5 + 0.004 * S);
            claspPin.rotation.x = Math.PI * 0.5;
            collarPivot.add(claspPin);
        }
    }

    // 4. Mandatory Root Socket & Gorget Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_gorget_yoke', type: 'box', parentNode: collarPivot,
        center: [0, 0.02 * S, 0],
        halfExtents: [L.collarHalfW * 0.95, 0.095 * S, 0.065 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}