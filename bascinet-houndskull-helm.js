// Asset: bascinet_houndskull_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged 14th-century ogival bascinet with elongated houndskull Klappvisier, brass vervelles, optional chainmail aventail & 3-bone skinned tournament plume.

export const meta = {
    id: 'bascinet_houndskull_helm',
    name: 'Bascinet Houndskull Helm',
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
    affordances: ['equippable_head', 'hinged_visor', 'medieval_armor'],
    sceneTags: ['helmet', 'bascinet', 'houndskull', 'medieval', 'knight', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'burnished_knight', 'tournament_gilt'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        hasAventail: { type: 'boolean', group: 'structure', default: true },
        hasCrestPlume: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Bascinet',
            values: { colorway: 'royal_steel', fitClearance: 1.0, hasAventail: true, hasCrestPlume: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Skirmisher Skullcap',
            values: { colorway: 'burnished_knight', fitClearance: 0.95, hasAventail: false, hasCrestPlume: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jousting Helm',
            values: { colorway: 'tournament_gilt', fitClearance: 1.15, hasAventail: true, hasCrestPlume: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Open',
            values: { colorway: 'burnished_knight', fitClearance: 1.05, hasAventail: true, hasCrestPlume: false, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Visor Raised Plumed',
            values: { colorway: 'tournament_gilt', fitClearance: 1.0, hasAventail: false, hasCrestPlume: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['gothic_plate_pauldrons', 'knight_kite_shield', 'medieval_arming_sword', 'heraldic_paladin_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot, registerJoint,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'burnished_knight', 'tournament_gilt'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const hasAventail = options.hasAventail !== undefined ? Boolean(options.hasAventail) : true;
    const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasAventail, hasCrestPlume, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: {
            steel: '#B8C4D0',
            mail: '#4B535E',
            brass: '#D4A24C',
            leather: '#5A3A22',
            plume: '#2F6FD6',
            liner: '#2A2D34',
            glow: '#00E5FF',
            heraldBg: '#2F6FD6',
            heraldPrimary: '#FFF6E5'
        },
        burnished_knight: {
            steel: '#5A6370',
            mail: '#343A42',
            brass: '#C98A3A',
            leather: '#4A2C1A',
            plume: '#C93B4B',
            liner: '#1E2126',
            glow: '#FF9E2C',
            heraldBg: '#C93B4B',
            heraldPrimary: '#D4A24C'
        },
        tournament_gilt: {
            steel: '#CFD8E0',
            mail: '#525964',
            brass: '#E2B659',
            leather: '#6E4726',
            plume: '#3B8C5A',
            liner: '#2C2A28',
            glow: '#FF9E2C',
            heraldBg: '#3B8C5A',
            heraldPrimary: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const rSkullX = Math.max(clr.innerRx || headH * 0.52, headH * 0.52) * 1.08;
    const rSkullZ = Math.max(clr.innerRz || headH * 0.54, headH * 0.54) * 1.08;
    const trunnionY = headCenterY + headH * 0.04;
    const trunnionZ = headH * 0.04;
    const trunnionX = rSkullX + 0.014 * S;
    const apexY = headCenterY + headH * 0.58 * fitClearance;
    const apexZ = -0.022 * S;
    const rimY = headCenterY - headH * 0.34;
    const openRad = openAmount * (72 * Math.PI / 180);

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        rSkullX,
        rSkullZ,
        trunnionX,
        trunnionY,
        trunnionZ,
        apexY,
        apexZ,
        rimY,
        snoutLen: 0.165 * S,
        snoutBaseZ: rSkullZ * 0.84,
        openRad,
        hasAventail,
        hasCrestPlume
    });

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal', weathering: 'subtle'
    });
    const matMail = makeMat('mat_aventail_mail', 'secondary_trim', {
        color: pal.mail, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.82, microKind: 'scales', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matLeather = makeMat('mat_leather_liner', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matPlume = makeMat('mat_plume_cloth', 'cloth_accent', {
        color: pal.plume, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_visor_interior', 'secondary_trim', {
        color: pal.liner, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_visor_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHeraldDecal = makeCanvasDecal('mat_brow_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.heraldPrimary,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_aventail_mail) matByName.mat_aventail_mail.color.set(p.mail);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_plume_cloth) matByName.mat_plume_cloth.color.set(p.plume);
        if (matByName.mat_visor_interior) matByName.mat_visor_interior.color.set(p.liner);
        if (matByName.mat_visor_glow) {
            matByName.mat_visor_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_visor_glow, p.glow, 0.12);
            setNightEmissive(matByName.mat_visor_glow, p.glow, 1.35);
        }
    });

    // 1. Primary Conformal Ogival Bascinet Skull Shell
    const helmCfg = {
        style: 'combat_helm',
        expand: 0.14 * fitClearance,
        crownExpand: 0.22 * fitClearance,
        sideExpand: 0.13 * fitClearance,
        backExpand: 0.15 * fitClearance,
        wallThick: 0.020 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 28,
        faceBotElevDeg: -36,
        aperturePower: 2.35,
        chinGuard: false,
        crownRidge: 0.024 * S,
        browPeak: 0.018 * S,
        napeDropDeg: 18,
        napeFlare: 0.026 * S
    };

    const skullShell = markNamedPart(makeMesh('bascinet_skull_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    skullShell.position.set(0, L.headCenterY, 0);
    animGroup.add(skullShell);

    // Ogival conical apex cap to accentuate the iconic tall medieval bascinet point
    const ogivalApexGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.0],
        [0.105 * S * fitClearance, 0.008 * S],
        [0.092 * S * fitClearance, 0.036 * S],
        [0.062 * S * fitClearance, 0.072 * S],
        [0.032 * S * fitClearance, 0.102 * S],
        [0.014 * S, 0.118 * S],
        [0, 0.126 * S]
    ], 16, [0.92, 1.0, 1.06]), 0.12);
    const ogivalApex = markNamedPart(makeMesh('bascinet_ogival_apex', ogivalApexGeo, matSteel));
    ogivalApex.position.set(0, L.apexY - 0.058 * S, L.apexZ);
    ogivalApex.rotation.x = -0.14;
    animGroup.add(ogivalApex);

    // Brass finial knob at the tip of the ogival apex
    const apexFinialGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0.006 * S],
        [0.018 * S, 0.022 * S],
        [0.026 * S, 0.036 * S],
        [0.014 * S, 0.048 * S],
        [0, 0.054 * S]
    ], 12);
    const apexFinial = makeMesh('bascinet_apex_finial', apexFinialGeo, matBrass);
    apexFinial.position.set(0, L.apexY + 0.054 * S, L.apexZ - 0.014 * S);
    apexFinial.rotation.x = -0.14;
    animGroup.add(apexFinial);

    // Sagittal brass comb ridge running from forehead over the ogival peak down to the nape
    const ridgePts = [
        [0, L.headCenterY + L.headH * 0.28, L.rSkullZ * 0.90],
        [0, L.apexY + 0.015 * S, L.rSkullZ * 0.42],
        [0, L.apexY + 0.056 * S, L.apexZ - 0.008 * S],
        [0, L.apexY - 0.015 * S, -L.rSkullZ * 0.54],
        [0, L.headCenterY + L.headH * 0.06, -L.rSkullZ * 0.98],
        [0, L.rimY + 0.02 * S, -L.rSkullZ * 1.04]
    ];
    const ridgeTrim = markNamedPart(makeMesh(
        'bascinet_sagittal_comb',
        makeTaperedTube(ridgePts, [0.008 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 18, 8, { profile: 'd_trim', aspect: 1.35 }),
        matBrass
    ));
    animGroup.add(ridgeTrim);

    // Forehead heraldic brow medallion + mounted circular heraldry decal
    const browPlate = makeMesh('bascinet_brow_medallion', makeLatheProfile([
        [0, 0],
        [0.036 * S, 0.002 * S],
        [0.038 * S, 0.012 * S],
        [0.031 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 16), matBrass);
    browPlate.position.set(0, L.headCenterY + L.headH * 0.26, L.rSkullZ * 0.91);
    browPlate.rotation.x = Math.PI * 0.36;
    animGroup.add(browPlate);

    mountSurfaceDecal('brow_heraldry_decal', browPlate, matHeraldDecal, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // Subtle recessed brow jewel for night accent
    const browGem = makeMesh('bascinet_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
    browGem.position.set(0, L.headCenterY + L.headH * 0.35, L.rSkullZ * 0.78);
    browGem.scale.set(0.85, 1.2, 0.65);
    animGroup.add(browGem);

    // Rear nape reinforcement plate & decorative brass rosette rivets (back-3/4 visual richness)
    const napeGuard = makeMesh('bascinet_nape_flare_plate', makeRoundedBox(0.22 * S * fitClearance, 0.088 * S, 0.042 * S, 0.014 * S, 2, 2.4, 1.15), matSteel);
    napeGuard.position.set(0, L.rimY + 0.032 * S, -L.rSkullZ * 0.98);
    napeGuard.rotation.x = 0.22;
    animGroup.add(napeGuard);

    for (const [idx, sgn] of [-1, 0, 1].entries()) {
        const rearRivet = makeMesh(`bascinet_nape_rivet_${idx + 1}`, makeLatheProfile([
            [0, 0], [0.011 * S, 0.002 * S], [0.009 * S, 0.010 * S], [0, 0.013 * S]
        ], 8), matBrass);
        rearRivet.position.set(sgn * 0.068 * S, L.rimY + 0.034 * S, -L.rSkullZ * 1.04 - (sgn === 0 ? 0.008 * S : 0));
        rearRivet.rotation.x = -Math.PI * 0.44;
        animGroup.add(rearRivet);
    }

    // Internal dark padded leather liner ring tucked inside the lower rim
    const linerRingPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        linerRingPts.push([Math.sin(a) * L.rSkullX * 0.90, L.rimY + 0.012 * S, Math.cos(a) * L.rSkullZ * 0.90]);
    }
    const linerRing = makeMesh('bascinet_inner_liner_ring', makeTaperedTube(linerRingPts, 0.014 * S, 18, 8, { closed: true }), matLiner);
    animGroup.add(linerRing);

    // Leather vervelle mounting band + 9 iconic brass vervelles circling cheeks & nape
    const vervellePts = [];
    for (let i = 0; i <= 12; i++) {
        const ang = -Math.PI * 0.68 + (i / 12) * Math.PI * 1.36;
        const rX = L.rSkullX * 1.03;
        const rZ = L.rSkullZ * 1.03;
        vervellePts.push([Math.sin(ang) * rX, L.rimY + 0.018 * S + Math.cos(ang) * 0.014 * S, -Math.cos(ang) * rZ]);
    }
    const vervelleBand = markNamedPart(makeMesh(
        'bascinet_vervelle_band',
        makeTaperedTube(vervellePts, 0.012 * S, 16, 8, { profile: 'strap', aspect: 1.4 }),
        matLeather
    ));
    animGroup.add(vervelleBand);

    for (let i = 0; i < 9; i++) {
        const ang = -Math.PI * 0.62 + (i / 8) * Math.PI * 1.24;
        const vx = Math.sin(ang) * L.rSkullX * 1.05;
        const vz = -Math.cos(ang) * L.rSkullZ * 1.05;
        const vy = L.rimY + 0.018 * S + Math.cos(ang) * 0.014 * S;
        const vervelle = makeMesh(`bascinet_vervelle_pin_${i + 1}`, makeRoundedBox(0.015 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.2), matBrass);
        vervelle.position.set(vx, vy, vz);
        vervelle.rotation.y = Math.atan2(vx, vz);
        animGroup.add(vervelle);
    }

    // Side temple hinge mounts & brass trunnion bosses on the skull
    for (const [i, sgn] of [-1, 1].entries()) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const boss = markNamedPart(makeMesh(
            `visor_trunnion_boss_${sideTag}`,
            makeLatheProfile([
                [0, 0],
                [0.026 * S, 0.002 * S],
                [0.028 * S, 0.018 * S],
                [0.020 * S, 0.026 * S],
                [0.014 * S, 0.032 * S],
                [0, 0.034 * S]
            ], 12),
            matBrass
        ));
        boss.position.set(sgn * (L.trunnionX - 0.018 * S), L.trunnionY, L.trunnionZ);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(boss);

        const templeStrap = makeMesh(
            `visor_temple_strap_${sideTag}`,
            makeRoundedBox(0.016 * S, 0.034 * S, 0.064 * S, 0.006 * S, 2, 2.3),
            matBrass
        );
        templeStrap.position.set(sgn * (L.trunnionX - 0.006 * S), L.trunnionY, L.trunnionZ - 0.026 * S + i * 0.0001);
        animGroup.add(templeStrap);
    }

    // 2. Articulated Hinged Houndskull Visor (Zeroed visor_pivot + openAmount in makeOffsetGroup)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'visor_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-L.openRad, 0, 0] });

    // Conformal visor base shell aligned via pivotOrigin relative to head center
    const visorPivotRelHead = [0, L.trunnionY - L.headCenterY, L.trunnionZ];
    const visorBaseGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.018 * S,
        domeBulge: 0.026 * S,
        keelRidge: 0.024 * S,
        browStep: 0.014 * S,
        pivotOrigin: visorPivotRelHead
    });
    const visorBase = markNamedPart(makeMesh('houndskull_visor_base', visorBaseGeo, matSteel));
    visorOffset.add(visorBase);

    // Visor hinge arms bridging the visor cheeks back to the temple trunnion bosses
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const armPts = [
            [sgn * (L.trunnionX - 0.004 * S), 0, 0],
            [sgn * (L.rSkullX * 1.02), -0.012 * S, L.rSkullZ * 0.56],
            [sgn * (L.rSkullX * 0.78), -0.022 * S, L.rSkullZ * 0.88]
        ];
        const hingeArm = makeMesh(
            `visor_hinge_arm_${sideTag}`,
            makeTaperedTube(armPts, [0.016 * S, 0.018 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 1.55 }),
            matBrass
        );
        visorOffset.add(hingeArm);
    }

    // Iconic Elongated Houndskull ("Pig-Faced") Conical Snout via multi-station loft
    const snoutProfile = (w, hTop, hBot) => [
        [0, hTop],
        [w * 0.62, hTop * 0.58],
        [w, -hBot * 0.12],
        [w * 0.56, -hBot * 0.82],
        [0, -hBot],
        [-w * 0.56, -hBot * 0.82],
        [-w, -hBot * 0.12],
        [-w * 0.62, hTop * 0.58]
    ];
    const snoutRootZ = L.snoutBaseZ - L.trunnionZ - 0.036 * S;
    const snoutMidZ = snoutRootZ + L.snoutLen * 0.48;
    const snoutTipZ = snoutRootZ + L.snoutLen;
    const snoutY = -0.032 * S;

    const snoutGeo = bakeConvexEdgeHighlight(makeLoftSurface([
        [0, snoutY + 0.008 * S, snoutRootZ],
        [0, snoutY + 0.002 * S, snoutRootZ + L.snoutLen * 0.24],
        [0, snoutY - 0.006 * S, snoutMidZ],
        [0, snoutY - 0.014 * S, snoutRootZ + L.snoutLen * 0.80],
        [0, snoutY - 0.018 * S, snoutTipZ]
    ], [
        { t: 0.0, profile: snoutProfile(0.145 * S * fitClearance, 0.088 * S, 0.095 * S), scale: 1.0 },
        { t: 0.28, profile: snoutProfile(0.118 * S * fitClearance, 0.074 * S, 0.078 * S), scale: 1.0 },
        { t: 0.55, profile: snoutProfile(0.082 * S * fitClearance, 0.056 * S, 0.058 * S), scale: 1.0 },
        { t: 0.84, profile: snoutProfile(0.042 * S, 0.034 * S, 0.034 * S), scale: 1.0 },
        { t: 1.0, profile: snoutProfile(0.016 * S, 0.014 * S, 0.014 * S), scale: 1.0 }
    ], {
        tubularSeg: 14,
        radialSeg: 16,
        normalHint: [1, 0, 0],
        binormalHint: [0, 1, 0],
        smoothCapNormals: false
    }), 0.14);
    const houndSnout = markNamedPart(makeMesh('houndskull_visor_snout', snoutGeo, matSteel));
    visorOffset.add(houndSnout);

    // Brass medial keel trim strip running along the sharp prow ridge of the houndskull snout
    const keelPts = [
        [0, snoutY + 0.092 * S, snoutRootZ + 0.012 * S],
        [0, snoutY + 0.052 * S, snoutMidZ],
        [0, snoutY - 0.006 * S, snoutTipZ + 0.006 * S],
        [0, snoutY - 0.038 * S, snoutTipZ - 0.016 * S],
        [0, snoutY - 0.092 * S, snoutRootZ + 0.022 * S]
    ];
    const snoutKeel = makeMesh(
        'houndskull_snout_keel_trim',
        makeTaperedTube(keelPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'd_trim', aspect: 1.3 }),
        matBrass
    );
    visorOffset.add(snoutKeel);

    // Twin flanged ocularia (eye-slit cowls), recessed dark eye-slit channels, & subtle night-only inner glow
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const eyeX = sgn * 0.062 * S * fitClearance;
        const eyeY = 0.028 * S;
        const eyeZ = snoutRootZ + 0.058 * S;

        const eyeHood = makeMesh(
            `visor_ocularium_hood_${sideTag}`,
            makeRoundedBox(0.088 * S, 0.030 * S, 0.042 * S, 0.008 * S, 2, 2.3),
            matSteel
        );
        eyeHood.position.set(eyeX, eyeY + 0.014 * S, eyeZ);
        eyeHood.rotation.set(0.18, sgn * 0.34, -sgn * 0.12);
        visorOffset.add(eyeHood);

        const eyeTrim = makeMesh(
            `visor_ocularium_trim_${sideTag}`,
            makeRoundedBox(0.092 * S, 0.012 * S, 0.046 * S, 0.004 * S, 2, 2.2),
            matBrass
        );
        eyeTrim.position.set(eyeX, eyeY + 0.025 * S, eyeZ + 0.003 * S);
        eyeTrim.rotation.set(0.18, sgn * 0.34, -sgn * 0.12);
        visorOffset.add(eyeTrim);

        const eyeSlit = makeMesh(
            `visor_eye_slit_${sideTag}`,
            makeRoundedBox(0.074 * S, 0.013 * S, 0.028 * S, 0.004 * S, 2, 2.1),
            matLiner
        );
        eyeSlit.position.set(eyeX, eyeY - 0.003 * S, eyeZ - 0.004 * S);
        eyeSlit.rotation.set(0.12, sgn * 0.34, -sgn * 0.12);
        visorOffset.add(eyeSlit);

        const eyeGlow = makeMesh(
            `visor_eye_ember_${sideTag}`,
            makeRoundedBox(0.056 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.0),
            matGlow,
            false
        );
        eyeGlow.position.set(eyeX, eyeY - 0.003 * S, eyeZ + 0.005 * S);
        eyeGlow.rotation.set(0.12, sgn * 0.34, -sgn * 0.12);
        visorOffset.add(eyeGlow);
    }

    // Historical Asymmetry: Right-cheek (-X) ventilation breather cluster + Left-cheek (+X) locking latch
    const ventOffsets = [
        [-0.068, -0.024, 0.062],
        [-0.052, -0.036, 0.088],
        [-0.076, -0.048, 0.054],
        [-0.058, -0.056, 0.080],
        [-0.040, -0.044, 0.112],
        [-0.046, -0.062, 0.104]
    ];
    for (const [idx, v] of ventOffsets.entries()) {
        const breather = makeMesh(
            `visor_breather_vent_${idx + 1}`,
            makeLatheProfile([
                [0, 0], [0.0085 * S, 0.001 * S], [0.0075 * S, 0.008 * S], [0, 0.009 * S]
            ], 8),
            idx % 2 === 0 ? matLiner : matBrass
        );
        breather.position.set(v[0] * S * fitClearance, snoutY + v[1] * S, snoutRootZ + v[2] * S);
        breather.rotation.set(0.15, -0.62, Math.PI * 0.5);
        visorOffset.add(breather);
    }

    const cheekLatch = makeMesh('visor_cheek_lock_pin', makeRoundedBox(0.022 * S, 0.032 * S, 0.028 * S, 0.006 * S, 2, 2.3), matBrass);
    cheekLatch.position.set(0.098 * S * fitClearance, snoutY - 0.044 * S, snoutRootZ + 0.032 * S);
    cheekLatch.rotation.y = 0.45;
    visorOffset.add(cheekLatch);

    // 3. Optional Chainmail Aventail Skirt & Gorget Clasp (structure knob: hasAventail)
    if (L.hasAventail) {
        const aventailH = 0.155 * S;
        const rAvTop = L.rSkullX * 1.01;
        const rAvBot = Math.max(L.rSkullX * 1.38, (clr.collarHalfW || 0.24 * S) * 1.15);
        const avWall = 0.018 * S;
        const aventailGeo = makeLatheProfile([
            [rAvTop - avWall, 0.015 * S],
            [rAvTop, 0.015 * S],
            [rAvTop * 1.08, -aventailH * 0.30],
            [rAvBot * 0.92, -aventailH * 0.70],
            [rAvBot, -aventailH],
            [rAvBot - avWall * 1.1, -aventailH - 0.006 * S],
            [rAvBot * 0.90 - avWall, -aventailH * 0.68],
            [rAvTop * 1.06 - avWall, -aventailH * 0.28],
            [rAvTop - avWall, 0.015 * S]
        ], 20, [1.0, 1.0, 1.06]);
        const aventailCurtain = markNamedPart(makeMesh('bascinet_aventail_curtain', aventailGeo, matMail));
        aventailCurtain.position.set(0, L.rimY + 0.012 * S, -0.006 * S);
        animGroup.add(aventailCurtain);

        // Decorative brass scalloped lower hem band on the aventail
        const hemPts = [];
        for (let i = 0; i <= 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const waveY = Math.sin(a * 8) * 0.006 * S;
            hemPts.push([
                Math.sin(a) * rAvBot * 1.005,
                L.rimY + 0.012 * S - aventailH + waveY,
                -0.006 * S + Math.cos(a) * rAvBot * 1.065
            ]);
        }
        const aventailHem = makeMesh('bascinet_aventail_brass_hem', makeTaperedTube(hemPts, 0.009 * S, 24, 8, { closed: true }), matBrass);
        animGroup.add(aventailHem);

        // Front throat gorget clasp plate
        const gorgetClasp = makeMesh('bascinet_gorget_clasp', makeRoundedBox(0.068 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.3), matBrass);
        gorgetClasp.position.set(0, L.rimY - 0.048 * S, rAvTop * 1.10);
        gorgetClasp.rotation.x = -0.32;
        animGroup.add(gorgetClasp);
    }

    // 4. Optional Articulated 3-Bone Skinned Tournament Crest Plume (structure knob: hasCrestPlume)
    if (L.hasCrestPlume) {
        const plumeSocketGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0.006 * S],
            [0.018 * S, 0.024 * S],
            [0.028 * S, 0.046 * S],
            [0.022 * S, 0.052 * S],
            [0, 0.044 * S]
        ], 12);
        const plumeSocket = markNamedPart(makeMesh('bascinet_plume_socket', plumeSocketGeo, matBrass));
        plumeSocket.position.set(0, L.apexY + 0.036 * S, L.apexZ - 0.010 * S);
        plumeSocket.rotation.x = -0.32;
        animGroup.add(plumeSocket);

        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.apexY + 0.068 * S, L.apexZ - 0.020 * S], {
            role: 'plume_base',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-25, 30], z: [-25, 25] }
        }));

        const plumePts = [
            [0, -0.012 * S, 0.004 * S],
            [0, 0.068 * S, -0.032 * S],
            [0, 0.112 * S, -0.118 * S],
            [0, 0.072 * S, -0.224 * S],
            [0, -0.026 * S, -0.305 * S],
            [0, -0.148 * S, -0.348 * S]
        ];
        const plumeRadii = [0.016 * S, 0.034 * S, 0.044 * S, 0.038 * S, 0.024 * S, 0.008 * S];
        const plumeRig = makeSkinnedTube('bascinet_crest_plume', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 10,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });
        for (const [bIdx, b] of plumeRig.bones.entries()) {
            registerJoint(b, {
                role: 'plume_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-18 - bIdx * 4, 22 + bIdx * 4], z: [-20 - bIdx * 4, 20 + bIdx * 4] }
            });
        }

        // Brass retaining collar around the plume root
        const plumeCollar = makeMesh('bascinet_plume_collar', makeLatheProfile([
            [0, 0], [0.026 * S, 0.003 * S], [0.026 * S, 0.018 * S], [0, 0.020 * S]
        ], 12), matBrass);
        plumeCollar.position.set(0, -0.004 * S, 0);
        plumeCollar.rotation.x = -0.32;
        crestPlumePivot.add(plumeCollar);
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('crest_mount', animGroup, [0, L.apexY + 0.068 * S, L.apexZ - 0.020 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_helm_skull',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.03 * S, -0.01 * S],
        radius: Math.max(L.rSkullX, L.rSkullZ) * 1.06,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_visor_snout',
        type: 'box',
        parentNode: visorOffset,
        center: [0, snoutY, snoutRootZ + L.snoutLen * 0.48],
        halfExtents: [0.135 * S * fitClearance, 0.095 * S, L.snoutLen * 0.56],
        layer: 'equipment'
    });
    if (L.hasAventail) {
        addCollider({
            name: 'col_aventail_skirt',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.rimY - 0.068 * S, -0.006 * S],
            halfExtents: [L.rSkullX * 1.32, 0.085 * S, L.rSkullZ * 1.38],
            layer: 'equipment'
        });
    }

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