// Asset: cylindrical_grain_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted corrugated vinyl_chibi grain silo with ribbed dome, cupola, aeration blower, caged ladder & unloading auger.

export const meta = {
    id: 'cylindrical_grain_silo',
    name: 'Cylindrical Grain Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'silo', 'grain', 'farm', 'agriculture', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_red', options: ['galvanized_red', 'weathered_zinc', 'sunlit_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloRadius: { type: 'number', group: 'proportion', default: 1.4, min: 1.15, max: 1.65, step: 0.1 },
        siloTiers: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasAugerAndLadder: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Galvanized Barn Silo', values: { colorway: 'galvanized_red', accentColor: '', siloRadius: 1.4, siloTiers: 4, hasAugerAndLadder: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Storage Bin', values: { colorway: 'weathered_zinc', accentColor: '', siloRadius: 1.15, siloTiers: 3, hasAugerAndLadder: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Tower', values: { colorway: 'sunlit_terracotta', accentColor: '', siloRadius: 1.65, siloTiers: 5, hasAugerAndLadder: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Silo', values: { colorway: 'galvanized_red', accentColor: '#FF9E2C', siloRadius: 1.45, siloTiers: 4, hasAugerAndLadder: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Squat Grain Bin', values: { colorway: 'weathered_zinc', accentColor: '#42C8FF', siloRadius: 1.55, siloTiers: 3, hasAugerAndLadder: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['red_timber_barn', 'farm_tractor_loader', 'wooden_windmill_tower', 'hay_bale_wagon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_red', 'weathered_zinc', 'sunlit_terracotta'], 'galvanized_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloRadius = clamp(options.siloRadius, 1.15, 1.65, 1.4);
    const siloTiers = clampInt(options.siloTiers, 3, 5, 4);
    const hasAugerAndLadder = options.hasAugerAndLadder !== undefined ? Boolean(options.hasAugerAndLadder) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, siloRadius, siloTiers, hasAugerAndLadder, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_red: {
            steel: '#B8C4D0', roof: '#B83A3E', trim: '#8E282C', stone: '#868C94',
            iron: '#3A414A', wood: '#8F6138', sack: '#D9BF8E', grass: '#56A846', glow: '#FF9E2C'
        },
        weathered_zinc: {
            steel: '#9BA7B4', roof: '#3B6278', trim: '#2B495B', stone: '#7A818B',
            iron: '#343B44', wood: '#785232', sack: '#D2B98A', grass: '#4D9646', glow: '#FFBE42'
        },
        sunlit_terracotta: {
            steel: '#D8D1C4', roof: '#B85B39', trim: '#8C4126', stone: '#A39581',
            iron: '#423D3A', wood: '#8E5B32', sack: '#DEC698', grass: '#64A646', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 1.02 * S;
    const drumH = siloTiers * tierH;
    const rDrumBot = siloRadius * S;
    const rDrumTop = rDrumBot * 0.96;
    const plinthH = 0.24 * S;
    const foundH = 0.26 * S;
    const rPlinth = rDrumBot + 0.86 * S;
    const rFound = rDrumBot + 0.14 * S;
    const drumBaseY = plinthH + foundH - 0.03 * S;
    const roofBaseY = drumBaseY + drumH - 0.04 * S;
    const domeH = rDrumTop * 0.86;
    const cupolaH = 0.44 * S;
    const rCupola = rDrumTop * 0.25;

    const L = strictLayout({
        S, tierH, drumH, rDrumBot, rDrumTop, plinthH, foundH, rPlinth, rFound,
        drumBaseY, roofBaseY, domeH, cupolaH, rCupola,
        rEave: rDrumTop + 0.18 * S,
        cupolaBaseY: roofBaseY + domeH - 0.06 * S,
        beaconY: roofBaseY + domeH + cupolaH + 0.16 * S,
        doorW: 0.92 * S, doorH: 1.56 * S, doorD: 0.24 * S,
        siloTiers,
        hasAugerAndLadder: hasAugerAndLadder ? 1 : 0
    });

    const evalDrumR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.drumBaseY) / L.drumH));
        return L.rDrumBot + (L.rDrumTop - L.rDrumBot) * t;
    };

    const matSteel = makeMat('mat_silo_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_silo_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_silo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.16, hdrMetalness: 0.30
    });
    const matStone = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matIron = makeMat('mat_silo_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_silo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matSack = makeMat('mat_silo_sack', 'cloth_accent', {
        color: pal.sack, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGrass = makeMat('mat_silo_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_roof) matByName.mat_silo_roof.color.set(p.roof);
        if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.stone);
        if (matByName.mat_silo_wood) matByName.mat_silo_wood.color.set(p.wood);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.20);
            setNightEmissive(matByName.mat_silo_glow, g, 1.55);
        }
    });

    const latheSeg = lodSeg(24, 16);

    // 1. Stepped circular diorama plinth + raised concrete foundation ring
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth - 0.07 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('silo_plinth', makeLatheProfile(plinthPts, latheSeg), matStone));
    animGroup.add(plinth);

    const foundPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rFound + 0.05 * S, L.plinthH - 0.02 * S],
        [L.rFound + 0.05 * S, L.plinthH + L.foundH * 0.65],
        [L.rFound - 0.04 * S, L.plinthH + L.foundH],
        [0, L.plinthH + L.foundH]
    ];
    const foundation = markNamedPart(makeMesh('silo_foundation_ring', makeLatheProfile(foundPts, latheSeg), matStone));
    animGroup.add(foundation);

    // 2. Corrugated cylindrical grain drum (watertight lathe with horizontal ribs)
    const drumPts = [[0, L.drumBaseY], [L.rDrumBot, L.drumBaseY]];
    const corrugSteps = L.siloTiers * 4;
    for (let i = 1; i <= corrugSteps; i++) {
        const t = i / corrugSteps;
        const y = L.drumBaseY + t * L.drumH;
        const rBase = L.rDrumBot + (L.rDrumTop - L.rDrumBot) * t;
        const wave = (i < corrugSteps) ? Math.sin(i * Math.PI) * 0.026 * S : 0;
        const rib = (i % 2 === 1 && i < corrugSteps) ? 0.024 * S : -0.008 * S;
        drumPts.push([rBase + wave + rib, y]);
    }
    drumPts.push([L.rDrumTop, L.drumBaseY + L.drumH], [0, L.drumBaseY + L.drumH]);
    const drumMesh = markNamedPart(makeMesh('silo_drum_body', makeLatheProfile(drumPts, latheSeg), matSteel));
    animGroup.add(drumMesh);

    // 3. Structural horizontal tension hoops + front/back turnbuckle lugs
    const hoopBandGeo = (rHoop) => makeLatheProfile([
        [0, -0.045 * S], [rHoop + 0.042 * S, -0.045 * S],
        [rHoop + 0.058 * S, -0.022 * S], [rHoop + 0.058 * S, 0.022 * S],
        [rHoop + 0.042 * S, 0.045 * S], [0, 0.045 * S]
    ], latheSeg);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.14 * S, 0.02 * S, 1, 2.5));
    for (let t = 0; t <= L.siloTiers; t++) {
        const yHoop = L.drumBaseY + (t === 0 ? 0.10 * S : t === L.siloTiers ? L.drumH - 0.10 * S : t * L.tierH);
        const rHere = evalDrumR(yHoop);
        const hGeo = hoopBandGeo(rHere);
        const isAccentBand = (t === L.siloTiers || t === L.siloTiers - 1);
        const hoop = makeMesh(`silo_hoop_${t + 1}`, hGeo, isAccentBand ? matTrim : matIron);
        hoop.position.y = yHoop;
        animGroup.add(hoop);
        hGeo.dispose();

        if (t > 0 && t < L.siloTiers) {
            for (const [li, azDeg] of [[1, -38], [2, 142]]) {
                const rad = (azDeg * Math.PI) / 180;
                const lug = makeMesh(`silo_hoop_lug_${t}_${li}`, lugGeo, matBrass);
                lug.position.set(Math.sin(rad) * (rHere + 0.04 * S), yHoop, Math.cos(rad) * (rHere + 0.04 * S));
                lug.rotation.y = rad;
                animGroup.add(lug);
            }
        }
    }
    lugGeo.dispose();

    // 4. Vertical exterior stiffener columns around drum (clear of front door & ladder)
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.drumH - 0.14 * S, 0.12 * S, 0.025 * S, 1, 2.5));
    const colAngles = [-145, -90, -32, 105, 152];
    const wallSlope = Math.atan2(L.rDrumBot - L.rDrumTop, L.drumH);
    for (const [ci, deg] of colAngles.entries()) {
        const rad = (deg * Math.PI) / 180;
        const rMid = (L.rDrumBot + L.rDrumTop) * 0.5;
        const col = makeMesh(`silo_stiffener_${ci + 1}`, colGeo, matIron);
        col.position.set(Math.sin(rad) * (rMid + 0.015 * S), L.drumBaseY + L.drumH * 0.5, Math.cos(rad) * (rMid + 0.015 * S));
        col.rotation.set(0, rad, 0);
        col.rotateX(-wallSlope);
        animGroup.add(col);
    }
    colGeo.dispose();

    // 5. Ribbed conical-domed roof + overhanging eave drip ring
    const domePts = [
        [0, 0],
        [L.rEave, 0],
        [L.rEave + 0.03 * S, 0.055 * S],
        [L.rEave - 0.05 * S, 0.11 * S]
    ];
    for (let k = 1; k <= 8; k++) {
        const u = k / 8;
        const ang = u * Math.PI * 0.5;
        const rx = L.rCupola * 0.85 + (L.rEave - 0.05 * S - L.rCupola * 0.85) * Math.cos(ang);
        const ry = 0.11 * S + (L.domeH - 0.11 * S) * Math.pow(Math.sin(ang), 0.92);
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH]);
    const roofDome = markNamedPart(makeMesh('silo_roof_dome', makeLatheProfile(domePts, latheSeg), matRoof));
    roofDome.position.y = L.roofBaseY;
    animGroup.add(roofDome);

    // 8 radial standing-seam roof ribs for top-down silhouette definition
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
        const rad = (i / ribCount) * Math.PI * 2 + Math.PI / 8;
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const ang = u * Math.PI * 0.48;
            const rx = L.rCupola * 0.92 + (L.rEave - 0.03 * S - L.rCupola * 0.92) * Math.cos(ang);
            const ry = L.roofBaseY + 0.10 * S + (L.domeH - 0.10 * S) * Math.pow(Math.sin(ang), 0.92) + 0.025 * S;
            ribPts.push([Math.sin(rad) * rx, ry, Math.cos(rad) * rx]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.042 * S, 0.032 * S], lodSeg(10, 6), lodSeg(6, 5));
        animGroup.add(makeMesh(`silo_roof_rib_${i + 1}`, ribGeo, matTrim));
    }

    // 6. Roof cupola ventilator drum, mushroom cap & aviation beacon
    const cupolaPts = [
        [0, 0],
        [L.rCupola + 0.06 * S, 0],
        [L.rCupola + 0.06 * S, 0.08 * S],
        [L.rCupola, 0.10 * S],
        [L.rCupola, L.cupolaH],
        [0, L.cupolaH]
    ];
    const cupola = markNamedPart(makeMesh('silo_roof_cupola', makeLatheProfile(cupolaPts, lodSeg(18, 12)), matSteel));
    cupola.position.y = L.cupolaBaseY;
    animGroup.add(cupola);

    const ventRingPts = [
        [0, 0],
        [L.rCupola + 0.035 * S, 0],
        [L.rCupola + 0.035 * S, 0.14 * S],
        [0, 0.14 * S]
    ];
    const ventRing = makeMesh('silo_cupola_louver_band', makeLatheProfile(ventRingPts, lodSeg(16, 12)), matIron);
    ventRing.position.y = L.cupolaBaseY + L.cupolaH * 0.42;
    animGroup.add(ventRing);

    const capPts = [
        [0, 0],
        [L.rCupola + 0.16 * S, 0],
        [L.rCupola + 0.14 * S, 0.06 * S],
        [L.rCupola * 0.65, 0.17 * S],
        [0.08 * S, 0.21 * S],
        [0, 0.22 * S]
    ];
    const cupolaCap = markNamedPart(makeMesh('silo_cupola_cap', makeLatheProfile(capPts, lodSeg(18, 12)), matRoof));
    cupolaCap.position.y = L.cupolaBaseY + L.cupolaH - 0.02 * S;
    animGroup.add(cupolaCap);

    const beaconBase = makeMesh('silo_beacon_collar', makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.085 * S, 0.07 * S], [0, 0.07 * S]
    ], 12), matIron);
    beaconBase.position.y = L.cupolaBaseY + L.cupolaH + 0.16 * S;
    animGroup.add(beaconBase);

    const beaconLens = markNamedPart(makeMesh('silo_roof_beacon', makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.076 * S, 0.09 * S], [0.045 * S, 0.14 * S], [0, 0.15 * S]
    ], 12), matGlow, false));
    beaconLens.position.y = L.cupolaBaseY + L.cupolaH + 0.21 * S;
    animGroup.add(beaconLens);

    // 7. Front recessed maintenance door + concrete step + storm hood + gooseneck barn lantern
    const doorBotY = L.plinthH + L.foundH - 0.02 * S;
    const rWallAtDoorBot = evalDrumR(doorBotY);
    const doorZ = rWallAtDoorBot + L.doorD * 0.5 - 0.04 * S;

    const doorFrame = markNamedPart(makeMesh('silo_front_door_frame', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.09 * S, 0.14 * S, 0.02 * S), matIron));
    doorFrame.position.set(0, doorBotY + L.doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('silo_front_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.20 * S, L.doorH - 0.20 * S, 0.08 * S, 0.02 * S, 1, 2.5)), matRoof);
    doorPanel.position.set(0, doorBotY + L.doorH * 0.5, doorZ - 0.015 * S);
    animGroup.add(doorPanel);

    const doorHandle = makeMesh('silo_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.24 * S, 0.08 * S, 0.015 * S, 1, 2.5)), matBrass);
    doorHandle.position.set(L.doorW * 0.28, doorBotY + L.doorH * 0.5, doorZ + 0.055 * S);
    animGroup.add(doorHandle);

    const hingeGeo = makeRoundedBox(0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [hi, dy] of [[1, 0.36], [2, -0.36]]) {
        const h = makeMesh(`silo_door_hinge_${hi}`, hingeGeo, matIron);
        h.position.set(-L.doorW * 0.36, doorBotY + L.doorH * 0.5 + dy * S, doorZ + 0.045 * S);
        animGroup.add(h);
    }
    hingeGeo.dispose();

    const stepZ = Math.min(doorZ + 0.26 * S, L.rPlinth - 0.32 * S);
    const doorStep = makeMesh('silo_door_step', makeRoundedBox(L.doorW + 0.18 * S, L.foundH * 0.62, 0.42 * S, 0.035 * S, 2, 2.5), matStone);
    doorStep.position.set(0, L.plinthH + L.foundH * 0.31 - 0.01 * S, stepZ);
    animGroup.add(doorStep);

    const hoodY = doorBotY + L.doorH + 0.12 * S;
    const doorHood = makeMesh('silo_door_hood', makeRoundedBox(L.doorW + 0.34 * S, 0.10 * S, 0.58 * S, 0.03 * S, 2, 2.4), matTrim);
    doorHood.position.set(0, hoodY, doorZ + 0.18 * S);
    doorHood.rotation.x = 0.24;
    animGroup.add(doorHood);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`silo_hood_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (L.doorW * 0.48), hoodY - 0.34 * S, rWallAtDoorBot - 0.06 * S],
            [sgn * (L.doorW * 0.48), hoodY - 0.02 * S, doorZ + 0.38 * S],
            0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    }

    // Gooseneck barn lantern above storm hood
    const lanternBaseY = hoodY + 0.28 * S;
    const rWallAtLantern = evalDrumR(lanternBaseY);
    const lanternArmPts = [
        [0, lanternBaseY, rWallAtLantern - 0.06 * S],
        [0, lanternBaseY + 0.16 * S, rWallAtLantern + 0.20 * S],
        [0, lanternBaseY + 0.12 * S, rWallAtLantern + 0.44 * S],
        [0, lanternBaseY - 0.02 * S, rWallAtLantern + 0.48 * S]
    ];
    animGroup.add(makeMesh('silo_lantern_arm', makeTaperedTube(lanternArmPts, 0.024 * S, 10, 6), matIron));

    const lanternShade = markNamedPart(makeMesh('silo_lantern_shade', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.04 * S], [0.06 * S, 0.10 * S], [0, 0.11 * S]
    ], 14), matIron));
    lanternShade.position.set(0, lanternBaseY - 0.08 * S, rWallAtLantern + 0.48 * S);
    animGroup.add(lanternShade);

    const lanternBulb = markNamedPart(makeMesh('silo_lantern_bulb', makeLatheProfile([
        [0, 0], [0.055 * S, 0.02 * S], [0.065 * S, 0.08 * S], [0.04 * S, 0.12 * S], [0, 0.13 * S]
    ], 10), matGlow, false));
    lanternBulb.position.set(0, lanternBaseY - 0.16 * S, rWallAtLantern + 0.48 * S);
    animGroup.add(lanternBulb);

    // 8. Side grain-level sight-glass gauge (-X face)
    const gaugeY = L.drumBaseY + L.drumH * 0.54;
    const rWallAtGauge = evalDrumR(gaugeY);
    const gaugeH = Math.min(1.65 * S, L.drumH * 0.46);
    const gaugeFrame = markNamedPart(makeMesh('silo_level_gauge_frame', makeRecessedPanel(0.18 * S, gaugeH, 0.34 * S, 0.045 * S, 0.08 * S, 0.015 * S, { upAxis: '-x' }), matIron));
    gaugeFrame.position.set(-(rWallAtGauge + 0.05 * S), gaugeY, 0);
    animGroup.add(gaugeFrame);

    const gaugeCore = makeMesh('silo_level_gauge_glow', makeRoundedBox(0.06 * S, gaugeH * 0.72, 0.18 * S, 0.015 * S, 1, 2.5), matGlow, false);
    gaugeCore.position.set(-(rWallAtGauge + 0.06 * S), gaugeY - gaugeH * 0.06, 0);
    animGroup.add(gaugeCore);

    // 9. Rear (-Z) aeration fan blower & motor housing for rich back-3/4 silhouette
    const blowerZ = -(L.rDrumBot + 0.36 * S);
    const blowerY = L.plinthH + 0.36 * S;
    const blowerMount = makeMesh('silo_aeration_base', makeRoundedBox(0.62 * S, 0.24 * S, 0.56 * S, 0.03 * S, 2, 2.5), matStone);
    blowerMount.position.set(-0.22 * S, L.plinthH + 0.12 * S - 0.01 * S, blowerZ);
    animGroup.add(blowerMount);

    const blowerDrum = markNamedPart(makeMesh('silo_aeration_blower', makeLatheProfile([
        [0, -0.18 * S], [0.26 * S, -0.18 * S], [0.28 * S, -0.14 * S],
        [0.28 * S, 0.14 * S], [0.26 * S, 0.18 * S], [0, 0.18 * S]
    ], 16), matTrim));
    blowerDrum.rotation.z = Math.PI * 0.5;
    blowerDrum.position.set(-0.22 * S, blowerY + 0.16 * S, blowerZ);
    animGroup.add(blowerDrum);

    const blowerMotor = makeMesh('silo_aeration_motor', makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 2, 2.4), matIron);
    blowerMotor.position.set(0.16 * S, blowerY + 0.12 * S, blowerZ);
    animGroup.add(blowerMotor);

    makeStrutBetween('silo_aeration_duct',
        [-0.22 * S, blowerY + 0.16 * S, blowerZ + 0.10 * S],
        [-0.22 * S, blowerY + 0.24 * S, -(L.rDrumBot - 0.12 * S)],
        [0.14 * S, 0.16 * S], matIron, { parent: animGroup, embed: 0.04 * S });

    // 10. 512px Painted Farm Co-op Medallion (Front) & Rear Stencil Plaque
    const emblemMat = makeCanvasDecal('mat_silo_coop_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx2d.fillStyle = pal.roof;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F5E8CE';
        ctx2d.lineWidth = w * 0.042;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized golden wheat stalks
        ctx2d.strokeStyle = '#F0C050';
        ctx2d.fillStyle = '#F0C050';
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy + rad * 0.48);
        ctx2d.lineTo(cx, cy - rad * 0.42);
        ctx2d.stroke();
        for (let k = -2; k <= 2; k++) {
            const ky = cy + k * rad * 0.15 - rad * 0.04;
            for (const sgn of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(cx + sgn * rad * 0.16, ky, rad * 0.11, rad * 0.055, sgn * -0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAIN CO-OP', cx, cy + rad * 0.62, w * 0.64);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.12 });

    const emblemSize = Math.min(0.96 * S, L.rDrumTop * 0.68);
    const emblemTargetY = L.drumBaseY + L.drumH * 0.72;
    const drumCenterY = L.drumBaseY + L.drumH * 0.5;
    mountSurfaceDecal('silo_front_emblem', drumMesh, emblemMat, [emblemSize, emblemSize], {
        face: '+z', shape: 'circle', offsetUV: [0, emblemTargetY - drumCenterY],
        surfaceOffset: 0.028 * S, conformToSurface: 'auto', parent: animGroup
    });

    const rearBadgeMat = makeCanvasDecal('mat_silo_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#2F3640';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('04', cx, cy - rad * 0.06, w * 0.56);
        ctx2d.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
        ctx2d.fillText('SILO UNIT', cx, cy + rad * 0.36, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.14 });

    mountSurfaceDecal('silo_rear_stencil', drumMesh, rearBadgeMat, [0.68 * S, 0.68 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, (L.drumBaseY + L.drumH * 0.62) - drumCenterY],
        surfaceOffset: 0.028 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 11. Hero Asymmetry: Side Grain Auger / Gravity Chute, Caged Safety Ladder & Grain Sack Pallet
    if (hasAugerAndLadder) {
        // A. Side Grain Unloading Auger & Gravity Fill Pipe (+X side)
        const hopperY = L.plinthH + L.foundH + 0.42 * S;
        const hopperX = L.rDrumBot + 0.16 * S;
        const hopperBox = markNamedPart(makeMesh('silo_auger_hopper', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.58 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matTrim));
        hopperBox.position.set(hopperX, hopperY, 0.08 * S);
        animGroup.add(hopperBox);

        const dischargeTopY = L.drumBaseY + L.drumH * 0.56;
        const dischargeX = L.rDrumBot + 0.72 * S;
        makeStrutBetween('silo_auger_tube',
            [hopperX - 0.06 * S, hopperY - 0.08 * S, 0.08 * S],
            [dischargeX, dischargeTopY, 0.08 * S],
            [0.11 * S, 0.10 * S], matSteel, { parent: animGroup, embed: 0.04 * S });

        const spoutPts = [
            [dischargeX - 0.03 * S, dischargeTopY + 0.02 * S, 0.08 * S],
            [dischargeX + 0.12 * S, dischargeTopY - 0.12 * S, 0.08 * S],
            [dischargeX + 0.16 * S, dischargeTopY - 0.46 * S, 0.08 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('silo_discharge_spout', makeTaperedTube(spoutPts, [0.115 * S, 0.095 * S, 0.085 * S], 10, 10), matIron)));

        // Brace auger tube back to silo drum wall
        const braceY = dischargeTopY - 0.12 * S;
        makeStrutBetween('silo_auger_brace',
            [evalDrumR(braceY) - 0.08 * S, braceY, 0.08 * S],
            [dischargeX - 0.06 * S, braceY, 0.08 * S],
            0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        // Top cupola fill pipe descending down the +X/+Z flank into the roof
        const fillPipePts = [
            [L.rCupola * 0.75, L.cupolaBaseY + L.cupolaH * 0.55, -0.04 * S],
            [L.rEave + 0.08 * S, L.roofBaseY + 0.24 * S, -0.18 * S],
            [L.rDrumTop + 0.22 * S, L.roofBaseY - 0.28 * S, -0.22 * S],
            [hopperX + 0.04 * S, hopperY + 0.18 * S, -0.06 * S]
        ];
        animGroup.add(markNamedPart(makeMesh('silo_fill_pipe', makeTaperedTube(fillPipePts, 0.072 * S, 16, 8), matSteel)));

        // B. Caged Vertical Steel Inspection Ladder (azimuth +48 deg front-left)
        const ladRad = (48 * Math.PI) / 180;
        const ladSin = Math.sin(ladRad), ladCos = Math.cos(ladRad);
        const tanX = ladCos, tanZ = -ladSin;
        const ladBotY = L.plinthH + 0.06 * S;
        const ladTopY = L.roofBaseY + 0.34 * S;
        const ladHalfW = 0.19 * S;
        const rLadBot = L.rDrumBot + 0.17 * S;
        const rLadTop = L.rDrumTop + 0.22 * S;

        for (const sgn of [-1, 1]) {
            const pA = [ladSin * rLadBot + tanX * sgn * ladHalfW, ladBotY, ladCos * rLadBot + tanZ * sgn * ladHalfW];
            const pB = [ladSin * rLadTop + tanX * sgn * ladHalfW, ladTopY, ladCos * rLadTop + tanZ * sgn * ladHalfW];
            makeStrutBetween(`silo_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, pA, pB, 0.026 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const rungCount = L.siloTiers * 3 + 1;
        for (let r = 0; r < rungCount; r++) {
            const u = (r + 0.5) / rungCount;
            const yR = ladBotY + u * (ladTopY - 0.22 * S - ladBotY);
            const rHere = rLadBot + (rLadTop - rLadBot) * u;
            const pL = [ladSin * rHere + tanX * ladHalfW, yR, ladCos * rHere + tanZ * ladHalfW];
            const pR = [ladSin * rHere - tanX * ladHalfW, yR, ladCos * rHere - tanZ * ladHalfW];
            makeStrutBetween(`silo_ladder_rung_${r + 1}`, pL, pR, 0.017 * S, matIron, { parent: animGroup, embed: 0.01 * S });
        }

        // Ladder wall standoffs + 3 safety cage hoops on upper half
        for (const [si, u] of [[1, 0.22], [2, 0.55], [3, 0.86]]) {
            const yS = ladBotY + u * (ladTopY - 0.35 * S - ladBotY);
            const rOut = rLadBot + (rLadTop - rLadBot) * u;
            const rIn = evalDrumR(yS) - 0.06 * S;
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`silo_ladder_stay_${si}_${sgn > 0 ? 'l' : 'r'}`,
                    [ladSin * rIn + tanX * sgn * ladHalfW, yS, ladCos * rIn + tanZ * sgn * ladHalfW],
                    [ladSin * rOut + tanX * sgn * ladHalfW, yS, ladCos * rOut + tanZ * sgn * ladHalfW],
                    0.02 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
            if (si >= 2) {
                const hoopPts = [];
                const rCage = 0.27 * S;
                for (let k = 0; k <= 8; k++) {
                    const a = -Math.PI * 0.55 + (k / 8) * Math.PI * 1.1;
                    const outDist = rOut + Math.cos(a) * rCage;
                    const sideDist = Math.sin(a) * rCage;
                    hoopPts.push([ladSin * outDist + tanX * sideDist, yS, ladCos * outDist + tanZ * sideDist]);
                }
                animGroup.add(makeMesh(`silo_ladder_cage_${si}`, makeTaperedTube(hoopPts, 0.018 * S, 10, 6), matIron));
            }
        }

        // C. Wooden grain-sack pallet clamped inside front-right plinth apron (-X / +Z)
        const palRad = (-46 * Math.PI) / 180;
        const palDist = L.rDrumBot + 0.44 * S;
        const palX = Math.sin(palRad) * palDist;
        const palZ = Math.cos(palRad) * palDist;
        const pallet = markNamedPart(makeMesh('silo_grain_pallet', makeRoundedBox(0.68 * S, 0.10 * S, 0.56 * S, 0.02 * S, 1, 2.5), matWood));
        pallet.position.set(palX, L.plinthH + 0.05 * S - 0.01 * S, palZ);
        pallet.rotation.y = palRad;
        animGroup.add(pallet);

        const sackGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, seed: 17 });
        const sackOffsets = [
            [-0.14 * S, 0.16 * S, 0.04 * S, 0.12],
            [0.14 * S, 0.16 * S, -0.03 * S, -0.18],
            [0.0 * S, 0.34 * S, 0.01 * S, 0.32]
        ];
        for (const [ki, [ox, oy, oz, rOff]] of sackOffsets.entries()) {
            const sack = makeMesh(`silo_grain_sack_${ki + 1}`, sackGeo, matSack);
            const rx = ox * Math.cos(palRad) + oz * Math.sin(palRad);
            const rz = -ox * Math.sin(palRad) + oz * Math.cos(palRad);
            sack.position.set(palX + rx, L.plinthH + oy, palZ + rz);
            sack.rotation.y = palRad + rOff;
            animGroup.add(sack);
        }
        sackGeo.dispose();
    }

    // 12. Plinth-clamped grass/clover tufts for miniature diorama charm
    const tuftGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.1, seed: 31 });
    for (const [ti, deg] of [[1, -112], [2, 118]]) {
        const rad = (deg * Math.PI) / 180;
        const dist = L.rPlinth - 0.30 * S;
        const tuft = makeMesh(`silo_plinth_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(Math.sin(rad) * dist, L.plinthH + 0.08 * S, Math.cos(rad) * dist);
        tuft.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 13. Standard Building Sockets (Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, stepZ + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.beaconY + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.rDrumBot + 0.18 * S, L.drumBaseY + L.drumH * 0.35, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });

    // 14. Analytical Colliders (1-6 primitives, layer: architecture)
    addCollider({
        name: 'col_silo_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.rPlinth * 0.92, L.plinthH * 0.5, L.rPlinth * 0.92],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_silo_cylinder',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.drumBaseY + (L.drumH + L.domeH) * 0.5, 0],
        radius: L.rDrumBot + 0.08 * S,
        height: L.drumH + L.domeH + L.cupolaH,
        axis: 'y',
        layer: 'architecture'
    });
    if (hasAugerAndLadder) {
        addCollider({
            name: 'col_silo_auger',
            type: 'box',
            parentNode: animGroup,
            center: [L.rDrumBot + 0.45 * S, L.drumBaseY + L.drumH * 0.28, 0.08 * S],
            halfExtents: [0.42 * S, L.drumH * 0.32, 0.32 * S],
            layer: 'architecture'
        });
    }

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