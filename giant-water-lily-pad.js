// Asset: giant_water_lily_pad | Pack: nature | OpenPoly3D V1.0 Recipe
// Victoria amazonica giant floating water lily pad with upturned burgundy rim, radiating veins, water plinth, lotus blossom & dew pearls.

export const meta = {
    id: 'giant_water_lily_pad',
    name: 'Giant Water Lily Pad',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floating_platform', 'botanical_hero', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['nature', 'water_lily', 'lily_pad', 'pond', 'botanical', 'lotus', 'platform', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_amazon', options: ['emerald_amazon', 'jade_lotus', 'autumn_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padDiameter: { type: 'number', group: 'proportion', default: 2.2, min: 1.6, max: 2.8, step: 0.2 },
        rimHeight: { type: 'number', group: 'proportion', default: 0.18, min: 0.12, max: 0.26, step: 0.02 },
        hasBlossomAndBuds: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amazon Emerald Pad', values: { colorway: 'emerald_amazon', accentColor: '', padDiameter: 2.2, rimHeight: 0.18, hasBlossomAndBuds: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Pond Pad', values: { colorway: 'emerald_amazon', accentColor: '', padDiameter: 1.6, rimHeight: 0.12, hasBlossomAndBuds: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Lotus Platter', values: { colorway: 'jade_lotus', accentColor: '', padDiameter: 2.8, rimHeight: 0.24, hasBlossomAndBuds: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Bioluminescent', values: { colorway: 'jade_lotus', accentColor: '#FF9E2C', padDiameter: 2.2, rimHeight: 0.20, hasBlossomAndBuds: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Rim Basin', values: { colorway: 'autumn_bronze', accentColor: '#FF5C8A', padDiameter: 2.4, rimHeight: 0.26, hasBlossomAndBuds: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pond_stepping_stones', 'marsh_cattail_cluster', 'wooden_pond_footbridge', 'stone_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeCurvedPatch,
        makeRoundedBox, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_amazon', 'jade_lotus', 'autumn_bronze'], 'emerald_amazon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padDiameter = clamp(options.padDiameter, 1.6, 2.8, 2.2);
    const rimHeight = clamp(options.rimHeight, 0.12, 0.26, 0.18);
    const hasBlossomAndBuds = options.hasBlossomAndBuds !== undefined ? Boolean(options.hasBlossomAndBuds) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, padDiameter, rimHeight, hasBlossomAndBuds, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_amazon: {
            padTop: '#479D45', padVein: '#8FD158', rimOuter: '#7E2E42',
            water: '#1F6D7A', ripple: '#5BB6BE', stone: '#767E86',
            petalOuter: '#F6C2CC', petalInner: '#FFF3E8', glow: '#FFB833'
        },
        jade_lotus: {
            padTop: '#2E8A6E', padVein: '#7CE0A8', rimOuter: '#66345C',
            water: '#195875', ripple: '#55B4D4', stone: '#6D7682',
            petalOuter: '#F4A6C8', petalInner: '#FFF4FA', glow: '#00E5FF'
        },
        autumn_bronze: {
            padTop: '#6B8C3A', padVein: '#C4B84A', rimOuter: '#8A3B28',
            water: '#295F68', ripple: '#6DA8AA', stone: '#7D7872',
            petalOuter: '#F5B58A', petalInner: '#FFF2DC', glow: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_amazon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPadVal = padDiameter * 0.5 * S;
    const rimThickVal = 0.068 * S;
    const waterHVal = 0.095 * S;

    const L = strictLayout({
        S,
        rPad: rPadVal,
        rInner: rPadVal - rimThickVal,
        rimH: rimHeight * S,
        rimThick: rimThickVal,
        waterH: waterHVal,
        rWater: rPadVal * (hasBlossomAndBuds ? 1.34 : 1.20),
        padDeckY: waterHVal + 0.062 * S,
        rHub: 0.14 * S,
        rMini: rPadVal * 0.28,
        hasBlossomAndBuds
    });

    const matPadTop = makeMat('mat_lily_pad_top', 'primary_surface', {
        color: pal.padTop, roughness: 0.52, metalness: 0.04,
        microKind: 'hide_wrinkle', normalScale: 0.25, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matRimOuter = makeMat('mat_lily_rim_outer', 'secondary_trim', {
        color: pal.rimOuter, roughness: 0.64, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.0
    });
    const matVein = makeMat('mat_lily_vein', 'secondary_trim', {
        color: pal.padVein, roughness: 0.58, metalness: 0.02
    });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.14, metalness: 0.14, hdrMetalness: 0.28,
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0
    });
    const matRipple = makeMat('mat_water_ripple', 'glass_clear', {
        color: pal.ripple, roughness: 0.16, metalness: 0.10
    });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matPetalOuter = makeMat('mat_lotus_petal_outer', 'cloth_accent', {
        color: pal.petalOuter, roughness: 0.44, metalness: 0.02, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.0
    });
    const matPetalInner = makeMat('mat_lotus_petal_inner', 'cloth_accent', {
        color: pal.petalInner, roughness: 0.40, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matDew = makeMat('mat_dew_drop', 'glass_clear', {
        color: '#D8F6FF', roughness: 0.08, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0, nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matStamenGlow = makeMat('mat_stamen_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const veinDecalMat = makeCanvasDecal('mat_pad_vein_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.47;
        ctx2d.clearRect(0, 0, w, h);
        const bgGrad = ctx2d.createRadialGradient(cx, cy, rMax * 0.06, cx, cy, rMax);
        bgGrad.addColorStop(0, 'rgba(155, 224, 96, 0.26)');
        bgGrad.addColorStop(0.68, 'rgba(72, 158, 70, 0.10)');
        bgGrad.addColorStop(1, 'rgba(126, 46, 66, 0.28)');
        ctx2d.fillStyle = bgGrad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(182, 238, 122, 0.55)';
        ctx2d.lineWidth = 3.0;
        for (let ring = 1; ring <= 6; ring++) {
            const rr = rMax * (ring / 6.5);
            ctx2d.beginPath();
            for (let a = 0; a <= 48; a++) {
                const ang = (a / 48) * Math.PI * 2;
                const wob = Math.sin(ang * 12) * 3.5;
                const px = cx + Math.cos(ang) * (rr + wob);
                const py = cy + Math.sin(ang) * (rr + wob);
                if (a === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }

        ctx2d.strokeStyle = 'rgba(205, 245, 145, 0.45)';
        ctx2d.lineWidth = 2.0;
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rMax * 0.12, cy + Math.sin(ang) * rMax * 0.12);
            ctx2d.lineTo(cx + Math.cos(ang) * rMax * 0.96, cy + Math.sin(ang) * rMax * 0.96);
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.04, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_amazon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_pad_top) matByName.mat_lily_pad_top.color.set(p.padTop);
        if (matByName.mat_lily_rim_outer) matByName.mat_lily_rim_outer.color.set(p.rimOuter);
        if (matByName.mat_lily_vein) matByName.mat_lily_vein.color.set(p.padVein);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_water_ripple) matByName.mat_water_ripple.color.set(p.ripple);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_lotus_petal_outer) matByName.mat_lotus_petal_outer.color.set(p.petalOuter);
        if (matByName.mat_lotus_petal_inner) matByName.mat_lotus_petal_inner.color.set(p.petalInner);
        if (matByName.mat_stamen_glow) {
            matByName.mat_stamen_glow.color.set(g);
            setDayEmissive(matByName.mat_stamen_glow, g, 0.25);
            setNightEmissive(matByName.mat_stamen_glow, g, 1.55);
        }
        if (matByName.mat_dew_drop) {
            setDayEmissive(matByName.mat_dew_drop, g, 0.0);
            setNightEmissive(matByName.mat_dew_drop, g, 0.35);
        }
    });

    const segRing = lodSeg(32, 18);

    // 1. Pond Water Plinth (closed watertight lathe)
    const waterPts = [
        [0, 0],
        [L.rWater * 0.94, 0],
        [L.rWater, L.waterH * 0.42],
        [L.rWater * 0.97, L.waterH],
        [L.rWater * 0.72, L.waterH * 0.96],
        [0, L.waterH * 0.98]
    ];
    const waterPlinth = markNamedPart(makeMesh('pond_water_plinth', makeLatheProfile(waterPts, segRing), matWater));
    animGroup.add(waterPlinth);

    // Concentric subtle water ripple rings stepped proudly above plinth
    for (const [ri, rMul, rW] of [[1, 1.07, 0.022 * S], [2, 1.15, 0.016 * S]]) {
        const rr = L.rPad * rMul;
        if (rr + rW < L.rWater * 0.94) {
            const ry0 = L.waterH - 0.012 * S;
            const ry1 = L.waterH + 0.014 * S;
            const ripPts = [
                [rr - rW, ry0], [rr + rW, ry0],
                [rr + rW * 0.65, ry1], [rr - rW * 0.65, ry1],
                [rr - rW, ry0]
            ];
            const ripMesh = makeMesh(`water_ripple_ring_${ri}`, makeLatheProfile(ripPts, segRing), matRipple, false);
            animGroup.add(ripMesh);
        }
    }

    // 2. Giant Water Lily Pad Inner Deck (closed watertight lathe, flat top at L.padDeckY for flush decal)
    const padDeckPts = [
        [0, L.waterH * 0.48],
        [L.rInner * 0.88, L.waterH * 0.56],
        [L.rPad * 0.98, L.waterH * 0.86],
        [L.rInner + 0.02 * S, L.padDeckY],
        [L.rInner * 0.55, L.padDeckY - 0.008 * S],
        [0, L.padDeckY - 0.014 * S]
    ];
    const padDeckMesh = markNamedPart(makeMesh('lily_pad_deck', makeLatheProfile(padDeckPts, segRing), matPadTop));
    animGroup.add(padDeckMesh);

    mountSurfaceDecal('pad_vein_pattern', padDeckMesh, veinDecalMat, [L.rInner * 1.84, L.rInner * 1.84], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Upturned Victoria amazonica Tray Rim (closed watertight annular lathe)
    const rimBotY = L.padDeckY - 0.024 * S;
    const rimTopY = L.padDeckY + L.rimH;
    const rimPts = [
        [L.rInner - 0.018 * S, rimBotY],
        [L.rPad - 0.008 * S, rimBotY],
        [L.rPad + 0.008 * S, L.padDeckY + L.rimH * 0.42],
        [L.rPad, rimTopY - 0.018 * S],
        [L.rPad - L.rimThick * 0.48, rimTopY],
        [L.rInner, rimTopY - 0.016 * S],
        [L.rInner - 0.008 * S, L.padDeckY + L.rimH * 0.30],
        [L.rInner - 0.018 * S, rimBotY]
    ];
    const padRimMesh = markNamedPart(makeMesh('lily_pad_upturned_rim', makeLatheProfile(rimPts, segRing), matPadTop));
    animGroup.add(padRimMesh);

    // Outer burgundy botanical rim skin (stepped >= 0.012*S proud of outer rim wall, zero Z-fighting)
    const collarBotY = L.waterH * 0.72;
    const collarTopY = rimTopY - 0.022 * S;
    const collarPts = [
        [L.rPad - 0.012 * S, collarBotY],
        [L.rPad + 0.016 * S, collarBotY + 0.015 * S],
        [L.rPad + 0.022 * S, L.padDeckY + L.rimH * 0.45],
        [L.rPad + 0.014 * S, collarTopY],
        [L.rPad - 0.008 * S, collarTopY - 0.010 * S],
        [L.rPad - 0.012 * S, collarBotY]
    ];
    const rimCollarMesh = markNamedPart(makeMesh('lily_rim_burgundy_collar', makeLatheProfile(collarPts, segRing), matRimOuter));
    animGroup.add(rimCollarMesh);

    // 4. Central Petiole Hub + 12 Radiating Raised Structural Veins
    const hubMesh = markNamedPart(makeMesh('pad_center_hub', makeSmoothBlob(L.rHub, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.32, scaleZ: 1.05 }), matVein));
    hubMesh.position.set(0, L.padDeckY + 0.006 * S, 0);
    animGroup.add(hubMesh);

    const veinCount = 12;
    for (let i = 0; i < veinCount; i++) {
        const ang = (i / veinCount) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rStart = L.rHub * 0.55;
        const rMid = L.rInner * 0.52;
        const rEnd = L.rInner + 0.012 * S;
        const veinPts = [
            [ca * rStart, L.padDeckY + 0.012 * S, sa * rStart],
            [ca * rMid, L.padDeckY + 0.010 * S, sa * rMid],
            [ca * rEnd, L.padDeckY + 0.016 * S, sa * rEnd]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.032 * S, 0.022 * S, 0.014 * S], 6, 6);
        animGroup.add(makeMesh(`pad_vein_rib_${i + 1}`, veinGeo, matVein));
    }

    // 12 Outer Vertical Rim Ribs (chunky vinyl botanical ribbing hugging outer rim)
    for (let i = 0; i < 12; i++) {
        const ang = ((i + 0.5) / 12) * Math.PI * 2;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rBase = L.rPad + 0.016 * S;
        const ribPts = [
            [ca * (rBase - 0.006 * S), L.waterH * 0.78, sa * (rBase - 0.006 * S)],
            [ca * (rBase + 0.012 * S), L.padDeckY + L.rimH * 0.44, sa * (rBase + 0.012 * S)],
            [ca * (rBase - 0.004 * S), rimTopY - 0.016 * S, sa * (rBase - 0.004 * S)]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.018 * S, 0.014 * S], 5, 5);
        animGroup.add(makeMesh(`rim_outer_rib_${i + 1}`, ribGeo, matRimOuter));
    }

    // Dual Drainage Notch Accents on opposite rim sides
    const notchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.rimH * 0.72, 0.13 * S, 0.025 * S, 2, 2.4));
    for (const [ni, ang] of [[1, 0.18], [2, Math.PI + 0.18]]) {
        const notch = makeMesh(`rim_drainage_notch_${ni}`, notchGeo, matRimOuter);
        notch.position.set(Math.cos(ang) * (L.rPad - 0.006 * S), L.padDeckY + L.rimH * 0.62, Math.sin(ang) * (L.rPad - 0.006 * S));
        notch.rotation.y = -ang;
        animGroup.add(notch);
    }
    notchGeo.dispose();

    // 5. Glossy Crystal Dew Pearls resting on the pad deck
    const dewPositions = [
        [L.rInner * 0.42, L.rInner * 0.34, 0.048 * S],
        [L.rInner * 0.50, L.rInner * 0.24, 0.032 * S],
        [-L.rInner * 0.32, L.rInner * 0.48, 0.042 * S],
        [L.rInner * 0.22, -L.rInner * 0.56, 0.038 * S],
        [L.rInner * 0.34, -L.rInner * 0.48, 0.026 * S],
        [-L.rInner * 0.58, -L.rInner * 0.08, 0.036 * S]
    ];
    for (const [di, [dx, dz, rDew]] of dewPositions.entries()) {
        const dewGeo = makeSmoothBlob(rDew, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.08, scaleY: 0.68, scaleZ: 1.04, seed: di + 11 });
        const dew = makeMesh(`pad_dew_drop_${di + 1}`, dewGeo, matDew);
        dew.position.set(dx, L.padDeckY + rDew * 0.46, dz);
        animGroup.add(dew);
    }

    // 6. Matte Pond River Pebbles anchored inside water plinth perimeter
    const pebbleSpecs = [
        [-L.rPad * 1.06, -L.rPad * 0.32, 0.13 * S, 0.4],
        [-L.rPad * 0.98, -L.rPad * 0.48, 0.085 * S, 1.1],
        [L.rPad * 1.04, L.rPad * 0.36, 0.11 * S, -0.6],
        [L.rPad * 0.94, L.rPad * 0.50, 0.075 * S, 0.8]
    ];
    for (const [pi, [px, pz, rPeb, ry]] of pebbleSpecs.entries()) {
        const dist = Math.hypot(px, pz);
        const maxR = L.rWater - rPeb * 1.25;
        const clampedX = dist > maxR ? (px / dist) * maxR : px;
        const clampedZ = dist > maxR ? (pz / dist) * maxR : pz;
        const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: pi + 31 });
        const peb = makeMesh(`pond_pebble_${pi + 1}`, pebGeo, matStone);
        peb.position.set(clampedX, L.waterH + rPeb * 0.16, clampedZ);
        peb.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(peb);
    }

    // 7. Hero Asymmetric Lotus Blossom, Twin Floating Buds & Satellite Baby Pad
    let lotusGroup = null;
    if (L.hasBlossomAndBuds) {
        lotusGroup = markNamedPart(makeGroup('hero_lotus_blossom'));
        const blossomX = -L.rInner * 0.40;
        const blossomZ = -L.rInner * 0.34;
        lotusGroup.position.set(blossomX, L.padDeckY - 0.012 * S, blossomZ);
        animGroup.add(lotusGroup);

        // Calyx sepal cup
        const sepalGeo = makeCurvedPatch(0.14 * S, 0.24 * S, 0.022 * S, 0.24, 0.32, { segX: 4, segY: 4, oval: 0.88 });
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const sep = makeMesh(`lotus_sepal_${i + 1}`, sepalGeo, matPadTop);
            sep.position.set(Math.cos(ang) * 0.11 * S, 0.045 * S, Math.sin(ang) * 0.11 * S);
            sep.rotation.set(0, -ang + Math.PI * 0.5, 0);
            sep.rotateX(-1.12);
            lotusGroup.add(sep);
        }
        sepalGeo.dispose();

        // Outer petal tier (8 wide cupped petals)
        const outerPetalGeo = makeCurvedPatch(0.16 * S, 0.28 * S, 0.024 * S, 0.28, 0.36, { segX: 4, segY: 4, oval: 0.92 });
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + 0.15;
            const pet = makeMesh(`lotus_petal_outer_${i + 1}`, outerPetalGeo, matPetalOuter);
            pet.position.set(Math.cos(ang) * 0.13 * S, 0.085 * S, Math.sin(ang) * 0.13 * S);
            pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
            pet.rotateX(-0.92);
            lotusGroup.add(pet);
        }
        outerPetalGeo.dispose();

        // Middle petal tier (8 fuller rose petals)
        const midPetalGeo = makeCurvedPatch(0.14 * S, 0.25 * S, 0.022 * S, 0.32, 0.40, { segX: 4, segY: 4, oval: 0.92 });
        for (let i = 0; i < 8; i++) {
            const ang = ((i + 0.5) / 8) * Math.PI * 2 + 0.15;
            const pet = makeMesh(`lotus_petal_mid_${i + 1}`, midPetalGeo, matPetalInner);
            pet.position.set(Math.cos(ang) * 0.095 * S, 0.115 * S, Math.sin(ang) * 0.095 * S);
            pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
            pet.rotateX(-0.58);
            lotusGroup.add(pet);
        }
        midPetalGeo.dispose();

        // Inner upright petals (6 cream petals)
        const innerPetalGeo = makeCurvedPatch(0.11 * S, 0.20 * S, 0.018 * S, 0.34, 0.42, { segX: 4, segY: 4, oval: 0.94 });
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const pet = makeMesh(`lotus_petal_inner_${i + 1}`, innerPetalGeo, matPetalInner);
            pet.position.set(Math.cos(ang) * 0.058 * S, 0.132 * S, Math.sin(ang) * 0.058 * S);
            pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
            pet.rotateX(-0.26);
            lotusGroup.add(pet);
        }
        innerPetalGeo.dispose();

        // Glowing golden stamen receptacle + 8 stamen pearls
        const recepPts = [
            [0, 0.02 * S], [0.075 * S, 0.04 * S], [0.095 * S, 0.125 * S], [0.068 * S, 0.155 * S], [0, 0.162 * S]
        ];
        const recepMesh = markNamedPart(makeMesh('lotus_stamen_core', makeLatheProfile(recepPts, 14), matStamenGlow));
        lotusGroup.add(recepMesh);

        const stamenTipGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 1.25 });
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const tip = makeMesh(`lotus_stamen_tip_${i + 1}`, stamenTipGeo, matStamenGlow);
            tip.position.set(Math.cos(ang) * 0.072 * S, 0.168 * S, Math.sin(ang) * 0.072 * S);
            lotusGroup.add(tip);
        }
        stamenTipGeo.dispose();

        // Twin Floating Unopened Lotus Buds on arched stems
        const budLathePts = [
            [0, 0], [0.068 * S, 0.03 * S], [0.088 * S, 0.095 * S], [0.052 * S, 0.175 * S], [0, 0.22 * S]
        ];
        const budGeo = makeLatheProfile(budLathePts, 14);
        const budSpecs = [
            [1, L.rPad * 0.88, L.rPad * 0.68, 0.24 * S, 0.14],
            [2, -L.rPad * 0.84, L.rPad * 0.72, 0.19 * S, -0.18]
        ];
        for (const [bi, bx, bz, stemH, lean] of budSpecs) {
            const dist = Math.hypot(bx, bz);
            const maxR = L.rWater - 0.14 * S;
            const cx = dist > maxR ? (bx / dist) * maxR : bx;
            const cz = dist > maxR ? (bz / dist) * maxR : bz;
            const stemPts = [
                [cx * 0.94, L.waterH * 0.60, cz * 0.94],
                [cx * 0.98 + lean * 0.15 * S, L.waterH + stemH * 0.55, cz * 0.98],
                [cx, L.waterH + stemH, cz]
            ];
            animGroup.add(makeMesh(`lotus_bud_stem_${bi}`, makeTaperedTube(stemPts, [0.026 * S, 0.022 * S, 0.020 * S], 6, 6), matVein));
            const budMesh = markNamedPart(makeMesh(`lotus_bud_${bi}`, budGeo, matPetalOuter));
            budMesh.position.set(cx, L.waterH + stemH - 0.015 * S, cz);
            budMesh.rotation.z = lean;
            animGroup.add(budMesh);
        }
        budGeo.dispose();

        // Satellite Baby Lily Pad on back-right water surface
        const miniX = L.rPad * 0.84, miniZ = -L.rPad * 0.66;
        const miniDist = Math.hypot(miniX, miniZ);
        const maxMiniR = L.rWater - L.rMini - 0.06 * S;
        const mX = miniDist > maxMiniR ? (miniX / miniDist) * maxMiniR : miniX;
        const mZ = miniDist > maxMiniR ? (miniZ / miniDist) * maxMiniR : miniZ;
        const miniPts = [
            [0, L.waterH * 0.58], [L.rMini * 0.92, L.waterH * 0.68],
            [L.rMini, L.waterH + 0.052 * S], [L.rMini * 0.86, L.waterH + 0.056 * S],
            [L.rMini * 0.80, L.waterH + 0.032 * S], [0, L.waterH + 0.030 * S]
        ];
        const miniPad = markNamedPart(makeMesh('satellite_baby_lily_pad', makeLatheProfile(miniPts, 20), matPadTop));
        miniPad.position.set(mX, 0, mZ);
        animGroup.add(miniPad);

        const miniHub = makeMesh('satellite_baby_hub', makeSmoothBlob(L.rMini * 0.18, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.35 }), matVein);
        miniHub.position.set(mX, L.waterH + 0.034 * S, mZ);
        animGroup.add(miniHub);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.padDeckY, L.rPad + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0.12 * S, L.padDeckY + 0.01 * S, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.padDeckY + L.rimH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([padDeckMesh, padRimMesh], { name: 'col_lily_pad_body', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(waterPlinth, { name: 'col_pond_water_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (lotusGroup) {
        addAutoCollider(lotusGroup, { name: 'col_lotus_blossom', type: 'sphere', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}