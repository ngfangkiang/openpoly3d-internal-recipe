// Asset: knight_shoulder_pauldrons | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated paladin shoulder pauldrons with gorget yoke, tiered lames, asymmetric heraldry, and host-envelope clearance.

export const meta = {
    id: 'knight_shoulder_pauldrons',
    name: 'Knight Shoulder Pauldrons',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'articulated_armor'],
    sceneTags: ['pauldrons', 'shoulder', 'armor', 'knight', 'paladin', 'wearable', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paladin_steel', options: ['paladin_steel', 'obsidian_dread', 'royal_gilded'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasMantleCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Paladin Vanguard', values: { colorway: 'paladin_steel', fitClearance: 1.0, armorTier: 2, openAmount: 0.0, hasMantleCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Light Plate', values: { colorway: 'paladin_steel', fitClearance: 0.95, armorTier: 1, openAmount: 0.0, hasMantleCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Plate', values: { colorway: 'royal_gilded', fitClearance: 1.15, armorTier: 3, openAmount: 0.25, hasMantleCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Night Watch', values: { colorway: 'obsidian_dread', fitClearance: 1.05, armorTier: 3, openAmount: 0.5, hasMantleCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raised Guard Stance', values: { colorway: 'royal_gilded', fitClearance: 1.0, armorTier: 2, openAmount: 0.75, hasMantleCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['paladin_helm', 'aegis_kite_shield', 'heraldic_war_cape', 'golden_vinyl_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paladin_steel', 'obsidian_dread', 'royal_gilded'], 'paladin_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const armorTier = clampInt(options.armorTier, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasMantleCrest = options.hasMantleCrest !== undefined ? Boolean(options.hasMantleCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, armorTier, openAmount, hasMantleCrest, nightMode, scale: S });

    const PALETTES = {
        paladin_steel: { primary: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', cloth: '#C93B4B', liner: '#3A414A', core: '#00E5FF' },
        obsidian_dread: { primary: '#3A414A', trim: '#8A96A4', leather: '#33251B', cloth: '#7A2033', liner: '#262A30', core: '#FF3B6B' },
        royal_gilded: { primary: '#EEF5FB', trim: '#D4A24C', leather: '#6E4726', cloth: '#2F6FD6', liner: '#3B4252', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.paladin_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: armorTier
    });

    const tierScale = 0.88 + armorTier * 0.12;
    const L = strictLayout({
        S,
        armorTier,
        hasMantleCrest,
        openRad: openAmount * (34 * Math.PI / 180),
        collarHalfW: Math.max(0.185, clr.collarHalfW || 0.21) * S * fitClearance,
        archLiftY: Math.max(0.035, clr.shoulderArchLiftY || 0.045) * S,
        backZ: Math.max(0.048, clr.backClearZ || 0.052) * S,
        shoulderZ: -0.055 * S,
        domeW: 0.23 * S * tierScale,
        domeH: 0.25 * S * tierScale,
        domeThick: 0.022 * S,
        lameW: 0.20 * S * tierScale,
        lameH: 0.115 * S * tierScale,
        lameThick: 0.016 * S,
        rRivet: 0.011 * S,
        rMedallion: 0.062 * S,
        rGem: 0.030 * S
    });

    const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_trim_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_cloth_mantle', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_liner_dark', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth'
    });
    const matCore = makeMat('mat_emissive_rune', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: pal.primary, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paladin_steel;
        if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.primary);
        if (matByName.mat_trim_brass) matByName.mat_trim_brass.color.set(p.trim);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_cloth_mantle) matByName.mat_cloth_mantle.color.set(p.cloth);
        if (matByName.mat_liner_dark) matByName.mat_liner_dark.color.set(p.liner);
        if (matByName.mat_emissive_rune) {
            matByName.mat_emissive_rune.color.set(p.core);
            setDayEmissive(matByName.mat_emissive_rune, p.core, 0.25);
            setNightEmissive(matByName.mat_emissive_rune, p.core, 1.45);
        }
    });

    // 1. Central Gorget & Back Harness Yoke (mounted on animGroup)
    const yokeMain = markNamedPart(makeMesh(
        'gorget_back_yoke',
        makeRoundedBox(L.collarHalfW * 1.48, 0.145 * S, 0.048 * S, 0.016 * S, 2, 2.4, 1.12),
        matArmor
    ));
    yokeMain.position.set(0, L.archLiftY * 0.35, L.backZ);
    animGroup.add(yokeMain);

    const mountPad = makeMesh(
        'gorget_mount_pad',
        makeRoundedBox(L.collarHalfW * 1.24, 0.12 * S, 0.034 * S, 0.010 * S, 2, 2.3),
        matLeather
    );
    mountPad.position.set(0, L.archLiftY * 0.35, L.backZ - 0.032 * S);
    animGroup.add(mountPad);

    const yokeTrimTop = makeMesh(
        'gorget_yoke_trim_top',
        makeRoundedBox(L.collarHalfW * 1.32, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.4),
        matTrim
    );
    yokeTrimTop.position.set(0, L.archLiftY * 0.35 + 0.068 * S, L.backZ + 0.004 * S);
    animGroup.add(yokeTrimTop);

    const yokeSpine = makeMesh(
        'gorget_spine_ridge',
        makeRoundedBox(0.042 * S, 0.165 * S, 0.036 * S, 0.010 * S, 2, 2.5),
        matTrim
    );
    yokeSpine.position.set(0, L.archLiftY * 0.35, L.backZ + 0.022 * S);
    animGroup.add(yokeSpine);

    // Curved U-arch gorget collar clearing neck & shoulders
    const archPts = [
        [-L.collarHalfW * 0.92, L.archLiftY * 0.65, L.shoulderZ - 0.055 * S],
        [-L.collarHalfW * 0.88, L.archLiftY * 1.25, L.shoulderZ + 0.015 * S],
        [-L.collarHalfW * 0.56, L.archLiftY * 1.42, L.backZ - 0.005 * S],
        [0, L.archLiftY * 1.50, L.backZ + 0.010 * S],
        [L.collarHalfW * 0.56, L.archLiftY * 1.42, L.backZ - 0.005 * S],
        [L.collarHalfW * 0.88, L.archLiftY * 1.25, L.shoulderZ + 0.015 * S],
        [L.collarHalfW * 0.92, L.archLiftY * 0.65, L.shoulderZ - 0.055 * S]
    ];
    const gorgetArch = markNamedPart(makeMesh(
        'gorget_collar_arch',
        makeTaperedTube(archPts, [0.020 * S, 0.026 * S, 0.030 * S, 0.032 * S, 0.030 * S, 0.026 * S, 0.020 * S], 18, 8, {
            profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
        }),
        matArmor
    ));
    animGroup.add(gorgetArch);

    // Back heraldic circular medallion + decal (back_34 hero polish)
    const circlePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        circlePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const backMedallion = markNamedPart(makeMesh(
        'gorget_back_medallion',
        makeBeveledExtrude(circlePts, 0.024 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }),
        matTrim
    ));
    backMedallion.position.set(0, L.archLiftY * 0.35, L.backZ + 0.036 * S);
    animGroup.add(backMedallion);

    const decalDiameter = L.rMedallion * 1.66;
    mountSurfaceDecal('gorget_heraldry_decal', backMedallion, matHeraldryDecal, [decalDiameter, decalDiameter], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Core energy gem mounted on dorsal yoke top
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.archLiftY * 1.48, L.backZ + 0.034 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreBezel = makeMesh('core_gem_bezel', makeRoundedBox(L.rGem * 2.1, L.rGem * 2.1, 0.022 * S, 0.008 * S, 2, 2.4), matTrim);
    coreBezel.position.set(0, 0, -0.010 * S);
    const coreGem = makeMesh('core_rune_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    coreGem.scale.set(1.0, 1.25, 0.72);
    corePivot.add(coreBezel, coreGem);

    // 2. Left (-X) & Right (+X) Articulated Pauldrons (Back-Mount Handedness Iron Law)
    let pauldronLOffset = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? -1 : 1;
        const hingePos = [sgn * L.collarHalfW, L.archLiftY * 1.15, L.shoulderZ];

        // Front chest buckle clasp & leather harness bridge on animGroup
        const frontClasp = makeMesh(
            `gorget_front_clasp_${side}`,
            makeRoundedBox(0.044 * S, 0.052 * S, 0.028 * S, 0.008 * S, 2, 2.4),
            matTrim
        );
        frontClasp.position.set(sgn * L.collarHalfW * 0.84, L.archLiftY * 0.42, L.shoulderZ - 0.070 * S);
        frontClasp.rotation.y = sgn * 0.25;
        animGroup.add(frontClasp);

        const strapBridge = makeStrutBetween(
            `gorget_hinge_strap_${side}`,
            [sgn * L.collarHalfW * 0.68, L.archLiftY * 0.55, L.backZ - 0.006 * S],
            [hingePos[0] - sgn * 0.01 * S, hingePos[1] - 0.01 * S, hingePos[2] + 0.01 * S],
            [0.024 * S, 0.022 * S],
            matLeather,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        strapBridge.scale.set(1.0, 0.55, 1.0);

        const hingeKnuckle = makeMesh(
            `pauldron_hinge_knuckle_${side}`,
            makeRoundedBox(0.046 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.4),
            matTrim
        );
        hingeKnuckle.position.set(hingePos[0], hingePos[1], hingePos[2]);
        animGroup.add(hingeKnuckle);

        // Zeroed Rest Pose single-axis Z roll hinge
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, hingePos, {
            role: 'pauldron_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-45, 10] : [-10, 45] }
        }));

        // Sink openAmount preview angle into offset child (keeps pivot strictly [0,0,0])
        const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, {
            rot: [0, 0, sgn * L.openRad]
        });
        if (side === 'l') pauldronLOffset = pOffset;

        // Primary curved pauldron dome (convex facing up & outward)
        const domeGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(L.domeW, L.domeH, L.domeThick, 2.6 / S, 2.2 / S, { segX: 12, segY: 10, oval: 0.78 }),
            0.09
        );
        const domeMesh = markNamedPart(makeMesh(`pauldron_dome_${side}`, domeGeo, matArmor));
        domeMesh.position.set(sgn * (L.domeW * 0.36), -0.028 * S, 0);
        domeMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
        pOffset.add(domeMesh);

        // Recessed quilted inner liner stepped cleanly inward (zero Z-fighting)
        const linerGeo = makeCurvedPatch(L.domeW * 0.88, L.domeH * 0.88, 0.014 * S, 2.6 / S, 2.2 / S, { segX: 10, segY: 8, oval: 0.78 });
        const linerMesh = makeMesh(`pauldron_liner_${side}`, linerGeo, matLiner);
        linerMesh.position.set(sgn * (L.domeW * 0.34), -0.044 * S, 0);
        linerMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.48);
        pOffset.add(linerMesh);

        // Sculpted brass medial keel ridge across top of dome
        const ridgePts = [
            [sgn * 0.012 * S, 0.016 * S, -L.domeH * 0.36],
            [sgn * (L.domeW * 0.36), 0.008 * S, 0],
            [sgn * 0.012 * S, 0.016 * S, L.domeH * 0.36]
        ];
        const domeRidge = makeMesh(
            `pauldron_ridge_${side}`,
            makeTaperedTube(ridgePts, [0.010 * S, 0.018 * S, 0.010 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }),
            matTrim
        );
        pOffset.add(domeRidge);

        // Front & rear brass rolled edge guards
        for (const zDir of [-1, 1]) {
            const rimPts = [
                [sgn * 0.015 * S, 0.005 * S, zDir * L.domeH * 0.40],
                [sgn * (L.domeW * 0.38), -0.025 * S, zDir * L.domeH * 0.46],
                [sgn * (L.domeW * 0.70), -0.088 * S, zDir * L.domeH * 0.34]
            ];
            const rimEdge = makeMesh(
                `pauldron_rim_${zDir > 0 ? 'rear' : 'front'}_${side}`,
                makeTaperedTube(rimPts, [0.009 * S, 0.013 * S, 0.010 * S], 10, 8, { profile: 'round' }),
                matTrim
            );
            pOffset.add(rimEdge);
        }

        // Chunky 1.5x brass dome rivets
        for (let ri = 0; ri < 3; ri++) {
            const rz = (ri - 1) * L.domeH * 0.28;
            const rivet = makeMesh(
                `pauldron_rivet_${ri}_${side}`,
                new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.014 * S, 8),
                matTrim
            );
            rivet.position.set(sgn * (L.domeW * 0.62), -0.072 * S, rz);
            rivet.rotation.z = -sgn * 0.75;
            pOffset.add(rivet);
        }

        // Tier 1+: First lower articulated lame shingled cleanly below dome
        const lame1Geo = bakeConvexEdgeHighlight(
            makeCurvedPatch(L.lameW, L.lameH, L.lameThick, 2.4 / S, 1.4 / S, { segX: 10, segY: 6, oval: 0.65 }),
            0.08
        );
        const lame1 = markNamedPart(makeMesh(`pauldron_lame_1_${side}`, lame1Geo, matArmor));
        lame1.position.set(sgn * (L.domeW * 0.64), -0.118 * S, 0);
        lame1.rotation.set(-Math.PI * 0.5, 0, -sgn * 1.06);
        pOffset.add(lame1);

        const lame1Trim = makeMesh(
            `pauldron_lame_1_trim_${side}`,
            makeRoundedBox(0.018 * S, 0.022 * S, L.lameW * 0.84, 0.006 * S, 2, 2.3),
            matTrim
        );
        lame1Trim.position.set(sgn * (L.domeW * 0.71), -0.156 * S, 0);
        lame1Trim.rotation.z = -sgn * 0.25;
        pOffset.add(lame1Trim);

        // Tier 2+: Second lower articulated lame + leather suspension strap + glowing rune accent
        if (L.armorTier >= 2) {
            const lame2Geo = bakeConvexEdgeHighlight(
                makeCurvedPatch(L.lameW * 0.90, L.lameH * 0.92, L.lameThick, 2.3 / S, 1.3 / S, { segX: 10, segY: 6, oval: 0.65 }),
                0.08
            );
            const lame2 = markNamedPart(makeMesh(`pauldron_lame_2_${side}`, lame2Geo, matArmor));
            lame2.position.set(sgn * (L.domeW * 0.68), -0.192 * S, 0);
            lame2.rotation.set(-Math.PI * 0.5, 0, -sgn * 1.24);
            pOffset.add(lame2);

            const leatherSusp = makeMesh(
                `pauldron_susp_strap_${side}`,
                makeRoundedBox(0.022 * S, 0.14 * S, 0.040 * S, 0.006 * S, 2, 2.3),
                matLeather
            );
            leatherSusp.position.set(sgn * (L.domeW * 0.58), -0.145 * S, 0);
            leatherSusp.rotation.z = -sgn * 0.22;
            pOffset.add(leatherSusp);

            const runeInlay = makeMesh(
                `pauldron_rune_strip_${side}`,
                makeRoundedBox(0.024 * S, 0.012 * S, 0.072 * S, 0.004 * S, 2, 2.4),
                matCore,
                false
            );
            runeInlay.position.set(sgn * (L.domeW * 0.44), -0.022 * S, 0);
            runeInlay.rotation.z = -sgn * 0.52;
            pOffset.add(runeInlay);
        }

        // Tier 3: Grand Paladin Haute-Piece (neck guard flange) + Lathe Finial Spire
        if (L.armorTier >= 3) {
            const hauteGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(0.115 * S, 0.155 * S, 0.018 * S, 1.8 / S, 2.4 / S, { segX: 10, segY: 8, oval: 0.72 }),
                0.09
            );
            const hautePiece = markNamedPart(makeMesh(`pauldron_hautepiece_${side}`, hauteGeo, matArmor));
            hautePiece.position.set(sgn * 0.042 * S, 0.068 * S, 0);
            hautePiece.rotation.set(0, sgn * Math.PI * 0.5, sgn * 0.22);
            pOffset.add(hautePiece);

            const hauteTrim = makeMesh(
                `pauldron_hautepiece_trim_${side}`,
                makeRoundedBox(0.024 * S, 0.020 * S, 0.135 * S, 0.007 * S, 2, 2.4),
                matTrim
            );
            hauteTrim.position.set(sgn * 0.028 * S, 0.125 * S, 0);
            hauteTrim.rotation.z = sgn * 0.22;
            pOffset.add(hauteTrim);

            const finialProfile = [
                [0, 0],
                [0.022 * S, 0],
                [0.024 * S, 0.018 * S],
                [0.014 * S, 0.045 * S],
                [0.006 * S, 0.082 * S],
                [0, 0.096 * S]
            ];
            const finial = makeMesh(`pauldron_finial_${side}`, makeLatheProfile(finialProfile, 12), matTrim);
            finial.position.set(sgn * (L.domeW * 0.34), 0.006 * S, 0);
            finial.rotation.z = -sgn * 0.42;
            pOffset.add(finial);
        }

        // Hero Asymmetry: Left (-X) Escutcheon Shield & Draped Mantle vs Right (+X) Purity Seal & Cord
        if (L.hasMantleCrest) {
            if (side === 'l') {
                const shieldPts = [
                    [-0.042 * S, 0.046 * S],
                    [0.042 * S, 0.046 * S],
                    [0.038 * S, -0.012 * S],
                    [0, -0.056 * S],
                    [-0.038 * S, -0.012 * S]
                ];
                const escutcheon = markNamedPart(makeMesh(
                    'pauldron_escutcheon_l',
                    makeBeveledExtrude(shieldPts, 0.016 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }),
                    matTrim
                ));
                escutcheon.position.set(-L.domeW * 0.26, -0.015 * S, -L.domeH * 0.44);
                escutcheon.rotation.set(-0.22, -0.35, 0.14);
                pOffset.add(escutcheon);

                const escGem = makeMesh('pauldron_escutcheon_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
                escGem.position.set(-L.domeW * 0.26, -0.015 * S, -L.domeH * 0.455);
                pOffset.add(escGem);

                const mantleGeo = makeSubdividedSheet(0.145 * S, 0.24 * S, 0.012 * S, {
                    segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18,
                    curveZ: 0.035 * S, wrapCurvX: 1.2 / S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
                });
                const mantle = markNamedPart(makeMesh('pauldron_mantle_l', mantleGeo, matCloth));
                mantle.position.set(-L.domeW * 0.20, -0.008 * S, L.domeH * 0.36);
                mantle.rotation.set(0.28, -0.20, -0.18);
                pOffset.add(mantle);
            } else {
                const sealDisc = markNamedPart(makeMesh(
                    'pauldron_purity_seal_r',
                    new THREE.CylinderGeometry(0.026 * S, 0.028 * S, 0.014 * S, 12),
                    matCloth
                ));
                sealDisc.position.set(L.domeW * 0.56, -0.068 * S, -L.domeH * 0.22);
                sealDisc.rotation.set(Math.PI * 0.45, 0.25, -0.35);
                pOffset.add(sealDisc);

                const ribbonPtsA = [
                    [L.domeW * 0.56, -0.072 * S, -L.domeH * 0.22],
                    [L.domeW * 0.64, -0.155 * S, -L.domeH * 0.24],
                    [L.domeW * 0.68, -0.235 * S, -L.domeH * 0.18]
                ];
                const ribbonPtsB = [
                    [L.domeW * 0.58, -0.074 * S, -L.domeH * 0.20],
                    [L.domeW * 0.69, -0.145 * S, -L.domeH * 0.14],
                    [L.domeW * 0.74, -0.215 * S, -L.domeH * 0.08]
                ];
                pOffset.add(makeMesh('pauldron_ribbon_a_r', makeTaperedTube(ribbonPtsA, [0.012 * S, 0.014 * S, 0.010 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }), matCloth));
                pOffset.add(makeMesh('pauldron_ribbon_b_r', makeTaperedTube(ribbonPtsB, [0.010 * S, 0.012 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] }), matTrim));
            }
        }

        // Per-pauldron dynamic OBB collider tracking Z-roll articulation
        addCollider({
            name: `col_pauldron_${side}`,
            type: 'box',
            parentNode: pPivot,
            center: [sgn * (L.domeW * 0.42), -0.08 * S, 0],
            rot: [0, 0, -sgn * 0.42],
            halfExtents: [L.domeW * 0.54, 0.12 * S * tierScale, L.domeH * 0.52],
            layer: 'equipment'
        });
    }

    // 3. Sockets & Central Hub Collider
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    if (pauldronLOffset) {
        addSocket('familiar_perch', pauldronLOffset, [-L.domeW * 0.36, 0.025 * S, 0], [0, 0, 0], {
            accepts: ['vfx_status', 'prop_small']
        });
    }

    addCollider({
        name: 'col_gorget_hub',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archLiftY * 0.55, L.backZ],
        halfExtents: [L.collarHalfW * 0.85, 0.095 * S, 0.055 * S],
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