// Asset: viking_longship | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Sculpted clinker-built Viking drakkar with dragon prow, coiled stern, billowing striped sail, round shields, oars & night braziers.

export const meta = {
    id: 'viking_longship',
    name: 'Viking Longship',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'longship', 'drakkar', 'ship', 'maritime', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_oak', options: ['crimson_oak', 'fjord_cobalt', 'raven_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.4, max: 7.6, step: 0.2 },
        hasFullSailAndShields: { type: 'boolean', group: 'structure', default: true },
        hasOarsDeployed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Drakkar Warship',
            values: { colorway: 'crimson_oak', accentColor: '', hullLength: 6.4, hasFullSailAndShields: true, hasOarsDeployed: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Karve Scout',
            values: { colorway: 'fjord_cobalt', accentColor: '', hullLength: 5.4, hasFullSailAndShields: false, hasOarsDeployed: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jarl Flagship',
            values: { colorway: 'crimson_oak', accentColor: '', hullLength: 7.6, hasFullSailAndShields: true, hasOarsDeployed: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Fjord Raider',
            values: { colorway: 'raven_ebony', accentColor: '#FF9E2C', hullLength: 6.4, hasFullSailAndShields: true, hasOarsDeployed: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stowed Harbor Galley',
            values: { colorway: 'fjord_cobalt', accentColor: '#FF9E2C', hullLength: 6.8, hasFullSailAndShields: false, hasOarsDeployed: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['viking_mead_hall', 'nordic_runestone_shrine', 'viking_wooden_dock', 'nordic_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_oak', 'fjord_cobalt', 'raven_ebony'], 'crimson_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.4, 7.6, 6.4);
    const hasFullSailAndShields = options.hasFullSailAndShields !== undefined ? Boolean(options.hasFullSailAndShields) : true;
    const hasOarsDeployed = options.hasOarsDeployed !== undefined ? Boolean(options.hasOarsDeployed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasFullSailAndShields, hasOarsDeployed, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_oak: {
            hull: '#8C5A32', darkWood: '#4E311A', deck: '#B08352',
            clothA: '#F3E7D0', clothB: '#B8333D', shieldB: '#2E5B88',
            brass: '#D4A24C', iron: '#3A414A', rope: '#C2A378', glow: '#FF9E2C'
        },
        fjord_cobalt: {
            hull: '#7D5738', darkWood: '#412C1D', deck: '#A8845A',
            clothA: '#EFF3F7', clothB: '#2B5EA7', shieldB: '#C93B4B',
            brass: '#D4A24C', iron: '#38404A', rope: '#C5AA82', glow: '#FF9E2C'
        },
        raven_ebony: {
            hull: '#4C3B31', darkWood: '#2A211C', deck: '#775F4B',
            clothA: '#E0D7C6', clothB: '#8F2D36', shieldB: '#3A4A5E',
            brass: '#C99B42', iron: '#2F353D', rope: '#A68D6A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hullLen: hullLength * S,
        halfL: hullLength * 0.5 * S,
        beamHalf: 0.96 * S,
        hullDepth: 0.78 * S,
        wallThick: 0.095 * S,
        keelBaseY: 0.06 * S,
        rockerLift: 0.42 * S,
        sheerRise: 0.56 * S,
        mastH: 4.15 * S,
        rMastBase: 0.088 * S,
        rMastTop: 0.052 * S,
        yardLen: 3.15 * S,
        sailW: 2.85 * S,
        sailH: 2.25 * S,
        rShield: 0.31 * S,
        rBarrel: 0.17 * S,
        rOar: 0.022 * S,
        oarLen: 2.35 * S
    });

    const matHull = makeMat('mat_ship_hull', 'wood_natural', { color: pal.hull, roughness: 0.74, metalness: 0.03 });
    const matDarkWood = makeMat('mat_ship_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.03 });
    const matDeck = makeMat('mat_ship_deck', 'wood_natural', { color: pal.deck, roughness: 0.72, metalness: 0.02 });
    const matClothAccent = makeMat('mat_ship_pennant', 'cloth_accent', { color: pal.clothB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matSailFurled = makeMat('mat_ship_sail_furled', 'cloth_accent', { color: pal.clothA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_ship_rope', 'secondary_trim', { color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_ship_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_ship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matGlow = makeMat('mat_ship_brazier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSailStripe = makeCanvasDecal('mat_ship_sail_canvas', (ctx, w, h) => {
        const stripeCount = 7;
        const sw = w / stripeCount;
        for (let i = 0; i < stripeCount; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.clothB : pal.clothA;
            ctx.fillRect(Math.floor(i * sw), 0, Math.ceil(sw) + 1, h);
        }
        ctx.strokeStyle = pal.darkWood;
        ctx.lineWidth = Math.round(w * 0.022);
        ctx.strokeRect(w * 0.02, h * 0.02, w * 0.96, h * 0.96);

        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.018);
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.19, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * w * 0.05, Math.sin(ang) * w * 0.05);
            ctx.lineTo(Math.cos(ang) * w * 0.17, Math.sin(ang) * w * 0.17);
            ctx.stroke();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(0, 0, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.02, transparent: false, doubleSide: true });

    const matShieldA = makeCanvasDecal('mat_ship_shield_a', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = pal.clothA;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.clothB;
        for (let q = 0; q < 4; q++) {
            const a0 = q * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r, a0, a0 + Math.PI * 0.25);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.08, clipCircle: true });

    const matShieldB = makeCanvasDecal('mat_ship_shield_b', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.48;
        ctx.fillStyle = pal.shieldB;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.brass;
        for (let q = 0; q < 4; q++) {
            const a0 = q * Math.PI * 0.5 + Math.PI * 0.125;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, r, a0, a0 + Math.PI * 0.22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = pal.clothA;
        ctx.lineWidth = Math.round(w * 0.036);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.68, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ship_hull) matByName.mat_ship_hull.color.set(p.hull);
        if (matByName.mat_ship_dark_wood) matByName.mat_ship_dark_wood.color.set(p.darkWood);
        if (matByName.mat_ship_deck) matByName.mat_ship_deck.color.set(p.deck);
        if (matByName.mat_ship_pennant) matByName.mat_ship_pennant.color.set(p.clothB);
        if (matByName.mat_ship_sail_furled) matByName.mat_ship_sail_furled.color.set(p.clothA);
        if (matByName.mat_ship_brass) matByName.mat_ship_brass.color.set(p.brass);
        if (matByName.mat_ship_iron) matByName.mat_ship_iron.color.set(p.iron);
        if (matByName.mat_ship_brazier_glow) {
            matByName.mat_ship_brazier_glow.color.set(g);
            setDayEmissive(matByName.mat_ship_brazier_glow, g, 0.24);
            setNightEmissive(matByName.mat_ship_brazier_glow, g, 1.55);
        }
    });

    const evalHull = (t) => {
        const clamped = Math.max(0.005, Math.min(0.995, t));
        const z = (clamped - 0.5) * L.hullLen;
        const dMid = Math.abs(clamped - 0.5) * 2;
        const wFactor = Math.pow(Math.sin(clamped * Math.PI), 0.72);
        const halfW = Math.max(0.065 * S, L.beamHalf * wFactor);
        const keelY = L.keelBaseY + L.rockerLift * Math.pow(dMid, 2.7);
        const sheerY = L.sheerRise * Math.pow(dMid, 2.15);
        const gunwaleY = keelY + L.hullDepth + sheerY;
        const deckY = keelY + L.hullDepth * 0.44 + sheerY * 0.45;
        const innerHalfW = Math.max(0.018 * S, halfW - L.wallThick * (0.55 + 0.45 * wFactor));
        return { z, halfW, innerHalfW, keelY, gunwaleY, deckY, wFactor };
    };

    const hullPath = [];
    const hullStations = [];
    const stationCount = 15;
    for (let i = 0; i <= stationCount; i++) {
        const t = i / stationCount;
        const h = evalHull(t);
        hullPath.push([0, 0, h.z]);
        const hw = h.halfW;
        const iw = h.innerHalfW;
        const ky = h.keelY;
        const gy = h.gunwaleY;
        const dy = Math.min(gy - 0.04 * S, h.deckY);
        const bilgeY = ky + (gy - ky) * 0.26;
        const strakeY = ky + (gy - ky) * 0.64;
        const deckEdgeW = Math.max(0.012 * S, iw * 0.78);
        const profile = [
            [0, ky],
            [hw * 0.58, bilgeY],
            [hw * 0.94, strakeY],
            [hw, gy],
            [iw, gy],
            [deckEdgeW, dy],
            [0, dy - 0.015 * S],
            [-deckEdgeW, dy],
            [-iw, gy],
            [-hw, gy],
            [-hw * 0.94, strakeY],
            [-hw * 0.58, bilgeY]
        ];
        hullStations.push({ t, profile, scale: 1.0 });
    }

    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 32, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('longship_clinker_hull', hullGeo, matHull));
    animGroup.add(hullMesh);
    hullGeo.dispose();

    const keelPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const h = evalHull(t);
        keelPts.push([0, h.keelY - 0.02 * S, h.z]);
    }
    const keelGeo = makeTaperedTube(keelPts, 0.068 * S, 20, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('longship_keel_timber', keelGeo, matDarkWood)));
    keelGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPts = [];
        const strakePts = [];
        for (let i = 1; i <= 13; i++) {
            const t = i / 14;
            const h = evalHull(t);
            railPts.push([sgn * (h.halfW - 0.025 * S), h.gunwaleY + 0.022 * S, h.z]);
            strakePts.push([sgn * (h.halfW * 0.955), h.keelY + (h.gunwaleY - h.keelY) * 0.64, h.z]);
        }
        const railGeo = makeTaperedTube(railPts, 0.046 * S, 20, 8, { profile: 'd_trim', aspect: 0.9, normalHint: [0, 1, 0] });
        const strakeGeo = makeTaperedTube(strakePts, 0.032 * S, 18, 6, { profile: 'd_trim', aspect: 0.75, normalHint: [sgn, 0, 0] });
        animGroup.add(makeMesh(`gunwale_rail_${tag}`, railGeo, matDarkWood));
        animGroup.add(makeMesh(`clinker_strake_${tag}`, strakeGeo, matDarkWood));
        railGeo.dispose();
        strakeGeo.dispose();
    }

    const bowH = evalHull(0.97);
    const stemPts = [
        [0, bowH.keelY - 0.02 * S, bowH.z - 0.05 * S],
        [0, bowH.keelY + 0.35 * S, bowH.z + 0.22 * S],
        [0, bowH.gunwaleY + 0.26 * S, bowH.z + 0.36 * S],
        [0, bowH.gunwaleY + 0.86 * S, bowH.z + 0.30 * S],
        [0, bowH.gunwaleY + 1.24 * S, bowH.z + 0.16 * S]
    ];
    const stemRadii = [0.095 * S, 0.088 * S, 0.078 * S, 0.068 * S, 0.058 * S];
    const stemGeo = makeTaperedTube(stemPts, stemRadii, 18, 8, { profile: 'rect', aspect: 1.5, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('dragon_stempost', stemGeo, matDarkWood)));
    stemGeo.dispose();

    const dragonTip = stemPts[stemPts.length - 1];
    const dragonGroup = markNamedPart(makeGroup('dragon_figurehead'));
    dragonGroup.position.set(dragonTip[0], dragonTip[1], dragonTip[2]);
    animGroup.add(dragonGroup);

    const dragonCollar = makeMesh('dragon_neck_collar', makeRoundedBox(0.16 * S, 0.09 * S, 0.20 * S, 0.025 * S, 2, 2.5), matBrass);
    dragonCollar.position.set(0, -0.06 * S, 0.02 * S);
    const dragonSkull = makeMesh('dragon_cranium', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.22 * S, 0.32 * S, 0.05 * S, 2, 2.3, 0.88)), matDarkWood);
    dragonSkull.position.set(0, 0.09 * S, 0.10 * S);
    const dragonSnout = makeMesh('dragon_upper_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.30 * S, 0.035 * S, 2, 2.4, 0.84)), matDarkWood);
    dragonSnout.position.set(0, 0.08 * S, 0.34 * S);
    const dragonLowerJaw = makeMesh('dragon_lower_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.075 * S, 0.26 * S, 0.025 * S, 2, 2.4)), matDarkWood);
    dragonLowerJaw.position.set(0, -0.04 * S, 0.30 * S);
    dragonLowerJaw.rotation.x = 0.24;
    const dragonTongue = makeMesh('dragon_tongue', makeRoundedBox(0.05 * S, 0.025 * S, 0.24 * S, 0.01 * S, 1, 2.5), matBrass);
    dragonTongue.position.set(0, 0.015 * S, 0.36 * S);
    dragonTongue.rotation.x = 0.1;
    dragonGroup.add(dragonCollar, dragonSkull, dragonSnout, dragonLowerJaw, dragonTongue);

    const eyeGeo = new THREE.SphereGeometry(0.032 * S, 8, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eye = makeMesh(`dragon_eye_${tag}`, eyeGeo, matBrass);
        eye.position.set(sgn * 0.098 * S, 0.13 * S, 0.19 * S);
        const hornPts = [
            [sgn * 0.07 * S, 0.18 * S, 0.04 * S],
            [sgn * 0.14 * S, 0.28 * S, -0.10 * S],
            [sgn * 0.17 * S, 0.22 * S, -0.26 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.024 * S, 0.008 * S], 10, 6);
        const horn = makeMesh(`dragon_horn_${tag}`, hornGeo, matBrass);
        hornGeo.dispose();
        dragonGroup.add(eye, horn);
    }
    eyeGeo.dispose();

    const maneFinGeo = makeBeveledExtrude([[-0.06 * S, 0], [0.09 * S, 0.03 * S], [-0.04 * S, 0.16 * S]], 0.038 * S, 0.008 * S, { axis: 'x' });
    for (let m = 0; m < 3; m++) {
        const fin = makeMesh(`dragon_mane_fin_${m + 1}`, maneFinGeo, matBrass);
        fin.position.set(0, -0.12 * S - m * 0.22 * S, -0.04 * S + m * 0.05 * S);
        dragonGroup.add(fin);
    }
    maneFinGeo.dispose();

    const sternH = evalHull(0.03);
    const sternPts = [
        [0, sternH.keelY - 0.02 * S, sternH.z + 0.04 * S],
        [0, sternH.keelY + 0.36 * S, sternH.z - 0.22 * S],
        [0, sternH.gunwaleY + 0.28 * S, sternH.z - 0.34 * S],
        [0, sternH.gunwaleY + 0.84 * S, sternH.z - 0.24 * S],
        [0, sternH.gunwaleY + 1.06 * S, sternH.z - 0.02 * S],
        [0, sternH.gunwaleY + 0.90 * S, sternH.z + 0.12 * S]
    ];
    const sternRadii = [0.092 * S, 0.082 * S, 0.072 * S, 0.056 * S, 0.042 * S, 0.026 * S];
    const sternGeo = makeTaperedTube(sternPts, sternRadii, 20, 8, { profile: 'rect', aspect: 1.4, normalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh('serpent_sternpost', sternGeo, matDarkWood)));
    sternGeo.dispose();

    const sternTip = sternPts[sternPts.length - 1];
    const sternFinial = makeMesh('stern_brass_finial', new THREE.SphereGeometry(0.052 * S, 10, 8), matBrass);
    sternFinial.position.set(sternTip[0], sternTip[1], sternTip[2]);
    animGroup.add(sternFinial);

    const midH = evalHull(0.5);
    const deckFloor = markNamedPart(makeMesh('longship_deck_floor', makeRoundedBox(midH.innerHalfW * 1.46, 0.065 * S, L.hullLen * 0.64, 0.02 * S, 2, 2.5), matDeck));
    deckFloor.position.set(0, midH.deckY + 0.015 * S, 0);
    animGroup.add(deckFloor);

    const benchTs = [0.24, 0.34, 0.43, 0.57, 0.66, 0.76];
    for (let bi = 0; bi < benchTs.length; bi++) {
        const bh = evalHull(benchTs[bi]);
        const benchW = bh.innerHalfW * 1.94;
        const benchY = bh.deckY + 0.20 * S;
        const bench = makeMesh(`rowing_thwart_${bi + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.065 * S, 0.24 * S, 0.016 * S, 1, 2.6)), matDeck);
        bench.position.set(0, benchY, bh.z);
        bench.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(bench);
    }

    const aftH = evalHull(0.18);
    const helmDeck = makeMesh('aft_helm_platform', makeRoundedBox(aftH.innerHalfW * 1.56, 0.14 * S, 0.78 * S, 0.025 * S, 2, 2.5), matDeck);
    helmDeck.position.set(0, aftH.deckY + 0.07 * S, aftH.z + 0.14 * S);
    const foreH = evalHull(0.82);
    const foreDeck = makeMesh('fore_lookout_platform', makeRoundedBox(foreH.innerHalfW * 1.48, 0.14 * S, 0.72 * S, 0.025 * S, 2, 2.5), matDeck);
    foreDeck.position.set(0, foreH.deckY + 0.07 * S, foreH.z - 0.14 * S);
    animGroup.add(helmDeck, foreDeck);

    const mastStep = markNamedPart(makeMesh('mast_kerling_block', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.26 * S, 0.78 * S, 0.04 * S, 2, 2.4)), matDarkWood));
    mastStep.position.set(0, midH.deckY + 0.13 * S, 0.08 * S);
    animGroup.add(mastStep);

    const mastBaseY = midH.deckY + 0.16 * S;
    const mastZ = 0.08 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [L.rMastBase, 0],
        [L.rMastBase * 0.92, L.mastH * 0.35],
        [L.rMastTop * 1.15, L.mastH * 0.78],
        [L.rMastTop, L.mastH],
        [0, L.mastH]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('longship_main_mast', mastGeo, matDeck));
    mastMesh.position.set(0, mastBaseY, mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const mastRingGeo = new THREE.TorusGeometry(L.rMastBase * 0.96, 0.018 * S, 6, 14);
    mastRingGeo.rotateX(Math.PI * 0.5);
    for (const frac of [0.16, 0.48, 0.80]) {
        const ring = makeMesh(`mast_iron_ring_${Math.round(frac * 100)}`, mastRingGeo, matIron);
        ring.position.set(0, mastBaseY + L.mastH * frac, mastZ);
        ring.scale.setScalar(1 - frac * 0.32);
        animGroup.add(ring);
    }
    mastRingGeo.dispose();

    const mastTopY = mastBaseY + L.mastH;
    const mastCap = makeMesh('masthead_brass_cap', makeLatheProfile([
        [0, 0], [L.rMastTop * 1.45, 0], [L.rMastTop * 1.35, 0.10 * S],
        [L.rMastTop * 0.75, 0.18 * S], [L.rMastTop * 0.4, 0.30 * S], [0, 0.34 * S]
    ], 10), matBrass);
    mastCap.position.set(0, mastTopY - 0.02 * S, mastZ);
    animGroup.add(mastCap);

    const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, mastTopY - 0.10 * S, mastZ - L.rMastTop * 0.8], {
        role: 'cloth_chain', order: 'YXZ', axes: ['y', 'z'], limitsDeg: { y: [-35, 35], z: [-18, 18] }
    }));
    const pennantGeo = makeSubdividedSheet(0.28 * S, 1.05 * S, 0.016 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.12, curveZ: 0.08 * S, centered: false
    });
    pennantGeo.rotateZ(Math.PI * 0.5);
    pennantGeo.rotateY(Math.PI * 0.5);
    const pennantRig = bindAutoSkinByAxis('masthead_pennant', pennantGeo, matClothAccent, {
        boneCount: 3, bonePrefix: 'pennant', axis: 'z', invert: true, pinRoot: true, parent: pennantPivot
    });
    if (pennantRig && pennantRig.mesh) pennantRig.mesh.receiveShadow = false;
    pennantGeo.dispose();

    const yardY = hasFullSailAndShields ? mastTopY - 0.62 * S : midH.gunwaleY + 0.36 * S;
    const yardZ = hasFullSailAndShields ? mastZ + 0.14 * S : mastZ + 0.14 * S;
    const yardPts = [
        [-L.yardLen * 0.5, yardY, yardZ],
        [0, yardY + 0.04 * S, yardZ],
        [L.yardLen * 0.5, yardY, yardZ]
    ];
    const yardGeo = makeTaperedTube(yardPts, [0.036 * S, 0.056 * S, 0.036 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('longship_yardarm', yardGeo, matDarkWood)));
    yardGeo.dispose();

    const parrel = makeMesh('yardarm_parrel_collar', makeRoundedBox(0.24 * S, 0.18 * S, 0.24 * S, 0.04 * S, 2, 2.4), matIron);
    parrel.position.set(0, yardY + 0.02 * S, mastZ + 0.06 * S);
    animGroup.add(parrel);

    makeStrutBetween('rigging_forestay', [0, mastTopY - 0.24 * S, mastZ], [0, bowH.gunwaleY + 0.20 * S, bowH.z + 0.28 * S], 0.015 * S, matRope, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('rigging_backstay', [0, mastTopY - 0.24 * S, mastZ], [0, sternH.gunwaleY + 0.20 * S, sternH.z - 0.26 * S], 0.015 * S, matRope, { parent: animGroup, embed: 0.02 * S });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const [si, tShroud] of [[1, 0.44], [2, 0.56]]) {
            const sh = evalHull(tShroud);
            makeStrutBetween(`rigging_shroud_${tag}_${si}`, [sgn * 0.05 * S, mastTopY - 0.28 * S, mastZ], [sgn * (sh.halfW - 0.04 * S), sh.gunwaleY, sh.z], 0.013 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        }
    }

    if (hasFullSailAndShields) {
        const sailGeo = makeSubdividedSheet(L.sailW, L.sailH, 0.032 * S, {
            segX: 12, segY: 8, topWidthRatio: 0.96, bottomWidthRatio: 1.04,
            curveZ: 0.46 * S, pleatAmp: 0.032 * S, pleatCount: 6, centered: true
        });
        const sailMesh = markNamedPart(makeMesh('viking_square_sail', sailGeo, matSailStripe));
        sailMesh.position.set(0, yardY - L.sailH * 0.5 + 0.04 * S, yardZ + 0.03 * S);
        sailMesh.receiveShadow = false;
        animGroup.add(sailMesh);
        sailGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const aftSh = evalHull(0.28);
            const fwdSh = evalHull(0.72);
            makeStrutBetween(`yard_brace_${tag}`, [sgn * L.yardLen * 0.46, yardY, yardZ], [sgn * (aftSh.halfW - 0.05 * S), aftSh.gunwaleY, aftSh.z], 0.012 * S, matRope, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`sail_sheet_${tag}`, [sgn * L.sailW * 0.48, yardY - L.sailH + 0.08 * S, yardZ + 0.06 * S], [sgn * (fwdSh.halfW - 0.06 * S), fwdSh.gunwaleY, fwdSh.z], 0.012 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        }

        const shieldDiscGeo = makeLatheProfile([
            [0, 0], [L.rShield, 0], [L.rShield, 0.034 * S], [0, 0.044 * S]
        ], 16);
        shieldDiscGeo.rotateZ(-Math.PI * 0.5);
        const shieldRimGeo = new THREE.TorusGeometry(L.rShield, 0.022 * S, 6, 18);
        shieldRimGeo.rotateY(Math.PI * 0.5);
        const shieldBossGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.072 * S, 0.042 * S], [0.038 * S, 0.068 * S], [0, 0.078 * S]
        ], 10);
        shieldBossGeo.rotateZ(-Math.PI * 0.5);

        const shieldTs = [0.27, 0.38, 0.50, 0.62, 0.73];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let si = 0; si < shieldTs.length; si++) {
                const sh = evalHull(shieldTs[si]);
                const shGroup = makeGroup(`shield_${tag}_${si + 1}`);
                shGroup.position.set(sgn * (sh.halfW + 0.018 * S), sh.gunwaleY - 0.03 * S, sh.z);
                if (sgn < 0) shGroup.rotation.y = Math.PI;
                const shMat = (si + (sgn > 0 ? 0 : 1)) % 2 === 0 ? matShieldA : matShieldB;
                const disc = makeMesh(`shield_disc_${tag}_${si + 1}`, shieldDiscGeo, shMat);
                const rim = makeMesh(`shield_rim_${tag}_${si + 1}`, shieldRimGeo, matIron);
                rim.position.set(0.018 * S, 0, 0);
                const boss = makeMesh(`shield_boss_${tag}_${si + 1}`, shieldBossGeo, matIron);
                boss.position.set(0.034 * S, 0, 0);
                shGroup.add(disc, rim, boss);
                animGroup.add(shGroup);
            }
        }
        shieldDiscGeo.dispose();
        shieldRimGeo.dispose();
        shieldBossGeo.dispose();
    } else {
        const furledGeo = makeTaperedTube([
            [-L.yardLen * 0.44, yardY - 0.09 * S, yardZ],
            [0, yardY - 0.07 * S, yardZ],
            [L.yardLen * 0.44, yardY - 0.09 * S, yardZ]
        ], [0.09 * S, 0.135 * S, 0.09 * S], 14, 10);
        animGroup.add(markNamedPart(makeMesh('furled_sail_bundle', furledGeo, matSailFurled)));
        furledGeo.dispose();

        const lashGeo = new THREE.TorusGeometry(0.13 * S, 0.016 * S, 6, 12);
        lashGeo.rotateY(Math.PI * 0.5);
        for (const lx of [-0.95 * S, -0.35 * S, 0.35 * S, 0.95 * S]) {
            const lash = makeMesh(`furled_lash_${lx > 0 ? 'p' : 'n'}_${Math.round(Math.abs(lx) * 100)}`, lashGeo, matRope);
            lash.position.set(lx, yardY - 0.08 * S, yardZ);
            animGroup.add(lash);
        }
        lashGeo.dispose();
    }

    const oarBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.62 * S, 0.008 * S, 1, 2.6));
    if (hasOarsDeployed) {
        const oarTs = [0.32, 0.44, 0.56, 0.68];
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let oi = 0; oi < oarTs.length; oi++) {
                const oh = evalHull(oarTs[oi]);
                const pIn = [sgn * (oh.innerHalfW * 0.36), oh.gunwaleY - 0.08 * S, oh.z + 0.06 * S];
                const pOut = [sgn * (oh.halfW + L.oarLen * 0.72), oh.keelY + 0.06 * S, oh.z - 0.38 * S];
                makeStrutBetween(`oar_shaft_${tag}_${oi + 1}`, pIn, pOut, [L.rOar * 1.15, L.rOar * 0.85], matDeck, { parent: animGroup, embed: 0.02 * S });
                const blade = makeMesh(`oar_blade_${tag}_${oi + 1}`, oarBladeGeo, matDarkWood);
                blade.position.set(pOut[0], pOut[1], pOut[2]);
                blade.rotation.set(0.12, sgn * 1.32, sgn * 0.24);
                animGroup.add(blade);
            }
        }
    } else {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const stowedY = midH.deckY + 0.25 * S;
            makeStrutBetween(`stowed_oar_${tag}_1`, [sgn * 0.42 * S, stowedY, -1.15 * S], [sgn * 0.46 * S, stowedY, 1.15 * S], L.rOar, matDeck, { parent: animGroup });
            makeStrutBetween(`stowed_oar_${tag}_2`, [sgn * 0.50 * S, stowedY + 0.03 * S, -1.05 * S], [sgn * 0.54 * S, stowedY + 0.03 * S, 1.05 * S], L.rOar, matDeck, { parent: animGroup });
        }
    }
    oarBladeGeo.dispose();

    const rudderH = evalHull(0.20);
    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', animGroup, [-(rudderH.halfW + 0.05 * S), rudderH.gunwaleY - 0.14 * S, rudderH.z], {
        role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const rudderBoss = makeMesh('rudder_mount_boss', makeRoundedBox(0.12 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5), matIron);
    rudderBoss.position.set(0.04 * S, 0, 0);
    const rudderBladeGeo = makeBeveledExtrude([
        [-0.04 * S, 0.24 * S], [0.05 * S, 0.24 * S], [0.09 * S, -0.32 * S],
        [0.14 * S, -0.92 * S], [0.02 * S, -1.02 * S], [-0.08 * S, -0.88 * S], [-0.06 * S, -0.25 * S]
    ], 0.046 * S, 0.01 * S, { axis: 'x', cornerRadius: 0.018 * S });
    const rudderBlade = makeMesh('steerboard_rudder_blade', rudderBladeGeo, matDarkWood);
    rudderBlade.position.set(-0.02 * S, 0, 0);
    rudderBlade.rotation.x = 0.22;
    const tiller = makeMesh('rudder_tiller_handle', makeRoundedBox(0.42 * S, 0.048 * S, 0.052 * S, 0.014 * S, 1, 2.5), matDeck);
    tiller.position.set(0.20 * S, 0.20 * S, 0);
    rudderPivot.add(rudderBoss, rudderBlade, tiller);
    rudderBladeGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 0.84, 0], [L.rBarrel, 0.14 * S],
        [L.rBarrel, 0.30 * S], [L.rBarrel * 0.84, 0.44 * S], [0, 0.44 * S]
    ], 12);
    const barrelMesh = makeMesh('deck_supply_barrel', barrelGeo, matHull);
    barrelMesh.position.set(0.36 * S, aftH.deckY + 0.14 * S, aftH.z + 0.26 * S);
    const barrelHoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.99, 0.014 * S, 6, 14);
    barrelHoopGeo.rotateX(Math.PI * 0.5);
    for (const hy of [0.11 * S, 0.33 * S]) {
        const hoop = makeMesh(`barrel_hoop_${Math.round(hy * 100)}`, barrelHoopGeo, matIron);
        hoop.position.set(0.36 * S, aftH.deckY + 0.14 * S + hy, aftH.z + 0.26 * S);
        animGroup.add(hoop);
    }
    animGroup.add(barrelMesh);
    barrelGeo.dispose();
    barrelHoopGeo.dispose();

    const chestMesh = makeMesh('deck_sea_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.32 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matDarkWood);
    chestMesh.position.set(-0.28 * S, foreH.deckY + 0.28 * S, foreH.z - 0.14 * S);
    chestMesh.rotation.y = 0.18;
    const chestClasp = makeMesh('deck_sea_chest_clasp', makeRoundedBox(0.10 * S, 0.12 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBrass);
    chestClasp.position.set(-0.25 * S, foreH.deckY + 0.32 * S, foreH.z + 0.03 * S);
    chestClasp.rotation.y = 0.18;
    animGroup.add(chestMesh, chestClasp);

    const brazierBowlGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0.02 * S], [0.13 * S, 0.12 * S], [0.14 * S, 0.18 * S], [0.11 * S, 0.18 * S], [0, 0.09 * S]
    ], 10);
    const emberGeo = new THREE.SphereGeometry(0.088 * S, 10, 8);
    const brazierMounts = [
        { tag: 'bow', x: -0.26 * S, y: foreH.gunwaleY + 0.18 * S, z: foreH.z + 0.14 * S, baseX: -0.20 * S, baseY: foreH.deckY + 0.14 * S },
        { tag: 'stern', x: 0.26 * S, y: aftH.gunwaleY + 0.16 * S, z: aftH.z - 0.10 * S, baseX: 0.20 * S, baseY: aftH.deckY + 0.14 * S }
    ];
    for (const bm of brazierMounts) {
        makeStrutBetween(`brazier_davit_${bm.tag}`, [bm.baseX, bm.baseY, bm.z], [bm.x, bm.y - 0.04 * S, bm.z], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const bowl = makeMesh(`iron_brazier_${bm.tag}`, brazierBowlGeo, matIron);
        bowl.position.set(bm.x, bm.y - 0.04 * S, bm.z);
        const ember = makeMesh(`brazier_ember_${bm.tag}`, emberGeo, matGlow, false);
        ember.position.set(bm.x, bm.y + 0.10 * S, bm.z);
        ember.scale.set(1, 0.72, 1);
        animGroup.add(bowl, ember);
    }
    brazierBowlGeo.dispose();
    emberGeo.dispose();

    addSocket('driver_seat', animGroup, [0.06 * S, aftH.deckY + 0.20 * S, aftH.z + 0.12 * S], [0, 0, 0], { accepts: ['character_driver'] });
    addSocket('front_entry', animGroup, [midH.halfW + 0.12 * S, midH.gunwaleY, 0.35 * S], [0, Math.PI * 0.5, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('cargo_slot_1', animGroup, [0, midH.deckY + 0.08 * S, -0.55 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, mastTopY + 0.32 * S, mastZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_longship_hull', type: 'box', parentNode: animGroup,
        center: [0, L.keelBaseY + L.hullDepth * 0.65, 0],
        halfExtents: [L.beamHalf * 1.02, L.hullDepth * 0.75, L.halfL * 1.04],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_longship_mast', type: 'capsule', parentNode: animGroup,
        center: [0, mastBaseY + L.mastH * 0.5, mastZ],
        radius: 0.16 * S, height: L.mastH, axis: 'y',
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}