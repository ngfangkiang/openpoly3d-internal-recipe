// Asset: great_helm_flat_top | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Flat-top Crusader great helm with host-envelope cavity clearance, hinged cruciform visor,
// and optional skinned heraldic crest plume.

export const meta = {
    id: 'great_helm_flat_top',
    name: 'Great Helm Flat Top',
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
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'hinged_visor', 'plumed_crest'],
    sceneTags: ['helmet', 'medieval', 'knight', 'paladin', 'crusader', 'wearable'],
    region: ['europe'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crusader_steel', options: ['crusader_steel', 'teutonic_gold', 'black_knight'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        crownHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCrestPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crusader Steel',
            values: { colorway: 'crusader_steel', fitClearance: 1.0, crownHeight: 1.0, openAmount: 0.0, hasCrestPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Pot Helm',
            values: { colorway: 'crusader_steel', fitClearance: 0.9, crownHeight: 0.85, openAmount: 0.0, hasCrestPlume: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Teutonic',
            values: { colorway: 'teutonic_gold', fitClearance: 1.15, crownHeight: 1.2, openAmount: 0.0, hasCrestPlume: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Vigil Open',
            values: { colorway: 'black_knight', fitClearance: 1.05, crownHeight: 1.05, openAmount: 0.6, hasCrestPlume: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Raised Visor Squire',
            values: { colorway: 'teutonic_gold', fitClearance: 1.0, crownHeight: 0.95, openAmount: 0.8, hasCrestPlume: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['paladin_kite_shield', 'crusader_broad_sword', 'heraldic_knight_cape', 'plate_pauldron_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crusader_steel', 'teutonic_gold', 'black_knight'], 'crusader_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const crownHeight = clamp(options.crownHeight, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownHeight, openAmount, hasCrestPlume, nightMode, scale: S });

    const PALETTES = {
        crusader_steel: {
            steel: '#B8C4D0',
            brass: '#D4A24C',
            dark: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            glow: '#FF9E2C'
        },
        teutonic_gold: {
            steel: '#DDE4EC',
            brass: '#E2B452',
            dark: '#2E333B',
            leather: '#6E4726',
            plume: '#2F6FD6',
            glow: '#00E5FF'
        },
        black_knight: {
            steel: '#3A414A',
            brass: '#C9963E',
            dark: '#23272E',
            leather: '#432B1A',
            plume: '#9E2A3A',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crusader_steel;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const rInnerX = Math.max(0.192 * S, (clr.innerRx || 0.192) * S);
    const rInnerZ = Math.max(0.204 * S, (clr.innerRz || 0.204) * S);
    const wallThick = 0.022 * S;
    const rOuterX = rInnerX + wallThick;
    const rOuterZ = rInnerZ + wallThick;
    const topInnerY = Math.max(0.056 * S, (clr.crownClearY || 0.056) * S);
    const topOuterY = topInnerY + 0.032 * S + (crownHeight - 1.0) * 0.12 * S;
    const botY = -headH * 0.88;
    const eyeY = -headH * 0.43;
    const pivotY = topOuterY - 0.085 * S;
    const pivotZ = rOuterZ * 0.22;

    const L = strictLayout({
        S,
        headH,
        rInnerX,
        rInnerZ,
        wallThick,
        rOuterX,
        rOuterZ,
        zScale: rOuterZ / rOuterX,
        topInnerY,
        topOuterY,
        botY,
        eyeY,
        barrelH: topOuterY - botY,
        pivotY,
        pivotZ,
        visorFrontZ: rOuterZ + 0.014 * S,
        rRivet: 0.0075 * S,
        rVent: 0.0068 * S,
        openRad: openAmount * (72 * Math.PI / 180)
    });

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matDark = makeMat('mat_helm_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.56,
        metalness: 0.34,
        hdrMetalness: 0.64
    });
    const matLeather = makeMat('mat_helm_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_helm_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.06,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.06,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrownDecal = makeCanvasDecal('mat_crown_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.dark,
            primaryColor: pal.brass,
            accentColor: pal.plume,
            transparentBg: true
        });
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.32
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crusader_steel;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
        if (matByName.mat_helm_dark) matByName.mat_helm_dark.color.set(p.dark);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_glow) {
            matByName.mat_helm_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_helm_glow, p.glow, 0.06);
            setNightEmissive(matByName.mat_helm_glow, p.glow, 1.45);
        }
    });

    // 1. Primary Double-Walled Flat-Top Barrel Shell (Watertight Solid)
    const barrelProfile = [
        [0, L.topOuterY],
        [L.rOuterX * 0.90, L.topOuterY],
        [L.rOuterX * 0.97, L.topOuterY - 0.012 * S],
        [L.rOuterX * 0.985, L.topOuterY - 0.045 * S],
        [L.rOuterX * 1.00, L.eyeY],
        [L.rOuterX * 1.025, L.botY + 0.042 * S],
        [L.rOuterX * 1.045, L.botY + 0.012 * S],
        [L.rOuterX * 1.02, L.botY],
        [L.rInnerX + 0.008 * S, L.botY],
        [L.rInnerX, L.botY + 0.014 * S],
        [L.rInnerX, L.eyeY],
        [L.rInnerX * 0.98, L.topInnerY - 0.012 * S],
        [L.rInnerX * 0.88, L.topInnerY],
        [0, L.topInnerY]
    ];
    const barrelMesh = markNamedPart(makeMesh(
        'helm_barrel_shell',
        makeLatheProfile(barrelProfile, lodSeg(32, 20), [1, 1, L.zScale], 32),
        matSteel
    ));
    animGroup.add(barrelMesh);

    // Recessed Dark Padded Leather Inner Liner Ring
    const linerProfile = [
        [L.rInnerX - 0.002 * S, L.botY + 0.016 * S],
        [L.rInnerX + 0.004 * S, L.botY + 0.016 * S],
        [L.rInnerX + 0.004 * S, L.botY + 0.095 * S],
        [L.rInnerX - 0.010 * S, L.botY + 0.088 * S],
        [L.rInnerX - 0.010 * S, L.botY + 0.024 * S],
        [L.rInnerX - 0.002 * S, L.botY + 0.016 * S]
    ];
    const linerMesh = markNamedPart(makeMesh(
        'helm_inner_liner',
        makeLatheProfile(linerProfile, lodSeg(24, 16), [1, 1, L.zScale], 35),
        matLeather
    ));
    animGroup.add(linerMesh);

    // 2. Flat-Top Crown Reinforcements & Heraldic Decal (Top-Down Polish)
    const crownPlateGeo = makeLatheProfile([
        [0, L.topOuterY + 0.009 * S],
        [L.rOuterX * 0.78, L.topOuterY + 0.009 * S],
        [L.rOuterX * 0.83, L.topOuterY + 0.001 * S],
        [L.rOuterX * 0.83, L.topOuterY - 0.006 * S],
        [0, L.topOuterY - 0.006 * S]
    ], lodSeg(28, 18), [1, 1, L.zScale], 28);
    const crownPlate = markNamedPart(makeMesh('crown_top_plate', crownPlateGeo, matSteel));
    animGroup.add(crownPlate);

    const crownStrapX = makeMesh('crown_strap_x', makeRoundedBox(L.rOuterX * 1.88, 0.014 * S, 0.036 * S, 0.004 * S, 2, 2.3), matBrass);
    crownStrapX.position.set(0, L.topOuterY + 0.006 * S, 0);
    const crownStrapZ = makeMesh('crown_strap_z', makeRoundedBox(0.036 * S, 0.014 * S, L.rOuterZ * 1.88, 0.004 * S, 2, 2.3), matBrass);
    crownStrapZ.position.set(0, L.topOuterY + 0.006 * S, 0);
    const crownBoss = markNamedPart(makeMesh(
        'crown_center_boss',
        makeLatheProfile([
            [0, L.topOuterY + 0.028 * S],
            [0.024 * S, L.topOuterY + 0.026 * S],
            [0.038 * S, L.topOuterY + 0.014 * S],
            [0.042 * S, L.topOuterY + 0.002 * S],
            [0, L.topOuterY + 0.002 * S]
        ], lodSeg(16, 12), null, 30),
        matBrass
    ));
    animGroup.add(crownStrapX, crownStrapZ, crownBoss);

    mountSurfaceDecal('decal_crown_heraldry', crownPlate, matCrownDecal, [L.rOuterX * 1.38, L.rOuterX * 1.38], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 3. Upper Crown & Lower Skirt Brass Trim Bands + Chunky Rivets
    const makeBandRing = (name, yCenter, rBand, bandH, mat) => {
        const halfH = bandH * 0.5;
        const prof = [
            [rBand - 0.006 * S, yCenter - halfH],
            [rBand + 0.009 * S, yCenter - halfH + 0.004 * S],
            [rBand + 0.011 * S, yCenter],
            [rBand + 0.009 * S, yCenter + halfH - 0.004 * S],
            [rBand - 0.006 * S, yCenter + halfH],
            [rBand - 0.006 * S, yCenter - halfH]
        ];
        return markNamedPart(makeMesh(name, makeLatheProfile(prof, lodSeg(32, 20), [1, 1, L.zScale], 30), mat));
    };

    const crownBandY = L.topOuterY - 0.032 * S;
    const skirtBandY = L.botY + 0.024 * S;
    animGroup.add(
        makeBandRing('band_crown_ring', crownBandY, L.rOuterX * 0.99, 0.032 * S, matBrass),
        makeBandRing('band_skirt_ring', skirtBandY, L.rOuterX * 1.038, 0.030 * S, matBrass)
    );

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.012 * S, 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const rTop = makeMesh(`rivet_crown_${i}`, rivetGeo, matBrass);
        rTop.position.set(sinA * (L.rOuterX * 1.002), crownBandY, cosA * (L.rOuterZ * 1.002));
        rTop.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(rTop);

        const rBot = makeMesh(`rivet_skirt_${i}`, rivetGeo, matBrass);
        rBot.position.set(sinA * (L.rOuterX * 1.048), skirtBandY, cosA * (L.rOuterZ * 1.048));
        rBot.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(rBot);
    }

    // 4. Back-3/4 Polish: Rear Spine Plate, Nape Guard Flange & Leather Buckle Strap
    const rearSpine = markNamedPart(makeMesh(
        'rear_spine_plate',
        makeRoundedBox(0.044 * S, L.barrelH * 0.84, 0.020 * S, 0.006 * S, 2, 2.3),
        matBrass
    ));
    rearSpine.position.set(0, (L.topOuterY + L.botY) * 0.5, -L.rOuterZ * 0.99);
    animGroup.add(rearSpine);

    const napeFlange = markNamedPart(makeMesh(
        'nape_guard_skirt',
        makeCurvedPatch(L.rOuterX * 1.28, 0.068 * S, 0.018 * S, 3.6 / S, 0.0, { segX: 12, segY: 4 }),
        matSteel
    ));
    napeFlange.position.set(0, L.botY - 0.016 * S, -L.rOuterZ * 1.01);
    napeFlange.rotation.set(0.24, Math.PI, 0);
    animGroup.add(napeFlange);

    const rearStrap = makeMesh('rear_buckle_strap', makeRoundedBox(0.11 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.2), matLeather);
    rearStrap.position.set(0, L.botY + 0.072 * S, -L.rOuterZ * 1.015);
    const rearBuckle = makeMesh('rear_buckle_frame', makeRoundedBox(0.036 * S, 0.034 * S, 0.022 * S, 0.005 * S, 2, 2.2), matBrass);
    rearBuckle.position.set(0.016 * S, L.botY + 0.072 * S, -L.rOuterZ * 1.022);
    animGroup.add(rearStrap, rearBuckle);

    // 5. Internal Chin Strap Anchors + Asymmetric Wax Purity Seal Accent (Right Temple)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const strap = makeMesh(
            `chin_strap_${side}`,
            makeRoundedBox(0.014 * S, 0.078 * S, 0.026 * S, 0.004 * S, 2, 2.2),
            matLeather
        );
        strap.position.set(sgn * (L.rInnerX - 0.004 * S), L.botY + 0.036 * S, -0.02 * S);
        animGroup.add(strap);
    }

    const sealWax = makeMesh(
        'purity_seal_wax',
        new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.012 * S, 10),
        matPlume
    );
    sealWax.position.set(-L.rOuterX * 0.995, crownBandY - 0.036 * S, -0.055 * S);
    sealWax.rotation.z = Math.PI * 0.5;
    const sealRibbon = makeMesh(
        'purity_seal_ribbon',
        makeTaperedTube(
            [
                [-L.rOuterX * 1.005, crownBandY - 0.045 * S, -0.055 * S],
                [-L.rOuterX * 1.032, crownBandY - 0.115 * S, -0.072 * S],
                [-L.rOuterX * 1.055, crownBandY - 0.185 * S, -0.095 * S]
            ],
            [0.016 * S, 0.014 * S, 0.011 * S],
            10,
            6,
            { profile: 'ribbon', aspect: 0.25, normalHint: [-1, 0, 0] }
        ),
        matLeather
    );
    animGroup.add(sealWax, sealRibbon);

    // 6. Temple Trunnion Hinge Bosses & Articulated Hinged Visor Assembly
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const boss = markNamedPart(makeMesh(
            `hinge_boss_${side}`,
            makeLatheProfile([
                [0, 0.026 * S],
                [0.022 * S, 0.024 * S],
                [0.028 * S, 0.012 * S],
                [0.028 * S, -0.018 * S],
                [0, -0.018 * S]
            ], 10, null, 28),
            matBrass
        ));
        boss.position.set(sgn * (L.rOuterX * 0.96), L.pivotY, L.pivotZ);
        boss.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(boss);
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorHost = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openRad, 0, 0] });

    const faceCenterY = (L.eyeY + L.botY) * 0.5 + 0.028 * S;
    const faceRelY = faceCenterY - L.pivotY;
    const faceRelZ = L.visorFrontZ - L.pivotZ;
    const faceH = (L.eyeY + 0.068 * S) - (L.botY + 0.028 * S);
    const faceW = L.rOuterX * 1.48;

    const visorPlate = markNamedPart(makeMesh(
        'visor_face_plate',
        makeCurvedPatch(faceW, faceH, 0.016 * S, 3.85 / S, 0.0, { segX: 14, segY: 6 }),
        matSteel
    ));
    visorPlate.position.set(0, faceRelY, faceRelZ);
    visorHost.add(visorPlate);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeStrutBetween(
            `visor_arm_${side}`,
            [sgn * (L.rOuterX * 1.01), 0, 0],
            [sgn * (faceW * 0.44), faceRelY + faceH * 0.24, faceRelZ - 0.055 * S],
            [0.012 * S, 0.010 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 8, parent: visorHost }
        );
        arm.castShadow = true;
    }

    // Iconic Crusader Cruciform Cross Reinforcement on Visor
    const eyeRelY = L.eyeY - L.pivotY;
    const crossFrontZ = faceRelZ + 0.014 * S;

    const crossV = markNamedPart(makeMesh(
        'visor_cross_v',
        makeRoundedBox(0.034 * S, faceH * 0.96, 0.018 * S, 0.005 * S, 2, 2.3),
        matBrass
    ));
    crossV.position.set(0, faceRelY, crossFrontZ);
    const crossH = markNamedPart(makeMesh(
        'visor_cross_h',
        makeCurvedPatch(faceW * 0.92, 0.036 * S, 0.016 * S, 3.85 / S, 0.0, { segX: 12, segY: 2 }),
        matBrass
    ));
    crossH.position.set(0, eyeRelY - 0.026 * S, crossFrontZ - 0.002 * S);
    visorHost.add(crossV, crossH);

    // Flared Maltese-Style Cross End Caps
    const capT = makeMesh('visor_cross_cap_t', makeRoundedBox(0.054 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2), matBrass);
    capT.position.set(0, faceRelY + faceH * 0.46, crossFrontZ - 0.002 * S);
    const capB = makeMesh('visor_cross_cap_b', makeRoundedBox(0.054 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.2), matBrass);
    capB.position.set(0, faceRelY - faceH * 0.46, crossFrontZ - 0.002 * S);
    visorHost.add(capT, capB);

    // Recessed Ocular Eye-Slits & Localized Night Glint Strips
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const slit = markNamedPart(makeMesh(
            `visor_slit_${side}`,
            makeRoundedBox(0.088 * S, 0.020 * S, 0.016 * S, 0.004 * S, 2, 2.2),
            matDark
        ));
        slit.position.set(sgn * 0.068 * S, eyeRelY, crossFrontZ - 0.010 * S);
        slit.rotation.y = sgn * 0.28;
        visorHost.add(slit);

        const glow = makeMesh(
            `visor_glow_${side}`,
            makeRoundedBox(0.066 * S, 0.008 * S, 0.008 * S, 0.002 * S, 2, 2.1),
            matGlow,
            false
        );
        glow.position.set(sgn * 0.068 * S, eyeRelY, crossFrontZ - 0.004 * S);
        glow.rotation.y = sgn * 0.28;
        visorHost.add(glow);

        // Pierced Breather Ventilation Holes (2 rows x 3 columns per cheek)
        const ventGeo = new THREE.CylinderGeometry(L.rVent, L.rVent, 0.010 * S, 8);
        for (let row = 0; row < 2; row++) {
            for (let col = 0; col < 3; col++) {
                const idx = row * 3 + col;
                const vx = sgn * (0.048 * S + col * 0.028 * S);
                const vy = eyeRelY - 0.066 * S - row * 0.028 * S;
                const curveDropZ = -(vx * vx) * (1.85 / S);
                const vent = makeMesh(`breather_${side}_${idx}`, ventGeo, matDark, false);
                vent.position.set(vx, vy, crossFrontZ - 0.006 * S + curveDropZ);
                vent.rotation.set(Math.PI * 0.5, 0, -sgn * (0.18 + col * 0.12));
                visorHost.add(vent);
            }
        }
    }

    // 7. Optional Articulated Heraldic Crest Plume (Structure Toggle)
    if (hasCrestPlume) {
        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.topOuterY + 0.014 * S, -0.010 * S], {
            role: 'crest_plume',
            kind: 'skinned_bone',
            order: 'YXZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));

        const holderBase = markNamedPart(makeMesh(
            'crest_holder_base',
            makeLatheProfile([
                [0, -0.016 * S],
                [0.032 * S, -0.016 * S],
                [0.026 * S, 0.014 * S],
                [0.018 * S, 0.036 * S],
                [0.024 * S, 0.052 * S],
                [0, 0.056 * S]
            ], lodSeg(14, 10), null, 28),
            matBrass
        ));
        const holderCollar = makeMesh('crest_holder_collar', makeRoundedBox(0.042 * S, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.3), matBrass);
        holderCollar.position.set(0, 0.022 * S, 0);
        crestPlumePivot.add(holderBase, holderCollar);

        makeSkinnedTube(
            'plume_main',
            [
                [0, 0.044 * S, 0],
                [0, 0.145 * S, 0.018 * S],
                [0, 0.195 * S, -0.055 * S],
                [0, 0.165 * S, -0.165 * S],
                [0, 0.075 * S, -0.255 * S],
                [0, -0.045 * S, -0.295 * S]
            ],
            [0.018 * S, 0.036 * S, 0.046 * S, 0.042 * S, 0.030 * S, 0.010 * S],
            matPlume,
            {
                boneCount: 3,
                bonePrefix: 'plume',
                parent: crestPlumePivot,
                pinRoot: true,
                tubularSeg: 18,
                radialSeg: 10,
                profile: 'ribbon',
                aspect: 1.45,
                normalHint: [0, 1, 0]
            }
        );

        makeSkinnedTube(
            'plume_tuft_accent',
            [
                [0, 0.042 * S, -0.012 * S],
                [0, 0.115 * S, -0.055 * S],
                [0, 0.110 * S, -0.145 * S],
                [0, 0.025 * S, -0.215 * S]
            ],
            [0.012 * S, 0.022 * S, 0.024 * S, 0.008 * S],
            matBrass,
            {
                boneCount: 2,
                bonePrefix: 'plume_accent',
                parent: crestPlumePivot,
                pinRoot: true,
                tubularSeg: 12,
                radialSeg: 8
            }
        );
    }

    // 8. Sockets & Analytical Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('top_stack', animGroup, [0, L.topOuterY + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_helm_barrel',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.topOuterY + L.botY) * 0.5, 0],
        halfExtents: [L.rOuterX * 1.06, L.barrelH * 0.52, L.rOuterZ * 1.06],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, faceRelY, faceRelZ],
        halfExtents: [faceW * 0.52, faceH * 0.52, 0.032 * S],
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