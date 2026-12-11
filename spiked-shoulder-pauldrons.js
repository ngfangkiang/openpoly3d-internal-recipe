// Asset: spiked_shoulder_pauldrons | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Articulated dual-pauldron back-mount harness with 3-tier laminar plates, forged spikes, and torso-conformed straps.

export const meta = {
    id: 'spiked_shoulder_pauldrons',
    name: 'Spiked Shoulder Pauldrons',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_pauldrons', 'spiked_armor'],
    sceneTags: ['pauldrons', 'shoulder_armor', 'spiked', 'wearable', 'fantasy', 'paladin', 'warlord', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_warlord', options: ['obsidian_warlord', 'paladin_gold', 'crimson_berserker'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spikeCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 2 },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        liftAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Warlord',
            values: { colorway: 'obsidian_warlord', pauldronsTier: 2, spikeCount: 3, strapMode: 'worn', liftAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Scout Guard',
            values: { colorway: 'paladin_gold', pauldronsTier: 1, spikeCount: 1, strapMode: 'tucked', liftAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Berserker Juggernaut',
            values: { colorway: 'crimson_berserker', pauldronsTier: 3, spikeCount: 5, strapMode: 'worn', liftAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Runic Warlord Night',
            values: { colorway: 'obsidian_warlord', pauldronsTier: 2, spikeCount: 5, strapMode: 'worn', liftAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Paladin Tournament',
            values: { colorway: 'paladin_gold', pauldronsTier: 3, spikeCount: 3, strapMode: 'tucked', liftAmount: 0.4, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ironclad_paladin_helm', 'warlord_spiked_shield', 'heraldic_war_cape', 'obsidian_battle_gauntlets'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance, evalBackMountSideSign, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_warlord', 'paladin_gold', 'crimson_berserker'], 'obsidian_warlord');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const rawSpikes = clampInt(options.spikeCount, 1, 5, 3);
    const spikeCount = rawSpikes <= 1 ? 1 : (rawSpikes >= 5 ? 5 : 3);
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const liftAmount = clamp(options.liftAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spikeCount, strapMode, liftAmount, nightMode, scale: S });

    const PALETTES = {
        obsidian_warlord: {
            primary: '#3A414A',
            trim: '#D4A24C',
            spike: '#B8C4D0',
            leather: '#5A3A22',
            cloth: '#8E2836',
            core: '#FF9E2C'
        },
        paladin_gold: {
            primary: '#B8C4D0',
            trim: '#D4A24C',
            spike: '#DCE4EC',
            leather: '#6E4726',
            cloth: '#2F6FD6',
            core: '#00E5FF'
        },
        crimson_berserker: {
            primary: '#7D2430',
            trim: '#B8893D',
            spike: '#525964',
            leather: '#432B19',
            cloth: '#2E333B',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_warlord;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.04
    });

    const tierMul = 0.86 + pauldronsTier * 0.14;
    const L = strictLayout({
        S,
        tierMul,
        backZ: Math.max(0.052 * S, (clr.backClearZ || 0.052) * S),
        collarHalfW: Math.max(0.18 * S, (clr.collarHalfW || 0.20) * S),
        archY: Math.max(0.045 * S, (clr.shoulderArchLiftY || 0.05) * S),
        yokeW: 0.24 * S * (0.92 + pauldronsTier * 0.06),
        yokeH: 0.21 * S * (0.94 + pauldronsTier * 0.05),
        yokeD: 0.054 * S,
        pauldronX: Math.max(0.21 * S, (clr.collarHalfW || 0.20) * S + 0.025 * S),
        pauldronY: Math.max(0.055 * S, (clr.shoulderArchLiftY || 0.05) * S + 0.015 * S),
        pauldronZ: -0.045 * S,
        domeW: 0.25 * S * tierMul,
        domeH: 0.22 * S * tierMul,
        domeThick: 0.024 * S,
        spikeLen: (0.115 + pauldronsTier * 0.018) * S,
        rSpikeBase: (0.024 + pauldronsTier * 0.003) * S,
        rRivet: 0.010 * S,
        rPin: 0.014 * S,
        rCore: 0.036 * S,
        liftRad: liftAmount * (38 * Math.PI / 180)
    });

    const matPrimary = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpike = makeMat('mat_spike_steel', 'metal_hardware', {
        color: pal.spike, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matLeather = makeMat('mat_leather_strap', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cloth_pennant', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_yoke_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.primary,
            primaryColor: pal.trim,
            accentColor: pal.core,
            transparentBg: true
        });
    }, { size: 512, roughness: 0.42, metalness: 0.28, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_warlord;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
        if (matByName.mat_spike_steel) matByName.mat_spike_steel.color.set(p.spike);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_cloth_pennant) matByName.mat_cloth_pennant.color.set(p.cloth);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.22);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.5);
        }
    });

    // ---- Central Back Yoke & Scapula Harness ----
    const yokeGroup = markNamedPart(makeGroup('yoke_harness_group'));
    yokeGroup.position.set(0, L.archY * 0.35, L.backZ);
    animGroup.add(yokeGroup);

    const yokePlate = markNamedPart(makeMesh(
        'yoke_back_plate',
        makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016 * S, 2, 2.4, 1.12),
        matPrimary
    ));
    yokeGroup.add(yokePlate);

    const yokeRecess = makeMesh(
        'yoke_recess_bay',
        makeRecessedPanel(L.yokeW * 0.72, L.yokeH * 0.66, 0.022 * S, 0.016 * S, 0.012 * S, 0.005 * S, { face: '+z' }),
        matTrim
    );
    yokeRecess.position.set(0, 0, L.yokeD * 0.5 + 0.008 * S);
    yokeGroup.add(yokeRecess);

    const yokePad = makeMesh(
        'yoke_mount_pad',
        makeRoundedBox(L.yokeW * 0.86, L.yokeH * 0.84, 0.026 * S, 0.010 * S, 2, 2.3),
        matLeather
    );
    yokePad.position.set(0, 0, -L.yokeD * 0.5 - 0.006 * S);
    yokeGroup.add(yokePad);

    const collarArchPts = [
        [-L.collarHalfW * 0.96, L.yokeH * 0.42, -0.055 * S],
        [-L.collarHalfW * 0.55, L.yokeH * 0.56, 0.004 * S],
        [0, L.yokeH * 0.62, 0.018 * S],
        [L.collarHalfW * 0.55, L.yokeH * 0.56, 0.004 * S],
        [L.collarHalfW * 0.96, L.yokeH * 0.42, -0.055 * S]
    ];
    const collarArch = markNamedPart(makeMesh(
        'yoke_collar_arch',
        makeTaperedTube(collarArchPts, [0.020 * S, 0.026 * S, 0.028 * S, 0.026 * S, 0.020 * S], 18, 10, { profile: 'd_trim', normalHint: [0, 1, 0] }),
        matTrim
    ));
    yokeGroup.add(collarArch);

    const dorsalCrestPts = [
        [-0.028 * S, -0.045 * S],
        [0.028 * S, -0.045 * S],
        [0.016 * S, 0.042 * S],
        [0, 0.068 * S],
        [-0.016 * S, 0.042 * S]
    ];
    const dorsalCrest = makeMesh(
        'yoke_dorsal_crest',
        makeBeveledExtrude(dorsalCrestPts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
        matTrim
    );
    dorsalCrest.position.set(0, L.yokeH * 0.58, 0.010 * S);
    yokeGroup.add(dorsalCrest);

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.014 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [rx, ry, tag] of [
        [-L.yokeW * 0.36, L.yokeH * 0.34, 'tl'],
        [L.yokeW * 0.36, L.yokeH * 0.34, 'tr'],
        [-L.yokeW * 0.32, -L.yokeH * 0.34, 'bl'],
        [L.yokeW * 0.32, -L.yokeH * 0.34, 'br']
    ]) {
        const rv = makeMesh(`yoke_rivet_${tag}`, rivetGeo, matTrim);
        rv.position.set(rx, ry, L.yokeD * 0.5 + 0.004 * S);
        yokeGroup.add(rv);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', yokeGroup, [0, 0, L.yokeD * 0.5 + 0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('yoke_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.25, 0.65);
    corePivot.add(coreGem);

    const coreBezel = makeMesh(
        'yoke_core_bezel',
        makeRoundedBox(L.rCore * 2.5, L.rCore * 2.9, 0.018 * S, 0.008 * S, 2, 2.3),
        matTrim
    );
    coreBezel.position.set(0, 0, L.yokeD * 0.5 + 0.010 * S);
    yokeGroup.add(coreBezel);

    mountSurfaceDecal('yoke_heraldry_decal', yokePlate, matHeraldry, [L.yokeW * 0.58, L.yokeH * 0.52], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    // ---- Torso-Conformed Harness Straps or Tucked Clasps ----
    for (const side of ['l', 'r']) {
        const sgn = evalBackMountSideSign(side, 'back_mount');
        if (strapMode === 'worn') {
            const startAnchor = [sgn * L.yokeW * 0.34, L.archY * 0.35 + L.yokeH * 0.34, L.backZ - 0.006 * S];
            const endAnchor = [sgn * L.yokeW * 0.32, L.archY * 0.35 - L.yokeH * 0.36, L.backZ - 0.006 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                inBackMountSpace: true,
                strapWidth: 0.036 * S,
                strapThick: 0.011 * S,
                clearance: 0.012 * S
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matLeather)));

            const buckle = makeMesh(`harness_buckle_${side}`, makeRoundedBox(0.044 * S, 0.034 * S, 0.016 * S, 0.006 * S, 2, 2.2), matTrim);
            buckle.position.set(sgn * L.yokeW * 0.33, L.archY * 0.35 - L.yokeH * 0.34, L.backZ + 0.014 * S);
            animGroup.add(buckle);
        } else {
            const loopPts = [
                [sgn * L.yokeW * 0.34, L.yokeH * 0.34, -0.014 * S],
                [sgn * L.yokeW * 0.42, 0, -0.022 * S],
                [sgn * L.yokeW * 0.32, -L.yokeH * 0.34, -0.014 * S]
            ];
            yokeGroup.add(makeMesh(`tucked_strap_${side}`, makeTaperedTube(loopPts, 0.014 * S, 10, 8, { profile: 'strap', aspect: 2.2 }), matLeather));
            const clasp = makeMesh(`tucked_clasp_${side}`, makeRoundedBox(0.036 * S, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.2), matTrim);
            clasp.position.set(sgn * L.yokeW * 0.38, 0, -0.016 * S);
            yokeGroup.add(clasp);
        }
    }

    // ---- Shared Forged Spike Lathe Profile (Watertight Capped) ----
    const buildSpikeMesh = (name, len, rBase) => {
        const g = makeGroup(name);
        const collar = makeMesh(`${name}_collar`, new THREE.CylinderGeometry(rBase * 1.24, rBase * 1.48, 0.018 * S, 6), matTrim);
        collar.position.set(0, 0.005 * S, 0);
        const coneGeo = makeLatheProfile([
            [0, -0.016 * S],
            [rBase, -0.012 * S],
            [rBase * 0.92, len * 0.16],
            [rBase * 0.56, len * 0.55],
            [rBase * 0.22, len * 0.86],
            [0, len]
        ], 8, null, 28);
        const cone = makeMesh(`${name}_tip`, coneGeo, matSpike);
        g.add(collar, cone);
        if (nightMode) {
            const ring = makeMesh(`${name}_rune_ring`, new THREE.CylinderGeometry(rBase * 1.06, rBase * 1.12, 0.008 * S, 8), matCore, false);
            ring.position.set(0, 0.017 * S, 0);
            g.add(ring);
        }
        return g;
    };

    const spikeLayouts = {
        1: [
            { pos: [0, 0.035, 0], tiltZ: 0.12, yawY: 0, scale: 1.18 }
        ],
        3: [
            { pos: [0, 0.048, 0], tiltZ: 0.22, yawY: 0, scale: 1.15 },
            { pos: [0.008, -0.010, 0.068], tiltZ: -0.08, yawY: -0.34, scale: 0.86 },
            { pos: [0.008, -0.010, -0.068], tiltZ: -0.08, yawY: 0.34, scale: 0.86 }
        ],
        5: [
            { pos: [0, 0.056, 0], tiltZ: 0.28, yawY: 0, scale: 1.18 },
            { pos: [0.008, 0.006, 0.070], tiltZ: 0.02, yawY: -0.36, scale: 0.90 },
            { pos: [0.008, 0.006, -0.070], tiltZ: 0.02, yawY: 0.36, scale: 0.90 },
            { pos: [0.014, -0.062, 0.056], tiltZ: -0.26, yawY: -0.28, scale: 0.74 },
            { pos: [0.014, -0.062, -0.056], tiltZ: -0.26, yawY: 0.28, scale: 0.74 }
        ]
    };
    const activeSpikes = spikeLayouts[spikeCount] || spikeLayouts[3];

    // ---- Articulated Left & Right Pauldron Assemblies ----
    for (const side of ['l', 'r']) {
        const sgn = evalBackMountSideSign(side, 'back_mount');
        const limitsZ = side === 'l' ? [-45, 8] : [-8, 45];

        const bridgeStart = [sgn * L.yokeW * 0.40, L.archY * 0.35 + L.yokeH * 0.36, L.backZ];
        const bridgeEnd = [sgn * L.pauldronX, L.pauldronY, L.pauldronZ];
        makeStrutBetween(`hinge_bridge_${side}`, bridgeStart, bridgeEnd, [0.016 * S, 0.014 * S], matTrim, {
            embed: 0.018 * S, radialSeg: 8, parent: animGroup
        });

        const pauldronPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, bridgeEnd, {
            role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: limitsZ }
        }));

        const hingePin = makeMesh(`pauldron_hinge_pin_${side}`, new THREE.CylinderGeometry(L.rPin, L.rPin, 0.048 * S, 8), matTrim);
        hingePin.rotation.x = Math.PI * 0.5;
        pauldronPivot.add(hingePin);

        const pauldronOffset = makeOffsetGroup(pauldronPivot, `pauldron_${side}_offset`, {
            rot: [0, 0, sgn * L.liftRad],
            pos: [0, 0, 0]
        });

        // Sculpted Haute-Piece (Neck Guard Fin)
        const hautePts = [
            [-0.065 * S, 0],
            [0.065 * S, 0],
            [0.048 * S, 0.072 * S * L.tierMul],
            [0, 0.095 * S * L.tierMul],
            [-0.048 * S, 0.072 * S * L.tierMul]
        ];
        const hauteFin = markNamedPart(makeMesh(
            `pauldron_haute_${side}`,
            makeBeveledExtrude(hautePts, 0.018 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 }),
            matPrimary
        ));
        hauteFin.position.set(sgn * 0.018 * S, 0.012 * S, 0);
        hauteFin.rotation.z = sgn * 0.22;
        pauldronOffset.add(hauteFin);

        // Tilted Dome Holder (maps local sgn*X outward & upward over deltoid)
        const domeHolder = makeGroup(`pauldron_dome_holder_${side}`);
        domeHolder.position.set(sgn * (0.072 * S * L.tierMul), -0.022 * S, 0);
        domeHolder.rotation.z = sgn * 0.44;
        pauldronOffset.add(domeHolder);

        // Tier 1: Primary Upper Crown Dome
        const crownPatch = markNamedPart(makeMesh(
            `pauldron_crown_${side}`,
            makeCurvedPatch(L.domeW, L.domeH, L.domeThick, 2.2, 1.8, { segX: 10, segY: 8, oval: 0.72 }),
            matPrimary
        ));
        crownPatch.rotation.y = sgn * Math.PI * 0.5;
        domeHolder.add(crownPatch);

        // Inner Dark Leather Padded Liner (recessed cleanly behind crown dome)
        const linerPatch = makeMesh(
            `pauldron_liner_${side}`,
            makeCurvedPatch(L.domeW * 0.88, L.domeH * 0.86, 0.014 * S, 2.1, 1.7, { segX: 8, segY: 6, oval: 0.72 }),
            matLeather
        );
        linerPatch.rotation.y = sgn * Math.PI * 0.5;
        linerPatch.position.set(-sgn * 0.018 * S, 0, 0);
        domeHolder.add(linerPatch);

        // Upper Crown Raised Brass Rim
        const crownRimPts = [
            [sgn * 0.008 * S, L.domeH * 0.34, -L.domeW * 0.44],
            [sgn * 0.026 * S, L.domeH * 0.46, -L.domeW * 0.22],
            [sgn * 0.032 * S, L.domeH * 0.50, 0],
            [sgn * 0.026 * S, L.domeH * 0.46, L.domeW * 0.22],
            [sgn * 0.008 * S, L.domeH * 0.34, L.domeW * 0.44]
        ];
        domeHolder.add(makeMesh(
            `pauldron_rim_top_${side}`,
            makeTaperedTube(crownRimPts, [0.011 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.011 * S], 14, 8, { profile: 'd_trim', normalHint: [sgn, 0.5, 0] }),
            matTrim
        ));

        // Tier 2: Middle Overlapping Laminar Plate
        const midLame = markNamedPart(makeMesh(
            `pauldron_mid_lame_${side}`,
            makeCurvedPatch(L.domeW * 0.94, L.domeH * 0.46, 0.018 * S, 2.3, 1.1, { segX: 10, segY: 6, oval: 0.45 }),
            matPrimary
        ));
        midLame.rotation.y = sgn * Math.PI * 0.5;
        midLame.position.set(sgn * 0.012 * S, -L.domeH * 0.42, 0);
        midLame.rotation.z = -sgn * 0.14;
        domeHolder.add(midLame);

        // Tier 3: Lower Flared Deltoid Guard
        const lowLame = markNamedPart(makeMesh(
            `pauldron_low_lame_${side}`,
            makeCurvedPatch(L.domeW * 0.84, L.domeH * 0.40, 0.016 * S, 2.4, 0.9, { segX: 10, segY: 6, oval: 0.38 }),
            matPrimary
        ));
        lowLame.rotation.y = sgn * Math.PI * 0.5;
        lowLame.position.set(sgn * 0.024 * S, -L.domeH * 0.72, 0);
        lowLame.rotation.z = -sgn * 0.26;
        domeHolder.add(lowLame);

        const lowRimPts = [
            [sgn * 0.014 * S, -L.domeH * 0.86, -L.domeW * 0.38],
            [sgn * 0.036 * S, -L.domeH * 0.88, 0],
            [sgn * 0.014 * S, -L.domeH * 0.86, L.domeW * 0.38]
        ];
        domeHolder.add(makeMesh(
            `pauldron_rim_low_${side}`,
            makeTaperedTube(lowRimPts, [0.010 * S, 0.013 * S, 0.010 * S], 12, 8, { profile: 'd_trim', normalHint: [sgn, -0.3, 0] }),
            matTrim
        ));

        // Chunky Brass Armor Rivets on Laminar Plates
        for (const [rIdx, rPos] of [
            [1, [sgn * 0.022 * S, -L.domeH * 0.38, L.domeW * 0.30]],
            [2, [sgn * 0.022 * S, -L.domeH * 0.38, -L.domeW * 0.30]],
            [3, [sgn * 0.032 * S, -L.domeH * 0.68, L.domeW * 0.24]],
            [4, [sgn * 0.032 * S, -L.domeH * 0.68, -L.domeW * 0.24]]
        ]) {
            const pRiv = makeMesh(`pauldron_rivet_${rIdx}_${side}`, rivetGeo, matTrim);
            pRiv.position.set(rPos[0], rPos[1], rPos[2]);
            pRiv.rotation.y = sgn * Math.PI * 0.5;
            domeHolder.add(pRiv);
        }

        // Mounted Forged Spikes (1, 3, or 5 per side)
        for (let i = 0; i < activeSpikes.length; i++) {
            const sp = activeSpikes[i];
            const spNode = buildSpikeMesh(`pauldron_spike_${i + 1}_${side}`, L.spikeLen * sp.scale, L.rSpikeBase * (0.85 + 0.15 * sp.scale));
            spNode.position.set(sgn * (0.012 * S + sp.pos[0] * S), sp.pos[1] * S * L.tierMul, sp.pos[2] * S * L.tierMul);
            spNode.rotation.z = -sgn * (Math.PI * 0.5 - sp.tiltZ);
            spNode.rotation.y = sgn * sp.yawY;
            domeHolder.add(spNode);
        }

        // Hero Asymmetry Accents
        if (side === 'l') {
            const bossPlate = makeMesh(`pauldron_crest_boss_l`, makeRoundedBox(0.022 * S, 0.068 * S, 0.056 * S, 0.008 * S, 2, 2.3), matTrim);
            bossPlate.position.set(sgn * 0.024 * S, -L.domeH * 0.36, 0);
            domeHolder.add(bossPlate);

            const talismanPivot = markNamedPart(mountPivotAtLocal('talisman_l_pivot', pauldronOffset, [sgn * (0.125 * S * L.tierMul), -0.115 * S * L.tierMul, 0.058 * S], {
                role: 'dangling_talisman', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-20, 30] }
            }));
            const waxSeal = makeMesh('talisman_wax_seal', new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.012 * S, 8), matCore, false);
            waxSeal.rotation.z = Math.PI * 0.5;
            const ribbonPts = [
                [0, 0, 0],
                [sgn * 0.008 * S, -0.055 * S, 0.010 * S],
                [sgn * 0.004 * S, -0.115 * S, 0.004 * S],
                [sgn * 0.012 * S, -0.165 * S, 0.014 * S]
            ];
            const ribbonMesh = makeMesh('talisman_ribbon_l', makeTaperedTube(ribbonPts, [0.014 * S, 0.015 * S, 0.014 * S, 0.010 * S], 12, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [sgn, 0, 0.4] }), matCloth);
            talismanPivot.add(waxSeal, ribbonMesh);
        } else {
            const chainPts = [
                [sgn * 0.024 * S, -L.domeH * 0.62, -L.domeW * 0.34],
                [sgn * 0.044 * S, -L.domeH * 0.72, -L.domeW * 0.12],
                [sgn * 0.048 * S, -L.domeH * 0.76, L.domeW * 0.12],
                [sgn * 0.024 * S, -L.domeH * 0.62, L.domeW * 0.34]
            ];
            domeHolder.add(makeMesh('pauldron_chain_r', makeTaperedTube(chainPts, 0.011 * S, 14, 8, { profile: 'round' }), matSpike));
            const trophyRing = makeMesh('pauldron_trophy_ring_r', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matTrim);
            trophyRing.position.set(sgn * 0.046 * S, -L.domeH * 0.78, 0);
            trophyRing.rotation.y = Math.PI * 0.5;
            domeHolder.add(trophyRing);
        }

        addCollider({
            name: `col_pauldron_${side}`,
            type: 'box',
            parentNode: pauldronPivot,
            center: [sgn * 0.09 * S * L.tierMul, -0.04 * S * L.tierMul, 0],
            halfExtents: [0.11 * S * L.tierMul, 0.13 * S * L.tierMul, 0.14 * S * L.tierMul],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_yoke_hub',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archY * 0.35, L.backZ],
        halfExtents: [L.yokeW * 0.55, L.yokeH * 0.55, 0.055 * S],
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