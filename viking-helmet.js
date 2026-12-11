// Asset: viking_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)

export const meta = {
    id: 'viking_helmet',
    name: 'Viking Horned Helmet',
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
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'flip_up_visor', 'articulated_cheek_guards'],
    sceneTags: ['viking', 'helmet', 'nordic', 'wearable', 'armor', 'horned_helm'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_jarl', options: ['iron_jarl', 'valhalla_gilded', 'frost_runic'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        hornSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCheekGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Jarl',
            values: { colorway: 'iron_jarl', fitClearance: 1.0, hornSpan: 1.0, openAmount: 0.0, hasCheekGuards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raider Compact',
            values: { colorway: 'iron_jarl', fitClearance: 0.92, hornSpan: 0.75, openAmount: 0.0, hasCheekGuards: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Valhalla Chieftain',
            values: { colorway: 'valhalla_gilded', fitClearance: 1.08, hornSpan: 1.35, openAmount: 0.25, hasCheekGuards: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Runic Open',
            values: { colorway: 'frost_runic', fitClearance: 1.0, hornSpan: 1.15, openAmount: 0.75, hasCheekGuards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gilded Open-Face',
            values: { colorway: 'valhalla_gilded', fitClearance: 1.04, hornSpan: 1.2, openAmount: 0.5, hasCheekGuards: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_round_shield', 'viking_bearded_axe', 'nordic_fur_cape', 'viking_raider_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeHelmetShell, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_jarl', 'valhalla_gilded', 'frost_runic'], 'iron_jarl');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.12, 1.0);
    const hornSpan = clamp(options.hornSpan, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCheekGuards = options.hasCheekGuards !== undefined ? Boolean(options.hasCheekGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hornSpan, openAmount, hasCheekGuards, nightMode, scale: S });

    const PALETTES = {
        iron_jarl: {
            iron: '#525964',
            trim: '#D4A24C',
            horn: '#EADBC2',
            leather: '#5A3A22',
            fur: '#6E6359',
            rune: '#FF9E2C'
        },
        valhalla_gilded: {
            iron: '#B8C4D0',
            trim: '#E3B24C',
            horn: '#FFF4E0',
            leather: '#6E3B26',
            fur: '#DDD4C8',
            rune: '#FF9E2C'
        },
        frost_runic: {
            iron: '#3A4554',
            trim: '#9EB3C8',
            horn: '#DCE6EE',
            leather: '#353C46',
            fur: '#C8D6E2',
            rune: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_jarl;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        headH,
        shellY: -headH * 0.48,
        shellExpand: Math.max(1.06, 1.08 * fitClearance),
        wallThick: 0.018 * S,
        innerRx: (clr.innerRx || headH * 0.50) * 1.0,
        innerRz: (clr.innerRz || headH * 0.50) * 1.0,
        hornSpan,
        openAmount,
        hasCheekGuards: hasCheekGuards ? 1 : 0,
        rHornBase: 0.038 * S,
        rHornMid: 0.028 * S,
        rHornTip: 0.007 * S,
        rRivet: 0.0085 * S,
        rBoss: 0.036 * S
    });

    const matIron = makeMat('mat_helm_iron', 'primary_surface', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matHorn = makeMat('mat_helm_horn', 'organic_skin', {
        color: pal.horn,
        roughness: 0.62,
        metalness: 0.02,
        aoMode: 'warm',
        microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.03,
        aoMode: 'warm',
        microKind: 'leather'
    });
    const matFur = makeMat('mat_helm_fur', 'cloth_accent', {
        color: pal.fur,
        roughness: 0.88,
        metalness: 0.01,
        aoMode: 'warm',
        microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_helm_rune', 'emissive_core', {
        color: pal.rune,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.rune,
        emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.rune,
        dayEmissiveIntensity: 0.20,
        nightEmissive: pal.rune,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_helm_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#2B2218';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8BE68';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF2D0';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const x0 = cx + Math.cos(ang) * rad * 0.16;
            const y0 = cy + Math.sin(ang) * rad * 0.16;
            const x1 = cx + Math.cos(ang) * rad * 0.68;
            const y1 = cy + Math.sin(ang) * rad * 0.68;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
        }
        ctx.fillStyle = '#E8BE68';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.35,
        metalness: 0.35,
        dayEmissive: pal.rune,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.rune,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_jarl;
        if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_horn) matByName.mat_helm_horn.color.set(p.horn);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_fur) matByName.mat_helm_fur.color.set(p.fur);
        if (matByName.mat_helm_rune) {
            matByName.mat_helm_rune.color.set(p.rune);
            setDayEmissive(matByName.mat_helm_rune, p.rune, 0.20);
            setNightEmissive(matByName.mat_helm_rune, p.rune, 1.45);
        }
        if (matByName.mat_helm_crest_decal) {
            setDayEmissive(matByName.mat_helm_crest_decal, p.rune, 0.08);
            setNightEmissive(matByName.mat_helm_crest_decal, p.rune, 0.55);
        }
    });

    const evalHelmPt = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const ex = L.shellExpand;
        const rLen = Math.hypot(p[0], p[1], p[2]) || 1;
        const nx = p[0] / rLen;
        const ny = p[1] / rLen;
        const nz = p[2] / rLen;
        const radBoost = L.wallThick + extraOff;
        return [
            p[0] * ex + nx * radBoost,
            L.shellY + p[1] * (ex * 1.03) + ny * radBoost,
            p[2] * ex + nz * radBoost
        ];
    };

    // 1. Primary Conformed Double-Walled Spangenhelm Dome
    const helmCfg = {
        style: 'dome_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.04,
        sideExpand: L.shellExpand * 1.01,
        backExpand: L.shellExpand * 1.03,
        wallThick: L.wallThick,
        frontCutRatio: 0.16,
        sideCutRatio: 0.08,
        backCutRatio: -0.10,
        crownRidge: 0.020 * S,
        browPeak: 0.014 * S,
        browOverhang: 0.012 * S,
        napeFlare: 0.016 * S,
        rimBevel: 0.005 * S,
        segA: lodSeg(28, 18),
        segR: lodSeg(14, 10)
    };
    const domeMesh = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matIron));
    domeMesh.position.set(0, L.shellY, 0);
    animGroup.add(domeMesh);

    // Inner padded leather sweatband lining inside the lower rim
    const linerPts = [];
    const linerSegs = lodSeg(24, 16);
    for (let i = 0; i < linerSegs; i++) {
        const az = (i / linerSegs) * 360;
        const el = 10 - Math.max(0, -Math.cos((az * Math.PI) / 180)) * 12;
        linerPts.push(evalHelmPt(az, el, -L.wallThick * 0.72));
    }
    const innerLiner = makeMesh('helm_inner_liner', makeTaperedTube(linerPts, 0.014 * S, lodSeg(24, 16), 8, {
        closed: true, profile: 'round'
    }), matLeather);
    animGroup.add(innerLiner);

    // 2. Secondary Structural Spangen Bands (Brow Hoop, Sagittal Comb, Transverse Band, Crown Finial)
    const browPts = [];
    const browSegs = lodSeg(28, 18);
    for (let i = 0; i < browSegs; i++) {
        const az = (i / browSegs) * 360;
        const el = 12 - Math.max(0, -Math.cos((az * Math.PI) / 180)) * 14;
        browPts.push(evalHelmPt(az, el, 0.005 * S));
    }
    const browBand = markNamedPart(makeMesh('helm_brow_band', makeTaperedTube(browPts, 0.016 * S, lodSeg(28, 18), 8, {
        closed: true, profile: 'd_trim', aspect: 1.45, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(browBand);

    const sagPts = [];
    const sagSteps = 12;
    for (let i = 0; i <= sagSteps; i++) {
        const t = i / sagSteps;
        const ang = -12 + t * 204;
        const az = ang <= 90 ? 0 : 180;
        const el = ang <= 90 ? 14 + (ang / 90) * 76 : 90 - ((ang - 90) / 102) * 96;
        const extra = 0.008 * S + Math.sin(t * Math.PI) * 0.014 * S;
        sagPts.push(evalHelmPt(az, el, extra));
    }
    const sagittalCrest = markNamedPart(makeMesh('helm_sagittal_crest', makeTaperedTube(sagPts, 0.018 * S, lodSeg(18, 12), 8, {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(sagittalCrest);

    const transPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const az = t < 0.5 ? 90 : -90;
        const el = t < 0.5 ? 10 + (t * 2) * 80 : 90 - ((t - 0.5) * 2) * 80;
        transPts.push(evalHelmPt(az, el, 0.007 * S));
    }
    const transverseBand = makeMesh('helm_transverse_band', makeTaperedTube(transPts, 0.014 * S, lodSeg(14, 10), 8, {
        profile: 'd_trim', aspect: 1.2, normalHint: [0, 1, 0]
    }), matTrim);
    animGroup.add(transverseBand);

    const crownApex = evalHelmPt(0, 90, 0.016 * S);
    const crownFinialGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.038 * S, 0.010 * S],
        [0.022 * S, 0.022 * S],
        [0.016 * S, 0.044 * S],
        [0.008 * S, 0.068 * S],
        [0, 0.076 * S]
    ], lodSeg(14, 10));
    const crownFinial = markNamedPart(makeMesh('helm_crown_finial', crownFinialGeo, matTrim));
    crownFinial.position.set(crownApex[0], crownApex[1] - 0.012 * S, crownApex[2]);
    animGroup.add(crownFinial);

    // Front brow medallion boss + circular rune decal
    const frontBossPt = evalHelmPt(0, 22, 0.009 * S);
    const frontBoss = markNamedPart(makeMesh('helm_brow_boss', makeRoundedBox(L.rBoss * 2.1, L.rBoss * 2.1, 0.020 * S, 0.008 * S, 2, 2.5), matTrim));
    frontBoss.position.set(frontBossPt[0], frontBossPt[1], frontBossPt[2]);
    frontBoss.rotation.x = -0.18;
    animGroup.add(frontBoss);
    mountSurfaceDecal('helm_brow_rune_decal', frontBoss, matCrestDecal, [L.rBoss * 1.72, L.rBoss * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Rear nape guard plate + fur collar roll + back emblem for rich back_34 detail
    const napeCenter = evalHelmPt(180, -14, 0.008 * S);
    const napeGuard = markNamedPart(makeMesh('helm_nape_guard', makeCurvedPatch(0.24 * S, 0.12 * S, 0.014 * S, 2.2, 0.6, { segX: 10, segY: 6, oval: 0.25 }), matIron));
    napeGuard.position.set(napeCenter[0], napeCenter[1] - 0.028 * S, napeCenter[2] - 0.006 * S);
    napeGuard.rotation.y = Math.PI;
    napeGuard.rotation.x = -0.16;
    animGroup.add(napeGuard);

    const napeTrimPts = [];
    for (let i = 0; i <= 8; i++) {
        const az = 135 + (i / 8) * 90;
        napeTrimPts.push(evalHelmPt(az, -4, 0.012 * S));
    }
    const napeFurRoll = makeMesh('helm_nape_fur_trim', makeTaperedTube(napeTrimPts, [0.012 * S, 0.020 * S, 0.022 * S, 0.020 * S, 0.012 * S], 12, 8), matFur);
    animGroup.add(napeFurRoll);

    const napeBossPt = evalHelmPt(180, 14, 0.010 * S);
    const napeBoss = makeMesh('helm_nape_boss', makeRoundedBox(L.rBoss * 1.65, L.rBoss * 1.65, 0.018 * S, 0.007 * S, 2, 2.4), matTrim);
    napeBoss.position.set(napeBossPt[0], napeBossPt[1], napeBossPt[2]);
    animGroup.add(napeBoss);
    mountSurfaceDecal('helm_nape_rune_decal', napeBoss, matCrestDecal, [L.rBoss * 1.35, L.rBoss * 1.35], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Sculpted Sweeping Viking Horns + Riveted Collars + Asymmetric Left Battle Repair
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const basePt = evalHelmPt(sgn * 82, 34, -0.012 * S);
        const collarPt = evalHelmPt(sgn * 82, 34, 0.008 * S);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [L.rHornBase * 1.38, 0],
            [L.rHornBase * 1.34, 0.018 * S],
            [L.rHornBase * 1.18, 0.036 * S],
            [L.rHornBase * 1.06, 0.044 * S],
            [0, 0.044 * S]
        ], lodSeg(14, 10));
        const collarMesh = markNamedPart(makeMesh(`helm_horn_collar_${tag}`, collarGeo, matTrim));
        collarMesh.position.set(collarPt[0] - sgn * 0.014 * S, collarPt[1] - 0.004 * S, collarPt[2]);
        collarMesh.rotation.z = sgn > 0 ? -Math.PI * 0.42 : Math.PI * 0.42;
        collarMesh.rotation.y = sgn * 0.14;
        animGroup.add(collarMesh);

        const hLen = 0.24 * S * L.hornSpan;
        const tipLift = (sgn > 0 ? 0.21 : 0.23) * S * L.hornSpan;
        const hornPts = [
            [basePt[0], basePt[1], basePt[2]],
            [collarPt[0] + sgn * hLen * 0.28, collarPt[1] + 0.018 * S, collarPt[2] + 0.022 * S],
            [collarPt[0] + sgn * hLen * 0.68, collarPt[1] + tipLift * 0.34, collarPt[2] + 0.068 * S * L.hornSpan],
            [collarPt[0] + sgn * hLen * 0.88, collarPt[1] + tipLift * 0.78, collarPt[2] + 0.105 * S * L.hornSpan],
            [collarPt[0] + sgn * hLen * 0.72, collarPt[1] + tipLift * 1.08, collarPt[2] + 0.118 * S * L.hornSpan]
        ];
        const hornRadii = [
            L.rHornBase,
            L.rHornBase * 0.92,
            L.rHornMid,
            L.rHornMid * 0.56,
            L.rHornTip
        ];
        const hornMesh = markNamedPart(makeMesh(`helm_horn_${tag}`, makeTaperedTube(hornPts, hornRadii, lodSeg(18, 12), lodSeg(12, 8)), matHorn));
        animGroup.add(hornMesh);

        // Leather binding collar near horn root
        const wrapPt = hornPts[1];
        const wrapRing = makeMesh(`helm_horn_wrap_${tag}`, makeLatheProfile([
            [0, 0],
            [L.rHornBase * 1.04, 0],
            [L.rHornBase * 1.08, 0.012 * S],
            [L.rHornBase * 1.02, 0.024 * S],
            [0, 0.024 * S]
        ], 12), matLeather);
        wrapRing.position.set(wrapPt[0], wrapPt[1], wrapPt[2]);
        wrapRing.rotation.z = sgn > 0 ? -Math.PI * 0.40 : Math.PI * 0.40;
        wrapRing.rotation.y = sgn * 0.22;
        animGroup.add(wrapRing);

        // Hero asymmetry on left horn (idx === 0): forged brass repair band + glowing runic charm stone
        if (idx === 0) {
            const bandPt = hornPts[2];
            const repairBand = markNamedPart(makeMesh('horn_repair_band_l', makeLatheProfile([
                [0, 0],
                [L.rHornMid * 1.18, 0],
                [L.rHornMid * 1.24, 0.014 * S],
                [L.rHornMid * 1.18, 0.028 * S],
                [0, 0.028 * S]
            ], 12), matTrim));
            repairBand.position.set(bandPt[0], bandPt[1], bandPt[2]);
            repairBand.rotation.z = -Math.PI * 0.24;
            repairBand.rotation.y = 0.28;
            animGroup.add(repairBand);

            const charmCord = makeMesh('horn_charm_cord_l', makeTaperedTube([
                [bandPt[0], bandPt[1] - 0.012 * S, bandPt[2]],
                [bandPt[0] + 0.008 * S, bandPt[1] - 0.048 * S, bandPt[2] + 0.006 * S]
            ], [0.005 * S, 0.004 * S], 6, 6), matLeather);
            const charmGem = makeMesh('horn_charm_rune_l', makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matRune, false);
            charmGem.position.set(bandPt[0] + 0.008 * S, bandPt[1] - 0.056 * S, bandPt[2] + 0.006 * S);
            animGroup.add(charmCord, charmGem);
        }
    }

    // 4. Chunky 1.5x Brass Rivets along Brow Band & Sagittal Crest
    const rivetAzList = [-150, -112, -55, -28, 28, 55, 112, 150];
    for (let i = 0; i < rivetAzList.length; i++) {
        const az = rivetAzList[i];
        const el = 12 - Math.max(0, -Math.cos((az * Math.PI) / 180)) * 14;
        const rp = evalHelmPt(az, el, 0.012 * S);
        const rivet = makeMesh(`helm_brow_rivet_${i + 1}`, makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 1.8, L.rRivet * 0.7, 1, 2.2), matTrim);
        rivet.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(rivet);
    }

    // 5. Articulated Flip-Up Gjermundbu Spectacle & Nasal Visor (visor_pivot)
    const trunL = evalHelmPt(76, 8, 0.004 * S);
    const trunR = evalHelmPt(-76, 8, 0.004 * S);
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, trunL[1], trunL[2]], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * (72 * Math.PI / 180), 0, 0]
    });

    const frontMaskPt = evalHelmPt(0, -2, 0.022 * S);
    const maskDy = frontMaskPt[1] - trunL[1];
    const maskDz = frontMaskPt[2] - trunL[2];

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tx = sgn > 0 ? trunL[0] : trunR[0];
        const trunCap = makeMesh(`visor_trunnion_${tag}`, makeLatheProfile([
            [0, -0.016 * S],
            [0.018 * S, -0.016 * S],
            [0.020 * S, 0.006 * S],
            [0.014 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 10), matTrim);
        trunCap.position.set(tx, 0, 0);
        trunCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        visorOffset.add(trunCap);

        const armPts = [
            [tx, 0, 0],
            [tx * 0.86, maskDy * 0.45, maskDz * 0.58],
            [sgn * 0.115 * S, maskDy + 0.008 * S, maskDz * 0.94]
        ];
        visorOffset.add(makeMesh(`visor_side_arm_${tag}`, makeTaperedTube(armPts, [0.010 * S, 0.011 * S, 0.010 * S], 8, 6), matIron));

        // Spectacle eye-guard oval ring
        const eyeRingPts = [];
        const rEyeW = 0.056 * S;
        const rEyeH = 0.036 * S;
        const eyeCx = sgn * 0.068 * S;
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            const px = eyeCx + Math.cos(a) * rEyeW;
            const py = maskDy - 0.006 * S + Math.sin(a) * rEyeH;
            const pz = maskDz + 0.006 * S - Math.pow(Math.abs(px) / (0.14 * S), 2) * 0.022 * S;
            eyeRingPts.push([px, py, pz]);
        }
        visorOffset.add(markNamedPart(makeMesh(`visor_spectacle_${tag}`, makeTaperedTube(eyeRingPts, 0.0095 * S, 16, 8, {
            closed: true, profile: 'd_trim', aspect: 1.25
        }), matTrim)));
    }

    // Central forged nasal guard + brass spine + localized runic gem
    const nasalGuard = markNamedPart(makeMesh('visor_nasal_guard', makeRoundedBox(0.036 * S, 0.112 * S, 0.016 * S, 0.006 * S, {
        segments: 2, smoothness: 2.3, taper: 1.28, taperAnchor: 'bottom'
    }), matIron));
    nasalGuard.position.set(0, maskDy - 0.016 * S, maskDz + 0.008 * S);
    nasalGuard.rotation.x = 0.12;
    visorOffset.add(nasalGuard);

    const nasalRib = makeMesh('visor_nasal_rib', makeRoundedBox(0.014 * S, 0.104 * S, 0.010 * S, 0.004 * S, 2, 2.3), matTrim);
    nasalRib.position.set(0, maskDy - 0.016 * S, maskDz + 0.016 * S);
    nasalRib.rotation.x = 0.12;
    visorOffset.add(nasalRib);

    const nasalGem = markNamedPart(makeMesh('visor_rune_core', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matRune, false));
    nasalGem.position.set(0, maskDy + 0.026 * S, maskDz + 0.019 * S);
    visorOffset.add(nasalGem);

    // 6. Optional Articulated Hinged Cheek Guards (earflap_l/r_pivot — structure knob)
    if (hasCheekGuards) {
        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingePt = evalHelmPt(sgn * 96, 2, 0.004 * S);
            const cheekPivot = markNamedPart(mountPivotAtLocal(`earflap_${tag}_pivot`, animGroup, hingePt, {
                role: 'cheek_guard',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-5, 35] } : { z: [-35, 5] },
                defaultOpenRatio: openAmount
            }));
            const cheekOffset = makeOffsetGroup(cheekPivot, `earflap_${tag}_offset`, {
                rot: [0, 0, sgn * openAmount * (18 * Math.PI / 180)]
            });

            const hingeStrap = makeMesh(`cheek_hinge_${tag}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.032 * S, 0.006 * S, 2, 2.3), matTrim);
            hingeStrap.position.set(0, 0.006 * S, 0);
            cheekOffset.add(hingeStrap);

            const plateMesh = markNamedPart(makeMesh(`cheek_plate_${tag}`, makeCurvedPatch(0.095 * S, 0.125 * S, 0.012 * S, 1.4, 0.9, {
                segX: 8, segY: 8, oval: 0.35
            }), matIron));
            plateMesh.position.set(sgn * 0.006 * S, -0.068 * S, 0.012 * S);
            plateMesh.rotation.y = sgn > 0 ? Math.PI * 0.46 : -Math.PI * 0.46;
            plateMesh.rotation.z = sgn * -0.10;
            cheekOffset.add(plateMesh);

            const cheekBoss = makeMesh(`cheek_boss_${tag}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.036 * S, 0.006 * S, 2, 2.4), matTrim);
            cheekBoss.position.set(sgn * 0.014 * S, -0.066 * S, 0.014 * S);
            cheekOffset.add(cheekBoss);

            const chinTie = makeMesh(`cheek_strap_${tag}`, makeTaperedTube([
                [sgn * 0.004 * S, -0.116 * S, 0.014 * S],
                [-sgn * 0.024 * S, -0.155 * S, 0.028 * S]
            ], [0.008 * S, 0.006 * S], 6, 6, { profile: 'strap', aspect: 0.45 }), matLeather);
            cheekOffset.add(chinTie);
        }
    }

    // 7. Standard Wearable Socket & Low-Poly Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, 0.02 * S, 0],
        radius: Math.max(L.innerRx, L.innerRz) + 0.04 * S,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_horns',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.14 * S, 0.04 * S],
        halfExtents: [(0.24 + 0.22 * L.hornSpan) * S, 0.12 * S, 0.12 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, maskDy - 0.012 * S, maskDz + 0.006 * S],
        halfExtents: [0.13 * S, 0.06 * S, 0.03 * S],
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