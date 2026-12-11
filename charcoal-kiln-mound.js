// Asset: charcoal_kiln_mound | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi earthen beehive charcoal kiln mound with brick stoking portal, recessed ember hearth, vent chimney, and cordwood craft cluster.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'charcoal_kiln_mound',
    name: 'Charcoal Kiln Mound',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'crafting_station', 'night_embers', 'equippable_sockets'],
    sceneTags: ['kiln', 'charcoal', 'mound', 'medieval', 'crafting', 'woodland', 'hearth', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'turf_earth', options: ['turf_earth', 'clay_brick', 'ash_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundRadius: { type: 'number', group: 'proportion', default: 1.65, min: 1.40, max: 1.95, step: 0.15 },
        hasWoodpileAndTools: { type: 'boolean', group: 'structure', default: true },
        hasVentChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Turf Kiln',
            values: { colorway: 'turf_earth', accentColor: '', moundRadius: 1.65, hasWoodpileAndTools: true, hasVentChimney: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Small Clay Pit',
            values: { colorway: 'clay_brick', accentColor: '', moundRadius: 1.40, hasWoodpileAndTools: false, hasVentChimney: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Burner Kiln',
            values: { colorway: 'turf_earth', accentColor: '', moundRadius: 1.95, hasWoodpileAndTools: true, hasVentChimney: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Smoldering Night Burn',
            values: { colorway: 'ash_slate', accentColor: '#FF6A1A', moundRadius: 1.65, hasWoodpileAndTools: true, hasVentChimney: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Brick Beehive',
            values: { colorway: 'clay_brick', accentColor: '#FF9E2C', moundRadius: 1.80, hasWoodpileAndTools: false, hasVentChimney: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['woodcutter_log_cart', 'blacksmith_coal_brazier', 'medieval_timber_shed', 'stacked_cordwood_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['turf_earth', 'clay_brick', 'ash_slate'], 'turf_earth');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundRadius = clamp(options.moundRadius, 1.40, 1.95, 1.65);
    const hasWoodpileAndTools = options.hasWoodpileAndTools !== undefined ? Boolean(options.hasWoodpileAndTools) : true;
    const hasVentChimney = options.hasVentChimney !== undefined ? Boolean(options.hasVentChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, moundRadius, hasWoodpileAndTools, hasVentChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        turf_earth: {
            earth: '#6D5845', turf: '#4E8F43', brick: '#A4533C', stone: '#767E89',
            soil: '#5A4738', wood: '#8B5E36', bark: '#5C3C22', sack: '#C6A97E', ember: '#FF8624'
        },
        clay_brick: {
            earth: '#A96949', turf: '#6E8F46', brick: '#8C3F2F', stone: '#817A72',
            soil: '#6C5340', wood: '#96653A', bark: '#644124', sack: '#D1B68E', ember: '#FF9E2C'
        },
        ash_slate: {
            earth: '#56595F', turf: '#4C6F4D', brick: '#7A463B', stone: '#616873',
            soil: '#42444A', wood: '#755338', bark: '#4C3524', sack: '#AFA08A', ember: '#FF6A1A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.turf_earth;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rMoundVal = moundRadius * S;
    const domeHVal = (1.58 + (moundRadius - 1.40) * 0.65) * S;

    const L = strictLayout({
        S,
        rMound: rMoundVal,
        domeH: domeHVal,
        plinthH: 0.26 * S,
        rPlinthX: (moundRadius + 1.08) * S,
        rPlinthZ: (moundRadius + 0.94) * S,
        kilnZ: -0.14 * S,
        domeBaseY: 0.23 * S,
        portalW: 1.16 * S,
        portalH: 1.18 * S,
        portalD: 0.72 * S,
        portalFrontZ: -0.14 * S + rMoundVal + 0.28 * S,
        rChimney: 0.30 * S,
        chimneyH: 0.56 * S,
        hasWoodpileAndTools,
        hasVentChimney
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const matEarth = makeMat('mat_kiln_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.91, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSoil = makeMat('mat_kiln_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matTurf = makeMat('mat_kiln_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.86, metalness: 0.02, weathering: 'none'
    });
    const matBrick = makeMat('mat_kiln_brick', 'secondary_trim', {
        color: pal.brick, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matStone = makeMat('mat_kiln_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matSoot = makeMat('mat_kiln_soot', 'secondary_trim', {
        color: '#25262B', roughness: 0.90, metalness: 0.04
    });
    const matCharcoal = makeMat('mat_kiln_charcoal', 'stone_mineral', {
        color: '#202228', roughness: 0.56, metalness: 0.08
    });
    const matWood = makeMat('mat_kiln_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBark = makeMat('mat_kiln_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matSack = makeMat('mat_kiln_sack', 'cloth_accent', {
        color: pal.sack, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_kiln_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_kiln_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_kiln_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.30,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.turf_earth;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_kiln_earth) matByName.mat_kiln_earth.color.set(p.earth);
        if (matByName.mat_kiln_soil) matByName.mat_kiln_soil.color.set(p.soil);
        if (matByName.mat_kiln_turf) matByName.mat_kiln_turf.color.set(p.turf);
        if (matByName.mat_kiln_brick) matByName.mat_kiln_brick.color.set(p.brick);
        if (matByName.mat_kiln_stone) matByName.mat_kiln_stone.color.set(p.stone);
        if (matByName.mat_kiln_wood) matByName.mat_kiln_wood.color.set(p.wood);
        if (matByName.mat_kiln_bark) matByName.mat_kiln_bark.color.set(p.bark);
        if (matByName.mat_kiln_sack) matByName.mat_kiln_sack.color.set(p.sack);
        if (matByName.mat_kiln_ember) {
            matByName.mat_kiln_ember.color.set(eHex);
            setDayEmissive(matByName.mat_kiln_ember, eHex, 0.30);
            setNightEmissive(matByName.mat_kiln_ember, eHex, 1.65);
        }
    });

    // Helper: evaluate beehive dome outer radius at normalized height t in [0, 1]
    const domeStations = [
        [0.00, 1.02], [0.14, 1.00], [0.34, 0.94], [0.56, 0.82],
        [0.76, 0.62], [0.91, 0.36], [0.98, 0.14], [1.00, 0.00]
    ];
    const evalDomeRadius = (t) => {
        const tc = Math.max(0, Math.min(1, t));
        for (let i = 0; i < domeStations.length - 1; i++) {
            const [t0, r0] = domeStations[i];
            const [t1, r1] = domeStations[i + 1];
            if (tc >= t0 && tc <= t1) {
                const f = (tc - t0) / Math.max(1e-5, t1 - t0);
                return L.rMound * (r0 + (r1 - r0) * f);
            }
        }
        return 0;
    };

    // 1. Miniature Diorama Plinth & Front Stone Apron
    const plinthProfile = [
        [0, 0],
        [0.98, 0],
        [1.02, L.plinthH * 0.35],
        [1.00, L.plinthH * 0.78],
        [0.94, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh(
        'kiln_diorama_plinth',
        makeLatheProfile(plinthProfile, 24, [L.rPlinthX, 1, L.rPlinthZ], 42),
        matSoil
    ));
    animGroup.add(plinthMesh);

    const hearthApron = markNamedPart(makeMesh(
        'kiln_hearth_apron',
        bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.10 * S, 0.88 * S, 0.03 * S, 2, smoothVal)),
        matStone
    ));
    hearthApron.position.set(0, L.plinthH + 0.02 * S, L.portalFrontZ + 0.16 * S);
    animGroup.add(hearthApron);

    // 2. Primary Beehive Kiln Mound Body + Lower Clay Collar
    const domePairs = [[0, 0]];
    for (const [t, rf] of domeStations) {
        domePairs.push([L.rMound * rf, L.domeH * t]);
    }
    const domeMesh = markNamedPart(makeMesh(
        'kiln_beehive_mound',
        makeLatheProfile(domePairs, 26, [1, 1, 1], 48),
        matEarth
    ));
    domeMesh.position.set(0, L.domeBaseY, L.kilnZ);
    animGroup.add(domeMesh);

    const skirtPairs = [
        [0, 0],
        [L.rMound * 1.07, 0],
        [L.rMound * 1.06, 0.14 * S],
        [L.rMound * 1.02, 0.28 * S],
        [0, 0.28 * S]
    ];
    const skirtMesh = makeMesh('kiln_clay_skirt', makeLatheProfile(skirtPairs, 24, [1, 1, 1], 40), matBrick);
    skirtMesh.position.set(0, L.domeBaseY - 0.01 * S, L.kilnZ);
    animGroup.add(skirtMesh);

    // 3. Sculpted Ring of Base Fieldstones & Timber Retaining Stakes + Iron Tension Hoop
    const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.26 * S, 0.06 * S, 2, 2.3));
    const stoneCount = 12;
    for (let i = 0; i < stoneCount; i++) {
        const ang = (i / stoneCount) * Math.PI * 2;
        if (Math.cos(ang) > 0.72) continue;
        const sx = Math.sin(ang) * (L.rMound * 1.02);
        const sz = L.kilnZ + Math.cos(ang) * (L.rMound * 1.02);
        const st = makeMesh(`kiln_base_stone_${i}`, stoneGeo, matStone);
        st.position.set(sx, L.plinthH + 0.10 * S, sz);
        st.rotation.set((rand() - 0.5) * 0.07, ang + (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.08);
        st.scale.set(0.88 + rand() * 0.26, 0.85 + rand() * 0.28, 0.90 + rand() * 0.20);
        animGroup.add(st);
    }
    stoneGeo.dispose();

    const stakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.92 * S, 0.11 * S, 0.025 * S, 2, 2.45));
    const stakeAngles = [-2.65, -2.05, -1.45, -0.82, 0.82, 1.45, 2.05, 2.65];
    for (let i = 0; i < stakeAngles.length; i++) {
        const ang = stakeAngles[i];
        const rBot = evalDomeRadius(0.24) + 0.01 * S;
        const sk = makeMesh(`kiln_retaining_stake_${i}`, stakeGeo, matBark);
        sk.position.set(Math.sin(ang) * rBot, L.domeBaseY + 0.42 * S, L.kilnZ + Math.cos(ang) * rBot);
        sk.rotation.y = ang;
        sk.rotateX(-0.18);
        animGroup.add(sk);
    }
    stakeGeo.dispose();

    const hoopYFrac = 0.40;
    const rHoop = evalDomeRadius(hoopYFrac) + 0.025 * S;
    const hoopPts = [];
    const hoopSegs = 28;
    for (let i = 0; i < hoopSegs; i++) {
        const a = (i / hoopSegs) * Math.PI * 2;
        hoopPts.push([Math.sin(a) * rHoop, L.domeBaseY + L.domeH * hoopYFrac, L.kilnZ + Math.cos(a) * rHoop]);
    }
    const ironHoop = markNamedPart(makeMesh(
        'kiln_iron_tension_hoop',
        makeTaperedTube(hoopPts, 0.042 * S, 28, 8, { profile: 'strap', aspect: 1.8, closed: true }),
        matIron
    ));
    animGroup.add(ironHoop);

    // 4. Plump Vinyl Turf Cap & Moss Clumps (Top-Down & Back-3/4 Polish)
    const turfCap = markNamedPart(makeMesh(
        'kiln_turf_crown',
        makeSmoothBlob(L.rMound * 0.62, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.4, scaleX: 1.06, scaleY: 0.34, scaleZ: 1.02, seed: 11 }),
        matTurf
    ));
    turfCap.position.set(-0.08 * S, L.domeBaseY + L.domeH * 0.82, L.kilnZ - 0.10 * S);
    animGroup.add(turfCap);

    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.12, seed: 23 });
    const mossSpots = [
        [-0.78, 0.58, -0.58, 1.05],
        [0.82, 0.52, -0.50, 0.92],
        [0.12, 0.64, -0.84, 1.15],
        [-0.92, 0.16, 0.44, 0.86]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [ux, yFrac, uz, sc] = mossSpots[i];
        const rSurf = evalDomeRadius(yFrac);
        const lenXZ = Math.hypot(ux, uz) || 1;
        const m = makeMesh(`kiln_moss_tuft_${i}`, mossGeo, matTurf);
        m.position.set((ux / lenXZ) * (rSurf * 0.96), L.domeBaseY + L.domeH * yFrac, L.kilnZ + (uz / lenXZ) * (rSurf * 0.96));
        m.scale.setScalar(sc);
        m.rotation.set(0.15, Math.atan2(ux, uz), 0);
        animGroup.add(m);
    }
    mossGeo.dispose();

    // 5. Front Arched Brick Stoking Portal, Deep Recessed Hearth & Iron Grate (+Z)
    const pHalfW = L.portalW * 0.5;
    const archPts = [[-pHalfW, 0], [-pHalfW, L.portalH * 0.62]];
    for (let k = 0; k <= 8; k++) {
        const a = Math.PI - (k / 8) * Math.PI;
        archPts.push([Math.cos(a) * pHalfW, L.portalH * 0.62 + Math.sin(a) * (L.portalH * 0.38)]);
    }
    archPts.push([pHalfW, 0]);
    const portalShell = markNamedPart(makeMesh(
        'kiln_brick_portal',
        makeBeveledExtrude(archPts, L.portalD, 0.03 * S, { axis: 'z', cornerRadius: 0.025 * S }),
        matBrick
    ));
    portalShell.position.set(0, L.plinthH - 0.02 * S, L.portalFrontZ - L.portalD * 0.5);
    animGroup.add(portalShell);

    const portalRecess = markNamedPart(makeMesh(
        'kiln_firebox_recess',
        makeRecessedPanel(L.portalW * 0.72, L.portalH * 0.74, 0.30 * S, 0.09 * S, 0.22 * S, 0.018 * S),
        matSoot
    ));
    portalRecess.position.set(0, L.plinthH + L.portalH * 0.37, L.portalFrontZ - 0.10 * S);
    animGroup.add(portalRecess);

    const emberBed = markNamedPart(makeMesh(
        'kiln_ember_bed',
        makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: 1.08, scaleY: 0.44, scaleZ: 0.72, seed: 31 }),
        matEmber,
        false
    ));
    emberBed.position.set(0, L.plinthH + 0.16 * S, L.portalFrontZ - 0.06 * S);
    animGroup.add(emberBed);

    const hearthLumpGeo = makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 41 });
    for (const [ci, cx, cy, cz] of [
        [0, -0.18 * S, L.plinthH + 0.11 * S, L.portalFrontZ + 0.02 * S],
        [1, 0.15 * S, L.plinthH + 0.10 * S, L.portalFrontZ + 0.05 * S],
        [2, 0.02 * S, L.plinthH + 0.12 * S, L.portalFrontZ + 0.09 * S]
    ]) {
        const lump = makeMesh(`kiln_hearth_coal_${ci}`, hearthLumpGeo, matCharcoal);
        lump.position.set(cx, cy, cz);
        animGroup.add(lump);
    }
    hearthLumpGeo.dispose();

    // Bridged wrought-iron firebox grate bars (zero floating)
    const grateTopY = L.plinthH + L.portalH * 0.64;
    const grateBotY = L.plinthH + 0.08 * S;
    const grateZ = L.portalFrontZ + 0.03 * S;
    makeStrutBetween('kiln_grate_crossbar_top', [-0.36 * S, grateTopY - 0.04 * S, grateZ], [0.36 * S, grateTopY - 0.04 * S, grateZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('kiln_grate_crossbar_mid', [-0.36 * S, grateBotY + 0.24 * S, grateZ], [0.36 * S, grateBotY + 0.24 * S, grateZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    for (const [bi, bx] of [[-0.20 * S], [0], [0.20 * S]].map((v, idx) => [idx, v[0]])) {
        makeStrutBetween(`kiln_grate_bar_${bi}`, [bx, grateBotY, grateZ], [bx, grateTopY, grateZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // Keystone plaque + 512px Charcoal Guild Crest Decal
    const keystone = markNamedPart(makeMesh(
        'kiln_portal_keystone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.14 * S, 0.025 * S, 2, 2.5)),
        matStone
    ));
    keystone.position.set(0, L.plinthH + L.portalH - 0.06 * S, L.portalFrontZ + 0.04 * S);
    animGroup.add(keystone);

    const crestMat = makeCanvasDecal('mat_kiln_guild_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: '#3E2B20', primaryColor: '#E6B84C', accentColor: pal.brick
        });
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.quadraticCurveTo(w * 0.68, h * 0.50, w * 0.5, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.32, h * 0.50, w * 0.5, h * 0.24);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('kiln_keystone_emblem', keystone, crestMat, [0.26 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. Optional Vent Chimney, Rain Damper & Radial Draft Pipes (structure knob 1)
    let roofMountY = L.domeBaseY + L.domeH + 0.02 * S;
    if (L.hasVentChimney) {
        const chimBaseY = L.domeBaseY + L.domeH - 0.14 * S;
        const chimPairs = [
            [0, 0],
            [L.rChimney * 1.28, 0],
            [L.rChimney * 1.18, 0.14 * S],
            [L.rChimney * 0.96, L.chimneyH * 0.76],
            [L.rChimney * 1.12, L.chimneyH * 0.88],
            [L.rChimney * 1.12, L.chimneyH],
            [L.rChimney * 0.72, L.chimneyH],
            [L.rChimney * 0.68, L.chimneyH * 0.78],
            [0, L.chimneyH * 0.78]
        ];
        const chimneyMesh = markNamedPart(makeMesh(
            'kiln_vent_chimney',
            makeLatheProfile(chimPairs, 18, [1, 1, 1], 40),
            matBrick
        ));
        chimneyMesh.position.set(0, chimBaseY, L.kilnZ);
        animGroup.add(chimneyMesh);

        const flueGlow = makeMesh(
            'kiln_flue_ember_core',
            makeSmoothBlob(L.rChimney * 0.54, { wSeg: 10, hSeg: 6, amp: 0.05, scaleX: 1, scaleY: 0.26, scaleZ: 1 }),
            matEmber,
            false
        );
        flueGlow.position.set(0, chimBaseY + L.chimneyH * 0.80, L.kilnZ);
        animGroup.add(flueGlow);

        const capY = chimBaseY + L.chimneyH + 0.16 * S;
        const capPairs = [
            [0, 0],
            [L.rChimney * 1.48, 0],
            [L.rChimney * 1.40, 0.05 * S],
            [L.rChimney * 0.18, 0.18 * S],
            [0, 0.20 * S]
        ];
        const damperCap = markNamedPart(makeMesh('kiln_chimney_damper', makeLatheProfile(capPairs, 16, [1, 1, 1], 36), matIron));
        damperCap.position.set(0, capY, L.kilnZ);
        animGroup.add(damperCap);

        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2 + 0.35;
            const rStrut = L.rChimney * 0.94;
            makeStrutBetween(
                `kiln_damper_strut_${i}`,
                [Math.sin(a) * rStrut, chimBaseY + L.chimneyH - 0.02 * S, L.kilnZ + Math.cos(a) * rStrut],
                [Math.sin(a) * (rStrut * 1.05), capY + 0.02 * S, L.kilnZ + Math.cos(a) * (rStrut * 1.05)],
                0.018 * S,
                matIron,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
        roofMountY = capY + 0.22 * S;

        // 4 Radial Clay Draft Vent Pipes (sides + rear)
        const ventPipeGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.26 * S], [0.13 * S, 0.28 * S],
            [0.13 * S, 0.34 * S], [0.075 * S, 0.34 * S], [0.075 * S, 0.20 * S], [0, 0.20 * S]
        ], 12, [1, 1, 1], 38);
        const ventAngles = [1.18, -1.18, 2.38, -2.38];
        for (let i = 0; i < ventAngles.length; i++) {
            const ang = ventAngles[i];
            const rV = evalDomeRadius(0.28);
            const vp = makeMesh(`kiln_draft_vent_${i}`, ventPipeGeo, matBrick);
            vp.position.set(Math.sin(ang) * (rV - 0.10 * S), L.domeBaseY + L.domeH * 0.28, L.kilnZ + Math.cos(ang) * (rV - 0.10 * S));
            vp.rotation.y = ang;
            vp.rotateX(Math.PI * 0.44);
            animGroup.add(vp);
        }
        ventPipeGeo.dispose();
    }

    // 7. Optional Asymmetric Woodpile, Chopping Stump, Charcoal Sacks & Iron Rake (structure knob 2)
    if (L.hasWoodpileAndTools) {
        // +X Side: Stacked Cordwood Rack & Logs
        const pileX = L.rMound + 0.44 * S;
        const pileZ = L.kilnZ + 0.16 * S;
        const rLog = 0.095 * S;
        const logLen = 0.72 * S;

        const rackPostGeo = makeRoundedBox(0.08 * S, 0.56 * S, 0.08 * S, 0.018 * S, 2, 2.5);
        for (const [pi, dz] of [[0, -0.36 * S], [1, 0.36 * S]]) {
            const post = makeMesh(`kiln_woodrack_post_${pi}`, rackPostGeo, matBark);
            post.position.set(pileX, L.plinthH + 0.26 * S, pileZ + dz);
            animGroup.add(post);
        }
        rackPostGeo.dispose();

        const logGeo = makeLatheProfile([
            [0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog * 1.03, 0], [rLog, logLen * 0.5], [0, logLen * 0.5]
        ], 10, [1, 1, 1], 36);
        const logOffsets = [
            [-0.19 * S, rLog * 0.92], [0, rLog * 0.92], [0.19 * S, rLog * 0.92],
            [-0.10 * S, rLog * 2.55], [0.10 * S, rLog * 2.55]
        ];
        for (let i = 0; i < logOffsets.length; i++) {
            const [ox, oy] = logOffsets[i];
            const log = makeMesh(`kiln_cordwood_log_${i}`, logGeo, i % 2 === 0 ? matBark : matWood);
            log.position.set(pileX + ox, L.plinthH + oy, pileZ);
            log.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.06, 0);
            animGroup.add(log);
        }
        logGeo.dispose();

        // Chopping Stump + Embedded Hatchet (+X front quadrant, inside plinth)
        const stumpX = L.rMound + 0.16 * S;
        const stumpZ = L.kilnZ + 0.88 * S;
        const stumpMesh = markNamedPart(makeMesh(
            'kiln_chopping_stump',
            makeLatheProfile([
                [0, 0], [0.24 * S, 0], [0.20 * S, 0.14 * S], [0.19 * S, 0.38 * S], [0, 0.38 * S]
            ], 14, [1, 1, 1], 40),
            matBark
        ));
        stumpMesh.position.set(stumpX, L.plinthH - 0.015 * S, stumpZ);
        animGroup.add(stumpMesh);

        const stumpTop = makeMesh(
            'kiln_stump_cutface',
            makeLatheProfile([[0, 0], [0.175 * S, 0], [0.175 * S, 0.025 * S], [0, 0.025 * S]], 14, [1, 1, 1], 35),
            matWood
        );
        stumpTop.position.set(stumpX, L.plinthH + 0.355 * S, stumpZ);
        animGroup.add(stumpTop);

        const bladePts = [[0, 0], [0.16 * S, -0.04 * S], [0.18 * S, 0.10 * S], [0, 0.08 * S]];
        const axeHead = makeMesh('kiln_hatchet_head', makeBeveledExtrude(bladePts, 0.036 * S, 0.008 * S, { axis: 'z' }), matIron);
        axeHead.position.set(stumpX - 0.05 * S, L.plinthH + 0.39 * S, stumpZ);
        axeHead.rotation.set(0, 0.42, -0.35);
        animGroup.add(axeHead);
        makeStrutBetween(
            'kiln_hatchet_handle',
            [stumpX - 0.04 * S, L.plinthH + 0.42 * S, stumpZ],
            [stumpX - 0.24 * S, L.plinthH + 0.72 * S, stumpZ + 0.10 * S],
            0.022 * S,
            matWood,
            { parent: animGroup, embed: 0.02 * S }
        );

        // -X Side: Twin Burlap Charcoal Sacks + Leaning Iron Rake
        const sackPairs = [
            [0, 0], [0.22 * S, 0], [0.25 * S, 0.18 * S], [0.22 * S, 0.38 * S],
            [0.12 * S, 0.50 * S], [0.16 * S, 0.58 * S], [0.12 * S, 0.62 * S], [0, 0.56 * S]
        ];
        const sackGeo = makeLatheProfile(sackPairs, 14, [1, 1, 1], 44);
        const sackSpots = [
            [-(L.rMound + 0.36 * S), L.kilnZ + 0.42 * S, 1.0, 0.05],
            [-(L.rMound + 0.44 * S), L.kilnZ - 0.06 * S, 0.88, -0.07]
        ];
        for (let i = 0; i < sackSpots.length; i++) {
            const [sx, sz, sc, tilt] = sackSpots[i];
            const sack = markNamedPart(makeMesh(`kiln_charcoal_sack_${i}`, sackGeo, matSack));
            sack.position.set(sx, L.plinthH - 0.02 * S, sz);
            sack.scale.setScalar(sc);
            sack.rotation.z = tilt;
            animGroup.add(sack);

            const tie = makeMesh(
                `kiln_sack_tie_${i}`,
                makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0, 0.04 * S]], 12, [1, 1, 1], 30),
                matBrass
            );
            tie.position.set(sx - tilt * 0.48 * S, L.plinthH + 0.47 * S * sc, sz);
            tie.scale.setScalar(sc);
            animGroup.add(tie);
        }
        sackGeo.dispose();

        // Charcoal lumps peeking from top of front sack
        const sackCoal = makeMesh(
            'kiln_sack_charcoal_top',
            makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 55 }),
            matCharcoal
        );
        sackCoal.position.set(-(L.rMound + 0.39 * S), L.plinthH + 0.56 * S, L.kilnZ + 0.42 * S);
        animGroup.add(sackCoal);

        // Leaning Wrought-Iron Charcoal Rake against -X shoulder
        const rakeBot = [-(L.rMound + 0.08 * S), L.plinthH + 0.02 * S, L.kilnZ + 0.84 * S];
        const rakeTop = [-(L.rMound * 0.62), L.domeBaseY + L.domeH * 0.64, L.kilnZ + L.rMound * 0.54];
        makeStrutBetween('kiln_iron_rake_shaft', rakeBot, rakeTop, 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const rakeHead = makeMesh('kiln_iron_rake_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.045 * S, 0.045 * S, 0.01 * S, 1, 2.5)), matIron);
        rakeHead.position.set(rakeBot[0], rakeBot[1] + 0.04 * S, rakeBot[2]);
        rakeHead.rotation.y = 0.55;
        animGroup.add(rakeHead);
    }

    // 8. Rear Storytelling Detail: Spare Clay Brick Stack (-Z side, back_34 polish)
    const spareBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    const rearZ = L.kilnZ - L.rMound - 0.34 * S;
    for (const [bi, bx, by, bz, ry] of [
        [0, 0.24 * S, L.plinthH + 0.045 * S, rearZ, 0.18],
        [1, 0.54 * S, L.plinthH + 0.045 * S, rearZ + 0.04 * S, -0.12],
        [2, 0.38 * S, L.plinthH + 0.145 * S, rearZ + 0.02 * S, 0.08]
    ]) {
        const b = makeMesh(`kiln_spare_brick_${bi}`, spareBrickGeo, matBrick);
        b.position.set(bx, by, bz);
        b.rotation.y = ry;
        animGroup.add(b);
    }
    spareBrickGeo.dispose();

    // 9. Standard Sockets & Colliders (Building Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.portalFrontZ + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, L.kilnZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_kiln_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(domeMesh, { name: 'col_kiln_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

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