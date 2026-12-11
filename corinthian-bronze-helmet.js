// Asset: corinthian_bronze_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
export const meta = {
    id: 'corinthian_bronze_helmet',
    name: 'Corinthian Bronze Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'plumed_crest'],
    sceneTags: ['helmet', 'wearable', 'greco_roman', 'bronze', 'hoplite', 'armor'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spartan_bronze', options: ['spartan_bronze', 'athenian_gold', 'aged_verdigris'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        hasCrestPlume: { type: 'boolean', group: 'structure', default: true },
        hasLaurelCrown: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spartan Hoplite',
            values: { colorway: 'spartan_bronze', fitClearance: 1.0, hasCrestPlume: true, hasLaurelCrown: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Bronze',
            values: { colorway: 'spartan_bronze', fitClearance: 0.95, hasCrestPlume: false, hasLaurelCrown: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Athenian Strategos',
            values: { colorway: 'athenian_gold', fitClearance: 1.15, hasCrestPlume: true, hasLaurelCrown: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Reliquary',
            values: { colorway: 'aged_verdigris', fitClearance: 1.05, hasCrestPlume: true, hasLaurelCrown: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Laurel Crestless',
            values: { colorway: 'athenian_gold', fitClearance: 1.0, hasCrestPlume: false, hasLaurelCrown: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hoplite_aspis_shield', 'dory_bronze_spear', 'spartan_crimson_cape', 'greco_roman_marble_column'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeFaceted, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spartan_bronze', 'athenian_gold', 'aged_verdigris'], 'spartan_bronze');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
    const hasLaurelCrown = options.hasLaurelCrown !== undefined ? Boolean(options.hasLaurelCrown) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasCrestPlume, hasLaurelCrown, openAmount, nightMode, scale: S });

    const PALETTES = {
        spartan_bronze: { bronze: '#C48A47', gold: '#E2B659', dark: '#543D29', leather: '#5A3A22', plume: '#B82934', core: '#FF9E2C' },
        athenian_gold: { bronze: '#D6AA50', gold: '#F2D27A', dark: '#5E492D', leather: '#4B3220', plume: '#F4EDE1', core: '#00E5FF' },
        aged_verdigris: { bronze: '#6D8E7E', gold: '#C49A52', dark: '#344740', leather: '#47362A', plume: '#2B629E', core: '#4CE6A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.spartan_bronze;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headCenterY: -0.42 * S * 0.48,
        innerRx: Math.max(0.19 * S * fitClearance, (clr.innerRx || 0.21) * S),
        innerRz: Math.max(0.19 * S * fitClearance, (clr.innerRz || 0.21) * S),
        shellExpand: 1.09 * fitClearance,
        crownExpand: 1.13 * fitClearance,
        sideExpand: 1.10 * fitClearance,
        backExpand: 1.11 * fitClearance,
        wallThick: 0.015 * S,
        visorRelY: 0.42 * S * 0.06,
        visorRelZ: 0.42 * S * 0.02,
        rTempleBoss: 0.022 * S,
        rRivet: 0.0085 * S,
        crestRise: 0.145 * S,
        crestWidth: 0.036 * S,
        plumeTailLen: 0.28 * S
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 24,
        faceBotElevDeg: -38,
        chinGuard: false,
        browPeak: 0.024 * S,
        browOverhang: 0.022 * S,
        crownRidge: 0.018 * S,
        napeDropDeg: 28,
        napeFlare: 0.028 * S,
        cheekDropDeg: 18,
        rimBevel: 0.005 * S
    };

    const matBronze = makeMat('mat_helm_bronze', 'primary_surface', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matGold = makeMat('mat_helm_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDark = makeMat('mat_helm_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
    });
    const matLeather = makeMat('mat_helm_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_helm_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.14,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBrowDecal = makeCanvasDecal('mat_brow_meander_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF0B8';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(w * 0.04, h * 0.14, w * 0.92, h * 0.72);
        const cells = 7;
        const cw = (w * 0.84) / cells;
        const x0 = w * 0.08;
        const yTop = h * 0.28;
        const yMid = h * 0.50;
        const yBot = h * 0.72;
        ctx.beginPath();
        for (let i = 0; i < cells; i++) {
            const x = x0 + i * cw;
            ctx.moveTo(x, yBot);
            ctx.lineTo(x, yTop);
            ctx.lineTo(x + cw * 0.76, yTop);
            ctx.lineTo(x + cw * 0.76, yMid);
            ctx.lineTo(x + cw * 0.36, yMid);
            ctx.lineTo(x + cw * 0.36, yBot);
            ctx.lineTo(x + cw, yBot);
        }
        ctx.stroke();
    }, {
        width: 256, height: 96, roughness: 0.26, metalness: 0.52,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spartan_bronze;
        if (matByName.mat_helm_bronze) matByName.mat_helm_bronze.color.set(p.bronze);
        if (matByName.mat_helm_gold) matByName.mat_helm_gold.color.set(p.gold);
        if (matByName.mat_helm_dark) matByName.mat_helm_dark.color.set(p.dark);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_core) {
            matByName.mat_helm_core.color.set(p.core);
            setDayEmissive(matByName.mat_helm_core, p.core, 0.18);
            setNightEmissive(matByName.mat_helm_core, p.core, 1.45);
        }
        if (matByName.mat_brow_meander_decal) {
            setDayEmissive(matByName.mat_brow_meander_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_brow_meander_decal, p.core, 0.65);
        }
    });

    const headPt = (azDeg, elDeg, extraOffset = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, (L.shellExpand - 1.0) * L.headH * 0.52 + extraOffset);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };
    const visorPt = (azDeg, elDeg, extraOffset = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, (L.shellExpand - 1.0) * L.headH * 0.52 + extraOffset);
        return [p[0], p[1] - L.visorRelY, p[2] - L.visorRelZ];
    };

    // Primary forged bronze Corinthian cranium & flared nape shell
    const mainShell = markNamedPart(makeMesh('helmet_main_shell', makeHelmetShell(L.headH, helmCfg), matBronze));
    mainShell.position.set(0, L.headCenterY, 0);
    animGroup.add(mainShell);

    // Recessed dark leather inner crown liner (visible from below or when visor flips up)
    const innerPad = makeMesh('helmet_inner_liner', makeSmoothBlob(L.headH * 0.34, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.02, scaleY: 0.56, scaleZ: 1.02 }), matLeather);
    innerPad.position.set(0, L.headCenterY + L.headH * 0.22, -0.008 * S);
    animGroup.add(innerPad);

    // Raised medial crown ridge sweeping front-to-back
    const crownRidgePts = [];
    for (let i = 0; i <= 10; i++) {
        const el = 30 + (i / 10) * 60;
        crownRidgePts.push(headPt(0, el, 0.012 * S));
    }
    for (let i = 1; i <= 8; i++) {
        const el = 90 - (i / 8) * 78;
        crownRidgePts.push(headPt(180, el, 0.012 * S));
    }
    animGroup.add(markNamedPart(makeMesh('helmet_crown_ridge', makeTaperedTube(crownRidgePts, [0.009 * S, 0.015 * S, 0.012 * S], 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matGold)));

    // Forehead bronze diadem reinforcing band
    const browBandPts = [];
    for (let i = 0; i <= 10; i++) {
        const az = -54 + (i / 10) * 108;
        browBandPts.push(headPt(az, 27, 0.011 * S));
    }
    animGroup.add(makeMesh('helmet_brow_diadem_band', makeTaperedTube(browBandPts, [0.008 * S, 0.013 * S, 0.008 * S], 14, 8), matGold));

    // Flared rear nape rolled rim (back-3/4 silhouette detail)
    const napeRimPts = [];
    for (let i = 0; i <= 12; i++) {
        const az = 112 + (i / 12) * 136;
        napeRimPts.push(headPt(az, -32, 0.018 * S));
    }
    animGroup.add(markNamedPart(makeMesh('helmet_nape_flare_rim', makeTaperedTube(napeRimPts, [0.008 * S, 0.013 * S, 0.008 * S], 16, 8), matDark)));

    // Rear nape bronze suspension stud & ring clasp (back-3/4 focal detail)
    const backAnchor = headPt(180, -18, 0.014 * S);
    const backStudGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.020 * S, 0.008 * S], [0.014 * S, 0.016 * S], [0, 0.018 * S]], 12);
    const backStud = makeMesh('helmet_back_ring_clasp', backStudGeo, matGold);
    backStud.position.set(backAnchor[0], backAnchor[1], backAnchor[2]);
    backStud.rotation.x = -Math.PI * 0.5;
    animGroup.add(backStud);

    // Temple hinge bosses, decorative ear volutes & tucked leather chinstraps (L/R)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const tPt = headPt(sgn * 86, 8, 0.008 * S);
        const bossGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rTempleBoss, -0.012 * S], [L.rTempleBoss * 1.06, 0.006 * S],
            [L.rTempleBoss * 0.72, 0.015 * S], [0, 0.016 * S]
        ], 12);
        const boss = markNamedPart(makeMesh(`helmet_temple_hinge_${tag}`, bossGeo, matGold));
        boss.position.set(tPt[0], tPt[1], tPt[2]);
        boss.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(boss);

        const scrollPts = [
            headPt(sgn * 94, 4, 0.012 * S),
            headPt(sgn * 104, -10, 0.013 * S),
            headPt(sgn * 96, -24, 0.014 * S),
            headPt(sgn * 82, -26, 0.012 * S)
        ];
        animGroup.add(makeMesh(`helmet_ear_scroll_${tag}`, makeTaperedTube(scrollPts, [0.009 * S, 0.007 * S, 0.005 * S], 10, 6), matDark));

        const strapPts = [
            headPt(sgn * 68, -28, -0.006 * S),
            headPt(sgn * 56, -42, -0.004 * S),
            headPt(sgn * 38, -50, 0.002 * S)
        ];
        animGroup.add(makeMesh(`helmet_chinstrap_${tag}`, makeTaperedTube(strapPts, [0.008 * S, 0.007 * S], 8, 6, { profile: 'strap', aspect: 0.45 }), matLeather));
    }

    // Articulated Visor & Corinthian Nasal/Cheek Faceguard (Zeroed Rest Pose + openAmount sink)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.headCenterY + L.visorRelY, L.visorRelZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: 0
    }));
    const visorHost = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAmount * (72 * Math.PI / 180), 0, 0] });

    const visorShell = markNamedPart(makeMesh('visor_faceguard_shell', makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.012 * S,
        noseNotch: 0.20,
        pivotOrigin: [0, L.visorRelY, L.visorRelZ]
    }), matBronze));
    visorHost.add(visorShell);

    // Sculpted central Corinthian nasal guard bar
    const nasalTop = visorPt(0, 18, 0.016 * S);
    const nasalBot = visorPt(0, -24, 0.018 * S);
    const nasalLen = Math.hypot(nasalTop[1] - nasalBot[1], nasalTop[2] - nasalBot[2]);
    const nasalShape = [
        [-0.016 * S, nasalLen * 0.5], [0.016 * S, nasalLen * 0.5],
        [0.012 * S, -nasalLen * 0.34], [0, -nasalLen * 0.52], [-0.012 * S, -nasalLen * 0.34]
    ];
    const nasalBar = markNamedPart(makeMesh('visor_nasal_guard', makeBeveledExtrude(nasalShape, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matGold));
    nasalBar.position.set(0, (nasalTop[1] + nasalBot[1]) * 0.5, (nasalTop[2] + nasalBot[2]) * 0.5 + 0.002 * S);
    nasalBar.rotation.x = -0.10;
    visorHost.add(nasalBar);

    // Embossed Greek brow arches, gilded cheek edge trims & chunky rivets (L/R)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const browPts = [
            visorPt(sgn * 6, 16, 0.014 * S),
            visorPt(sgn * 22, 20, 0.016 * S),
            visorPt(sgn * 38, 17, 0.014 * S),
            visorPt(sgn * 48, 10, 0.012 * S)
        ];
        visorHost.add(makeMesh(`visor_brow_arch_${tag}`, makeTaperedTube(browPts, [0.009 * S, 0.011 * S, 0.007 * S], 10, 6), matGold));

        const cheekPts = [
            visorPt(sgn * 46, -4, 0.013 * S),
            visorPt(sgn * 40, -22, 0.014 * S),
            visorPt(sgn * 24, -34, 0.013 * S),
            visorPt(sgn * 14, -30, 0.012 * S)
        ];
        visorHost.add(makeMesh(`visor_cheek_trim_${tag}`, makeTaperedTube(cheekPts, [0.008 * S, 0.009 * S, 0.006 * S], 10, 6), matGold));

        for (const [rIdx, rCfg] of [[42, -12], [32, -26]].entries()) {
            const rp = visorPt(sgn * rCfg[0], rCfg[1], 0.014 * S);
            const rivet = makeMesh(`visor_cheek_rivet_${tag}${rIdx + 1}`, makeSmoothBlob(L.rRivet, { wSeg: 8, hSeg: 6, amp: 0.01 }), matGold);
            rivet.position.set(rp[0], rp[1], rp[2]);
            visorHost.add(rivet);
        }
    }

    // Brow meander engraved bronze plaque + 256px Greek key decal
    const browPlaquePos = visorPt(0, 22, 0.013 * S);
    const browPlaque = makeMesh('visor_brow_plaque', makeRoundedBox(0.118 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.3), matDark);
    browPlaque.position.set(browPlaquePos[0], browPlaquePos[1], browPlaquePos[2]);
    browPlaque.rotation.x = -0.26;
    visorHost.add(browPlaque);
    mountSurfaceDecal('visor_brow_meander_decal', browPlaque, matBrowDecal, [0.106 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: visorHost
    });

    // Optional Structural Feature 1: Iconic Bronze Lophos Crest & Skinned Horsehair Plume
    if (hasCrestPlume) {
        const crownApex = headPt(0, 88, 0.004 * S);
        const crestBase = markNamedPart(makeMesh('crest_mount_base', makeRoundedBox(0.044 * S, 0.030 * S, 0.145 * S, 0.008 * S, 2, 2.4), matGold));
        crestBase.position.set(0, crownApex[1] + 0.006 * S, crownApex[2] - 0.006 * S);
        animGroup.add(crestBase);

        const forkStem = makeMesh('crest_fork_stem', makeRoundedBox(0.026 * S, 0.068 * S, 0.072 * S, 0.006 * S, 2, 2.3, 1.35), matGold);
        forkStem.position.set(0, crownApex[1] + 0.042 * S, crownApex[2] - 0.008 * S);
        animGroup.add(forkStem);

        const archPts = [];
        const archStations = [];
        const fanPts = [];
        const fanStations = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const ang = -0.58 + u * 2.42;
            const rArch = L.headH * 0.56 + L.crestRise * (0.48 + 0.18 * Math.sin(u * Math.PI));
            const rFan = rArch + 0.056 * S * (0.72 + 0.35 * Math.sin(u * Math.PI));
            const ay = L.headCenterY + Math.cos(ang) * rArch;
            const az = -Math.sin(ang) * rArch;
            archPts.push([0, ay, az]);
            archStations.push({ t: u, profile: 'rect', scaleX: L.crestWidth * (0.72 + 0.32 * Math.sin(u * Math.PI)), scaleY: 0.028 * S });

            const fy = L.headCenterY + Math.cos(ang) * rFan;
            const fz = -Math.sin(ang) * rFan;
            fanPts.push([0, fy, fz]);
            fanStations.push({
                t: u,
                profile: 'd_trim',
                scaleX: L.crestWidth * (0.95 + 0.65 * Math.sin(u * Math.PI)),
                scaleY: 0.064 * S * (0.62 + 0.52 * Math.sin(u * Math.PI))
            });
        }
        animGroup.add(markNamedPart(makeMesh('crest_arch_box', makeLoftSurface(archPts, archStations, { tubularSeg: 18, radialSeg: 8, normalHint: [1, 0, 0] }), matGold)));
        animGroup.add(markNamedPart(makeMesh('crest_plume_fan', makeLoftSurface(fanPts, fanStations, { tubularSeg: 20, radialSeg: 10, normalHint: [1, 0, 0] }), matPlume)));

        const tailRoot = fanPts[fanPts.length - 1];
        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, tailRoot[1], tailRoot[2] + 0.012 * S], {
            role: 'plume_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] }
        }));

        const tailPts = [
            [0, 0, 0],
            [0, -L.plumeTailLen * 0.34, -0.058 * S],
            [0, -L.plumeTailLen * 0.70, -0.088 * S],
            [0, -L.plumeTailLen, -0.072 * S]
        ];
        makeSkinnedTube('crest_plume_tail', tailPts, [0.030 * S, 0.036 * S, 0.026 * S, 0.011 * S], matPlume, {
            boneCount: 3, bonePrefix: 'plume', parent: crestPlumePivot, pinRoot: true,
            profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0], tubularSeg: 14, radialSeg: 8
        });

        const claspGeo = makeLatheProfile([[0.016 * S, -0.014 * S], [0.034 * S, -0.012 * S], [0.036 * S, 0.012 * S], [0.016 * S, 0.014 * S]], 12);
        const tailClasp = makeMesh('crest_tail_clasp', claspGeo, matGold);
        tailClasp.rotation.x = 0.55;
        crestPlumePivot.add(tailClasp);

        addCollider({
            name: 'col_helm_crest', type: 'box', parentNode: animGroup,
            center: [0, crownApex[1] + 0.085 * S, -0.03 * S],
            halfExtents: [0.045 * S, 0.105 * S, 0.20 * S], layer: 'equipment'
        });
    }

    // Optional Structural Feature 2: Gilded Victory Laurel Wreath & Glowing Brow Medallion
    if (hasLaurelCrown) {
        const medPos = headPt(0, 32, 0.016 * S);
        const medBezel = markNamedPart(makeMesh('brow_medallion_bezel', makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.012 * S]
        ], 12), matGold));
        medBezel.position.set(medPos[0], medPos[1], medPos[2]);
        medBezel.rotation.x = Math.PI * 0.36;
        animGroup.add(medBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [medPos[0], medPos[1] + 0.004 * S, medPos[2] + 0.012 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemMesh = makeMesh('brow_medallion_gem', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matCore, false);
        gemMesh.scale.set(0.85, 1.15, 0.55);
        corePivot.add(gemMesh);

        for (const [idx, sgn] of [1, -1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const stemPts = [];
            for (let i = 0; i <= 8; i++) {
                const u = i / 8;
                const az = sgn * (10 + u * 96);
                const el = 31 - u * 16;
                stemPts.push(headPt(az, el, 0.015 * S));
            }
            animGroup.add(makeMesh(`laurel_band_${tag}`, makeTaperedTube(stemPts, [0.006 * S, 0.005 * S, 0.004 * S], 12, 6), matGold));

            for (let k = 0; k < 4; k++) {
                const az = sgn * (22 + k * 22);
                const el = 29 - k * 3.8;
                const lp = headPt(az, el, 0.019 * S);
                const leaf = makeMesh(`laurel_leaf_${tag}_${k + 1}`, makeRoundedBox(0.014 * S, 0.028 * S, 0.006 * S, 0.003 * S, 2, 2.5, 0.65), matGold);
                leaf.position.set(lp[0], lp[1], lp[2]);
                leaf.rotation.set(-0.22, sgn * (az * Math.PI / 180) * 0.65, -sgn * (0.48 + k * 0.08));
                animGroup.add(leaf);
            }
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'helmet', hairOcclusion: 'hide_hair' });
    addCollider({
        name: 'col_helm_dome', type: 'sphere', parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.01 * S],
        radius: Math.max(L.innerRx, L.innerRz) * 1.12, layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor', type: 'box', parentNode: visorPivot,
        center: [0, -0.02 * S, L.innerRz * 0.72],
        halfExtents: [L.innerRx * 0.78, 0.11 * S, 0.075 * S], layer: 'equipment'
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