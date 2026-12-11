// Asset: candy_tower | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Multi-tier vinyl_chibi confectionery fairytale tower with helical glaze ribbons, waffle-cone/frosting-dome roof, and candy-cane balcony.
export const meta = {
    id: 'candy_tower',
    name: 'Candy Tower',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'tower', 'candy', 'fairytale', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_macaron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tiers: { type: 'number', group: 'proportion', default: 2, min: 2, max: 3, step: 1 },
        hasCandyCanesAndBalcony: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'waffle_cone', options: ['waffle_cone', 'frosting_dome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Waffle Tower', values: { colorway: 'strawberry_cream', accentColor: '', tiers: 2, hasCandyCanesAndBalcony: true, roofStyle: 'waffle_cone', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cupcake Watchtower', values: { colorway: 'strawberry_cream', accentColor: '', tiers: 2, hasCandyCanesAndBalcony: false, roofStyle: 'waffle_cone', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Macaron Citadel', values: { colorway: 'blueberry_macaron', accentColor: '', tiers: 3, hasCandyCanesAndBalcony: true, roofStyle: 'waffle_cone', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Mint Sugar Lantern', values: { colorway: 'mint_choco', accentColor: '#FF3B6B', tiers: 2, hasCandyCanesAndBalcony: true, roofStyle: 'frosting_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Triple Frosting Spire', values: { colorway: 'blueberry_macaron', accentColor: '#00E5FF', tiers: 3, hasCandyCanesAndBalcony: false, roofStyle: 'frosting_dome', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gingerbread_bakery', 'lollipop_garden_lamp', 'peppermint_gate_arch', 'sugar_crystal_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        makeBonePivot, bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_macaron'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tiers = clampInt(options.tiers, 2, 3, 2);
    const hasCandyCanesAndBalcony = options.hasCandyCanesAndBalcony !== undefined ? Boolean(options.hasCandyCanesAndBalcony) : true;
    const roofStyle = pick(options.roofStyle, ['waffle_cone', 'frosting_dome'], 'waffle_cone');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tiers, hasCandyCanesAndBalcony, roofStyle, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            wall: '#F9C6D2', wallAlt: '#FCE4EC', frosting: '#FFF6E8',
            glaze: '#E64266', roof: '#E4A85B', biscuit: '#C48A52',
            choco: '#5C3422', bush: '#FF94B2', glow: '#FFB84D'
        },
        mint_choco: {
            wall: '#B8EBD6', wallAlt: '#DCF7EC', frosting: '#FFF8EC',
            glaze: '#2BA88A', roof: '#D99B58', biscuit: '#B87E4A',
            choco: '#47281B', bush: '#7CE0BA', glow: '#FF8A5C'
        },
        blueberry_macaron: {
            wall: '#C3C8F7', wallAlt: '#E2E5FC', frosting: '#FFF7F0',
            glaze: '#5E68D8', roof: '#E0A45C', biscuit: '#BE8452',
            choco: '#522E28', bush: '#A4AEF5', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const tier1BaseY = plinthH - 0.02 * S;
    const tier1H = 2.05 * S;
    const tier2BaseY = tier1BaseY + tier1H - 0.04 * S;
    const tier2H = 1.55 * S;
    const tier3BaseY = tier2BaseY + tier2H - 0.04 * S;
    const tier3H = 1.18 * S;
    const topDrumBaseY = tiers === 3 ? tier3BaseY : tier2BaseY;
    const topDrumH = tiers === 3 ? tier3H : tier2H;
    const roofBaseY = topDrumBaseY + topDrumH - 0.04 * S;
    const rRoofBase = (tiers === 3 ? 0.96 : 1.18) * S;
    const roofH = (roofStyle === 'waffle_cone' ? 2.15 : 1.52) * S;

    const L = strictLayout({
        S, tiers, hasCandyCanesAndBalcony,
        rPlinthBot: 2.18 * S, rPlinthTop: 2.02 * S, plinthH,
        tier1BaseY, tier1H, rTier1Bot: 1.32 * S, rTier1Top: 1.18 * S,
        tier2BaseY, tier2H, rTier2Bot: 1.02 * S, rTier2Top: 0.90 * S,
        tier3BaseY, tier3H, rTier3Bot: 0.78 * S, rTier3Top: 0.68 * S,
        roofBaseY, rRoofBase, roofH,
        spirePeakY: roofBaseY + roofH + 0.42 * S
    });

    const matBiscuit = makeMat('mat_candy_biscuit', 'stone_mineral', { color: pal.biscuit, roughness: 0.86, metalness: 0.02 });
    const matWall = makeMat('mat_candy_wall', 'primary_surface', { color: pal.wall, roughness: 0.56, metalness: 0.02 });
    const matWallAlt = makeMat('mat_candy_wall_alt', 'primary_surface', { color: pal.wallAlt, roughness: 0.54, metalness: 0.02 });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.35 });
    const matGlaze = makeMat('mat_candy_glaze', 'cloth_accent', { color: pal.glaze, roughness: 0.16, metalness: 0.08, hdrClearcoat: 0.82 });
    const matRoof = makeMat('mat_candy_roof', 'primary_surface', { color: roofStyle === 'waffle_cone' ? pal.roof : pal.frosting, roughness: roofStyle === 'waffle_cone' ? 0.62 : 0.34, metalness: 0.03, microKind: roofStyle === 'waffle_cone' ? 'woven_basket' : 'cloth_fold' });
    const matChoco = makeMat('mat_candy_choco', 'wood_natural', { color: pal.choco, roughness: 0.48, metalness: 0.04 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: '#E2B454', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCotton = makeMat('mat_candy_cotton', 'primary_surface', { color: pal.bush, roughness: 0.88, metalness: 0.01 });
    const matFlag = makeMat('mat_candy_flag', 'cloth_accent', { color: pal.glaze, roughness: 0.64, metalness: 0.02, side: THREE.DoubleSide });
    const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_biscuit) matByName.mat_candy_biscuit.color.set(p.biscuit);
        if (matByName.mat_candy_wall) matByName.mat_candy_wall.color.set(p.wall);
        if (matByName.mat_candy_wall_alt) matByName.mat_candy_wall_alt.color.set(p.wallAlt);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_glaze) matByName.mat_candy_glaze.color.set(p.glaze);
        if (matByName.mat_candy_roof) matByName.mat_candy_roof.color.set(applied.roofStyle === 'frosting_dome' ? p.frosting : p.roof);
        if (matByName.mat_candy_choco) matByName.mat_candy_choco.color.set(p.choco);
        if (matByName.mat_candy_cotton) matByName.mat_candy_cotton.color.set(p.bush);
        if (matByName.mat_candy_flag) matByName.mat_candy_flag.color.set(p.glaze);
        if (matByName.mat_candy_glow) {
            matByName.mat_candy_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_glow, g, 0.22);
            setNightEmissive(matByName.mat_candy_glow, g, 1.55);
        }
    });

    const segDrum = lodSeg(24, 14);

    // 1. Stepped Biscuit & Icing Plinth
    const plinthBaseGeo = makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot + 0.04 * S, 0.08 * S],
        [L.rPlinthBot, L.plinthH * 0.68], [0, L.plinthH * 0.68]
    ], segDrum);
    const plinthBase = markNamedPart(makeMesh('candy_plinth_base', plinthBaseGeo, matBiscuit));
    animGroup.add(plinthBase);

    const plinthIcingGeo = makeLatheProfile([
        [0, L.plinthH * 0.62], [L.rPlinthTop, L.plinthH * 0.62],
        [L.rPlinthTop + 0.03 * S, L.plinthH * 0.84], [L.rPlinthTop - 0.04 * S, L.plinthH],
        [0, L.plinthH]
    ], segDrum);
    const plinthIcing = markNamedPart(makeMesh('candy_plinth_icing', plinthIcingGeo, matFrosting));
    animGroup.add(plinthIcing);

    // Wafer stepping stones clamped inside plinth footprint
    const stepGeo = makeRoundedBox(0.56 * S, 0.06 * S, 0.28 * S, 0.02 * S, 1, 2.4);
    for (let si = 0; si < 2; si++) {
        const st = makeMesh(`wafer_step_${si + 1}`, stepGeo, matBiscuit);
        st.position.set(0, L.plinthH + 0.02 * S, L.rTier1Bot + 0.24 * S + si * 0.30 * S);
        st.rotation.y = (si === 0 ? 0.04 : -0.05);
        animGroup.add(st);
    }
    stepGeo.dispose();

    // 2. Multi-Tier Tapered Tower Drums + Piped Frosting Cornices
    const buildDrumTier = (idx, baseY, h, rBot, rTop, matDrum) => {
        const drumGeo = makeLatheProfile([
            [0, baseY], [rBot, baseY], [rBot + 0.02 * S, baseY + 0.08 * S],
            [rTop, baseY + h - 0.08 * S], [rTop - 0.02 * S, baseY + h], [0, baseY + h]
        ], segDrum);
        const drumMesh = markNamedPart(makeMesh(`candy_tier_${idx}_drum`, drumGeo, matDrum));
        animGroup.add(drumMesh);

        const collarY = baseY + h - 0.06 * S;
        const collarGeo = makeLatheProfile([
            [0, collarY - 0.08 * S], [rTop + 0.08 * S, collarY - 0.08 * S],
            [rTop + 0.14 * S, collarY + 0.02 * S], [rTop + 0.10 * S, collarY + 0.12 * S],
            [0, collarY + 0.12 * S]
        ], segDrum);
        const collarMesh = markNamedPart(makeMesh(`candy_tier_${idx}_cornice`, collarGeo, matFrosting));
        animGroup.add(collarMesh);

        const dripCount = idx === 1 ? 10 : 8;
        const dripGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.95, scaleY: 1.45, scaleZ: 0.95 });
        for (let di = 0; di < dripCount; di++) {
            const ang = (di / dripCount) * Math.PI * 2 + idx * 0.35;
            const rDrip = rTop + 0.07 * S;
            const drop = makeMesh(`frosting_drip_${idx}_${di + 1}`, dripGeo, matFrosting);
            drop.position.set(Math.sin(ang) * rDrip, collarY - 0.12 * S - (di % 2) * 0.04 * S, Math.cos(ang) * rDrip);
            animGroup.add(drop);
        }
        dripGeo.dispose();

        const ribGeo = wrapRibbonOnSurface(
            (y) => {
                const t = Math.max(0, Math.min(1, (y - baseY) / h));
                return rBot + (rTop - rBot) * t;
            },
            baseY + 0.18 * S, baseY + h - 0.24 * S,
            { turns: idx === 1 ? 1.25 : 1.0, samples: 36, thickness: 0.045 * S, width: 0.11 * S, embed: 0.015 * S, startDeg: idx * 55, profile: 'strap' }
        );
        const ribMesh = makeMesh(`candy_tier_${idx}_ribbon`, ribGeo, matGlaze);
        animGroup.add(ribMesh);
    };

    buildDrumTier(1, L.tier1BaseY, L.tier1H, L.rTier1Bot, L.rTier1Top, matWall);
    buildDrumTier(2, L.tier2BaseY, L.tier2H, L.rTier2Bot, L.rTier2Top, matWallAlt);
    if (L.tiers === 3) {
        buildDrumTier(3, L.tier3BaseY, L.tier3H, L.rTier3Bot, L.rTier3Top, matWall);
    }

    // 3. Recessed Chocolate-Wafer Front Entry Portal (+Z)
    const doorH = 1.42 * S;
    const doorW = 0.96 * S;
    const doorD = 0.26 * S;
    const doorZ = L.rTier1Bot - 0.04 * S;
    const doorFrame = markNamedPart(makeMesh(
        'candy_entry_portal',
        makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.16 * S, 0.022 * S),
        matChoco
    ));
    doorFrame.position.set(0, L.tier1BaseY + doorH * 0.5 + 0.02 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('candy_door_knob', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(0.24 * S, L.tier1BaseY + doorH * 0.46, doorZ + doorD * 0.5 - 0.08 * S);
    animGroup.add(doorKnob);

    const awningMesh = markNamedPart(makeMesh(
        'candy_entry_awning',
        bakeConvexEdgeHighlight(makeRoundedBox(1.32 * S, 0.14 * S, 0.62 * S, 0.04 * S, 2, 2.4)),
        matGlaze
    ));
    awningMesh.position.set(0, L.tier1BaseY + doorH + 0.14 * S, doorZ + 0.26 * S);
    awningMesh.rotation.x = 0.22;
    animGroup.add(awningMesh);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.48 * S, L.tier1BaseY + doorH - 0.26 * S, doorZ - 0.02 * S],
            [sgn * 0.48 * S, L.tier1BaseY + doorH + 0.08 * S, doorZ + 0.46 * S],
            0.036 * S, matFrosting, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // 512px Round Peppermint Crest Decal above Entry
    const crestMat = makeCanvasDecal('mat_candy_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#FFF6E8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.glaze;
        ctx2d.lineWidth = w * 0.08;
        for (let i = 0; i < 6; i++) {
            const a0 = (i / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a0 + 0.45) * rad * 0.58,
                cy + Math.sin(a0 + 0.45) * rad * 0.58,
                cx + Math.cos(a0) * rad * 0.94,
                cy + Math.sin(a0) * rad * 0.94
            );
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#E2B454';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.12 });

    const crestPlaque = makeMesh('candy_crest_plaque', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0, 0.06 * S]
    ], 16), matBrass);
    crestPlaque.rotation.x = Math.PI * 0.5;
    crestPlaque.position.set(0, L.tier1BaseY + doorH + 0.36 * S, L.rTier1Top + 0.02 * S);
    animGroup.add(crestPlaque);
    mountSurfaceDecal('candy_crest_emblem', crestPlaque, crestMat, [0.38 * S, 0.38 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Illuminated Recessed Candy Windows on All 4 Cardinal Directions (Front, Back, Left, Right)
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.40 * S, 0.50 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.66 * S, 0.08 * S, 0.20 * S, 0.02 * S, 1, 2.5);

    const mountWindow = (name, y, rAtY, angRad) => {
        const sx = Math.sin(angRad), cz = Math.cos(angRad);
        const wx = sx * (rAtY + 0.02 * S), wz = cz * (rAtY + 0.02 * S);
        const wf = makeMesh(`${name}_frame`, winFrameGeo, matFrosting);
        wf.position.set(wx, y, wz);
        wf.rotation.y = angRad;
        const wg = makeMesh(`${name}_glass`, winGlassGeo, matGlow, false);
        wg.position.set(sx * (rAtY + 0.04 * S), y, cz * (rAtY + 0.04 * S));
        wg.rotation.y = angRad;
        const ws = makeMesh(`${name}_sill`, winSillGeo, matChoco);
        ws.position.set(sx * (rAtY + 0.05 * S), y - 0.35 * S, cz * (rAtY + 0.05 * S));
        ws.rotation.y = angRad;
        animGroup.add(wf, wg, ws);
    };

    const t1WinY = L.tier1BaseY + L.tier1H * 0.54;
    const t1WinR = L.rTier1Bot + (L.rTier1Top - L.rTier1Bot) * 0.54;
    mountWindow('win_t1_back', t1WinY, t1WinR, Math.PI);
    mountWindow('win_t1_left', t1WinY, t1WinR, Math.PI * 0.5);
    mountWindow('win_t1_right', t1WinY, t1WinR, -Math.PI * 0.5);

    const t2WinY = L.tier2BaseY + L.tier2H * 0.50;
    const t2WinR = L.rTier2Bot + (L.rTier2Top - L.rTier2Bot) * 0.50;
    mountWindow('win_t2_front', t2WinY, t2WinR, 0);
    mountWindow('win_t2_back', t2WinY, t2WinR, Math.PI);
    mountWindow('win_t2_right', t2WinY, t2WinR, -Math.PI * 0.5);

    if (L.tiers === 3) {
        const t3WinY = L.tier3BaseY + L.tier3H * 0.50;
        const t3WinR = L.rTier3Bot + (L.rTier3Top - L.rTier3Bot) * 0.50;
        mountWindow('win_t3_front', t3WinY, t3WinR, 0);
        mountWindow('win_t3_back', t3WinY, t3WinR, Math.PI);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // 5. Roof Silhouette (Waffle Cone vs. Swirled Frosting Dome)
    if (roofStyle === 'waffle_cone') {
        const coneGeo = makeLatheProfile([
            [0, L.roofBaseY],
            [L.rRoofBase + 0.10 * S, L.roofBaseY],
            [L.rRoofBase + 0.14 * S, L.roofBaseY + 0.12 * S],
            [L.rRoofBase * 0.82, L.roofBaseY + L.roofH * 0.28],
            [L.rRoofBase * 0.48, L.roofBaseY + L.roofH * 0.62],
            [L.rRoofBase * 0.16, L.roofBaseY + L.roofH * 0.90],
            [0, L.roofBaseY + L.roofH]
        ], segDrum);
        const coneMesh = markNamedPart(makeMesh('candy_waffle_roof', coneGeo, matRoof));
        animGroup.add(coneMesh);

        const glazeCapGeo = makeLatheProfile([
            [0, L.roofBaseY + L.roofH * 0.62],
            [L.rRoofBase * 0.50, L.roofBaseY + L.roofH * 0.62],
            [L.rRoofBase * 0.34, L.roofBaseY + L.roofH * 0.80],
            [L.rRoofBase * 0.14, L.roofBaseY + L.roofH * 0.94],
            [0, L.roofBaseY + L.roofH + 0.04 * S]
        ], segDrum);
        animGroup.add(makeMesh('candy_roof_glaze_cap', glazeCapGeo, matGlaze));
    } else {
        const domeGeo = makeLatheProfile([
            [0, L.roofBaseY],
            [L.rRoofBase + 0.08 * S, L.roofBaseY],
            [L.rRoofBase + 0.12 * S, L.roofBaseY + L.roofH * 0.24],
            [L.rRoofBase * 0.86, L.roofBaseY + L.roofH * 0.42],
            [L.rRoofBase * 0.92, L.roofBaseY + L.roofH * 0.52],
            [L.rRoofBase * 0.64, L.roofBaseY + L.roofH * 0.72],
            [L.rRoofBase * 0.68, L.roofBaseY + L.roofH * 0.80],
            [L.rRoofBase * 0.28, L.roofBaseY + L.roofH * 0.94],
            [0, L.roofBaseY + L.roofH]
        ], segDrum);
        const domeMesh = markNamedPart(makeMesh('candy_frosting_dome', domeGeo, matRoof));
        animGroup.add(domeMesh);

        const swirlBandGeo = wrapRibbonOnSurface(
            (y) => {
                const t = Math.max(0, Math.min(1, (y - L.roofBaseY) / L.roofH));
                return L.rRoofBase * (1.0 - t * 0.72);
            },
            L.roofBaseY + 0.14 * S, L.roofBaseY + L.roofH * 0.82,
            { turns: 2.2, samples: 40, thickness: 0.055 * S, width: 0.10 * S, embed: 0.02 * S, profile: 'round' }
        );
        animGroup.add(makeMesh('candy_dome_swirl', swirlBandGeo, matGlaze));
    }

    // Cherry & Brass Spire Finial + Skinned Pennant Flag
    const cherryMesh = markNamedPart(makeMesh('candy_spire_cherry', makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 10, amp: 0.04 }), matGlaze));
    cherryMesh.position.set(0, L.roofBaseY + L.roofH + 0.12 * S, 0);
    animGroup.add(cherryMesh);

    makeStrutBetween('candy_flag_pole', [0, L.roofBaseY + L.roofH + 0.16 * S, 0], [0, L.spirePeakY + 0.46 * S, 0], 0.026 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    const finialOrb = makeMesh('candy_pole_finial', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matBrass);
    finialOrb.position.set(0, L.spirePeakY + 0.48 * S, 0);
    animGroup.add(finialOrb);

    const flagPivot = makeBonePivot('flag_pivot', animGroup, [0, L.spirePeakY + 0.30 * S, 0], {
        role: 'flag_root', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
        limitsDeg: { y: [-35, 35], z: [-15, 15] }
    });
    const flagLen = 0.78 * S;
    const flagGeo = makeSubdividedSheet(flagLen, 0.32 * S, 0.018 * S, {
        segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.72, pleatAmp: 0.028 * S, pleatCount: 2, centered: true
    });
    flagGeo.translate(flagLen * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('candy_pennant_flag', flagGeo, matFlag, {
        boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
    });
    flagRig.mesh.receiveShadow = false;

    // 6. Hero Asymmetric Candy-Cane Pillars, Side Wafer Balcony, Rear Sugar Chimney & Swirl Lollipops
    if (L.hasCandyCanesAndBalcony) {
        // Side Wafer Balcony (+X on Tier 2)
        const balcY = L.tier2BaseY + 0.14 * S;
        const balcX = L.rTier2Bot + 0.34 * S;
        const balcDeck = markNamedPart(makeMesh(
            'candy_side_balcony',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.14 * S, 1.04 * S, 0.04 * S, 2, 2.4)),
            matBiscuit
        ));
        balcDeck.position.set(balcX, balcY, 0);
        animGroup.add(balcDeck);

        for (const sz of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(
                `balc_strut_${sz > 0 ? 'f' : 'b'}`,
                [L.rTier2Bot - 0.08 * S, balcY - 0.42 * S, sz],
                [balcX + 0.24 * S, balcY - 0.04 * S, sz],
                0.045 * S, matChoco, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const railY = balcY + 0.44 * S;
        const postX = balcX + 0.30 * S;
        for (const pz of [-0.42 * S, 0, 0.42 * S]) {
            makeStrutBetween(`balc_post_${pz === 0 ? 'm' : pz > 0 ? 'f' : 'b'}`, [postX, balcY + 0.04 * S, pz], [postX, railY, pz], 0.032 * S, matFrosting, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('balc_rail_outer', [postX, railY, -0.44 * S], [postX, railY, 0.44 * S], 0.036 * S, matGlaze, { parent: animGroup, embed: 0.02 * S });
        for (const sz of [-0.42 * S, 0.42 * S]) {
            makeStrutBetween(`balc_rail_side_${sz > 0 ? 'f' : 'b'}`, [L.rTier2Bot - 0.06 * S, railY, sz], [postX, railY, sz], 0.034 * S, matGlaze, { parent: animGroup, embed: 0.02 * S });
        }

        // Giant Hooked Candy Cane Column (-X front-left, clamped inside plinth)
        const canePts = [
            [-1.36 * S, L.plinthH - 0.04 * S, 0.92 * S],
            [-1.36 * S, L.plinthH + 1.05 * S, 0.92 * S],
            [-1.36 * S, L.plinthH + 1.62 * S, 0.92 * S],
            [-1.50 * S, L.plinthH + 1.84 * S, 0.92 * S],
            [-1.70 * S, L.plinthH + 1.82 * S, 0.92 * S],
            [-1.76 * S, L.plinthH + 1.62 * S, 0.92 * S]
        ];
        const caneMesh = markNamedPart(makeMesh('candy_cane_pillar', makeTaperedTube(canePts, 0.11 * S, 20, 12, { capEnds: true }), matFrosting));
        animGroup.add(caneMesh);

        const caneStripeGeo = wrapRibbonOnSurface(0.112 * S, L.plinthH + 0.04 * S, L.plinthH + 1.56 * S, {
            turns: 3.5, samples: 40, thickness: 0.018 * S, width: 0.075 * S, embed: 0.008 * S, profile: 'strap'
        });
        const caneStripe = makeMesh('candy_cane_stripe', caneStripeGeo, matGlaze);
        caneStripe.position.set(-1.36 * S, 0, 0.92 * S);
        animGroup.add(caneStripe);

        // Hanging Sugar-Lantern suspended from Candy Cane Hook via Brass Chain
        const lanternY = L.plinthH + 1.24 * S;
        makeStrutBetween('candy_lantern_chain', [-1.74 * S, L.plinthH + 1.64 * S, 0.92 * S], [-1.74 * S, lanternY + 0.16 * S, 0.92 * S], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const lanternCap = makeMesh('candy_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.10 * S], [0, 0.14 * S]
        ], 10), matBrass);
        lanternCap.position.set(-1.74 * S, lanternY + 0.08 * S, 0.92 * S);
        const lanternCore = makeMesh('candy_lantern_glow', makeSmoothBlob(0.12 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleY: 1.25 }), matGlow, false);
        lanternCore.position.set(-1.74 * S, lanternY - 0.02 * S, 0.92 * S);
        animGroup.add(lanternCap, lanternCore);

        // Rear Asymmetric Sugar-Steam Chimney (-X, -Z back for back_34 storytelling)
        const chimX = -0.82 * S, chimZ = -0.82 * S;
        const chimH = L.tier1H + 0.85 * S;
        const chimney = markNamedPart(makeMesh('candy_sugar_chimney', makeRoundedBox(0.38 * S, chimH, 0.38 * S, 0.06 * S, 2, 2.4, 0.90), matChoco));
        chimney.position.set(chimX, L.tier1BaseY + chimH * 0.5, chimZ);
        const chimRim = makeMesh('candy_chimney_rim', makeRoundedBox(0.48 * S, 0.12 * S, 0.48 * S, 0.04 * S, 2, 2.4), matFrosting);
        chimRim.position.set(chimX, L.tier1BaseY + chimH + 0.04 * S, chimZ);
        animGroup.add(chimney, chimRim);
    }

    // 7. Ground-Level Cotton-Candy Bushes & Swirl Lollipops (All Clamped Inside Plinth Radius)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.86, scaleZ: 1.15 });
    const bushCoords = [
        [1.18 * S, 1.04 * S],
        [-1.08 * S, -1.16 * S],
        [1.24 * S, -0.96 * S]
    ];
    for (const [bi, [bx, bz]] of bushCoords.entries()) {
        const bush = makeMesh(`cotton_bush_${bi + 1}`, bushGeo, matCotton);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const lolliDiscGeo = makeLatheProfile([
        [0, -0.055 * S], [0.24 * S, -0.055 * S], [0.26 * S, 0], [0.24 * S, 0.055 * S], [0, 0.055 * S]
    ], 18);
    const lolliCoords = [
        [1.46 * S, 0.62 * S, 0.92 * S, 0.35],
        [-1.42 * S, -0.58 * S, 0.84 * S, -0.65]
    ];
    for (const [li, [lx, lz, lh, ry]] of lolliCoords.entries()) {
        makeStrutBetween(`lollipop_stick_${li + 1}`, [lx, L.plinthH - 0.04 * S, lz], [lx, L.plinthH + lh, lz], 0.026 * S, matFrosting, { parent: animGroup, embed: 0.03 * S });
        const head = makeMesh(`lollipop_head_${li + 1}`, lolliDiscGeo, matGlaze);
        head.position.set(lx, L.plinthH + lh + 0.18 * S, lz);
        head.rotation.set(Math.PI * 0.5, 0, ry);
        animGroup.add(head);
        mountSurfaceDecal(`lollipop_swirl_${li + 1}`, head, crestMat, [0.42 * S, 0.42 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    lolliDiscGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rTier1Bot + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spirePeakY + 0.52 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (L.hasCandyCanesAndBalcony) {
        addSocket('balcony_mount', animGroup, [L.rTier2Bot + 0.34 * S, L.tier2BaseY + 0.22 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([plinthBase, plinthIcing], { name: 'col_candy_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_candy_tower_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}