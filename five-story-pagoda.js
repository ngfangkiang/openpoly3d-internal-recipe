// Asset: five_story_pagoda | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: 5-tier tapered timber pagoda on stepped stone kidan plinth, sweeping 4-sided curved eaves with upturned hip ridges, bronze sorin spire, recessed shoji windows, and asymmetric courtyard bonsai & toro lantern.
export const meta = {
    id: 'five_story_pagoda',
    name: 'Five-Story Pagoda with Curved Eaves',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pagoda', 'feudal_japan', 'temple', 'tower', 'curved_eaves', 'east_asian', 'building', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_slate', options: ['vermilion_slate', 'obsidian_gold', 'cedar_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'structure', default: 5, min: 3, max: 5, step: 1 },
        eaveFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLanternsAndBonsai: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Imperial Pagoda', values: { colorway: 'vermilion_slate', accentColor: '', floors: 5, eaveFlare: 1.0, hasLanternsAndBonsai: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Three-Story Shrine Tower', values: { colorway: 'cedar_jade', accentColor: '', floors: 3, eaveFlare: 0.85, hasLanternsAndBonsai: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Pagoda', values: { colorway: 'obsidian_gold', accentColor: '', floors: 5, eaveFlare: 1.2, hasLanternsAndBonsai: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern-Lit Night Pagoda', values: { colorway: 'vermilion_slate', accentColor: '#FF9E2C', floors: 5, eaveFlare: 1.05, hasLanternsAndBonsai: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Four-Story Cedar Pavilion', values: { colorway: 'cedar_jade', accentColor: '#FFBE42', floors: 4, eaveFlare: 1.1, hasLanternsAndBonsai: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['torii_shrine_gate', 'stone_garden_lantern', 'japanese_koi_bridge', 'feudal_samurai_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_slate', 'obsidian_gold', 'cedar_jade'], 'vermilion_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 3, 5, 5);
    const eaveFlare = clamp(options.eaveFlare, 0.85, 1.2, 1.0);
    const hasLanternsAndBonsai = options.hasLanternsAndBonsai !== undefined ? Boolean(options.hasLanternsAndBonsai) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, eaveFlare, hasLanternsAndBonsai, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_slate: {
            plaster: '#F3ECE0', timber: '#B8342A', darkWood: '#522E24', stone: '#7C848E',
            roof: '#384556', bronze: '#D4A24C', foliage: '#3B7D48', lantern: '#D94336', glow: '#FF9E2C'
        },
        obsidian_gold: {
            plaster: '#E8E2D6', timber: '#332C2E', darkWood: '#221E20', stone: '#5F6670',
            roof: '#272E3A', bronze: '#E4B854', foliage: '#2E6A44', lantern: '#C93B4B', glow: '#FFBE42'
        },
        cedar_jade: {
            plaster: '#F0EAD8', timber: '#8D5832', darkWood: '#54351E', stone: '#838986',
            roof: '#2D5F56', bronze: '#CFA04E', foliage: '#488A4E', lantern: '#D95B38', glow: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        floors,
        eaveFlare,
        hasLanternsAndBonsai: hasLanternsAndBonsai ? 1 : 0,
        plinthBaseW: 5.5 * S,
        plinthBaseH: 0.36 * S,
        plinthUpperW: 4.55 * S,
        plinthUpperH: 0.42 * S,
        plinthTopY: 0.77 * S,
        baseStoryW: 3.22 * S,
        baseStoryH: 1.46 * S,
        storyShrink: 0.855,
        heightShrink: 0.875,
        eaveOverhangBase: 0.96 * S * eaveFlare,
        eaveCurlBase: 0.16 * S * eaveFlare,
        spireH: 2.35 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const matPlaster = makeMat('mat_pagoda_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_pagoda_timber', 'wood_natural', { color: pal.timber, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matDarkWood = makeMat('mat_pagoda_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matStone = makeMat('mat_pagoda_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_pagoda_roof', 'primary_surface', { color: pal.roof, roughness: 0.46, metalness: 0.08, microKind: 'roof_tiles' });
    const matBronze = makeMat('mat_pagoda_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_pagoda_iron', 'metal_hardware', { color: '#383E46', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matFoliage = makeMat('mat_pagoda_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matLanternRed = makeMat('mat_pagoda_lantern', 'cloth_accent', {
        color: pal.lantern, roughness: 0.48, metalness: 0.04,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.08, nightEmissive: pal.lantern, nightEmissiveIntensity: 0.85
    });
    const matShojiGlow = makeMat('mat_pagoda_shoji_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pagoda_plaster) matByName.mat_pagoda_plaster.color.set(p.plaster);
        if (matByName.mat_pagoda_timber) matByName.mat_pagoda_timber.color.set(p.timber);
        if (matByName.mat_pagoda_dark_wood) matByName.mat_pagoda_dark_wood.color.set(p.darkWood);
        if (matByName.mat_pagoda_stone) matByName.mat_pagoda_stone.color.set(p.stone);
        if (matByName.mat_pagoda_roof) matByName.mat_pagoda_roof.color.set(p.roof);
        if (matByName.mat_pagoda_bronze) matByName.mat_pagoda_bronze.color.set(p.bronze);
        if (matByName.mat_pagoda_foliage) matByName.mat_pagoda_foliage.color.set(p.foliage);
        if (matByName.mat_pagoda_lantern) {
            matByName.mat_pagoda_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_pagoda_lantern, p.lantern, 0.08);
            setNightEmissive(matByName.mat_pagoda_lantern, p.lantern, 0.85);
        }
        if (matByName.mat_pagoda_shoji_glow) {
            matByName.mat_pagoda_shoji_glow.color.set(g);
            setDayEmissive(matByName.mat_pagoda_shoji_glow, g, 0.20);
            setNightEmissive(matByName.mat_pagoda_shoji_glow, g, 1.48);
        }
    });

    // 1. Stepped Stone Kidan Plinth & Front Temple Staircase
    const plinthBase = markNamedPart(makeMesh(
        'pagoda_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.09 * S, 2, 2.45),
        matStone
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = markNamedPart(makeMesh(
        'pagoda_plinth_upper',
        makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperW, 0.07 * S, 2, 2.45, 0.96),
        matStone
    ));
    plinthUpper.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthUpper);

    const plinthTrim = makeMesh(
        'pagoda_plinth_cap_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW + 0.14 * S, 0.09 * S, L.plinthUpperW + 0.14 * S, 0.025 * S, 2, 2.5)),
        matDarkWood
    );
    plinthTrim.position.set(0, L.plinthTopY - 0.02 * S, 0);
    animGroup.add(plinthTrim);

    const stairW = 1.46 * S;
    const stairStartZ = L.plinthUpperW * 0.5;
    for (let si = 0; si < 3; si++) {
        const treadH = (L.plinthTopY / 3) * (3 - si);
        const treadD = 0.28 * S;
        const treadGeo = makeRoundedBox(stairW - si * 0.02 * S, treadH, treadD, 0.025 * S, 1, 2.5);
        const tread = makeMesh(`pagoda_front_step_${si + 1}`, treadGeo, matStone);
        tread.position.set(0, treadH * 0.5, stairStartZ + treadD * (si + 0.45));
        animGroup.add(tread);
        treadGeo.dispose();
    }
    const cheekGeo = makeRoundedBox(0.18 * S, L.plinthTopY * 0.78, 0.92 * S, 0.03 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`pagoda_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sx * (stairW * 0.5 + 0.09 * S), L.plinthTopY * 0.39, stairStartZ + 0.40 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rearStep = makeMesh('pagoda_rear_service_step', makeRoundedBox(1.12 * S, L.plinthUpperH * 0.65, 0.36 * S, 0.03 * S, 1, 2.5), matStone);
    rearStep.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.30, -(L.plinthUpperW * 0.5 + 0.14 * S));
    animGroup.add(rearStep);

    // 2. Build Tapered Pagoda Stories & Sweeping 4-Sided Curved Eaves
    const towerGroup = new THREE.Group();
    towerGroup.name = 'pagoda_tower_stack';
    animGroup.add(towerGroup);

    const makeCurvedPagodaRoofGeo = (innerHalfW, outerHalfW, roofH, curlY, thick) => {
        const rIn = innerHalfW * Math.SQRT2;
        const rOut = outerHalfW * Math.SQRT2;
        const span = Math.max(0.12 * S, rOut - rIn);
        const pts = [[0, roofH]];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const r = rIn + span * u;
            const drop = roofH * Math.pow(1 - u, 1.65);
            const curl = curlY * Math.pow(u, 2.6);
            pts.push([r, drop + curl]);
        }
        pts.push([rOut - 0.03 * S, curlY - thick * 0.72]);
        pts.push([rIn + span * 0.35, -thick * 0.55]);
        pts.push([0, -thick * 0.55]);
        const geo = makeLatheProfile(pts, 4, null, 35);
        geo.rotateY(Math.PI * 0.25);
        return bakeConvexEdgeHighlight(geo, 0.12, 0.55);
    };

    let curY = L.plinthTopY - 0.02 * S;
    let firstEaveY = curY + L.baseStoryH;
    let firstEaveHalfW = L.baseStoryW * 0.5 + L.eaveOverhangBase;
    let topRoofPeakY = curY;
    let topEaveY = curY;
    let topEaveHalfW = L.baseStoryW * 0.5;
    let frontDoorHost = null;

    for (let i = 0; i < L.floors; i++) {
        const isGround = i === 0;
        const isTop = i === L.floors - 1;
        const sw = L.baseStoryW * Math.pow(L.storyShrink, i);
        const sh = L.baseStoryH * Math.pow(L.heightShrink, i);
        const halfW = sw * 0.5;
        const overhang = L.eaveOverhangBase * Math.pow(0.90, i);
        const curlY = L.eaveCurlBase * Math.pow(0.92, i);
        const roofH = (isTop ? 1.18 : 0.44) * S * Math.pow(0.94, i);
        const roofThick = (isTop ? 0.14 : 0.12) * S;

        // Core tapered shikkui plaster wall
        const wallMesh = markNamedPart(makeMesh(
            `pagoda_story_wall_${i + 1}`,
            makeRoundedBox(sw, sh, sw, 0.045 * S, 2, 2.45, L.wallTaper),
            matPlaster
        ));
        wallMesh.position.set(0, curY + sh * 0.5, 0);
        towerGroup.add(wallMesh);

        // Vermilion corner pillars & timber ring tie beam
        const colSize = (0.19 - i * 0.015) * S;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(colSize, sh + 0.04 * S, colSize, 0.025 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const col = makeMesh(`pagoda_col_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matTimber);
                col.position.set(sx * (halfW - colSize * 0.25), curY + sh * 0.5, sz * (halfW - colSize * 0.25));
                towerGroup.add(col);
            }
        }
        colGeo.dispose();

        // Upper story wrap-around wooden veranda & vermilion kōran balustrade
        if (!isGround) {
            const deckW = sw + 0.52 * S;
            const deckH = 0.10 * S;
            const deck = makeMesh(`pagoda_veranda_deck_${i + 1}`, makeRoundedBox(deckW, deckH, deckW, 0.025 * S, 1, 2.5), matDarkWood);
            deck.position.set(0, curY + deckH * 0.4, 0);
            towerGroup.add(deck);

            const railHalf = deckW * 0.5 - 0.07 * S;
            const railH = 0.30 * S;
            const railBarGeoX = makeRoundedBox(deckW - 0.06 * S, 0.055 * S, 0.065 * S, 0.012 * S, 1, 2.5);
            const railBarGeoZ = makeRoundedBox(0.065 * S, 0.055 * S, deckW - 0.18 * S, 0.012 * S, 1, 2.5);
            const postGeo = makeRoundedBox(0.075 * S, railH, 0.075 * S, 0.015 * S, 1, 2.5);
            for (const sgn of [-1, 1]) {
                const rx = makeMesh(`pagoda_rail_fb_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, railBarGeoX, matTimber);
                rx.position.set(0, curY + railH, sgn * railHalf);
                const rz = makeMesh(`pagoda_rail_lr_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, railBarGeoZ, matTimber);
                rz.position.set(sgn * railHalf, curY + railH - 0.01 * S, 0);
                towerGroup.add(rx, rz);
                for (const sz of [-1, 1]) {
                    const post = makeMesh(`pagoda_baluster_${i + 1}_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
                    post.position.set(sgn * railHalf, curY + railH * 0.52, sz * railHalf);
                    towerGroup.add(post);
                }
            }
            railBarGeoX.dispose(); railBarGeoZ.dispose(); postGeo.dispose();
        }

        // Tokyō (dougong) stepped eave brackets on all 4 facades
        const bracketY = curY + sh - 0.09 * S;
        const bracketDepth = 0.24 * S;
        const bracketGeo = makeRoundedBox(sw * 0.76, 0.16 * S, bracketDepth, 0.02 * S, 1, 2.5);
        for (const [bi, bx, bz, bry] of [
            [1, 0, halfW * L.wallTaper + 0.06 * S, 0],
            [2, 0, -(halfW * L.wallTaper + 0.06 * S), Math.PI],
            [3, halfW * L.wallTaper + 0.06 * S, 0, Math.PI * 0.5],
            [4, -(halfW * L.wallTaper + 0.06 * S), 0, -Math.PI * 0.5]
        ]) {
            const br = makeMesh(`pagoda_bracket_${i + 1}_${bi}`, bracketGeo, matTimber);
            br.position.set(bx, bracketY, bz);
            br.rotation.y = bry;
            towerGroup.add(br);
        }
        bracketGeo.dispose();

        // Recessed Temple Entry (Ground +Z) & Shoji Windows on all 4 facades
        const winY = curY + sh * (isGround ? 0.54 : 0.52);
        const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - curY) / sh);
        const faceZ = halfW * taperAtWin + 0.025 * S;
        const winW = sw * (isGround ? 0.34 : 0.36);
        const winH = sh * (isGround ? 0.44 : 0.48);

        if (isGround) {
            const doorW = 1.18 * S;
            const doorH = 1.16 * S;
            const doorFrame = markNamedPart(makeMesh(
                'pagoda_front_portal',
                makeRecessedPanel(doorW, doorH, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S),
                matTimber
            ));
            doorFrame.position.set(0, curY + doorH * 0.5, halfW + 0.04 * S);
            towerGroup.add(doorFrame);
            frontDoorHost = doorFrame;

            const doorGlow = makeMesh('pagoda_front_shoji', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matShojiGlow, false);
            doorGlow.position.set(0, curY + doorH * 0.5, halfW + 0.06 * S);
            const doorMullion = makeMesh('pagoda_front_mullion', makeRoundedBox(0.06 * S, doorH - 0.20 * S, 0.06 * S, 0.01 * S, 1, 2.5), matDarkWood);
            doorMullion.position.set(0, curY + doorH * 0.5, halfW + 0.095 * S);
            towerGroup.add(doorGlow, doorMullion);
        }

        const winFrameGeo = makeRecessedPanel(winW, winH, 0.14 * S, 0.06 * S, 0.08 * S, 0.015 * S);
        const winGlowGeo = makeRoundedBox(winW - 0.14 * S, winH - 0.14 * S, 0.035 * S, 0.008 * S, 1, 2.5);
        const faces = isGround
            ? [[2, 0, -faceZ, Math.PI], [3, faceZ, 0, Math.PI * 0.5], [4, -faceZ, 0, -Math.PI * 0.5]]
            : [[1, 0, faceZ, 0], [2, 0, -faceZ, Math.PI], [3, faceZ, 0, Math.PI * 0.5], [4, -faceZ, 0, -Math.PI * 0.5]];

        for (const [fi, fx, fz, fry] of faces) {
            const wf = makeMesh(`pagoda_win_frame_${i + 1}_${fi}`, winFrameGeo, matDarkWood);
            wf.position.set(fx, winY, fz);
            wf.rotation.y = fry;
            const wg = makeMesh(`pagoda_win_glow_${i + 1}_${fi}`, winGlowGeo, matShojiGlow, false);
            wg.position.set(fx + Math.sin(fry) * 0.025 * S, winY, fz + Math.cos(fry) * 0.025 * S);
            wg.rotation.y = fry;
            towerGroup.add(wf, wg);
        }
        winFrameGeo.dispose();
        winGlowGeo.dispose();

        // Sweeping 4-Sided Curved Eave Roof Skirt
        const roofBaseY = curY + sh - 0.05 * S;
        const innerRoofHalfW = isTop ? 0.18 * S : (sw * L.storyShrink * 0.48);
        const outerRoofHalfW = halfW + overhang;
        const roofGeo = makeCurvedPagodaRoofGeo(innerRoofHalfW, outerRoofHalfW, roofH, curlY, roofThick);
        const roofMesh = markNamedPart(makeMesh(`pagoda_curved_roof_${i + 1}`, roofGeo, matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        towerGroup.add(roofMesh);
        roofGeo.dispose();

        // 4 Sculpted Upturned Diagonal Hip Ridges (Kudari-Mune) + Golden Onigawara Corner Finials
        const finialGeo = makeSmoothBlob(0.075 * S * Math.pow(0.95, i), { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.0, scaleY: 1.35, scaleZ: 1.0 });
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p0 = [sx * (innerRoofHalfW + 0.02 * S), roofBaseY + roofH + 0.02 * S, sz * (innerRoofHalfW + 0.02 * S)];
                const midX = sx * (innerRoofHalfW + (outerRoofHalfW - innerRoofHalfW) * 0.55);
                const midZ = sz * (innerRoofHalfW + (outerRoofHalfW - innerRoofHalfW) * 0.55);
                const p1 = [midX, roofBaseY + roofH * 0.28 + curlY * 0.18, midZ];
                const tipX = sx * (outerRoofHalfW + 0.08 * S * eaveFlare);
                const tipZ = sz * (outerRoofHalfW + 0.08 * S * eaveFlare);
                const p2 = [tipX, roofBaseY + curlY * 1.35 + 0.06 * S, tipZ];

                const ridgeGeo = makeTaperedTube([p0, p1, p2], [0.065 * S, 0.055 * S, 0.042 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
                const ridge = makeMesh(`pagoda_hip_ridge_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ridgeGeo, matRoof);
                towerGroup.add(ridge);
                ridgeGeo.dispose();

                const finial = makeMesh(`pagoda_corner_finial_${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBronze);
                finial.position.set(tipX, p2[1] + 0.04 * S, tipZ);
                towerGroup.add(finial);
            }
        }
        finialGeo.dispose();

        if (isGround) {
            firstEaveY = roofBaseY;
            firstEaveHalfW = outerRoofHalfW;
        }
        if (isTop) {
            topRoofPeakY = roofBaseY + roofH;
            topEaveY = roofBaseY + curlY;
            topEaveHalfW = outerRoofHalfW;
        }
        curY = roofBaseY + roofH - 0.06 * S;
    }

    // 3. 512px East Asian Wadang Civilization Motif Plaque above Temple Entry
    if (frontDoorHost) {
        const matWadang = makeCanvasDecal('mat_pagoda_wadang_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.darkWood, primaryColor: pal.bronze, accentColor: pal.timber
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.24 });
        mountSurfaceDecal('pagoda_entry_wadang_crest', frontDoorHost, matWadang, [0.42 * S, 0.42 * S], {
            face: '+z', offsetUV: [0, 0.44 * S], surfaceOffset: 0.014 * S, parent: animGroup
        });
    }

    // 4. Bronze Sōrin Spire (Dew Basin, 9 Sacred Rings & Jewel Finial)
    const sH = L.spireH;
    const sorinPts = [
        [0, -0.08 * S],
        [0.34 * S, -0.06 * S],
        [0.36 * S, 0.14 * S],
        [0.26 * S, 0.24 * S],
        [0.24 * S, 0.34 * S],
        [0.10 * S, 0.42 * S]
    ];
    for (let rk = 0; rk < 9; rk++) {
        const ry = 0.46 * S + (rk / 9) * (sH * 0.56);
        const rRing = (0.175 - rk * 0.008) * S;
        sorinPts.push([0.085 * S, ry]);
        sorinPts.push([rRing, ry + 0.03 * S]);
        sorinPts.push([0.085 * S, ry + 0.065 * S]);
    }
    sorinPts.push(
        [0.065 * S, sH * 0.80],
        [0.16 * S, sH * 0.86],
        [0.08 * S, sH * 0.92],
        [0.13 * S, sH * 0.96],
        [0.04 * S, sH * 1.02],
        [0, sH * 1.06]
    );
    const sorinGeo = bakeConvexEdgeHighlight(makeLatheProfile(sorinPts, 12, null, 45));
    const sorin = markNamedPart(makeMesh('pagoda_sorin_spire', sorinGeo, matBronze));
    sorin.position.set(0, topRoofPeakY - 0.04 * S, 0);
    towerGroup.add(sorin);
    sorinGeo.dispose();

    // 5. Rear Garden Mossy Rocks (Back-3/4 Polish, Clamped Inside Plinth)
    const rockGeo = makeSmoothBlob(0.26 * S, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15, seed: 19 });
    for (const [ri, rx, rz, rs] of [[1, -1.62 * S, -2.02 * S, 1.0], [2, -1.24 * S, -2.14 * S, 0.72]]) {
        const rk = makeMesh(`pagoda_rear_rock_${ri}`, rockGeo, matStone);
        rk.scale.setScalar(rs);
        rk.position.set(rx, L.plinthBaseH + 0.11 * S * rs, rz);
        rk.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(rk);
    }
    rockGeo.dispose();

    // 6. Hero Asymmetric Courtyard Details (Stone Toro Lantern, Bonsai Pine, Chochin Lanterns & Wind Bells)
    if (hasLanternsAndBonsai) {
        // Front-right Stone Toro Lantern (strictly inside plinthBase footprint)
        const toroX = -2.18 * S;
        const toroZ = 2.16 * S;
        const toroBaseY = L.plinthBaseH - 0.02 * S;
        const toroPedGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [0.11 * S, 0.18 * S],
            [0.095 * S, 0.56 * S], [0.22 * S, 0.64 * S], [0.22 * S, 0.72 * S], [0, 0.72 * S]
        ], 6, null, 35);
        const toroPed = markNamedPart(makeMesh('pagoda_toro_lantern_base', toroPedGeo, matStone));
        toroPed.position.set(toroX, toroBaseY, toroZ);
        animGroup.add(toroPed);
        toroPedGeo.dispose();

        const toroCore = makeMesh('pagoda_toro_firebox', makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.03 * S, 1, 2.5), matShojiGlow, false);
        toroCore.position.set(toroX, toroBaseY + 0.82 * S, toroZ);
        animGroup.add(toroCore);

        const toroCapGeo = makeLatheProfile([
            [0, 0], [0.34 * S, 0], [0.30 * S, 0.06 * S], [0.14 * S, 0.18 * S],
            [0.07 * S, 0.26 * S], [0.09 * S, 0.31 * S], [0, 0.36 * S]
        ], 6, null, 35);
        const toroCap = makeMesh('pagoda_toro_cap', toroCapGeo, matStone);
        toroCap.position.set(toroX, toroBaseY + 0.92 * S, toroZ);
        animGroup.add(toroCap);
        toroCapGeo.dispose();

        // Front-left Gnarled Courtyard Bonsai Pine in Stone Planter
        const bonX = 2.10 * S;
        const bonZ = 2.08 * S;
        const bonY = L.plinthBaseH - 0.02 * S;
        const planterGeo = makeLatheProfile([
            [0, 0], [0.38 * S, 0], [0.42 * S, 0.18 * S], [0.36 * S, 0.22 * S], [0, 0.20 * S]
        ], 10, null, 40);
        const planter = makeMesh('pagoda_bonsai_planter', planterGeo, matStone);
        planter.position.set(bonX, bonY, bonZ);
        animGroup.add(planter);
        planterGeo.dispose();

        const trunkPts = [
            [bonX, bonY + 0.14 * S, bonZ],
            [bonX + 0.08 * S, bonY + 0.52 * S, bonZ + 0.04 * S],
            [bonX - 0.10 * S, bonY + 0.96 * S, bonZ - 0.06 * S],
            [bonX + 0.04 * S, bonY + 1.32 * S, bonZ + 0.02 * S]
        ];
        const trunkGeo = makeTaperedTube(trunkPts, [0.11 * S, 0.085 * S, 0.065 * S, 0.045 * S], 10, 7);
        const trunk = markNamedPart(makeMesh('pagoda_bonsai_trunk', trunkGeo, matDarkWood));
        animGroup.add(trunk);
        trunkGeo.dispose();

        const puffGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.25, seed: 42 });
        for (const [ci, cx, cy, cz, cs] of [
            [1, bonX + 0.24 * S, bonY + 0.88 * S, bonZ + 0.08 * S, 0.82],
            [2, bonX - 0.22 * S, bonY + 1.12 * S, bonZ - 0.10 * S, 0.90],
            [3, bonX + 0.04 * S, bonY + 1.42 * S, bonZ + 0.02 * S, 1.05]
        ]) {
            const puff = makeMesh(`pagoda_bonsai_canopy_${ci}`, puffGeo, matFoliage);
            puff.scale.setScalar(cs);
            puff.position.set(cx, cy, cz);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        // Twin Hanging Red Chochin Paper Lanterns flanking the front entrance under Eave 1
        const chochinGeo = makeLatheProfile([
            [0, -0.18 * S], [0.06 * S, -0.18 * S], [0.12 * S, -0.10 * S], [0.13 * S, 0],
            [0.12 * S, 0.10 * S], [0.06 * S, 0.18 * S], [0, 0.18 * S]
        ], 10, null, 45);
        for (const sx of [-1, 1]) {
            const lx = sx * 0.92 * S;
            const lz = L.baseStoryW * 0.5 + 0.42 * S;
            makeStrutBetween(`pagoda_chochin_cord_${sx > 0 ? 'l' : 'r'}`, [lx, firstEaveY + 0.02 * S, lz], [lx, firstEaveY - 0.24 * S, lz], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            const lan = makeMesh(`pagoda_chochin_lantern_${sx > 0 ? 'l' : 'r'}`, chochinGeo, matLanternRed, false);
            lan.position.set(lx, firstEaveY - 0.36 * S, lz);
            animGroup.add(lan);
        }
        chochinGeo.dispose();

        // Hanging Brass Corner Wind Bells (Fūrin) on Ground & Top Eave Corners
        const bellGeo = makeLatheProfile([
            [0, 0.09 * S], [0.045 * S, 0.07 * S], [0.06 * S, 0.02 * S], [0.078 * S, -0.06 * S], [0, -0.05 * S]
        ], 8, null, 40);
        for (const [tierTag, by, bHalfW] of [['bot', firstEaveY + L.eaveCurlBase * 0.65, firstEaveHalfW - 0.06 * S], ['top', topEaveY - 0.02 * S, topEaveHalfW - 0.05 * S]]) {
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const bx = sx * bHalfW;
                    const bz = sz * bHalfW;
                    makeStrutBetween(`pagoda_bell_chain_${tierTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [bx, by + 0.04 * S, bz], [bx, by - 0.14 * S, bz], 0.009 * S, matIron, { parent: animGroup, embed: 0.015 * S });
                    const bell = makeMesh(`pagoda_wind_bell_${tierTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bellGeo, matBronze);
                    bell.position.set(bx, by - 0.20 * S, bz);
                    animGroup.add(bell);
                }
            }
        }
        bellGeo.dispose();
    }

    // 7. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthUpperW * 0.5 + 0.92 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, topRoofPeakY + L.spireH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, L.plinthTopY + 1.32 * S, L.baseStoryW * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(plinthBase, { name: 'col_pagoda_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_pagoda_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}