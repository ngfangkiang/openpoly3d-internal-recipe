// Asset: farm_windmill | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'farm_windmill',
    name: 'Farm Windmill',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotating_sails', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'windmill', 'mill', 'rural', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'sunflower_oak', 'slate_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.4, step: 0.4 },
        sailCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 2 },
        hasGrainShedAndCrates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Barn Red Mill', values: { colorway: 'barn_red', accentColor: '', towerHeight: 5.2, sailCount: 4, hasGrainShedAndCrates: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Country Mill', values: { colorway: 'sunflower_oak', accentColor: '', towerHeight: 4.4, sailCount: 4, hasGrainShedAndCrates: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Six-Sail Mill', values: { colorway: 'slate_stone', accentColor: '', towerHeight: 6.4, sailCount: 6, hasGrainShedAndCrates: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Mill', values: { colorway: 'barn_red', accentColor: '#FF9E2C', towerHeight: 5.6, sailCount: 4, hasGrainShedAndCrates: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Six-Sail Bare Tower', values: { colorway: 'sunflower_oak', accentColor: '#FFBE42', towerHeight: 4.8, sailCount: 6, hasGrainShedAndCrates: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_red_barn', 'farm_grain_silo', 'farm_wooden_well', 'farm_hay_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'sunflower_oak', 'slate_stone'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.4, 5.2);
    const sailCount = clampInt(options.sailCount, 4, 6, 4) >= 6 ? 6 : 4;
    const hasGrainShedAndCrates = options.hasGrainShedAndCrates !== undefined ? Boolean(options.hasGrainShedAndCrates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, sailCount, hasGrainShedAndCrates, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { wall: '#B8423D', timber: '#6E4726', stone: '#7A828E', roof: '#46525E', sail: '#FFF6E5', glow: '#FF9E2C' },
        sunflower_oak: { wall: '#EFE2C6', timber: '#8A5A32', stone: '#868077', roof: '#3B6E52', sail: '#FFF8EB', glow: '#FFBE42' },
        slate_stone: { wall: '#C7CCD4', timber: '#573B26', stone: '#68717D', roof: '#3D526B', sail: '#F4EFE4', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const towerBaseY = plinthH + 0.02 * S;
    const towerH = towerHeight * S;
    const towerTopY = towerBaseY + towerH;
    const capH = 1.24 * S;
    const rotorY = towerTopY + 0.36 * S;
    const sailLen = Math.min(2.68 * S, (rotorY - plinthH - 0.85 * S) * 0.68);

    const L = strictLayout({
        S,
        plinthW: 5.2 * S, plinthH, plinthD: 4.8 * S,
        towerBaseY, towerH, towerTopY,
        rBot: 1.38 * S, rTop: 0.96 * S,
        deckY: towerTopY - 0.42 * S, rDeck: 1.32 * S,
        capH, capTopY: towerTopY + capH + 0.56 * S, rCap: 1.08 * S,
        rotorY, rotorZ: 1.62 * S, rHub: 0.26 * S,
        sailLen, sailCount, hasGrainShedAndCrates
    });

    const matWall = makeMat('mat_mill_wall', 'primary_surface', { color: pal.wall, roughness: 0.84, metalness: 0.02 });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'secondary_trim', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', { color: pal.sail, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matSack = makeMat('mat_mill_sack', 'cloth_accent', { color: '#D8BC8C', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_wall) matByName.mat_mill_wall.color.set(p.wall);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_sail) matByName.mat_mill_sail.color.set(p.sail);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.18);
            setNightEmissive(matByName.mat_mill_glow, g, 1.45);
        }
    });

    const evalTowerR = (y) => {
        const t = clamp((y - L.towerBaseY) / L.towerH, 0, 1, 0);
        return L.rBot + (L.rTop - L.rBot) * t;
    };

    const plinth = markNamedPart(makeMesh('windmill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turf = makeMesh('windmill_grass_turf', makeRoundedBox(L.plinthW - 0.18 * S, 0.08 * S, L.plinthD - 0.18 * S, 0.04 * S, 2, 2.4), matGrass);
    turf.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(turf);

    const stoneBaseGeo = makeLatheProfile([
        [0, 0], [L.rBot + 0.14 * S, 0], [L.rBot + 0.12 * S, 0.24 * S],
        [L.rBot + 0.04 * S, 0.34 * S], [L.rBot - 0.02 * S, 1.18 * S], [0, 1.18 * S]
    ], 8);
    const stoneBase = markNamedPart(makeMesh('windmill_stone_dado', stoneBaseGeo, matStone));
    stoneBase.position.set(0, L.towerBaseY - 0.02 * S, 0);
    stoneBase.rotation.y = Math.PI / 8;
    animGroup.add(stoneBase);

    const towerGeo = makeLatheProfile([
        [0, 0], [L.rBot - 0.03 * S, 0], [L.rBot - 0.05 * S, 1.12 * S],
        [L.rTop + 0.04 * S, L.towerH - 0.14 * S], [L.rTop + 0.09 * S, L.towerH],
        [0, L.towerH]
    ], 8);
    const towerMesh = markNamedPart(makeMesh('windmill_tower_body', towerGeo, matWall));
    towerMesh.position.set(0, L.towerBaseY, 0);
    towerMesh.rotation.y = Math.PI / 8;
    animGroup.add(towerMesh);

    for (let i = 0; i < 4; i++) {
        const ang = Math.PI / 4 + i * (Math.PI / 2);
        const cx = Math.cos(ang), cz = Math.sin(ang);
        makeStrutBetween(
            `windmill_timber_rib_${i + 1}`,
            [cx * (L.rBot - 0.02 * S), L.towerBaseY + 1.05 * S, cz * (L.rBot - 0.02 * S)],
            [cx * (L.rTop + 0.03 * S), L.towerTopY - 0.06 * S, cz * (L.rTop + 0.03 * S)],
            [0.065 * S, 0.052 * S], matTimber, { parent: animGroup, embed: 0.04 * S }
        );
    }

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck + 0.03 * S, 0.07 * S],
        [L.rDeck, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const galleryDeck = markNamedPart(makeMesh('windmill_gallery_deck', deckGeo, matTimber));
    galleryDeck.position.set(0, L.deckY, 0);
    animGroup.add(galleryDeck);

    const railPts = [];
    const railH = 0.44 * S;
    const rRail = L.rDeck - 0.08 * S;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const cx = Math.cos(ang), cz = Math.sin(ang);
        const rWallAtCorbel = evalTowerR(L.deckY - 0.36 * S);
        makeStrutBetween(
            `gallery_corbel_${i + 1}`,
            [cx * (rWallAtCorbel - 0.04 * S), L.deckY - 0.36 * S, cz * (rWallAtCorbel - 0.04 * S)],
            [cx * (L.rDeck - 0.08 * S), L.deckY + 0.04 * S, cz * (L.rDeck - 0.08 * S)],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `gallery_post_${i + 1}`,
            [cx * rRail, L.deckY + 0.12 * S, cz * rRail],
            [cx * rRail, L.deckY + 0.12 * S + railH, cz * rRail],
            0.036 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
        railPts.push([cx * rRail, L.deckY + 0.12 * S + railH - 0.02 * S, cz * rRail]);
    }
    const galleryRail = makeMesh('windmill_gallery_rail', makeTaperedTube(railPts, 0.04 * S, 24, 6, { closed: true }), matTimber);
    animGroup.add(galleryRail);

    const capGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rCap, -0.04 * S], [L.rCap + 0.05 * S, 0.12 * S],
        [L.rCap * 0.96, 0.44 * S], [L.rCap * 0.72, 0.86 * S],
        [L.rCap * 0.32, 1.14 * S], [0, L.capH]
    ], 12);
    const capMesh = markNamedPart(makeMesh('windmill_cap_dome', capGeo, matRoof));
    capMesh.position.set(0, L.towerTopY - 0.02 * S, 0);
    animGroup.add(capMesh);

    const capRimGeo = makeLatheProfile([
        [0, 0], [L.rCap + 0.07 * S, 0], [L.rCap + 0.07 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    const capRim = makeMesh('windmill_cap_rim', capRimGeo, matTimber);
    capRim.position.set(0, L.towerTopY - 0.04 * S, 0);
    animGroup.add(capRim);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.10 * S, 0.12 * S], [0.05 * S, 0.38 * S],
        [0.11 * S, 0.44 * S], [0.04 * S, 0.56 * S], [0, 0.62 * S]
    ], 10);
    const finial = markNamedPart(makeMesh('windmill_roof_finial', finialGeo, matBrass));
    finial.position.set(0, L.towerTopY + L.capH - 0.04 * S, 0);
    animGroup.add(finial);

    makeStrutBetween('windmill_tail_beam', [0, L.towerTopY + 0.48 * S, -L.rCap * 0.82], [0, L.deckY + 0.38 * S, -L.rDeck - 0.48 * S], [0.07 * S, 0.055 * S], matTimber, { parent: animGroup, embed: 0.04 * S });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`windmill_tail_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.42 * S, L.towerTopY + 0.14 * S, -L.rCap * 0.78], [0, L.deckY + 0.44 * S, -L.rDeck - 0.34 * S], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const nacelle = markNamedPart(makeMesh('windmill_nacelle', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.56 * S, 0.96 * S, 0.08 * S, 2, 2.4)), matTimber));
    nacelle.position.set(0, L.rotorY, L.rotorZ - 0.56 * S);
    animGroup.add(nacelle);

    const shaftGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.34 * S], [0, 0.34 * S]
    ], 10);
    const axleShaft = makeMesh('windmill_axle_shaft', shaftGeo, matIron);
    axleShaft.rotation.x = Math.PI * 0.5;
    axleShaft.position.set(0, L.rotorY, L.rotorZ - 0.24 * S);
    animGroup.add(axleShaft);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'windmill_rotor', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z' }
    });
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, sailCount === 4 ? Math.PI * 0.25 : Math.PI / 6] });

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [L.rHub, -0.14 * S], [L.rHub + 0.03 * S, 0.04 * S],
        [L.rHub * 0.88, 0.18 * S], [L.rHub * 0.56, 0.24 * S], [0, 0.26 * S]
    ], 12);
    const hubCap = markNamedPart(makeMesh('rotor_hub_cap', hubGeo, matIron));
    hubCap.rotation.x = Math.PI * 0.5;
    rotorOffset.add(hubCap);

    const hubCollarGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub + 0.05 * S, -0.06 * S], [L.rHub + 0.05 * S, 0.06 * S], [0, 0.06 * S]
    ], 12);
    const hubCollar = makeMesh('rotor_hub_collar', hubCollarGeo, matBrass);
    hubCollar.rotation.x = Math.PI * 0.5;
    hubCollar.position.z = 0.02 * S;
    rotorOffset.add(hubCollar);

    const hubDecalMat = makeCanvasDecal('mat_mill_hub_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A414A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        for (let k = 0; k < 4; k++) {
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate(k * Math.PI * 0.5);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -h * 0.06);
            ctx2d.lineTo(w * 0.28, -h * 0.12);
            ctx2d.lineTo(w * 0.24, h * 0.04);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });
    mountSurfaceDecal('rotor_hub_emblem', hubCap, hubDecalMat, [L.rHub * 1.1, L.rHub * 1.1], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: rotorOffset
    });

    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.sailLen, 0.11 * S, 0.022 * S, 1, 2.5));
    const railSideGeo = makeRoundedBox(0.055 * S, L.sailLen * 0.78, 0.055 * S, 0.014 * S, 1, 2.5);
    const rungGeo = makeRoundedBox(0.62 * S, 0.05 * S, 0.048 * S, 0.012 * S, 1, 2.5);
    const sailW = 0.58 * S;
    const sailClothLen = L.sailLen * 0.74;
    const clothGeo = makeSubdividedSheet(sailW, sailClothLen, 0.032 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
        curveZ: 0.055 * S, pleatAmp: 0.012 * S, pleatCount: 3, centered: true
    });

    for (let i = 0; i < sailCount; i++) {
        const ang = (i / sailCount) * Math.PI * 2;
        const bladeGrp = makeGroup(`sail_blade_${i + 1}`);
        bladeGrp.rotation.z = ang;
        rotorOffset.add(bladeGrp);

        const spar = makeMesh(`sail_spar_${i + 1}`, sparGeo, matTimber);
        spar.position.set(0, L.sailLen * 0.5 + 0.06 * S, 0);
        bladeGrp.add(spar);

        const latticeGrp = makeGroup(`sail_lattice_${i + 1}`);
        latticeGrp.rotation.y = 0.16;
        bladeGrp.add(latticeGrp);

        const outerRail = makeMesh(`sail_rail_${i + 1}`, railSideGeo, matTimber);
        outerRail.position.set(0.60 * S, L.sailLen * 0.60, 0.01 * S);
        latticeGrp.add(outerRail);

        for (let r = 0; r < 3; r++) {
            const ry = L.sailLen * (0.26 + r * 0.34);
            const rung = makeMesh(`sail_rung_${i + 1}_${r + 1}`, rungGeo, matTimber);
            rung.position.set(0.31 * S, ry, 0.01 * S);
            latticeGrp.add(rung);
        }

        const cloth = makeMesh(`sail_cloth_${i + 1}`, clothGeo, matSail);
        cloth.position.set(0.31 * S, L.sailLen * 0.60, 0.038 * S);
        latticeGrp.add(cloth);
    }
    sparGeo.dispose(); railSideGeo.dispose(); rungGeo.dispose(); clothGeo.dispose();

    const doorFrame = markNamedPart(makeMesh('windmill_front_door', makeRecessedPanel(1.02 * S, 1.60 * S, 0.34 * S, 0.11 * S, 0.20 * S, 0.022 * S), matTimber));
    doorFrame.position.set(0, L.towerBaseY + 0.80 * S, L.rBot + 0.02 * S);
    animGroup.add(doorFrame);

    const doorAwning = makeMesh('windmill_door_awning', makeRoundedBox(1.42 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    doorAwning.position.set(0, L.towerBaseY + 1.76 * S, L.rBot + 0.28 * S);
    doorAwning.rotation.x = 0.26;
    animGroup.add(doorAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `door_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.54 * S, L.towerBaseY + 1.32 * S, L.rBot - 0.02 * S],
            [sx * 0.54 * S, L.towerBaseY + 1.68 * S, L.rBot + 0.48 * S],
            0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const crestMat = makeCanvasDecal('mat_mill_farm_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.timber;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OLD MILL', w * 0.5, h * 0.42, w * 0.78);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('EST. 1884', w * 0.5, h * 0.72, w * 0.70);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });
    mountSurfaceDecal('windmill_lintel_sign', doorFrame, crestMat, [0.78 * S, 0.32 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
    });

    const stepGeo = makeRoundedBox(1.16 * S, 0.10 * S, 0.36 * S, 0.03 * S, 2, 2.5);
    const step1 = makeMesh('windmill_entry_step_1', stepGeo, matStone);
    step1.position.set(0, L.plinthH + 0.07 * S, L.rBot + 0.38 * S);
    const step2 = makeMesh('windmill_entry_step_2', makeRoundedBox(0.88 * S, 0.07 * S, 0.34 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.055 * S, L.rBot + 0.78 * S);
    animGroup.add(step1, step2);
    stepGeo.dispose();

    const winFrameGeo = makeRecessedPanel(0.72 * S, 0.82 * S, 0.22 * S, 0.08 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.52 * S, 0.62 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.86 * S, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const winY = L.towerBaseY + L.towerH * 0.54;
    const rAtWin = evalTowerR(winY);
    const wallSlope = Math.atan2(L.rBot - L.rTop, L.towerH);

    for (const [wi, ry] of [[1, Math.PI * 0.5], [2, -Math.PI * 0.5], [3, Math.PI]]) {
        const wx = Math.sin(ry) * (rAtWin + 0.03 * S);
        const wz = Math.cos(ry) * (rAtWin + 0.03 * S);
        const wf = makeMesh(`windmill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-wallSlope);
        const wg = makeMesh(`windmill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.025 * S, winY, wz + Math.cos(ry) * 0.025 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-wallSlope);
        const ws = makeMesh(`windmill_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    const bushGeo = makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [[1, 1.56 * S, 1.26 * S], [2, -1.62 * S, 1.38 * S]]) {
        const bush = makeMesh(`windmill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.22 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const fencePostGeo = makeRoundedBox(0.14 * S, 0.68 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const fz = -1.68 * S;
    for (const [fi, fx] of [[1, 1.25 * S], [2, 1.98 * S]]) {
        const fp = makeMesh(`windmill_fence_post_${fi}`, fencePostGeo, matTimber);
        fp.position.set(fx, L.plinthH + 0.34 * S, fz);
        animGroup.add(fp);
    }
    makeStrutBetween('windmill_fence_rail_top', [1.22 * S, L.plinthH + 0.54 * S, fz], [2.01 * S, L.plinthH + 0.54 * S, fz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('windmill_fence_rail_bot', [1.22 * S, L.plinthH + 0.28 * S, fz], [2.01 * S, L.plinthH + 0.28 * S, fz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    fencePostGeo.dispose();

    if (hasGrainShedAndCrates) {
        const shedW = 1.24 * S, shedH = 1.62 * S, shedD = 1.72 * S;
        const shedX = -(L.rBot + shedW * 0.32);
        const shedZ = -0.18 * S;
        const shedBody = markNamedPart(makeMesh('windmill_grain_shed', makeRoundedBox(shedW, shedH, shedD, 0.05 * S, 2, 2.45, 0.94), matTimber));
        shedBody.position.set(shedX, L.towerBaseY + shedH * 0.5, shedZ);
        animGroup.add(shedBody);

        const shedRoof = makeMesh('windmill_shed_roof', makeRoundedBox(shedW + 0.28 * S, 0.14 * S, shedD + 0.28 * S, 0.03 * S, 2, 2.4), matRoof);
        shedRoof.position.set(shedX + 0.06 * S, L.towerBaseY + shedH + 0.12 * S, shedZ);
        shedRoof.rotation.z = 0.24;
        animGroup.add(shedRoof);

        const crate = markNamedPart(makeMesh('windmill_grain_crate', makeRecessedPanel(0.58 * S, 0.54 * S, 0.58 * S, 0.07 * S, 0.06 * S, 0.015 * S, { face: '+z' }), matTimber));
        crate.position.set(1.52 * S, L.plinthH + 0.30 * S, 0.42 * S);
        crate.rotation.y = -0.22;
        animGroup.add(crate);

        const sackGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.28, scaleZ: 0.88 });
        const sack1 = makeMesh('windmill_flour_sack_1', sackGeo, matSack);
        sack1.position.set(1.62 * S, L.plinthH + 0.28 * S, -0.14 * S);
        sack1.rotation.z = 0.10;
        const sack2 = makeMesh('windmill_flour_sack_2', sackGeo, matSack);
        sack2.position.set(1.36 * S, L.plinthH + 0.26 * S, -0.44 * S);
        sack2.rotation.x = -0.08;
        animGroup.add(sack1, sack2);
        sackGeo.dispose();

        const lanX = 0.72 * S, lanY = L.towerBaseY + 1.54 * S, lanZ = L.rBot + 0.28 * S;
        makeStrutBetween('windmill_lantern_arm', [lanX, lanY + 0.16 * S, L.rBot - 0.04 * S], [lanX, lanY + 0.16 * S, lanZ + 0.06 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lanCap = makeMesh('windmill_lantern_cap', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.5), matIron);
        lanCap.position.set(lanX, lanY + 0.10 * S, lanZ);
        const lanGlow = makeMesh('windmill_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanGlow.position.set(lanX, lanY - 0.02 * S, lanZ);
        const lanBase = makeMesh('windmill_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.13 * S, lanZ);
        animGroup.add(lanCap, lanGlow, lanBase);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + 0.05 * S, L.rBot + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.towerBaseY + 1.85 * S, L.rBot + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(towerMesh, { name: 'col_windmill_tower', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_windmill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_windmill_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}