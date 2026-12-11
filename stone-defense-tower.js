// Asset: stone_defense_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Fortified vinyl_chibi stone defense tower with tapered masonry shaft, crenellated battlements, and 360-degree rotating siege turret.

export const meta = {
    id: 'stone_defense_tower',
    name: 'Stone Defense Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'turret_aim', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tower', 'defense', 'stone', 'medieval', 'turret', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_iron', options: ['granite_iron', 'sandstone_brass', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 6.0, step: 0.2 },
        turretType: { type: 'select', group: 'structure', default: 'siege_cannon', options: ['siege_cannon', 'twin_ballista'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Granite Siege Tower', values: { colorway: 'granite_iron', accentColor: '', towerHeight: 4.8, turretType: 'siege_cannon', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Watchtower', values: { colorway: 'granite_iron', accentColor: '', towerHeight: 3.8, turretType: 'siege_cannon', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Ballista Spire', values: { colorway: 'sandstone_brass', accentColor: '', towerHeight: 6.0, turretType: 'twin_ballista', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nightwatch Bastion', values: { colorway: 'obsidian_crimson', accentColor: '#FF9E2C', towerHeight: 5.0, turretType: 'siege_cannon', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Ballista Keep', values: { colorway: 'sandstone_brass', accentColor: '#00E5FF', towerHeight: 4.4, turretType: 'twin_ballista', hasBannerAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_archer_tower', 'fortress_stone_gate', 'iron_barricade_wall', 'arcane_crystal_spire'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, bindAutoSkinByAxis, registerStyleUpdater, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_iron', 'sandstone_brass', 'obsidian_crimson'], 'granite_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 6.0, 4.8);
    const turretType = pick(options.turretType, ['siege_cannon', 'twin_ballista'], 'siege_cannon');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, turretType, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_iron: { stone: '#7C8592', stoneDark: '#565E6B', timber: '#7E5432', iron: '#3A414A', brass: '#D4A24C', cloth: '#2F6FD6', glow: '#FF9E2C' },
        sandstone_brass: { stone: '#C9B18A', stoneDark: '#9A825E', timber: '#6E4726', iron: '#434850', brass: '#E2B454', cloth: '#C93B4B', glow: '#FFBE42' },
        obsidian_crimson: { stone: '#525964', stoneDark: '#383E48', timber: '#5A3620', iron: '#2C313A', brass: '#C89242', cloth: '#B83242', glow: '#FF6A2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthLowerH = 0.28 * S;
    const plinthUpperH = 0.26 * S;
    const plinthTopY = plinthLowerH + plinthUpperH - 0.02 * S;
    const shaftBaseY = plinthTopY - 0.02 * S;
    const crownH = 0.34 * S;
    const merlonH = 0.44 * S;
    const shaftH = Math.max(2.3 * S, (towerHeight * S) - plinthTopY - crownH - merlonH - 0.65 * S);
    const shaftW = 2.38 * S;
    const shaftTaper = 0.86;
    const shaftTopW = shaftW * shaftTaper;
    const crownBaseY = shaftBaseY + shaftH - 0.04 * S;
    const deckTopY = crownBaseY + crownH;
    const merlonTopY = deckTopY + merlonH;
    const slewH = 0.16 * S;
    const yawPivotY = deckTopY + slewH - 0.015 * S;
    const trunnionOffsetY = (merlonTopY - yawPivotY) + 0.34 * S;

    const L = strictLayout({
        S,
        plinthW: 3.36 * S, plinthLowerH, plinthUpperW: 2.94 * S, plinthUpperH, plinthTopY,
        shaftBaseY, shaftH, shaftW, shaftTaper, shaftTopW,
        crownBaseY, crownW: shaftTopW + 0.56 * S, crownH, deckTopY,
        merlonW: 0.58 * S, merlonH, merlonD: 0.30 * S, merlonTopY,
        slewH, rSlew: 0.78 * S, yawPivotY, trunnionOffsetY,
        doorW: 0.94 * S, doorH: 1.32 * S, doorD: 0.28 * S,
        muzzleZ: turretType === 'siege_cannon' ? 1.24 * S : 1.18 * S,
        recoilStroke: 0.22 * S
    });

    const evalShaftHalf = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.shaftBaseY) / L.shaftH));
        return (L.shaftW * 0.5) * (1 - (1 - L.shaftTaper) * t);
    };

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'secondary_trim', { color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microKind: 'stone' });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03 });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.cloth, primaryColor: pal.brass, accentColor: pal.stoneDark });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_glow, g, 1.48);
        }
    });

    // Primary Massing: Stepped Plinth, Corner Buttresses & Tapered Stone Shaft
    const plinthLower = markNamedPart(makeMesh('tower_plinth_lower', makeRoundedBox(L.plinthW, L.plinthLowerH, L.plinthW, 0.08 * S, 2, 2.45), matStoneDark));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    animGroup.add(plinthLower);

    const plinthUpper = makeMesh('tower_plinth_upper', makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperW, 0.07 * S, 2, 2.45, 0.96), matStone);
    plinthUpper.position.set(0, L.plinthLowerH - 0.02 * S + L.plinthUpperH * 0.5, 0);
    animGroup.add(plinthUpper);

    const shaftMesh = markNamedPart(makeMesh('tower_stone_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.09 * S, 2, 2.45, L.shaftTaper), matStone));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressH = Math.min(1.18 * S, L.shaftH * 0.42);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, buttressH, 0.46 * S, 0.05 * S, 2, 2.4, 0.72));
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const b = makeMesh(`tower_buttress_${bi}`, buttressGeo, matStoneDark);
        const offset = L.shaftW * 0.5 - 0.08 * S;
        b.position.set(sx * offset, L.plinthTopY - 0.02 * S + buttressH * 0.5, sz * offset);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // Secondary Detail: Alternating Corner Stone Quoins & Mid-Shaft Stringcourse
    const quoinCourses = 4;
    const quoinGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.035 * S, 1, 2.5));
    const quoinGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.32 * S, 0.035 * S, 1, 2.5));
    for (let c = 0; c < quoinCourses; c++) {
        const qy = L.shaftBaseY + buttressH + 0.16 * S + (c / Math.max(1, quoinCourses - 1)) * Math.max(0.4 * S, L.shaftH - buttressH - 0.52 * S);
        const half = evalShaftHalf(qy);
        const qGeo = c % 2 === 0 ? quoinGeoA : quoinGeoB;
        for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const q = makeMesh(`tower_quoin_${c + 1}_${ci}`, qGeo, matStoneDark);
            q.position.set(sx * (half - 0.05 * S), qy, sz * (half - 0.05 * S));
            q.rotation.y = (rand() - 0.5) * 0.04;
            animGroup.add(q);
        }
    }
    quoinGeoA.dispose();
    quoinGeoB.dispose();

    const beltY = L.shaftBaseY + L.shaftH * 0.54;
    const beltW = evalShaftHalf(beltY) * 2 + 0.18 * S;
    const stringcourse = makeMesh('tower_stringcourse', bakeConvexEdgeHighlight(makeRoundedBox(beltW, 0.18 * S, beltW, 0.04 * S, 2, 2.45)), matStoneDark);
    stringcourse.position.set(0, beltY, 0);
    animGroup.add(stringcourse);

    // Front Entry Recessed Portal (+Z), Iron-Banded Timber Door, Step & Heraldic Lintel
    const doorBotY = L.plinthTopY - 0.01 * S;
    const doorCenterY = doorBotY + L.doorH * 0.5;
    const zWallAtDoorBot = evalShaftHalf(doorBotY);
    const doorRecess = 0.14 * S;
    const doorCenterZ = zWallAtDoorBot + 0.045 * S;

    const doorFrame = markNamedPart(makeMesh('tower_door_frame', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.12 * S, doorRecess, 0.025 * S), matStoneDark));
    doorFrame.position.set(0, doorCenterY, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeafZ = doorCenterZ + L.doorD * 0.5 - doorRecess + 0.03 * S;
    const doorLeaf = makeMesh('tower_door_leaf', makeRoundedBox(L.doorW - 0.24 * S, L.doorH - 0.18 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(0, doorCenterY - 0.02 * S, doorLeafZ);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(L.doorW - 0.28 * S, 0.075 * S, 0.028 * S, 0.008 * S, 1, 2.5);
    for (const [si, dy] of [[1, 0.28 * S], [2, -0.26 * S]]) {
        const strap = makeMesh(`tower_door_strap_${si}`, strapGeo, matIron);
        strap.position.set(0, doorCenterY + dy, doorLeafZ + 0.032 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh('tower_door_ring', makeTaperedTube([[0, 0.06 * S, 0], [0.055 * S, 0, 0], [0, -0.06 * S, 0], [-0.055 * S, 0, 0]], 0.014 * S, 12, 8, { closed: true }), matBrass);
    doorRing.position.set(0.18 * S, doorCenterY - 0.02 * S, doorLeafZ + 0.05 * S);
    animGroup.add(doorRing);

    const doorLintel = makeMesh('tower_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.22 * S, 0.34 * S, 0.26 * S, 0.035 * S, 2, 2.45)), matStoneDark);
    doorLintel.position.set(0, doorBotY + L.doorH + 0.14 * S, doorCenterZ + 0.02 * S);
    animGroup.add(doorLintel);

    mountSurfaceDecal('tower_heraldry_plaque', doorLintel, heraldryMat, [0.30 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const stepZ = Math.min(L.plinthW * 0.5 - 0.20 * S, doorCenterZ + 0.24 * S);
    const entryStep = makeMesh('tower_entry_step', makeRoundedBox(L.doorW + 0.18 * S, 0.14 * S, 0.36 * S, 0.03 * S, 2, 2.5), matStoneDark);
    entryStep.position.set(0, L.plinthTopY + 0.05 * S, stepZ);
    animGroup.add(entryStep);

    // 4-Face Recessed Arrow Slits (Illuminated in Night Mode)
    const slitY = L.shaftBaseY + L.shaftH * 0.74;
    const slitH = 0.62 * S;
    const slitD = 0.16 * S;
    const slitRecess = 0.08 * S;
    const slitWallHalf = evalShaftHalf(slitY - slitH * 0.5);
    const slitFrameGeo = makeRecessedPanel(0.32 * S, slitH, slitD, 0.075 * S, slitRecess, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.15 * S, slitH - 0.16 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    for (const [si, rotY] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
        const dist = slitWallHalf + 0.035 * S;
        const sx = Math.sin(rotY) * dist;
        const sz = Math.cos(rotY) * dist;
        const sf = makeMesh(`tower_arrow_slit_${si}`, slitFrameGeo, matStoneDark);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = rotY;
        const glowDist = dist + slitD * 0.5 - slitRecess + 0.02 * S;
        const sg = makeMesh(`tower_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(Math.sin(rotY) * glowDist, slitY, Math.cos(rotY) * glowDist);
        sg.rotation.y = rotY;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // Machicolation Corbels, Overhanging Crown Deck & Crenellated Battlements
    const corbelYBot = L.crownBaseY - 0.34 * S;
    const corbelYTop = L.crownBaseY + 0.04 * S;
    const corbelIn = evalShaftHalf(corbelYBot) - 0.05 * S;
    const corbelOut = L.crownW * 0.5 - 0.12 * S;
    const corbelOff = L.shaftTopW * 0.28;
    for (const [sideIdx, rotY] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
        const nx = Math.sin(rotY), nz = Math.cos(rotY);
        const tx = Math.cos(rotY), tz = -Math.sin(rotY);
        for (const [ci, sgn] of [[1, -1], [2, 1]]) {
            const pA = [nx * corbelIn + tx * sgn * corbelOff, corbelYBot, nz * corbelIn + tz * sgn * corbelOff];
            const pB = [nx * corbelOut + tx * sgn * corbelOff, corbelYTop, nz * corbelOut + tz * sgn * corbelOff];
            makeStrutBetween(`tower_corbel_${sideIdx}_${ci}`, pA, pB, [0.095 * S, 0.075 * S], matTimber, { parent: animGroup, embed: 0.04 * S });
        }
    }

    const crownDeck = markNamedPart(makeMesh('tower_crown_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownW, 0.06 * S, 2, 2.45)), matStone));
    crownDeck.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownDeck);

    const crownTrim = makeMesh('tower_crown_trim', makeRoundedBox(L.crownW + 0.08 * S, 0.10 * S, L.crownW + 0.08 * S, 0.025 * S, 2, 2.5), matStoneDark);
    crownTrim.position.set(0, L.deckTopY - 0.06 * S, 0);
    animGroup.add(crownTrim);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.04 * S, 2, 2.45));
    const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW + 0.07 * S, 0.09 * S, L.merlonD + 0.07 * S, 0.025 * S, 2, 2.5));
    const cornerMerlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.merlonH, 0.46 * S, 0.04 * S, 2, 2.45));
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.53 * S, 0.09 * S, 0.53 * S, 0.025 * S, 2, 2.5));
    const edgeDist = L.crownW * 0.5 - L.merlonD * 0.5 - 0.02 * S;
    const cornerDist = L.crownW * 0.5 - 0.25 * S;

    for (const [mi, rotY] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5], [4, -Math.PI * 0.5]]) {
        const mx = Math.sin(rotY) * edgeDist;
        const mz = Math.cos(rotY) * edgeDist;
        const m = makeMesh(`tower_merlon_mid_${mi}`, merlonGeo, matStone);
        m.position.set(mx, L.deckTopY - 0.02 * S + L.merlonH * 0.5, mz);
        m.rotation.y = rotY;
        const mc = makeMesh(`tower_merlon_cap_${mi}`, merlonCapGeo, matStoneDark);
        mc.position.set(mx, L.merlonTopY + 0.02 * S, mz);
        mc.rotation.y = rotY;
        animGroup.add(m, mc);
    }
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const cm = makeMesh(`tower_merlon_corner_${ci}`, cornerMerlonGeo, matStone);
        cm.position.set(sx * cornerDist, L.deckTopY - 0.02 * S + L.merlonH * 0.5, sz * cornerDist);
        const cc = makeMesh(`tower_merlon_corner_cap_${ci}`, cornerCapGeo, matStoneDark);
        cc.position.set(sx * cornerDist, L.merlonTopY + 0.02 * S, sz * cornerDist);
        animGroup.add(cm, cc);
    }
    merlonGeo.dispose();
    merlonCapGeo.dispose();
    cornerMerlonGeo.dispose();
    cornerCapGeo.dispose();

    // Hero Asymmetry: Lower-Flank Skinned Heraldic Banner (+X) & Plinth-Clamped Iron Brazier (-X)
    if (hasBannerAndBrazier) {
        const bannerY = Math.min(L.crownBaseY - 0.48 * S, L.shaftBaseY + L.shaftH * 0.66);
        const bannerWallX = evalShaftHalf(bannerY);
        const barOutX = bannerWallX + 0.22 * S;
        const bannerHost = makeGroup('tower_banner_host');
        bannerHost.position.set(barOutX, bannerY, 0);
        bannerHost.rotation.y = Math.PI * 0.5;
        animGroup.add(bannerHost);

        makeStrutBetween('banner_arm_top', [bannerWallX - 0.04 * S, bannerY, 0], [barOutX + 0.04 * S, bannerY, 0], 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_arm_brace', [bannerWallX - 0.04 * S, bannerY - 0.26 * S, 0], [barOutX - 0.04 * S, bannerY, 0], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const bannerRod = makeMesh('banner_crossbar', makeRoundedBox(0.76 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
        bannerHost.add(bannerRod);

        const bannerGeo = makeSubdividedSheet(0.62 * S, 1.12 * S, 0.022 * S, {
            segX: 4, segY: 8, bottomWidthRatio: 0.80, pleatAmp: 0.018 * S, pleatCount: 3, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('tower_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'banner', axis: 'y', invert: true, pinRoot: true, parent: bannerHost
        });
        if (bannerRig && bannerRig.mesh) bannerRig.mesh.receiveShadow = false;

        // Plinth-clamped iron signal brazier on the front-right (-X, +Z) plinth deck (strictly inside plinth bounds)
        const brazierX = -(L.plinthUpperW * 0.5 - 0.30 * S);
        const brazierZ = L.plinthUpperW * 0.5 - 0.30 * S;
        const brazierBaseY = L.plinthTopY - 0.015 * S;
        const brazierPed = makeMesh('tower_brazier_pedestal', makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.04 * S, 2, 2.45, 0.86), matStoneDark);
        brazierPed.position.set(brazierX, brazierBaseY + 0.17 * S, brazierZ);
        animGroup.add(brazierPed);

        const bowlY = brazierBaseY + 0.46 * S;
        const rBowl = 0.24 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0.01 * S], [rBowl * 0.85, 0.10 * S],
            [rBowl, 0.22 * S], [rBowl * 0.86, 0.23 * S], [rBowl * 0.68, 0.14 * S], [0, 0.12 * S]
        ], 14);
        const brazierBowl = markNamedPart(makeMesh('tower_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brazierX, bowlY, brazierZ);
        animGroup.add(brazierBowl);

        for (const [li, ang] of [[1, 0.4], [2, 2.5], [3, 4.6]]) {
            const pA = [brazierX + Math.cos(ang) * 0.12 * S, brazierBaseY + 0.30 * S, brazierZ + Math.sin(ang) * 0.12 * S];
            const pB = [brazierX + Math.cos(ang) * (rBowl * 0.78), bowlY + 0.14 * S, brazierZ + Math.sin(ang) * (rBowl * 0.78)];
            makeStrutBetween(`brazier_strut_${li}`, pA, pB, 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const rEmber = 0.14 * S;
        const emberCore = makeMesh('tower_brazier_embers', makeSmoothBlob(rEmber, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05 }), matGlow, false);
        emberCore.position.set(brazierX, bowlY + 0.20 * S, brazierZ);
        animGroup.add(emberCore);
    }

    // 360-Degree Rotating Rooftop Siege Turret (rotary_mechanism)
    const slewRingGeo = makeLatheProfile([
        [0, 0], [L.rSlew + 0.08 * S, 0], [L.rSlew + 0.06 * S, L.slewH * 0.55],
        [L.rSlew, L.slewH], [0, L.slewH]
    ], 20);
    const slewBase = markNamedPart(makeMesh('turret_slew_base', slewRingGeo, matIron));
    slewBase.position.set(0, L.deckTopY - 0.015 * S, 0);
    animGroup.add(slewBase);

    const turretYaw = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rSlew - 0.04 * S, 0], [L.rSlew - 0.06 * S, 0.14 * S], [0, 0.14 * S]
    ], 18);
    const turntable = makeMesh('turret_turntable', turntableGeo, matTimber);
    turretYaw.add(turntable);

    const cheekH = L.trunnionOffsetY + 0.14 * S;
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, cheekH, 0.92 * S, 0.03 * S, 2, 2.45, 0.84));
    const gearPts = makeCogPoints(12, 0.18 * S, 0.135 * S, 0.48);
    const gearGeo = makeBeveledExtrude(gearPts, 0.055 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.008 * S });
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`turret_cheek_${sideTag}`, cheekGeo, matTimber);
        cheek.position.set(sgn * 0.34 * S, cheekH * 0.5 + 0.06 * S, -0.04 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`turret_trunnion_cap_${sideTag}`, makeRoundedBox(0.18 * S, 0.14 * S, 0.26 * S, 0.025 * S, 1, 2.5), matIron);
        cap.position.set(sgn * 0.34 * S, L.trunnionOffsetY + 0.04 * S, 0);
        turretYaw.add(cap);

        const gear = makeMesh(`turret_elev_gear_${sideTag}`, gearGeo, matBrass);
        gear.position.set(sgn * 0.44 * S, L.trunnionOffsetY - 0.08 * S, -0.10 * S);
        turretYaw.add(gear);
    }
    cheekGeo.dispose();
    gearGeo.dispose();

    const rearCrate = makeMesh('turret_ammo_chest', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.32 * S, 0.34 * S, 0.035 * S, 2, 2.45)), matTimber);
    rearCrate.position.set(0, 0.28 * S, -0.46 * S);
    const crateBand = makeMesh('turret_ammo_band', makeRoundedBox(0.60 * S, 0.08 * S, 0.38 * S, 0.015 * S, 1, 2.5), matIron);
    crateBand.position.set(0, 0.28 * S, -0.46 * S);
    turretYaw.add(rearCrate, crateBand);

    const barrelPitch = mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionOffsetY, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 10] }
    });

    const trunnionAxle = makeMesh('turret_trunnion_axle', makeRoundedBox(0.84 * S, 0.11 * S, 0.11 * S, 0.025 * S, 1, 2.5), matIron);
    barrelPitch.add(trunnionAxle);

    const recoilPivot = mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-L.recoilStroke, 0] }, slideAxis: [0, 0, -1]
    });

    const corePivot = mountPivotAtLocal('core_pivot', recoilPivot, [0, 0.14 * S, -0.22 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });

    if (turretType === 'siege_cannon') {
        const rBreech = 0.23 * S;
        const rMuzzle = 0.16 * S;
        const cannonGeo = makeLatheProfile([
            [0, -0.58 * S], [0.09 * S, -0.56 * S], [0.11 * S, -0.48 * S], [0.06 * S, -0.45 * S],
            [rBreech, -0.42 * S], [rBreech * 0.96, -0.10 * S], [rMuzzle * 1.12, 0.56 * S],
            [rMuzzle, 1.04 * S], [rMuzzle * 1.28, 1.12 * S], [rMuzzle * 1.24, 1.22 * S],
            [rMuzzle * 0.68, 1.22 * S], [rMuzzle * 0.64, 1.02 * S], [0, 1.00 * S]
        ], 18);
        const cannonBarrel = markNamedPart(makeMesh('turret_cannon_barrel', cannonGeo, matIron));
        cannonBarrel.rotation.x = Math.PI * 0.5;
        recoilPivot.add(cannonBarrel);

        const hoopGeo = makeLatheProfile([
            [0, -0.035 * S], [rBreech + 0.025 * S, -0.035 * S], [rBreech + 0.035 * S, 0],
            [rBreech + 0.025 * S, 0.035 * S], [0, 0.035 * S]
        ], 16);
        for (const [hi, hz, hScale] of [[1, -0.32 * S, 1.02], [2, 0.16 * S, 0.92], [3, 0.72 * S, 0.80]]) {
            const hoop = makeMesh(`turret_cannon_hoop_${hi}`, hoopGeo, matBrass);
            hoop.position.set(0, 0, hz);
            hoop.rotation.x = Math.PI * 0.5;
            hoop.scale.set(hScale, 1, hScale);
            recoilPivot.add(hoop);
        }
        hoopGeo.dispose();

        const frontSight = makeMesh('turret_front_sight', makeRoundedBox(0.04 * S, 0.12 * S, 0.09 * S, 0.01 * S, 1, 2.5), matBrass);
        frontSight.position.set(0, rMuzzle + 0.08 * S, 1.08 * S);
        recoilPivot.add(frontSight);

        const runeCore = makeMesh('turret_ember_core', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.08 }), matGlow, false);
        runeCore.position.set(0, 0.12 * S, 0);
        corePivot.add(runeCore);
    } else {
        const stock = markNamedPart(makeMesh('turret_ballista_stock', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 1.48 * S, 0.03 * S, 2, 2.45)), matTimber));
        stock.position.set(0, 0, 0.24 * S);
        const railCap = makeMesh('turret_ballista_rail', makeRoundedBox(0.36 * S, 0.06 * S, 1.40 * S, 0.015 * S, 1, 2.5), matIron);
        railCap.position.set(0, 0.10 * S, 0.24 * S);
        const noseBlock = makeMesh('turret_ballista_prow', makeRoundedBox(0.56 * S, 0.26 * S, 0.24 * S, 0.035 * S, 2, 2.45), matIron);
        noseBlock.position.set(0, 0.02 * S, 0.88 * S);
        recoilPivot.add(stock, railCap, noseBlock);

        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const armPts = [
                [sgn * 0.22 * S, 0.02 * S, 0.86 * S],
                [sgn * 0.62 * S, 0.05 * S, 0.78 * S],
                [sgn * 0.94 * S, 0.08 * S, 0.56 * S],
                [sgn * 1.12 * S, 0.10 * S, 0.28 * S]
            ];
            const bowArm = makeMesh(`turret_ballista_arm_${sideTag}`, makeTaperedTube(armPts, [0.065 * S, 0.055 * S, 0.042 * S, 0.028 * S], 12, 8), matTimber);
            recoilPivot.add(bowArm);

            makeStrutBetween(`turret_ballista_string_${sideTag}`, [sgn * 1.10 * S, 0.10 * S, 0.28 * S], [sgn * 0.08 * S, 0.13 * S, -0.30 * S], 0.014 * S, matBrass, { parent: recoilPivot, embed: 0.015 * S });

            const boltShaft = makeMesh(`turret_bolt_shaft_${sideTag}`, makeRoundedBox(0.045 * S, 0.045 * S, 1.34 * S, 0.012 * S, 1, 2.5), matIron);
            boltShaft.position.set(sgn * 0.09 * S, 0.14 * S, 0.44 * S);
            const boltHead = makeMesh(`turret_bolt_head_${sideTag}`, makeLatheProfile([[0, 0], [0.055 * S, 0.02 * S], [0, 0.20 * S]], 6), matBrass);
            boltHead.position.set(sgn * 0.09 * S, 0.14 * S, 1.06 * S);
            boltHead.rotation.x = Math.PI * 0.5;
            recoilPivot.add(boltShaft, boltHead);
        }

        const sightCrystal = makeMesh('turret_sight_crystal', makeLatheProfile([[0, -0.06 * S], [0.065 * S, 0], [0, 0.12 * S]], 8), matGlow, false);
        sightCrystal.position.set(0, 0.08 * S, 0);
        corePivot.add(sightCrystal);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthW * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', turretYaw, [0, L.trunnionOffsetY + 0.46 * S, -0.14 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addCollider({
        name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (L.shaftBaseY + L.shaftH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.46, (L.shaftBaseY + L.shaftH) * 0.5, L.plinthW * 0.46]
    });
    addCollider({
        name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.crownBaseY + (L.crownH + L.merlonH) * 0.5, 0],
        halfExtents: [L.crownW * 0.5, (L.crownH + L.merlonH) * 0.5, L.crownW * 0.5]
    });
    addCollider({
        name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism',
        center: [0, L.trunnionOffsetY * 0.65, 0.15 * S],
        halfExtents: [0.62 * S, L.trunnionOffsetY * 0.65 + 0.16 * S, 0.92 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}