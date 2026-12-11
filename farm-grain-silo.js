// Asset: farm_grain_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Standalone galvanized & barn-red farm grain silo with ribbed dome, cupola, caged ladder, auger hopper, and timber feed shed.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'farm_grain_silo',
    name: 'Farm Grain Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'silo', 'farm', 'grain', 'barn', 'agriculture', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_red', options: ['galvanized_red', 'harvest_gold', 'sage_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.0, step: 0.6 },
        hasAugerAndLadder: { type: 'boolean', group: 'structure', default: true },
        hasSideShed: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Dome Silo', values: { colorway: 'galvanized_red', accentColor: '', towerHeight: 4.8, hasAugerAndLadder: true, hasSideShed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stone Silo', values: { colorway: 'harvest_gold', accentColor: '', towerHeight: 3.6, hasAugerAndLadder: false, hasSideShed: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Silo', values: { colorway: 'galvanized_red', accentColor: '', towerHeight: 6.0, hasAugerAndLadder: true, hasSideShed: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Silo', values: { colorway: 'sage_copper', accentColor: '#FF9E2C', towerHeight: 5.4, hasAugerAndLadder: true, hasSideShed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Auger Feed Tower', values: { colorway: 'harvest_gold', accentColor: '#FF9E2C', towerHeight: 4.2, hasAugerAndLadder: true, hasSideShed: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_red_barn', 'farm_windmill_tower', 'farm_hay_wagon', 'farm_wooden_water_trough'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_red', 'harvest_gold', 'sage_copper'], 'galvanized_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.6, 6.0, 4.8);
    const hasAugerAndLadder = options.hasAugerAndLadder !== undefined ? Boolean(options.hasAugerAndLadder) : true;
    const hasSideShed = options.hasSideShed !== undefined ? Boolean(options.hasSideShed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasAugerAndLadder, hasSideShed, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_red: { steel: '#B8C4D0', dome: '#C93B4B', wood: '#8C5B34', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        harvest_gold: { steel: '#DDD0BC', dome: '#D48C2E', wood: '#6E4726', stone: '#707884', iron: '#383E46', brass: '#C9963E', glow: '#FFB340' },
        sage_copper: { steel: '#95ABA0', dome: '#3B8C75', wood: '#9C6B3F', stone: '#757E8A', iron: '#363E44', brass: '#D8A852', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSiloBase = 1.42 * S;
    const rSiloTop = rSiloBase * 0.955;
    const plinthH = 0.24 * S;
    const foundH = 0.34 * S;
    const foundTopY = plinthH + foundH - 0.02 * S;
    const drumH = towerHeight * S;
    const drumTopY = foundTopY + drumH;
    const domeH = rSiloBase * 0.92;
    const domeTopY = drumTopY + domeH;
    const cupolaH = 0.56 * S;
    const cupolaTopY = domeTopY + cupolaH;

    const L = strictLayout({
        S,
        plinthW: (hasSideShed ? 5.8 : (hasAugerAndLadder ? 5.3 : 4.1)) * S,
        plinthH,
        plinthD: 4.1 * S,
        rSilo: rSiloBase,
        rSiloTop,
        rFound: rSiloBase + 0.18 * S,
        foundH,
        foundTopY,
        drumH,
        drumTopY,
        domeH,
        domeTopY,
        rCupola: 0.34 * S,
        cupolaH,
        cupolaTopY,
        shedW: 1.56 * S,
        shedH: 1.88 * S,
        shedD: 1.72 * S,
        shedX: -1.92 * S,
        shedZ: 0.12 * S,
        shedRoofW: 1.86 * S,
        shedRoofD: 2.08 * S,
        shedPitchH: 0.86 * S,
        hopperX: 2.04 * S,
        hopperZ: 0.56 * S,
        hasAugerAndLadder,
        hasSideShed
    });

    const matStone = makeMat('mat_silo_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matSteel = makeMat('mat_silo_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matDome = makeMat('mat_silo_dome', 'primary_surface', { color: pal.dome, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36 });
    const matWood = makeMat('mat_silo_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matIron = makeMat('mat_silo_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matGrain = makeMat('mat_silo_grain', 'primary_surface', { color: '#E2B659', roughness: 0.84, metalness: 0.02 });
    const matGrass = makeMat('mat_silo_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_dome) matByName.mat_silo_dome.color.set(p.dome);
        if (matByName.mat_silo_wood) matByName.mat_silo_wood.color.set(p.wood);
        if (matByName.mat_silo_stone) matByName.mat_silo_stone.color.set(p.stone);
        if (matByName.mat_silo_brass) matByName.mat_silo_brass.color.set(p.brass);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.20);
            setNightEmissive(matByName.mat_silo_glow, g, 1.55);
        }
    });

    const radSeg = lodSeg(24, 14);
    const smallSeg = lodSeg(14, 10);

    const evalDrumR = (y) => {
        const u = clamp((y - L.foundTopY) / L.drumH, 0, 1, 0);
        return L.rSilo + (L.rSiloTop - L.rSilo) * u;
    };

    // 1. Plinth & Concrete Foundation
    const plinth = markNamedPart(makeMesh('silo_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rFound, L.plinthH - 0.02 * S],
        [L.rFound, L.foundTopY - 0.06 * S],
        [L.rFound - 0.05 * S, L.foundTopY],
        [0, L.foundTopY]
    ], radSeg);
    const foundMesh = markNamedPart(makeMesh('silo_foundation_ring', foundGeo, matStone));
    animGroup.add(foundMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.44 * S, 0.34 * S, 0.04 * S, 1, 2.5, 0.84));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const bx = Math.sin(ang) * (L.rSilo + 0.06 * S);
        const bz = Math.cos(ang) * (L.rSilo + 0.06 * S);
        const buttress = makeMesh(`silo_buttress_${i}`, buttressGeo, matStone);
        buttress.position.set(bx, L.plinthH + 0.21 * S, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // 2. Corrugated Main Silo Drum
    const ribCount = Math.max(8, Math.round(towerHeight * 2.2));
    const drumPairs = [[0, L.foundTopY - 0.03 * S], [L.rSilo, L.foundTopY - 0.03 * S]];
    for (let i = 0; i <= ribCount * 2; i++) {
        const u = i / (ribCount * 2);
        const y = L.foundTopY + u * L.drumH;
        const rBase = L.rSilo + (L.rSiloTop - L.rSilo) * u;
        const wave = (i % 2 === 1 && i > 0 && i < ribCount * 2) ? 0.018 * S : 0;
        drumPairs.push([rBase + wave, y]);
    }
    drumPairs.push([0, L.drumTopY]);
    const drumMesh = markNamedPart(makeMesh('silo_drum', makeLatheProfile(drumPairs, radSeg), matSteel));
    animGroup.add(drumMesh);

    // 3. Heavy Iron Tension Hoops & Bolted Turnbuckles
    const hoopCount = Math.max(4, Math.round(towerHeight * 0.95));
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.16 * S, 0.02 * S, 1, 2.5));
    for (let i = 0; i < hoopCount; i++) {
        const u = (i + 0.65) / (hoopCount + 0.35);
        const hy = L.foundTopY + u * L.drumH;
        const hr = evalDrumR(hy);
        const hoopGeo = makeLatheProfile([
            [0, hy - 0.045 * S],
            [hr + 0.042 * S, hy - 0.045 * S],
            [hr + 0.052 * S, hy - 0.022 * S],
            [hr + 0.052 * S, hy + 0.022 * S],
            [hr + 0.042 * S, hy + 0.045 * S],
            [0, hy + 0.045 * S]
        ], radSeg);
        animGroup.add(makeMesh(`silo_hoop_${i}`, hoopGeo, matIron));

        const lugAng = 0.52;
        const lug = makeMesh(`silo_hoop_lug_${i}`, lugGeo, matBrass);
        lug.position.set(Math.sin(lugAng) * (hr + 0.05 * S), hy, Math.cos(lugAng) * (hr + 0.05 * S));
        lug.rotation.y = lugAng;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Eave Cornice Collar, Ribbed Dome Roof & Ventilator Cupola
    const eaveGeo = makeLatheProfile([
        [0, L.drumTopY - 0.06 * S],
        [L.rSiloTop + 0.04 * S, L.drumTopY - 0.06 * S],
        [L.rSiloTop + 0.13 * S, L.drumTopY],
        [L.rSiloTop + 0.13 * S, L.drumTopY + 0.09 * S],
        [L.rSiloTop + 0.05 * S, L.drumTopY + 0.13 * S],
        [0, L.drumTopY + 0.13 * S]
    ], radSeg);
    animGroup.add(markNamedPart(makeMesh('silo_eave_collar', eaveGeo, matIron)));

    const domePairs = [[0, L.drumTopY + 0.05 * S]];
    const domeSteps = 12;
    for (let k = 0; k <= domeSteps; k++) {
        const t = k / domeSteps;
        const theta = t * Math.PI * 0.5;
        const r = Math.max(0.02 * S, Math.cos(theta) * (L.rSiloTop + 0.05 * S));
        const y = L.drumTopY + 0.05 * S + Math.sin(theta) * (L.domeH - 0.05 * S);
        domePairs.push([r, y]);
    }
    domePairs.push([0, L.domeTopY]);
    const domeMesh = markNamedPart(makeMesh('silo_dome_roof', makeLatheProfile(domePairs, radSeg), matDome));
    animGroup.add(domeMesh);

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ribPts = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const theta = 0.04 + t * (Math.PI * 0.44);
            const r = Math.cos(theta) * (L.rSiloTop + 0.055 * S) + 0.015 * S;
            const y = L.drumTopY + 0.05 * S + Math.sin(theta) * (L.domeH - 0.05 * S) + 0.015 * S;
            ribPts.push([Math.sin(ang) * r, y, Math.cos(ang) * r]);
        }
        animGroup.add(makeMesh(`silo_dome_rib_${i}`, makeTaperedTube(ribPts, [0.036 * S, 0.028 * S], 10, 6), matIron));
    }

    const cupolaBaseGeo = makeLatheProfile([
        [0, L.domeTopY - 0.08 * S],
        [L.rCupola * 1.15, L.domeTopY - 0.08 * S],
        [L.rCupola, L.domeTopY + 0.08 * S],
        [L.rCupola * 0.92, L.domeTopY + 0.28 * S],
        [0, L.domeTopY + 0.28 * S]
    ], smallSeg);
    animGroup.add(markNamedPart(makeMesh('silo_cupola_base', cupolaBaseGeo, matIron)));

    const cupolaCapGeo = makeLatheProfile([
        [0, L.domeTopY + 0.26 * S],
        [L.rCupola * 1.38, L.domeTopY + 0.26 * S],
        [L.rCupola * 1.32, L.domeTopY + 0.32 * S],
        [0.09 * S, L.cupolaTopY - 0.04 * S],
        [0, L.cupolaTopY]
    ], smallSeg);
    animGroup.add(markNamedPart(makeMesh('silo_cupola_cap', cupolaCapGeo, matDome)));

    const beaconBase = makeMesh('silo_beacon_collar', makeLatheProfile([
        [0, L.cupolaTopY - 0.04 * S], [0.08 * S, L.cupolaTopY - 0.04 * S],
        [0.06 * S, L.cupolaTopY + 0.05 * S], [0, L.cupolaTopY + 0.05 * S]
    ], 10), matBrass);
    const beaconBulb = markNamedPart(makeMesh('silo_beacon_bulb', makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false));
    beaconBulb.position.set(0, L.cupolaTopY + 0.09 * S, 0);
    animGroup.add(beaconBase, beaconBulb);

    // 5. Front Recessed Maintenance Door, Barn Lantern & 512px Emblem Medallion
    const doorH = 1.48 * S;
    const doorW = 0.88 * S;
    const doorY = L.foundTopY + doorH * 0.5 - 0.02 * S;
    const doorFrame = markNamedPart(makeMesh('silo_front_door', makeRecessedPanel(doorW, doorH, 0.30 * S, 0.09 * S, 0.12 * S, 0.018 * S), matWood));
    doorFrame.position.set(0, doorY, L.rSilo + 0.01 * S);
    animGroup.add(doorFrame);

    const doorStep = makeMesh('silo_door_step', makeRoundedBox(1.06 * S, 0.18 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    doorStep.position.set(0, L.plinthH + 0.08 * S, L.rSilo + 0.24 * S);
    animGroup.add(doorStep);

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.5));
    for (const [hi, hyOff] of [[0, 0.36 * S], [1, -0.36 * S]]) {
        const hinge = makeMesh(`silo_door_hinge_${hi}`, hingeGeo, matIron);
        hinge.position.set(-0.22 * S, doorY + hyOff, L.rSilo + 0.07 * S);
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const doorHandle = makeMesh('silo_door_handle', makeRoundedBox(0.06 * S, 0.18 * S, 0.08 * S, 0.015 * S, 1, 2.5), matBrass);
    doorHandle.position.set(0.24 * S, doorY - 0.04 * S, L.rSilo + 0.08 * S);
    animGroup.add(doorHandle);

    const lanternY = doorY + doorH * 0.5 + 0.22 * S;
    const rAtLantern = evalDrumR(lanternY);
    makeStrutBetween('silo_lantern_arm', [0, lanternY + 0.06 * S, rAtLantern - 0.04 * S], [0, lanternY + 0.06 * S, rAtLantern + 0.34 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternShade = makeMesh('silo_lantern_shade', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.11 * S, 0.08 * S], [0.04 * S, 0.12 * S], [0, 0.12 * S]
    ], 12), matIron);
    lanternShade.position.set(0, lanternY - 0.04 * S, rAtLantern + 0.32 * S);
    const lanternBulb = makeMesh('silo_lantern_bulb', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.01 }), matGlow, false);
    lanternBulb.position.set(0, lanternY - 0.07 * S, rAtLantern + 0.32 * S);
    animGroup.add(lanternShade, lanternBulb);

    const emblemY = L.foundTopY + L.drumH * 0.68;
    const rAtEmblem = evalDrumR(emblemY);
    const emblemPlateGeo = makeLatheProfile([
        [0, -0.09 * S], [0.48 * S, -0.09 * S], [0.48 * S, 0.03 * S], [0.45 * S, 0.05 * S], [0, 0.05 * S]
    ], 20);
    emblemPlateGeo.rotateX(Math.PI * 0.5);
    const emblemPlate = markNamedPart(makeMesh('silo_emblem_plate', emblemPlateGeo, matIron));
    emblemPlate.position.set(0, emblemY, rAtEmblem + 0.02 * S);
    animGroup.add(emblemPlate);

    const emblemMat = makeCanvasDecal('mat_silo_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.dome;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.dome;
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
            const sr = k % 2 === 0 ? r * 0.42 : r * 0.18;
            const px = cx + Math.cos(a) * sr;
            const py = cy - r * 0.08 + Math.sin(a) * sr;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#3A414A';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAIN CO-OP', cx, cy + r * 0.52, w * 0.66);
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.12, clipCircle: true });
    mountSurfaceDecal('silo_front_emblem', emblemPlate, emblemMat, [0.84 * S, 0.84 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 6. Rear Mechanical Moisture Vent & Pressure Pipe (Back-3/4 Detailing)
    const rearAng = -Math.PI * 0.86;
    const rearX = Math.sin(rearAng) * (L.rSilo + 0.10 * S);
    const rearZ = Math.cos(rearAng) * (L.rSilo + 0.10 * S);
    const ventBox = markNamedPart(makeMesh('silo_rear_vent_box', makeRecessedPanel(0.58 * S, 0.66 * S, 0.28 * S, 0.07 * S, 0.10 * S, 0.015 * S), matIron));
    ventBox.position.set(rearX, L.foundTopY + 1.05 * S, rearZ);
    ventBox.rotation.y = rearAng;
    animGroup.add(ventBox);

    const pipeR = L.rSiloTop + 0.14 * S;
    makeStrutBetween('silo_rear_vent_pipe', [Math.sin(rearAng) * (L.rSilo + 0.14 * S), L.foundTopY + 1.32 * S, Math.cos(rearAng) * (L.rSilo + 0.14 * S)], [Math.sin(rearAng) * pipeR, L.drumTopY - 0.18 * S, Math.cos(rearAng) * pipeR], 0.065 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('silo_rear_vent_elbow', [Math.sin(rearAng) * pipeR, L.drumTopY - 0.18 * S, Math.cos(rearAng) * pipeR], [Math.sin(rearAng) * (L.rSiloTop - 0.08 * S), L.drumTopY - 0.18 * S, Math.cos(rearAng) * (L.rSiloTop - 0.08 * S)], 0.065 * S, matBrass, { parent: animGroup, embed: 0.04 * S });

    // 7. Hero Asymmetric Accent #1: Caged Service Ladder & Grain Unloading Auger
    if (L.hasAugerAndLadder) {
        const ladAng = Math.PI * 0.74;
        const ladCos = Math.cos(ladAng), ladSin = Math.sin(ladAng);
        const tanX = ladCos, tanZ = -ladSin;
        const ladBotR = L.rSilo + 0.18 * S;
        const ladTopR = L.rSiloTop + 0.18 * S;
        const ladBotY = L.plinthH + 0.04 * S;
        const ladTopY = L.drumTopY + 0.16 * S;
        const halfRail = 0.19 * S;

        for (const [ri, sgn] of [[0, -1], [1, 1]]) {
            const pA = [ladSin * ladBotR + tanX * sgn * halfRail, ladBotY, ladCos * ladBotR + tanZ * sgn * halfRail];
            const pB = [ladSin * ladTopR + tanX * sgn * halfRail, ladTopY, ladCos * ladTopR + tanZ * sgn * halfRail];
            makeStrutBetween(`silo_ladder_rail_${ri}`, pA, pB, 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const rungCount = Math.max(9, Math.round(towerHeight * 2.1));
        for (let r = 0; r < rungCount; r++) {
            const u = (r + 0.5) / rungCount;
            const ry = ladBotY + u * (ladTopY - ladBotY - 0.15 * S);
            const rr = ladBotR + (ladTopR - ladBotR) * u;
            const pL = [ladSin * rr - tanX * halfRail, ry, ladCos * rr - tanZ * halfRail];
            const pR = [ladSin * rr + tanX * halfRail, ry, ladCos * rr + tanZ * halfRail];
            makeStrutBetween(`silo_ladder_rung_${r}`, pL, pR, 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        for (let c = 0; c < 4; c++) {
            const u = 0.34 + (c / 3) * 0.58;
            const cy = ladBotY + u * (ladTopY - ladBotY);
            const cr = ladBotR + (ladTopR - ladBotR) * u;
            const cagePts = [];
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.5 + (k / 8) * Math.PI;
                const localOut = Math.cos(a) * 0.28 * S;
                const localSide = Math.sin(a) * 0.26 * S;
                cagePts.push([
                    ladSin * (cr + localOut) + tanX * localSide,
                    cy,
                    ladCos * (cr + localOut) + tanZ * localSide
                ]);
            }
            animGroup.add(makeMesh(`silo_ladder_cage_${c}`, makeTaperedTube(cagePts, 0.018 * S, 10, 6), matIron));
        }

        const hatchMesh = markNamedPart(makeMesh('silo_roof_hatch', makeRoundedBox(0.56 * S, 0.18 * S, 0.56 * S, 0.04 * S, 2, 2.4), matIron));
        hatchMesh.position.set(ladSin * (L.rSiloTop * 0.62), L.drumTopY + L.domeH * 0.72, ladCos * (L.rSiloTop * 0.62));
        hatchMesh.rotation.y = ladAng;
        hatchMesh.rotateX(0.45);
        animGroup.add(hatchMesh);

        // Grain Intake Hopper & Diagonal Auger Chute (+X, +Z side)
        const hopY = L.plinthH + 0.54 * S;
        const hopperBin = markNamedPart(makeMesh('silo_hopper_bin', makeRoundedBox(0.84 * S, 0.62 * S, 0.84 * S, 0.05 * S, 2, 2.4, 1.24), matDome));
        hopperBin.position.set(L.hopperX, hopY, L.hopperZ);
        animGroup.add(hopperBin);

        const grainMound = makeMesh('silo_grain_mound', makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.05 }), matGrain);
        grainMound.position.set(L.hopperX, hopY + 0.26 * S, L.hopperZ);
        animGroup.add(grainMound);

        for (const [li, dx, dz] of [[0, -0.28 * S, -0.28 * S], [1, 0.28 * S, -0.28 * S], [2, -0.28 * S, 0.28 * S], [3, 0.28 * S, 0.28 * S]]) {
            makeStrutBetween(`silo_hopper_leg_${li}`, [L.hopperX + dx, L.plinthH - 0.02 * S, L.hopperZ + dz], [L.hopperX + dx * 0.85, hopY - 0.20 * S, L.hopperZ + dz * 0.85], 0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        const augerEnd = [L.rSiloTop * 0.72, L.drumTopY + L.domeH * 0.48, L.hopperZ * 0.35];
        const augerStart = [L.hopperX - 0.10 * S, hopY - 0.14 * S, L.hopperZ];
        markNamedPart(makeStrutBetween('silo_auger_tube', augerStart, augerEnd, 0.11 * S, matSteel, { parent: animGroup, embed: 0.08 * S, radialSeg: 12 }));

        const augerMid = [(augerStart[0] + augerEnd[0]) * 0.5, (augerStart[1] + augerEnd[1]) * 0.5, (augerStart[2] + augerEnd[2]) * 0.5];
        const braceWallR = evalDrumR(augerMid[1] - 0.2 * S);
        makeStrutBetween('silo_auger_brace_a', [braceWallR * 0.92, augerMid[1] - 0.28 * S, augerMid[2] - 0.18 * S], augerMid, 0.035 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('silo_auger_brace_b', [braceWallR * 0.92, augerMid[1] - 0.28 * S, augerMid[2] + 0.18 * S], augerMid, 0.035 * S, matIron, { parent: animGroup, embed: 0.04 * S });

        const motorBox = makeMesh('silo_auger_motor', makeRoundedBox(0.32 * S, 0.26 * S, 0.26 * S, 0.04 * S, 1, 2.4), matBrass);
        motorBox.position.set(L.hopperX + 0.24 * S, hopY - 0.26 * S, L.hopperZ - 0.26 * S);
        animGroup.add(motorBox);
    }

    // 8. Hero Asymmetric Accent #2: Attached Timber Feed-House Shed (-X side)
    if (L.hasSideShed) {
        const shedBaseY = L.plinthH - 0.02 * S;
        const shedWalls = markNamedPart(makeMesh('silo_feed_shed', makeRoundedBox(L.shedW, L.shedH, L.shedD, 0.05 * S, 2, 2.45, 0.94), matWood));
        shedWalls.position.set(L.shedX, shedBaseY + L.shedH * 0.5, L.shedZ);
        animGroup.add(shedWalls);

        const shedRoofY = shedBaseY + L.shedH - 0.05 * S;
        const shedRoof = markNamedPart(makeMesh('silo_shed_roof', makeFlaredRoof(L.shedRoofW, L.shedPitchH, L.shedRoofD, 0.12 * S, 0.07 * S, { ridgeAxis: 'x' }), matDome));
        shedRoof.position.set(L.shedX, shedRoofY, L.shedZ);
        animGroup.add(shedRoof);

        const shedRidge = makeMesh('silo_shed_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.shedRoofW + 0.08 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5)), matIron);
        shedRidge.position.set(L.shedX, shedRoofY + L.shedPitchH + 0.04 * S, L.shedZ);
        animGroup.add(shedRidge);

        const gHalfD = L.shedD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.shedW * 0.46, gz, L.shedRoofW, L.shedPitchH, L.shedRoofD, 0.07 * S, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
        const shedGable = makeMesh('silo_shed_gable', gableGeo, matWood);
        shedGable.position.set(L.shedX - L.shedW * 0.44, shedRoofY, L.shedZ);
        animGroup.add(shedGable);

        const shedDoor = makeMesh('silo_shed_door', makeRecessedPanel(0.76 * S, 1.32 * S, 0.18 * S, 0.07 * S, 0.09 * S, 0.015 * S), matIron);
        shedDoor.position.set(L.shedX - 0.10 * S, shedBaseY + 0.68 * S, L.shedZ + L.shedD * 0.5 + 0.02 * S);
        animGroup.add(shedDoor);

        const winFrame = makeMesh('silo_shed_win_frame', makeRecessedPanel(0.58 * S, 0.58 * S, 0.16 * S, 0.06 * S, 0.08 * S, 0.014 * S), matIron);
        winFrame.position.set(L.shedX - L.shedW * 0.49 - 0.02 * S, shedBaseY + 1.08 * S, L.shedZ);
        winFrame.rotation.y = -Math.PI * 0.5;
        const winGlass = makeMesh('silo_shed_win_glass', makeRoundedBox(0.42 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        winGlass.position.set(L.shedX - L.shedW * 0.49 - 0.04 * S, shedBaseY + 1.08 * S, L.shedZ);
        winGlass.rotation.y = -Math.PI * 0.5;
        animGroup.add(winFrame, winGlass);

        // Hay Bales & Grain Barrel strictly inside plinth footprint
        const baleGeo = makeRoundedBox(0.68 * S, 0.40 * S, 0.44 * S, 0.06 * S, 2, 2.3);
        const bale1 = markNamedPart(makeMesh('silo_hay_bale_0', baleGeo, matGrain));
        bale1.position.set(L.shedX - 0.18 * S, L.plinthH + 0.19 * S, L.shedZ + 1.28 * S);
        bale1.rotation.y = 0.14;
        const bale2 = makeMesh('silo_hay_bale_1', baleGeo, matGrain);
        bale2.position.set(L.shedX - 0.12 * S, L.plinthH + 0.56 * S, L.shedZ + 1.26 * S);
        bale2.rotation.y = -0.22;
        animGroup.add(bale1, bale2);
        baleGeo.dispose();

        const barrelGeo = makeLatheProfile([
            [0, 0], [0.21 * S, 0], [0.25 * S, 0.28 * S], [0.21 * S, 0.56 * S], [0, 0.56 * S]
        ], 14);
        const barrel = makeMesh('silo_grain_barrel', barrelGeo, matWood);
        barrel.position.set(L.shedX + 0.64 * S, L.plinthH - 0.01 * S, L.shedZ + 1.32 * S);
        animGroup.add(barrel);
    }

    // 9. Plinth Corner Grass Shrubs (Always Present, Clamped Inside Plinth)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1 });
    const bushSpots = [
        [L.rSilo * 0.92, L.rSilo * 0.96],
        [-L.rSilo * 0.90, -L.rSilo * 0.95],
        [L.rSilo * 0.88, -L.rSilo * 0.96]
    ];
    for (let i = 0; i < bushSpots.length; i++) {
        const bush = makeMesh(`silo_shrub_${i}`, bushGeo, matGrass);
        bush.position.set(bushSpots[i][0], L.plinthH + 0.14 * S, bushSpots[i][1]);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rSilo + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.cupolaTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, emblemY, rAtEmblem + 0.10 * S], [0, 0, 0], { accepts: ['prop_small'] });
    if (L.hasAugerAndLadder) {
        addSocket('vfx_exhaust', animGroup, [L.hopperX, L.plinthH + 0.90 * S, L.hopperZ], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });
    }

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([drumMesh, domeMesh], { name: 'col_silo_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}