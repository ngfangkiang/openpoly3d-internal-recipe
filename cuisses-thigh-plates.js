// Asset: cuisses_thigh_plates | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted knight cuisses thigh plates with articulated lames, hinged knee poleyns, rear cinch straps & waist harness.
export const meta = {
    id: 'cuisses_thigh_plates',
    name: 'Cuisses Thigh Plates',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_legs', 'articulated_poleyns', 'armor_plate'],
    sceneTags: ['armor', 'cuisses', 'knight', 'paladin', 'medieval', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'gilded_paladin', 'obsidian_knight'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lameCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPoleynWings: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Steel Guard', values: { colorway: 'royal_steel', fitClearance: 1.0, lameCount: 3, hasPoleynWings: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Squire Plates', values: { colorway: 'royal_steel', fitClearance: 0.9, lameCount: 2, hasPoleynWings: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Cuisses', values: { colorway: 'gilded_paladin', fitClearance: 1.15, lameCount: 4, hasPoleynWings: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Flexed', values: { colorway: 'obsidian_knight', fitClearance: 1.05, lameCount: 3, hasPoleynWings: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tournament Lamellar', values: { colorway: 'gilded_paladin', fitClearance: 1.0, lameCount: 4, hasPoleynWings: false, openAmount: 0.4, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['knight_greaves_sabatons', 'paladin_gorget_pauldrons', 'visored_sallet_helm', 'heraldic_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCurvedPatch, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'gilded_paladin', 'obsidian_knight'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lameCount = clampInt(options.lameCount, 2, 4, 3);
    const hasPoleynWings = options.hasPoleynWings !== undefined ? Boolean(options.hasPoleynWings) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lameCount, hasPoleynWings, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { steel: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', liner: '#2F6FD6', core: '#00E5FF' },
        gilded_paladin: { steel: '#DCE4EC', brass: '#E3B448', leather: '#6E4726', liner: '#C93B4B', core: '#FF9E2C' },
        obsidian_knight: { steel: '#3A414A', brass: '#B88940', leather: '#3D281A', liner: '#5B2A3A', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance
    });

    const baseHalfW = (clr.torsoHalfW || 0.21) * S * fitClearance;
    const baseDepth = (clr.torsoDepth || 0.14) * S * fitClearance;

    const L = strictLayout({
        S,
        lameCount,
        rBeltX: Math.max(0.205 * S * fitClearance, baseHalfW * 0.96),
        rBeltZ: Math.max(0.145 * S * fitClearance, baseDepth * 0.96),
        beltH: 0.052 * S,
        beltThick: 0.018 * S,
        hipHalfX: 0.126 * S * fitClearance,
        strapDrop: 0.088 * S,
        rThigh: 0.092 * S * fitClearance,
        thighSpan: 0.275 * S,
        plateW: 0.215 * S * fitClearance,
        plateThick: 0.016 * S,
        mainPlateH: 0.195 * S,
        lameH: 0.044 * S,
        lameStepY: 0.032 * S,
        lameStepZ: 0.008 * S,
        poleynW: 0.168 * S * fitClearance,
        poleynH: 0.132 * S,
        poleynThick: 0.018 * S,
        rRivet: 0.009 * S,
        rBoss: 0.022 * S
    });

    const matSteel = makeMat('mat_cuisse_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_cuisse_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_cuisse_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microTexture: true, microKind: 'leather'
    });
    const matLiner = makeMat('mat_cuisse_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_cuisse_rune', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_cuisse_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.liner,
            primaryColor: pal.brass,
            accentColor: pal.steel,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_cuisse_steel) matByName.mat_cuisse_steel.color.set(p.steel);
        if (matByName.mat_cuisse_brass) matByName.mat_cuisse_brass.color.set(p.brass);
        if (matByName.mat_cuisse_leather) matByName.mat_cuisse_leather.color.set(p.leather);
        if (matByName.mat_cuisse_liner) matByName.mat_cuisse_liner.color.set(p.liner);
        if (matByName.mat_cuisse_rune) {
            matByName.mat_cuisse_rune.color.set(p.core);
            setDayEmissive(matByName.mat_cuisse_rune, p.core, 0.22);
            setNightEmissive(matByName.mat_cuisse_rune, p.core, 1.45);
        }
    });

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.92, L.rRivet * 0.55],
        [L.rRivet * 0.45, L.rRivet * 0.92],
        [0, L.rRivet]
    ], 8);

    const waistHarnessPivot = markNamedPart(mountPivotAtLocal('waist_harness_pivot', animGroup, [0, 0, 0], {
        role: 'waist_harness', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-8, 12], z: [-8, 8] }
    }));

    const beltPts = [];
    const beltSegs = 24;
    for (let i = 0; i < beltSegs; i++) {
        const a = (i / beltSegs) * Math.PI * 2;
        beltPts.push([Math.sin(a) * L.rBeltX, 0, Math.cos(a) * L.rBeltZ]);
    }
    const beltBand = markNamedPart(makeMesh('waist_suspension_belt', makeTaperedTube(beltPts, L.beltThick, 28, 8, {
        profile: 'strap', aspect: L.beltH / L.beltThick, closed: true, normalHint: [0, 1, 0]
    }), matLeather));
    waistHarnessPivot.add(beltBand);

    const buckleFrame = markNamedPart(makeMesh('waist_buckle_frame', makeRoundedBox(0.088 * S, 0.068 * S, 0.024 * S, 0.009 * S, 2, 2.4), matBrass));
    buckleFrame.position.set(0, 0, L.rBeltZ + 0.008 * S);
    const buckleCore = makeMesh('waist_buckle_plate', makeRoundedBox(0.056 * S, 0.042 * S, 0.028 * S, 0.006 * S, 2, 2.3), matSteel);
    buckleCore.position.set(0, 0, L.rBeltZ + 0.011 * S);
    const buckleTongue = makeMesh('waist_buckle_pin', makeRoundedBox(0.012 * S, 0.054 * S, 0.014 * S, 0.004 * S, 2, 2.2), matBrass);
    buckleTongue.position.set(0, 0, L.rBeltZ + 0.021 * S);
    waistHarnessPivot.add(buckleFrame, buckleCore, buckleTongue);

    const rearCinch = markNamedPart(makeMesh('waist_rear_cinch_plate', makeRoundedBox(0.092 * S, 0.058 * S, 0.022 * S, 0.008 * S, 2, 2.4), matBrass));
    rearCinch.position.set(0, 0, -L.rBeltZ - 0.006 * S);
    const rearLacing = makeMesh('waist_rear_lacing_pad', makeRoundedBox(0.064 * S, 0.040 * S, 0.026 * S, 0.005 * S, 2, 2.3), matLeather);
    rearLacing.position.set(0, 0, -L.rBeltZ - 0.009 * S);
    waistHarnessPivot.add(rearCinch, rearLacing);

    const pouchGroup = makeOffsetGroup(waistHarnessPivot, 'hip_pouch_asym', {
        rot: [0, -Math.PI * 0.46, 0.08],
        pos: [-L.rBeltX - 0.014 * S, -0.042 * S, 0.028 * S]
    });
    const pouchBody = markNamedPart(makeMesh('hip_utility_pouch', makeRoundedBox(0.086 * S, 0.095 * S, 0.046 * S, 0.014 * S, 2, 2.4), matLeather));
    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.092 * S, 0.042 * S, 0.052 * S, 0.012 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(0, 0.032 * S, 0.004 * S);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.024 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass);
    pouchClasp.position.set(0, 0.014 * S, 0.028 * S);
    pouchGroup.add(pouchBody, pouchFlap, pouchClasp);

    const wingShape2D = [
        [0, 0.046 * S],
        [0.054 * S, 0.066 * S],
        [0.088 * S, 0.038 * S],
        [0.092 * S, -0.010 * S],
        [0.064 * S, -0.056 * S],
        [0.016 * S, -0.052 * S],
        [0, -0.032 * S]
    ];

    const cuissePivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const suspFrontPts = [
            [sgn * L.hipHalfX * 0.92, 0.008 * S, L.rBeltZ * 0.86],
            [sgn * L.hipHalfX, -L.strapDrop * 0.5, L.rThigh * 1.06],
            [sgn * L.hipHalfX, -L.strapDrop - 0.024 * S, L.rThigh * 1.04]
        ];
        waistHarnessPivot.add(makeMesh(`suspend_strap_front_${side}`, makeTaperedTube(suspFrontPts, 0.007 * S, 8, 6, {
            profile: 'strap', aspect: 3.4, normalHint: [0, 0, 1]
        }), matLeather));

        const suspSidePts = [
            [sgn * L.rBeltX * 0.96, 0.006 * S, 0.012 * S],
            [sgn * (L.hipHalfX + L.rThigh * 0.88), -L.strapDrop * 0.55, 0.010 * S],
            [sgn * (L.hipHalfX + L.rThigh * 0.82), -L.strapDrop - 0.035 * S, 0.008 * S]
        ];
        waistHarnessPivot.add(makeMesh(`suspend_strap_side_${side}`, makeTaperedTube(suspSidePts, 0.007 * S, 8, 6, {
            profile: 'strap', aspect: 3.2, normalHint: [sgn, 0, 0]
        }), matLeather));

        const suspBuckle = makeMesh(`suspend_buckle_${side}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.016 * S, 0.005 * S, 2, 2.3), matBrass);
        suspBuckle.position.set(sgn * L.hipHalfX * 0.96, -L.strapDrop * 0.45, L.rThigh * 1.08);
        waistHarnessPivot.add(suspBuckle);

        const cuissePivot = markNamedPart(mountPivotAtLocal(`cuisse_${side}_pivot`, waistHarnessPivot, [sgn * L.hipHalfX, -L.strapDrop, 0], {
            role: 'thigh_armor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 25], z: side === 'l' ? [-8, 28] : [-28, 8] },
            defaultOpenRatio: openAmount
        }));
        cuissePivots[side] = cuissePivot;

        const cuisseHost = makeOffsetGroup(cuissePivot, `cuisse_${side}_offset`, {
            rot: [-openAmount * 0.28, 0, sgn * openAmount * 0.06],
            pos: [0, 0, 0]
        });

        const linerGeo = makeCurvedPatch(L.plateW * 0.94, L.thighSpan * 0.92, 0.014 * S, 0.072 * S, 0.010 * S, { segX: 8, segY: 6, oval: 0.18 });
        const linerMesh = markNamedPart(makeMesh(`cuisse_liner_${side}`, linerGeo, matLiner));
        linerMesh.position.set(0, -L.thighSpan * 0.48, L.rThigh * 0.86);
        cuisseHost.add(linerMesh);

        const mainPlateGeo = makeCurvedPatch(L.plateW, L.mainPlateH, L.plateThick, 0.078 * S, 0.014 * S, { segX: 10, segY: 8, oval: 0.22 });
        const mainPlate = markNamedPart(makeMesh(`cuisse_main_plate_${side}`, mainPlateGeo, matSteel));
        mainPlate.position.set(0, -L.thighSpan * 0.56, L.rThigh * 1.01);
        cuisseHost.add(mainPlate);

        mountSurfaceDecal(`cuisse_heraldry_${side}`, mainPlate, matHeraldry, [L.plateW * 0.46, L.mainPlateH * 0.54], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cuisseHost
        });

        const keelPts = [
            [0, -L.thighSpan * 0.22, L.rThigh * 1.07],
            [0, -L.thighSpan * 0.55, L.rThigh * 1.11],
            [0, -L.thighSpan * 0.88, L.rThigh * 1.06]
        ];
        cuisseHost.add(makeMesh(`cuisse_keel_ridge_${side}`, makeTaperedTube(keelPts, [0.009 * S, 0.013 * S, 0.009 * S], 10, 6, {
            profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1]
        }), matBrass));

        const topTrimPts = [
            [-L.plateW * 0.44, -L.thighSpan * 0.21, L.rThigh * 0.36],
            [0, -L.thighSpan * 0.20, L.rThigh * 1.09],
            [L.plateW * 0.44, -L.thighSpan * 0.21, L.rThigh * 0.36]
        ];
        const botTrimPts = [
            [-L.plateW * 0.42, -L.thighSpan * 0.90, L.rThigh * 0.38],
            [0, -L.thighSpan * 0.91, L.rThigh * 1.08],
            [L.plateW * 0.42, -L.thighSpan * 0.90, L.rThigh * 0.38]
        ];
        cuisseHost.add(
            makeMesh(`cuisse_top_trim_${side}`, makeTaperedTube(topTrimPts, 0.008 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }), matBrass),
            makeMesh(`cuisse_bot_trim_${side}`, makeTaperedTube(botTrimPts, 0.008 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }), matBrass)
        );

        const outerFlange = makeMesh(`cuisse_outer_flange_${side}`, makeCurvedPatch(0.088 * S, L.mainPlateH * 0.84, 0.013 * S, 0.026 * S, 0.008 * S, { segX: 6, segY: 6, oval: 0.24 }), matSteel);
        outerFlange.position.set(sgn * (L.rThigh * 0.92), -L.thighSpan * 0.56, 0.006 * S);
        outerFlange.rotation.y = sgn * Math.PI * 0.48;
        cuisseHost.add(outerFlange);

        for (let i = 0; i < L.lameCount; i++) {
            const lameW = L.plateW * (1.03 - i * 0.03);
            const lameY = -0.014 * S - i * L.lameStepY;
            const lameZ = L.rThigh * 1.03 + (L.lameCount - 1 - i) * L.lameStepZ;
            const lameMesh = makeMesh(`cuisse_lame_${i + 1}_${side}`, makeCurvedPatch(lameW, L.lameH, 0.013 * S, 0.074 * S, 0.006 * S, { segX: 8, segY: 4, oval: 0.14 }), matSteel);
            lameMesh.position.set(0, lameY, lameZ);
            cuisseHost.add(lameMesh);

            for (const rx of [-lameW * 0.36, 0, lameW * 0.36]) {
                const riv = makeMesh(`cuisse_lame_rivet_${i + 1}_${rx < 0 ? 'a' : rx > 0 ? 'b' : 'c'}_${side}`, rivetGeo, matBrass);
                const zOff = rx === 0 ? 0.010 * S : -0.032 * S;
                riv.position.set(rx, lameY, lameZ + zOff);
                riv.rotation.x = Math.PI * 0.5;
                riv.rotation.z = rx === 0 ? 0 : (rx > 0 ? -0.62 : 0.62);
                cuisseHost.add(riv);
            }
        }

        for (const [sIdx, sy] of [-L.thighSpan * 0.34, -L.thighSpan * 0.72].entries()) {
            const backStrapPts = [];
            for (let k = 0; k <= 10; k++) {
                const a = Math.PI * 0.44 + (k / 10) * Math.PI * 1.12;
                backStrapPts.push([Math.sin(a) * L.rThigh * 0.96, sy, Math.cos(a) * L.rThigh * 0.94]);
            }
            cuisseHost.add(makeMesh(`cuisse_rear_strap_${sIdx + 1}_${side}`, makeTaperedTube(backStrapPts, 0.0065 * S, 12, 6, {
                profile: 'strap', aspect: 3.1, normalHint: [0, 1, 0]
            }), matLeather));

            const rearBuckle = makeMesh(`cuisse_rear_buckle_${sIdx + 1}_${side}`, makeRoundedBox(0.030 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
            rearBuckle.position.set(sgn * 0.018 * S, sy, -L.rThigh * 0.96);
            cuisseHost.add(rearBuckle);
        }

        const poleynPivot = markNamedPart(mountPivotAtLocal(`poleyn_${side}_pivot`, cuisseHost, [0, -L.thighSpan, 0], {
            role: 'knee_poleyn_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 110] },
            defaultOpenRatio: openAmount
        }));

        const poleynHost = makeOffsetGroup(poleynPivot, `poleyn_${side}_offset`, {
            rot: [openAmount * 0.55, 0, 0],
            pos: [0, 0, 0]
        });

        const kneeCop = markNamedPart(makeMesh(`poleyn_cop_${side}`, makeCurvedPatch(L.poleynW, L.poleynH, L.poleynThick, 0.068 * S, 0.046 * S, { segX: 10, segY: 8, oval: 0.42 }), matSteel));
        kneeCop.position.set(0, -0.012 * S, L.rThigh * 1.16);
        poleynHost.add(kneeCop);

        const poleynRidgePts = [
            [-L.poleynW * 0.44, -0.012 * S, L.rThigh * 0.62],
            [0, -0.012 * S, L.rThigh * 1.28],
            [L.poleynW * 0.44, -0.012 * S, L.rThigh * 0.62]
        ];
        poleynHost.add(makeMesh(`poleyn_medial_ridge_${side}`, makeTaperedTube(poleynRidgePts, [0.008 * S, 0.014 * S, 0.008 * S], 12, 6, {
            profile: 'd_trim', aspect: 1.3, normalHint: [0, 0, 1]
        }), matBrass));

        const lowerLame = makeMesh(`poleyn_lower_lame_${side}`, makeCurvedPatch(L.poleynW * 0.88, 0.046 * S, 0.013 * S, 0.060 * S, 0.012 * S, { segX: 8, segY: 4, oval: 0.24 }), matSteel);
        lowerLame.position.set(0, -L.poleynH * 0.52, L.rThigh * 1.07);
        poleynHost.add(lowerLame);

        const runeBezel = makeMesh(`poleyn_rune_bezel_${side}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.018 * S, 0.009 * S, 2, 2.4), matBrass);
        runeBezel.position.set(0, -0.012 * S, L.rThigh * 1.26);
        runeBezel.rotation.z = Math.PI * 0.25;
        const runeGem = markNamedPart(makeMesh(`poleyn_rune_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)), matCore, false));
        runeGem.position.set(0, -0.012 * S, L.rThigh * 1.275);
        runeGem.scale.set(1.0, 1.0, 0.55);
        poleynHost.add(runeBezel, runeGem);

        for (const hSide of [-1, 1]) {
            const trunnion = makeMesh(`poleyn_trunnion_${hSide > 0 ? 'a' : 'b'}_${side}`, makeLatheProfile([
                [0, 0], [L.rBoss, 0], [L.rBoss, 0.014 * S], [L.rBoss * 0.65, 0.022 * S], [0, 0.022 * S]
            ], 10), matBrass);
            trunnion.position.set(hSide * L.rThigh * 0.94, 0, 0.008 * S);
            trunnion.rotation.z = hSide > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            poleynHost.add(trunnion);
        }

        const kneeStrapPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = Math.PI * 0.46 + (k / 10) * Math.PI * 1.08;
            kneeStrapPts.push([Math.sin(a) * L.rThigh * 0.94, -0.012 * S, Math.cos(a) * L.rThigh * 0.90]);
        }
        poleynHost.add(makeMesh(`poleyn_rear_strap_${side}`, makeTaperedTube(kneeStrapPts, 0.006 * S, 12, 6, {
            profile: 'strap', aspect: 2.9, normalHint: [0, 1, 0]
        }), matLeather));

        if (hasPoleynWings) {
            const wingGeo = makeBeveledExtrude(wingShape2D, 0.014 * S, 0.004 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 });
            const wingMesh = markNamedPart(makeMesh(`poleyn_fan_wing_${side}`, wingGeo, matSteel));
            wingMesh.position.set(sgn * (L.rThigh * 0.92), -0.010 * S, 0.018 * S);
            wingMesh.rotation.y = side === 'l' ? -0.32 : Math.PI + 0.32;
            poleynHost.add(wingMesh);

            const wingBoss = makeMesh(`poleyn_wing_boss_${side}`, makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.016 * S, 0.010 * S], [0.008 * S, 0.016 * S], [0, 0.017 * S]
            ], 10), matBrass);
            wingBoss.position.set(sgn * (L.rThigh * 1.08 + 0.022 * S), -0.008 * S, 0.022 * S);
            wingBoss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            poleynHost.add(wingBoss);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addSocket('hip_pouch_slot', waistHarnessPivot, [-L.rBeltX - 0.03 * S, -0.042 * S, 0.028 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addCollider({
        name: 'col_waist_harness', type: 'box', parentNode: waistHarnessPivot,
        center: [0, 0, 0], halfExtents: [L.rBeltX + 0.02 * S, L.beltH * 0.75, L.rBeltZ + 0.02 * S],
        layer: 'equipment'
    });
    for (const side of ['l', 'r']) {
        addCollider({
            name: `col_cuisse_${side}`, type: 'capsule', parentNode: cuissePivots[side],
            center: [0, -L.thighSpan * 0.62, 0.01 * S], radius: L.rThigh * 1.18, height: L.thighSpan * 1.45,
            axis: 'y', layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}