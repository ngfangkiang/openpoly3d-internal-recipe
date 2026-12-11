// Asset: championship_cup | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi championship trophy cup with walnut plinth, S-scroll handles, optional crown lid & laurel wreath
export const meta = {
    id: 'championship_cup',
    name: 'Championship Cup',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award', 'showcase_prop'],
    sceneTags: ['trophy', 'championship', 'cup', 'award', 'victory', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gold', options: ['gold', 'silver', 'rose_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasCrownLid: { type: 'boolean', group: 'structure', default: true },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Grand Champion Gold',
            values: { finish: 'gold', accentColor: '', cupHeight: 1.0, hasCrownLid: true, hasLaurelWreath: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Open Silver Chalice',
            values: { finish: 'silver', accentColor: '', cupHeight: 0.85, hasCrownLid: false, hasLaurelWreath: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Imperial Grand Cup',
            values: { finish: 'gold', accentColor: '', cupHeight: 1.22, hasCrownLid: true, hasLaurelWreath: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Radiant Night Trophy',
            values: { finish: 'gold', accentColor: '#00E5FF', cupHeight: 1.05, hasCrownLid: true, hasLaurelWreath: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Bronze Laurel Cup',
            values: { finish: 'rose_bronze', accentColor: '#FF3B6B', cupHeight: 0.95, hasCrownLid: false, hasLaurelWreath: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['victory_laurel_podium', 'champion_gold_medal', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gold', 'silver', 'rose_bronze'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.80, 1.25, 1.0);
    const hasCrownLid = options.hasCrownLid !== undefined ? Boolean(options.hasCrownLid) : true;
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, cupHeight, hasCrownLid, hasLaurelWreath, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'gold' ? 'legendary' : finish === 'silver' ? 'epic' : 'rare'
    });

    const PALETTES = {
        gold: { primary: '#E5B84B', trim: '#B5812A', hardware: '#F5D882', ribbon: '#C93B4B', gem: '#FF9E2C', wood: '#52321E' },
        silver: { primary: '#C8D4E0', trim: '#707D8C', hardware: '#E4ECF4', ribbon: '#2F6FD6', gem: '#00E5FF', wood: '#3D2A22' },
        rose_bronze: { primary: '#D98E6C', trim: '#945338', hardware: '#F0B694', ribbon: '#7D2E5E', gem: '#FF3B6B', wood: '#4A2C20' }
    };
    const pal = PALETTES[finish] || PALETTES.gold;
    const ribbonHex = resolveHex(accentColor, pal.ribbon);
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthFootH = 0.024 * S;
    const plinthMainH = 0.072 * S;
    const plinthCapH = 0.018 * S;
    const plinthTopY = plinthFootH + plinthMainH - 0.008 * S + plinthCapH - 0.006 * S;
    const stemH = 0.115 * S * (0.85 + 0.15 * cupHeight);
    const bowlBotY = plinthTopY + stemH;
    const bowlH = 0.210 * S * cupHeight;
    const bowlTopY = bowlBotY + bowlH;
    const crownDomeH = 0.058 * S;
    const finialCenterY = bowlTopY + crownDomeH + 0.044 * S;

    const L = strictLayout({
        S,
        cupHeight,
        hasCrownLid,
        hasLaurelWreath,
        plinthFootW: 0.196 * S,
        plinthFootH,
        plinthMainW: 0.168 * S,
        plinthMainH,
        plinthCapW: 0.180 * S,
        plinthCapH,
        plinthTopY,
        stemH,
        rPedestalBase: 0.068 * S,
        rStemKnop: 0.042 * S,
        rStemTop: 0.036 * S,
        bowlBotY,
        bowlH,
        bowlMidY: bowlBotY + bowlH * 0.48,
        bowlTopY,
        rBowlMid: 0.088 * S,
        rBowlRim: 0.108 * S,
        rMedallion: 0.036 * S,
        medallionY: bowlBotY + bowlH * 0.56,
        crownDomeH,
        finialCenterY,
        rCoreGem: 0.015 * S
    });

    const matMetalPrimary = makeMat('mat_cup_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        hdrClearcoat: 0.35,
        hdrClearcoatRoughness: 0.14,
        weathering: roleProfile.weatheringPreset
    });
    const matMetalTrim = makeMat('mat_cup_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matHardware = makeMat('mat_cup_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_victory_ribbon', 'cloth_accent', {
        color: ribbonHex,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_victory_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.14,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4916';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#9C7228';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#4A2F0B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.fillText('CHAMPION', w * 0.5, h * 0.42, w - 84);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('1ST PLACE · GRAND CUP', w * 0.5, h * 0.74, w - 96);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.48, transparent: true });

    const matCrestDecal = makeCanvasDecal('mat_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B1F2E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D882';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5D882';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.25;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B2510';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('1', cx, cy + 4, r * 0.6);
    }, { size: 256, roughness: 0.28, metalness: 0.35, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gold;
        const rib = rHex(applied.accentColor, p.ribbon);
        const gem = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cup_primary) matByName.mat_cup_primary.color.set(p.primary);
        if (matByName.mat_cup_trim) matByName.mat_cup_trim.color.set(p.trim);
        if (matByName.mat_cup_hardware) matByName.mat_cup_hardware.color.set(p.hardware);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_victory_ribbon) matByName.mat_victory_ribbon.color.set(rib);
        if (matByName.mat_victory_gem) {
            matByName.mat_victory_gem.color.set(gem);
            setDayEmissive(matByName.mat_victory_gem, gem, 0.32);
            setNightEmissive(matByName.mat_victory_gem, gem, 1.45);
        }
    });

    const evalBowlOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / L.bowlH));
        const swell = Math.pow(u, 0.42);
        const tulip = 0.012 * S * Math.sin(u * Math.PI * 1.15);
        const flare = 0.022 * S * Math.pow(u, 3.2);
        return L.rStemTop + (L.rBowlMid - L.rStemTop) * swell + tulip + flare;
    };

    // 1. Stepped Walnut Plinth & Engraved Brass Plaques
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthFootW, L.plinthFootH, L.plinthFootW, 0.008 * S, 2, 2.3));
    const plinthFoot = makeMesh('plinth_foot', footGeo, matWood);
    plinthFoot.position.set(0, L.plinthFootH * 0.5, 0);
    animGroup.add(markNamedPart(plinthFoot));
    footGeo.dispose();

    const mainPlinthY = L.plinthFootH - 0.008 * S + L.plinthMainH * 0.5;
    const mainPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMainW, L.plinthMainH, L.plinthMainW, 0.009 * S, 2, 2.3, 0.96));
    const plinthMain = makeMesh('plinth_main', mainPlinthGeo, matWood);
    plinthMain.position.set(0, mainPlinthY, 0);
    animGroup.add(markNamedPart(plinthMain));
    mainPlinthGeo.dispose();

    const capPlinthY = L.plinthTopY - L.plinthCapH * 0.5;
    const capPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapW, 0.006 * S, 2, 2.3));
    const plinthCap = makeMesh('plinth_cap', capPlinthGeo, matWood);
    plinthCap.position.set(0, capPlinthY, 0);
    animGroup.add(plinthCap);
    capPlinthGeo.dispose();

    const collarFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.004 * S],
        [L.rPedestalBase * 1.14, L.plinthTopY - 0.004 * S],
        [L.rPedestalBase * 1.12, L.plinthTopY + 0.010 * S],
        [L.rPedestalBase * 0.96, L.plinthTopY + 0.016 * S],
        [0, L.plinthTopY + 0.016 * S]
    ], 20));
    animGroup.add(makeMesh('plinth_collar_brass', collarFlangeGeo, matMetalTrim));
    collarFlangeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const riv = makeMesh(`plinth_corner_rivet_${idx}`, rivetGeo, matHardware);
        riv.position.set(sx * L.plinthCapW * 0.40, L.plinthTopY + 0.001 * S, sz * L.plinthCapW * 0.40);
        animGroup.add(riv);
    }

    const plaqueW = L.plinthMainW * 0.76;
    const plaqueH = L.plinthMainH * 0.62;
    const plaqueD = 0.014 * S;
    const plaqueFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, 1, 2.4));
    const plaqueFront = makeMesh('plinth_nameplate_front', plaqueFrontGeo, matHardware);
    plaqueFront.position.set(0, mainPlinthY, L.plinthMainW * 0.5 + 0.002 * S);
    animGroup.add(markNamedPart(plaqueFront));
    plaqueFrontGeo.dispose();

    mountSurfaceDecal('decal_champion_plaque', plaqueFront, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const plaqueBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.56, plaqueH * 0.56, plaqueD, 0.003 * S, 1, 2.4));
    const plaqueBack = makeMesh('plinth_nameplate_back', plaqueBackGeo, matMetalTrim);
    plaqueBack.position.set(0, mainPlinthY, -(L.plinthMainW * 0.5 + 0.0015 * S));
    animGroup.add(plaqueBack);
    plaqueBackGeo.dispose();

    for (const [pi, px, py] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const pin = makeMesh(`plaque_pin_${pi}`, rivetGeo, matMetalTrim);
        pin.scale.setScalar(0.55);
        pin.position.set(px * plaqueW * 0.42, mainPlinthY + py * plaqueH * 0.36, L.plinthMainW * 0.5 + plaqueD * 0.5 + 0.002 * S);
        animGroup.add(pin);
    }
    rivetGeo.dispose();

    // 2. Sculpted Pedestal Foot & Knop Stem
    const yS0 = L.plinthTopY + 0.008 * S;
    const stemKnopY = yS0 + L.stemH * 0.54;
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, yS0],
        [L.rPedestalBase, yS0],
        [L.rPedestalBase * 0.94, yS0 + L.stemH * 0.12],
        [L.rPedestalBase * 0.58, yS0 + L.stemH * 0.24],
        [0.024 * S, yS0 + L.stemH * 0.36],
        [L.rStemKnop, stemKnopY],
        [0.025 * S, yS0 + L.stemH * 0.72],
        [L.rStemTop * 1.12, yS0 + L.stemH * 0.86],
        [L.rStemTop, L.bowlBotY + 0.012 * S],
        [0, L.bowlBotY + 0.012 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('cup_pedestal_stem', stemGeo, matMetalPrimary)));
    stemGeo.dispose();

    const knopRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStemKnop * 0.92, stemKnopY - 0.008 * S],
        [L.rStemKnop * 1.16, stemKnopY - 0.004 * S],
        [L.rStemKnop * 1.16, stemKnopY + 0.004 * S],
        [L.rStemKnop * 0.92, stemKnopY + 0.008 * S]
    ], 20));
    animGroup.add(makeMesh('stem_knop_ring', knopRingGeo, matMetalTrim));
    knopRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const st = makeMesh(`stem_knop_stud_${i + 1}`, studGeo, matHardware);
        st.position.set(Math.cos(ang) * L.rStemKnop * 1.14, stemKnopY, Math.sin(ang) * L.rStemKnop * 1.14);
        animGroup.add(st);
    }
    studGeo.dispose();

    // 3. Sculpted Hollow-Top Chalice Bowl, Rim Lip & Gadrooning Ribs
    const bowlPts = [[0, L.bowlBotY]];
    const bowlSteps = 14;
    for (let k = 0; k <= bowlSteps; k++) {
        const y = L.bowlBotY + (k / bowlSteps) * L.bowlH;
        bowlPts.push([evalBowlOuterR(y), y]);
    }
    bowlPts.push([L.rBowlRim - 0.012 * S, L.bowlTopY]);
    bowlPts.push([L.rBowlMid * 0.80, L.bowlBotY + L.bowlH * 0.56]);
    bowlPts.push([L.rBowlMid * 0.44, L.bowlBotY + L.bowlH * 0.22]);
    bowlPts.push([0, L.bowlBotY + L.bowlH * 0.16]);

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlPts, 28));
    const cupBowl = makeMesh('cup_chalice_bowl', bowlGeo, matMetalPrimary);
    animGroup.add(markNamedPart(cupBowl));
    bowlGeo.dispose();

    const rimLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlRim - 0.014 * S, L.bowlTopY - 0.010 * S],
        [L.rBowlRim + 0.009 * S, L.bowlTopY - 0.008 * S],
        [L.rBowlRim + 0.011 * S, L.bowlTopY + 0.004 * S],
        [L.rBowlRim - 0.006 * S, L.bowlTopY + 0.009 * S],
        [L.rBowlRim - 0.016 * S, L.bowlTopY + 0.002 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('cup_rim_lip', rimLipGeo, matHardware)));
    rimLipGeo.dispose();

    const rGirdle = evalBowlOuterR(L.bowlMidY);
    const girdleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rGirdle - 0.004 * S, L.bowlMidY - 0.010 * S],
        [rGirdle + 0.007 * S, L.bowlMidY - 0.006 * S],
        [rGirdle + 0.007 * S, L.bowlMidY + 0.006 * S],
        [rGirdle - 0.004 * S, L.bowlMidY + 0.010 * S]
    ], 24));
    animGroup.add(makeMesh('cup_girdle_band', girdleGeo, matMetalTrim));
    girdleGeo.dispose();

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 5; k++) {
            const y = L.bowlBotY + (0.08 + (k / 5) * 0.36) * L.bowlH;
            const r = evalBowlOuterR(y) + 0.0025 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6);
        animGroup.add(makeMesh(`cup_flute_rib_${i + 1}`, ribGeo, matHardware));
        ribGeo.dispose();
    }

    // 4. Twin S-Scroll Ear Handles & Ferrules
    const yHTop = L.bowlBotY + L.bowlH * 0.85;
    const yHBot = L.bowlBotY + L.bowlH * 0.20;
    const rHTop = evalBowlOuterR(yHTop);
    const rHBot = evalBowlOuterR(yHBot);
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.016 * S, -0.006 * S], [0.019 * S, 0.004 * S], [0.014 * S, 0.010 * S], [0, 0.010 * S]
    ], 12));
    const finialBeadGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const handlePts = [
            [sgn * (rHTop - 0.014 * S), yHTop, 0],
            [sgn * (rHTop + 0.036 * S), yHTop + 0.022 * S, 0],
            [sgn * (rHTop + 0.068 * S), yHTop - 0.014 * S, 0],
            [sgn * (L.rBowlMid + 0.066 * S), L.bowlMidY + 0.012 * S, 0],
            [sgn * (rHBot + 0.046 * S), yHBot + 0.018 * S, 0],
            [sgn * (rHBot - 0.014 * S), yHBot, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.012 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 20, 8, {
            profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1]
        });
        animGroup.add(markNamedPart(makeMesh(`cup_handle_${tag}`, handleGeo, matMetalPrimary)));
        handleGeo.dispose();

        const fTop = makeMesh(`handle_ferrule_top_${tag}`, ferruleGeo, matMetalTrim);
        fTop.position.set(sgn * (rHTop + 0.002 * S), yHTop, 0);
        fTop.rotation.z = sgn * (-Math.PI * 0.5);
        animGroup.add(fTop);

        const fBot = makeMesh(`handle_ferrule_bot_${tag}`, ferruleGeo, matMetalTrim);
        fBot.position.set(sgn * (rHBot + 0.002 * S), yHBot, 0);
        fBot.rotation.z = sgn * (-Math.PI * 0.5);
        animGroup.add(fBot);

        const apex = makeMesh(`handle_finial_${tag}`, finialBeadGeo, matHardware);
        apex.position.set(sgn * (rHTop + 0.068 * S), yHTop + 0.004 * S, 0);
        animGroup.add(apex);
    }
    ferruleGeo.dispose();
    finialBeadGeo.dispose();

    // 5. Front Hero Medallion (+Z) & Rear Hallmarked Shield (-Z)
    const rMedBase = evalBowlOuterR(L.medallionY);
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.rMedallion * 1.08, -0.008 * S],
        [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.92, 0.012 * S],
        [0, 0.012 * S]
    ], 20));
    const frontMedallion = makeMesh('cup_front_medallion', medGeo, matHardware);
    frontMedallion.position.set(0, L.medallionY, rMedBase - 0.002 * S);
    frontMedallion.rotation.x = Math.PI * 0.5;
    animGroup.add(markNamedPart(frontMedallion));
    medGeo.dispose();

    mountSurfaceDecal('decal_front_crest', frontMedallion, matCrestDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const medGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
    const medGem = makeMesh('medallion_crown_gem', medGemGeo, matGem);
    medGem.position.set(0, L.medallionY + L.rMedallion * 1.05, evalBowlOuterR(L.medallionY + L.rMedallion * 1.05) + 0.006 * S);
    medGem.scale.set(1.0, 1.25, 0.65);
    animGroup.add(medGem);
    medGemGeo.dispose();

    const backCrestGeo = makeFaceted(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.2, 0.78));
    const backCrest = makeMesh('cup_back_crest', backCrestGeo, matMetalTrim);
    backCrest.position.set(0, L.medallionY, -(rMedBase + 0.002 * S));
    animGroup.add(backCrest);
    backCrestGeo.dispose();

    // 6. Optional Laurel Wreath & Asymmetric Victory Ribbon (Structure Knob #1)
    if (L.hasLaurelWreath) {
        const leafGeo = makeFaceted(makeRoundedBox(0.010 * S, 0.022 * S, 0.006 * S, 0.003 * S, 1, 2.2, 0.55));
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const branchPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const ang = sgn * (0.20 + t * 0.62);
                const y = L.medallionY - 0.040 * S + t * 0.088 * S;
                const r = evalBowlOuterR(y) + 0.006 * S;
                branchPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
            }
            const branchGeo = makeTaperedTube(branchPts, [0.0045 * S, 0.004 * S, 0.003 * S], 10, 6);
            animGroup.add(makeMesh(`laurel_branch_${tag}`, branchGeo, matHardware));
            branchGeo.dispose();

            for (let k = 1; k <= 4; k++) {
                const p = branchPts[k];
                const leaf = makeMesh(`laurel_leaf_${tag}_${k}`, leafGeo, matHardware);
                leaf.position.set(p[0] + sgn * 0.006 * S, p[1] + 0.004 * S, p[2] + 0.003 * S);
                leaf.rotation.set(-0.18, sgn * 0.35, sgn * (-0.42 - k * 0.08));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        // Asymmetric victory cloth ribbon tied to the right handle root (-X)
        const knotMesh = makeMesh('victory_ribbon_knot', makeRoundedBox(0.024 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.3), matRibbon);
        knotMesh.position.set(-(rHBot + 0.022 * S), yHBot + 0.004 * S, 0.004 * S);
        animGroup.add(markNamedPart(knotMesh));

        const ribTailAGeo = makeTaperedTube([
            [-(rHBot + 0.022 * S), yHBot, 0.006 * S],
            [-(rHBot + 0.042 * S), yHBot - 0.042 * S, 0.020 * S],
            [-(rHBot + 0.052 * S), yHBot - 0.088 * S, 0.028 * S],
            [-(rHBot + 0.044 * S), yHBot - 0.128 * S, 0.022 * S]
        ], [0.010 * S, 0.013 * S, 0.015 * S, 0.017 * S], 14, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh('victory_ribbon_tail_front', ribTailAGeo, matRibbon));
        ribTailAGeo.dispose();

        const ribTailBGeo = makeTaperedTube([
            [-(rHBot + 0.022 * S), yHBot, -0.006 * S],
            [-(rHBot + 0.046 * S), yHBot - 0.036 * S, -0.018 * S],
            [-(rHBot + 0.056 * S), yHBot - 0.078 * S, -0.024 * S]
        ], [0.009 * S, 0.012 * S, 0.014 * S], 12, 6, { profile: 'ribbon', aspect: 0.25, normalHint: [0, 0, 1] });
        animGroup.add(makeMesh('victory_ribbon_tail_back', ribTailBGeo, matRibbon));
        ribTailBGeo.dispose();
    }

    // 7. Optional Victory Crown Lid & Spinning Star Core Finial (Structure Knob #2)
    if (L.hasCrownLid) {
        const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.bowlTopY - 0.014 * S],
            [L.rBowlRim - 0.010 * S, L.bowlTopY - 0.014 * S],
            [L.rBowlRim - 0.004 * S, L.bowlTopY + 0.006 * S],
            [L.rBowlRim * 0.78, L.bowlTopY + L.crownDomeH * 0.42],
            [L.rBowlRim * 0.44, L.bowlTopY + L.crownDomeH * 0.78],
            [0.022 * S, L.bowlTopY + L.crownDomeH],
            [0, L.bowlTopY + L.crownDomeH]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('cup_crown_dome', lidGeo, matMetalPrimary)));
        lidGeo.dispose();

        const peakGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.2, 0.42));
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI * 2) / 6;
            const rCrown = L.rBowlRim * 0.80;
            const peak = makeMesh(`crown_spire_${i + 1}`, peakGeo, matHardware);
            peak.position.set(Math.cos(ang) * rCrown, L.bowlTopY + 0.024 * S, Math.sin(ang) * rCrown);
            peak.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(peak);
        }
        peakGeo.dispose();

        const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.bowlTopY + L.crownDomeH - 0.006 * S],
            [0.024 * S, L.bowlTopY + L.crownDomeH - 0.004 * S],
            [0.015 * S, L.bowlTopY + L.crownDomeH + 0.014 * S],
            [0, L.bowlTopY + L.crownDomeH + 0.014 * S]
        ], 14));
        animGroup.add(makeMesh('finial_mount_collar', finialCollarGeo, matMetalTrim));
        finialCollarGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.finialCenterY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        });

        const starPts = [];
        for (let i = 0; i < 10; i++) {
            const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? 0.044 * S : 0.020 * S;
            starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.014 * S, 0.0035 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        }));
        corePivot.add(markNamedPart(makeMesh('trophy_star_finial', starGeo, matHardware)));
        starGeo.dispose();

        const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0));
        const coreGem = makeMesh('trophy_core_gem', coreGemGeo, matGem);
        coreGem.scale.set(1.0, 1.0, 0.85);
        corePivot.add(markNamedPart(coreGem));
        coreGemGeo.dispose();
    }

    // 8. Standard Pickup Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.bowlMidY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_championship_cup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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