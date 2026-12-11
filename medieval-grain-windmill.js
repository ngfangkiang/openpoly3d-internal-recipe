// Asset: medieval_grain_windmill | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'medieval_grain_windmill',
    name: 'Medieval Grain Windmill',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_blades', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'windmill', 'medieval', 'farm', 'rotary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_slate', options: ['oak_slate', 'terracotta_mill', 'sage_meadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.2, min: 4.4, max: 6.2, step: 0.3 },
        hasGalleryAndSacks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Slate Mill', values: { colorway: 'oak_slate', accentColor: '', towerHeight: 5.2, hasGalleryAndSacks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Country Mill', values: { colorway: 'oak_slate', accentColor: '', towerHeight: 4.4, hasGalleryAndSacks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Terracotta Mill', values: { colorway: 'terracotta_mill', accentColor: '', towerHeight: 6.2, hasGalleryAndSacks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Mill', values: { colorway: 'sage_meadow', accentColor: '#FF9E2C', towerHeight: 5.5, hasGalleryAndSacks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Stone Tower Mill', values: { colorway: 'terracotta_mill', accentColor: '#FF9E2C', towerHeight: 5.8, hasGalleryAndSacks: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_grain_cart', 'medieval_flour_sacks_pile', 'medieval_barn_cottage', 'medieval_stone_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_slate', 'terracotta_mill', 'sage_meadow'], 'oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.2, 5.2);
    const hasGalleryAndSacks = options.hasGalleryAndSacks !== undefined ? Boolean(options.hasGalleryAndSacks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasGalleryAndSacks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_slate: { plaster: '#EFE5D4', timber: '#6E4726', stone: '#767F8B', roof: '#3D526B', sail: '#F7EEDB', sailTrim: '#C93B4B', glow: '#FF9E2C' },
        terracotta_mill: { plaster: '#F3E7D5', timber: '#5C3820', stone: '#7A726A', roof: '#A64636', sail: '#FBF2E0', sailTrim: '#2F6FD6', glow: '#FF9E2C' },
        sage_meadow: { plaster: '#EAE7DB', timber: '#5E4025', stone: '#6A7570', roof: '#2E6648', sail: '#F5EFE0', sailTrim: '#D4A24C', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = towerHeight * S;
    const plinthH = 0.28 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const dadoH = 1.28 * S;
    const roofBaseY = wallBaseY + towerH - 0.08 * S;
    const capH = 1.72 * S;
    const rBase = 1.56 * S;
    const rTop = 1.06 * S;
    const bladeLen = Math.min(2.65, towerHeight * 0.50) * S;

    const L = strictLayout({
        S,
        rPlinth: 2.48 * S,
        plinthH,
        turfTopY: plinthH + 0.04 * S,
        wallBaseY,
        dadoH,
        towerH,
        rBase,
        rTop,
        roofBaseY,
        capH,
        roofTopY: roofBaseY + capH,
        rCapEave: 1.38 * S,
        rotorY: roofBaseY + 0.58 * S,
        rotorZ: rTop + 0.72 * S,
        bladeLen,
        rHub: 0.28 * S,
        galleryY: wallBaseY + Math.min(2.15, towerHeight * 0.41) * S,
        hasGalleryAndSacks
    });

    const evalTowerR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.wallBaseY) / L.towerH));
        return L.rBase + (L.rTop - L.rBase) * u;
    };

    const matPlaster = makeMat('mat_mill_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_mill_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_mill_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_mill_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matSail = makeMat('mat_mill_sail', 'cloth_accent', { color: pal.sail, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matSailTrim = makeMat('mat_mill_sail_trim', 'secondary_trim', { color: pal.sailTrim, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_mill_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_mill_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_mill_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matBurlap = makeMat('mat_mill_burlap', 'cloth_accent', { color: '#C9A875', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matGlow = makeMat('mat_mill_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mill_plaster) matByName.mat_mill_plaster.color.set(p.plaster);
        if (matByName.mat_mill_timber) matByName.mat_mill_timber.color.set(p.timber);
        if (matByName.mat_mill_stone) matByName.mat_mill_stone.color.set(p.stone);
        if (matByName.mat_mill_roof) matByName.mat_mill_roof.color.set(p.roof);
        if (matByName.mat_mill_sail) matByName.mat_mill_sail.color.set(p.sail);
        if (matByName.mat_mill_sail_trim) matByName.mat_mill_sail_trim.color.set(p.sailTrim);
        if (matByName.mat_mill_window_glow) {
            matByName.mat_mill_window_glow.color.set(g);
            setDayEmissive(matByName.mat_mill_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_mill_window_glow, g, 1.45);
        }
    });

    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, 0.06 * S],
        [L.rPlinth, L.plinthH - 0.05 * S], [L.rPlinth - 0.06 * S, L.plinthH], [0, L.plinthH]
    ], 16, null, 38);
    const plinth = markNamedPart(makeMesh('windmill_plinth', plinthGeo, matStone));
    animGroup.add(plinth);

    const turfGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rPlinth - 0.14 * S, L.plinthH - 0.02 * S],
        [L.rPlinth - 0.12 * S, L.turfTopY - 0.015 * S], [L.rPlinth - 0.18 * S, L.turfTopY], [0, L.turfTopY]
    ], 16, null, 45);
    const turfCap = makeMesh('windmill_plinth_turf', turfGeo, matGrass);
    animGroup.add(turfCap);

    const dadoGeo = makeLatheProfile([
        [0, L.wallBaseY], [L.rBase + 0.10 * S, L.wallBaseY],
        [L.rBase + 0.08 * S, L.wallBaseY + 0.18 * S],
        [evalTowerR(L.wallBaseY + L.dadoH) + 0.06 * S, L.wallBaseY + L.dadoH - 0.06 * S],
        [evalTowerR(L.wallBaseY + L.dadoH) + 0.02 * S, L.wallBaseY + L.dadoH],
        [0, L.wallBaseY + L.dadoH]
    ], 12, null, 36);
    const stoneDado = markNamedPart(makeMesh('windmill_stone_dado', dadoGeo, matStone));
    animGroup.add(stoneDado);

    const towerGeo = makeLatheProfile([
        [0, L.wallBaseY + 0.04 * S],
        [L.rBase, L.wallBaseY + 0.04 * S],
        [evalTowerR(L.wallBaseY + L.towerH * 0.5), L.wallBaseY + L.towerH * 0.5],
        [L.rTop, L.wallBaseY + L.towerH],
        [0, L.wallBaseY + L.towerH]
    ], 12, null, 42);
    const towerBody = markNamedPart(makeMesh('windmill_tower_body', towerGeo, matPlaster));
    animGroup.add(towerBody);

    for (const [ci, cy, ch, pad] of [
        ['lower', L.wallBaseY + L.dadoH + 0.02 * S, 0.14 * S, 0.08 * S],
        ['upper', L.roofBaseY - 0.08 * S, 0.16 * S, 0.09 * S]
    ]) {
        const rc = evalTowerR(cy) + pad;
        const collarGeo = makeLatheProfile([
            [0, cy - ch * 0.5], [rc, cy - ch * 0.5], [rc + 0.02 * S, cy], [rc, cy + ch * 0.5], [0, cy + ch * 0.5]
        ], 12, null, 32);
        animGroup.add(makeMesh(`windmill_collar_${ci}`, collarGeo, matTimber));
    }

    for (let bi = 0; bi < 4; bi++) {
        const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
        const y0 = L.wallBaseY + L.dadoH;
        const y1 = L.roofBaseY - 0.06 * S;
        const r0 = evalTowerR(y0) + 0.01 * S;
        const r1 = evalTowerR(y1) + 0.01 * S;
        makeStrutBetween(
            `tower_timber_rib_${bi + 1}`,
            [Math.sin(ang) * r0, y0, Math.cos(ang) * r0],
            [Math.sin(ang) * r1, y1, Math.cos(ang) * r1],
            0.075 * S, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    const capGeo = makeLatheProfile([
        [0, L.roofBaseY],
        [L.rCapEave, L.roofBaseY],
        [L.rCapEave + 0.04 * S, L.roofBaseY + 0.14 * S],
        [L.rCapEave * 0.86, L.roofBaseY + L.capH * 0.34],
        [L.rCapEave * 0.56, L.roofBaseY + L.capH * 0.68],
        [L.rCapEave * 0.20, L.roofBaseY + L.capH * 0.92],
        [0, L.roofTopY]
    ], 12, null, 38);
    const capRoof = markNamedPart(makeMesh('windmill_cap_roof', capGeo, matRoof));
    animGroup.add(capRoof);

    const finialGeo = makeLatheProfile([
        [0, L.roofTopY - 0.06 * S], [0.14 * S, L.roofTopY - 0.06 * S],
        [0.10 * S, L.roofTopY + 0.08 * S], [0.13 * S, L.roofTopY + 0.20 * S],
        [0.05 * S, L.roofTopY + 0.30 * S], [0.02 * S, L.roofTopY + 0.52 * S], [0, L.roofTopY + 0.56 * S]
    ], 10, null, 32);
    const finial = markNamedPart(makeMesh('windmill_finial', finialGeo, matBrass));
    animGroup.add(finial);

    const nacelle = markNamedPart(makeMesh('windmill_nacelle', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.78 * S, 1.15 * S, 0.08 * S, 2, 2.45)), matTimber));
    nacelle.position.set(0, L.rotorY, L.rTop * 0.78);
    animGroup.add(nacelle);

    const nacelleHood = makeMesh('windmill_nacelle_hood', makeRoundedBox(0.98 * S, 0.16 * S, 1.24 * S, 0.04 * S, 2, 2.4), matRoof);
    nacelleHood.position.set(0, L.rotorY + 0.42 * S, L.rTop * 0.78);
    animGroup.add(nacelleHood);

    makeStrutBetween('windmill_windshaft', [0, L.rotorY, L.rTop * 0.60], [0, L.rotorY, L.rotorZ + 0.04 * S], 0.13 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 10 });

    const tailTopY = L.roofBaseY + 0.24 * S;
    const tailBotY = L.wallBaseY + 0.85 * S;
    const tailBotZ = -(L.rBase + 0.52 * S);
    makeStrutBetween('tailpole_main_beam', [0, tailTopY, -L.rTop * 0.75], [0, tailBotY, tailBotZ], 0.075 * S, matTimber, { parent: animGroup, embed: 0.05 * S, radialSeg: 8 });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`tailpole_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.52 * S, tailTopY - 0.12 * S, -L.rTop * 0.65], [sx * 0.16 * S, tailBotY + 0.55 * S, tailBotZ + 0.26 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
    }
    const rudderWheelGeo = makeLatheProfile([
        [0, -0.05 * S], [0.24 * S, -0.05 * S], [0.26 * S, 0], [0.24 * S, 0.05 * S], [0, 0.05 * S]
    ], 12, null, 34);
    const rudderWheel = makeMesh('tailpole_steering_wheel', rudderWheelGeo, matIron);
    rudderWheel.position.set(0, tailBotY, tailBotZ - 0.04 * S);
    rudderWheel.rotation.x = Math.PI * 0.5;
    animGroup.add(rudderWheel);

    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.rotorZ], {
        role: 'windmill_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z' }
    });
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_offset', { rot: [0, 0, Math.PI / 8] });

    const hubGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rHub, -0.22 * S], [L.rHub * 1.08, -0.10 * S],
        [L.rHub * 1.06, 0.14 * S], [L.rHub * 0.88, 0.24 * S], [0, 0.26 * S]
    ], 12, null, 34);
    const rotorHub = markNamedPart(makeMesh('rotor_hub', hubGeo, matTimber));
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorOffset.add(rotorHub);

    const hubCapGeo = makeLatheProfile([
        [0, 0.22 * S], [L.rHub * 0.72, 0.22 * S], [L.rHub * 0.68, 0.30 * S], [0, 0.31 * S]
    ], 12, null, 30);
    const hubCap = makeMesh('rotor_hub_cap', hubCapGeo, matBrass);
    hubCap.rotation.x = Math.PI * 0.5;
    rotorOffset.add(hubCap);

    const hubMedallionMat = makeCanvasDecal('mat_mill_hub_medallion', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#383E48';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        for (let k = 0; k < 4; k++) {
            ctx2d.save();
            ctx2d.translate(w * 0.5, h * 0.5);
            ctx2d.rotate(k * Math.PI * 0.5 + Math.PI * 0.25);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.04);
            ctx2d.quadraticCurveTo(w * 0.18, -w * 0.16, w * 0.30, 0);
            ctx2d.quadraticCurveTo(w * 0.14, w * 0.06, 0, w * 0.04);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
    mountSurfaceDecal('rotor_hub_swirl_decal', hubCap, hubMedallionMat, [L.rHub * 1.15, L.rHub * 1.15], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: rotorOffset
    });

    const sailW = 0.62 * S;
    const sailStart = 0.58 * S;
    const sailSpan = L.bladeLen - sailStart - 0.06 * S;
    const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.bladeLen, 0.11 * S, 0.02 * S, 1, 2.5));
    const railOuterGeo = makeRoundedBox(0.055 * S, sailSpan, 0.055 * S, 0.012 * S, 1, 2.5);
    const rungGeo = makeRoundedBox(sailW, 0.048 * S, 0.048 * S, 0.01 * S, 1, 2.5);
    const canvasGeo = makeSubdividedSheet(sailW * 0.90, sailSpan * 0.94, 0.018 * S, {
        segX: 4, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.94, curveZ: 0.035 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: true
    });
    const trimStripeGeo = makeRoundedBox(sailW * 0.88, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.5);

    for (let si = 0; si < 4; si++) {
        const sailGroup = new THREE.Group();
        sailGroup.name = `windmill_sail_${si + 1}`;
        sailGroup.rotation.z = si * Math.PI * 0.5;

        const spar = makeMesh(`sail_spar_${si + 1}`, sparGeo, matTimber);
        spar.position.set(0, L.bladeLen * 0.5 + 0.04 * S, 0);
        sailGroup.add(spar);

        const lattice = new THREE.Group();
        lattice.position.set(0, sailStart + sailSpan * 0.5, 0);
        lattice.rotation.y = 0.14;

        const outerRail = makeMesh(`sail_rail_${si + 1}`, railOuterGeo, matTimber);
        outerRail.position.set(sailW, 0, 0);
        lattice.add(outerRail);

        for (let ri = 0; ri < 4; ri++) {
            const ry = -sailSpan * 0.46 + (ri / 3) * sailSpan * 0.92;
            const rung = makeMesh(`sail_rung_${si + 1}_${ri + 1}`, rungGeo, matTimber);
            rung.position.set(sailW * 0.5, ry, 0);
            lattice.add(rung);
        }

        const canvas = makeMesh(`sail_canvas_${si + 1}`, canvasGeo, matSail);
        canvas.position.set(sailW * 0.5, 0, 0.036 * S);
        lattice.add(canvas);

        const trimBand = makeMesh(`sail_trim_${si + 1}`, trimStripeGeo, matSailTrim);
        trimBand.position.set(sailW * 0.5, sailSpan * 0.34, 0.048 * S);
        lattice.add(trimBand);

        sailGroup.add(lattice);
        rotorOffset.add(sailGroup);
    }
    sparGeo.dispose(); railOuterGeo.dispose(); rungGeo.dispose(); canvasGeo.dispose(); trimStripeGeo.dispose();

    const doorH = 1.56 * S;
    const doorD = 0.28 * S;
    const doorZ = evalTowerR(L.wallBaseY + 0.1 * S) + 0.09 * S;
    const doorFrame = markNamedPart(makeMesh('windmill_front_door', makeRecessedPanel(1.02 * S, doorH, doorD, 0.10 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(0, L.turfTopY + doorH * 0.5 - 0.02 * S, doorZ);
    animGroup.add(doorFrame);

    const doorKnob = makeMesh('windmill_door_handle', makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matBrass);
    doorKnob.position.set(0.24 * S, L.turfTopY + 0.72 * S, doorZ + 0.02 * S);
    animGroup.add(doorKnob);

    const porchAwning = makeMesh('windmill_porch_awning', makeRoundedBox(1.44 * S, 0.12 * S, 0.64 * S, 0.03 * S, 2, 2.4), matRoof);
    porchAwning.position.set(0, L.turfTopY + doorH + 0.10 * S, doorZ + 0.28 * S);
    porchAwning.rotation.x = 0.26;
    animGroup.add(porchAwning);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.52 * S, L.turfTopY + doorH - 0.36 * S, doorZ - 0.02 * S], [sx * 0.52 * S, L.turfTopY + doorH + 0.02 * S, doorZ + 0.52 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const step1 = makeMesh('windmill_step_1', makeRoundedBox(1.22 * S, 0.12 * S, 0.36 * S, 0.025 * S, 1, 2.5), matStone);
    step1.position.set(0, L.turfTopY + 0.04 * S, Math.min(L.rPlinth - 0.32 * S, doorZ + 0.26 * S));
    const step2 = makeMesh('windmill_step_2', makeRoundedBox(1.36 * S, 0.08 * S, 0.30 * S, 0.02 * S, 1, 2.5), matStone);
    step2.position.set(0, L.turfTopY + 0.02 * S, Math.min(L.rPlinth - 0.26 * S, doorZ + 0.52 * S));
    animGroup.add(step1, step2);

    const heraldryMat = makeCanvasDecal('mat_mill_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('windmill_lintel_crest', doorFrame, heraldryMat, [0.40 * S, 0.40 * S], {
        face: '+z', offsetUV: [0, 0.48 * S], surfaceOffset: 0.01 * S, parent: animGroup
    });

    const winFrameGeo = makeRecessedPanel(0.68 * S, 0.78 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.50 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.80 * S, 0.085 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const towerSlope = Math.atan2(L.rBase - L.rTop, L.towerH);
    const winSpecs = [
        [1, L.wallBaseY + L.towerH * 0.64, 0],
        [2, L.wallBaseY + L.towerH * 0.56, Math.PI * 0.5],
        [3, L.wallBaseY + L.towerH * 0.56, -Math.PI * 0.5],
        [4, L.wallBaseY + L.towerH * 0.42, Math.PI]
    ];
    for (const [wi, wy, ry] of winSpecs) {
        const rw = evalTowerR(wy) + 0.04 * S;
        const wx = Math.sin(ry) * rw;
        const wz = Math.cos(ry) * rw;
        const wf = makeMesh(`windmill_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, wy, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-towerSlope);
        const wg = makeMesh(`windmill_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, wy, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-towerSlope);
        const ws = makeMesh(`windmill_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, wy - 0.40 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    const chimAng = -Math.PI * 0.72;
    const chimR = evalTowerR(L.wallBaseY + 1.0 * S) + 0.06 * S;
    const chimX = Math.sin(chimAng) * chimR;
    const chimZ = Math.cos(chimAng) * chimR;
    const chimH = L.towerH * 0.74;
    const chimney = markNamedPart(makeMesh('windmill_chimney', makeRoundedBox(0.54 * S, chimH, 0.54 * S, 0.05 * S, 2, 2.5, 0.88), matStone));
    chimney.position.set(chimX, L.wallBaseY + chimH * 0.5, chimZ);
    const chimCap = makeMesh('windmill_chimney_cap', makeRoundedBox(0.68 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.5), matStone);
    chimCap.position.set(chimX, L.wallBaseY + chimH + 0.06 * S, chimZ);
    animGroup.add(chimney, chimCap);

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.80, scaleZ: 1.12 });
    for (const [bi, ang, radMul] of [[1, 0.68, 0.82], [2, -0.78, 0.80], [3, 2.55, 0.78]]) {
        const br = Math.min(L.rPlinth - 0.42 * S, L.rBase + 0.42 * S) * radMul + 0.28 * S;
        const bush = makeMesh(`windmill_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(Math.sin(ang) * br, L.turfTopY + 0.14 * S, Math.cos(ang) * br);
        bush.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    if (hasGalleryAndSacks) {
        const rWallGal = evalTowerR(L.galleryY);
        const rGalOut = rWallGal + 0.46 * S;
        const deckGeo = makeLatheProfile([
            [rWallGal - 0.08 * S, L.galleryY - 0.07 * S],
            [rGalOut, L.galleryY - 0.07 * S],
            [rGalOut + 0.02 * S, L.galleryY],
            [rGalOut, L.galleryY + 0.07 * S],
            [rWallGal - 0.08 * S, L.galleryY + 0.07 * S],
            [rWallGal - 0.08 * S, L.galleryY - 0.07 * S]
        ], 12, null, 32);
        const galDeck = markNamedPart(makeMesh('windmill_gallery_deck', deckGeo, matTimber));
        animGroup.add(galDeck);

        const railY = L.galleryY + 0.56 * S;
        const railR = rGalOut - 0.06 * S;
        const postCount = 8;
        for (let pi = 0; pi < postCount; pi++) {
            const a0 = (pi / postCount) * Math.PI * 2;
            const a1 = ((pi + 1) / postCount) * Math.PI * 2;
            makeStrutBetween(
                `gallery_corbel_${pi + 1}`,
                [Math.sin(a0) * (rWallGal - 0.02 * S), L.galleryY - 0.46 * S, Math.cos(a0) * (rWallGal - 0.02 * S)],
                [Math.sin(a0) * (rGalOut - 0.05 * S), L.galleryY - 0.04 * S, Math.cos(a0) * (rGalOut - 0.05 * S)],
                0.042 * S, matTimber, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                `gallery_post_${pi + 1}`,
                [Math.sin(a0) * railR, L.galleryY + 0.04 * S, Math.cos(a0) * railR],
                [Math.sin(a0) * railR, railY + 0.04 * S, Math.cos(a0) * railR],
                0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                `gallery_rail_${pi + 1}`,
                [Math.sin(a0) * railR, railY, Math.cos(a0) * railR],
                [Math.sin(a1) * railR, railY, Math.cos(a1) * railR],
                0.034 * S, matTimber, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }

        const hoistY = L.wallBaseY + L.towerH * 0.78;
        const hoistX0 = evalTowerR(hoistY) - 0.08 * S;
        const hoistX1 = evalTowerR(hoistY) + 0.72 * S;
        makeStrutBetween('grain_hoist_beam', [hoistX0, hoistY, 0], [hoistX1, hoistY, 0], 0.055 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('grain_hoist_brace', [hoistX0, hoistY - 0.44 * S, 0], [hoistX1 - 0.16 * S, hoistY, 0], 0.04 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('grain_hoist_rope', [hoistX1 - 0.08 * S, hoistY, 0], [hoistX1 - 0.08 * S, hoistY - 0.92 * S, 0], 0.016 * S, matBurlap, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.92 });
        const hungSack = markNamedPart(makeMesh('grain_hoist_sack', sackGeo, matBurlap));
        hungSack.position.set(hoistX1 - 0.08 * S, hoistY - 1.12 * S, 0);
        animGroup.add(hungSack);

        const groundSack1 = makeMesh('flour_sack_1', sackGeo, matBurlap);
        groundSack1.position.set(L.rBase + 0.34 * S, L.turfTopY + 0.22 * S, 0.46 * S);
        groundSack1.rotation.set(0.08, 0.4, -0.10);
        const groundSack2 = makeMesh('flour_sack_2', sackGeo, matBurlap);
        groundSack2.position.set(L.rBase + 0.24 * S, L.turfTopY + 0.22 * S, 0.82 * S);
        groundSack2.rotation.set(-0.06, -0.3, 0.08);
        animGroup.add(groundSack1, groundSack2);
        sackGeo.dispose();

        const lanX = 0.72 * S;
        const lanY = L.turfTopY + doorH - 0.12 * S;
        const lanZ = doorZ + 0.18 * S;
        makeStrutBetween('entry_lantern_arm', [lanX, lanY, doorZ - 0.06 * S], [lanX, lanY, lanZ + 0.12 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('entry_lantern_chain', [lanX, lanY, lanZ + 0.08 * S], [lanX, lanY - 0.16 * S, lanZ + 0.08 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const lanternCore = makeMesh('entry_lantern_glow', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.025 * S, 1, 2.5), matGlow, false);
        lanternCore.position.set(lanX, lanY - 0.26 * S, lanZ + 0.08 * S);
        const lanternCap = makeMesh('entry_lantern_cap', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanternCap.position.set(lanX, lanY - 0.15 * S, lanZ + 0.08 * S);
        animGroup.add(lanternCore, lanternCap);
    }

    addSocket('front_entry', animGroup, [0, L.turfTopY, Math.min(L.rPlinth - 0.20 * S, doorZ + 0.56 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.54 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [evalTowerR(L.wallBaseY + 1.55 * S) + 0.06 * S, L.wallBaseY + 1.55 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, stoneDado, towerBody, capRoof], { name: 'col_windmill_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rotorPivot, { name: 'col_windmill_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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