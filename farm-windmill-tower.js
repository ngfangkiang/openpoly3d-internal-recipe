// Asset: farm_windmill_tower | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Grid-Locked 2x2m Diorama
export const meta = {
    id: 'farm_windmill_tower',
    name: 'Farm Windmill Tower',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_blades', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'windmill', 'tower', 'agriculture', 'building', 'rotary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harvest_barn', options: ['harvest_barn', 'dutch_cream', 'prairie_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.2 },
        bladeSpan: { type: 'number', group: 'proportion', default: 1.56, min: 1.28, max: 1.76, step: 0.08 },
        hasPumpAndSacks: { type: 'boolean', group: 'structure', default: true },
        bladeStyle: { type: 'select', group: 'structure', default: 'cloth_sail', options: ['cloth_sail', 'metal_vane'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harvest Barn Mill',
            values: { colorway: 'harvest_barn', accentColor: '', towerHeight: 3.4, bladeSpan: 1.56, hasPumpAndSacks: true, bladeStyle: 'cloth_sail', nightMode: false }
        },
        compact_min: {
            label: 'Compact Homestead Mill',
            values: { colorway: 'dutch_cream', accentColor: '', towerHeight: 2.8, bladeSpan: 1.28, hasPumpAndSacks: false, bladeStyle: 'cloth_sail', nightMode: false }
        },
        grand_max: {
            label: 'Grand Grain Windmill',
            values: { colorway: 'harvest_barn', accentColor: '', towerHeight: 4.0, bladeSpan: 1.76, hasPumpAndSacks: true, bladeStyle: 'cloth_sail', nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Dusk Windmill',
            values: { colorway: 'dutch_cream', accentColor: '#FF9E2C', towerHeight: 3.4, bladeSpan: 1.64, hasPumpAndSacks: true, bladeStyle: 'cloth_sail', nightMode: true }
        },
        alt_silhouette: {
            label: 'Prairie Steel Pumper',
            values: { colorway: 'prairie_steel', accentColor: '#FFB74D', towerHeight: 3.6, bladeSpan: 1.60, hasPumpAndSacks: true, bladeStyle: 'metal_vane', nightMode: false }
        }
    },
    relatedAssets: ['farm_red_barn', 'farm_grain_silo', 'farm_water_well', 'farm_tractor_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_barn', 'dutch_cream', 'prairie_steel'], 'harvest_barn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.8, 4.0, 3.4);
    const bladeSpan = clamp(options.bladeSpan, 1.28, 1.76, 1.56);
    const hasPumpAndSacks = options.hasPumpAndSacks !== undefined ? Boolean(options.hasPumpAndSacks) : true;
    const bladeStyle = pick(options.bladeStyle, ['cloth_sail', 'metal_vane'], 'cloth_sail');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, bladeSpan, hasPumpAndSacks, bladeStyle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harvest_barn: {
            wall: '#B84336', timber: '#6E4726', stone: '#7C848F', roof: '#465466',
            sail: '#F6EBD4', turf: '#5CA649', glow: '#FF9E2C', vane: '#D99B38'
        },
        dutch_cream: {
            wall: '#EFE4CE', timber: '#5C3B21', stone: '#787E87', roof: '#345B4D',
            sail: '#FAF3E3', turf: '#56A846', glow: '#FFAD3B', vane: '#C94B3E'
        },
        prairie_steel: {
            wall: '#C8A173', timber: '#583A22', stone: '#707782', roof: '#5C6B7A',
            sail: '#B8C4D0', turf: '#6BA048', glow: '#FFB74D', vane: '#C84438'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_barn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.16;
    const padH = 0.05;
    const baseTierH = 0.42;
    const shaftBotY = plinthH + padH + baseTierH - 0.04;
    const shaftH = Math.max(1.55, towerHeight - shaftBotY - 0.78);
    const shaftTopY = shaftBotY + shaftH;
    const capPivotY = shaftTopY - 0.03;
    const capH = 0.78;
    const rBlade = bladeSpan * 0.5;

    const L = strictLayout({
        plinthW: 2.0, plinthH, plinthD: 2.0,
        padW: 1.84, padH, padD: 1.84,
        baseTierW: 1.24, baseTierH, baseTierD: 1.24,
        shaftBotY, shaftH, shaftTopY,
        shaftBotW: 1.12, shaftBotD: 1.12,
        wallTaper: 0.64,
        galleryY: shaftBotY + shaftH * 0.64,
        galleryW: 1.26, galleryD: 1.26, galleryThick: 0.09,
        capPivotY, capH, rCap: 0.46,
        hubLocalY: 0.28, hubZ: 0.64, rHub: 0.13,
        rBlade,
        hasPumpAndSacks,
        isMetalVane: bladeStyle === 'metal_vane'
    });

    const taperAt = (y) => {
        const u = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0);
        return 1 - (1 - L.wallTaper) * u;
    };
    const halfWAt = (y) => L.shaftBotW * 0.5 * taperAt(y);
    const halfDAt = (y) => L.shaftBotD * 0.5 * taperAt(y);
    const wallSlopeRad = Math.atan2(L.shaftBotD * 0.5 * (1 - L.wallTaper), L.shaftH);

    const matTurf = makeMat('mat_mill_turf', 'primary_surface', { color: pal.turf, roughness: 0.88, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWall = makeMat('mat_mill_wall', 'primary_surface', { color: pal.wall, roughness: 0.80, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'secondary_trim', { color: pal.roof, roughness: 0.54, metalness: 0.08, microKind: 'roof_tiles' });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', {
        color: pal.sail,
        roughness: L.isMetalVane ? 0.30 : 0.78,
        metalness: L.isMetalVane ? 0.54 : 0.02,
        hdrMetalness: L.isMetalVane ? 0.86 : 0.02,
        microKind: L.isMetalVane ? 'metal' : 'cloth_fold'
    });
    const matVane = makeMat('mat_mill_vane', 'secondary_trim', { color: pal.vane, roughness: 0.46, metalness: 0.14 });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#39404A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matSack = makeMat('mat_mill_sack', 'cloth_accent', { color: '#D8BD92', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matWater = makeMat('mat_mill_water', 'glass_clear', { color: '#4FB8E8', roughness: 0.10, metalness: 0.12, surfaceFinish: 'glossy' });
    const matGlow = makeMat('mat_mill_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_barn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_turf) matByName.mat_mill_turf.color.set(p.turf);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_wall) matByName.mat_mill_wall.color.set(p.wall);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_sail) matByName.mat_mill_sail.color.set(p.sail);
        if (matByName.mat_mill_vane) matByName.mat_mill_vane.color.set(p.vane);
        if (matByName.mat_mill_window_glow) {
            matByName.mat_mill_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_mill_window_glow, g, 1.45);
        }
    });

    // 1. Grid-locked 2.000 x 2.000 m miniature farm plinth & stone foundation
    const plinth = markNamedPart(makeMesh(
        'mill_ground_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04, 2, 2.4),
        matTurf
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobblePad = markNamedPart(makeMesh(
        'mill_cobble_pad',
        makeRoundedBox(L.padW, L.padH, L.padD, 0.02, 2, 2.5),
        matStone
    ));
    cobblePad.position.set(0, L.plinthH + L.padH * 0.5 - 0.008, 0);
    animGroup.add(cobblePad);

    const stoneBase = markNamedPart(makeMesh(
        'mill_stone_foundation',
        makeRoundedBox(L.baseTierW, L.baseTierH, L.baseTierD, 0.09, 2, 2.35, 0.92),
        matStone
    ));
    stoneBase.position.set(0, L.plinthH + L.padH + L.baseTierH * 0.5 - 0.02, 0);
    animGroup.add(stoneBase);

    const stoneCap = makeMesh(
        'mill_stone_drip_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseTierW * 0.95, 0.07, L.baseTierD * 0.95, 0.025, 2, 2.5)),
        matStone
    );
    stoneCap.position.set(0, L.shaftBotY + 0.02, 0);
    animGroup.add(stoneCap);

    // 2. Tapered main windmill tower shaft + corner timber ribs + iron tension bands
    const towerShaft = markNamedPart(makeMesh(
        'mill_tower_shaft',
        makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotD, 0.11, 2, 2.35, L.wallTaper),
        matWall
    ));
    towerShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(towerShaft);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pA = [sx * (L.shaftBotW * 0.46), L.shaftBotY - 0.01, sz * (L.shaftBotD * 0.46)];
            const pB = [sx * (L.shaftBotW * L.wallTaper * 0.46), L.shaftTopY + 0.01, sz * (L.shaftBotD * L.wallTaper * 0.46)];
            makeStrutBetween(
                `mill_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                pA, pB, [0.055, 0.044], matTimber, { parent: animGroup, embed: 0.02 }
            );
        }
    }

    for (const [bi, frac] of [0.34, 0.92].entries()) {
        const by = L.shaftBotY + L.shaftH * frac;
        const bw = halfWAt(by) * 2 + 0.06;
        const bd = halfDAt(by) * 2 + 0.06;
        const band = makeMesh(
            `mill_timber_band_${bi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.08, bd, 0.025, 2, 2.45)),
            bi === 1 ? matIron : matTimber
        );
        band.position.set(0, by, 0);
        animGroup.add(band);
    }

    // 3. Recessed front entry door (+Z), doorstep, awning, and 512px farm crest decal
    const doorH = 0.72;
    const doorBotY = L.plinthH + L.padH - 0.01;
    const doorCenterY = doorBotY + doorH * 0.5;
    const doorZ = L.baseTierD * 0.5 + 0.03;
    const doorFrame = markNamedPart(makeMesh(
        'mill_front_door_frame',
        makeRecessedPanel(0.48, doorH, 0.16, 0.06, 0.10, 0.014),
        matTimber
    ));
    doorFrame.position.set(0, doorCenterY, doorZ);
    animGroup.add(doorFrame);

    const doorStep = makeMesh(
        'mill_front_doorstep',
        makeRoundedBox(0.62, 0.08, 0.24, 0.02, 2, 2.5),
        matStone
    );
    doorStep.position.set(0, L.plinthH + L.padH + 0.02, doorZ + 0.14);
    animGroup.add(doorStep);

    const doorHandle = makeMesh(
        'mill_door_handle',
        makeRoundedBox(0.04, 0.09, 0.04, 0.012, 1, 2.5),
        matBrass
    );
    doorHandle.position.set(0.11, doorCenterY - 0.02, doorZ + 0.02);
    animGroup.add(doorHandle);

    const awningY = doorBotY + doorH + 0.08;
    const doorAwning = makeMesh(
        'mill_door_awning',
        makeRoundedBox(0.66, 0.07, 0.34, 0.02, 2, 2.4),
        matRoof
    );
    doorAwning.position.set(0, awningY, doorZ + 0.12);
    doorAwning.rotation.x = 0.26;
    animGroup.add(doorAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `mill_awning_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.24, awningY - 0.22, doorZ - 0.04],
            [sx * 0.24, awningY - 0.03, doorZ + 0.24],
            0.022, matTimber, { parent: animGroup, embed: 0.02 }
        );
    }

    const crestMat = makeCanvasDecal('mat_mill_harvest_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#5C3B21';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E2B44F';
        ctx2d.lineWidth = 18;
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6EBD4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#B84336';
        ctx2d.lineWidth = 16;
        for (let a = 0; a < 4; a++) {
            const ang = (a * Math.PI) / 2 + Math.PI / 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.26, h * 0.5 + Math.sin(ang) * w * 0.26);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16, clipCircle: true });

    const crestPlateY = awningY + 0.28;
    const crestPlate = makeMesh(
        'mill_crest_plaque',
        makeLatheProfile([[0, -0.025], [0.16, -0.025], [0.16, 0.025], [0, 0.025]], lodSeg(16, 12)),
        matTimber
    );
    crestPlate.rotation.x = Math.PI * 0.5 - wallSlopeRad;
    crestPlate.position.set(0, crestPlateY, halfDAt(crestPlateY) + 0.02);
    animGroup.add(crestPlate);
    mountSurfaceDecal('mill_crest_decal', crestPlate, crestMat, [0.27, 0.27], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006, parent: animGroup
    });

    // 4. Recessed glowing windows on all 4 facades for 360° & night polish
    const winFrameGeo = makeRecessedPanel(0.32, 0.38, 0.12, 0.045, 0.06, 0.01);
    const winGlassGeo = makeRoundedBox(0.22, 0.28, 0.03, 0.008, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.38, 0.045, 0.14, 0.012, 1, 2.5);
    const winSpecs = [
        [1, 0, L.shaftBotY + L.shaftH * 0.80, 0],
        [2, 0, L.shaftBotY + L.shaftH * 0.44, Math.PI],
        [3, 0, L.shaftBotY + L.shaftH * 0.80, Math.PI],
        [4, 0, L.shaftBotY + L.shaftH * 0.46, Math.PI * 0.5],
        [5, 0, L.shaftBotY + L.shaftH * 0.46, -Math.PI * 0.5]
    ];
    for (const [wi, lat, wy, ry] of winSpecs) {
        const surfR = halfDAt(wy) + 0.025;
        const wx = Math.sin(ry) * surfR + Math.cos(ry) * lat;
        const wz = Math.cos(ry) * surfR - Math.sin(ry) * lat;
        const wf = makeMesh(`mill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-wallSlopeRad);
        const wg = makeMesh(`mill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.012, wy, wz + Math.cos(ry) * 0.012);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-wallSlopeRad);
        const ws = makeMesh(`mill_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.035, wy - 0.19, wz + Math.cos(ry) * 0.035);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // 5. Wrap-around timber gallery deck, knee braces, and continuous baluster railing
    const galleryDeck = markNamedPart(makeMesh(
        'mill_gallery_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.galleryW, L.galleryThick, L.galleryD, 0.05, 2, 2.4)),
        matTimber
    ));
    galleryDeck.position.set(0, L.galleryY, 0);
    animGroup.add(galleryDeck);

    const railH = 0.24;
    const railHalfW = L.galleryW * 0.5 - 0.055;
    const railHalfD = L.galleryD * 0.5 - 0.055;
    const railTopY = L.galleryY + L.galleryThick * 0.5 + railH;
    const postGeo = makeRoundedBox(0.05, railH + 0.04, 0.05, 0.012, 1, 2.5);
    const balusterPts = [
        [-railHalfW, -railHalfD], [0, -railHalfD], [railHalfW, -railHalfD],
        [railHalfW, 0], [railHalfW, railHalfD], [0, railHalfD],
        [-railHalfW, railHalfD], [-railHalfW, 0]
    ];
    for (const [pi, [px, pz]] of balusterPts.entries()) {
        const bp = makeMesh(`mill_gallery_post_${pi + 1}`, postGeo, matTimber);
        bp.position.set(px, L.galleryY + L.galleryThick * 0.5 + railH * 0.5, pz);
        animGroup.add(bp);
        if (pi % 2 === 0) {
            const wallR = halfWAt(L.galleryY - 0.28) * 0.92;
            const bx = Math.sign(px) * wallR;
            const bz = Math.sign(pz) * wallR;
            makeStrutBetween(
                `mill_gallery_brace_${pi / 2 + 1}`,
                [bx, L.galleryY - 0.28, bz],
                [px * 0.92, L.galleryY - 0.02, pz * 0.92],
                0.028, matTimber, { parent: animGroup, embed: 0.02 }
            );
        }
    }
    postGeo.dispose();

    const railXGeo = makeRoundedBox(railHalfW * 2 + 0.04, 0.045, 0.05, 0.012, 1, 2.5);
    const railZGeo = makeRoundedBox(0.05, 0.045, railHalfD * 2 - 0.05, 0.012, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rx = makeMesh(`mill_rail_x_${sz > 0 ? 'f' : 'b'}`, railXGeo, matTimber);
        rx.position.set(0, railTopY, sz * railHalfD);
        animGroup.add(rx);
    }
    for (const sx of [-1, 1]) {
        const rz = makeMesh(`mill_rail_z_${sx > 0 ? 'l' : 'r'}`, railZGeo, matTimber);
        rz.position.set(sx * railHalfW, railTopY, 0);
        animGroup.add(rz);
    }
    railXGeo.dispose();
    railZGeo.dispose();

    // 6. Rotating Windmill Cap & Tail Vane (turret_yaw_pivot) + Spinning Rotor (rotor_pivot)
    const turretYawPivot = mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.capPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });
    const capOffset = makeOffsetGroup(turretYawPivot, 'mill_cap_offset', [0, 0, 0], [0, 0, 0]);

    const capProfile = [
        [0, 0],
        [L.rCap * 0.94, 0],
        [L.rCap * 1.04, 0.08],
        [L.rCap * 1.00, 0.24],
        [L.rCap * 0.86, 0.44],
        [L.rCap * 0.62, 0.62],
        [L.rCap * 0.28, 0.73],
        [0, L.capH]
    ];
    const capDome = markNamedPart(makeMesh('mill_rotary_cap', makeLatheProfile(capProfile, lodSeg(14, 10)), matRoof));
    capOffset.add(capDome);

    const capCollar = makeMesh(
        'mill_cap_collar',
        makeLatheProfile([[0, -0.02], [L.rCap * 0.96, -0.02], [L.rCap * 0.98, 0.07], [0, 0.07]], lodSeg(14, 10)),
        matIron
    );
    capOffset.add(capCollar);

    const capFinial = makeMesh(
        'mill_cap_finial',
        makeLatheProfile([[0, 0], [0.055, 0.02], [0.07, 0.08], [0.03, 0.16], [0, 0.20]], lodSeg(12, 8)),
        matBrass
    );
    capFinial.position.set(0, L.capH - 0.02, 0);
    capOffset.add(capFinial);

    // Front bearing housing (+Z) extending to rotor plane
    const nacelle = markNamedPart(makeMesh(
        'mill_rotor_nacelle',
        makeRoundedBox(0.30, 0.28, 0.44, 0.05, 2, 2.35),
        matTimber
    ));
    nacelle.position.set(0, L.hubLocalY, 0.36);
    capOffset.add(nacelle);

    const shaftCollar = makeMesh(
        'mill_shaft_bearing',
        makeLatheProfile([[0, 0], [0.11, 0], [0.11, 0.12], [0.08, 0.16], [0, 0.16]], lodSeg(12, 8)),
        matIron
    );
    shaftCollar.rotation.x = Math.PI * 0.5;
    shaftCollar.position.set(0, L.hubLocalY, 0.52);
    capOffset.add(shaftCollar);

    // Rear wind-tracking tail vane (-Z) for back_34 silhouette
    makeStrutBetween('mill_tail_boom_top', [0, L.hubLocalY + 0.06, -0.28], [0, L.hubLocalY + 0.14, -0.78], 0.024, matIron, { parent: capOffset, embed: 0.02 });
    makeStrutBetween('mill_tail_boom_bot', [0, L.hubLocalY - 0.06, -0.28], [0, L.hubLocalY + 0.02, -0.78], 0.024, matIron, { parent: capOffset, embed: 0.02 });
    const vanePts = [
        [-0.02, -0.16], [0.36, -0.24], [0.42, -0.06],
        [0.42, 0.18], [0.32, 0.28], [-0.02, 0.14]
    ];
    const tailVane = markNamedPart(makeMesh(
        'mill_tail_vane',
        makeBeveledExtrude(vanePts, 0.036, 0.008, { axis: 'x', cornerRadius: 0.02 }),
        matVane
    ));
    tailVane.position.set(0, L.hubLocalY + 0.08, -0.72);
    tailVane.rotation.y = Math.PI;
    capOffset.add(tailVane);

    // Spinning Rotor Pivot (child of turret_yaw_pivot)
    const rotorPivot = mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.hubLocalY, L.hubZ], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const rotorOffset = makeOffsetGroup(rotorPivot, 'mill_rotor_offset', [0, 0, 0], [0, 0, 0]);

    const hubGeo = makeLatheProfile([
        [0, -0.06], [L.rHub, -0.06], [L.rHub * 1.08, 0.02],
        [L.rHub * 0.92, 0.12], [L.rHub * 0.45, 0.20], [0, 0.23]
    ], lodSeg(14, 10));
    const rotorHub = markNamedPart(makeMesh('mill_rotor_hub', hubGeo, matBrass));
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorOffset.add(rotorHub);

    if (!L.isMetalVane) {
        // 4-Blade Classic Framed Cloth-Sail Windmill Rotor
        const sparLen = L.rBlade - 0.02;
        const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, sparLen, 0.055, 0.015, 2, 2.5));
        const sailLen = sparLen * 0.74;
        const sailW = 0.25;
        const sailGeo = makeSubdividedSheet(sailW, sailLen, 0.018, {
            segX: 4, segY: 6, topWidthRatio: 1.06, bottomWidthRatio: 0.88,
            curveZ: 0.022, pleatAmp: 0.004, pleatCount: 3, centered: true
        });
        const rungGeo = makeRoundedBox(sailW + 0.06, 0.026, 0.026, 0.006, 1, 2.5);

        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
            const armGrp = new THREE.Group();
            armGrp.name = `mill_blade_arm_${b + 1}`;
            armGrp.rotation.z = ang;
            rotorOffset.add(armGrp);

            const spar = makeMesh(`mill_blade_spar_${b + 1}`, sparGeo, matTimber);
            spar.position.set(0, sparLen * 0.5 + 0.03, 0);
            armGrp.add(spar);

            const sail = makeMesh(`mill_blade_sail_${b + 1}`, sailGeo, matSail);
            sail.position.set(sailW * 0.5 + 0.02, sparLen * 0.56 + 0.04, 0.01);
            sail.rotation.y = 0.24;
            armGrp.add(sail);

            for (const [ri, frac] of [0.28, 0.58, 0.88].entries()) {
                const rung = makeMesh(`mill_blade_rung_${b + 1}_${ri + 1}`, rungGeo, matTimber);
                rung.position.set(sailW * 0.48 + 0.02, sparLen * frac + 0.04, -0.008);
                rung.rotation.y = 0.24;
                armGrp.add(rung);
            }
        }
        sparGeo.dispose();
        sailGeo.dispose();
        rungGeo.dispose();
    } else {
        // 8-Blade American Prairie Galvanized Steel Fan Rotor
        const vaneLen = L.rBlade - 0.14;
        const vaneGeo = makeRoundedBox(0.18, vaneLen, 0.022, 0.008, 1, 2.4, 1.35);
        for (let b = 0; b < 8; b++) {
            const ang = (b * Math.PI * 2) / 8;
            const armGrp = new THREE.Group();
            armGrp.name = `mill_vane_arm_${b + 1}`;
            armGrp.rotation.z = ang;
            rotorOffset.add(armGrp);

            makeStrutBetween(`mill_vane_spoke_${b + 1}`, [0, 0.06, -0.01], [0, L.rBlade * 0.92, -0.01], 0.016, matIron, { parent: armGrp, embed: 0.02 });
            const vane = makeMesh(`mill_steel_vane_${b + 1}`, vaneGeo, matSail);
            vane.position.set(0, 0.18 + vaneLen * 0.5, 0.01);
            vane.rotation.y = 0.36;
            armGrp.add(vane);
        }
        vaneGeo.dispose();

        for (const [ri, rRing] of [L.rBlade * 0.46, L.rBlade * 0.86].entries()) {
            const ringPts = [];
            for (let k = 0; k < 8; k++) {
                const a0 = (k * Math.PI * 2) / 8;
                const a1 = ((k + 1) * Math.PI * 2) / 8;
                ringPts.push([
                    [Math.cos(a0) * rRing, Math.sin(a0) * rRing, -0.01],
                    [Math.cos(a1) * rRing, Math.sin(a1) * rRing, -0.01]
                ]);
            }
            for (const [si, [pA, pB]] of ringPts.entries()) {
                makeStrutBetween(`mill_vane_ring_${ri + 1}_${si + 1}`, pA, pB, 0.014, matIron, { parent: rotorOffset, embed: 0.01 });
            }
        }
    }

    // 7. Hero Asymmetric Ground Props (strictly clamped within 2.000 x 2.000m plinth)
    const bushGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [[1, -0.74, -0.72], [2, 0.72, -0.74]]) {
        const bush = makeMesh(`mill_corner_bush_${bi}`, bushGeo, matTurf);
        bush.position.set(bx, L.plinthH + L.padH + 0.07, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (L.hasPumpAndSacks) {
        // Right side (-X): Cast-iron water pump + recessed wooden water trough
        const pumpX = -0.74;
        const pumpZ = 0.24;
        const pumpBody = markNamedPart(makeMesh(
            'mill_water_pump',
            makeLatheProfile([
                [0, 0], [0.10, 0], [0.09, 0.06], [0.06, 0.10],
                [0.055, 0.48], [0.08, 0.54], [0.06, 0.62], [0, 0.64]
            ], lodSeg(12, 8)),
            matIron
        ));
        pumpBody.position.set(pumpX, L.plinthH + L.padH - 0.01, pumpZ);
        animGroup.add(pumpBody);

        makeStrutBetween('mill_pump_spout', [pumpX, L.plinthH + L.padH + 0.46, pumpZ], [pumpX, L.plinthH + L.padH + 0.42, pumpZ + 0.20], 0.022, matIron, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('mill_pump_handle', [pumpX, L.plinthH + L.padH + 0.50, pumpZ - 0.02], [pumpX, L.plinthH + L.padH + 0.36, pumpZ - 0.22], 0.018, matBrass, { parent: animGroup, embed: 0.02 });

        const troughX = -0.72;
        const troughZ = 0.56;
        const trough = markNamedPart(makeMesh(
            'mill_water_trough',
            makeRecessedPanel(0.32, 0.22, 0.44, 0.04, 0.14, 0.012, { upAxis: '+y' }),
            matTimber
        ));
        trough.position.set(troughX, L.plinthH + L.padH + 0.10, troughZ);
        animGroup.add(trough);

        const waterSurface = makeMesh(
            'mill_trough_water',
            makeRoundedBox(0.23, 0.03, 0.35, 0.008, 1, 2.5),
            matWater,
            false
        );
        waterSurface.position.set(troughX, L.plinthH + L.padH + 0.16, troughZ);
        animGroup.add(waterSurface);

        // Left side (+X): Grain sacks + cozy farm lantern post
        const sackGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.92 });
        for (const [si, sx, sy, sz, rotY] of [
            [1, 0.72, L.plinthH + L.padH + 0.14, 0.22, 0.3],
            [2, 0.74, L.plinthH + L.padH + 0.14, 0.46, -0.45],
            [3, 0.72, L.plinthH + L.padH + 0.32, 0.34, 0.15]
        ]) {
            const sack = makeMesh(`mill_grain_sack_${si}`, sackGeo, matSack);
            sack.position.set(sx, sy, sz);
            sack.rotation.y = rotY;
            animGroup.add(sack);
        }
        sackGeo.dispose();

        const postX = 0.76;
        const postZ = 0.74;
        makeStrutBetween('mill_lantern_post', [postX, L.plinthH + L.padH - 0.02, postZ], [postX, L.plinthH + L.padH + 1.04, postZ], 0.032, matTimber, { parent: animGroup, embed: 0.02 });
        makeStrutBetween('mill_lantern_arm', [postX, L.plinthH + L.padH + 0.98, postZ], [postX - 0.18, L.plinthH + L.padH + 0.98, postZ], 0.02, matIron, { parent: animGroup, embed: 0.02 });
        const lanternGlass = makeMesh('mill_lantern_core', makeRoundedBox(0.11, 0.15, 0.11, 0.025, 2, 2.4), matGlow, false);
        lanternGlass.position.set(postX - 0.16, L.plinthH + L.padH + 0.84, postZ);
        const lanternCap = makeMesh('mill_lantern_cap', makeLatheProfile([[0, 0], [0.09, 0], [0.05, 0.06], [0, 0.08]], 8), matIron);
        lanternCap.position.set(postX - 0.16, L.plinthH + L.padH + 0.91, postZ);
        animGroup.add(lanternGlass, lanternCap);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.padH, doorZ + 0.24], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', capOffset, [0, L.capH + 0.18, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [halfWAt(L.shaftBotY + 0.8) + 0.06, L.shaftBotY + 0.8, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    if (L.hasPumpAndSacks) {
        addSocket('port_a', animGroup, [-0.74, L.plinthH + L.padH + 0.42, 0.44], [0, 0, 0], { accepts: ['pipe_port'] });
    }

    addAutoCollider([plinth, cobblePad, stoneBase], { name: 'col_windmill_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, galleryDeck], { name: 'col_windmill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([capDome, nacelle], { name: 'col_windmill_cap', type: 'sphere', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}