// Asset: ceramic_sake_flask | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese ceramic tokkuri sake flask with kintsugi accents, braided mizuhiki cord, wooden tag, and optional ochoko cup & hinoki tray.

export const meta = {
    id: 'ceramic_sake_flask',
    name: 'Ceramic Sake Flask',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tableware_prop'],
    sceneTags: ['sake', 'tokkuri', 'ceramic', 'flask', 'japanese', 'food', 'drink', 'pickup', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'celadon_ivory', options: ['celadon_ivory', 'indigo_sometsuke', 'kuro_raku'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        hasOchokoCup: { type: 'boolean', group: 'structure', default: true },
        hasNeckCordTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Celadon Sake Set',
            values: { glazeStyle: 'celadon_ivory', accentColor: '', bodyHeight: 0.34, hasOchokoCup: true, hasNeckCordTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solo Sometsuke Flask',
            values: { glazeStyle: 'indigo_sometsuke', accentColor: '', bodyHeight: 0.26, hasOchokoCup: false, hasNeckCordTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Kuro-Raku Service',
            values: { glazeStyle: 'kuro_raku', accentColor: '', bodyHeight: 0.44, hasOchokoCup: true, hasNeckCordTag: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Izakaya Lantern Glow',
            values: { glazeStyle: 'kuro_raku', accentColor: '#FF9E2C', bodyHeight: 0.36, hasOchokoCup: true, hasNeckCordTag: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ceremonial Tagged Tokkuri',
            values: { glazeStyle: 'indigo_sometsuke', accentColor: '#C93B4B', bodyHeight: 0.32, hasOchokoCup: false, hasNeckCordTag: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wooden_masu_sake_cup', 'lacquer_bento_box', 'ceramic_matcha_bowl', 'bamboo_sushi_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, smooth01, lodSeg,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['celadon_ivory', 'indigo_sometsuke', 'kuro_raku'], 'celadon_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeightRaw = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
    const hasOchokoCup = options.hasOchokoCup !== undefined ? Boolean(options.hasOchokoCup) : true;
    const hasNeckCordTag = options.hasNeckCordTag !== undefined ? Boolean(options.hasNeckCordTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, bodyHeight: bodyHeightRaw, hasOchokoCup, hasNeckCordTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        celadon_ivory: {
            body: '#E8E3D2',
            shoulder: '#6E9B87',
            clay: '#A6876B',
            cord: '#C93B4B',
            gold: '#D4A24C',
            wood: '#B88754',
            woodDark: '#6E4726',
            sake: '#F2E5B8',
            seal: '#C93B4B'
        },
        indigo_sometsuke: {
            body: '#F0EFEA',
            shoulder: '#2A4C7D',
            clay: '#9E8570',
            cord: '#B8333E',
            gold: '#D8AB54',
            wood: '#A97848',
            woodDark: '#5A3A22',
            sake: '#EFE3B5',
            seal: '#C93B4B'
        },
        kuro_raku: {
            body: '#32353B',
            shoulder: '#5E3A2A',
            clay: '#6E5A4C',
            cord: '#D4A24C',
            gold: '#E2B455',
            wood: '#7A5130',
            woodDark: '#472E1B',
            sake: '#F6E2A0',
            seal: '#E05A3C'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.celadon_ivory;
    const accentHex = resolveHex(accentColor, pal.cord);
    const sealHex = resolveHex(accentColor, pal.seal);

    const bodyH = bodyHeightRaw * S;
    const rBelly = clamp(0.104 + (bodyHeightRaw - 0.34) * 0.14, 0.088, 0.125, 0.104) * S;
    const rNeck = rBelly * 0.295;
    const rLip = rNeck * 1.44;
    const rFoot = rBelly * 0.56;
    const footH = 0.020 * S;
    const rCup = 0.048 * S;
    const cupH = 0.068 * S;
    const trayDeckY = hasOchokoCup ? 0.026 * S : 0.012 * S;
    const pairGap = 0.032 * S;
    const pairSpan = rBelly * 2 + rCup * 2 + pairGap;
    const flaskX = hasOchokoCup ? -pairSpan * 0.5 + rBelly : 0;
    const flaskZ = hasOchokoCup ? -0.008 * S : 0;
    const cupX = hasOchokoCup ? pairSpan * 0.5 - rCup : 0;
    const cupZ = hasOchokoCup ? 0.026 * S : 0;

    const L = strictLayout({
        S, bodyH, rBelly, rNeck, rLip, rFoot, footH,
        rCup, cupH, trayDeckY, flaskX, flaskZ, cupX, cupZ,
        trayW: pairSpan + 0.076 * S,
        trayD: rBelly * 2 + 0.076 * S,
        rCoaster: rBelly * 0.78,
        bellyPeakY: bodyH * 0.42,
        shoulderTopY: bodyH * 0.72,
        neckTopY: bodyH * 0.90,
        hasOchokoCup, hasNeckCordTag
    });

    const matBody = makeMat('mat_ceramic_body', 'primary_surface', {
        color: pal.body, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matShoulder = makeMat('mat_ceramic_shoulder', 'secondary_trim', {
        color: pal.shoulder, roughness: 0.18, metalness: 0.05,
        clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matClay = makeMat('mat_raw_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_hinoki_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_tray_trim', 'wood_natural', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.03,
        microKind: 'wood'
    });
    const matCord = makeMat('mat_mizuhiki_cord', 'cloth_accent', {
        color: accentHex, roughness: 0.78, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matKintsugi = makeMat('mat_kintsugi_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSealGlow = makeMat('mat_hanko_seal', 'emissive_core', {
        color: sealHex, roughness: 0.26, metalness: 0.08,
        emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: sealHex, dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matSake = makeMat('mat_sake_liquid', 'glass_clear', {
        color: pal.sake, roughness: 0.09, metalness: 0.06,
        transparent: false,
        emissive: '#FFBE6B', emissiveIntensity: nightMode ? 0.55 : 0.04,
        dayEmissive: '#FFBE6B', dayEmissiveIntensity: 0.04,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matThroat = makeMat('mat_flask_throat', 'secondary_trim', {
        color: '#23201E', roughness: 0.42, metalness: 0.04
    });

    const crestDecalMat = makeCanvasDecal('mat_flask_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#2B2623';
        ctx.font = `700 ${Math.round(w * 0.34)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('酒', cx, cy + h * 0.02, w * 0.62);
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.32, metalness: 0.04 });

    const tagDecalMat = makeCanvasDecal('mat_tag_calligraphy', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(4, w * 0.05);
        ctx.strokeRect(w * 0.10, h * 0.07, w * 0.80, h * 0.86);

        ctx.fillStyle = '#231D18';
        ctx.font = `700 ${Math.round(w * 0.38)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('吟', w * 0.5, h * 0.33, w * 0.64);
        ctx.fillText('醸', w * 0.5, h * 0.63, w * 0.64);

        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.38, h * 0.77, w * 0.24, h * 0.11);
    }, { width: 128, height: 256, transparent: true, roughness: 0.68, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.celadon_ivory;
        const cHex = rHex(applied.accentColor, p.cord);
        const sHex = rHex(applied.accentColor, p.seal);
        if (matByName.mat_ceramic_body) matByName.mat_ceramic_body.color.set(p.body);
        if (matByName.mat_ceramic_shoulder) matByName.mat_ceramic_shoulder.color.set(p.shoulder);
        if (matByName.mat_raw_clay) matByName.mat_raw_clay.color.set(p.clay);
        if (matByName.mat_hinoki_wood) matByName.mat_hinoki_wood.color.set(p.wood);
        if (matByName.mat_tray_trim) matByName.mat_tray_trim.color.set(p.woodDark);
        if (matByName.mat_mizuhiki_cord) matByName.mat_mizuhiki_cord.color.set(cHex);
        if (matByName.mat_kintsugi_gold) matByName.mat_kintsugi_gold.color.set(p.gold);
        if (matByName.mat_sake_liquid) {
            matByName.mat_sake_liquid.color.set(p.sake);
            setDayEmissive(matByName.mat_sake_liquid, '#FFBE6B', 0.04);
            setNightEmissive(matByName.mat_sake_liquid, rHex(applied.accentColor, '#FF9E2C'), 0.55);
        }
        if (matByName.mat_hanko_seal) {
            matByName.mat_hanko_seal.color.set(sHex);
            setDayEmissive(matByName.mat_hanko_seal, sHex, 0.12);
            setNightEmissive(matByName.mat_hanko_seal, rHex(applied.accentColor, '#FF9E2C'), 1.25);
        }
    });

    const evalFlaskR = (y) => {
        if (y <= L.footH) {
            const t = clamp(y / L.footH, 0, 1, 0);
            return L.rFoot * (0.94 + 0.06 * t);
        }
        if (y <= L.bellyPeakY) {
            const t = smooth01((y - L.footH) / (L.bellyPeakY - L.footH));
            return L.rFoot + (L.rBelly - L.rFoot) * Math.pow(t, 0.78);
        }
        if (y <= L.shoulderTopY) {
            const t = smooth01((y - L.bellyPeakY) / (L.shoulderTopY - L.bellyPeakY));
            return L.rBelly + (L.rNeck * 1.12 - L.rBelly) * Math.pow(t, 1.15);
        }
        if (y <= L.neckTopY) {
            const t = smooth01((y - L.shoulderTopY) / (L.neckTopY - L.shoulderTopY));
            const pinch = Math.sin(t * Math.PI) * (L.rNeck * 0.12);
            return L.rNeck * (1.12 - 0.12 * t) - pinch;
        }
        const t = smooth01((y - L.neckTopY) / Math.max(0.001, L.bodyH - L.neckTopY));
        return L.rNeck + (L.rLip - L.rNeck) * Math.pow(t, 1.25);
    };

    const trayGroup = makeGroup('sake_base_group');
    animGroup.add(trayGroup);

    if (hasOchokoCup) {
        const footHBar = 0.012 * S;
        const deckThick = 0.014 * S;
        const trayDeckGeo = makeRecessedPanel(L.trayW, deckThick + 0.008 * S, L.trayD, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
        const trayDeck = markNamedPart(makeMesh('sake_tray_deck', trayDeckGeo, matWood));
        trayDeck.position.set(0, footHBar + (deckThick + 0.008 * S) * 0.5 - 0.002 * S, 0);
        trayGroup.add(trayDeck);
        trayDeckGeo.dispose();

        const getaGeo = makeRoundedBox(0.028 * S, footHBar, L.trayD * 0.82, 0.004 * S, 1, 2.3);
        for (const [side, sx] of [['l', -1], ['r', 1]]) {
            const geta = makeMesh(`sake_tray_foot_${side}`, getaGeo, matWoodDark);
            geta.position.set(sx * (L.trayW * 0.34), footHBar * 0.5, 0);
            trayGroup.add(geta);
        }
        getaGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, L.trayD * 0.44, 0.004 * S, 1, 2.4));
        for (const [side, sx] of [['l', -1], ['r', 1]]) {
            const hMesh = makeMesh(`sake_tray_handle_${side}`, handleGeo, matKintsugi);
            hMesh.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.trayDeckY + 0.002 * S, 0);
            trayGroup.add(hMesh);
        }
        handleGeo.dispose();
    } else {
        const coasterGeo = makeLatheProfile([
            [0, 0], [L.rCoaster * 0.94, 0], [L.rCoaster, 0.005 * S],
            [L.rCoaster, L.trayDeckY], [L.rCoaster * 0.88, L.trayDeckY + 0.002 * S], [0, L.trayDeckY]
        ], lodSeg(20, 12));
        trayGroup.add(markNamedPart(makeMesh('flask_base_coaster', coasterGeo, matWood)));
        coasterGeo.dispose();
    }

    const flaskGroup = makeGroup('sake_flask_group');
    flaskGroup.position.set(L.flaskX, L.trayDeckY - 0.002 * S, L.flaskZ);
    animGroup.add(flaskGroup);

    const latheSeg = lodSeg(24, 14);
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.94, 0], [L.rFoot, L.footH * 0.55],
        [L.rFoot * 1.03, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], latheSeg);
    flaskGroup.add(markNamedPart(makeMesh('flask_clay_foot', footGeo, matClay)));
    footGeo.dispose();

    const bodyPts = [[0, L.footH]];
    const bodySteps = 18;
    for (let i = 0; i <= bodySteps; i++) {
        const y = L.footH + (i / bodySteps) * (L.bodyH - L.footH);
        bodyPts.push([evalFlaskR(y), y]);
    }
    bodyPts.push([L.rLip * 0.78, L.bodyH + 0.004 * S]);
    bodyPts.push([L.rNeck * 0.66, L.neckTopY]);
    bodyPts.push([0, L.neckTopY]);
    const bodyGeo = makeLatheProfile(bodyPts, latheSeg);
    const bodyMesh = markNamedPart(makeMesh('flask_ceramic_body', bodyGeo, matBody));
    flaskGroup.add(bodyMesh);
    bodyGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, L.neckTopY + 0.002 * S], [L.rNeck * 0.64, L.neckTopY + 0.002 * S],
        [L.rLip * 0.74, L.bodyH + 0.002 * S], [0, L.bodyH - 0.006 * S]
    ], lodSeg(14, 10));
    flaskGroup.add(makeMesh('flask_inner_throat', throatGeo, matThroat, false));
    throatGeo.dispose();

    const glazeStartY = L.bodyH * 0.55;
    const glazeEndY = L.bodyH * 0.96;
    const glazePts = [];
    const glazeSteps = 10;
    const glazeStepR = 0.0048 * S;
    glazePts.push([evalFlaskR(glazeStartY) - 0.002 * S, glazeStartY]);
    for (let i = 0; i <= glazeSteps; i++) {
        const y = glazeStartY + (i / glazeSteps) * (glazeEndY - glazeStartY);
        glazePts.push([evalFlaskR(y) + glazeStepR, y]);
    }
    glazePts.push([evalFlaskR(glazeEndY) - 0.002 * S, glazeEndY]);
    const glazeGeo = makeLatheProfile(glazePts, latheSeg);
    flaskGroup.add(markNamedPart(makeMesh('flask_shoulder_glaze', glazeGeo, matShoulder)));
    glazeGeo.dispose();

    const ringDefs = [
        ['flask_belly_band_lower', L.bodyH * 0.25, 0.0055 * S, 0.0050 * S, matKintsugi],
        ['flask_neck_ring_lower', L.shoulderTopY + 0.008 * S, 0.0065 * S, 0.0062 * S, matKintsugi],
        ['flask_neck_ring_upper', L.neckTopY - 0.004 * S, 0.0055 * S, 0.0058 * S, matKintsugi]
    ];
    for (const [rName, rY, rH, rOut, rMat] of ringDefs) {
        const rBase = evalFlaskR(rY);
        const rGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBase - 0.001 * S, rY - rH * 0.5],
            [rBase + rOut, rY - rH * 0.35],
            [rBase + rOut, rY + rH * 0.35],
            [rBase - 0.001 * S, rY + rH * 0.5]
        ], lodSeg(18, 12)));
        flaskGroup.add(makeMesh(rName, rGeo, rMat));
        rGeo.dispose();
    }

    const dripGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const dripY = glazeStartY - 0.003 * S - (i % 2) * 0.006 * S;
        const dripR = evalFlaskR(dripY) + 0.004 * S;
        const drip = makeMesh(`flask_shoulder_bead_${i + 1}`, dripGeo, matShoulder);
        drip.position.set(Math.sin(ang) * dripR, dripY, Math.cos(ang) * dripR);
        drip.scale.set(0.95, 1.45, 0.95);
        flaskGroup.add(drip);
    }
    dripGeo.dispose();

    const seamPts = [];
    for (let i = 0; i <= 7; i++) {
        const t = i / 7;
        const y = L.bodyH * (0.28 + t * 0.40);
        const ang = Math.PI * (0.72 + t * 0.34) + Math.sin(t * Math.PI * 2) * 0.08;
        const r = evalFlaskR(y) + (y >= glazeStartY ? glazeStepR : 0) + 0.0025 * S;
        seamPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
    }
    const seamGeo = makeTaperedTube(seamPts, [0.0028 * S, 0.0042 * S, 0.0032 * S], 10, 6);
    flaskGroup.add(markNamedPart(makeMesh('flask_kintsugi_seam', seamGeo, matKintsugi)));
    seamGeo.dispose();

    const branchPts = [];
    for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const y = L.bodyH * (0.46 + t * 0.18);
        const ang = Math.PI * (0.90 - t * 0.26);
        const r = evalFlaskR(y) + (y >= glazeStartY ? glazeStepR : 0) + 0.0025 * S;
        branchPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
    }
    const branchGeo = makeTaperedTube(branchPts, [0.0032 * S, 0.0020 * S], 6, 5);
    flaskGroup.add(makeMesh('flask_kintsugi_branch', branchGeo, matKintsugi));
    branchGeo.dispose();

    const hankoY = L.bodyH * 0.20;
    const hankoAng = Math.PI * 0.16;
    const hankoR = evalFlaskR(hankoY) + 0.002 * S;
    const hankoGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.3);
    const hankoMesh = markNamedPart(makeMesh('flask_hanko_seal', hankoGeo, matSealGlow));
    hankoMesh.position.set(Math.sin(hankoAng) * hankoR, hankoY, Math.cos(hankoAng) * hankoR);
    hankoMesh.rotation.y = hankoAng;
    flaskGroup.add(hankoMesh);
    hankoGeo.dispose();

    const crestSize = L.rBelly * 0.92;
    mountSurfaceDecal('flask_crest_decal', bodyMesh, crestDecalMat, [crestSize, crestSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, (L.bellyPeakY - L.bodyH * 0.5) * 0.85],
        conformToSurface: 'auto',
        parent: flaskGroup
    });

    if (hasNeckCordTag) {
        const stopGeo = makeLatheProfile([
            [0, L.neckTopY + 0.006 * S],
            [L.rNeck * 0.62, L.neckTopY + 0.006 * S],
            [L.rNeck * 0.92, L.bodyH + 0.028 * S],
            [L.rNeck * 0.78, L.bodyH + 0.036 * S],
            [0, L.bodyH + 0.038 * S]
        ], lodSeg(14, 10));
        flaskGroup.add(markNamedPart(makeMesh('flask_bamboo_stopper', stopGeo, matWood)));
        stopGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.bodyH + 0.035 * S], [L.rNeck * 0.52, L.bodyH + 0.035 * S],
            [L.rNeck * 0.42, L.bodyH + 0.048 * S], [0, L.bodyH + 0.050 * S]
        ], 10));
        flaskGroup.add(makeMesh('flask_stopper_cap', capGeo, matKintsugi));
        capGeo.dispose();

        const cordY = L.shoulderTopY + (L.neckTopY - L.shoulderTopY) * 0.45;
        const rCord = evalFlaskR(cordY) + glazeStepR + 0.005 * S;
        const cordPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            cordPts.push([Math.sin(a) * rCord, cordY + Math.sin(a * 2) * 0.002 * S, Math.cos(a) * rCord]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 16, 6, { closed: true });
        flaskGroup.add(markNamedPart(makeMesh('flask_neck_cord_wrap', cordGeo, matCord)));
        cordGeo.dispose();

        const tagAz = -Math.PI * 0.26;
        const knotX = Math.sin(tagAz) * (rCord + 0.004 * S);
        const knotZ = Math.cos(tagAz) * (rCord + 0.004 * S);
        const knotGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.3);
        const knotMesh = makeMesh('flask_cord_knot', knotGeo, matCord);
        knotMesh.position.set(knotX, cordY, knotZ);
        knotMesh.rotation.y = tagAz;
        flaskGroup.add(knotMesh);
        knotGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.012 * S, 0.0042 * S, 6, 12);
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const loop = makeMesh(`flask_cord_loop_${side}`, loopGeo, matCord);
            const lAng = tagAz + sgn * 0.24;
            loop.position.set(Math.sin(lAng) * (rCord + 0.009 * S), cordY + 0.004 * S, Math.cos(lAng) * (rCord + 0.009 * S));
            loop.rotation.set(0.25, tagAz, sgn * 0.55);
            flaskGroup.add(loop);
        }
        loopGeo.dispose();

        const tagYTop = L.bodyH * 0.60;
        const tagYBot = L.bodyH * 0.34;
        const tagH = tagYTop - tagYBot;
        const tagW = 0.044 * S;
        const tagD = 0.008 * S;
        let maxRInSpan = 0;
        for (let k = 0; k <= 8; k++) {
            const ySample = tagYBot + (k / 8) * tagH;
            const rSample = evalFlaskR(ySample) + (ySample >= glazeStartY ? glazeStepR : 0);
            if (rSample > maxRInSpan) maxRInSpan = rSample;
        }
        const tagCenterR = maxRInSpan + tagD * 0.5 + 0.012 * S;
        const tagCenterY = (tagYTop + tagYBot) * 0.5;

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('flask_wood_tag', tagGeo, matWood));
        tagMesh.position.set(Math.sin(tagAz) * tagCenterR, tagCenterY, Math.cos(tagAz) * tagCenterR);
        tagMesh.rotation.set(0, tagAz, 0.06);
        flaskGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('flask_tag_decal', tagMesh, tagDecalMat, [tagW * 0.84, tagH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0028 * S,
            parent: tagMesh
        });

        const stringPts = [];
        for (let i = 0; i <= 5; i++) {
            const t = i / 5;
            const y = cordY + (tagYTop - cordY) * t;
            const rSurf = evalFlaskR(y) + (y >= glazeStartY ? glazeStepR : 0) + 0.009 * S;
            const rLine = (rCord + 0.004 * S) * (1 - t) + tagCenterR * t;
            const rFinal = Math.max(rSurf, rLine);
            stringPts.push([Math.sin(tagAz) * rFinal, y, Math.cos(tagAz) * rFinal]);
        }
        const strGeo = makeTaperedTube(stringPts, 0.0032 * S, 8, 5);
        flaskGroup.add(makeMesh('flask_tag_string', strGeo, matCord));
        strGeo.dispose();
    }

    if (hasOchokoCup) {
        const cupGroup = makeGroup('ochoko_cup_group');
        cupGroup.position.set(L.cupX, L.trayDeckY - 0.002 * S, L.cupZ);
        animGroup.add(cupGroup);

        const cPadGeo = makeLatheProfile([
            [0, 0], [L.rCup * 1.16, 0], [L.rCup * 1.18, 0.005 * S], [0, 0.005 * S]
        ], lodSeg(16, 10));
        cupGroup.add(makeMesh('ochoko_coaster', cPadGeo, matWoodDark));
        cPadGeo.dispose();

        const cFootY = 0.004 * S;
        const cFootH = 0.011 * S;
        const cFootGeo = makeLatheProfile([
            [0, cFootY], [L.rCup * 0.56, cFootY], [L.rCup * 0.60, cFootY + cFootH], [0, cFootY + cFootH]
        ], lodSeg(16, 10));
        cupGroup.add(makeMesh('ochoko_clay_foot', cFootGeo, matClay));
        cFootGeo.dispose();

        const cBotY = cFootY + cFootH;
        const cTopY = cFootY + L.cupH;
        const cupGeo = makeLatheProfile([
            [0, cBotY],
            [L.rCup * 0.62, cBotY],
            [L.rCup * 0.92, cBotY + (cTopY - cBotY) * 0.42],
            [L.rCup, cTopY],
            [L.rCup * 0.84, cTopY + 0.002 * S],
            [L.rCup * 0.72, cBotY + (cTopY - cBotY) * 0.25],
            [0, cBotY + 0.008 * S]
        ], lodSeg(20, 12));
        cupGroup.add(markNamedPart(makeMesh('ochoko_ceramic_cup', cupGeo, matBody)));
        cupGeo.dispose();

        const cRimGeo = makeLatheProfile([
            [L.rCup * 0.95, cTopY - 0.014 * S],
            [L.rCup + 0.0042 * S, cTopY - 0.012 * S],
            [L.rCup + 0.0042 * S, cTopY + 0.001 * S],
            [L.rCup * 0.88, cTopY + 0.002 * S]
        ], lodSeg(20, 12));
        cupGroup.add(makeMesh('ochoko_glaze_rim', cRimGeo, matShoulder));
        cRimGeo.dispose();

        const sakeY = cTopY - 0.011 * S;
        const sakeGeo = makeLatheProfile([
            [0, cBotY + 0.010 * S],
            [L.rCup * 0.72, cBotY + 0.018 * S],
            [L.rCup * 0.80, sakeY],
            [0, sakeY + 0.0015 * S]
        ], lodSeg(16, 10));
        cupGroup.add(markNamedPart(makeMesh('ochoko_sake_liquid', sakeGeo, matSake, false)));
        sakeGeo.dispose();

        const cupGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCup * 0.86, cBotY + (cTopY - cBotY) * 0.36],
            [L.rCup * 0.95, cBotY + (cTopY - cBotY) * 0.38],
            [L.rCup * 0.95, cBotY + (cTopY - cBotY) * 0.44],
            [L.rCup * 0.86, cBotY + (cTopY - cBotY) * 0.46]
        ], lodSeg(16, 10)));
        cupGroup.add(makeMesh('ochoko_gold_band', cupGoldGeo, matKintsugi));
        cupGoldGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.trayDeckY + L.bodyH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(flaskGroup, { name: 'col_sake_flask', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (hasOchokoCup) {
        addAutoCollider(trayGroup, { name: 'col_sake_tray', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}