// Asset: shamisen_stringed_instrument | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional Japanese 3-stringed Shamisen (Mitsuo-ri sao, bowed dou, curved tenjin, 2+1 itomaki, koma, bachi & stand)
// Archetype: ergonomic_furniture | RigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'shamisen_stringed_instrument',
    name: 'Shamisen Stringed Instrument',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['musical_instrument', 'stage_display', 'acoustic_stringed'],
    sceneTags: ['shamisen', 'instrument', 'music', 'stage', 'japanese', 'traditional', 'wood', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'red_sandalwood',
            options: ['red_sandalwood', 'urushi_gold', 'sakura_ivory']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        neckLength: { type: 'number', group: 'proportion', default: 1.00, min: 0.90, max: 1.12, step: 0.04 },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        hasBachiSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.00, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Koki Sandalwood Hero',
            values: { colorway: 'red_sandalwood', accentColor: '', neckLength: 1.00, hasDisplayPlinth: true, hasBachiSet: true, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Compact Stage Frame',
            values: { colorway: 'sakura_ivory', accentColor: '', neckLength: 0.90, hasDisplayPlinth: false, hasBachiSet: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tsugaru Grand Lacquer',
            values: { colorway: 'urushi_gold', accentColor: '', neckLength: 1.12, hasDisplayPlinth: true, hasBachiSet: true, nightMode: false, scale: 1.12 }
        },
        night_or_state: {
            label: 'Stage Lantern Recital',
            values: { colorway: 'urushi_gold', accentColor: '#FF9E2C', neckLength: 1.00, hasDisplayPlinth: true, hasBachiSet: true, nightMode: true, scale: 1.04 }
        },
        alt_silhouette: {
            label: 'Sakura Recital Frame',
            values: { colorway: 'sakura_ivory', accentColor: '#E85D75', neckLength: 1.04, hasDisplayPlinth: false, hasBachiSet: true, nightMode: false, scale: 1.00 }
        }
    },
    relatedAssets: [
        'taiko_concert_drum',
        'koto_thirteen_string_zither',
        'lacquered_music_stand',
        'stage_lantern_floor_lamp'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_sandalwood', 'urushi_gold', 'sakura_ivory'], 'red_sandalwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const neckLength = clamp(options.neckLength, 0.90, 1.12, 1.00);
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const hasBachiSet = options.hasBachiSet !== undefined ? Boolean(options.hasBachiSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.00);

    setAppliedOptions({ colorway, accentColor, neckLength, hasDisplayPlinth, hasBachiSet, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_sandalwood: {
            wood: '#6B2D26',
            fingerboard: '#3A1A18',
            standWood: '#4E3222',
            skin: '#F5ECDC',
            guardPatch: '#E7D8BE',
            ivory: '#FBF3E4',
            cloth: '#B8293D',
            metal: '#D4A24C',
            strings: '#F2E5C4',
            glow: '#FF9E2C'
        },
        urushi_gold: {
            wood: '#242228',
            fingerboard: '#17151A',
            standWood: '#1F1D24',
            skin: '#F6F0E4',
            guardPatch: '#E6D9C3',
            ivory: '#F4E8D2',
            cloth: '#C93B4B',
            metal: '#E2B44B',
            strings: '#F5E7C8',
            glow: '#FFAE42'
        },
        sakura_ivory: {
            wood: '#A6634B',
            fingerboard: '#6B3A2C',
            standWood: '#8B5A3C',
            skin: '#FAF3E8',
            guardPatch: '#EEDCC6',
            ivory: '#FFF8EE',
            cloth: '#D95F76',
            metal: '#D9B166',
            strings: '#F7EEDB',
            glow: '#FFB870'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_sandalwood;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const glowHex = resolveHex(accentColor, pal.glow);

    const leanRad = -0.105;
    const cosL = Math.cos(leanRad);
    const sinL = Math.sin(leanRad);

    const douW = 0.215 * S;
    const douH = 0.228 * S;
    const douD = 0.106 * S;
    const skinProud = 0.009 * S;
    const plinthW = 0.44 * S;
    const plinthH = 0.072 * S;
    const plinthD = 0.30 * S;
    const footH = 0.016 * S;
    const cradleLift = hasDisplayPlinth ? (footH + plinthH + 0.036 * S) : (0.042 * S);
    const douCenterY = cradleLift + douH * 0.5;
    const instBaseZ = hasDisplayPlinth ? 0.025 * S : 0.045 * S;
    const saoLen = 0.62 * neckLength * S;
    const saoTopY = douH * 0.5 + saoLen;
    const pegboxLen = 0.145 * S;
    const pegTilt = -0.30;
    const yokeLocalY = douH * 0.5 + saoLen * 0.64;
    const saoD = 0.032 * S;

    const L = strictLayout({
        S,
        douW,
        douH,
        douD,
        skinProud,
        plinthW,
        plinthH,
        plinthD,
        footH,
        cradleLift,
        douCenterY,
        instBaseZ,
        leanRad,
        saoLen,
        saoW: 0.034 * S,
        saoD,
        saoTopY,
        pegboxLen,
        pegTilt,
        pegTopY: saoTopY + pegboxLen * Math.cos(pegTilt),
        pegTopZ: pegboxLen * Math.sin(pegTilt),
        komaH: 0.015 * S,
        komaY: -douH * 0.14,
        yokeLocalY,
        yokeWorldY: douCenterY + yokeLocalY * cosL - (-saoD * 0.5) * sinL,
        yokeWorldZ: instBaseZ + yokeLocalY * sinL + (-saoD * 0.5) * cosL,
        hasDisplayPlinth,
        hasBachiSet,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_shamisen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.64, metalness: 0.03, clearcoat: 0.24, clearcoatRoughness: 0.32
    });
    const matFingerboard = makeMat('mat_shamisen_fingerboard', 'wood_natural', {
        color: pal.fingerboard, roughness: 0.58, metalness: 0.03
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.72, metalness: 0.02
    });
    const matSkin = makeMat('mat_dou_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.50, metalness: 0.02, microKind: 'leather'
    });
    const matGuard = makeMat('mat_bachi_guard', 'secondary_trim', {
        color: pal.guardPatch, roughness: 0.56, metalness: 0.02, microKind: 'leather'
    });
    const matIvory = makeMat('mat_shamisen_ivory', 'primary_surface', {
        color: pal.ivory, roughness: 0.36, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.28
    });
    const matCloth = makeMat('mat_silk_brocade', 'cloth_accent', {
        color: clothHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStrings = makeMat('mat_silk_strings', 'secondary_trim', {
        color: pal.strings, roughness: 0.44, metalness: 0.08
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('decal_shamisen_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#1E1818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.round(w * 0.014));
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(212,162,76,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        for (let i = 0; i < 7; i++) {
            const cx = 56 + i * ((w - 112) / 6);
            ctx.beginPath();
            ctx.arc(cx, h - 26, 22, Math.PI, 0);
            ctx.stroke();
        }
        ctx.fillStyle = '#F3D27A';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHAMISEN', w * 0.5, h * 0.44, w - 84);
        ctx.fillStyle = '#E8C48B';
        ctx.font = '24px Georgia, serif';
        ctx.fillText('MITSUO-RI  ·  THREE STRINGS', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, transparent: false, roughness: 0.34, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_sandalwood;
        const cHex = rHex(applied.accentColor, p.cloth);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shamisen_wood) matByName.mat_shamisen_wood.color.set(p.wood);
        if (matByName.mat_shamisen_fingerboard) matByName.mat_shamisen_fingerboard.color.set(p.fingerboard);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_dou_skin) matByName.mat_dou_skin.color.set(p.skin);
        if (matByName.mat_bachi_guard) matByName.mat_bachi_guard.color.set(p.guardPatch);
        if (matByName.mat_shamisen_ivory) matByName.mat_shamisen_ivory.color.set(p.ivory);
        if (matByName.mat_silk_brocade) matByName.mat_silk_brocade.color.set(cHex);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_silk_strings) matByName.mat_silk_strings.color.set(p.strings);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(gHex);
            setDayEmissive(matByName.mat_stage_glow, gHex, 0.18);
            setNightEmissive(matByName.mat_stage_glow, gHex, 1.45);
        }
    });

    // Helper for bowed-square shamisen dou profile
    const makeBowedSquarePts = (w, h, bow) => {
        const hw = w * 0.5, hh = h * 0.5;
        return [
            [-hw * 0.88, -hh * 0.88],
            [0, -hh - bow],
            [hw * 0.88, -hh * 0.88],
            [hw + bow, 0],
            [hw * 0.88, hh * 0.88],
            [0, hh + bow],
            [-hw * 0.88, hh * 0.88],
            [-hw - bow, 0]
        ];
    };

    // ---- 1. SHAMISEN INSTRUMENT ASSEMBLY ----
    const instrumentGroup = markNamedPart(makeGroup('shamisen_instrument_group'));
    instrumentGroup.position.set(0, L.douCenterY, L.instBaseZ);
    instrumentGroup.rotation.x = L.leanRad;
    animGroup.add(instrumentGroup);

    // Resonator body (Dou) wooden rim + stretched front/back skins
    const douPts = makeBowedSquarePts(L.douW, L.douH, 0.014 * S);
    const douGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(douPts, L.douD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 4, bevelSegments: 2
    }));
    const douRim = markNamedPart(makeMesh('shamisen_dou_rim', douGeo, matWood));
    instrumentGroup.add(douRim);

    const skinPts = makeBowedSquarePts(L.douW * 0.89, L.douH * 0.89, 0.011 * S);
    const skinGeo = makeBeveledExtrude(skinPts, 0.012 * S, 0.003 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
    });
    const frontSkin = markNamedPart(makeMesh('shamisen_dou_skin_front', skinGeo, matSkin));
    frontSkin.position.set(0, 0, L.douD * 0.5 + 0.003 * S);
    const backSkin = markNamedPart(makeMesh('shamisen_dou_skin_back', skinGeo, matSkin));
    backSkin.position.set(0, 0, -L.douD * 0.5 - 0.003 * S);
    instrumentGroup.add(frontSkin, backSkin);
    skinGeo.dispose();

    // Bachi-kawa plectrum strike guard crescent on lower-right front skin
    const guardPts = [
        [-0.048 * S, -0.045 * S], [0.028 * S, -0.056 * S],
        [0.056 * S, -0.012 * S], [0.046 * S, 0.036 * S],
        [0.012 * S, 0.022 * S], [-0.022 * S, -0.008 * S]
    ];
    const guardMesh = makeMesh('shamisen_bachi_guard', makeBeveledExtrude(guardPts, 0.004 * S, 0.0012 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }), matGuard);
    guardMesh.position.set(-0.024 * S, -0.016 * S, L.douD * 0.5 + L.skinProud + 0.001 * S);
    instrumentGroup.add(guardMesh);

    // Doukake brocade silk arm guard wrapping right side & lower-right rim + rear tie cords
    const doukakeSide = markNamedPart(makeMesh('shamisen_doukake_guard', makeRoundedBox(
        0.024 * S, L.douH * 0.72, L.douD + 0.016 * S, 0.008 * S, 2, 2.3
    ), matCloth));
    doukakeSide.position.set(-L.douW * 0.5 - 0.006 * S, -0.016 * S, 0);
    const doukakeCorner = makeMesh('shamisen_doukake_corner', makeRoundedBox(
        L.douW * 0.36, 0.022 * S, L.douD + 0.016 * S, 0.007 * S, 2, 2.3
    ), matCloth);
    doukakeCorner.position.set(-L.douW * 0.34, -L.douH * 0.5 - 0.005 * S, 0);
    instrumentGroup.add(doukakeSide, doukakeCorner);

    // Rear braided silk tie cords (doukake-himo) across back of dou for back-3/4 polish
    const rCord = 0.0038 * S;
    const cordTopPts = [
        [-L.douW * 0.52, L.douH * 0.24, -L.douD * 0.44],
        [-L.douW * 0.16, L.douH * 0.36, -L.douD * 0.58],
        [0.0, L.douH * 0.52, -L.douD * 0.46],
        [0.0, L.douH * 0.54, 0.0]
    ];
    const cordBotPts = [
        [-L.douW * 0.44, -L.douH * 0.48, -L.douD * 0.46],
        [-L.douW * 0.18, -L.douH * 0.58, -L.douD * 0.54],
        [0.0, -L.douH * 0.56, -L.douD * 0.18]
    ];
    const cordTop = makeMesh('shamisen_doukake_cord_top', makeTaperedTube(cordTopPts, rCord, 12, 6), matCloth);
    const cordBot = makeMesh('shamisen_doukake_cord_bot', makeTaperedTube(cordBotPts, rCord, 10, 6), matCloth);
    instrumentGroup.add(cordTop, cordBot);

    // Tailpiece (Nakagosaki) & braided silk Neo string anchor at base of dou
    const nakago = makeMesh('shamisen_nakagosaki', bakeConvexEdgeHighlight(makeRoundedBox(
        0.028 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.4
    )), matWood);
    nakago.position.set(0, -L.douH * 0.5 - 0.014 * S, 0);
    const neoWrap = makeMesh('shamisen_neo_cord', makeTaperedTube([
        [-0.018 * S, -L.douH * 0.5 - 0.016 * S, 0.008 * S],
        [0, -L.douH * 0.5 - 0.022 * S, L.douD * 0.48],
        [0.018 * S, -L.douH * 0.5 - 0.016 * S, 0.008 * S]
    ], 0.0065 * S, 10, 8), matCloth);
    const neoAnchor = makeMesh('shamisen_neo_knot', makeRoundedBox(
        0.034 * S, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.2
    ), matCloth);
    neoAnchor.position.set(0, -L.douH * 0.5 - 0.012 * S, L.douD * 0.46);
    instrumentGroup.add(nakago, neoWrap, neoAnchor);

    // Bridge (Koma) on front drumhead
    const komaPts = [
        [-0.034 * S, 0], [0.034 * S, 0],
        [0.026 * S, L.komaH], [-0.026 * S, L.komaH]
    ];
    const komaMesh = markNamedPart(makeMesh('shamisen_koma_bridge', bakeConvexEdgeHighlight(makeBeveledExtrude(
        komaPts, 0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    )), matIvory));
    komaMesh.rotation.x = Math.PI * 0.5;
    komaMesh.position.set(0, L.komaY, L.douD * 0.5 + L.skinProud + 0.001 * S);
    instrumentGroup.add(komaMesh);

    // Pigeon-breast neck heel collar (Hatomune)
    const hatomuneGeo = makeLatheProfile([
        [0, 0], [0.030 * S, 0], [0.026 * S, 0.018 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]
    ], 12, [1.0, 1.0, 0.92]);
    const hatomune = makeMesh('shamisen_hatomune_heel', hatomuneGeo, matWood);
    hatomune.position.set(0, L.douH * 0.5 - 0.004 * S, 0);
    instrumentGroup.add(hatomune);
    hatomuneGeo.dispose();

    // Long 3-section fretless neck (Sao) + darker fingerboard face + 2 gold Mitsuo-ri joinery bands
    const saoMesh = markNamedPart(makeMesh('shamisen_sao_neck', bakeConvexEdgeHighlight(makeRoundedBox(
        L.saoW, L.saoLen + 0.016 * S, L.saoD, 0.008 * S, { segments: 2, smoothness: 2.4, taper: 0.88 }
    )), matWood));
    saoMesh.position.set(0, L.douH * 0.5 + L.saoLen * 0.5, 0);

    const fingerboard = makeMesh('shamisen_fingerboard', makeRoundedBox(
        L.saoW * 0.82, L.saoLen - 0.012 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.5, taper: 0.88 }
    ), matFingerboard);
    fingerboard.position.set(0, L.douH * 0.5 + L.saoLen * 0.5, L.saoD * 0.48);
    instrumentGroup.add(saoMesh, fingerboard);

    for (const [idx, frac] of [0.33, 0.67].entries()) {
        const bandY = L.douH * 0.5 + L.saoLen * frac;
        const tW = L.saoW * (1 - 0.12 * frac) + 0.004 * S;
        const tD = L.saoD * (1 - 0.12 * frac) + 0.004 * S;
        const band = makeMesh(`shamisen_mitsuori_band_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(
            tW, 0.008 * S, tD, 0.002 * S, 1, 2.5
        )), matMetal);
        band.position.set(0, bandY, 0);
        instrumentGroup.add(band);
    }

    // Upper nut (Kamikoma)
    const kamikoma = makeMesh('shamisen_kamikoma_nut', bakeConvexEdgeHighlight(makeRoundedBox(
        L.saoW * 0.92, 0.010 * S, 0.014 * S, 0.0025 * S, 1, 2.5
    )), matMetal);
    kamikoma.position.set(0, L.saoTopY + 0.004 * S, L.saoD * 0.46);
    instrumentGroup.add(kamikoma);

    // Slotted pegbox (Itogura) angled gracefully backward (-Z)
    const pegboxGroup = markNamedPart(makeGroup('shamisen_itogura_group'));
    pegboxGroup.position.set(0, L.saoTopY, 0);
    pegboxGroup.rotation.x = L.pegTilt;
    instrumentGroup.add(pegboxGroup);

    const pegbox = markNamedPart(makeMesh('shamisen_itogura_pegbox', makeRecessedPanel(
        L.saoW * 1.10, L.pegboxLen, L.saoD * 1.15, 0.008 * S, L.saoD * 0.68, 0.004 * S, { upAxis: '+z' }
    ), matWood));
    pegbox.position.set(0, L.pegboxLen * 0.5, 0);
    pegboxGroup.add(pegbox);

    // Three authentic asymmetric Itomaki tuning pegs (2 on viewer-left -X, 1 on viewer-right +X)
    const rPegShaft = 0.0055 * S;
    const pegGeo = makeLatheProfile([
        [0, 0],
        [rPegShaft, 0],
        [rPegShaft * 1.25, 0.044 * S],
        [0.012 * S, 0.088 * S],
        [0.0135 * S, 0.114 * S],
        [0.008 * S, 0.124 * S],
        [0, 0.126 * S]
    ], 8);
    const pegCapGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.0075 * S, 0.010 * S], [0, 0.012 * S]
    ], 8);

    const pegSpecs = [
        { name: 'shamisen_itomaki_1', yFrac: 0.28, sgn: -1 },
        { name: 'shamisen_itomaki_2', yFrac: 0.54, sgn: 1 },
        { name: 'shamisen_itomaki_3', yFrac: 0.80, sgn: -1 }
    ];
    for (const ps of pegSpecs) {
        const py = L.pegboxLen * ps.yFrac;
        const peg = markNamedPart(makeMesh(ps.name, pegGeo, matIvory));
        peg.position.set(-ps.sgn * L.saoW * 0.45, py, 0);
        peg.rotation.z = ps.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        const tipCap = makeMesh(`${ps.name}_cap`, pegCapGeo, matMetal);
        tipCap.position.set(ps.sgn * (0.126 * S - L.saoW * 0.45), py, 0);
        tipCap.rotation.z = ps.sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        pegboxGroup.add(peg, tipCap);
    }
    pegGeo.dispose();
    pegCapGeo.dispose();

    // Iconic curved Tenjin scroll head arcing backward (-Z)
    const tenjinPts = [
        [0, L.pegTopY - 0.010 * S, L.pegTopZ + 0.006 * S],
        [0, L.pegTopY + 0.032 * S, L.pegTopZ - 0.016 * S],
        [0, L.pegTopY + 0.052 * S, L.pegTopZ - 0.054 * S],
        [0, L.pegTopY + 0.042 * S, L.pegTopZ - 0.090 * S],
        [0, L.pegTopY + 0.016 * S, L.pegTopZ - 0.110 * S]
    ];
    const tenjinStations = [
        { t: 0.00, profile: 'rect', scaleX: L.saoW * 0.56, scaleY: L.saoD * 0.55 },
        { t: 0.35, profile: 'rect', scaleX: L.saoW * 0.62, scaleY: L.saoD * 0.46 },
        { t: 0.72, profile: 'rect', scaleX: L.saoW * 0.74, scaleY: L.saoD * 0.34 },
        { t: 1.00, profile: 'rect', scaleX: L.saoW * 0.86, scaleY: L.saoD * 0.22 }
    ];
    const tenjinMesh = markNamedPart(makeMesh('shamisen_tenjin_scroll', bakeConvexEdgeHighlight(makeLoftSurface(
        tenjinPts, tenjinStations, { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
    )), matWood));
    const tenjinTip = makeMesh('shamisen_tenjin_gold_tip', bakeConvexEdgeHighlight(makeRoundedBox(
        L.saoW * 1.65, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5
    )), matMetal);
    tenjinTip.position.set(0, L.pegTopY + 0.015 * S, L.pegTopZ - 0.111 * S);
    tenjinTip.rotation.x = 0.65;
    instrumentGroup.add(tenjinMesh, tenjinTip);

    // Three tensioned silk strings (Ichi, Ni, San-no-ito) from Neo -> Koma -> Kamikoma -> Itogura
    const stringSpecs = [
        { idx: 1, xKoma: -0.012 * S, xNut: -0.0075 * S, rStr: 0.0024 * S, pegFrac: 0.28 },
        { idx: 2, xKoma: 0.0, xNut: 0.0, rStr: 0.0019 * S, pegFrac: 0.54 },
        { idx: 3, xKoma: 0.012 * S, xNut: 0.0075 * S, rStr: 0.0015 * S, pegFrac: 0.80 }
    ];
    const komaCrestZ = L.douD * 0.5 + L.skinProud + L.komaH;
    const nutCrestZ = L.saoD * 0.46 + 0.007 * S;
    const neoZ = L.douD * 0.48;
    const neoY = -L.douH * 0.5 - 0.010 * S;

    for (const ss of stringSpecs) {
        const pNeo = [ss.xKoma * 0.55, neoY, neoZ];
        const pKoma = [ss.xKoma, L.komaY, komaCrestZ];
        const pNut = [ss.xNut, L.saoTopY + 0.004 * S, nutCrestZ];
        const pegY = L.saoTopY + L.pegboxLen * ss.pegFrac * Math.cos(L.pegTilt);
        const pegZ = L.pegboxLen * ss.pegFrac * Math.sin(L.pegTilt);
        const pPeg = [ss.xNut * 0.85, pegY, pegZ];
        makeStrutBetween(`shamisen_string_${ss.idx}_low`, pNeo, pKoma, ss.rStr, matStrings, { parent: instrumentGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`shamisen_string_${ss.idx}_mid`, pKoma, pNut, ss.rStr, matStrings, { parent: instrumentGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
        makeStrutBetween(`shamisen_string_${ss.idx}_top`, pNut, pPeg, ss.rStr, matStrings, { parent: instrumentGroup, embed: 0.003 * S, radialSeg: 6, shadow: false });
    }

    // ---- 2. TRADITIONAL DISPLAY STAND (SHAMISEN-TATE) OR MINIMALIST STAGE FRAME ----
    const standGroup = markNamedPart(makeGroup('shamisen_stand_group'));
    animGroup.add(standGroup);

    if (L.hasDisplayPlinth) {
        // Tiered lacquered hardwood plinth + 4 brass feet
        const plinthBase = markNamedPart(makeMesh('stand_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(
            L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smoothness
        )), matStandWood));
        plinthBase.position.set(0, L.footH + L.plinthH * 0.5, 0);
        standGroup.add(plinthBase);

        const plinthTier = makeMesh('stand_plinth_tier', makeRoundedBox(
            L.plinthW * 0.86, 0.018 * S, L.plinthD * 0.82, 0.006 * S, 2, 2.4
        ), matStandWood);
        plinthTier.position.set(0, L.footH + L.plinthH + 0.009 * S, 0);
        standGroup.add(plinthTier);

        // Localized warm stage-lantern glow strip recessed along front plinth cove
        const glowStrip = makeMesh('stand_lantern_cove', makeRoundedBox(
            L.plinthW * 0.62, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4
        ), matGlow, false);
        glowStrip.position.set(0, L.footH + L.plinthH + 0.005 * S, L.plinthD * 0.41 + 0.003 * S);
        standGroup.add(glowStrip);

        // Front brass-framed nameplate plaque mounted strictly in front of plinth
        const plaqueFrame = makeMesh('stand_nameplate_frame', bakeConvexEdgeHighlight(makeRoundedBox(
            0.165 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.5
        )), matMetal);
        mountOnBounds(plaqueFrame, plinthBase, '+z', 0.002 * S, [0, 0, 0], standGroup);
        mountSurfaceDecal('stand_nameplate_decal', plaqueFrame, plaqueDecalMat, [0.148 * S, 0.038 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        // Recessed rear architectural panel on plinth (-Z) for back-3/4 detail
        const rearPanel = makeMesh('stand_rear_recess', makeRecessedPanel(
            L.plinthW * 0.72, L.plinthH * 0.66, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' }
        ), matStandWood);
        rearPanel.position.set(0, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
        standGroup.add(rearPanel);

        // 4 turned brass corner feet grounded cleanly on y = 0
        const footGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.022 * S, L.footH * 0.65], [0.020 * S, L.footH], [0, L.footH]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const foot = makeMesh(`stand_foot_${tag}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Velvet-lined bottom cradle hugging the dou resonator
        const cradlePad = markNamedPart(makeMesh('stand_dou_cradle', makeRecessedPanel(
            L.douW * 0.88, 0.036 * S, L.douD + 0.028 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }
        ), matCloth));
        cradlePad.position.set(0, L.footH + L.plinthH + 0.026 * S, L.instBaseZ);
        standGroup.add(cradlePad);

        // Twin vertical sculpted stand posts + cross-stretcher + upper velvet neck yoke
        const postX = 0.095 * S;
        const postZ = L.yokeWorldZ - 0.024 * S;
        const postBaseY = L.footH + L.plinthH;
        const postTopY = L.yokeWorldY + 0.032 * S;
        const postH = postTopY - postBaseY;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`stand_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(
                0.026 * S, postH, 0.026 * S, 0.006 * S, 2, 2.4
            )), matStandWood));
            post.position.set(sgn * postX, postBaseY + postH * 0.5, postZ);
            const finial = makeMesh(`stand_post_finial_${tag}`, makeRoundedBox(
                0.032 * S, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.4
            ), matMetal);
            finial.position.set(sgn * postX, postTopY + 0.004 * S, postZ);
            standGroup.add(post, finial);
        }

        const midBarY = postBaseY + postH * 0.44;
        const midBar = makeMesh('stand_mid_stretcher', makeRoundedBox(
            postX * 2 + 0.02 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.4
        ), matStandWood);
        midBar.position.set(0, midBarY, postZ);
        const topBar = makeMesh('stand_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(
            postX * 2 + 0.04 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4
        )), matStandWood);
        topBar.position.set(0, L.yokeWorldY, postZ);
        standGroup.add(midBar, topBar);

        // Velvet-lined U-yoke embracing the sao neck
        const yokeBack = makeMesh('stand_neck_yoke_pad', makeRoundedBox(
            L.saoW + 0.024 * S, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.3
        ), matCloth);
        yokeBack.position.set(0, L.yokeWorldY, L.yokeWorldZ - 0.006 * S);
        standGroup.add(yokeBack);
        for (const sgn of [-1, 1]) {
            const fork = makeMesh(`stand_neck_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(
                0.012 * S, 0.024 * S, 0.034 * S, 0.004 * S, 1, 2.3
            ), matCloth);
            fork.position.set(sgn * (L.saoW * 0.5 + 0.007 * S), L.yokeWorldY, L.yokeWorldZ + 0.010 * S);
            standGroup.add(fork);
        }
    } else {
        // Minimalist stage A-frame wooden stand grounded cleanly at y = 0
        const footY = 0.014 * S;
        const baseW = 0.28 * S;
        const rearFootZ = L.yokeWorldZ - 0.18 * S;
        const frontBar = markNamedPart(makeMesh('stage_frame_front_bar', bakeConvexEdgeHighlight(makeRoundedBox(
            baseW, 0.028 * S, 0.044 * S, 0.007 * S, 2, 2.4
        )), matStandWood));
        frontBar.position.set(0, footY, L.instBaseZ);
        const cradlePad = makeMesh('stage_frame_pad', makeRoundedBox(
            L.douW * 0.78, 0.022 * S, 0.056 * S, 0.006 * S, 2, 2.3
        ), matCloth);
        cradlePad.position.set(0, footY + 0.022 * S, L.instBaseZ);
        const rearFoot = makeMesh('stage_frame_rear_foot', makeRoundedBox(
            0.12 * S, 0.024 * S, 0.036 * S, 0.006 * S, 1, 2.4
        ), matStandWood);
        rearFoot.position.set(0, 0.012 * S, rearFootZ);
        const yokePad = makeMesh('stage_frame_yoke', makeRoundedBox(
            L.saoW + 0.026 * S, 0.028 * S, 0.028 * S, 0.007 * S, 2, 2.3
        ), matCloth);
        yokePad.position.set(0, L.yokeWorldY, L.yokeWorldZ - 0.008 * S);
        standGroup.add(frontBar, cradlePad, rearFoot, yokePad);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`stage_frame_leg_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (baseW * 0.42), footY, L.instBaseZ],
                [sgn * 0.022 * S, L.yokeWorldY, L.yokeWorldZ - 0.012 * S],
                0.013 * S, matStandWood, { parent: standGroup, embed: 0.010 * S }
            );
        }
        makeStrutBetween('stage_frame_rear_strut',
            [0, 0.014 * S, rearFootZ],
            [0, L.yokeWorldY, L.yokeWorldZ - 0.014 * S],
            0.014 * S, matStandWood, { parent: standGroup, embed: 0.010 * S }
        );
    }

    // ---- 3. OPTIONAL GINKGO-LEAF BACHI PLECTRUM & SPARE KOMA SET ----
    if (L.hasBachiSet) {
        const bachiGroup = markNamedPart(makeGroup('shamisen_bachi_set'));
        const bachiBaseY = L.hasDisplayPlinth ? (L.footH + L.plinthH + 0.016 * S) : 0.014 * S;
        const bachiX = L.hasDisplayPlinth ? (L.plinthW * 0.34) : (0.19 * S);
        const bachiZ = L.hasDisplayPlinth ? 0.035 * S : (L.instBaseZ - 0.02 * S);

        // Rest block seated on plinth or floor
        const restBlock = makeMesh('bachi_rest_block', bakeConvexEdgeHighlight(makeRoundedBox(
            0.068 * S, 0.028 * S, 0.068 * S, 0.007 * S, 2, 2.4
        )), matStandWood);
        restBlock.position.set(bachiX, bachiBaseY + 0.010 * S, bachiZ);
        bachiGroup.add(restBlock);

        // Iconic ginkgo-leaf Bachi plectrum resting upright-angled in cradle
        const bachiPts = [
            [-0.014 * S, 0],
            [0.014 * S, 0],
            [0.017 * S, 0.095 * S],
            [0.056 * S, 0.175 * S],
            [0.048 * S, 0.196 * S],
            [0, 0.204 * S],
            [-0.048 * S, 0.196 * S],
            [-0.056 * S, 0.175 * S],
            [-0.017 * S, 0.095 * S]
        ];
        const bachiMesh = markNamedPart(makeMesh('shamisen_bachi_plectrum', bakeConvexEdgeHighlight(makeBeveledExtrude(
            bachiPts, 0.014 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
        )), matIvory));
        bachiMesh.position.set(bachiX, bachiBaseY + 0.018 * S, bachiZ);
        bachiMesh.rotation.set(-0.22, -0.35, -0.14);

        const bachiCollar = makeMesh('bachi_handle_collar', makeRoundedBox(
            0.032 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4
        ), matMetal);
        bachiCollar.position.set(bachiX, bachiBaseY + 0.022 * S, bachiZ);
        bachiCollar.rotation.set(-0.22, -0.35, -0.14);
        bachiGroup.add(bachiMesh, bachiCollar);

        // Spare Koma bridge resting on opposite plinth corner when full plinth is active
        if (L.hasDisplayPlinth) {
            const spareKoma = makeMesh('shamisen_spare_koma', makeBeveledExtrude(
                komaPts, 0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
            ), matIvory);
            spareKoma.position.set(-L.plinthW * 0.34, L.footH + L.plinthH + 0.018 * S, 0.048 * S);
            spareKoma.rotation.y = 0.28;
            bachiGroup.add(spareKoma);
        }
        animGroup.add(bachiGroup);
    }

    // ---- 4. SOCKETS & ANALYTICAL COLLIDERS ----
    addSocket('tabletop_center', animGroup, [0, L.hasDisplayPlinth ? (L.footH + L.plinthH + 0.018 * S) : 0.028 * S, L.instBaseZ], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', animGroup, [L.hasDisplayPlinth ? L.plinthW * 0.34 : 0.19 * S, L.hasDisplayPlinth ? (L.footH + L.plinthH + 0.018 * S) : 0.014 * S, 0.035 * S], [0, 0, 0], {
        accepts: ['prop_small', 'tool']
    });
    addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['character_rider', 'vfx_status']
    });

    addAutoCollider(standGroup, { name: 'col_shamisen_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(instrumentGroup, { name: 'col_shamisen_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}