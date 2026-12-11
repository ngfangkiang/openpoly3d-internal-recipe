// Asset: articulated_steel_gauntlets | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Matched pair of heavy articulated steel plate gauntlets with hinged fingers, opposable thumbs,
// flared hourglass vambraces, leather undergloves, brass rivets, and optional knuckle spikes & rune cores.

export const meta = {
    id: 'articulated_steel_gauntlets',
    name: 'Articulated Steel Gauntlets',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hands', 'articulated_fingers', 'combat_armor'],
    sceneTags: ['gauntlets', 'armor', 'knight', 'paladin', 'medieval', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'obsidian_knight', 'gilded_paladin', 'forged_iron'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasKnuckleSpikes: { type: 'boolean', group: 'structure', default: true },
        hasRuneCore: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Royal Knight Ready', values: { colorway: 'royal_steel', fitClearance: 1.0, scale: 1.0, hasKnuckleSpikes: true, hasRuneCore: true, openAmount: 0.25, nightMode: false } },
        compact_min: { label: 'Clenched Iron Fist', values: { colorway: 'forged_iron', fitClearance: 0.9, scale: 0.85, hasKnuckleSpikes: false, hasRuneCore: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Paladin Plate', values: { colorway: 'gilded_paladin', fitClearance: 1.2, scale: 1.2, hasKnuckleSpikes: true, hasRuneCore: true, openAmount: 0.55, nightMode: false } },
        night_or_state: { label: 'Night Arcane Gauntlets', values: { colorway: 'obsidian_knight', fitClearance: 1.05, scale: 1.05, hasKnuckleSpikes: true, hasRuneCore: true, openAmount: 0.15, nightMode: true } },
        alt_silhouette: { label: 'Open Ceremonial Parade', values: { colorway: 'gilded_paladin', fitClearance: 1.0, scale: 1.05, hasKnuckleSpikes: false, hasRuneCore: true, openAmount: 0.95, nightMode: false } }
    },
    relatedAssets: ['paladin_visored_helm', 'kite_heraldry_shield', 'plate_pauldron_mantle', 'templar_longsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeFaceted, makeBeveledExtrude,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_paladin', 'forged_iron'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasKnuckleSpikes = options.hasKnuckleSpikes !== undefined ? Boolean(options.hasKnuckleSpikes) : true;
    const hasRuneCore = options.hasRuneCore !== undefined ? Boolean(options.hasRuneCore) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasKnuckleSpikes, hasRuneCore, openAmount, nightMode });

    const PALETTES = {
        royal_steel: { steel: '#B8C4D0', darkIron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', core: '#00E5FF', crestBg: '#2F6FD6' },
        obsidian_knight: { steel: '#4A525E', darkIron: '#252930', brass: '#C68B59', leather: '#3B2820', core: '#FF3B6B', crestBg: '#6E2B38' },
        gilded_paladin: { steel: '#D8DEE6', darkIron: '#4D5562', brass: '#E2B454', leather: '#6B4226', core: '#FF9E2C', crestBg: '#C93B4B' },
        forged_iron: { steel: '#7A828E', darkIron: '#343A42', brass: '#A98A5C', leather: '#4C3320', core: '#00E5FF', crestBg: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });
    const fitMul = fitClearance * (0.94 + 0.06 * (clr.collarHalfW ? clamp(clr.collarHalfW / 0.22, 0.9, 1.15, 1.0) : 1.0));

    const L = strictLayout({
        S,
        pairHalfX: 0.145 * S * fitMul,
        cuffLen: 0.215 * S,
        rCuffRearX: 0.072 * S * fitMul,
        rCuffRearY: 0.064 * S * fitMul,
        rWristX: 0.054 * S * fitMul,
        rWristY: 0.044 * S * fitMul,
        palmW: 0.118 * S * fitMul,
        palmH: 0.056 * S * fitMul,
        palmL: 0.112 * S,
        knuckleZ: 0.112 * S,
        proxLen: 0.060 * S,
        distLen: 0.050 * S,
        rRivet: 0.0075 * S,
        rGem: 0.020 * S,
        hasKnuckleSpikes,
        hasRuneCore
    });

    const matSteel = makeMat('mat_gauntlet_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matDarkIron = makeMat('mat_gauntlet_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_gauntlet_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_gauntlet_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_gauntlet_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matHeraldry = makeCanvasDecal('mat_gauntlet_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_gauntlet_steel) matByName.mat_gauntlet_steel.color.set(p.steel);
        if (matByName.mat_gauntlet_iron) matByName.mat_gauntlet_iron.color.set(p.darkIron);
        if (matByName.mat_gauntlet_brass) matByName.mat_gauntlet_brass.color.set(p.brass);
        if (matByName.mat_gauntlet_leather) matByName.mat_gauntlet_leather.color.set(p.leather);
        if (matByName.mat_gauntlet_core) {
            matByName.mat_gauntlet_core.color.set(p.core);
            setDayEmissive(matByName.mat_gauntlet_core, p.core, 0.25);
            setNightEmissive(matByName.mat_gauntlet_core, p.core, 1.45);
        }
    });

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet * 0.92, L.rRivet * 0.55], [L.rRivet * 0.55, L.rRivet * 0.92], [0, L.rRivet * 1.05]
    ], 8);
    const spikeGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.009 * S, 0.006 * S], [0.004 * S, 0.022 * S], [0, 0.030 * S]
    ], 6);

    const octProfile = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rMod = (i % 5 === 0) ? 1.04 : 0.98;
        octProfile.push([Math.cos(a) * rMod, Math.sin(a) * rMod]);
    }

    const rootPivot = markNamedPart(mountPivotAtLocal('gauntlets_root_pivot', animGroup, [0, 0, 0], {
        role: 'equipment_root', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 20], y: [-25, 25] }
    }));

    const wristCurlRad = THREE.MathUtils.degToRad(10 - openAmount * 18);
    const proxCurlRad = THREE.MathUtils.degToRad(68 * (1 - openAmount) - 6 * openAmount);
    const distCurlRad = THREE.MathUtils.degToRad(62 * (1 - openAmount));
    const thumbPitchRad = THREE.MathUtils.degToRad(38 * (1 - openAmount) - 6 * openAmount);
    const thumbYawMag = THREE.MathUtils.degToRad(32 * (1 - openAmount) - 10 * openAmount);

    const fingerSpecs = [
        { key: 'index', xOff: -0.039, lenMul: 0.96, w: 0.0245 },
        { key: 'middle', xOff: -0.013, lenMul: 1.05, w: 0.0255 },
        { key: 'ring', xOff: 0.014, lenMul: 0.98, w: 0.0245 },
        { key: 'pinky', xOff: 0.039, lenMul: 0.80, w: 0.0215 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gBase = markNamedPart(makeGroup(`gauntlet_${side}_assembly`));
        gBase.position.set(sgn * L.pairHalfX, 0, 0);
        gBase.rotation.set(THREE.MathUtils.degToRad(-8), sgn * THREE.MathUtils.degToRad(-12), sgn * THREE.MathUtils.degToRad(8));
        rootPivot.add(gBase);

        const cuffPath = [[0, 0.004 * S, -L.cuffLen], [0, 0.002 * S, -L.cuffLen * 0.56], [0, 0, -L.cuffLen * 0.22], [0, 0, -0.010 * S]];
        const cuffShellGeo = makeLoftSurface(cuffPath, [
            { t: 0.0, profile: octProfile, scaleX: L.rCuffRearX, scaleY: L.rCuffRearY },
            { t: 0.44, profile: octProfile, scaleX: L.rCuffRearX * 0.84, scaleY: L.rCuffRearY * 0.84 },
            { t: 0.78, profile: octProfile, scaleX: L.rWristX * 1.04, scaleY: L.rWristY * 1.06 },
            { t: 1.0, profile: octProfile, scaleX: L.rWristX * 1.12, scaleY: L.rWristY * 1.14 }
        ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const cuffShell = markNamedPart(makeMesh(`cuff_vambrace_${side}`, cuffShellGeo, matSteel));
        gBase.add(cuffShell);

        const linerGeo = makeLoftSurface(
            [[0, 0.004 * S, -L.cuffLen + 0.006 * S], [0, 0, -0.018 * S]],
            [
                { t: 0, profile: 'circle', scaleX: L.rCuffRearX * 0.86, scaleY: L.rCuffRearY * 0.86 },
                { t: 1, profile: 'circle', scaleX: L.rWristX * 0.90, scaleY: L.rWristY * 0.90 }
            ],
            { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
        );
        gBase.add(makeMesh(`cuff_leather_liner_${side}`, linerGeo, matLeather));

        const rimPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            rimPts.push([Math.cos(a) * L.rCuffRearX * 1.02, 0.004 * S + Math.sin(a) * L.rCuffRearY * 1.02, -L.cuffLen]);
        }
        gBase.add(makeMesh(`cuff_brass_rim_${side}`, makeTaperedTube(rimPts, 0.011 * S, 20, 8, { closed: true }), matBrass));

        const dorsalCrest = makeMesh(`cuff_dorsal_crest_${side}`, makeRoundedBox(0.056 * S * fitMul, 0.016 * S, 0.135 * S, 0.006 * S, 2, 2.4), matSteel);
        dorsalCrest.position.set(0, L.rCuffRearY * 0.90, -L.cuffLen * 0.56);
        dorsalCrest.rotation.x = THREE.MathUtils.degToRad(7);
        gBase.add(dorsalCrest);

        const crestTrim = makeMesh(`cuff_crest_trim_${side}`, makeRoundedBox(0.016 * S, 0.010 * S, 0.145 * S, 0.004 * S, 2, 2.3), matBrass);
        crestTrim.position.set(0, L.rCuffRearY * 0.96, -L.cuffLen * 0.56);
        crestTrim.rotation.x = THREE.MathUtils.degToRad(7);
        gBase.add(crestTrim);

        if (side === 'r') {
            const crestPlate = makeMesh('cuff_heraldry_plaque_r', makeRoundedBox(0.058 * S, 0.010 * S, 0.058 * S, 0.004 * S, 2, 2.5), matBrass);
            crestPlate.position.set(0, L.rCuffRearY * 0.99, -L.cuffLen * 0.62);
            crestPlate.rotation.x = THREE.MathUtils.degToRad(7);
            gBase.add(crestPlate);
            mountSurfaceDecal('cuff_heraldry_decal_r', crestPlate, matHeraldry, [0.048 * S, 0.048 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: gBase
            });
        } else {
            const finShape = [[0, 0], [0.032 * S, 0.010 * S], [0.026 * S, 0.115 * S], [0, 0.135 * S]];
            const parryFin = makeMesh('cuff_parry_fin_l', makeBeveledExtrude(finShape, 0.012 * S, 0.003 * S, { axis: 'y' }), matSteel);
            parryFin.position.set(L.rCuffRearX * 0.92, 0.004 * S, -L.cuffLen * 0.88);
            parryFin.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.5);
            gBase.add(parryFin);
        }

        for (let si = 0; si < 2; si++) {
            const zStrap = -L.cuffLen * (0.38 + si * 0.34);
            const rx = L.rWristX + (L.rCuffRearX - L.rWristX) * (0.35 + si * 0.42);
            const ry = L.rWristY + (L.rCuffRearY - L.rWristY) * (0.35 + si * 0.42);
            const strapPts = [];
            for (let k = 0; k <= 10; k++) {
                const a = Math.PI * 0.15 + (k / 10) * Math.PI * 1.70;
                strapPts.push([Math.cos(a) * rx * 1.03, -Math.abs(Math.sin(a)) * ry * 1.04 - 0.002 * S, zStrap]);
            }
            gBase.add(makeMesh(`cuff_strap_${si + 1}_${side}`, makeTaperedTube(strapPts, 0.008 * S, 14, 6, { profile: 'strap', aspect: 2.0 }), matLeather));
            const buckle = makeMesh(`cuff_buckle_${si + 1}_${side}`, makeRoundedBox(0.022 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.3), matBrass);
            buckle.position.set(sgn * rx * 0.42, -ry * 1.02, zStrap);
            gBase.add(buckle);
        }

        for (let li = 0; li < 3; li++) {
            const zLame = -0.048 * S + li * 0.021 * S;
            const lameGeo = makeCurvedPatch(L.rWristX * 2.15, 0.030 * S, 0.010 * S, 1.35 / S, 0.15 / S, { segX: 10, segY: 4 });
            const lame = makeMesh(`wrist_lame_${li + 1}_${side}`, lameGeo, li === 1 ? matDarkIron : matSteel);
            lame.rotation.x = -Math.PI * 0.5;
            lame.position.set(0, L.rWristY * 1.05 + li * 0.002 * S, zLame);
            gBase.add(lame);
            for (const rSide of [-1, 1]) {
                const riv = makeMesh(`wrist_rivet_${li + 1}_${rSide > 0 ? 'p' : 'n'}_${side}`, rivetGeo, matBrass);
                riv.position.set(rSide * L.rWristX * 0.96, L.rWristY * 0.36, zLame);
                riv.rotation.z = -rSide * Math.PI * 0.42;
                gBase.add(riv);
            }
        }

        const wristPivot = markNamedPart(mountPivotAtLocal(`wrist_${side}_pivot`, gBase, [0, 0, 0], {
            role: 'wrist_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-18, 18] }
        }));
        const wristOffset = makeOffsetGroup(wristPivot, `wrist_${side}_offset`, { rot: [wristCurlRad, 0, 0] });

        const palmLeather = makeMesh(`palm_leather_${side}`, makeRoundedBox(L.palmW * 0.92, L.palmH * 0.86, L.palmL * 0.96, 0.016 * S, 2, 2.5), matLeather);
        palmLeather.position.set(0, -0.004 * S, L.palmL * 0.48);
        wristOffset.add(palmLeather);

        const palmPad = makeMesh(`palm_grip_pad_${side}`, makeRoundedBox(L.palmW * 0.78, 0.014 * S, L.palmL * 0.64, 0.006 * S, 2, 2.4), matDarkIron);
        palmPad.position.set(0, -L.palmH * 0.44, L.palmL * 0.54);
        wristOffset.add(palmPad);

        const metaGeo = makeCurvedPatch(L.palmW * 1.08, L.palmL * 0.94, 0.012 * S, 1.15 / S, 0.35 / S, { segX: 12, segY: 6 });
        const metaPlate = markNamedPart(makeMesh(`metacarpal_plate_${side}`, metaGeo, matSteel));
        metaPlate.rotation.x = -Math.PI * 0.5;
        metaPlate.position.set(0, L.palmH * 0.52, L.palmL * 0.48);
        wristOffset.add(metaPlate);

        const metaTrim = makeMesh(`metacarpal_trim_${side}`, makeRoundedBox(L.palmW * 1.04, 0.012 * S, 0.018 * S, 0.004 * S, 2, 2.4), matBrass);
        metaTrim.position.set(0, L.palmH * 0.56, L.palmL * 0.14);
        wristOffset.add(metaTrim);

        const knuckleBar = makeMesh(`knuckle_gadling_bar_${side}`, makeRoundedBox(L.palmW * 1.08, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.4), matDarkIron);
        knuckleBar.position.set(0, L.palmH * 0.48, L.knuckleZ * 0.92);
        wristOffset.add(knuckleBar);

        if (L.hasKnuckleSpikes) {
            for (const fSpec of fingerSpecs) {
                const kx = sgn * fSpec.xOff * S * fitMul;
                const spCollar = makeMesh(`knuckle_collar_${fSpec.key}_${side}`, rivetGeo, matBrass);
                spCollar.position.set(kx, L.palmH * 0.64, L.knuckleZ * 0.92);
                spCollar.scale.set(1.4, 1.0, 1.4);
                const sp = makeMesh(`knuckle_spike_${fSpec.key}_${side}`, spikeGeo, matSteel);
                sp.position.set(kx, L.palmH * 0.66, L.knuckleZ * 0.92);
                sp.rotation.x = THREE.MathUtils.degToRad(24);
                wristOffset.add(spCollar, sp);
            }
            const ulnarGuard = makeMesh(`ulnar_flange_${side}`, makeRoundedBox(0.016 * S, 0.032 * S, L.palmL * 0.78, 0.005 * S, 2, 2.3), matSteel);
            ulnarGuard.position.set(sgn * L.palmW * 0.54, 0.002 * S, L.palmL * 0.50);
            wristOffset.add(ulnarGuard);
        }

        if (L.hasRuneCore) {
            const bezelGeo = makeLatheProfile([
                [0, 0], [L.rGem * 1.35, 0], [L.rGem * 1.42, 0.007 * S], [L.rGem * 1.05, 0.012 * S], [0, 0.010 * S]
            ], 8);
            const bezel = makeMesh(`rune_bezel_${side}`, bezelGeo, matBrass);
            bezel.position.set(0, L.palmH * 0.56, L.palmL * 0.50);
            wristOffset.add(bezel);
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
            if (side === 'r') {
                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wristOffset, [0, L.palmH * 0.66, L.palmL * 0.50], {
                    role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
                    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
                }));
                const coreGem = makeMesh('rune_core_gem_r', gemGeo, matCore, false);
                coreGem.scale.set(1.0, 0.55, 1.0);
                corePivot.add(coreGem);
            } else {
                const coreGemL = makeMesh('rune_core_gem_l', gemGeo, matCore, false);
                coreGemL.position.set(0, L.palmH * 0.66, L.palmL * 0.50);
                coreGemL.scale.set(1.0, 0.55, 1.0);
                wristOffset.add(coreGemL);
            }
        }

        const fingersPivot = markNamedPart(mountPivotAtLocal(`fingers_${side}_pivot`, wristOffset, [0, 0.004 * S, L.knuckleZ], {
            role: 'finger_proximal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 82] }
        }));
        const fingersOffset = makeOffsetGroup(fingersPivot, `fingers_${side}_offset`, { rot: [proxCurlRad, 0, 0] });

        const fingersTipPivot = markNamedPart(mountPivotAtLocal(`fingers_tip_${side}_pivot`, fingersOffset, [0, -0.002 * S, L.proxLen], {
            role: 'finger_distal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 80] }
        }));
        const fingersTipOffset = makeOffsetGroup(fingersTipPivot, `fingers_tip_${side}_offset`, { rot: [distCurlRad, 0, 0] });

        for (const fSpec of fingerSpecs) {
            const fx = sgn * fSpec.xOff * S * fitMul;
            const fw = fSpec.w * S * fitMul;
            const pLen = L.proxLen * fSpec.lenMul;
            const dLen = L.distLen * fSpec.lenMul;

            const proxLeather = makeMesh(`finger_prox_leather_${fSpec.key}_${side}`, makeRoundedBox(fw * 0.84, fw * 0.78, pLen * 1.05, 0.007 * S, 2, 2.5), matLeather);
            proxLeather.position.set(fx, -0.003 * S, pLen * 0.48);
            const proxPlate = makeMesh(`finger_prox_plate_${fSpec.key}_${side}`, makeRoundedBox(fw * 1.02, 0.011 * S, pLen * 0.96, 0.004 * S, 2, 2.4), matSteel);
            proxPlate.position.set(fx, fw * 0.36, pLen * 0.48);
            const pipBoss = makeMesh(`finger_pip_boss_${fSpec.key}_${side}`, makeRoundedBox(fw * 1.08, 0.014 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
            pipBoss.position.set(fx, fw * 0.38, pLen * 0.94);
            fingersOffset.add(proxLeather, proxPlate, pipBoss);

            const distLeather = makeMesh(`finger_dist_leather_${fSpec.key}_${side}`, makeRoundedBox(fw * 0.76, fw * 0.70, dLen * 1.02, 0.007 * S, 2, 2.5), matLeather);
            distLeather.position.set(fx, -0.002 * S, dLen * 0.48);
            const distPlate = makeMesh(`finger_dist_plate_${fSpec.key}_${side}`, makeRoundedBox(fw * 0.94, 0.010 * S, dLen * 0.94, 0.004 * S, 2, 2.4), matSteel);
            distPlate.position.set(fx, fw * 0.32, dLen * 0.48);
            const tipCap = makeMesh(`finger_tip_cap_${fSpec.key}_${side}`, makeRoundedBox(fw * 0.86, fw * 0.56, 0.016 * S, 0.006 * S, 2, 2.5), matDarkIron);
            tipCap.position.set(fx, 0.002 * S, dLen * 0.96);
            fingersTipOffset.add(distLeather, distPlate, tipCap);
        }

        const thumbPivot = markNamedPart(mountPivotAtLocal(`thumb_${side}_pivot`, wristOffset, [-sgn * L.palmW * 0.48, -0.004 * S, L.palmL * 0.36], {
            role: 'thumb_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-15, 55], y: side === 'l' ? [-15, 45] : [-45, 15] }
        }));
        const thumbOffset = makeOffsetGroup(thumbPivot, `thumb_${side}_offset`, {
            rot: [thumbPitchRad, sgn * thumbYawMag, -sgn * THREE.MathUtils.degToRad(22)]
        });

        const thumbGuard = makeMesh(`thumb_hinge_shield_${side}`, makeRoundedBox(0.032 * S, 0.014 * S, 0.038 * S, 0.005 * S, 2, 2.4), matBrass);
        thumbGuard.position.set(-sgn * 0.008 * S, 0.012 * S, 0.012 * S);
        const thumbLeather = makeMesh(`thumb_leather_${side}`, makeRoundedBox(0.024 * S * fitMul, 0.022 * S * fitMul, 0.068 * S, 0.008 * S, 2, 2.5), matLeather);
        thumbLeather.position.set(-sgn * 0.012 * S, 0, 0.044 * S);
        const thumbPlate1 = makeMesh(`thumb_lame_1_${side}`, makeRoundedBox(0.028 * S * fitMul, 0.011 * S, 0.034 * S, 0.004 * S, 2, 2.4), matSteel);
        thumbPlate1.position.set(-sgn * 0.012 * S, 0.011 * S, 0.034 * S);
        const thumbPlate2 = makeMesh(`thumb_lame_2_${side}`, makeRoundedBox(0.025 * S * fitMul, 0.010 * S, 0.030 * S, 0.004 * S, 2, 2.4), matSteel);
        thumbPlate2.position.set(-sgn * 0.012 * S, 0.010 * S, 0.064 * S);
        const thumbRiv = makeMesh(`thumb_rivet_${side}`, rivetGeo, matBrass);
        thumbRiv.position.set(-sgn * 0.012 * S, 0.016 * S, 0.048 * S);
        thumbOffset.add(thumbGuard, thumbLeather, thumbPlate1, thumbPlate2, thumbRiv);

        addSocket(`palm_grip_${side}`, wristOffset, [0, -L.palmH * 0.52, L.palmL * 0.62], [0, 0, 0], {
            accepts: ['weapon_melee', 'tool', 'pickup']
        });

        addCollider({
            name: `col_gauntlet_${side}`, type: 'box', parentNode: gBase,
            center: [0, 0.006 * S, 0.01 * S],
            halfExtents: [L.rCuffRearX * 1.15, L.rCuffRearY * 1.15, 0.22 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}