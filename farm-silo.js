// Asset: farm_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama Grain Silo with Chute, Auger Blower & Lantern Glow

export const meta = {
    id: 'farm_silo',
    name: 'Farm Grain Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['farm', 'silo', 'grain', 'barn', 'building', 'tower', 'agriculture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_barn_red', options: ['classic_barn_red', 'galvanized_steel', 'harvest_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloTiers: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        roofStyle: { type: 'select', group: 'structure', default: 'ribbed_dome', options: ['ribbed_dome', 'conical_cap'] },
        hasAugerAndChute: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Barn Silo',
            values: { colorway: 'classic_barn_red', accentColor: '', siloTiers: 4, roofStyle: 'ribbed_dome', hasAugerAndChute: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Homestead Silo',
            values: { colorway: 'harvest_cream', accentColor: '', siloTiers: 3, roofStyle: 'conical_cap', hasAugerAndChute: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Galvanized Tower',
            values: { colorway: 'galvanized_steel', accentColor: '', siloTiers: 5, roofStyle: 'ribbed_dome', hasAugerAndChute: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Harvest Silo',
            values: { colorway: 'classic_barn_red', accentColor: '#FF9E2C', siloTiers: 4, roofStyle: 'conical_cap', hasAugerAndChute: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Steel Reserve Silo',
            values: { colorway: 'galvanized_steel', accentColor: '#FFB84D', siloTiers: 4, roofStyle: 'ribbed_dome', hasAugerAndChute: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['red_timber_barn', 'farm_windmill_pump', 'wooden_grain_wagon', 'golden_hay_stack_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_barn_red', 'galvanized_steel', 'harvest_cream'], 'classic_barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloTiers = clampInt(options.siloTiers, 3, 5, 4);
    const roofStyle = pick(options.roofStyle, ['ribbed_dome', 'conical_cap'], 'ribbed_dome');
    const hasAugerAndChute = options.hasAugerAndChute !== undefined ? Boolean(options.hasAugerAndChute) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, siloTiers, roofStyle, hasAugerAndChute, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        classic_barn_red: {
            tower: '#B53B38', trim: '#FFF4E2', roof: '#B8C4D0', timber: '#7A4E2B',
            stone: '#7A828E', chute: '#9E3230', cloth: '#E0C080', glow: '#FF9E2C'
        },
        galvanized_steel: {
            tower: '#AEB9C4', trim: '#3E4650', roof: '#8E9AA8', timber: '#6E4726',
            stone: '#6D7580', chute: '#8996A4', cloth: '#D9B675', glow: '#FFB84D'
        },
        harvest_cream: {
            tower: '#E8DEC8', trim: '#7A4E2B', roof: '#3E6B4E', timber: '#684324',
            stone: '#83878C', chute: '#D5C7AD', cloth: '#C94B43', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = (2.6 + siloTiers * 0.78) * S;
    const L = strictLayout({
        S,
        siloTiers,
        plinthW: 4.35 * S,
        plinthH: 0.28 * S,
        plinthD: 4.15 * S,
        padR: 1.56 * S,
        padH: 0.22 * S,
        rTowerBot: 1.34 * S,
        rTowerTop: 1.24 * S,
        towerH,
        wallBaseY: 0.46 * S,
        domeH: (roofStyle === 'ribbed_dome' ? 1.18 : 1.48) * S,
        rRoofOverhang: 1.38 * S,
        rCupola: 0.34 * S,
        cupolaH: 0.48 * S,
        chuteW: 0.62 * S,
        chuteD: 0.54 * S,
        rPipe: 0.11 * S
    });

    const evalTowerR = (y) => {
        const t = clamp((y - L.wallBaseY) / Math.max(0.001, L.towerH), 0, 1, 0);
        return L.rTowerBot + (L.rTowerTop - L.rTowerBot) * t;
    };

    const isSteel = colorway === 'galvanized_steel';
    const matTower = makeMat('mat_silo_tower', 'primary_surface', {
        color: pal.tower,
        roughness: isSteel ? 0.36 : 0.72,
        metalness: isSteel ? 0.48 : 0.04,
        hdrMetalness: isSteel ? 0.82 : 0.08,
        microKind: isSteel ? 'panel_lines' : 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_silo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.04
    });
    const matRoof = makeMat('mat_silo_roof', 'metal_hardware', {
        color: pal.roof, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_silo_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matTimber = makeMat('mat_silo_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matStone = makeMat('mat_silo_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matChute = makeMat('mat_silo_chute', 'secondary_trim', {
        color: pal.chute,
        roughness: isSteel ? 0.38 : 0.70,
        metalness: isSteel ? 0.44 : 0.05,
        microKind: 'panel_lines'
    });
    const matCloth = makeMat('mat_silo_sack', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHay = makeMat('mat_silo_hay', 'primary_surface', {
        color: '#D9AE4E', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGrass = makeMat('mat_silo_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_silo_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_barn_red;
        const g = rHex(applied.accentColor, p.glow);
        const steelMode = applied.colorway === 'galvanized_steel';
        if (matByName.mat_silo_tower) {
            matByName.mat_silo_tower.color.set(p.tower);
            setBasePbr(matByName.mat_silo_tower, {
                roughness: steelMode ? 0.36 : 0.72,
                metalness: steelMode ? 0.48 : 0.04,
                hdrMetalness: steelMode ? 0.82 : 0.08
            });
        }
        if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
        if (matByName.mat_silo_roof) matByName.mat_silo_roof.color.set(p.roof);
        if (matByName.mat_silo_timber) matByName.mat_silo_timber.color.set(p.timber);
        if (matByName.mat_silo_stone) matByName.mat_silo_stone.color.set(p.stone);
        if (matByName.mat_silo_chute) matByName.mat_silo_chute.color.set(p.chute);
        if (matByName.mat_silo_sack) matByName.mat_silo_sack.color.set(p.cloth);
        if (matByName.mat_silo_lantern_glow) {
            matByName.mat_silo_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_silo_lantern_glow, g, 1.55);
        }
    });

    // 1. Plinth & Stepped Stone Foundation
    const plinth = markNamedPart(makeMesh(
        'silo_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.45),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padPts = [
        [0, 0], [L.padR, 0], [L.padR, L.padH * 0.72],
        [L.padR - 0.06 * S, L.padH], [0, L.padH]
    ];
    const foundationPad = markNamedPart(makeMesh(
        'silo_foundation_pad',
        bakeConvexEdgeHighlight(makeLatheProfile(padPts, lodSeg(24, 16))),
        matStone
    ));
    foundationPad.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(foundationPad);

    // 2. Main Tapered Silo Tower Drum
    const towerPts = [
        [0, 0],
        [L.rTowerBot, 0],
        [L.rTowerBot, L.towerH * 0.05],
        [L.rTowerBot * 0.992, L.towerH * 0.25],
        [L.rTowerBot * 0.975, L.towerH * 0.55],
        [L.rTowerTop * 1.01, L.towerH * 0.85],
        [L.rTowerTop, L.towerH * 0.96],
        [L.rTowerTop - 0.04 * S, L.towerH],
        [0, L.towerH]
    ];
    const towerMesh = markNamedPart(makeMesh(
        'silo_tower_body',
        makeLatheProfile(towerPts, lodSeg(28, 18)),
        matTower
    ));
    towerMesh.position.set(0, L.wallBaseY, 0);
    animGroup.add(towerMesh);

    // 3. Horizontal Tension Hoops & Chunky Turnbuckle Lugs
    const hoopCount = siloTiers + 1;
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    for (let i = 0; i < hoopCount; i++) {
        const frac = 0.12 + (i / (hoopCount - 1)) * 0.78;
        const hy = L.wallBaseY + L.towerH * frac;
        const rHoop = evalTowerR(hy) + 0.022 * S;
        const hoopPts = [];
        const segs = lodSeg(24, 16);
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2;
            hoopPts.push([Math.cos(a) * rHoop, 0, Math.sin(a) * rHoop]);
        }
        const hoopGeo = makeTaperedTube(hoopPts, 0.042 * S, segs, lodSeg(6, 5), {
            profile: 'strap', aspect: 1.5, closed: true, normalHint: [0, 1, 0]
        });
        const hoopMesh = makeMesh(`silo_hoop_${i + 1}`, hoopGeo, matIron);
        hoopMesh.position.set(0, hy, 0);
        animGroup.add(hoopMesh);

        const lug = makeMesh(`silo_hoop_lug_${i + 1}`, lugGeo, matBrass);
        const lugAng = -Math.PI * 0.36;
        lug.position.set(Math.cos(lugAng) * (rHoop + 0.03 * S), hy, Math.sin(lugAng) * (rHoop + 0.03 * S));
        lug.rotation.y = -lugAng;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Roof Eave Collar, Dome/Conical Roof & Standing-Seam Ribs
    const roofBaseY = L.wallBaseY + L.towerH - 0.06 * S;
    const eavePts = [
        [0, 0], [L.rRoofOverhang, 0], [L.rRoofOverhang + 0.04 * S, 0.09 * S],
        [L.rRoofOverhang - 0.03 * S, 0.18 * S], [L.rTowerTop, 0.22 * S], [0, 0.22 * S]
    ];
    const roofEave = markNamedPart(makeMesh(
        'silo_roof_eave',
        bakeConvexEdgeHighlight(makeLatheProfile(eavePts, lodSeg(28, 18))),
        matTrim
    ));
    roofEave.position.set(0, roofBaseY, 0);
    animGroup.add(roofEave);

    const roofPts = [[0, 0]];
    const domeSteps = 10;
    const evalRoofProfile = (u) => {
        if (roofStyle === 'ribbed_dome') {
            const ang = u * Math.PI * 0.48;
            return [Math.cos(ang) * (L.rRoofOverhang - 0.04 * S), Math.sin(ang) * L.domeH];
        }
        const r = (L.rRoofOverhang - 0.02 * S) * (1 - u * 0.86) + Math.sin(u * Math.PI) * 0.06 * S;
        const y = u * L.domeH - Math.sin(u * Math.PI) * 0.06 * S;
        return [r, y];
    };
    for (let k = 0; k <= domeSteps; k++) {
        const [rx, ry] = evalRoofProfile(k / domeSteps);
        roofPts.push([Math.max(0.02 * S, rx), ry + 0.14 * S]);
    }
    roofPts.push([0, L.domeH + 0.14 * S]);
    const roofDome = markNamedPart(makeMesh(
        'silo_roof_dome',
        makeLatheProfile(roofPts, lodSeg(28, 18)),
        matRoof
    ));
    roofDome.position.set(0, roofBaseY, 0);
    animGroup.add(roofDome);

    const ribCount = roofStyle === 'ribbed_dome' ? 8 : 6;
    for (let r = 0; r < ribCount; r++) {
        const ang = (r / ribCount) * Math.PI * 2;
        const ribCurve = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.03 + (k / 6) * 0.86;
            const [rad, yy] = evalRoofProfile(u);
            ribCurve.push([Math.cos(ang) * (rad + 0.015 * S), roofBaseY + yy + 0.14 * S, Math.sin(ang) * (rad + 0.015 * S)]);
        }
        const ribGeo = makeTaperedTube(ribCurve, 0.026 * S, 8, 5, { profile: 'd_trim', capEnds: true });
        animGroup.add(makeMesh(`silo_roof_rib_${r + 1}`, ribGeo, matIron));
    }

    // 5. Roof Ventilator Cupola & Weathervane Finial
    const cupolaBaseY = roofBaseY + L.domeH + 0.05 * S;
    const cupolaBase = markNamedPart(makeMesh(
        'silo_cupola_base',
        makeLatheProfile([[0, 0], [L.rCupola, 0], [L.rCupola * 0.94, L.cupolaH * 0.45], [0, L.cupolaH * 0.45]], lodSeg(16, 12)),
        matTrim
    ));
    cupolaBase.position.set(0, cupolaBaseY, 0);
    animGroup.add(cupolaBase);

    const cupolaLouverY = cupolaBaseY + L.cupolaH * 0.42;
    const cupolaLouver = makeMesh(
        'silo_cupola_louver',
        makeLatheProfile([[0, 0], [L.rCupola * 0.80, 0], [L.rCupola * 0.80, L.cupolaH * 0.56], [0, L.cupolaH * 0.56]], lodSeg(16, 12)),
        matIron
    );
    cupolaLouver.position.set(0, cupolaLouverY, 0);
    animGroup.add(cupolaLouver);

    const cupolaCapY = cupolaLouverY + L.cupolaH * 0.52;
    const cupolaCap = markNamedPart(makeMesh(
        'silo_cupola_cap',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCupola * 1.28, 0], [L.rCupola * 1.24, 0.06 * S],
            [L.rCupola * 0.42, 0.28 * S], [0, 0.34 * S]
        ], lodSeg(16, 12))),
        matRoof
    ));
    cupolaCap.position.set(0, cupolaCapY, 0);
    animGroup.add(cupolaCap);

    const vaneBaseY = cupolaCapY + 0.30 * S;
    const vaneTopY = vaneBaseY + 0.56 * S;
    makeStrutBetween('silo_weathervane_rod', [0, vaneBaseY, 0], [0, vaneTopY, 0], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
    const vaneOrb = makeMesh('silo_weathervane_orb', makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.0 }), matBrass);
    vaneOrb.position.set(0, vaneBaseY + 0.24 * S, 0);
    const vaneArrow = makeMesh('silo_weathervane_arrow', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.09 * S, 0.03 * S, 0.012 * S, 1, 2.5)), matBrass);
    vaneArrow.position.set(0, vaneTopY - 0.06 * S, 0);
    vaneArrow.rotation.y = 0.42;
    animGroup.add(vaneOrb, vaneArrow);

    // 6. Front Recessed Entry Vestibule, Door, Awning & Barn Lamp
    const entryBaseY = L.plinthH + L.padH - 0.04 * S;
    const entryZ = L.rTowerBot + 0.06 * S;
    const entryVestibule = makeMesh(
        'silo_entry_vestibule',
        makeRoundedBox(1.16 * S, 1.66 * S, 0.56 * S, 0.05 * S, 2, 2.45),
        matStone
    );
    entryVestibule.position.set(0, entryBaseY + 0.83 * S, entryZ - 0.14 * S);
    animGroup.add(entryVestibule);

    const entryDoor = markNamedPart(makeMesh(
        'silo_entry_door',
        makeRecessedPanel(0.94 * S, 1.48 * S, 0.22 * S, 0.10 * S, 0.14 * S, 0.02 * S),
        matTimber
    ));
    entryDoor.position.set(0, entryBaseY + 0.76 * S, entryZ + 0.14 * S);
    animGroup.add(entryDoor);

    const doorCrossBar = makeMesh('silo_door_brace', makeRoundedBox(0.70 * S, 0.11 * S, 0.06 * S, 0.015 * S, 1, 2.5), matIron);
    doorCrossBar.position.set(0, entryBaseY + 0.84 * S, entryZ + 0.18 * S);
    animGroup.add(doorCrossBar);

    const entryStep = makeMesh('silo_entry_step', makeRoundedBox(1.18 * S, 0.16 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    entryStep.position.set(0, L.plinthH + 0.07 * S, entryZ + 0.34 * S);
    animGroup.add(entryStep);

    const porchAwning = markNamedPart(makeMesh(
        'silo_door_awning',
        makeRoundedBox(1.36 * S, 0.12 * S, 0.68 * S, 0.03 * S, 2, 2.45),
        matRoof
    ));
    porchAwning.position.set(0, entryBaseY + 1.68 * S, entryZ + 0.34 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `silo_awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.50 * S, entryBaseY + 1.24 * S, entryZ + 0.06 * S],
            [sgn * 0.50 * S, entryBaseY + 1.60 * S, entryZ + 0.56 * S],
            0.038 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // Barn Gooseneck Entry Lamp (Localized Night Accent)
    const lampY = entryBaseY + 1.96 * S;
    const lampWallZ = evalTowerR(lampY);
    const lampCurve = [
        [0, lampY, lampWallZ - 0.04 * S],
        [0, lampY + 0.14 * S, lampWallZ + 0.22 * S],
        [0, lampY + 0.04 * S, lampWallZ + 0.42 * S]
    ];
    animGroup.add(makeMesh('silo_entry_lamp_arm', makeTaperedTube(lampCurve, 0.024 * S, 10, 6, { capEnds: true }), matIron));
    const lampShade = makeMesh(
        'silo_entry_lamp_shade',
        makeLatheProfile([[0, 0.14 * S], [0.05 * S, 0.14 * S], [0.16 * S, 0], [0, 0]], 14),
        matIron
    );
    lampShade.position.set(0, lampY - 0.08 * S, lampWallZ + 0.42 * S);
    const lampBulb = markNamedPart(makeMesh('silo_entry_lamp_bulb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.0 }), matGlow, false));
    lampBulb.position.set(0, lampY - 0.09 * S, lampWallZ + 0.42 * S);
    animGroup.add(lampShade, lampBulb);

    // 7. Upper Inspection Portholes (Front, Back-3/4, and Left-Side Detail)
    const portholeY = L.wallBaseY + L.towerH * 0.72;
    const rPortWall = evalTowerR(portholeY);
    const portBezelGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.14 * S], [0.20 * S, 0.16 * S], [0, 0.16 * S]
    ], 16);
    const portGlassGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.18 * S, 0.05 * S], [0, 0.05 * S]
    ], 14);
    for (const [pi, ang] of [[1, 0], [2, Math.PI], [3, Math.PI * 0.5]]) {
        const px = Math.sin(ang) * (rPortWall - 0.04 * S);
        const pz = Math.cos(ang) * (rPortWall - 0.04 * S);
        const bezel = makeMesh(`silo_porthole_bezel_${pi}`, portBezelGeo, matTrim);
        bezel.position.set(px, portholeY, pz);
        bezel.rotation.set(Math.PI * 0.5, 0, -ang);
        const glass = makeMesh(`silo_porthole_glass_${pi}`, portGlassGeo, matGlow, false);
        glass.position.set(Math.sin(ang) * (rPortWall + 0.09 * S), portholeY, Math.cos(ang) * (rPortWall + 0.09 * S));
        glass.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(bezel, glass);
    }
    portBezelGeo.dispose();
    portGlassGeo.dispose();

    // 8. Rear Inspection Hatch (Back-3/4 Detail)
    const rearHatchY = entryBaseY + 0.82 * S;
    const rearHatch = markNamedPart(makeMesh(
        'silo_rear_hatch',
        makeRecessedPanel(0.76 * S, 0.92 * S, 0.24 * S, 0.08 * S, 0.12 * S, 0.018 * S),
        matIron
    ));
    rearHatch.position.set(0, rearHatchY, -(evalTowerR(rearHatchY) + 0.04 * S));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    // 9. Farm Signboard Plaque & Circular Grain Level Gauge (512px Canvas Decals)
    const signY = L.wallBaseY + L.towerH * 0.44;
    const signWallZ = evalTowerR(signY);
    const signBoard = markNamedPart(makeMesh(
        'silo_sign_board',
        bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.50 * S, 0.14 * S, 0.03 * S, 2, 2.5)),
        matTimber
    ));
    signBoard.position.set(0, signY, signWallZ + 0.03 * S);
    animGroup.add(signBoard);

    const farmSignMat = makeCanvasDecal('mat_silo_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF4E2';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6E4726';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#B53B38';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, h * 0.24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.18, h * 0.5, h * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#3E2718';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAIN SILO', w * 0.58, h * 0.42, w * 0.64);
        ctx2d.fillStyle = '#8C4E27';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('EST. 1924 • NO. 01', w * 0.58, h * 0.72, w * 0.62);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });
    mountSurfaceDecal('silo_farm_sign_decal', signBoard, farmSignMat, [1.02 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rGauge = 0.18 * S;
    const gaugeY = entryBaseY + 1.10 * S;
    const gaugeAng = -0.58;
    const rGaugeWall = evalTowerR(gaugeY);
    const gaugeBody = markNamedPart(makeMesh(
        'silo_level_gauge',
        makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.12 * S], [rGauge * 0.88, 0.14 * S], [0, 0.14 * S]], 18),
        matBrass
    ));
    gaugeBody.position.set(Math.sin(gaugeAng) * (rGaugeWall + 0.01 * S), gaugeY, Math.cos(gaugeAng) * (rGaugeWall + 0.01 * S));
    gaugeBody.rotation.set(Math.PI * 0.5, 0, -gaugeAng);
    animGroup.add(gaugeBody);

    const gaugeDecalMat = makeCanvasDecal('mat_silo_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = '#FFF8E8';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#3A414A';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3A414A';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.08 });
    mountSurfaceDecal('silo_level_gauge_decal', gaugeBody, gaugeDecalMat, [rGauge * 1.52, rGauge * 1.52], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 10. Hero Asymmetry: External Grain Chute, Service Ladder & Pneumatic Blower Auger
    if (hasAugerAndChute) {
        // +X Side: Enclosed Grain Chute Shaft & Discharge Spout
        const chuteH = L.towerH * 0.82;
        const chuteX = L.rTowerBot + 0.08 * S;
        const chuteShaft = markNamedPart(makeMesh(
            'silo_chute_shaft',
            makeRoundedBox(L.chuteW, chuteH, L.chuteD, 0.06 * S, 2, 2.45, 0.94),
            matChute
        ));
        chuteShaft.position.set(chuteX, L.wallBaseY + chuteH * 0.5 + 0.32 * S, 0);
        animGroup.add(chuteShaft);

        const chuteHood = makeMesh(
            'silo_chute_hood',
            makeRoundedBox(L.chuteW + 0.14 * S, 0.24 * S, L.chuteD + 0.14 * S, 0.05 * S, 2, 2.45),
            matRoof
        );
        chuteHood.position.set(chuteX - 0.04 * S, L.wallBaseY + chuteH + 0.36 * S, 0);
        chuteHood.rotation.z = -0.22;
        animGroup.add(chuteHood);

        const spoutPts = [
            [chuteX + 0.12 * S, L.wallBaseY + 0.86 * S, 0.06 * S],
            [chuteX + 0.42 * S, L.wallBaseY + 0.62 * S, 0.28 * S],
            [chuteX + 0.50 * S, L.wallBaseY + 0.36 * S, 0.42 * S]
        ];
        animGroup.add(makeMesh('silo_discharge_spout', makeTaperedTube(spoutPts, [0.13 * S, 0.11 * S, 0.095 * S], 10, 8, { capEnds: true }), matRoof));

        // Wooden Feed Bin & Grain Sacks Seated Safely Inside Plinth Footprint
        const binX = Math.min(L.plinthW * 0.5 - 0.44 * S, chuteX + 0.46 * S);
        const binZ = Math.min(L.plinthD * 0.5 - 0.42 * S, 0.48 * S);
        const feedBin = markNamedPart(makeMesh(
            'silo_feed_bin',
            makeRecessedPanel(0.68 * S, 0.50 * S, 0.56 * S, 0.07 * S, 0.20 * S, 0.02 * S, { upAxis: '+y' }),
            matTimber
        ));
        feedBin.position.set(binX, L.plinthH + 0.23 * S, binZ);
        animGroup.add(feedBin);

        const grainPile = makeMesh('silo_grain_pile', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.95 }), matHay);
        grainPile.position.set(binX, L.plinthH + 0.42 * S, binZ);
        animGroup.add(grainPile);

        const sackGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.85 });
        for (const [si, sx, sz, ry] of [
            [1, binX - 0.16 * S, binZ + 0.44 * S, 0.35],
            [2, binX + 0.14 * S, binZ + 0.40 * S, -0.45]
        ]) {
            const sack = makeMesh(`silo_grain_sack_${si}`, sackGeo, matCloth);
            sack.position.set(
                clamp(sx, -(L.plinthW * 0.5 - 0.26 * S), L.plinthW * 0.5 - 0.26 * S, sx),
                L.plinthH + 0.22 * S,
                clamp(sz, -(L.plinthD * 0.5 - 0.26 * S), L.plinthD * 0.5 - 0.26 * S, sz)
            );
            sack.rotation.set((rand() - 0.5) * 0.10, ry, (rand() - 0.5) * 0.10);
            animGroup.add(sack);
        }
        sackGeo.dispose();

        // External Iron Ladder + Upper Safety Cage on Front-Right Flank
        const ladX = chuteX + L.chuteW * 0.5 + 0.06 * S;
        const ladBotY = L.plinthH + 0.12 * S;
        const ladTopY = L.wallBaseY + chuteH + 0.18 * S;
        for (const [sideTag, dz] of [['f', 0.16 * S], ['b', -0.16 * S]]) {
            makeStrutBetween(`silo_ladder_rail_${sideTag}`, [ladX, ladBotY, dz], [ladX, ladTopY, dz], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const rungCount = Math.max(7, Math.floor((ladTopY - ladBotY) / (0.38 * S)));
        for (let k = 0; k < rungCount; k++) {
            const ry = ladBotY + 0.20 * S + (k / (rungCount - 1)) * (ladTopY - ladBotY - 0.34 * S);
            makeStrutBetween(`silo_ladder_rung_${k + 1}`, [ladX, ry, -0.16 * S], [ladX, ry, 0.16 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        for (const frac of [0.22, 0.52, 0.82]) {
            const by = ladBotY + (ladTopY - ladBotY) * frac;
            makeStrutBetween(`silo_ladder_brace_${Math.round(frac * 100)}`, [chuteX + 0.12 * S, by, 0], [ladX, by, 0], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let ci = 0; ci < 3; ci++) {
            const cy = ladBotY + (ladTopY - ladBotY) * (0.55 + ci * 0.18);
            const cagePts = [];
            for (let s = 0; s <= 8; s++) {
                const a = -Math.PI * 0.5 + (s / 8) * Math.PI;
                cagePts.push([ladX + Math.cos(a) * 0.28 * S, cy, Math.sin(a) * 0.26 * S]);
            }
            animGroup.add(makeMesh(`silo_ladder_cage_${ci + 1}`, makeTaperedTube(cagePts, 0.016 * S, 10, 5, { capEnds: true }), matIron));
        }

        // -X Side: Pneumatic Grain Blower Pipe & Ground Hopper
        const hopperX = -(L.rTowerBot + 0.42 * S);
        const hopperZ = -0.18 * S;
        const blowerHopper = markNamedPart(makeMesh(
            'silo_blower_hopper',
            makeRoundedBox(0.68 * S, 0.56 * S, 0.64 * S, 0.05 * S, 2, 2.45, 1.14),
            matIron
        ));
        blowerHopper.position.set(
            clamp(hopperX, -(L.plinthW * 0.5 - 0.40 * S), -L.rTowerBot, hopperX),
            L.plinthH + 0.26 * S,
            hopperZ
        );
        animGroup.add(blowerHopper);

        const pipeX = -(L.rTowerBot + 0.14 * S);
        const pipePts = [
            [blowerHopper.position.x, L.plinthH + 0.42 * S, hopperZ],
            [pipeX, L.wallBaseY + 0.55 * S, hopperZ],
            [pipeX + 0.04 * S, L.wallBaseY + L.towerH * 0.55, hopperZ],
            [-(L.rTowerTop + 0.10 * S), roofBaseY + 0.24 * S, hopperZ],
            [-(L.rTowerTop * 0.52), roofBaseY + L.domeH * 0.72, hopperZ]
        ];
        const blowerPipe = markNamedPart(makeMesh(
            'silo_blower_pipe',
            makeTaperedTube(pipePts, L.rPipe, 18, lodSeg(10, 8), { capEnds: true }),
            matRoof
        ));
        animGroup.add(blowerPipe);

        for (const frac of [0.25, 0.58, 0.88]) {
            const py = L.wallBaseY + L.towerH * frac;
            const pxWall = -(evalTowerR(py) - 0.04 * S);
            makeStrutBetween(`silo_pipe_clamp_${Math.round(frac * 100)}`, [pxWall, py, hopperZ], [pipeX + 0.02 * S, py, hopperZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 11. Plinth Diorama Storytelling: Hay Bales & Cloud-Puff Grass Tufts (Clamped Inside Plinth)
    const baleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.34 * S, 0.40 * S, 0.06 * S, 2, 2.45));
    const baleCoords = [
        [1, -(L.plinthW * 0.5 - 0.54 * S), L.plinthD * 0.5 - 0.48 * S, 0.26],
        [2, -(L.plinthW * 0.5 - 0.58 * S), -(L.plinthD * 0.5 - 0.50 * S), -0.34]
    ];
    for (const [bi, bx, bz, ry] of baleCoords) {
        const bale = makeMesh(`silo_hay_bale_${bi}`, baleGeo, matHay);
        bale.position.set(bx, L.plinthH + 0.16 * S, bz);
        bale.rotation.set(0, ry, (rand() - 0.5) * 0.05);
        animGroup.add(bale);
    }
    baleGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    for (const [ti, tx, tz] of [
        [1, L.plinthW * 0.5 - 0.42 * S, -(L.plinthD * 0.5 - 0.42 * S)],
        [2, -(L.plinthW * 0.5 - 0.42 * S), L.plinthD * 0.5 - 1.05 * S],
        [3, 0.96 * S, L.plinthD * 0.5 - 0.38 * S]
    ]) {
        const tuft = makeMesh(`silo_grass_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.11 * S, tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 12. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, entryZ + 0.58 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, vaneTopY + 0.02 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, signY, signWallZ + 0.14 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addSocket('vfx_exhaust', animGroup, [0, cupolaLouverY + L.cupolaH * 0.28, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerMesh, roofDome, cupolaCap], { name: 'col_silo_tower', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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