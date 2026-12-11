// Asset: satanic_horned_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Dark-fantasy horned battle helm with hinged tactical visor, asymmetric battle-notched horns, and optional crown spikes/plume.

export const meta = {
    id: 'satanic_horned_helm',
    name: 'Satanic Horned Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'flip_visor', 'horned_crest'],
    sceneTags: ['helmet', 'wearable', 'dark_fantasy', 'demon', 'horned', 'armor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_hellfire', options: ['obsidian_hellfire', 'blood_iron', 'gilded_abyss'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        hornSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasCrownSpikes: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Hellfire',
            values: { colorway: 'obsidian_hellfire', fitClearance: 1.0, hornSpan: 1.0, hasCrownSpikes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Blood Iron Scout',
            values: { colorway: 'blood_iron', fitClearance: 0.95, hornSpan: 0.75, hasCrownSpikes: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Gilded Abyss Lord',
            values: { colorway: 'gilded_abyss', fitClearance: 1.1, hornSpan: 1.35, hasCrownSpikes: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Visor Raised',
            values: { colorway: 'obsidian_hellfire', fitClearance: 1.05, hornSpan: 1.15, hasCrownSpikes: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Sleek Horned Visor',
            values: { colorway: 'blood_iron', fitClearance: 1.0, hornSpan: 1.25, hasCrownSpikes: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['obsidian_demon_wings', 'abyssal_greatblade', 'hellforge_war_pauldron', 'brimstone_cape_clasp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, registerJoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_hellfire', 'blood_iron', 'gilded_abyss'], 'obsidian_hellfire');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const hornSpan = clamp(options.hornSpan, 0.75, 1.35, 1.0);
    const hasCrownSpikes = options.hasCrownSpikes !== undefined ? Boolean(options.hasCrownSpikes) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.15, 1.0);

    setAppliedOptions({ colorway, fitClearance, hornSpan, hasCrownSpikes, openAmount, nightMode, scale: S });

    const PALETTES = {
        obsidian_hellfire: {
            armor: '#2E333B',
            visor: '#3A414A',
            trim: '#C98A3C',
            horn: '#3D3532',
            leather: '#4B2E22',
            plume: '#A82634',
            emissive: '#FF5A1F'
        },
        blood_iron: {
            armor: '#4A2429',
            visor: '#2E333B',
            trim: '#B8C4D0',
            horn: '#C9BCA6',
            leather: '#3B2820',
            plume: '#2B2D34',
            emissive: '#FF3B6B'
        },
        gilded_abyss: {
            armor: '#252B36',
            visor: '#1E232C',
            trim: '#D4A24C',
            horn: '#E0D2B8',
            leather: '#5A3A22',
            plume: '#8A2438',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_hellfire;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const expandBase = Math.max(1.12, 1.12 * fitClearance);
    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        innerRx: clr.innerRx || headH * 0.46,
        innerRz: clr.innerRz || headH * 0.48,
        expandBase,
        wallThick: 0.022 * S,
        visorPivotRelY: 0.02 * headH,
        visorPivotRelZ: -0.04 * headH,
        templeX: (clr.innerRx || headH * 0.46) * 1.07 + 0.014 * S,
        rTrunnion: 0.032 * S,
        rHornBase: 0.044 * S,
        rMedallion: 0.036 * S,
        rRivet: 0.009 * S,
        hornSpan,
        hasCrownSpikes
    });

    const matArmor = makeMat('mat_helm_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matVisor = makeMat('mat_helm_visor', 'primary_surface', {
        color: pal.visor,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matHorn = makeMat('mat_helm_horn', 'organic_skin', {
        color: pal.horn,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matEmissive = makeMat('mat_helm_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_helm_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181A20';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.emissive;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const a0 = -Math.PI * 0.5 + (i * 2 * Math.PI) / 5 + Math.PI;
            const a1 = -Math.PI * 0.5 + (((i + 2) % 5) * 2 * Math.PI) / 5 + Math.PI;
            const x0 = cx + Math.cos(a0) * rad * 0.72;
            const y0 = cy + Math.sin(a0) * rad * 0.72;
            const x1 = cx + Math.cos(a1) * rad * 0.72;
            const y1 = cy + Math.sin(a1) * rad * 0.72;
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
        }
        ctx.stroke();

        ctx.fillStyle = pal.emissive;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.25,
        metalness: 0.35,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.1 : 0.2,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.2,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_hellfire;
        if (matByName.mat_helm_armor) matByName.mat_helm_armor.color.set(p.armor);
        if (matByName.mat_helm_visor) matByName.mat_helm_visor.color.set(p.visor);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_horn) matByName.mat_helm_horn.color.set(p.horn);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_emissive) {
            matByName.mat_helm_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_helm_emissive, p.emissive, 0.35);
            setNightEmissive(matByName.mat_helm_emissive, p.emissive, 1.55);
        }
        if (matByName.mat_helm_sigil) {
            setDayEmissive(matByName.mat_helm_sigil, p.emissive, 0.2);
            setNightEmissive(matByName.mat_helm_sigil, p.emissive, 1.1);
        }
    });

    // 1. Primary Helmet Shell (watertight double-walled combat helm)
    const helmCfg = {
        style: 'combat_helm',
        expand: L.expandBase,
        crownExpand: L.expandBase * 1.04,
        sideExpand: L.expandBase * 1.03,
        backExpand: L.expandBase * 1.06,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 28,
        faceBotElevDeg: -36,
        aperturePower: 2.4,
        chinGuard: true,
        browPeak: 0.026 * S,
        browOverhang: 0.028 * S,
        crownRidge: 0.020 * S,
        napeDropDeg: 22,
        napeFlare: 0.026 * S,
        cheekDropDeg: 18,
        rimBevel: 0.008 * S
    };

    const helmShell = markNamedPart(makeMesh('helm_shell', makeHelmetShell(L.headH, helmCfg), matArmor));
    helmShell.position.set(0, L.headCenterY, 0);
    animGroup.add(helmShell);

    // Padded leather neck collar trim ring around lower nape/chin rim
    const collarPts = [];
    for (let i = 0; i <= 14; i++) {
        const az = -150 + (i / 14) * 300;
        const p = evalVinylHeadPoint(L.headH, az, -46, 0.032 * S * fitClearance);
        collarPts.push([p[0], p[1] + L.headCenterY - 0.012 * S, p[2]]);
    }
    const neckCollar = makeMesh('helm_neck_collar', makeTaperedTube(collarPts, 0.016 * S, 20, 8, { profile: 'd_trim' }), matLeather);
    animGroup.add(neckCollar);

    // 2. Articulated Hinged Visor Assembly (Zeroed Rest Pose + makeOffsetGroup preview)
    const visorPivot = markNamedPart(mountPivotAtLocal(
        'visor_pivot',
        animGroup,
        [0, L.headCenterY + L.visorPivotRelY, L.visorPivotRelZ],
        {
            role: 'helmet_visor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-85, 0] },
            defaultOpenRatio: openAmount
        }
    ));

    const visorOpenRad = -openAmount * (72 * Math.PI / 180);
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [visorOpenRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.018 * S,
        domeBulge: 0.026 * S,
        keelRidge: 0.024 * S,
        browStep: 0.014 * S,
        noseNotch: 0.010 * S,
        pivotOrigin: [0, L.visorPivotRelY, L.visorPivotRelZ]
    });
    const visorPlate = markNamedPart(makeMesh('visor_plate', visorGeo, matVisor));
    visorOffset.add(visorPlate);

    // Visor central nasal keel ridge & finial
    const nasalTop = evalVinylHeadPoint(L.headH, 0, 20, 0.058 * S * fitClearance);
    const nasalBot = evalVinylHeadPoint(L.headH, 0, -24, 0.056 * S * fitClearance);
    const nasalKeel = makeMesh(
        'visor_nasal_keel',
        makeTaperedTube(
            [
                [0, nasalTop[1] - L.visorPivotRelY, nasalTop[2] - L.visorPivotRelZ],
                [0, (nasalTop[1] + nasalBot[1]) * 0.5 - L.visorPivotRelY, nasalTop[2] + 0.016 * S - L.visorPivotRelZ],
                [0, nasalBot[1] - L.visorPivotRelY, nasalBot[2] - L.visorPivotRelZ]
            ],
            [0.011 * S, 0.015 * S, 0.008 * S],
            10,
            6,
            { profile: 'd_trim', normalHint: [0, 0, 1] }
        ),
        matTrim
    );
    visorOffset.add(nasalKeel);

    // Fierce slanted glowing demon eye slits on visorOffset
    const eyeSlitPts = [
        [-0.026 * S, -0.005 * S],
        [0.026 * S, 0.004 * S],
        [0.020 * S, 0.012 * S],
        [-0.022 * S, 0.006 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pEye = evalVinylHeadPoint(L.headH, sgn * 22, 6, 0.054 * S * fitClearance);
        const eyeMesh = makeMesh(
            `visor_eye_${side}`,
            makeBeveledExtrude(eyeSlitPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }),
            matEmissive,
            false
        );
        eyeMesh.position.set(pEye[0], pEye[1] - L.visorPivotRelY, pEye[2] - L.visorPivotRelZ);
        eyeMesh.rotation.set(0.08, sgn * 0.36, sgn * 0.22);
        visorOffset.add(eyeMesh);
    }

    // Visor lower fang breather vents (3 horizontal tiered bars)
    for (let i = 0; i < 3; i++) {
        const elev = -8 - i * 8;
        const halfW = (0.068 - i * 0.012) * S;
        const pVent = evalVinylHeadPoint(L.headH, 0, elev, 0.056 * S * fitClearance);
        const ventBar = makeMesh(
            `visor_vent_${i + 1}`,
            makeRoundedBox(halfW * 2, 0.010 * S, 0.016 * S, 0.003 * S, 2, 2.3),
            matTrim
        );
        ventBar.position.set(0, pVent[1] - L.visorPivotRelY, pVent[2] - L.visorPivotRelZ);
        visorOffset.add(ventBar);
    }

    // Temple Trunnion Hinge Bosses (embedded >= 0.018*S into helmet cheeks)
    const trunnionGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rTrunnion * 0.92, -0.022 * S],
        [L.rTrunnion, -0.008 * S],
        [L.rTrunnion, 0.012 * S],
        [L.rTrunnion * 0.72, 0.022 * S],
        [0, 0.024 * S]
    ], 14);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const boss = markNamedPart(makeMesh(`visor_trunnion_${side}`, trunnionGeo, matTrim));
        boss.position.set(sgn * L.templeX, L.headCenterY + L.visorPivotRelY, L.visorPivotRelZ);
        boss.rotation.z = sgn * -Math.PI * 0.5;
        animGroup.add(boss);
    }

    // 3. Forged Brow Diadem Arch + Forehead Sigil Medallion
    const browPts = [];
    for (let i = 0; i <= 10; i++) {
        const az = -66 + (i / 10) * 132;
        const peakLift = (1 - Math.abs(az) / 66) * 10;
        const p = evalVinylHeadPoint(L.headH, az, 30 + peakLift, 0.040 * S * fitClearance);
        browPts.push([p[0], p[1] + L.headCenterY, p[2]]);
    }
    const browBand = markNamedPart(makeMesh(
        'brow_diadem_band',
        makeTaperedTube(browPts, [0.012 * S, 0.018 * S, 0.022 * S, 0.018 * S, 0.012 * S], 18, 6, { profile: 'd_trim' }),
        matTrim
    ));
    animGroup.add(browBand);

    const pBrowCenter = evalVinylHeadPoint(L.headH, 0, 42, 0.042 * S * fitClearance);
    const medBezelGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rMedallion, -0.014 * S],
        [L.rMedallion * 1.06, 0.004 * S],
        [L.rMedallion * 0.92, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const browMedallion = markNamedPart(makeMesh('brow_sigil_bezel', medBezelGeo, matTrim));
    browMedallion.position.set(0, pBrowCenter[1] + L.headCenterY, pBrowCenter[2]);
    browMedallion.rotation.x = Math.PI * 0.5 - 0.52;
    animGroup.add(browMedallion);

    mountSurfaceDecal('brow_sigil_decal', browMedallion, matSigilDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: browMedallion
    });

    // 4. Sweeping Curved Demon Horns (Asymmetric Hero Detail: Right horn battle-notched with brass repair band)
    const collarGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rHornBase * 1.28, -0.022 * S],
        [L.rHornBase * 1.34, 0.0],
        [L.rHornBase * 1.18, 0.028 * S],
        [L.rHornBase * 1.04, 0.038 * S],
        [0, 0.038 * S]
    ], 12);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isNotched = side === 'r';
        const spanMul = L.hornSpan * (isNotched ? 0.84 : 1.0);
        const pRoot = evalVinylHeadPoint(L.headH, sgn * 56, 36, 0.012 * S * fitClearance);
        const rx = pRoot[0];
        const ry = pRoot[1] + L.headCenterY;
        const rz = pRoot[2];

        const hornPts = [
            [rx - sgn * 0.018 * S, ry - 0.010 * S, rz - 0.008 * S],
            [rx + sgn * 0.075 * S * spanMul, ry + 0.036 * S * spanMul, rz - 0.038 * S * spanMul],
            [rx + sgn * 0.165 * S * spanMul, ry + 0.115 * S * spanMul, rz - 0.055 * S * spanMul],
            [rx + sgn * 0.215 * S * spanMul, ry + 0.225 * S * spanMul, rz + 0.008 * S * spanMul],
            [rx + sgn * 0.175 * S * spanMul, ry + 0.325 * S * spanMul, rz + 0.095 * S * spanMul]
        ];
        const hornRadii = isNotched
            ? [L.rHornBase, L.rHornBase * 0.84, L.rHornBase * 0.64, L.rHornBase * 0.44, L.rHornBase * 0.26]
            : [L.rHornBase, L.rHornBase * 0.82, L.rHornBase * 0.58, L.rHornBase * 0.34, 0.007 * S];

        const mainHorn = markNamedPart(makeMesh(
            `horn_main_${side}`,
            makeTaperedTube(hornPts, hornRadii, 20, 10, { capEnds: true }),
            matHorn
        ));
        animGroup.add(mainHorn);

        const hornCollar = makeMesh(`horn_collar_${side}`, collarGeo, matTrim);
        hornCollar.position.set(rx + sgn * 0.008 * S, ry + 0.006 * S, rz - 0.006 * S);
        hornCollar.rotation.set(-0.28, sgn * 0.22, sgn * -1.06);
        animGroup.add(hornCollar);

        // Battle-notched brass repair band on right horn for hero asymmetry
        if (isNotched) {
            const repairBand = makeMesh(
                'horn_repair_band_r',
                makeRoundedBox(0.058 * S, 0.034 * S, 0.058 * S, 0.010 * S, 2, 2.4),
                matTrim
            );
            repairBand.position.set(hornPts[2][0], hornPts[2][1], hornPts[2][2]);
            repairBand.rotation.set(0.32, -0.25, 0.62);
            animGroup.add(repairBand);
        }

        // Secondary lower temple devil spurs
        const pSub = evalVinylHeadPoint(L.headH, sgn * 76, 12, 0.018 * S * fitClearance);
        const subPts = [
            [pSub[0] - sgn * 0.012 * S, pSub[1] + L.headCenterY, pSub[2]],
            [pSub[0] + sgn * 0.055 * S * L.hornSpan, pSub[1] + L.headCenterY - 0.014 * S, pSub[2] + 0.042 * S * L.hornSpan],
            [pSub[0] + sgn * 0.088 * S * L.hornSpan, pSub[1] + L.headCenterY + 0.022 * S, pSub[2] + 0.105 * S * L.hornSpan]
        ];
        const subHorn = makeMesh(
            `horn_sub_${side}`,
            makeTaperedTube(subPts, [0.022 * S, 0.014 * S, 0.005 * S], 12, 8, { capEnds: true }),
            matHorn
        );
        animGroup.add(subHorn);
    }

    // 5. Rear Nape Lamellar Guard Plates, Leather Retention Strap & Buckle (Back-3/4 Polish)
    const napeSpecs = [
        { elev: -20, w: 0.22 * S, h: 0.056 * S, out: 0.044 * S },
        { elev: -34, w: 0.25 * S, h: 0.058 * S, out: 0.054 * S }
    ];
    for (let i = 0; i < napeSpecs.length; i++) {
        const ns = napeSpecs[i];
        const pNape = evalVinylHeadPoint(L.headH, 180, ns.elev, ns.out * fitClearance);
        const plate = makeMesh(
            `nape_guard_plate_${i + 1}`,
            makeRoundedBox(ns.w, ns.h, 0.022 * S, 0.006 * S, 2, 2.4),
            i === 0 ? matArmor : matVisor
        );
        plate.position.set(0, pNape[1] + L.headCenterY, pNape[2]);
        plate.rotation.x = 0.26 + i * 0.08;
        animGroup.add(plate);
    }

    const pBuckle = evalVinylHeadPoint(L.headH, 180, -28, 0.062 * S * fitClearance);
    const napeBuckle = makeMesh('nape_strap_buckle', makeRoundedBox(0.048 * S, 0.036 * S, 0.018 * S, 0.005 * S, 2, 2.3), matTrim);
    napeBuckle.position.set(0, pBuckle[1] + L.headCenterY, pBuckle[2]);
    napeBuckle.rotation.x = 0.28;
    animGroup.add(napeBuckle);

    // Chunky 1.5x brass rivets on brow & nape
    const rivetGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rRivet, -0.004 * S],
        [L.rRivet * 0.85, 0.006 * S],
        [0, 0.009 * S]
    ], 8);
    const rivetCoords = [
        { name: 'rivet_brow_l', az: 36, el: 36 },
        { name: 'rivet_brow_r', az: -36, el: 36 },
        { name: 'rivet_nape_l', az: 152, el: -20 },
        { name: 'rivet_nape_r', az: -152, el: -20 }
    ];
    for (const rc of rivetCoords) {
        const pRiv = evalVinylHeadPoint(L.headH, rc.az, rc.el, 0.048 * S * fitClearance);
        const riv = makeMesh(rc.name, rivetGeo, matTrim);
        riv.position.set(pRiv[0], pRiv[1] + L.headCenterY, pRiv[2]);
        riv.rotation.set(rc.az > 90 || rc.az < -90 ? -Math.PI * 0.5 : Math.PI * 0.5, 0, (rand() - 0.5) * 0.12);
        animGroup.add(riv);
    }

    // 6. Structure Knob (`hasCrownSpikes`): Gothic Brow Crown Spikes, Dorsal Spine Ridge & Articulated Nape Plume
    if (L.hasCrownSpikes) {
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.016 * S],
            [0.018 * S, -0.012 * S],
            [0.014 * S, 0.015 * S],
            [0.007 * S, 0.056 * S],
            [0, 0.095 * S]
        ], 6)));

        const browSpikes = [
            { name: 'brow_crown_spike_c', az: 0, el: 56, sc: 1.15, tiltX: 0.24, tiltZ: 0 },
            { name: 'brow_crown_spike_l', az: 24, el: 50, sc: 0.85, tiltX: 0.20, tiltZ: -0.34 },
            { name: 'brow_crown_spike_r', az: -24, el: 50, sc: 0.85, tiltX: 0.20, tiltZ: 0.34 }
        ];
        for (const bs of browSpikes) {
            const pSp = evalVinylHeadPoint(L.headH, bs.az, bs.el, 0.032 * S * fitClearance);
            const spMesh = makeMesh(bs.name, spikeGeo, matTrim);
            spMesh.position.set(pSp[0], pSp[1] + L.headCenterY, pSp[2]);
            spMesh.scale.set(bs.sc, bs.sc, bs.sc);
            spMesh.rotation.set(bs.tiltX, 0, bs.tiltZ);
            animGroup.add(spMesh);
        }

        // Dorsal sagittal spine fins across crown and back-crown
        const spineElevs = [78, 90, 68, 46];
        const spineAzs = [0, 180, 180, 180];
        const spineFinPts = [
            [-0.022 * S, -0.014 * S],
            [0.024 * S, -0.014 * S],
            [0.010 * S, 0.044 * S],
            [-0.016 * S, 0.028 * S]
        ];
        const spineFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spineFinPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
        for (let i = 0; i < spineElevs.length; i++) {
            const pFin = evalVinylHeadPoint(L.headH, spineAzs[i], spineElevs[i], 0.034 * S * fitClearance);
            const fin = makeMesh(`crown_spine_${i + 1}`, spineFinGeo, i % 2 === 0 ? matArmor : matTrim);
            fin.position.set(0, pFin[1] + L.headCenterY, pFin[2]);
            fin.rotation.x = i === 0 ? 0.15 : -0.15 - (i - 1) * 0.38;
            animGroup.add(fin);
        }

        // Articulated rear nape horsehair/cloth plume (`crest_plume_pivot -> plume_1..3_bone`)
        const pPlumeRoot = evalVinylHeadPoint(L.headH, 180, 26, 0.038 * S * fitClearance);
        const crestPlumePivot = markNamedPart(mountPivotAtLocal(
            'crest_plume_pivot',
            animGroup,
            [0, pPlumeRoot[1] + L.headCenterY, pPlumeRoot[2]],
            {
                role: 'helm_plume',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-25, 45], z: [-25, 25] }
            }
        ));

        const plumeSocketCap = makeMesh('plume_socket_cap', makeRoundedBox(0.042 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, 2.4), matTrim);
        crestPlumePivot.add(plumeSocketCap);

        const plumeRig = makeSkinnedTube(
            'helm_nape_plume',
            [
                [0, 0, 0],
                [0, -0.06 * S, -0.055 * S],
                [0, -0.16 * S, -0.095 * S],
                [0, -0.27 * S, -0.110 * S]
            ],
            [0.022 * S, 0.034 * S, 0.028 * S, 0.010 * S],
            matPlume,
            {
                boneCount: 3,
                bonePrefix: 'plume',
                parent: crestPlumePivot,
                pinRoot: true,
                profile: 'ribbon',
                aspect: 0.45,
                normalHint: [0, 0, 1],
                tubularSeg: 14,
                radialSeg: 8
            }
        );
        for (const bone of plumeRig.bones) {
            registerJoint(bone, {
                role: 'plume_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-20, 40], z: [-20, 20] }
            });
        }
    }

    // 7. Sockets & Analytical Physics Colliders (OBBs for sweeping horns)
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('custom_crown_vfx', animGroup, [0, L.headCenterY + L.headH * 0.62, 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY, 0],
        radius: L.headH * 0.56 * fitClearance,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorOffset,
        center: [0, -0.02 * S, L.innerRz * 0.85],
        halfExtents: [L.innerRx * 0.78, L.headH * 0.28, 0.06 * S],
        layer: 'equipment'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_horn_${side}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * (L.innerRx + 0.12 * S * L.hornSpan), L.headCenterY + 0.18 * S * L.hornSpan, 0.01 * S],
            rot: [0.18, 0, sgn * -0.45],
            halfExtents: [0.065 * S, 0.16 * S * L.hornSpan, 0.065 * S],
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