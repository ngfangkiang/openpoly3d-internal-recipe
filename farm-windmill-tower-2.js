// Asset: farm_windmill_tower | Pack: farm | OpenPoly3D V1.0 Recipe
// Rig: rotary_mechanism (rotor_pivot Z-spin sails + optional gear_pivot hoist pulley)
// Style: vinyl_chibi miniature farm diorama with tapered stone-and-plaster tower & flared cap

export const meta = {
    id: 'farm_windmill_tower',
    name: 'Farm Windmill Tower',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_sails', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'windmill', 'tower', 'mill', 'building', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_cream', options: ['harvest_cream', 'barn_red', 'meadow_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.8, step: 0.45 },
        sailSpan: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.7, step: 0.2 },
        hasGalleryAndSilo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Cream Mill', values: { colorway: 'harvest_cream', accentColor: '', towerHeight: 4.8, sailSpan: 2.3, hasGalleryAndSilo: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Hilltop Mill', values: { colorway: 'harvest_cream', accentColor: '', towerHeight: 4.0, sailSpan: 1.9, hasGalleryAndSilo: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Barn Red Mill', values: { colorway: 'barn_red', accentColor: '', towerHeight: 5.8, sailSpan: 2.7, hasGalleryAndSilo: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Mill', values: { colorway: 'meadow_sage', accentColor: '#FF9E2C', towerHeight: 4.9, sailSpan: 2.3, hasGalleryAndSilo: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Mill', values: { colorway: 'barn_red', accentColor: '#FF9E2C', towerHeight: 5.35, sailSpan: 2.5, hasGalleryAndSilo: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_red_barn', 'farm_grain_silo', 'farm_water_well', 'farm_wooden_hay_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_cream', 'barn_red', 'meadow_sage'], 'harvest_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.0, 5.8, 4.8);
    const sailSpan = clamp(options.sailSpan, 1.9, 2.7, 2.3);
    const hasGalleryAndSilo = options.hasGalleryAndSilo !== undefined ? Boolean(options.hasGalleryAndSilo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, sailSpan, hasGalleryAndSilo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harvest_cream: { plaster: '#F2E7D3', wood: '#8B5A2B', darkWood: '#5D3A1A', stone: '#7C848E', roof: '#A64B38', sail: '#FFF6E5', glow: '#FF9E2C' },
        barn_red: { plaster: '#A83B3B', wood: '#6E4524', darkWood: '#4B2D16', stone: '#727882', roof: '#465463', sail: '#F7ECD8', glow: '#FFAE38' },
        meadow_sage: { plaster: '#D5DEC8', wood: '#7C5330', darkWood: '#52351C', stone: '#76807C', roof: '#3B6A52', sail: '#FFF8EB', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const turfH = 0.08 * S;
    const baseY = plinthH + turfH - 0.02 * S;
    const totalTowerH = towerHeight * S;
    const stoneBaseH = Math.min(1.55 * S, totalTowerH * 0.34);
    const upperTowerH = totalTowerH - stoneBaseH;
    const capBaseY = baseY + totalTowerH - 0.04 * S;
    const capH = 1.48 * S;
    const rBot = 1.42 * S;
    const rMid = 1.24 * S;
    const rTop = 0.94 * S;
    const nacelleFrontZ = rTop + 0.88 * S;
    const rotorY = capBaseY + 0.44 * S;
    const rotorZ = nacelleFrontZ + 0.16 * S;

    const L = strictLayout({
        S,
        plinthW: 4.55 * S, plinthH, plinthD: 4.55 * S,
        turfW: 4.32 * S, turfH, turfD: 4.32 * S,
        baseY, totalTowerH, stoneBaseH, upperTowerH,
        capBaseY, capH, rBot, rMid, rTop,
        rCapEave: 1.26 * S, rGallery: 1.72 * S,
        galleryY: baseY + stoneBaseH + 0.04 * S,
        nacelleFrontZ, rotorY, rotorZ,
        sailLen: sailSpan * S, sailWidth: 0.56 * S, rHub: 0.22 * S,
        doorW: 0.92 * S, doorH: 1.38 * S, doorTopY: baseY + 1.38 * S,
        finialTopY: capBaseY + capH + 0.52 * S,
        hasGalleryAndSilo: hasGalleryAndSilo ? 1 : 0
    });

    const rAtTowerY = (y) => {
        if (y <= L.baseY + L.stoneBaseH) {
            const t = clamp((y - L.baseY) / L.stoneBaseH, 0, 1, 0);
            return L.rBot + (L.rMid - L.rBot) * t;
        }
        const t = clamp((y - (L.baseY + L.stoneBaseH)) / L.upperTowerH, 0, 1, 0);
        return L.rMid + (L.rTop - L.rMid) * t;
    };

    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matWood = makeMat('mat_mill_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDarkWood = makeMat('mat_mill_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matRoof = makeMat('mat_mill_roof', 'secondary_trim', { color: pal.roof, roughness: 0.56, metalness: 0.06, microKind: 'roof_tiles' });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', { color: pal.sail, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matBurlap = makeMat('mat_mill_burlap', 'cloth_accent', { color: '#C6A373', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_mill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_wood) matByName.mat_mill_wood.color.set(p.wood);
        if (matByName.mat_mill_dark_wood) matByName.mat_mill_dark_wood.color.set(p.darkWood);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_sail) matByName.mat_mill_sail.color.set(p.sail);
        if (matByName.mat_mill_glow) {
            matByName.mat_mill_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_glow, g, 0.20);
            setNightEmissive(matByName.mat_mill_glow, g, 1.45);
        }
    });

    // 1. Plinth & Grounding
    const plinth = markNamedPart(makeMesh('windmill_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfCap = makeMesh('windmill_turf_cap', makeRoundedBox(L.turfW, L.turfH, L.turfD, 0.06 * S, 2, 2.4), matGrass);
    turfCap.position.set(0, L.plinthH + L.turfH * 0.5 - 0.01 * S, 0);
    animGroup.add(turfCap);

    for (const [idx, sz, sw] of [[1, L.rBot + 0.34 * S, 0.88 * S], [2, L.rBot + 0.62 * S, 0.72 * S]]) {
        const step = makeMesh(`windmill_cobble_step_${idx}`, makeRoundedBox(sw, 0.09 * S, 0.30 * S, 0.03 * S, 1, 2.5), matStone);
        step.position.set(0, L.baseY + 0.03 * S, Math.min(sz, L.turfD * 0.5 - 0.22 * S));
        animGroup.add(step);
    }

    // 2. Tapered Stone Foundation & Plastered Tower Shaft
    const stoneBaseGeo = makeLatheProfile([
        [0, 0], [L.rBot + 0.06 * S, 0], [L.rBot + 0.04 * S, 0.16 * S],
        [L.rBot, 0.20 * S], [L.rMid, L.stoneBaseH], [0, L.stoneBaseH]
    ], 10);
    const stoneBase = markNamedPart(makeMesh('windmill_stone_base', stoneBaseGeo, matStone));
    stoneBase.position.set(0, L.baseY, 0);
    animGroup.add(stoneBase);

    const towerBodyGeo = makeLatheProfile([
        [0, 0], [L.rMid - 0.02 * S, 0], [L.rMid * 0.5 + L.rTop * 0.5, L.upperTowerH * 0.5],
        [L.rTop, L.upperTowerH], [0, L.upperTowerH]
    ], 10);
    const towerBody = markNamedPart(makeMesh('windmill_tower_body', towerBodyGeo, matPlaster));
    towerBody.position.set(0, L.baseY + L.stoneBaseH - 0.02 * S, 0);
    animGroup.add(towerBody);

    // Horizontal Timber Belt Collars & Corner Buttress Ribs
    for (const [bName, by, br, bh] of [
        ['windmill_belt_low', L.baseY + L.stoneBaseH, L.rMid + 0.06 * S, 0.14 * S],
        ['windmill_belt_mid', L.baseY + L.stoneBaseH + L.upperTowerH * 0.52, (L.rMid + L.rTop) * 0.5 + 0.045 * S, 0.11 * S],
        ['windmill_cap_cornice', L.capBaseY - 0.06 * S, L.rTop + 0.12 * S, 0.16 * S]
    ]) {
        const beltGeo = makeLatheProfile([[0, 0], [br, 0], [br + 0.02 * S, bh * 0.5], [br, bh], [0, bh]], 10);
        const belt = makeMesh(bName, beltGeo, matDarkWood);
        belt.position.set(0, by - bh * 0.5, 0);
        animGroup.add(belt);
    }

    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        makeStrutBetween(
            `tower_timber_rib_${i + 1}`,
            [ca * (L.rMid - 0.01 * S), L.baseY + L.stoneBaseH, sa * (L.rMid - 0.01 * S)],
            [ca * (L.rTop - 0.01 * S), L.capBaseY, sa * (L.rTop - 0.01 * S)],
            [0.065 * S, 0.055 * S], matDarkWood, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
        );
    }

    // 3. Sculpted Bell-Domed Windmill Cap, Rear Tailpole & Finial
    const capGeo = makeLatheProfile([
        [0, 0], [L.rCapEave, 0], [L.rCapEave + 0.03 * S, 0.08 * S],
        [L.rCapEave * 0.88, L.capH * 0.34], [L.rTop * 0.62, L.capH * 0.72],
        [0.24 * S, L.capH * 0.94], [0.12 * S, L.capH], [0, L.capH]
    ], 12);
    const capRoof = markNamedPart(makeMesh('windmill_cap_roof', capGeo, matRoof));
    capRoof.position.set(0, L.capBaseY, 0);
    animGroup.add(capRoof);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.06 * S, 0.14 * S], [0.10 * S, 0.24 * S],
        [0.035 * S, 0.44 * S], [0.01 * S, 0.52 * S], [0, 0.52 * S]
    ], 8);
    const finial = markNamedPart(makeMesh('windmill_finial', finialGeo, matBrass));
    finial.position.set(0, L.capBaseY + L.capH - 0.03 * S, 0);
    animGroup.add(finial);

    const vaneArrow = makeMesh('windmill_weathervane', bakeConvexEdgeHighlight(makeRoundedBox(0.04 * S, 0.12 * S, 0.58 * S, 0.012 * S, 1, 2.5)), matIron);
    vaneArrow.position.set(0, L.capBaseY + L.capH + 0.34 * S, 0.04 * S);
    animGroup.add(vaneArrow);

    // Front Nacelle Housing (projects cleanly ahead of tower wall for sail clearance)
    const nacelleD = L.nacelleFrontZ + 0.15 * S;
    const nacelle = markNamedPart(makeMesh('windmill_nacelle', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.68 * S, nacelleD, 0.08 * S, 2, 2.4)), matWood));
    nacelle.position.set(0, L.rotorY, nacelleD * 0.5 - 0.15 * S);
    animGroup.add(nacelle);

    const nacelleRoof = makeMesh('windmill_nacelle_cap', makeFlaredRoof(0.96 * S, 0.34 * S, nacelleD + 0.18 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    nacelleRoof.position.set(0, L.rotorY + 0.30 * S, nacelleD * 0.5 - 0.15 * S);
    animGroup.add(nacelleRoof);

    // Rear Tailpole Dormer & Diagonal Tail Beam (Back-3/4 Focal Detail)
    const rearDormer = makeMesh('windmill_rear_dormer', makeRoundedBox(0.62 * S, 0.56 * S, 0.66 * S, 0.06 * S, 2, 2.4), matDarkWood);
    rearDormer.position.set(0, L.capBaseY + 0.36 * S, -(L.rTop + 0.14 * S));
    animGroup.add(rearDormer);

    makeStrutBetween('windmill_tail_pole', [0, L.capBaseY + 0.26 * S, -(L.rTop + 0.26 * S)], [0, L.baseY + 0.68 * S, -(L.rBot + 0.44 * S)], [0.075 * S, 0.055 * S], matDarkWood, { parent: animGroup, embed: 0.04 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`windmill_tail_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.48 * S, L.capBaseY + 0.24 * S, -(L.rTop + 0.06 * S)], [0, L.baseY + 1.32 * S, -(L.rBot + 0.32 * S)], 0.038 * S, matWood, { parent: animGroup, embed: 0.03 * S });
    }

    // 4. Rotary Windmill Sails (rotor_pivot -> rotor_offset at 45° X-pose)
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'windmill_rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, Math.PI * 0.25] });

    const axleShaft = makeMesh('rotor_axle_shaft', makeLatheProfile([[0, -0.34 * S], [0.11 * S, -0.34 * S], [0.11 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    axleShaft.rotation.x = Math.PI * 0.5;
    rotorOffset.add(axleShaft);

    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rHub, -0.06 * S], [L.rHub * 1.06, 0.04 * S],
        [L.rHub * 0.86, 0.20 * S], [L.rHub * 0.52, 0.28 * S], [0, 0.28 * S]
    ], 12);
    const hubCone = markNamedPart(makeMesh('rotor_hub_cap', hubGeo, matBrass));
    hubCone.rotation.x = Math.PI * 0.5;
    rotorOffset.add(hubCone);

    const hubDecalMat = makeCanvasDecal('mat_mill_hub_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#5D3A1A', primaryColor: '#F4C869', accentColor: '#FFF6E5' });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('rotor_hub_medallion', hubCone, hubDecalMat, [L.rHub * 0.88, L.rHub * 0.88], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: rotorOffset
    });

    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.sailLen, 0.085 * S, 0.02 * S, 1, 2.5));
    const clothLen = L.sailLen * 0.76;
    const clothGeo = makeRoundedBox(L.sailWidth, clothLen, 0.032 * S, 0.01 * S, 1, 2.4);
    const outerRailGeo = makeRoundedBox(0.042 * S, clothLen + 0.04 * S, 0.052 * S, 0.01 * S, 1, 2.5);
    const battenGeo = makeRoundedBox(L.sailWidth + 0.06 * S, 0.042 * S, 0.056 * S, 0.01 * S, 1, 2.5);

    for (let i = 0; i < 4; i++) {
        const bladeGrp = K.makeGroup(`windmill_blade_${i + 1}`);
        bladeGrp.rotation.z = i * (Math.PI * 0.5);

        const spar = makeMesh(`sail_spar_${i + 1}`, sparGeo, matDarkWood);
        spar.position.set(0, L.sailLen * 0.5 + 0.04 * S, 0.02 * S);
        bladeGrp.add(spar);

        const clothCenterY = L.sailLen * 0.60;
        const cloth = makeMesh(`sail_cloth_${i + 1}`, clothGeo, matSail);
        cloth.position.set(L.sailWidth * 0.5 + 0.02 * S, clothCenterY, 0.01 * S);
        cloth.rotation.y = -0.14;
        bladeGrp.add(cloth);

        const outerRail = makeMesh(`sail_outer_rail_${i + 1}`, outerRailGeo, matWood);
        outerRail.position.set(L.sailWidth + 0.03 * S, clothCenterY, -0.025 * S);
        bladeGrp.add(outerRail);

        for (let b = 0; b < 4; b++) {
            const by = (L.sailLen * 0.24) + (b / 3) * (clothLen - 0.04 * S);
            const batten = makeMesh(`sail_batten_${i + 1}_${b + 1}`, battenGeo, matWood);
            batten.position.set(L.sailWidth * 0.5 + 0.01 * S, by, 0.035 * S);
            bladeGrp.add(batten);
        }
        rotorOffset.add(bladeGrp);
    }
    sparGeo.dispose(); clothGeo.dispose(); outerRailGeo.dispose(); battenGeo.dispose();

    // 5. Front Recessed Doorway, Porch Awning, Lantern & Crest Plaque
    const doorZ = rAtTowerY(L.baseY + L.doorH * 0.5) + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('windmill_front_door', makeRecessedPanel(L.doorW, L.doorH, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S), matDarkWood));
    doorFrame.position.set(0, L.baseY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorHandle = makeMesh('windmill_door_handle', makeRoundedBox(0.05 * S, 0.16 * S, 0.06 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(0.24 * S, L.baseY + 0.66 * S, doorZ + 0.04 * S);
    animGroup.add(doorHandle);

    const lintelPlaque = makeMesh('windmill_lintel_plaque', makeRoundedBox(0.64 * S, 0.28 * S, 0.12 * S, 0.02 * S, 1, 2.5), matWood);
    lintelPlaque.position.set(0, L.doorTopY + 0.16 * S, doorZ + 0.04 * S);
    animGroup.add(lintelPlaque);

    const farmCrestMat = makeCanvasDecal('mat_mill_farm_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: '#5D3A1A', primaryColor: '#E8B84B', accentColor: pal.roof });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('windmill_lintel_crest', lintelPlaque, farmCrestMat, [0.54 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    const porchRoof = markNamedPart(makeMesh('windmill_porch_roof', makeFlaredRoof(1.36 * S, 0.36 * S, 0.72 * S, 0.09 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof));
    porchRoof.position.set(0, L.doorTopY + 0.30 * S, doorZ + 0.22 * S);
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.50 * S, L.doorTopY - 0.12 * S, doorZ - 0.04 * S], [sgn * 0.50 * S, L.doorTopY + 0.32 * S, doorZ + 0.48 * S], 0.042 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
    }

    // Hanging Porch Lantern (right of doorway)
    const lanX = 0.58 * S, lanY = L.doorTopY - 0.18 * S, lanZ = doorZ + 0.28 * S;
    makeStrutBetween('porch_lantern_arm', [lanX, lanY + 0.20 * S, doorZ - 0.05 * S], [lanX, lanY + 0.20 * S, lanZ + 0.04 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('porch_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.05 * S, 0.10 * S], [0, 0.10 * S]], 6), matIron);
    lanCap.position.set(lanX, lanY + 0.08 * S, lanZ);
    const lanBulb = makeMesh('porch_lantern_glow', makeRoundedBox(0.12 * S, 0.16 * S, 0.12 * S, 0.03 * S, 1, 2.5), matGlow, false);
    lanBulb.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCap, lanBulb);

    // 6. Taper-Aligned Upper Windows (Left, Right, Rear)
    const winFrameGeo = makeRecessedPanel(0.62 * S, 0.72 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.44 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.74 * S, 0.08 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winSlope = Math.atan2(L.rMid - L.rTop, L.upperTowerH);
    const winSpecs = [
        [1, L.baseY + L.stoneBaseH + L.upperTowerH * 0.36, Math.PI * 0.5],
        [2, L.baseY + L.stoneBaseH + L.upperTowerH * 0.36, -Math.PI * 0.5],
        [3, L.baseY + L.stoneBaseH + L.upperTowerH * 0.66, Math.PI]
    ];
    for (const [wi, wy, ry] of winSpecs) {
        const rw = rAtTowerY(wy) + 0.03 * S;
        const wx = Math.sin(ry) * rw, wz = Math.cos(ry) * rw;
        const wf = makeMesh(`windmill_win_frame_${wi}`, winFrameGeo, matDarkWood);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-winSlope);
        const wg = makeMesh(`windmill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, wy, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-winSlope);
        const ws = makeMesh(`windmill_win_sill_${wi}`, winSillGeo, matWood);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, wy - 0.36 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    // 7. Grounded Farm Props (Bushes & Flour Sacks clamped inside plinth)
    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.8, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [[1, 1.32 * S, 1.24 * S], [2, -1.36 * S, 1.18 * S], [3, 1.26 * S, -1.32 * S]]) {
        const bush = makeMesh(`windmill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.baseY + 0.18 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 1.28, scaleZ: 0.85 });
    for (const [si, sx, sz, tilt] of [[1, -0.82 * S, L.rBot + 0.22 * S, 0.10], [2, -1.14 * S, L.rBot + 0.06 * S, -0.08]]) {
        const sack = makeMesh(`windmill_flour_sack_${si}`, sackGeo, matBurlap);
        sack.position.set(sx, L.baseY + 0.24 * S, sz);
        sack.rotation.z = tilt;
        animGroup.add(sack);
    }
    sackGeo.dispose();

    // 8. Structural Toggle: Catwalk Gallery, Side Grain Shed & Hoist Pulley (gear_pivot)
    if (hasGalleryAndSilo) {
        const deckGeo = makeLatheProfile([
            [L.rMid - 0.08 * S, 0], [L.rGallery, 0], [L.rGallery, 0.11 * S],
            [L.rMid - 0.08 * S, 0.11 * S], [L.rMid - 0.08 * S, 0]
        ], 10);
        const galleryDeck = markNamedPart(makeMesh('windmill_gallery_deck', deckGeo, matWood));
        galleryDeck.position.set(0, L.galleryY, 0);
        animGroup.add(galleryDeck);

        const railTopY = L.galleryY + 0.56 * S;
        const railGeo = makeLatheProfile([
            [L.rGallery - 0.08 * S, 0], [L.rGallery, 0], [L.rGallery, 0.06 * S],
            [L.rGallery - 0.08 * S, 0.06 * S], [L.rGallery - 0.08 * S, 0]
        ], 10);
        const railTop = makeMesh('windmill_gallery_rail', railGeo, matDarkWood);
        railTop.position.set(0, railTopY, 0);
        animGroup.add(railTop);

        const balusterCount = 10;
        for (let i = 0; i < balusterCount; i++) {
            const ang = (i / balusterCount) * Math.PI * 2;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            makeStrutBetween(
                `gallery_baluster_${i + 1}`,
                [ca * (L.rGallery - 0.04 * S), L.galleryY + 0.09 * S, sa * (L.rGallery - 0.04 * S)],
                [ca * (L.rGallery - 0.04 * S), railTopY + 0.02 * S, sa * (L.rGallery - 0.04 * S)],
                0.028 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
            if (i % 2 === 0) {
                makeStrutBetween(
                    `gallery_knee_brace_${i + 1}`,
                    [ca * (L.rBot - 0.06 * S), L.galleryY - 0.48 * S, sa * (L.rBot - 0.06 * S)],
                    [ca * (L.rGallery - 0.10 * S), L.galleryY + 0.02 * S, sa * (L.rGallery - 0.10 * S)],
                    0.040 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
                );
            }
        }

        // Asymmetric -X Side Grain Annex Shed
        const shedX = -(L.rBot + 0.24 * S);
        const shedBody = markNamedPart(makeMesh('windmill_grain_annex', makeRoundedBox(0.92 * S, 1.30 * S, 1.12 * S, 0.05 * S, 2, 2.4), matWood));
        shedBody.position.set(shedX, L.baseY + 0.65 * S, -0.10 * S);
        const shedRoof = makeMesh('windmill_annex_roof', makeRoundedBox(1.12 * S, 0.12 * S, 1.28 * S, 0.03 * S, 2, 2.4), matRoof);
        shedRoof.position.set(shedX - 0.02 * S, L.baseY + 1.36 * S, -0.10 * S);
        shedRoof.rotation.z = 0.26;
        animGroup.add(shedBody, shedRoof);

        // Asymmetric +X Upper Grain Hoist Beam & Rotary Pulley (gear_pivot)
        const hoistY = L.baseY + L.stoneBaseH + L.upperTowerH * 0.72;
        const hoistStartX = rAtTowerY(hoistY) - 0.12 * S;
        const hoistTipX = hoistStartX + 0.72 * S;
        makeStrutBetween('hoist_beam', [hoistStartX, hoistY, 0], [hoistTipX, hoistY, 0], 0.048 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('hoist_brace', [hoistStartX, hoistY - 0.42 * S, 0], [hoistTipX - 0.18 * S, hoistY, 0], 0.036 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });

        const gearPivot = mountPivotAtLocal('gear_pivot', animGroup, [hoistTipX - 0.06 * S, hoistY - 0.16 * S, 0], {
            role: 'hoist_pulley', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'z' }
        });
        const pulleyGeo = makeLatheProfile([
            [0, -0.04 * S], [0.16 * S, -0.04 * S], [0.12 * S, 0], [0.16 * S, 0.04 * S], [0, 0.04 * S]
        ], 10);
        const pulleyWheel = markNamedPart(makeMesh('hoist_pulley_wheel', pulleyGeo, matIron));
        pulleyWheel.rotation.x = Math.PI * 0.5;
        gearPivot.add(pulleyWheel);

        makeStrutBetween('hoist_rope', [hoistTipX - 0.06 * S, hoistY - 0.16 * S, 0], [hoistTipX - 0.06 * S, hoistY - 0.96 * S, 0], 0.016 * S, matBurlap, { parent: animGroup, embed: 0.02 * S });
        const hangingSack = makeMesh('hoist_hanging_sack', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.85 }), matBurlap);
        hangingSack.position.set(hoistTipX - 0.06 * S, hoistY - 1.10 * S, 0);
        animGroup.add(hangingSack);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseY, L.rBot + 0.65 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.doorTopY + 0.16 * S, doorZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_windmill_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stoneBase, towerBody, capRoof], { name: 'col_windmill_tower', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorOffset, { name: 'col_windmill_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}