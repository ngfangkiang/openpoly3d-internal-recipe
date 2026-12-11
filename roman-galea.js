// Asset: roman_galea | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Imperial Roman Galea helmet with hinged cheek guards (bucculae), flared ribbed neck guard & skinned horsehair crest.
export const meta = {
    id: 'roman_galea',
    name: 'Roman Imperial Galea',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_cheekguards', 'plumed_crest'],
    sceneTags: ['helmet', 'roman', 'galea', 'centurion', 'legionary', 'wearable', 'greco_roman', 'armor'],
    region: ['greco_roman', 'mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_iron', options: ['imperial_iron', 'centurion_bronze', 'praetorian_gold'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 1.0, max: 1.18, step: 0.02 },
        crestStyle: { type: 'select', group: 'structure', default: 'longitudinal', options: ['longitudinal', 'transverse', 'none'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasLaurelTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Legionary Galea',
            values: { colorway: 'imperial_iron', fitClearance: 1.04, crestStyle: 'longitudinal', openAmount: 0.0, hasLaurelTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Field Recruit',
            values: { colorway: 'imperial_iron', fitClearance: 1.0, crestStyle: 'none', openAmount: 0.0, hasLaurelTrim: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Praetorian Tribune',
            values: { colorway: 'praetorian_gold', fitClearance: 1.12, crestStyle: 'transverse', openAmount: 0.2, hasLaurelTrim: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Centurion',
            values: { colorway: 'centurion_bronze', fitClearance: 1.06, crestStyle: 'transverse', openAmount: 0.8, hasLaurelTrim: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Campaign Veteran',
            values: { colorway: 'centurion_bronze', fitClearance: 1.08, crestStyle: 'longitudinal', openAmount: 0.4, hasLaurelTrim: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['roman_scutum_shield', 'roman_gladius_sword', 'centurion_cloak', 'roman_pilum_javelin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeHelmetShell,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_iron', 'centurion_bronze', 'praetorian_gold'], 'imperial_iron');
    const fitClearance = clamp(options.fitClearance, 1.0, 1.18, 1.04);
    const crestStyle = pick(options.crestStyle, ['longitudinal', 'transverse', 'none'], 'longitudinal');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasLaurelTrim = options.hasLaurelTrim !== undefined ? Boolean(options.hasLaurelTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestStyle, openAmount, hasLaurelTrim, nightMode, scale: S });

    const PALETTES = {
        imperial_iron: { shell: '#A8B4C0', trim: '#D4A24C', liner: '#5A3A22', plume: '#C93B4B', wood: '#8C5E36', gem: '#FF9E2C' },
        centurion_bronze: { shell: '#B68444', trim: '#E0B660', liner: '#4E311C', plume: '#B8293D', wood: '#734B28', gem: '#FF3B6B' },
        praetorian_gold: { shell: '#D6A648', trim: '#EEF2F6', liner: '#5C2C2E', plume: '#FFF6E5', wood: '#6E4726', gem: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const fitDelta = Math.max(0, fitClearance - 1.0);
    const headH = 0.42 * S;
    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        innerRx: Math.max(0.205 * S, (clr.innerRx || 0.21 * S)),
        innerRz: Math.max(0.215 * S, (clr.innerRz || 0.22 * S)),
        expand: 1.07 + fitDelta * 0.85,
        crownExpand: 1.11 + fitDelta * 0.85,
        sideExpand: 1.08 + fitDelta * 0.85,
        backExpand: 1.10 + fitDelta * 0.85,
        wallThick: 0.018 * S,
        crownTopY: (0.042 + fitDelta * 0.16) * S,
        browY: -headH * 0.27,
        browZ: (0.215 + fitDelta * 0.14) * S,
        hingeX: (0.206 + fitDelta * 0.15) * S,
        hingeY: -headH * 0.56,
        hingeZ: 0.042 * S,
        cheekH: 0.175 * S,
        cheekThick: 0.016 * S,
        napeY: -headH * 0.72,
        napeZ: -(0.208 + fitDelta * 0.14) * S,
        rRiv: 0.0085 * S,
        rBoss: 0.026 * S,
        rCrown: 0.036 * S,
        rGem: 0.014 * S,
        rRing: 0.022 * S
    });

    const matShell = makeMat('mat_galea_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_galea_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLiner = makeMat('mat_galea_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPlume = makeMat('mat_galea_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_galea_crest_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matGem = makeMat('mat_galea_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.16,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_galea_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#3B2816';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6BC5A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2CF78';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.54);
        ctx.lineTo(cx + rad * 0.44, cy - rad * 0.10);
        ctx.lineTo(cx + rad * 0.18, cy + rad * 0.08);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.42);
        ctx.lineTo(cx, cy + rad * 0.22);
        ctx.lineTo(cx - rad * 0.28, cy + rad * 0.42);
        ctx.lineTo(cx - rad * 0.18, cy + rad * 0.08);
        ctx.lineTo(cx - rad * 0.44, cy - rad * 0.10);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + rad * 0.54, rad * 1.15);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_iron;
        if (matByName.mat_galea_shell) matByName.mat_galea_shell.color.set(p.shell);
        if (matByName.mat_galea_trim) matByName.mat_galea_trim.color.set(p.trim);
        if (matByName.mat_galea_liner) matByName.mat_galea_liner.color.set(p.liner);
        if (matByName.mat_galea_plume) matByName.mat_galea_plume.color.set(p.plume);
        if (matByName.mat_galea_crest_wood) matByName.mat_galea_crest_wood.color.set(p.wood);
        if (matByName.mat_galea_gem) {
            matByName.mat_galea_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_galea_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_galea_gem, p.gem, 1.35);
        }
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.expand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 18,
        faceBotElevDeg: -34,
        chinGuard: false,
        browPeak: 0.014 * S,
        browOverhang: 0.022 * S,
        napeDropDeg: 22,
        napeFlare: 0.032 * S,
        crownRidge: 0.012 * S,
        rimBevel: 0.008 * S,
        segA: 36,
        segR: 18
    };
    const bowlMesh = markNamedPart(makeMesh('galea_bowl', makeHelmetShell(L.headH, helmCfg), matShell));
    bowlMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(bowlMesh);

    const linerGeo = makeLatheProfile([
        [0, 0],
        [L.innerRx * 0.94, 0],
        [L.innerRx * 0.98, 0.012 * S],
        [L.innerRx * 0.96, 0.038 * S],
        [L.innerRx * 0.88, 0.044 * S],
        [0, 0.044 * S]
    ], 24, [1, 1, L.innerRz / L.innerRx]);
    const linerMesh = makeMesh('galea_inner_liner', linerGeo, matLiner);
    linerMesh.position.set(0, L.headCenterY + 0.042 * S, 0);
    animGroup.add(linerMesh);

    const browArcPts = [];
    const browTrimPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const ang = (t - 0.5) * Math.PI * 0.82;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const bx = sinA * (L.hingeX + 0.012 * S);
        const bz = cosA * (L.browZ + 0.028 * S);
        const by = L.browY + (1 - cosA) * 0.018 * S;
        browArcPts.push([bx, by, bz]);
        browTrimPts.push([sinA * (L.hingeX + 0.016 * S), by - 0.006 * S, cosA * (L.browZ + 0.036 * S)]);
    }
    const browPeak = markNamedPart(makeMesh(
        'galea_brow_peak',
        makeTaperedTube(browArcPts, [0.012 * S, 0.022 * S, 0.028 * S, 0.022 * S, 0.012 * S], 18, 8, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 1, 0], capEnds: true
        }),
        matShell
    ));
    const browTrim = makeMesh(
        'galea_brow_trim',
        makeTaperedTube(browTrimPts, 0.009 * S, 18, 6, { profile: 'round', capEnds: true }),
        matTrim
    );
    animGroup.add(browPeak, browTrim);

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRiv, 0],
        [L.rRiv * 0.96, L.rRiv * 0.55],
        [L.rRiv * 0.55, L.rRiv * 0.92],
        [0, L.rRiv]
    ], 10);
    for (let i = 0; i < 5; i++) {
        const ang = ((i - 2) / 2) * 0.68;
        const riv = makeMesh(`galea_brow_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(
            Math.sin(ang) * (L.hingeX + 0.008 * S),
            L.browY + 0.018 * S + (1 - Math.cos(ang)) * 0.012 * S,
            Math.cos(ang) * (L.browZ + 0.020 * S)
        );
        riv.rotation.set(Math.PI * 0.42, ang, 0);
        animGroup.add(riv);
    }

    const neckArcPts = [];
    const neckRibTopPts = [];
    const neckRibBotPts = [];
    const neckBindPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const ang = (t - 0.5) * Math.PI * 0.94;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const rxBase = L.hingeX + 0.024 * S;
        const rzBase = Math.abs(L.napeZ) + 0.068 * S;
        neckArcPts.push([sinA * rxBase, L.napeY - cosA * 0.036 * S, -cosA * rzBase]);
        neckRibTopPts.push([sinA * (rxBase - 0.008 * S), L.napeY + 0.024 * S - cosA * 0.014 * S, -cosA * (rzBase - 0.032 * S)]);
        neckRibBotPts.push([sinA * (rxBase - 0.002 * S), L.napeY - 0.002 * S - cosA * 0.024 * S, -cosA * (rzBase - 0.012 * S)]);
        neckBindPts.push([sinA * (rxBase + 0.012 * S), L.napeY - 0.018 * S - cosA * 0.044 * S, -cosA * (rzBase + 0.024 * S)]);
    }
    const neckGuard = markNamedPart(makeMesh(
        'galea_neck_guard',
        makeTaperedTube(neckArcPts, [0.016 * S, 0.038 * S, 0.048 * S, 0.038 * S, 0.016 * S], 20, 8, {
            profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
        }),
        matShell
    ));
    const neckRibTop = makeMesh(
        'galea_neck_rib_1',
        makeTaperedTube(neckRibTopPts, 0.011 * S, 18, 6, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, -1], capEnds: true }),
        matShell
    );
    const neckRibBot = makeMesh(
        'galea_neck_rib_2',
        makeTaperedTube(neckRibBotPts, 0.011 * S, 18, 6, { profile: 'd_trim', aspect: 0.85, normalHint: [0, 0, -1], capEnds: true }),
        matShell
    );
    const neckBinding = makeMesh(
        'galea_neck_binding',
        makeTaperedTube(neckBindPts, 0.0085 * S, 20, 6, { profile: 'round', capEnds: true }),
        matTrim
    );
    animGroup.add(neckGuard, neckRibTop, neckRibBot, neckBinding);

    for (let i = 0; i < 3; i++) {
        const ang = (i - 1) * 0.42;
        const rivRear = makeMesh(`galea_rear_rivet_${i + 1}`, rivetGeo, matTrim);
        rivRear.position.set(
            Math.sin(ang) * (L.hingeX + 0.010 * S),
            L.napeY + 0.008 * S,
            -Math.cos(ang) * (Math.abs(L.napeZ) + 0.068 * S)
        );
        rivRear.rotation.set(-Math.PI * 0.35, -ang, 0);
        animGroup.add(rivRear);
    }

    const carryBracket = makeMesh('galea_carry_bracket', makeRoundedBox(0.026 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.4), matTrim);
    carryBracket.position.set(0, L.napeY - 0.044 * S, L.napeZ - 0.056 * S);
    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0]);
    }
    const carryRing = makeMesh(
        'galea_carry_ring',
        makeTaperedTube(ringPts, 0.0055 * S, 16, 6, { closed: true }),
        matTrim
    );
    carryRing.position.set(0, L.napeY - 0.068 * S, L.napeZ - 0.068 * S);
    carryRing.rotation.x = 0.28;
    animGroup.add(carryBracket, carryRing);

    const cheekPts2D = [
        [-0.048 * S, 0.008 * S],
        [0.042 * S, 0.008 * S],
        [0.064 * S, -0.042 * S],
        [0.072 * S, -0.105 * S],
        [0.036 * S, -L.cheekH],
        [-0.016 * S, -L.cheekH * 0.94],
        [-0.048 * S, -0.112 * S],
        [-0.036 * S, -0.054 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts2D, L.cheekThick, 0.004 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2, smoothBevel: true
    });
    const cheekBossGeo = makeLatheProfile([
        [0, 0],
        [L.rBoss, 0],
        [L.rBoss * 0.85, 0.009 * S],
        [L.rBoss * 0.42, 0.016 * S],
        [0, 0.018 * S]
    ], 14);

    const earflaps = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const earPts = [];
        for (let i = 0; i <= 8; i++) {
            const a = (i / 8) * Math.PI * 1.15 - Math.PI * 0.15;
            earPts.push([
                sgn * (L.hingeX + 0.010 * S + Math.sin(a) * 0.006 * S),
                L.hingeY + 0.034 * S + Math.sin(a) * 0.036 * S,
                L.hingeZ - 0.058 * S + Math.cos(a) * 0.044 * S
            ]);
        }
        const earGuard = makeMesh(
            `galea_ear_guard_${side}`,
            makeTaperedTube(earPts, 0.010 * S, 12, 6, { profile: 'd_trim', aspect: 0.72, normalHint: [sgn, 0, 0], capEnds: true }),
            matTrim
        );
        const hingeKnuckle = makeMesh(
            `galea_hinge_${side}`,
            makeRoundedBox(0.022 * S, 0.024 * S, 0.058 * S, 0.007 * S, 2, 2.4),
            matTrim
        );
        hingeKnuckle.position.set(sgn * (L.hingeX + 0.004 * S), L.hingeY + 0.006 * S, L.hingeZ);
        animGroup.add(earGuard, hingeKnuckle);

        const pivot = markNamedPart(mountPivotAtLocal(`earflap_${side}_pivot`, animGroup, [sgn * (L.hingeX + 0.006 * S), L.hingeY, L.hingeZ], {
            role: 'cheekguard_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-5, 35] : [-35, 5] },
            defaultOpenRatio: openAmount
        }));
        earflaps[side] = pivot;

        const openAngleRad = sgn * openAmount * (32 * Math.PI / 180);
        const restCantRad = -sgn * 0.10;
        const offsetGrp = makeOffsetGroup(pivot, `earflap_${side}_offset`, { rot: [0, 0, openAngleRad + restCantRad] });

        const plate = markNamedPart(makeMesh(`cheekguard_plate_${side}`, cheekGeo, matShell));
        plate.position.set(sgn * 0.004 * S, 0, 0);
        const trimLoop = cheekPts2D.map(([u, v]) => [sgn * 0.010 * S, v, u]);
        const cheekTrim = makeMesh(
            `cheekguard_trim_${side}`,
            makeTaperedTube(trimLoop, 0.0055 * S, 20, 6, { closed: true }),
            matTrim
        );
        const boss = makeMesh(`cheekguard_boss_${side}`, cheekBossGeo, matTrim);
        boss.position.set(sgn * (L.cheekThick * 0.5 + 0.004 * S), -0.088 * S, 0.016 * S);
        boss.rotation.z = -sgn * Math.PI * 0.5;
        const tieLoop = makeMesh(`cheekguard_tie_${side}`, makeRoundedBox(0.012 * S, 0.022 * S, 0.018 * S, 0.004 * S, 2, 2.4), matLiner);
        tieLoop.position.set(-sgn * 0.004 * S, -L.cheekH + 0.012 * S, 0.014 * S);
        offsetGrp.add(plate, cheekTrim, boss, tieLoop);

        addCollider({
            name: `col_cheek_${side}`,
            type: 'box',
            parentNode: pivot,
            center: [0, -L.cheekH * 0.5, 0.012 * S],
            halfExtents: [0.028 * S, L.cheekH * 0.52, 0.068 * S],
            layer: 'equipment'
        });
    }

    const crownRosette = markNamedPart(makeMesh(
        'galea_crown_rosette',
        makeLatheProfile([
            [0, -0.014 * S],
            [L.rCrown, -0.014 * S],
            [L.rCrown * 1.06, 0.004 * S],
            [L.rCrown * 0.72, 0.018 * S],
            [L.rCrown * 0.42, 0.028 * S],
            [0, 0.032 * S]
        ], 18),
        matTrim
    ));
    crownRosette.position.set(0, L.crownTopY, 0);
    const crownFork = makeMesh('galea_crest_fork', makeRoundedBox(0.028 * S, 0.044 * S, 0.032 * S, 0.008 * S, 2, 2.4), matTrim);
    crownFork.position.set(0, L.crownTopY + 0.036 * S, 0);
    animGroup.add(crownRosette, crownFork);

    if (hasLaurelTrim) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const eyePts = [
                [sgn * 0.018 * S, L.browY + 0.046 * S, L.browZ + 0.006 * S],
                [sgn * 0.062 * S, L.browY + 0.060 * S, L.browZ - 0.004 * S],
                [sgn * 0.112 * S, L.browY + 0.044 * S, L.browZ - 0.034 * S]
            ];
            const eyebrow = makeMesh(
                `galea_eyebrow_${side}`,
                makeTaperedTube(eyePts, [0.006 * S, 0.011 * S, 0.005 * S], 10, 6, { profile: 'd_trim', capEnds: true }),
                matTrim
            );
            animGroup.add(eyebrow);
        }

        const frontBoss = markNamedPart(makeMesh(
            'galea_front_boss',
            makeLatheProfile([
                [0, -0.008 * S],
                [L.rBoss * 1.18, -0.008 * S],
                [L.rBoss * 1.18, 0.006 * S],
                [L.rBoss * 1.02, 0.014 * S],
                [0, 0.014 * S]
            ], 18),
            matTrim
        ));
        frontBoss.position.set(0, L.browY + 0.064 * S, L.browZ + 0.004 * S);
        frontBoss.rotation.x = Math.PI * 0.44;
        animGroup.add(frontBoss);

        mountSurfaceDecal('galea_spqr_decal', frontBoss, matEmblem, [L.rBoss * 1.75, L.rBoss * 1.75], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });

        const frontGem = makeMesh(
            'galea_front_gem',
            makeLatheProfile([
                [0, -0.004 * S],
                [L.rGem, -0.004 * S],
                [L.rGem * 0.92, L.rGem * 0.55],
                [L.rGem * 0.45, L.rGem * 0.92],
                [0, L.rGem]
            ], 12),
            matGem
        );
        frontGem.position.set(0, L.browY + 0.010 * S, L.browZ + 0.040 * S);
        frontGem.rotation.x = Math.PI * 0.46;
        animGroup.add(frontGem);

        const rankPin = makeMesh('galea_rank_pin_l', makeRoundedBox(0.018 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4), matTrim);
        rankPin.position.set(L.hingeX + 0.008 * S, L.browY + 0.036 * S, 0.068 * S);
        rankPin.rotation.z = -0.18;
        animGroup.add(rankPin);
    }

    if (crestStyle !== 'none') {
        const isTransverse = crestStyle === 'transverse';
        const boxW = isTransverse ? 0.30 * S : 0.048 * S;
        const boxD = isTransverse ? 0.048 * S : 0.31 * S;
        const crestBox = markNamedPart(makeMesh(
            'galea_crest_box',
            makeRoundedBox(boxW, 0.044 * S, boxD, 0.010 * S, 2, 2.4),
            matWood
        ));
        crestBox.position.set(0, L.crownTopY + 0.066 * S, isTransverse ? 0 : -0.010 * S);
        animGroup.add(crestBox);

        for (const endSgn of [-1, 1]) {
            const cap = makeMesh(
                `galea_crest_cap_${endSgn > 0 ? 'a' : 'b'}`,
                makeRoundedBox(
                    isTransverse ? 0.022 * S : 0.056 * S,
                    0.050 * S,
                    isTransverse ? 0.056 * S : 0.022 * S,
                    0.006 * S, 2, 2.4
                ),
                matTrim
            );
            cap.position.set(
                isTransverse ? endSgn * 0.148 * S : 0,
                L.crownTopY + 0.066 * S,
                isTransverse ? 0 : -0.010 * S + endSgn * 0.152 * S
            );
            const hook = makeMesh(
                `galea_crest_hook_${endSgn > 0 ? 'a' : 'b'}`,
                makeRoundedBox(0.014 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.4),
                matTrim
            );
            hook.position.set(
                isTransverse ? endSgn * 0.132 * S : 0,
                L.crownTopY + 0.024 * S,
                isTransverse ? 0 : -0.010 * S + endSgn * 0.136 * S
            );
            animGroup.add(cap, hook);
        }

        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.crownTopY + 0.082 * S, isTransverse ? 0 : -0.010 * S], {
            role: 'crest_plume',
            kind: 'skinned_bone',
            order: 'YXZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-22, 22], z: [-25, 25] }
        }));

        if (!isTransverse) {
            const plumePts = [
                [0, -0.008 * S, 0.125 * S],
                [0, 0.078 * S, 0.072 * S],
                [0, 0.118 * S, -0.035 * S],
                [0, 0.072 * S, -0.175 * S],
                [0, -0.048 * S, -0.245 * S]
            ];
            const plumeRig = makeSkinnedTube('galea_plume_main', plumePts, [0.026 * S, 0.048 * S, 0.056 * S, 0.044 * S, 0.020 * S], matPlume, {
                boneCount: 3, bonePrefix: 'plume', parent: crestPlumePivot, pinRoot: true,
                tubularSeg: 18, radialSeg: 10, profile: 'ribbon', aspect: 1.75, normalHint: [0, 1, 0]
            });
            const ridgePts = [
                [0, 0.018 * S, 0.085 * S],
                [0, 0.095 * S, 0.015 * S],
                [0, 0.105 * S, -0.105 * S]
            ];
            const plumeRidge = makeMesh('galea_plume_ridge', makeTaperedTube(ridgePts, [0.014 * S, 0.024 * S, 0.016 * S], 12, 8, {
                profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true
            }), matPlume);
            plumeRig.bones[0].add(plumeRidge);
        } else {
            const fanPts = [
                [0, -0.008 * S, 0],
                [0, 0.056 * S, -0.006 * S],
                [0, 0.118 * S, -0.016 * S],
                [0, 0.152 * S, -0.024 * S]
            ];
            const plumeRig = makeSkinnedTube('galea_plume_main', fanPts, [0.048 * S, 0.072 * S, 0.078 * S, 0.054 * S], matPlume, {
                boneCount: 3, bonePrefix: 'plume', parent: crestPlumePivot, pinRoot: true,
                tubularSeg: 14, radialSeg: 10, profile: 'ribbon', aspect: 2.55, normalHint: [1, 0, 0]
            });
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const wingPts = [
                    [sgn * 0.075 * S, 0.018 * S, 0],
                    [sgn * 0.165 * S, 0.048 * S, -0.008 * S],
                    [sgn * 0.218 * S, -0.026 * S, -0.016 * S]
                ];
                const fanWing = makeMesh(`galea_plume_wing_${side}`, makeTaperedTube(wingPts, [0.036 * S, 0.044 * S, 0.022 * S], 12, 8, {
                    profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0], capEnds: true
                }), matPlume);
                plumeRig.bones[1].add(fanWing);
            }
        }

        addCollider({
            name: 'col_galea_crest',
            type: 'box',
            parentNode: crestPlumePivot,
            center: [0, 0.075 * S, isTransverse ? 0 : -0.04 * S],
            halfExtents: [isTransverse ? 0.22 * S : 0.055 * S, 0.095 * S, isTransverse ? 0.055 * S : 0.20 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_galea_dome',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, -0.018 * S],
        halfExtents: [L.hingeX + 0.03 * S, L.headH * 0.56, L.innerRz + 0.06 * S],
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