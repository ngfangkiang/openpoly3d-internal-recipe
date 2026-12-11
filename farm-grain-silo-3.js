// Asset: farm_grain_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi corrugated farm grain silo with stepped concrete plinth, recessed loading vestibule,
// side safety-cage ladder, painted co-op medallion, gooseneck barn lantern, and optional asymmetric grain auger & sack pallet.

export const meta = {
    id: 'farm_grain_silo',
    name: 'Farm Grain Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'grain_storage'],
    sceneTags: ['farm', 'silo', 'grain', 'building', 'agriculture', 'rural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_barn', options: ['galvanized_barn', 'classic_red', 'harvest_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.4, max: 7.0, step: 0.65 },
        hasAugerAndChute: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'ribbed_dome', options: ['ribbed_dome', 'conical_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Galvanized Harvest Silo', values: { colorway: 'galvanized_barn', accentColor: '', siloHeight: 5.6, hasAugerAndChute: true, roofStyle: 'ribbed_dome', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Storage Bin', values: { colorway: 'harvest_cream', accentColor: '', siloHeight: 4.4, hasAugerAndChute: false, roofStyle: 'conical_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Co-op Tower', values: { colorway: 'classic_red', accentColor: '', siloHeight: 7.0, hasAugerAndChute: true, roofStyle: 'ribbed_dome', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Harvest Lantern', values: { colorway: 'galvanized_barn', accentColor: '#FF9E2C', siloHeight: 5.6, hasAugerAndChute: true, roofStyle: 'conical_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Red Conical Barn Silo', values: { colorway: 'classic_red', accentColor: '#FF9E2C', siloHeight: 6.25, hasAugerAndChute: false, roofStyle: 'conical_cap', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_red_barn', 'farm_windmill_tower', 'farm_wooden_tractor', 'farm_hay_bale_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_barn', 'classic_red', 'harvest_cream'], 'galvanized_barn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeight = clamp(options.siloHeight, 4.4, 7.0, 5.6);
    const hasAugerAndChute = options.hasAugerAndChute !== undefined ? Boolean(options.hasAugerAndChute) : true;
    const roofStyle = pick(options.roofStyle, ['ribbed_dome', 'conical_cap'], 'ribbed_dome');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, siloHeight, hasAugerAndChute, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_barn: { body: '#B8C4D0', band: '#4D5866', roof: '#C93B4B', wood: '#9C6B3F', concrete: '#8A9098', glow: '#FF9E2C', emblemBg: '#3A4A5C' },
        classic_red: { body: '#C4424A', band: '#EFE5D4', roof: '#B8C4D0', wood: '#8C5B32', concrete: '#868C94', glow: '#FFAD3B', emblemBg: '#6E252C' },
        harvest_cream: { body: '#E8DEC8', band: '#3B6E52', roof: '#3B6E52', wood: '#9E6E40', concrete: '#8E928C', glow: '#FFB833', emblemBg: '#2C523D' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_barn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hoopCount = siloHeight >= 6.4 ? 6 : (siloHeight >= 5.2 ? 5 : 4);
    const L = strictLayout({
        S,
        plinthH: 0.24 * S,
        rPlinth: (hasAugerAndChute ? 2.55 : 2.15) * S,
        foundH: 0.36 * S,
        rFound: 1.62 * S,
        rSiloBot: 1.48 * S,
        rSiloTop: 1.38 * S,
        drumH: siloHeight * S,
        roofH: (roofStyle === 'ribbed_dome' ? 1.42 : 1.58) * S,
        rRoofEave: 1.54 * S,
        ventH: 0.44 * S,
        rVent: 0.34 * S,
        hoopCount,
        doorW: 1.04 * S,
        doorH: 1.72 * S,
        doorD: 0.34 * S,
        rPipe: 0.125 * S,
        rMedallion: 0.36 * S
    });

    const drumBaseY = L.plinthH + L.foundH - 0.04 * S;
    const drumTopY = drumBaseY + L.drumH;
    const roofTopY = drumTopY + L.roofH;
    const ventTopY = roofTopY + L.ventH;

    const evalSiloRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - drumBaseY) / L.drumH));
        return L.rSiloBot + (L.rSiloTop - L.rSiloBot) * t;
    };

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSiloBody = makeMat('mat_silo_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matBand = makeMat('mat_silo_band', 'secondary_trim', {
        color: pal.band, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72
    });
    const matRoof = makeMat('mat_silo_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matWood = makeMat('mat_silo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_silo_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrain = makeMat('mat_silo_grain', 'organic_skin', {
        color: '#DFB55B', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBurlap = makeMat('mat_silo_burlap', 'cloth_accent', {
        color: '#C9A878', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matGrass = makeMat('mat_silo_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_silo_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_barn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_body) matByName.mat_silo_body.color.set(p.body);
        if (matByName.mat_silo_band) matByName.mat_silo_band.color.set(p.band);
        if (matByName.mat_silo_roof) matByName.mat_silo_roof.color.set(p.roof);
        if (matByName.mat_silo_wood) matByName.mat_silo_wood.color.set(p.wood);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_lantern_glow) {
            matByName.mat_silo_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_silo_lantern_glow, g, 1.55);
        }
    });

    const radialSegs = lodSeg(24, 16);

    // 1. Primary Plinth & Foundation Collar
    const plinthPts = [
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.68],
        [L.rPlinth - 0.08 * S, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('silo_plinth', makeLatheProfile(plinthPts, radialSegs), matConcrete));
    animGroup.add(plinthMesh);

    const foundPts = [
        [0, L.plinthH - 0.02 * S],
        [L.rFound + 0.06 * S, L.plinthH - 0.02 * S],
        [L.rFound + 0.04 * S, L.plinthH + L.foundH * 0.72],
        [L.rFound - 0.06 * S, L.plinthH + L.foundH],
        [0, L.plinthH + L.foundH]
    ];
    const foundMesh = markNamedPart(makeMesh('silo_foundation_collar', makeLatheProfile(foundPts, radialSegs), matConcrete));
    animGroup.add(foundMesh);

    // 2. Primary Corrugated Silo Drum (watertight tapered lathe with horizontal corrugation bands)
    const drumPts = [[0, drumBaseY]];
    const corrugSteps = 18;
    for (let i = 0; i <= corrugSteps; i++) {
        const u = i / corrugSteps;
        const y = drumBaseY + u * L.drumH;
        const baseR = evalSiloRadiusAtY(y);
        const ripple = (i > 0 && i < corrugSteps) ? (i % 2 === 0 ? 0.016 * S : -0.012 * S) : 0;
        drumPts.push([baseR + ripple, y]);
    }
    drumPts.push([0, drumTopY]);
    const drumMesh = markNamedPart(makeMesh('silo_drum_body', makeLatheProfile(drumPts, radialSegs), matSiloBody));
    animGroup.add(drumMesh);

    // 3. Eaves Collar & Roof Cap (ribbed_dome vs conical_cap)
    const eavePts = [
        [0, drumTopY - 0.08 * S],
        [L.rSiloTop + 0.08 * S, drumTopY - 0.08 * S],
        [L.rRoofEave + 0.03 * S, drumTopY + 0.04 * S],
        [L.rRoofEave, drumTopY + 0.14 * S],
        [0, drumTopY + 0.14 * S]
    ];
    const eaveCollar = markNamedPart(makeMesh('silo_eave_collar', makeLatheProfile(eavePts, radialSegs), matBand));
    animGroup.add(eaveCollar);

    const roofPts = [[0, drumTopY + 0.06 * S], [L.rRoofEave, drumTopY + 0.06 * S]];
    if (roofStyle === 'ribbed_dome') {
        const domeSteps = 10;
        for (let i = 1; i <= domeSteps; i++) {
            const u = i / domeSteps;
            const ang = u * Math.PI * 0.5;
            const rx = Math.max(0.18 * S, Math.cos(ang) * L.rRoofEave);
            const ry = drumTopY + 0.08 * S + Math.sin(ang) * (L.roofH - 0.08 * S);
            roofPts.push([rx, ry]);
        }
    } else {
        roofPts.push([L.rRoofEave * 0.96, drumTopY + 0.18 * S]);
        roofPts.push([L.rRoofEave * 0.56, drumTopY + L.roofH * 0.56]);
        roofPts.push([0.24 * S, roofTopY]);
    }
    roofPts.push([0, roofTopY]);
    const roofMesh = markNamedPart(makeMesh('silo_roof_cap', makeLatheProfile(roofPts, radialSegs), matRoof));
    animGroup.add(roofMesh);

    // Standing-seam radial roof ribs
    const ribCount = roofStyle === 'ribbed_dome' ? 8 : 6;
    for (let r = 0; r < ribCount; r++) {
        const a = (r / ribCount) * Math.PI * 2 + Math.PI / ribCount;
        const ribCurve = [];
        const steps = 6;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            let rad, y;
            if (roofStyle === 'ribbed_dome') {
                const ang = u * Math.PI * 0.46;
                rad = Math.cos(ang) * L.rRoofEave + 0.015 * S;
                y = drumTopY + 0.08 * S + Math.sin(ang) * (L.roofH - 0.08 * S) + 0.015 * S;
            } else {
                rad = (L.rRoofEave * (1 - u * 0.84)) + 0.018 * S;
                y = drumTopY + 0.14 * S + u * (L.roofH - 0.14 * S) + 0.018 * S;
            }
            ribCurve.push([Math.sin(a) * rad, y, Math.cos(a) * rad]);
        }
        const ribMesh = makeMesh(`silo_roof_rib_${r + 1}`, makeTaperedTube(ribCurve, 0.028 * S, 8, 6, { capEnds: true }), matBand);
        animGroup.add(ribMesh);
    }

    // 4. Roof Cupola Ventilator & Apex Beacon
    const ventBaseY = roofTopY - 0.06 * S;
    const ventPts = [
        [0, ventBaseY],
        [L.rVent * 0.72, ventBaseY],
        [L.rVent * 0.66, ventBaseY + L.ventH * 0.52],
        [L.rVent * 1.12, ventBaseY + L.ventH * 0.58],
        [L.rVent * 1.08, ventBaseY + L.ventH * 0.72],
        [L.rVent * 0.52, ventTopY],
        [0, ventTopY + 0.04 * S]
    ];
    const ventMesh = markNamedPart(makeMesh('silo_roof_ventilator', makeLatheProfile(ventPts, lodSeg(16, 12)), matBand));
    animGroup.add(ventMesh);

    const beaconBase = makeMesh('silo_apex_beacon_base', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5), matIron);
    beaconBase.position.set(0, ventTopY + 0.06 * S, 0);
    const beaconBulb = makeMesh('silo_apex_beacon_bulb', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
    beaconBulb.position.set(0, ventTopY + 0.12 * S, 0);
    animGroup.add(beaconBase, beaconBulb);

    // 5. Secondary Horizontal Tension Hoops & Lug Clamps
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    for (let h = 0; h < L.hoopCount; h++) {
        const u = (h + 0.65) / (L.hoopCount + 0.35);
        const hy = drumBaseY + u * L.drumH;
        const rHoop = evalSiloRadiusAtY(hy) + 0.028 * S;
        const ringPts = [];
        const rSeg = lodSeg(20, 14);
        for (let s = 0; s < rSeg; s++) {
            const ang = (s / rSeg) * Math.PI * 2;
            ringPts.push([Math.sin(ang) * rHoop, hy, Math.cos(ang) * rHoop]);
        }
        const hoopMesh = makeMesh(`silo_tension_hoop_${h + 1}`, makeTaperedTube(ringPts, 0.036 * S, rSeg, 6, { closed: true }), matBand);
        animGroup.add(hoopMesh);

        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`silo_hoop_lug_${h + 1}_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matIron);
            lug.position.set(sgn * (rHoop + 0.01 * S), hy, 0);
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // 6. Front Loading Vestibule, Recessed Sliding Door, Awning & Lantern (+Z)
    const vestBaseY = L.plinthH + L.foundH * 0.45;
    const vestZ = L.rSiloBot - 0.06 * S;
    const vestHousing = markNamedPart(makeMesh('silo_front_vestibule', makeRoundedBox(L.doorW + 0.28 * S, L.doorH + 0.30 * S, 0.56 * S, 0.05 * S, 2, 2.45), matBand));
    vestHousing.position.set(0, vestBaseY + (L.doorH + 0.30 * S) * 0.5, vestZ);
    animGroup.add(vestHousing);

    const doorPanel = markNamedPart(makeMesh('silo_front_door', makeRecessedPanel(L.doorW, L.doorH, L.doorD, 0.11 * S, 0.14 * S, 0.02 * S), matWood));
    doorPanel.position.set(0, vestBaseY + L.doorH * 0.5 + 0.04 * S, vestZ + 0.18 * S);
    animGroup.add(doorPanel);

    // Cross-braces & brass handle on front barn door
    const doorFaceZ = vestZ + 0.18 * S + L.doorD * 0.5 - 0.11 * S;
    makeStrutBetween('silo_door_brace_1', [-L.doorW * 0.34, vestBaseY + 0.22 * S, doorFaceZ], [L.doorW * 0.34, vestBaseY + L.doorH * 0.88, doorFaceZ], 0.032 * S, matWood, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('silo_door_brace_2', [L.doorW * 0.34, vestBaseY + 0.22 * S, doorFaceZ], [-L.doorW * 0.34, vestBaseY + L.doorH * 0.88, doorFaceZ], 0.032 * S, matWood, { parent: animGroup, embed: 0.015 * S });
    const doorHandle = makeMesh('silo_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.24 * S, 0.08 * S, 0.018 * S, 1, 2.5)), matBrass);
    doorHandle.position.set(L.doorW * 0.30, vestBaseY + L.doorH * 0.48, doorFaceZ + 0.05 * S);
    animGroup.add(doorHandle);

    // Concrete entry step clamped inside plinth
    const frontStep = makeMesh('silo_front_step', makeRoundedBox(L.doorW + 0.22 * S, 0.14 * S, 0.44 * S, 0.03 * S, 2, 2.5), matConcrete);
    frontStep.position.set(0, L.plinthH + 0.06 * S, vestZ + 0.36 * S);
    animGroup.add(frontStep);

    // Sloped front awning + iron brackets
    const awningY = vestBaseY + L.doorH + 0.34 * S;
    const awningMesh = markNamedPart(makeMesh('silo_door_awning', makeRoundedBox(L.doorW + 0.56 * S, 0.10 * S, 0.72 * S, 0.03 * S, 2, 2.4), matRoof));
    awningMesh.position.set(0, awningY, vestZ + 0.32 * S);
    awningMesh.rotation.x = 0.26;
    animGroup.add(awningMesh);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`silo_awning_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.doorW * 0.52), awningY - 0.42 * S, vestZ + 0.22 * S], [sgn * (L.doorW * 0.52), awningY - 0.04 * S, vestZ + 0.58 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    // Gooseneck barn lantern above awning
    const lantY = awningY + 0.38 * S;
    const rAtLant = evalSiloRadiusAtY(lantY);
    const gooseArm = makeMesh('silo_lantern_arm', makeTaperedTube([
        [0, lantY + 0.06 * S, rAtLant - 0.06 * S],
        [0, lantY + 0.22 * S, rAtLant + 0.26 * S],
        [0, lantY + 0.16 * S, rAtLant + 0.48 * S],
        [0, lantY - 0.02 * S, rAtLant + 0.52 * S]
    ], 0.026 * S, 10, 6, { capEnds: true }), matIron);
    animGroup.add(gooseArm);
    const shadePts = [
        [0, 0.14 * S],
        [0.06 * S, 0.14 * S],
        [0.20 * S, 0.02 * S],
        [0.18 * S, 0],
        [0, 0]
    ];
    const lantShade = markNamedPart(makeMesh('silo_front_lantern_shade', makeLatheProfile(shadePts, 14), matIron));
    lantShade.position.set(0, lantY - 0.14 * S, rAtLant + 0.52 * S);
    const lantBulb = makeMesh('silo_front_lantern_bulb', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matGlow, false);
    lantBulb.position.set(0, lantY - 0.18 * S, rAtLant + 0.52 * S);
    animGroup.add(lantShade, lantBulb);

    // 7. Painted Co-op Emblem Medallion & Level Gauge (512px Canvas Decals)
    const medY = Math.min(drumTopY - 0.65 * S, lantY + 0.88 * S);
    const rAtMed = evalSiloRadiusAtY(medY);
    const medPlate = markNamedPart(makeMesh('silo_coop_medallion', makeLatheProfile([
        [0, -0.05 * S], [L.rMedallion + 0.03 * S, -0.05 * S],
        [L.rMedallion + 0.03 * S, 0.04 * S], [L.rMedallion, 0.06 * S], [0, 0.06 * S]
    ], 20), matBrass));
    medPlate.rotation.x = Math.PI * 0.5;
    medPlate.position.set(0, medY, rAtMed + 0.02 * S);
    animGroup.add(medPlate);

    const coopMat = makeCanvasDecal('mat_silo_coop_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.emblemBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8B84B';
        ctx2d.lineWidth = w * 0.05;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        // Stylized golden wheat stalk
        ctx2d.strokeStyle = '#F6D365';
        ctx2d.lineWidth = w * 0.03;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.78);
        ctx2d.lineTo(w * 0.5, h * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F6D365';
        for (let k = 0; k < 4; k++) {
            const gy = h * (0.30 + k * 0.11);
            for (const s of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.ellipse(w * 0.5 + s * w * 0.09, gy, w * 0.07, h * 0.035, s * -0.55, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CO-OP', w * 0.5, h * 0.88, w * 0.66);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.16 });
    const decalDiam = L.rMedallion * 1.76;
    mountSurfaceDecal('silo_coop_emblem_decal', medPlate, coopMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // Level gauge plate on front-right drum flank
    const gaugeAng = 0.62;
    const gaugeY = drumBaseY + 1.55 * S;
    const rAtGauge = evalSiloRadiusAtY(gaugeY);
    const gaugeBox = makeMesh('silo_level_gauge_box', makeRoundedBox(0.34 * S, 0.76 * S, 0.12 * S, 0.025 * S, 2, 2.5), matIron);
    gaugeBox.position.set(Math.sin(gaugeAng) * (rAtGauge + 0.02 * S), gaugeY, Math.cos(gaugeAng) * (rAtGauge + 0.02 * S));
    gaugeBox.rotation.y = gaugeAng;
    animGroup.add(gaugeBox);

    const gaugeMat = makeCanvasDecal('mat_silo_gauge_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#43B86A';
        ctx2d.fillRect(w * 0.24, h * 0.28, w * 0.24, h * 0.58);
        ctx2d.fillStyle = '#F2C94C';
        ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.24, h * 0.12);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx2d.textAlign = 'left';
        ctx2d.fillText('85%', w * 0.55, h * 0.36, w * 0.36);
        ctx2d.fillText('GRAIN', w * 0.55, h * 0.62, w * 0.36);
    }, { width: 256, height: 512, roughness: 0.24, metalness: 0.12 });
    mountSurfaceDecal('silo_level_gauge_decal', gaugeBox, gaugeMat, [0.26 * S, 0.64 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Back-3/4 Service Hatch & Electrical Control Panel (-Z detail)
    const backY = drumBaseY + 1.05 * S;
    const rAtBack = evalSiloRadiusAtY(backY);
    const backHatch = markNamedPart(makeMesh('silo_back_cleanout_hatch', makeRecessedPanel(0.74 * S, 0.88 * S, 0.24 * S, 0.09 * S, 0.10 * S, 0.02 * S), matBand));
    backHatch.position.set(0, backY, -(rAtBack + 0.02 * S));
    backHatch.rotation.y = Math.PI;
    animGroup.add(backHatch);

    const ctrlAng = Math.PI - 0.48;
    const ctrlY = drumBaseY + 1.38 * S;
    const rAtCtrl = evalSiloRadiusAtY(ctrlY);
    const ctrlBox = makeMesh('silo_control_cabinet', makeRoundedBox(0.46 * S, 0.62 * S, 0.22 * S, 0.03 * S, 2, 2.5), matIron);
    ctrlBox.position.set(Math.sin(ctrlAng) * (rAtCtrl + 0.05 * S), ctrlY, Math.cos(ctrlAng) * (rAtCtrl + 0.05 * S));
    ctrlBox.rotation.y = ctrlAng;
    animGroup.add(ctrlBox);
    const ctrlLed = makeMesh('silo_control_led', makeSmoothBlob(0.035 * S, { wSeg: 8, hSeg: 6, amp: 0.01 }), matGlow, false);
    ctrlLed.position.set(Math.sin(ctrlAng) * (rAtCtrl + 0.17 * S), ctrlY + 0.16 * S, Math.cos(ctrlAng) * (rAtCtrl + 0.17 * S));
    animGroup.add(ctrlLed);

    // 9. Side Access Ladder & Safety Cage (-X flank)
    const ladStartY = L.plinthH + 0.16 * S;
    const ladEndY = drumTopY + 0.34 * S;
    const ladHalfW = 0.24 * S;
    const ladStandOff = 0.22 * S;
    for (const sgn of [-1, 1]) {
        const railPts = [
            [-(evalSiloRadiusAtY(ladStartY) + ladStandOff), ladStartY, sgn * ladHalfW],
            [-(evalSiloRadiusAtY(drumBaseY + L.drumH * 0.5) + ladStandOff), drumBaseY + L.drumH * 0.5, sgn * ladHalfW],
            [-(L.rSiloTop + ladStandOff), ladEndY, sgn * ladHalfW],
            [-(L.rSiloTop - 0.12 * S), ladEndY + 0.14 * S, sgn * ladHalfW]
        ];
        const rail = markNamedPart(makeMesh(`silo_ladder_rail_${sgn > 0 ? 'f' : 'b'}`, makeTaperedTube(railPts, 0.026 * S, 12, 6, { capEnds: true }), matIron));
        animGroup.add(rail);
    }
    const rungCount = Math.max(10, Math.round((ladEndY - ladStartY) / (0.42 * S)));
    for (let i = 0; i < rungCount; i++) {
        const ry = ladStartY + 0.18 * S + (i / (rungCount - 1)) * (ladEndY - ladStartY - 0.28 * S);
        const rx = -(evalSiloRadiusAtY(ry) + ladStandOff);
        makeStrutBetween(`silo_ladder_rung_${i + 1}`, [rx, ry, -ladHalfW], [rx, ry, ladHalfW], 0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        if (i % 4 === 0) {
            for (const sgn of [-1, 1]) {
                makeStrutBetween(`silo_ladder_bracket_${i + 1}_${sgn > 0 ? 'f' : 'b'}`, [rx, ry, sgn * ladHalfW], [-(evalSiloRadiusAtY(ry) - 0.08 * S), ry, sgn * ladHalfW], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            }
        }
    }
    // Safety cage hoops along upper half of ladder
    const cageStartY = drumBaseY + L.drumH * 0.44;
    const cageHoopCount = 4;
    for (let c = 0; c < cageHoopCount; c++) {
        const cy = cageStartY + (c / (cageHoopCount - 1)) * (drumTopY - cageStartY - 0.16 * S);
        const baseX = -(evalSiloRadiusAtY(cy) + ladStandOff);
        const cagePts = [];
        for (let k = 0; k <= 8; k++) {
            const ang = -Math.PI * 0.5 + (k / 8) * Math.PI;
            cagePts.push([baseX - Math.cos(ang) * 0.34 * S, cy, Math.sin(ang) * 0.30 * S]);
        }
        const cageHoop = makeMesh(`silo_ladder_cage_${c + 1}`, makeTaperedTube(cagePts, 0.018 * S, 10, 6, { capEnds: true }), matIron);
        animGroup.add(cageHoop);
    }

    // 10. Hero Asymmetric Grain Auger Conveyor, Intake Hopper & Unloading Chute (+X flank)
    if (hasAugerAndChute) {
        const hopX = L.rSiloBot + 0.56 * S;
        const hopZ = 0.26 * S;
        const hopBaseY = L.plinthH - 0.02 * S;
        const hopPts = [
            [0, hopBaseY],
            [0.34 * S, hopBaseY],
            [0.36 * S, hopBaseY + 0.48 * S],
            [0.46 * S, hopBaseY + 0.82 * S],
            [0.42 * S, hopBaseY + 0.86 * S],
            [0.34 * S, hopBaseY + 0.72 * S],
            [0, hopBaseY + 0.72 * S]
        ];
        const hopper = markNamedPart(makeMesh('silo_intake_hopper', makeLatheProfile(hopPts, 16), matBand));
        hopper.position.set(hopX, 0, hopZ);
        animGroup.add(hopper);

        const grainMound = makeMesh('silo_hopper_grain', makeSmoothBlob(0.34 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0 }), matGrain);
        grainMound.position.set(hopX, hopBaseY + 0.74 * S, hopZ);
        animGroup.add(grainMound);

        // Diagonal auger pipe rising from intake hopper to roof fill hatch
        const augerPts = [
            [hopX, hopBaseY + 0.46 * S, hopZ],
            [hopX + 0.06 * S, drumBaseY + L.drumH * 0.45, hopZ * 0.55],
            [L.rSiloTop + 0.42 * S, drumTopY + 0.24 * S, 0.06 * S],
            [L.rSiloTop * 0.62, drumTopY + L.roofH * 0.66, 0.02 * S],
            [L.rSiloTop * 0.42, drumTopY + L.roofH * 0.48, 0.02 * S]
        ];
        const augerPipe = markNamedPart(makeMesh('silo_auger_pipe', makeTaperedTube(augerPts, L.rPipe, 18, 10, { capEnds: true }), matRoof));
        animGroup.add(augerPipe);

        // Auger motor housing at hopper base
        const motorBox = makeMesh('silo_auger_motor', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, 2.4)), matIron);
        motorBox.position.set(hopX + 0.24 * S, hopBaseY + 0.32 * S, hopZ);
        animGroup.add(motorBox);

        // Twin A-frame structural struts bracing auger pipe to silo drum
        for (const [si, frac] of [[1, 0.38], [2, 0.78]]) {
            const sy = drumBaseY + L.drumH * frac;
            const px = hopX + (L.rSiloTop + 0.42 * S - hopX) * frac;
            const pz = hopZ * (1 - frac * 0.8);
            const rDrum = evalSiloRadiusAtY(sy);
            makeStrutBetween(`silo_auger_brace_${si}_a`, [rDrum - 0.08 * S, sy - 0.18 * S, pz + 0.24 * S], [px, sy, pz], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`silo_auger_brace_${si}_b`, [rDrum - 0.08 * S, sy - 0.18 * S, pz - 0.24 * S], [px, sy, pz], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        }

        // Gravity unloading chute + wooden sack pallet + 3 burlap grain sacks (+X / -Z quadrant, clamped inside plinth)
        const chuteY = drumBaseY + 1.38 * S;
        const chuteX = evalSiloRadiusAtY(chuteY);
        const chutePts = [
            [chuteX - 0.12 * S, chuteY + 0.12 * S, -0.56 * S],
            [chuteX + 0.38 * S, chuteY - 0.18 * S, -0.74 * S],
            [chuteX + 0.56 * S, chuteY - 0.46 * S, -0.82 * S]
        ];
        const unloadChute = markNamedPart(makeMesh('silo_unloading_chute', makeTaperedTube(chutePts, [0.16 * S, 0.14 * S, 0.12 * S], 10, 8, { capEnds: true }), matBand));
        animGroup.add(unloadChute);

        const palX = L.rSiloBot + 0.42 * S;
        const palZ = -0.82 * S;
        const pallet = markNamedPart(makeMesh('silo_sack_pallet', makeRoundedBox(0.84 * S, 0.12 * S, 0.76 * S, 0.025 * S, 1, 2.5), matWood));
        pallet.position.set(palX, L.plinthH + 0.05 * S, palZ);
        animGroup.add(pallet);

        const sackGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92 });
        for (const [bi, bx, by, bz, ry] of [
            [1, palX - 0.14 * S, L.plinthH + 0.24 * S, palZ + 0.12 * S, 0.35],
            [2, palX + 0.16 * S, L.plinthH + 0.24 * S, palZ - 0.10 * S, -0.45],
            [3, palX + 0.02 * S, L.plinthH + 0.46 * S, palZ + 0.02 * S, 0.82]
        ]) {
            const sack = makeMesh(`silo_grain_sack_${bi}`, sackGeo, matBurlap);
            sack.position.set(bx, by, bz);
            sack.rotation.y = ry;
            animGroup.add(sack);
        }
        sackGeo.dispose();
    }

    // 11. Grounded Vinyl Grass Tufts (clamped strictly inside plinth)
    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.12 });
    for (const [gi, gx, gz] of [
        [1, -1.32 * S, 1.16 * S],
        [2, 1.26 * S, 1.22 * S],
        [3, -1.18 * S, -1.24 * S]
    ]) {
        const tuft = makeMesh(`silo_grass_tuft_${gi}`, bushGeo, matGrass);
        tuft.position.set(gx, L.plinthH + 0.13 * S, gz);
        animGroup.add(tuft);
    }
    bushGeo.dispose();

    // 12. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, vestZ + 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, ventTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasAugerAndChute) {
        addSocket('wall_mount', animGroup, [L.rSiloBot + 0.56 * S, L.plinthH + 0.86 * S, 0.26 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port', 'prop_small'] });
    }

    addAutoCollider([plinthMesh, foundMesh, drumMesh], { name: 'col_silo_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ventMesh], { name: 'col_silo_roof', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}