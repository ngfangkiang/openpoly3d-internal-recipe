// Asset: frontier_mine_entrance | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Sculpted rocky hillside mine portal with shored timber framing, recessed shaft, rails & frontier props.
// Rig: static_diorama | Archetype: nature_structure | Scale-aware 1:1 physical layout.

export const meta = {
    id: 'frontier_mine_entrance',
    name: 'Frontier Mine Entrance',
    pack: 'wild_west',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['mine', 'entrance', 'cave', 'frontier', 'wild_west', 'mining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gold_rush', options: ['gold_rush', 'iron_granite', 'copper_canyon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasTrackAndProps: { type: 'boolean', group: 'structure', default: true },
        hasVentAndBoulders: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gold Rush Portal',
            values: { colorway: 'gold_rush', accentColor: '', portalWidth: 4.6, hasTrackAndProps: true, hasVentAndBoulders: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Granite Adit',
            values: { colorway: 'iron_granite', accentColor: '', portalWidth: 4.0, hasTrackAndProps: false, hasVentAndBoulders: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Mine',
            values: { colorway: 'copper_canyon', accentColor: '', portalWidth: 5.2, hasTrackAndProps: true, hasVentAndBoulders: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Lantern',
            values: { colorway: 'gold_rush', accentColor: '#FF9E2C', portalWidth: 4.6, hasTrackAndProps: true, hasVentAndBoulders: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vent Shaft Outcrop',
            values: { colorway: 'iron_granite', accentColor: '#00E5FF', portalWidth: 4.9, hasTrackAndProps: false, hasVentAndBoulders: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mining_ore_cart', 'frontier_pickaxe_rack', 'western_water_tower', 'dynamite_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeImplicitBlob,
        makeSmoothBlob, makeLatheProfile, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gold_rush', 'iron_granite', 'copper_canyon'], 'gold_rush');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalWidth = clamp(options.portalWidth, 4.0, 5.2, 4.6);
    const hasTrackAndProps = options.hasTrackAndProps !== undefined ? Boolean(options.hasTrackAndProps) : true;
    const hasVentAndBoulders = options.hasVentAndBoulders !== undefined ? Boolean(options.hasVentAndBoulders) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalWidth, hasTrackAndProps, hasVentAndBoulders, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gold_rush: {
            stone: '#8B7664', rockDark: '#6A5849', dirt: '#B58D63', timber: '#9C6B3F',
            timberDark: '#6E4726', iron: '#3A414A', ore: '#E4B23A', scrub: '#6C8C47', glow: '#FF9E2C'
        },
        iron_granite: {
            stone: '#737B87', rockDark: '#535A66', dirt: '#7B746C', timber: '#865C38',
            timberDark: '#593B22', iron: '#343A42', ore: '#B8C4D0', scrub: '#4E7A4B', glow: '#FF9E2C'
        },
        copper_canyon: {
            stone: '#A8624A', rockDark: '#7D4533', dirt: '#C68860', timber: '#8F5A34',
            timberDark: '#5F3A20', iron: '#3A3D44', ore: '#47B89C', scrub: '#7A8E46', glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.gold_rush;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tunnelWBase = Math.min(2.08, portalWidth * 0.44);
    const plinthWVal = (portalWidth + 1.1) * S;
    const plinthDVal = 4.65 * S;
    const plinthHVal = 0.24 * S;
    const bermHVal = 0.14 * S;
    const bermTopYVal = plinthHVal + bermHVal - 0.02 * S;
    const tunnelWVal = tunnelWBase * S;
    const tunnelHVal = 2.12 * S;
    const portalZVal = 0.68 * S;
    const cliffHVal = 3.15 * S;

    const L = strictLayout({
        S,
        plinthW: plinthWVal,
        plinthH: plinthHVal,
        plinthD: plinthDVal,
        bermW: plinthWVal - 0.34 * S,
        bermH: bermHVal,
        bermD: plinthDVal - 0.34 * S,
        bermTopY: bermTopYVal,
        cliffW: portalWidth * S,
        cliffH: cliffHVal,
        cliffTopY: bermTopYVal + cliffHVal,
        tunnelW: tunnelWVal,
        tunnelH: tunnelHVal,
        tunnelD: 1.18 * S,
        portalZ: portalZVal,
        portalHalfSpan: tunnelWVal * 0.5 + 0.14 * S,
        postW: 0.24 * S,
        lintelH: 0.28 * S,
        lintelD: 0.34 * S,
        trackGauge: 0.92 * S
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matStone = makeMat('mat_mine_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, weathering: weatherOpt });
    const matRockDark = makeMat('mat_mine_rock_dark', 'stone_mineral', { color: pal.rockDark, roughness: 0.91, metalness: 0.02, weathering: weatherOpt });
    const matDirt = makeMat('mat_mine_dirt', 'stone_mineral', { color: pal.dirt, roughness: 0.90, metalness: 0.02 });
    const matVoid = makeMat('mat_mine_void', 'stone_mineral', { color: '#1A1D22', roughness: 0.94, metalness: 0.0 });
    const matTimber = makeMat('mat_mine_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: weatherOpt });
    const matTimberDark = makeMat('mat_mine_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.03 });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matOre = makeMat('mat_mine_ore', 'metal_hardware', { color: pal.ore, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matScrub = makeMat('mat_mine_scrub', 'primary_surface', { color: pal.scrub, roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_mine_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_mine_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#52341C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#3A2312';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(22, h * 0.36); ctx2d.lineTo(w - 22, h * 0.36);
        ctx2d.moveTo(22, h * 0.68); ctx2d.lineTo(w - 22, h * 0.68);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF2D6';
        ctx2d.font = 'bold 56px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OLD GULCH MINE', w * 0.5, h * 0.38, w - 68);
        ctx2d.fillStyle = '#E8B84B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SHAFT 04  •  CAUTION', w * 0.5, h * 0.72, w - 84);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gold_rush;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mine_stone) matByName.mat_mine_stone.color.set(p.stone);
        if (matByName.mat_mine_rock_dark) matByName.mat_mine_rock_dark.color.set(p.rockDark);
        if (matByName.mat_mine_dirt) matByName.mat_mine_dirt.color.set(p.dirt);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.timber);
        if (matByName.mat_mine_timber_dark) matByName.mat_mine_timber_dark.color.set(p.timberDark);
        if (matByName.mat_mine_ore) matByName.mat_mine_ore.color.set(p.ore);
        if (matByName.mat_mine_scrub) matByName.mat_mine_scrub.color.set(p.scrub);
        if (matByName.mat_mine_lantern_glow) {
            matByName.mat_mine_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_mine_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_mine_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped miniature diorama plinth & earth berm
    const plinth = markNamedPart(makeMesh('mine_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matRockDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const earthBerm = markNamedPart(makeMesh('mine_earth_berm', makeRoundedBox(L.bermW, L.bermH, L.bermD, 0.05 * S, 2, 2.45, 0.96), matDirt));
    earthBerm.position.set(0, L.plinthH + L.bermH * 0.5 - 0.02 * S, 0);
    animGroup.add(earthBerm);

    // 2. Sculpted rocky cliff massif (implicit metaball core + faceted rock buttresses)
    const halfCliffX = L.cliffW * 0.34;
    const cliffPrimitives = [
        { op: 'add', pos: [0, 1.65 * S, -0.82 * S], rx: L.cliffW * 0.42, ry: 1.48 * S, rz: 1.05 * S },
        { op: 'add', pos: [-halfCliffX, 1.12 * S, -0.18 * S], rx: 0.98 * S, ry: 1.24 * S, rz: 1.12 * S },
        { op: 'add', pos: [halfCliffX, 1.06 * S, -0.22 * S], rx: 0.94 * S, ry: 1.18 * S, rz: 1.08 * S },
        { op: 'add', pos: [-0.42 * S, 2.48 * S, -0.58 * S], rx: 1.08 * S, ry: 0.78 * S, rz: 0.88 * S },
        { op: 'add', pos: [0.58 * S, 2.34 * S, -0.46 * S], rx: 0.96 * S, ry: 0.72 * S, rz: 0.84 * S },
        { op: 'add', pos: [0, 0.92 * S, -1.22 * S], rx: L.cliffW * 0.40, ry: 1.04 * S, rz: 0.78 * S },
        { op: 'sub', pos: [0, L.tunnelH * 0.46, L.portalZ - 0.16 * S], rx: L.tunnelW * 0.56, ry: L.tunnelH * 0.54, rz: 0.96 * S }
    ];
    const cliffCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob(cliffPrimitives, {
        resolution: 22, blend: 0.24 * S, noiseAmp: 0.055 * S, noiseFreq: 1.6, seed: 41
    })), 0.12);
    const cliffCore = markNamedPart(makeMesh('mine_cliff_core', cliffCoreGeo, matStone));
    cliffCore.position.set(0, L.bermTopY - 0.06 * S, 0);
    animGroup.add(cliffCore);

    const buttressSpecs = [
        ['mine_rock_buttress_l', L.portalHalfSpan + 0.58 * S, L.bermTopY + 0.58 * S, 0.26 * S, 0.62 * S, 1.15, 1.32, 0.96, matStone, 11],
        ['mine_rock_buttress_r', -(L.portalHalfSpan + 0.56 * S), L.bermTopY + 0.64 * S, 0.22 * S, 0.64 * S, 1.18, 1.38, 0.98, matStone, 17],
        ['mine_rock_crown_l', 0.84 * S, L.bermTopY + 2.46 * S, -0.18 * S, 0.56 * S, 1.35, 0.82, 1.05, matRockDark, 23],
        ['mine_rock_crown_r', -0.76 * S, L.bermTopY + 2.62 * S, -0.32 * S, 0.62 * S, 1.42, 0.88, 1.08, matStone, 29],
        ['mine_rock_rear_ridge', 0.32 * S, L.bermTopY + 1.48 * S, -1.48 * S, 0.78 * S, 1.55, 1.12, 0.88, matRockDark, 37],
        ['mine_rock_rear_step', -0.88 * S, L.bermTopY + 0.72 * S, -1.56 * S, 0.66 * S, 1.38, 0.94, 0.84, matStone, 43]
    ];
    for (const [bName, bx, by, bz, br, sx, sy, sz, bMat, bSeed] of buttressSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
            wSeg: 8, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed
        })), 0.10);
        const bm = makeMesh(bName, bGeo, bMat);
        bm.position.set(bx, by, bz);
        bm.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.08);
        animGroup.add(bm);
    }

    // 3. Recessed dark mine tunnel shaft & interior shoring ribs
    const tunnelAlcove = markNamedPart(makeMesh(
        'mine_tunnel_alcove',
        makeRecessedPanel(L.tunnelW + 0.08 * S, L.tunnelH + 0.06 * S, L.tunnelD, 0.10 * S, L.tunnelD - 0.14 * S, 0.02 * S),
        matVoid
    ));
    tunnelAlcove.position.set(0, L.bermTopY + L.tunnelH * 0.5 - 0.02 * S, L.portalZ - L.tunnelD * 0.5 - 0.04 * S);
    tunnelAlcove.userData.aoOccluder = false;
    animGroup.add(tunnelAlcove);

    const innerRibW = L.tunnelW - 0.18 * S;
    const innerRibH = L.tunnelH - 0.12 * S;
    for (const [ri, rz] of [[1, L.portalZ - 0.34 * S], [2, L.portalZ - 0.74 * S]]) {
        const ribBeam = makeMesh(`inner_shoring_${ri}`, makeRoundedBox(innerRibW, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matTimberDark);
        ribBeam.position.set(0, L.bermTopY + innerRibH - 0.08 * S, rz);
        animGroup.add(ribBeam);
    }

    const tunnelBeacon = makeMesh('tunnel_beacon_bulb', makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.03 }), matGlow, false);
    tunnelBeacon.position.set(0, L.bermTopY + innerRibH - 0.22 * S, L.portalZ - 0.34 * S);
    animGroup.add(tunnelBeacon);

    // 4. Heavy timber portal frame, shoring, knee braces, iron gussets & roof brow
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.tunnelH + 0.14 * S, L.postW + 0.04 * S, 0.03 * S, 2, 2.5));
    const postL = markNamedPart(makeMesh('portal_post_l', postGeo, matTimber));
    postL.position.set(L.portalHalfSpan, L.bermTopY + (L.tunnelH + 0.14 * S) * 0.5 - 0.02 * S, L.portalZ);
    const postR = markNamedPart(makeMesh('portal_post_r', postGeo, matTimber));
    postR.position.set(-L.portalHalfSpan, L.bermTopY + (L.tunnelH + 0.14 * S) * 0.5 - 0.02 * S, L.portalZ);
    animGroup.add(postL, postR);
    postGeo.dispose();

    const lintelY = L.bermTopY + L.tunnelH + L.lintelH * 0.5;
    const lintelBeam = markNamedPart(makeMesh(
        'portal_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tunnelW + 0.96 * S, L.lintelH, L.lintelD, 0.035 * S, 2, 2.45)),
        matTimber
    ));
    lintelBeam.position.set(0, lintelY, L.portalZ);
    animGroup.add(lintelBeam);

    const innerPostGeo = makeRoundedBox(0.18 * S, L.tunnelH + 0.04 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ip = makeMesh(`portal_inner_post_${sgn > 0 ? 'l' : 'r'}`, innerPostGeo, matTimberDark);
        ip.position.set(sgn * (L.portalHalfSpan - 0.04 * S), L.bermTopY + L.tunnelH * 0.5, L.portalZ - 0.42 * S);
        animGroup.add(ip);
    }
    innerPostGeo.dispose();

    const innerLintel = makeMesh('portal_inner_lintel', makeRoundedBox(L.tunnelW + 0.56 * S, 0.22 * S, 0.22 * S, 0.025 * S, 1, 2.5), matTimberDark);
    innerLintel.position.set(0, lintelY - 0.02 * S, L.portalZ - 0.42 * S);
    animGroup.add(innerLintel);

    const lagGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.72 * S, 0.015 * S, 1, 2.5);
    for (const [li, lx] of [[1, -0.56 * S], [2, 0], [3, 0.56 * S]]) {
        const lag = makeMesh(`portal_lagging_top_${li}`, lagGeo, matTimberDark);
        lag.position.set(lx, lintelY + L.lintelH * 0.5 + 0.03 * S, L.portalZ - 0.20 * S);
        animGroup.add(lag);
    }
    lagGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.30 * S, L.lintelD + 0.04 * S, 0.018 * S, 1, 2.7));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `portal_brace_${tag}`,
            [sgn * L.portalHalfSpan, L.bermTopY + L.tunnelH * 0.62, L.portalZ],
            [sgn * (L.portalHalfSpan - 0.46 * S), lintelY - 0.04 * S, L.portalZ],
            0.068 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S }
        );
        const gus = makeMesh(`portal_gusset_${tag}`, gussetGeo, matIron);
        gus.position.set(sgn * L.portalHalfSpan, lintelY - 0.04 * S, L.portalZ);
        animGroup.add(gus);
    }
    gussetGeo.dispose();

    const browDeck = markNamedPart(makeMesh('portal_brow_deck', makeRoundedBox(L.tunnelW + 1.12 * S, 0.11 * S, 0.66 * S, 0.025 * S, 2, 2.45), matTimber));
    browDeck.position.set(0, lintelY + L.lintelH * 0.5 + 0.16 * S, L.portalZ + 0.14 * S);
    browDeck.rotation.x = 0.24;
    animGroup.add(browDeck);

    const rafterGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.62 * S, 0.016 * S, 1, 2.6);
    for (const [ri, rx] of [[1, -(L.portalHalfSpan - 0.04 * S)], [2, 0], [3, L.portalHalfSpan - 0.04 * S]]) {
        const raf = makeMesh(`portal_rafter_${ri}`, rafterGeo, matTimberDark);
        raf.position.set(rx, lintelY + L.lintelH * 0.5 + 0.07 * S, L.portalZ + 0.12 * S);
        raf.rotation.x = 0.24;
        animGroup.add(raf);
    }
    rafterGeo.dispose();

    // 5. Frontier timber signboard & 512px decal
    const signW = Math.min(1.68, L.tunnelW / S * 0.84) * S;
    const signH = 0.52 * S;
    const signBoard = markNamedPart(makeMesh('mine_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.09 * S, 0.018 * S, 2, 2.5)), matTimberDark));
    signBoard.position.set(0, lintelY + 0.02 * S, L.portalZ + L.lintelD * 0.5 + 0.055 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('mine_sign_face', signBoard, signDecalMat, [signW * 0.90, signH * 0.84], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const strapGeo = makeRoundedBox(0.07 * S, signH + 0.06 * S, 0.12 * S, 0.01 * S, 1, 2.7);
    for (const sgn of [-1, 1]) {
        const st = makeMesh(`sign_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
        st.position.set(sgn * (signW * 0.36), lintelY + 0.02 * S, L.portalZ + L.lintelD * 0.5 + 0.03 * S);
        animGroup.add(st);
    }
    strapGeo.dispose();

    // 6. Embedded mineral ore veins (front buttresses + rear ridge)
    const oreSpecs = [
        [1, L.portalHalfSpan + 0.72 * S, L.bermTopY + 0.96 * S, 0.64 * S, 0.18 * S],
        [2, -(L.portalHalfSpan + 0.68 * S), L.bermTopY + 1.18 * S, 0.58 * S, 0.16 * S],
        [3, 0.96 * S, L.bermTopY + 2.38 * S, 0.12 * S, 0.15 * S],
        [4, 0.42 * S, L.bermTopY + 1.56 * S, -1.86 * S, 0.19 * S]
    ];
    for (const [oi, ox, oy, oz, rOre] of oreSpecs) {
        const oGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rOre, 0)), 0.16);
        const om = makeMesh(`ore_vein_${oi}`, oGeo, matOre);
        om.position.set(ox, oy, oz);
        om.scale.set(1.2, 0.85, 0.95);
        om.rotation.set(oi * 0.5, oi * 0.9, oi * 0.3);
        animGroup.add(om);
    }

    // 7. Back-3/4 timber cribbing retaining wall (ensures rich back_34 & top_down silhouette)
    const cribBeamGeo = makeRoundedBox(L.cliffW * 0.46, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const [ci, cy] of [[1, L.bermTopY + 0.24 * S], [2, L.bermTopY + 0.50 * S]]) {
        const cb = makeMesh(`rear_crib_beam_${ci}`, cribBeamGeo, matTimberDark);
        cb.position.set(0.32 * S, cy, -L.bermD * 0.5 + 0.34 * S);
        animGroup.add(cb);
    }
    cribBeamGeo.dispose();

    const cribPostGeo = makeRoundedBox(0.18 * S, 0.86 * S, 0.18 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const cp = makeMesh(`rear_crib_post_${sgn > 0 ? 'l' : 'r'}`, cribPostGeo, matTimber);
        cp.position.set(0.32 * S + sgn * (L.cliffW * 0.20), L.bermTopY + 0.41 * S, -L.bermD * 0.5 + 0.34 * S);
        animGroup.add(cp);
    }
    cribPostGeo.dispose();

    // 8. Structure Knob 1: Minecart tracks, hanging brass lantern & frontier supply props
    if (hasTrackAndProps) {
        const trackStartZ = L.portalZ - 0.30 * S;
        const trackEndZ = L.plinthD * 0.5 - 0.32 * S;
        const tieCount = 5;
        const tieGeo = makeRoundedBox(L.trackGauge + 0.46 * S, 0.08 * S, 0.16 * S, 0.015 * S, 1, 2.5);
        for (let ti = 0; ti < tieCount; ti++) {
            const tz = trackStartZ + (ti / (tieCount - 1)) * (trackEndZ - trackStartZ);
            const tie = makeMesh(`rail_tie_${ti + 1}`, tieGeo, matTimberDark);
            tie.position.set(0, L.bermTopY + 0.025 * S, tz);
            tie.rotation.y = (rand() - 0.5) * 0.05;
            animGroup.add(tie);
        }
        tieGeo.dispose();

        const railLen = trackEndZ - trackStartZ + 0.18 * S;
        const railMidZ = (trackStartZ + trackEndZ) * 0.5;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.085 * S, railLen, 0.01 * S, 1, 2.8));
        for (const sgn of [-1, 1]) {
            const rail = markNamedPart(makeMesh(`rail_bar_${sgn > 0 ? 'l' : 'r'}`, railGeo, matIron));
            rail.position.set(sgn * (L.trackGauge * 0.5), L.bermTopY + 0.10 * S, railMidZ);
            animGroup.add(rail);
        }
        railGeo.dispose();

        // Hanging brass/iron lantern on right-side portal post
        const lanX = L.portalHalfSpan + 0.38 * S;
        const lanArmY = L.bermTopY + L.tunnelH - 0.24 * S;
        const lanZ = L.portalZ + 0.18 * S;
        makeStrutBetween('lantern_bracket_arm', [L.portalHalfSpan, lanArmY, L.portalZ], [lanX + 0.06 * S, lanArmY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [L.portalHalfSpan, lanArmY - 0.26 * S, L.portalZ], [lanX - 0.06 * S, lanArmY, lanZ - 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lanX, lanArmY, lanZ], [lanX, lanArmY - 0.26 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0.16 * S], [0.05 * S, 0.14 * S], [0.13 * S, 0.06 * S], [0.14 * S, 0.04 * S], [0.09 * S, 0.03 * S], [0, 0.03 * S]
        ], 10);
        const lanBaseGeo = makeLatheProfile([
            [0, -0.18 * S], [0.11 * S, -0.18 * S], [0.12 * S, -0.13 * S], [0.09 * S, -0.12 * S], [0, -0.12 * S]
        ], 10);
        const lanCenterY = lanArmY - 0.38 * S;
        const lanCap = markNamedPart(makeMesh('mine_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanCenterY, lanZ);
        const lanBase = makeMesh('mine_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanCenterY, lanZ);
        const lanCore = makeMesh('mine_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.3), matGlow, false);
        lanCore.position.set(lanX, lanCenterY - 0.04 * S, lanZ);
        animGroup.add(lanCap, lanBase, lanCore);

        // Frontier supply crate, barrel & ore heap clamped strictly inside plinth bounds
        const crateX = -Math.min(L.plinthW * 0.5 - 0.54 * S, L.portalHalfSpan + 0.36 * S);
        const crateZ = Math.min(L.plinthD * 0.5 - 0.54 * S, L.portalZ + 0.78 * S);
        const crate = markNamedPart(makeMesh('mine_supply_crate', makeRecessedPanel(0.56 * S, 0.52 * S, 0.56 * S, 0.07 * S, 0.04 * S, 0.016 * S), matTimber));
        crate.position.set(crateX, L.bermTopY + 0.24 * S, crateZ);
        crate.rotation.y = 0.24;
        animGroup.add(crate);

        const barrelX = Math.min(L.plinthW * 0.5 - 0.48 * S, L.portalHalfSpan + 0.42 * S);
        const barrelZ = Math.min(L.plinthD * 0.5 - 0.50 * S, L.portalZ + 0.86 * S);
        const rBarrel = 0.24 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.86, 0], [rBarrel, 0.18 * S], [rBarrel * 1.04, 0.34 * S],
            [rBarrel, 0.50 * S], [rBarrel * 0.86, 0.64 * S], [0, 0.64 * S]
        ], 12);
        const barrel = markNamedPart(makeMesh('mine_supply_barrel', barrelGeo, matTimberDark));
        barrel.position.set(barrelX, L.bermTopY - 0.02 * S, barrelZ);
        animGroup.add(barrel);

        const hoopGeo = new THREE.TorusGeometry(rBarrel * 1.02, 0.016 * S, 6, 14);
        for (const [hi, hy] of [[1, 0.16 * S], [2, 0.48 * S]]) {
            const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.bermTopY + hy, barrelZ);
            hoop.rotation.x = Math.PI * 0.5;
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        for (const [pi, dx, dz, pr] of [[1, 0.42 * S, 0.18 * S, 0.13 * S], [2, 0.52 * S, -0.02 * S, 0.11 * S], [3, 0.32 * S, 0.04 * S, 0.10 * S]]) {
            const nugGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(pr, 0)), 0.15);
            const nug = makeMesh(`mine_ore_nugget_${pi}`, nugGeo, matOre);
            nug.position.set(crateX + dx, L.bermTopY + pr * 0.68, crateZ + dz);
            animGroup.add(nug);
        }
    }

    // 9. Structure Knob 2: Asymmetric upper timber air-vent flue, boulders & mountain scrub
    if (hasVentAndBoulders) {
        const ventX = -L.cliffW * 0.18;
        const ventZ = -0.58 * S;
        const ventBaseY = L.bermTopY + 2.38 * S;
        const ventH = 1.24 * S;
        const ventShaft = markNamedPart(makeMesh('mine_vent_shaft', makeRoundedBox(0.56 * S, ventH, 0.56 * S, 0.03 * S, 2, 2.5, 0.88), matTimber));
        ventShaft.position.set(ventX, ventBaseY + ventH * 0.5, ventZ);
        const ventCollar = makeMesh('mine_vent_collar', makeRoundedBox(0.64 * S, 0.14 * S, 0.64 * S, 0.02 * S, 1, 2.6), matIron);
        ventCollar.position.set(ventX, ventBaseY + ventH * 0.66, ventZ);
        const ventCap = makeMesh('mine_vent_cap', makeRoundedBox(0.76 * S, 0.15 * S, 0.76 * S, 0.03 * S, 2, 2.45), matTimberDark);
        ventCap.position.set(ventX, ventBaseY + ventH + 0.18 * S, ventZ);
        animGroup.add(ventShaft, ventCollar, ventCap);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `vent_cap_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [ventX + sx * 0.21 * S, ventBaseY + ventH - 0.04 * S, ventZ + sz * 0.21 * S],
                    [ventX + sx * 0.21 * S, ventBaseY + ventH + 0.14 * S, ventZ + sz * 0.21 * S],
                    0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }

        const boulderSpecs = [
            [1, Math.min(L.plinthW * 0.5 - 0.44 * S, L.portalHalfSpan + 0.72 * S), L.bermTopY + 0.24 * S, Math.min(L.plinthD * 0.5 - 0.44 * S, 1.48 * S), 0.34 * S, 51],
            [2, -Math.min(L.plinthW * 0.5 - 0.46 * S, L.portalHalfSpan + 0.68 * S), L.bermTopY + 0.28 * S, -Math.min(L.plinthD * 0.5 - 0.46 * S, 1.38 * S), 0.38 * S, 63],
            [3, Math.min(L.plinthW * 0.5 - 0.42 * S, 1.56 * S), L.bermTopY + 0.22 * S, -Math.min(L.plinthD * 0.5 - 0.42 * S, 1.44 * S), 0.32 * S, 77]
        ];
        for (const [bi, bx, by, bz, br, bSeed] of boulderSpecs) {
            const bldGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(br, {
                wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.24, scaleY: 0.84, scaleZ: 1.08, seed: bSeed
            })), 0.10);
            const bld = makeMesh(`mine_boulder_${bi}`, bldGeo, matRockDark);
            bld.position.set(bx, by, bz);
            bld.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(bld);
        }

        const scrubGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.26, scaleY: 0.82, scaleZ: 1.12, seed: 89 });
        for (const [si, sx, sy, sz] of [
            [1, -Math.min(L.plinthW * 0.5 - 0.38 * S, L.portalHalfSpan + 0.58 * S), L.bermTopY + 0.16 * S, Math.min(L.plinthD * 0.5 - 0.38 * S, 1.58 * S)],
            [2, 0.92 * S, L.bermTopY + 2.74 * S, -0.46 * S]
        ]) {
            const sc = makeMesh(`mine_scrub_${si}`, scrubGeo, matScrub);
            sc.position.set(sx, sy, sz);
            animGroup.add(sc);
        }
        scrubGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.bermTopY, L.portalZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.36 * S, L.cliffTopY, -0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-L.portalHalfSpan, L.bermTopY + 1.46 * S, L.portalZ + L.postW * 0.5 + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(plinth, { name: 'col_mine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(cliffCore, { name: 'col_mine_cliff', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([postL, postR, lintelBeam], { name: 'col_mine_portal', type: 'box', parentNode: animGroup, layer: 'architecture' });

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