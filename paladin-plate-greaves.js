// Asset: paladin_plate_greaves | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi articulated knight leg armor pair with hinged calf shells, knee poleyns, sabatons & purity seal.

export const meta = {
    id: 'paladin_plate_greaves',
    name: 'Paladin Plate Greaves',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_legs', 'hinged_calf_guard', 'articulated_poleyn'],
    sceneTags: ['greaves', 'leg_armor', 'medieval', 'paladin', 'wearable', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_paladin', options: ['royal_paladin', 'obsidian_dread', 'gilded_seraph'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasSpurs: { type: 'boolean', group: 'structure', default: true },
        hasRuneCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Paladin',
            values: { colorway: 'royal_paladin', fitClearance: 1.0, openAmount: 0.0, hasSpurs: true, hasRuneCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Light',
            values: { colorway: 'royal_paladin', fitClearance: 0.9, openAmount: 0.0, hasSpurs: false, hasRuneCrest: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Seraph Plate',
            values: { colorway: 'gilded_seraph', fitClearance: 1.15, openAmount: 0.0, hasSpurs: true, hasRuneCrest: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Dread Knight Open',
            values: { colorway: 'obsidian_dread', fitClearance: 1.05, openAmount: 0.8, hasSpurs: true, hasRuneCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Campaign Veteran',
            values: { colorway: 'obsidian_dread', fitClearance: 1.1, openAmount: 0.4, hasSpurs: true, hasRuneCrest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['paladin_helm', 'aegis_kite_shield', 'plate_gauntlets', 'royal_pauldron_mantle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeLoftSurface, makeCurvedPatch, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_paladin', 'obsidian_dread', 'gilded_seraph'], 'royal_paladin');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSpurs = options.hasSpurs !== undefined ? Boolean(options.hasSpurs) : true;
    const hasRuneCrest = options.hasRuneCrest !== undefined ? Boolean(options.hasRuneCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasSpurs, hasRuneCrest, nightMode, scale: S });

    const PALETTES = {
        royal_paladin: { plate: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', liner: '#2F6FD6', seal: '#C93B4B', rune: '#00E5FF' },
        obsidian_dread: { plate: '#3A414A', trim: '#8E98A4', leather: '#3B281B', liner: '#6E2B38', seal: '#B52B3A', rune: '#FF3B6B' },
        gilded_seraph: { plate: '#D8DEE6', trim: '#E0B15A', leather: '#6E4726', liner: '#FFF6E5', seal: '#C93B4B', rune: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_paladin;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });
    const hostFit = clamp(fitClearance * (clr.collarHalfW ? Math.min(1.12, Math.max(0.92, clr.collarHalfW / 0.22)) : 1.0), 0.9, 1.22, 1.0);

    const L = strictLayout({
        S,
        hostFit,
        stanceHalfX: 0.145 * S * Math.sqrt(hostFit),
        soleH: 0.028 * S,
        ankleY: 0.088 * S,
        shinBotY: 0.095 * S,
        shinTopY: 0.445 * S,
        shinH: 0.350 * S,
        kneeY: 0.465 * S,
        rAnkleX: 0.056 * S * hostFit,
        rAnkleZ: 0.062 * S * hostFit,
        rCalfX: 0.078 * S * hostFit,
        rCalfZ: 0.086 * S * hostFit,
        rKneeX: 0.072 * S * hostFit,
        rKneeZ: 0.078 * S * hostFit,
        plateWall: 0.012 * S,
        linerInset: 0.010 * S,
        footLen: 0.235 * S * hostFit,
        footW: 0.118 * S * hostFit,
        rRivet: 0.0085 * S,
        rSpur: 0.022 * S,
        rGem: 0.022 * S
    });

    const matPlate = makeMat('mat_greave_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_greave_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matLeather = makeMat('mat_greave_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_greave_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matSeal = makeMat('mat_greave_seal', 'secondary_trim', {
        color: pal.seal, roughness: 0.52, metalness: 0.04, aoMode: 'warm'
    });
    const matParchment = makeMat('mat_greave_parchment', 'cloth_accent', {
        color: '#F3E7CC', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRune = makeMat('mat_greave_rune', 'emissive_core', {
        color: pal.rune, roughness: 0.12, metalness: 0.15,
        emissive: pal.rune, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.rune, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_greave_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.liner,
            primaryColor: pal.trim,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.30, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_paladin;
        if (matByName.mat_greave_plate) matByName.mat_greave_plate.color.set(p.plate);
        if (matByName.mat_greave_trim) matByName.mat_greave_trim.color.set(p.trim);
        if (matByName.mat_greave_leather) matByName.mat_greave_leather.color.set(p.leather);
        if (matByName.mat_greave_liner) matByName.mat_greave_liner.color.set(p.liner);
        if (matByName.mat_greave_seal) matByName.mat_greave_seal.color.set(p.seal);
        if (matByName.mat_greave_rune) {
            matByName.mat_greave_rune.color.set(p.rune);
            setDayEmissive(matByName.mat_greave_rune, p.rune, 0.25);
            setNightEmissive(matByName.mat_greave_rune, p.rune, 1.5);
        }
    });

    function buildArcShellProfile(rx, rz, wallT, startDeg, endDeg, segs, keelBoost) {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const deg = startDeg + (endDeg - startDeg) * t;
            const rad = (deg * Math.PI) / 180;
            const keel = keelBoost * Math.pow(Math.max(0, Math.cos(rad)), 4);
            pts.push([rx * Math.sin(rad), (rz + keel) * Math.cos(rad)]);
        }
        for (let i = segs; i >= 0; i--) {
            const t = i / segs;
            const deg = startDeg + (endDeg - startDeg) * t;
            const rad = (deg * Math.PI) / 180;
            pts.push([Math.max(0.01, rx - wallT) * Math.sin(rad), Math.max(0.01, rz - wallT) * Math.cos(rad)]);
        }
        return pts;
    }

    function buildRingProfile(rx, rz, wallT, segs) {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const rad = (i / segs) * Math.PI * 2;
            pts.push([rx * Math.sin(rad), rz * Math.cos(rad)]);
        }
        return pts;
    }

    const shinPath = [
        [0, L.shinBotY, 0],
        [0, L.shinBotY + L.shinH * 0.35, 0.004 * S],
        [0, L.shinBotY + L.shinH * 0.72, 0.006 * S],
        [0, L.shinTopY, 0.002 * S]
    ];
    const sShinBot = buildArcShellProfile(L.rAnkleX, L.rAnkleZ, L.plateWall, -96, 96, 10, 0.012 * S);
    const sShinMid = buildArcShellProfile(L.rCalfX, L.rCalfZ, L.plateWall, -96, 96, 10, 0.018 * S);
    const sShinTop = buildArcShellProfile(L.rKneeX, L.rKneeZ, L.plateWall, -96, 96, 10, 0.014 * S);

    const sCalfBot = buildArcShellProfile(L.rAnkleX, L.rAnkleZ, L.plateWall * 0.92, 102, 258, 10, 0);
    const sCalfMid = buildArcShellProfile(L.rCalfX * 1.04, L.rCalfZ * 1.05, L.plateWall * 0.92, 102, 258, 10, 0);
    const sCalfTop = buildArcShellProfile(L.rKneeX * 0.98, L.rKneeZ, L.plateWall * 0.92, 102, 258, 10, 0);

    const linerPath = [
        [0, L.shinBotY - 0.012 * S, 0],
        [0, L.shinBotY + L.shinH * 0.50, 0.002 * S],
        [0, L.shinTopY + 0.022 * S, 0]
    ];
    const sLinerBot = buildRingProfile(L.rAnkleX - L.linerInset, L.rAnkleZ - L.linerInset, 0.008 * S, 12);
    const sLinerMid = buildRingProfile(L.rCalfX - L.linerInset, L.rCalfZ - L.linerInset, 0.008 * S, 12);
    const sLinerTop = buildRingProfile(L.rKneeX - L.linerInset * 0.85, L.rKneeZ - L.linerInset * 0.85, 0.008 * S, 12);

    const wingShapePts = [
        [0.0, -0.042 * S],
        [0.048 * S, -0.032 * S],
        [0.068 * S, 0.0],
        [0.050 * S, 0.040 * S],
        [0.0, 0.048 * S],
        [-0.014 * S, 0.022 * S],
        [-0.014 * S, -0.022 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const greaveRoot = markNamedPart(makeGroup(`greave_unit_${side}`));
        greaveRoot.position.set(sgn * L.stanceHalfX, 0, 0);
        greaveRoot.rotation.y = sgn * 0.11;
        animGroup.add(greaveRoot);

        const shinGeo = makeLoftSurface(shinPath, [
            { t: 0.0, profile: sShinBot, scaleX: 1, scaleY: 1 },
            { t: 0.45, profile: sShinMid, scaleX: 1, scaleY: 1 },
            { t: 0.78, profile: sShinMid, scaleX: 0.98, scaleY: 0.98 },
            { t: 1.0, profile: sShinTop, scaleX: 1, scaleY: 1 }
        ], { tubularSeg: 10, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const shinMesh = markNamedPart(makeMesh(`shin_plate_${side}`, shinGeo, matPlate));
        greaveRoot.add(shinMesh);

        const linerGeo = makeLoftSurface(linerPath, [
            { t: 0.0, profile: sLinerBot, scaleX: 1, scaleY: 1 },
            { t: 0.55, profile: sLinerMid, scaleX: 1, scaleY: 1 },
            { t: 1.0, profile: sLinerTop, scaleX: 1, scaleY: 1 }
        ], { tubularSeg: 8, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const linerMesh = makeMesh(`gambeson_liner_${side}`, linerGeo, matLiner);
        greaveRoot.add(linerMesh);

        const keelRib = makeMesh(`shin_keel_trim_${side}`, makeRoundedBox(0.018 * S, L.shinH * 0.88, 0.024 * S, 0.006 * S, 2, 2.4, 1.08), matTrim);
        keelRib.position.set(0, L.shinBotY + L.shinH * 0.50, L.rCalfZ + 0.012 * S);
        keelRib.rotation.x = -0.05;
        greaveRoot.add(keelRib);

        const topRim = makeMesh(`shin_top_rim_${side}`, makeCurvedPatch(L.rKneeX * 2.08, 0.028 * S, 0.014 * S, 0.048 * S, 0.004 * S, { segX: 10, segY: 3 }), matTrim);
        topRim.position.set(0, L.shinTopY - 0.008 * S, L.rKneeZ + 0.008 * S);
        const botRim = makeMesh(`shin_bot_rim_${side}`, makeCurvedPatch(L.rAnkleX * 2.04, 0.024 * S, 0.013 * S, 0.042 * S, 0.004 * S, { segX: 10, segY: 3 }), matTrim);
        botRim.position.set(0, L.shinBotY + 0.012 * S, L.rAnkleZ + 0.008 * S);
        greaveRoot.add(topRim, botRim);

        const badgeHost = makeMesh(`shin_heraldic_badge_${side}`, makeRoundedBox(0.056 * S, 0.056 * S, 0.016 * S, 0.014 * S, 2, 2.6), matTrim);
        badgeHost.position.set(0, L.shinBotY + L.shinH * 0.56, L.rCalfZ + 0.020 * S);
        greaveRoot.add(badgeHost);
        mountSurfaceDecal(`shin_crest_decal_${side}`, badgeHost, matCrestDecal, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: greaveRoot
        });

        const hingeX = sgn * (L.rCalfX - 0.004 * S);
        const calfPivot = markNamedPart(mountPivotAtLocal(`calf_hinge_${side}_pivot`, greaveRoot, [hingeX, L.shinBotY + L.shinH * 0.5, 0], {
            role: 'calf_clamshell',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: side === 'l' ? { y: [-80, 0] } : { y: [0, 80] },
            defaultOpenRatio: openAmount
        }));
        const calfHost = makeOffsetGroup(calfPivot, `calf_open_offset_${side}`, {
            rot: [0, (side === 'l' ? -1 : 1) * openAmount * 0.95, 0],
            pos: [0, 0, 0]
        });

        const calfLocalPath = shinPath.map(pt => [pt[0] - hingeX, pt[1] - (L.shinBotY + L.shinH * 0.5), pt[2]]);
        const calfGeo = makeLoftSurface(calfLocalPath, [
            { t: 0.0, profile: sCalfBot, scaleX: 1, scaleY: 1 },
            { t: 0.48, profile: sCalfMid, scaleX: 1, scaleY: 1 },
            { t: 1.0, profile: sCalfTop, scaleX: 1, scaleY: 1 }
        ], { tubularSeg: 10, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        calfHost.add(makeMesh(`calf_plate_${side}`, calfGeo, matPlate));

        for (const [hIdx, hy] of [-0.095 * S, 0.095 * S].entries()) {
            const knuckle = makeMesh(`calf_hinge_knuckle_${hIdx + 1}_${side}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.007 * S, 2, 2.4), matTrim);
            knuckle.position.set(0, hy, -0.002 * S);
            calfHost.add(knuckle);

            const strapPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = ((105 + k * 18.75) * Math.PI) / 180;
                strapPts.push([
                    (L.rCalfX * 1.06) * Math.sin(ang) - hingeX,
                    hy,
                    (L.rCalfZ * 1.07) * Math.cos(ang)
                ]);
            }
            calfHost.add(makeMesh(`calf_strap_${hIdx + 1}_${side}`, makeTaperedTube(strapPts, 0.012 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }), matLeather));

            const buckle = makeMesh(`calf_buckle_${hIdx + 1}_${side}`, makeRoundedBox(0.032 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.3), matTrim);
            buckle.position.set(-hingeX, hy, -(L.rCalfZ * 1.08 + 0.006 * S));
            calfHost.add(buckle);
        }

        const poleynPivot = markNamedPart(mountPivotAtLocal(`poleyn_${side}_pivot`, greaveRoot, [0, L.kneeY, 0.016 * S], {
            role: 'knee_poleyn',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-40, 15] },
            defaultOpenRatio: openAmount
        }));
        const poleynHost = makeOffsetGroup(poleynPivot, `poleyn_offset_${side}`, {
            rot: [-openAmount * 0.38, 0, 0],
            pos: [0, 0, 0]
        });

        const kneeCop = makeMesh(`poleyn_cop_${side}`, makeCurvedPatch(L.rKneeX * 2.15, 0.115 * S, 0.018 * S, 0.056 * S, 0.028 * S, { segX: 10, segY: 6, oval: 0.85 }), matPlate);
        kneeCop.position.set(0, 0.006 * S, L.rKneeZ * 0.92);
        const kneeKeel = makeMesh(`poleyn_keel_${side}`, makeRoundedBox(0.020 * S, 0.105 * S, 0.026 * S, 0.006 * S, 2, 2.5), matTrim);
        kneeKeel.position.set(0, 0.008 * S, L.rKneeZ * 1.02 + 0.006 * S);
        const lameTop = makeMesh(`poleyn_lame_top_${side}`, makeCurvedPatch(L.rKneeX * 1.92, 0.040 * S, 0.013 * S, 0.044 * S, 0.010 * S, { segX: 8, segY: 3 }), matPlate);
        lameTop.position.set(0, 0.068 * S, L.rKneeZ * 0.80);
        lameTop.rotation.x = 0.22;
        const lameBot = makeMesh(`poleyn_lame_bot_${side}`, makeCurvedPatch(L.rKneeX * 1.96, 0.036 * S, 0.013 * S, 0.045 * S, 0.008 * S, { segX: 8, segY: 3 }), matPlate);
        lameBot.position.set(0, -0.054 * S, L.rKneeZ * 0.84);
        lameBot.rotation.x = -0.16;
        poleynHost.add(kneeCop, kneeKeel, lameTop, lameBot);

        const wingGeo = makeBeveledExtrude(wingShapePts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 });
        const poleynWing = makeMesh(`poleyn_wing_${side}`, wingGeo, matPlate);
        poleynWing.position.set(sgn * (L.rKneeX + 0.008 * S), 0.006 * S, 0.012 * S);
        poleynWing.rotation.y = sgn * (Math.PI * 0.36);
        if (side === 'r') poleynWing.rotation.z = Math.PI;
        const wingTrim = makeMesh(`poleyn_wing_boss_${side}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.008 * S, 2, 2.5), matTrim);
        wingTrim.position.set(sgn * (L.rKneeX + 0.018 * S), 0.006 * S, 0.010 * S);
        poleynHost.add(poleynWing, wingTrim);

        for (const [rIdx, rx] of [-0.048 * S, 0.048 * S].entries()) {
            const rivet = makeMesh(`poleyn_rivet_${rIdx + 1}_${side}`, makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 1.5, L.rRivet * 0.8, 2, 2.5), matTrim);
            rivet.position.set(rx, 0.056 * S, L.rKneeZ * 0.78);
            poleynHost.add(rivet);
        }

        if (hasRuneCrest) {
            const bezel = makeMesh(`poleyn_rune_bezel_${side}`, makeRoundedBox(0.048 * S, 0.056 * S, 0.020 * S, 0.010 * S, 2, 2.4), matTrim);
            bezel.position.set(0, 0.008 * S, L.rKneeZ * 1.06 + 0.006 * S);
            poleynHost.add(bezel);
            if (side === 'l') {
                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', poleynHost, [0, 0.008 * S, L.rKneeZ * 1.06 + 0.020 * S], {
                    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
                }));
                corePivot.add(makeMesh('poleyn_rune_gem_l', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matRune, false));
            } else {
                const gemR = makeMesh('poleyn_rune_gem_r', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matRune, false);
                gemR.position.set(0, 0.008 * S, L.rKneeZ * 1.06 + 0.020 * S);
                poleynHost.add(gemR);
            }
        }

        const sabatonPivot = markNamedPart(mountPivotAtLocal(`sabaton_${side}_pivot`, greaveRoot, [0, L.ankleY, 0.010 * S], {
            role: 'ankle_sabaton',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-18, 22] }
        }));

        const soleMesh = makeMesh(`sabaton_sole_${side}`, makeRoundedBox(L.footW, L.soleH, L.footLen, 0.010 * S, 2, 2.4), matLeather);
        soleMesh.position.set(0, L.soleH * 0.5 - L.ankleY, 0.046 * S);
        const vampMesh = makeMesh(`sabaton_vamp_${side}`, makeRoundedBox(L.footW * 0.88, 0.056 * S, L.footLen * 0.84, 0.018 * S, 2, 2.5, 0.88), matLeather);
        vampMesh.position.set(0, L.soleH + 0.024 * S - L.ankleY, 0.036 * S);
        sabatonPivot.add(soleMesh, vampMesh);

        for (let lIdx = 0; lIdx < 3; lIdx++) {
            const zOff = 0.038 * S + lIdx * 0.034 * S;
            const yOff = (0.068 - lIdx * 0.012) * S - L.ankleY;
            const lameW = L.footW * (0.96 - lIdx * 0.04);
            const lame = makeMesh(`sabaton_lame_${lIdx + 1}_${side}`, makeRoundedBox(lameW, 0.026 * S, 0.042 * S, 0.009 * S, 2, 2.5), matPlate);
            lame.position.set(0, yOff, zOff);
            lame.rotation.x = 0.34 - lIdx * 0.06;
            sabatonPivot.add(lame);
        }

        const toeCap = makeMesh(`sabaton_toecap_${side}`, makeRoundedBox(L.footW * 0.94, 0.048 * S, 0.078 * S, 0.020 * S, 2, 2.6, 0.82), matPlate);
        toeCap.position.set(0, L.soleH + 0.020 * S - L.ankleY, 0.128 * S);
        const toeTrim = makeMesh(`sabaton_toe_trim_${side}`, makeRoundedBox(L.footW * 0.98, 0.014 * S, 0.082 * S, 0.006 * S, 2, 2.4), matTrim);
        toeTrim.position.set(0, L.soleH + 0.003 * S - L.ankleY, 0.128 * S);
        const heelGuard = makeMesh(`sabaton_heel_${side}`, makeRoundedBox(L.footW * 0.92, 0.066 * S, 0.068 * S, 0.016 * S, 2, 2.5), matPlate);
        heelGuard.position.set(0, L.soleH + 0.030 * S - L.ankleY, -0.036 * S);
        sabatonPivot.add(toeCap, toeTrim, heelGuard);

        for (const [aIdx, ax] of [-1, 1].entries()) {
            const ankleRivet = makeMesh(`ankle_pivot_cap_${aIdx + 1}_${side}`, makeRoundedBox(0.016 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5), matTrim);
            ankleRivet.position.set(ax * (L.rAnkleX + 0.006 * S), 0.004 * S, -0.004 * S);
            sabatonPivot.add(ankleRivet);
        }

        if (hasSpurs) {
            const yokePts = [
                [-L.rAnkleX * 0.95, -0.036 * S, -0.010 * S],
                [-L.rAnkleX * 0.92, -0.038 * S, -0.062 * S],
                [0, -0.038 * S, -0.080 * S],
                [L.rAnkleX * 0.92, -0.038 * S, -0.062 * S],
                [L.rAnkleX * 0.95, -0.036 * S, -0.010 * S]
            ];
            sabatonPivot.add(makeMesh(`spur_yoke_${side}`, makeTaperedTube(yokePts, 0.008 * S, 10, 6, { profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }), matTrim));
            const spurNeck = makeMesh(`spur_neck_${side}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.044 * S, 0.004 * S, 2, 2.3), matTrim);
            spurNeck.position.set(0, -0.038 * S, -0.098 * S);
            const rowelPts = makeCogPoints(6, L.rSpur, L.rSpur * 0.44, 0.42);
            const rowel = makeMesh(`spur_rowel_${side}`, makeBeveledExtrude(rowelPts, 0.006 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }), matTrim);
            rowel.position.set(0, -0.038 * S, -0.124 * S);
            sabatonPivot.add(spurNeck, rowel);
        }

        if (side === 'l') {
            const sealGeo = makeLatheProfile([
                [0, 0],
                [0.018 * S, 0],
                [0.020 * S, 0.006 * S],
                [0.015 * S, 0.012 * S],
                [0, 0.013 * S]
            ], 12);
            const sealMesh = makeMesh('oath_wax_seal_l', sealGeo, matSeal);
            sealMesh.position.set(L.rCalfX + 0.008 * S, L.shinBotY + L.shinH * 0.72, 0.024 * S);
            sealMesh.rotation.z = -Math.PI * 0.5;
            greaveRoot.add(sealMesh);

            const ribAPts = [
                [L.rCalfX + 0.012 * S, L.shinBotY + L.shinH * 0.70, 0.020 * S],
                [L.rCalfX + 0.016 * S, L.shinBotY + L.shinH * 0.50, 0.016 * S],
                [L.rCalfX + 0.014 * S, L.shinBotY + L.shinH * 0.28, 0.026 * S]
            ];
            const ribBPts = [
                [L.rCalfX + 0.010 * S, L.shinBotY + L.shinH * 0.70, 0.028 * S],
                [L.rCalfX + 0.015 * S, L.shinBotY + L.shinH * 0.54, 0.034 * S],
                [L.rCalfX + 0.011 * S, L.shinBotY + L.shinH * 0.36, 0.040 * S]
            ];
            greaveRoot.add(
                makeMesh('oath_ribbon_a_l', makeTaperedTube(ribAPts, [0.011 * S, 0.012 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [1, 0, 0] }), matParchment),
                makeMesh('oath_ribbon_b_l', makeTaperedTube(ribBPts, [0.009 * S, 0.010 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.24, normalHint: [1, 0, 0] }), matParchment)
            );
        }

        addAutoCollider(greaveRoot, { name: `col_greave_${side}`, type: 'box', parentNode: greaveRoot, pad: 0.008 * S, layer: 'equipment' });
        addAutoCollider(poleynHost, { name: `col_poleyn_${side}`, type: 'box', parentNode: poleynPivot, pad: 0.006 * S, layer: 'equipment' });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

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