// Asset: tall_storage_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Grid-locked 2x2m farm diorama grain silo with corrugated drum, ribbed/conical roof,
// caged ladder, front recessed hatch, rear sensor conduits, and optional grain auger assembly.

export const meta = {
    id: 'tall_storage_silo',
    name: 'Tall Storage Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['silo', 'storage', 'farm', 'grain', 'tower', 'agriculture', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_red', options: ['galvanized_red', 'harvest_cobalt', 'sage_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        siloHeight: { type: 'number', group: 'proportion', default: 3.8, min: 3.0, max: 4.6, step: 0.2 },
        siloRadius: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.66, step: 0.02 },
        roofStyle: { type: 'select', group: 'structure', default: 'ribbed_dome', options: ['ribbed_dome', 'conical_cap'] },
        hasAugerAndCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Barn Silo',
            values: { colorway: 'galvanized_red', accentColor: '', siloHeight: 3.8, siloRadius: 0.62, roofStyle: 'ribbed_dome', hasAugerAndCage: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Conical Bin',
            values: { colorway: 'galvanized_red', accentColor: '', siloHeight: 3.0, siloRadius: 0.54, roofStyle: 'conical_cap', hasAugerAndCage: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Harvest Tower',
            values: { colorway: 'harvest_cobalt', accentColor: '', siloHeight: 4.6, siloRadius: 0.66, roofStyle: 'ribbed_dome', hasAugerAndCage: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Silo',
            values: { colorway: 'sage_copper', accentColor: '#FF9E2C', siloHeight: 3.8, siloRadius: 0.64, roofStyle: 'ribbed_dome', hasAugerAndCage: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Steep Cone Feed Tower',
            values: { colorway: 'harvest_cobalt', accentColor: '#FF9E2C', siloHeight: 4.2, siloRadius: 0.58, roofStyle: 'conical_cap', hasAugerAndCage: true, nightMode: false }
        }
    },
    relatedAssets: ['red_timber_barn', 'wooden_windmill_tower', 'farm_tractor_rig', 'hay_bale_storage_shed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_red', 'harvest_cobalt', 'sage_copper'], 'galvanized_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const siloHeight = clamp(options.siloHeight, 3.0, 4.6, 3.8);
    const siloRadius = clamp(options.siloRadius, 0.54, 0.66, 0.62);
    const roofStyle = pick(options.roofStyle, ['ribbed_dome', 'conical_cap'], 'ribbed_dome');
    const hasAugerAndCage = options.hasAugerAndCage !== undefined ? Boolean(options.hasAugerAndCage) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, siloHeight, siloRadius, roofStyle, hasAugerAndCage, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_red: { drum: '#B8C4D0', roof: '#C93B4B', band: '#A8323E', steel: '#4A525D', stone: '#7A828E', wood: '#8E6238', glow: '#FF9E2C' },
        harvest_cobalt: { drum: '#C2CCD6', roof: '#2F6FD6', band: '#2456A8', steel: '#3E4652', stone: '#737B87', wood: '#885C34', glow: '#FFBE42' },
        sage_copper: { drum: '#B6C4BA', roof: '#B86B3B', band: '#3B7A57', steel: '#464E56', stone: '#767E78', wood: '#7D5430', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSilo = siloRadius;
    const rTop = rSilo * 0.965;
    const plinthH = 0.20;
    const baseRingH = 0.24;
    const drumBaseY = plinthH + baseRingH - 0.03;
    const drumH = siloHeight - baseRingH;
    const roofBaseY = drumBaseY + drumH - 0.03;
    const domeH = roofStyle === 'conical_cap' ? rSilo * 1.12 : rSilo * 0.92;
    const rDome = rTop + (roofStyle === 'conical_cap' ? 0.075 : 0.055);
    const rBase = Math.min(0.74, rSilo + 0.08);
    const rCupola = rSilo * 0.24;
    const rAuger = 0.058;

    const L = strictLayout({
        plinthW: 2.0,
        plinthH,
        plinthD: 2.0,
        baseRingH,
        drumBaseY,
        drumH,
        roofBaseY,
        domeH,
        rSilo,
        rTop,
        rDome,
        rBase,
        rCupola,
        rAuger,
        cupolaBaseY: roofBaseY + domeH - 0.04,
        cupolaH: 0.30,
        hatchY: drumBaseY + 0.44,
        ladderX: Math.min(0.78, rSilo + 0.10),
        cageOuterX: Math.min(0.90, rSilo + 0.23),
        augerHopperX: -Math.min(0.78, rSilo + 0.14),
        augerHopperZ: 0.24
    });

    const evalDrumR = (y) => {
        const t = Math.max(0, Math.min(1, (y - L.drumBaseY) / L.drumH));
        return L.rSilo + (L.rTop - L.rSilo) * t;
    };

    const matStone = makeMat('mat_silo_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDrum = makeMat('mat_silo_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matRoof = makeMat('mat_silo_roof', 'secondary_trim', {
        color: pal.roof, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.76
    });
    const matBand = makeMat('mat_silo_band', 'cloth_accent', {
        color: pal.band, roughness: 0.46, metalness: 0.14
    });
    const matSteel = makeMat('mat_silo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_silo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matGrass = makeMat('mat_silo_grass', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_drum) matByName.mat_silo_drum.color.set(p.drum);
        if (matByName.mat_silo_roof) matByName.mat_silo_roof.color.set(p.roof);
        if (matByName.mat_silo_band) matByName.mat_silo_band.color.set(p.band);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_stone) matByName.mat_silo_stone.color.set(p.stone);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.24);
            setNightEmissive(matByName.mat_silo_glow, g, 1.45);
        }
    });

    // 1. Grid-locked 2.000 x 2.000 m plinth + concrete foundation ring
    const plinth = markNamedPart(makeMesh('silo_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const concretePad = makeMesh('silo_concrete_pad', makeRoundedBox(1.76, 0.04, 1.76, 0.02, 1, 2.5), matStone);
    concretePad.position.set(0, L.plinthH + 0.01, 0);
    animGroup.add(concretePad);

    const baseRingGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseRingH * 0.72],
        [L.rBase - 0.03, L.baseRingH],
        [0, L.baseRingH]
    ], 24);
    const baseRing = markNamedPart(makeMesh('silo_foundation_ring', baseRingGeo, matStone));
    baseRing.position.set(0, L.plinthH - 0.01, 0);
    animGroup.add(baseRing);

    // 2. Corrugated main storage drum (watertight lathe profile with stepped seams)
    const drumPts = [[0, 0], [L.rSilo, 0]];
    const courseCount = 6;
    for (let i = 0; i < courseCount; i++) {
        const t0 = i / courseCount;
        const t1 = (i + 1) / courseCount;
        const y0 = t0 * L.drumH;
        const y1 = t1 * L.drumH;
        const r0 = L.rSilo + (L.rTop - L.rSilo) * t0;
        const r1 = L.rSilo + (L.rTop - L.rSilo) * t1;
        const yMid = y0 + (y1 - y0) * 0.5;
        const rMid = (r0 + r1) * 0.5 + 0.008;
        drumPts.push([r0, y0 + 0.02], [rMid, yMid], [r1 - 0.006, y1 - 0.015], [r1, y1]);
    }
    drumPts.push([0, L.drumH]);
    const drumMesh = markNamedPart(makeMesh('silo_main_drum', makeLatheProfile(drumPts, 28), matDrum));
    drumMesh.position.set(0, L.drumBaseY, 0);
    animGroup.add(drumMesh);

    // 3. Horizontal tension bands & chunky bolt-lug tensioners
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.075, 0.055, 0.012, 1, 2.5));
    const bandFracs = [0.14, 0.34, 0.54, 0.74, 0.92];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const by = L.drumBaseY + L.drumH * bandFracs[bi];
        const rAt = evalDrumR(by);
        const rOut = rAt + 0.022;
        const bandH = bi === 4 ? 0.085 : 0.058;
        const bandMat = (bi === 1 || bi === 4) ? matBand : matSteel;
        const bandGeo = makeLatheProfile([
            [0, -bandH * 0.5],
            [rOut - 0.008, -bandH * 0.5],
            [rOut, -bandH * 0.25],
            [rOut, bandH * 0.25],
            [rOut - 0.008, bandH * 0.5],
            [0, bandH * 0.5]
        ], 24);
        const bandMesh = makeMesh(`silo_tension_band_${bi + 1}`, bandGeo, bandMat);
        bandMesh.position.set(0, by, 0);
        animGroup.add(bandMesh);

        for (const ang of [0.55, -0.55]) {
            const lug = makeMesh(`silo_band_lug_${bi + 1}_${ang > 0 ? 'l' : 'r'}`, lugGeo, matSteel);
            lug.position.set(Math.sin(ang) * (rOut + 0.005), by, Math.cos(ang) * (rOut + 0.005));
            lug.rotation.y = ang;
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    // 4. Roof cap (ribbed dome vs conical cap) + radial standing-seam ribs
    const roofPts = [[0, 0], [L.rDome, 0], [L.rDome, 0.055]];
    if (roofStyle === 'conical_cap') {
        roofPts.push([L.rDome - 0.02, 0.08], [L.rCupola * 0.85, L.domeH], [0, L.domeH]);
    } else {
        const domeSteps = 10;
        for (let k = 1; k <= domeSteps; k++) {
            const u = k / domeSteps;
            const phi = u * (Math.PI * 0.5);
            const rx = Math.cos(phi) * L.rDome;
            const ry = 0.055 + Math.sin(phi) * (L.domeH - 0.055);
            roofPts.push([Math.max(0, rx), ry]);
        }
        roofPts.push([0, L.domeH]);
    }
    const roofMesh = markNamedPart(makeMesh('silo_roof_cap', makeLatheProfile(roofPts, 28), matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ribCount = 8;
    for (let ri = 0; ri < ribCount; ri++) {
        const ang = (ri / ribCount) * Math.PI * 2 + Math.PI / 8;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        if (roofStyle === 'conical_cap') {
            makeStrutBetween(
                `silo_roof_rib_${ri + 1}`,
                [sa * (L.rDome - 0.015), L.roofBaseY + 0.06, ca * (L.rDome - 0.015)],
                [sa * (L.rCupola * 0.9), L.roofBaseY + L.domeH - 0.01, ca * (L.rCupola * 0.9)],
                [0.018, 0.014], matSteel, { parent: animGroup, embed: 0.015, radialSeg: 6 }
            );
        } else {
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = 0.05 + (k / 6) * 0.78;
                const phi = u * (Math.PI * 0.5);
                const rCur = Math.cos(phi) * L.rDome + 0.008;
                const yCur = L.roofBaseY + 0.055 + Math.sin(phi) * (L.domeH - 0.055);
                ribPts.push([sa * rCur, yCur, ca * rCur]);
            }
            const ribMesh = makeMesh(`silo_roof_rib_${ri + 1}`, makeTaperedTube(ribPts, [0.018, 0.015, 0.013], 10, 6), matSteel);
            animGroup.add(ribMesh);
        }
    }

    // 5. Top ventilator cupola, beacon light, lightning finial & roof safety rail
    const cupolaBase = markNamedPart(makeMesh('silo_cupola_base', makeLatheProfile([
        [0, 0], [L.rCupola, 0], [L.rCupola, L.cupolaH * 0.55], [L.rCupola * 0.88, L.cupolaH * 0.65], [0, L.cupolaH * 0.65]
    ], 16), matSteel));
    cupolaBase.position.set(0, L.cupolaBaseY, 0);
    animGroup.add(cupolaBase);

    const cupolaCap = makeMesh('silo_cupola_cap', makeLatheProfile([
        [0, 0], [L.rCupola * 1.24, 0], [L.rCupola * 1.24, 0.035], [L.rCupola * 0.35, 0.14], [0, 0.16]
    ], 16), matRoof);
    cupolaCap.position.set(0, L.cupolaBaseY + L.cupolaH * 0.58, 0);
    animGroup.add(cupolaCap);

    const beaconBaseY = L.cupolaBaseY + L.cupolaH * 0.58 + 0.14;
    const beaconBulb = markNamedPart(makeMesh('silo_roof_beacon', makeLatheProfile([
        [0, 0], [0.042, 0], [0.048, 0.04], [0.036, 0.08], [0, 0.095]
    ], 12), matGlow, false));
    beaconBulb.position.set(0, beaconBaseY, 0);
    animGroup.add(beaconBulb);

    makeStrutBetween('silo_lightning_rod', [0, beaconBaseY + 0.07, 0], [0, beaconBaseY + 0.36, 0], [0.012, 0.005], matSteel, { parent: animGroup, embed: 0.015, radialSeg: 6 });

    const railR = L.rDome * 0.64;
    const railY = L.roofBaseY + (roofStyle === 'conical_cap' ? L.domeH * 0.42 : L.domeH * 0.72);
    const railRingPts = [];
    for (let k = 0; k <= 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        railRingPts.push([Math.sin(ang) * railR, railY + 0.18, Math.cos(ang) * railR]);
    }
    const roofRail = makeMesh('silo_roof_guardrail', makeTaperedTube(railRingPts, 0.014, 24, 6, { closed: true }), matSteel);
    animGroup.add(roofRail);

    for (let pi = 0; pi < 4; pi++) {
        const ang = (pi / 4) * Math.PI * 2 + Math.PI / 4;
        makeStrutBetween(
            `silo_roof_post_${pi + 1}`,
            [Math.sin(ang) * railR, railY - 0.06, Math.cos(ang) * railR],
            [Math.sin(ang) * railR, railY + 0.18, Math.cos(ang) * railR],
            0.014, matSteel, { parent: animGroup, embed: 0.02, radialSeg: 6 }
        );
    }

    const roofHatch = makeMesh('silo_roof_hatch', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.07, 0.24, 0.018, 1, 2.5)), matSteel);
    roofHatch.position.set(0.18, railY + 0.02, 0.20);
    roofHatch.rotation.set(0.32, 0.4, -0.22);
    animGroup.add(roofHatch);

    // 6. Front (+Z) recessed steel service hatch, gooseneck lamp & farm stencil plaque
    const rHatchWall = evalDrumR(L.hatchY);
    const hatchHousing = makeMesh('silo_hatch_housing', makeRoundedBox(0.48, 0.64, 0.22, 0.025, 2, 2.5), matSteel);
    hatchHousing.position.set(0, L.hatchY, rHatchWall - 0.02);
    animGroup.add(hatchHousing);

    const frontHatch = markNamedPart(makeMesh('silo_front_hatch', makeRecessedPanel(0.42, 0.56, 0.10, 0.045, 0.055, 0.012), matBand));
    frontHatch.position.set(0, L.hatchY, rHatchWall + 0.12);
    animGroup.add(frontHatch);

    for (const dy of [-0.16, 0.16]) {
        const hinge = makeMesh(`silo_hatch_hinge_${dy > 0 ? 'top' : 'bot'}`, makeRoundedBox(0.05, 0.09, 0.05, 0.01, 1, 2.5), matSteel);
        hinge.position.set(-0.20, L.hatchY + dy, rHatchWall + 0.16);
        animGroup.add(hinge);
    }

    const latchWheel = makeMesh('silo_hatch_wheel', makeLatheProfile([
        [0, 0], [0.055, 0], [0.055, 0.025], [0, 0.025]
    ], 12), matSteel);
    latchWheel.rotation.x = Math.PI * 0.5;
    latchWheel.position.set(0.11, L.hatchY, rHatchWall + 0.155);
    animGroup.add(latchWheel);

    const frontStep = makeMesh('silo_front_step', makeRoundedBox(0.56, 0.12, 0.22, 0.02, 1, 2.5), matStone);
    frontStep.position.set(0, L.plinthH + 0.06, Math.min(0.81, L.rBase + 0.06));
    animGroup.add(frontStep);

    const lampY = L.hatchY + 0.52;
    const rLampWall = evalDrumR(lampY);
    const lampArmPts = [
        [0, lampY, rLampWall - 0.03],
        [0, lampY + 0.06, rLampWall + 0.08],
        [0, lampY + 0.04, rLampWall + 0.16],
        [0, lampY - 0.02, rLampWall + 0.18]
    ];
    animGroup.add(makeMesh('silo_lamp_bracket', makeTaperedTube(lampArmPts, 0.016, 10, 6), matSteel));
    const lampShade = makeMesh('silo_lamp_shade', makeLatheProfile([
        [0, 0], [0.095, 0], [0.055, 0.065], [0.028, 0.085], [0, 0.085]
    ], 14), matRoof);
    lampShade.position.set(0, lampY - 0.09, rLampWall + 0.18);
    animGroup.add(lampShade);
    const lampBulb = makeMesh('silo_lamp_bulb', makeLatheProfile([
        [0, 0], [0.036, 0.015], [0.038, 0.045], [0, 0.065]
    ], 10), matGlow, false);
    lampBulb.position.set(0, lampY - 0.11, rLampWall + 0.18);
    animGroup.add(lampBulb);

    const signY = L.drumBaseY + L.drumH * 0.64;
    const rSignWall = evalDrumR(signY);
    const signPlate = markNamedPart(makeMesh('silo_front_sign_plate', makeRoundedBox(0.58, 0.34, 0.08, 0.016, 2, 2.5), matSteel));
    signPlate.position.set(0, signY, rSignWall + 0.015);
    animGroup.add(signPlate);

    const siloSignMat = makeCanvasDecal('mat_silo_front_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2EAD9';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.roof;
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.roof;
        ctx2d.fillRect(36, 36, w - 72, 68);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAIN SILO', w * 0.5, 72, w - 96);
        ctx2d.fillStyle = '#2E343D';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.fillText('NO. 04', w * 0.5, h * 0.64, w - 96);
    }, { width: 512, height: 320, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('silo_front_sign_decal', signPlate, siloSignMat, [0.50, 0.28], { face: '+z', surfaceOffset: 0.005, parent: animGroup });

    // 7. Right (+X) steel service ladder + optional safety cage hoops
    const ladBotY = L.plinthH + 0.02;
    const ladTopY = L.roofBaseY + 0.26;
    const ladHalfW = 0.12;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `silo_ladder_rail_${sgn > 0 ? 'f' : 'b'}`,
            [L.ladderX, ladBotY, sgn * ladHalfW],
            [L.ladderX, ladTopY, sgn * ladHalfW],
            0.016, matSteel, { parent: animGroup, embed: 0.015, radialSeg: 6 }
        );
    }
    const rungCount = Math.max(8, Math.round((ladTopY - ladBotY) / 0.34));
    for (let ri = 0; ri < rungCount; ri++) {
        const ry = ladBotY + 0.24 + (ri / rungCount) * (ladTopY - ladBotY - 0.34);
        makeStrutBetween(
            `silo_ladder_rung_${ri + 1}`,
            [L.ladderX, ry, -ladHalfW],
            [L.ladderX, ry, ladHalfW],
            0.011, matSteel, { parent: animGroup, embed: 0.012, radialSeg: 6 }
        );
    }
    for (let bi = 0; bi < 4; bi++) {
        const by = L.drumBaseY + 0.35 + (bi / 3) * (L.drumH - 0.65);
        const rWall = evalDrumR(by);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `silo_ladder_bracket_${bi + 1}_${sgn > 0 ? 'f' : 'b'}`,
                [rWall - 0.04, by, sgn * ladHalfW],
                [L.ladderX, by, sgn * ladHalfW],
                0.012, matSteel, { parent: animGroup, embed: 0.012, radialSeg: 6 }
            );
        }
    }

    if (hasAugerAndCage) {
        const cageStartY = L.drumBaseY + L.drumH * 0.42;
        const cageEndY = L.roofBaseY + 0.10;
        const hoopCount = 4;
        const hoopRadius = Math.min(0.14, L.cageOuterX - L.ladderX);
        for (let hi = 0; hi < hoopCount; hi++) {
            const hy = cageStartY + (hi / (hoopCount - 1)) * (cageEndY - cageStartY);
            const hoopPts = [];
            for (let k = 0; k <= 8; k++) {
                const ang = -Math.PI * 0.5 + (k / 8) * Math.PI;
                hoopPts.push([L.ladderX + Math.cos(ang) * hoopRadius, hy, Math.sin(ang) * (ladHalfW + 0.04)]);
            }
            animGroup.add(makeMesh(`silo_cage_hoop_${hi + 1}`, makeTaperedTube(hoopPts, 0.011, 12, 6), matSteel));
        }
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `silo_cage_spine_${sgn > 0 ? 'f' : 'b'}`,
                [L.ladderX + hoopRadius * 0.88, cageStartY, sgn * 0.08],
                [L.ladderX + hoopRadius * 0.88, cageEndY, sgn * 0.08],
                0.010, matSteel, { parent: animGroup, embed: 0.012, radialSeg: 6 }
            );
        }

        // 8. Left (-X) asymmetric grain auger pipe, intake hopper, discharge chute & grain crate
        const hopperBox = markNamedPart(makeMesh('silo_intake_hopper', makeRecessedPanel(0.24, 0.34, 0.24, 0.03, 0.08, 0.012, { upAxis: '+y' }), matBand));
        hopperBox.position.set(L.augerHopperX, L.plinthH + 0.18, L.augerHopperZ);
        animGroup.add(hopperBox);

        const augerTopPos = [-L.rTop * 0.54, L.roofBaseY + L.domeH * 0.64, 0.10];
        const augerBotPos = [L.augerHopperX, L.plinthH + 0.30, L.augerHopperZ];
        makeStrutBetween('silo_auger_pipe', augerBotPos, augerTopPos, L.rAuger, matSteel, { parent: animGroup, embed: 0.03, radialSeg: 10 });

        const augerElbow = makeMesh('silo_auger_elbow', makeRoundedBox(0.16, 0.16, 0.16, 0.03, 1, 2.5), matBand);
        augerElbow.position.set(augerTopPos[0] + 0.03, augerTopPos[1] - 0.02, augerTopPos[2]);
        animGroup.add(augerElbow);

        for (const frac of [0.35, 0.72]) {
            const ax = augerBotPos[0] + (augerTopPos[0] - augerBotPos[0]) * frac;
            const ay = augerBotPos[1] + (augerTopPos[1] - augerBotPos[1]) * frac;
            const az = augerBotPos[2] + (augerTopPos[2] - augerBotPos[2]) * frac;
            const rWall = evalDrumR(ay);
            makeStrutBetween(
                `silo_auger_brace_${frac > 0.5 ? 'top' : 'bot'}`,
                [-rWall + 0.04, ay, az],
                [ax, ay, az],
                0.018, matSteel, { parent: animGroup, embed: 0.015, radialSeg: 6 }
            );
        }

        const chuteY = L.drumBaseY + 0.56;
        const rChuteWall = evalDrumR(chuteY);
        makeStrutBetween(
            'silo_discharge_chute',
            [-rChuteWall + 0.06, chuteY, -0.24],
            [-Math.min(0.84, rChuteWall + 0.18), chuteY - 0.22, -0.24],
            [0.068, 0.052], matSteel, { parent: animGroup, embed: 0.02, radialSeg: 8 }
        );

        const crateMesh = markNamedPart(makeMesh('silo_grain_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.24, 0.30, 0.02, 2, 2.5)), matWood));
        crateMesh.position.set(-Math.min(0.74, L.rBase + 0.02), L.plinthH + 0.13, -0.24);
        animGroup.add(crateMesh);
    }

    // 9. Back (-Z) 4-view detail: sensor conduits, control box, pressure dial & rear curb
    const backConduitZ = -(L.rSilo + 0.055);
    for (const sx of [-0.14, 0.14]) {
        makeStrutBetween(
            `silo_back_conduit_${sx > 0 ? 'l' : 'r'}`,
            [sx, L.plinthH + 0.04, backConduitZ],
            [sx, L.drumBaseY + L.drumH * 0.84, backConduitZ],
            0.022, matSteel, { parent: animGroup, embed: 0.02, radialSeg: 6 }
        );
    }
    const backJunction = markNamedPart(makeMesh('silo_back_junction', makeRoundedBox(0.38, 0.32, 0.14, 0.02, 2, 2.5), matSteel));
    backJunction.position.set(0, L.drumBaseY + 0.85, -(evalDrumR(L.drumBaseY + 0.85) + 0.04));
    animGroup.add(backJunction);

    const dialMat = makeCanvasDecal('mat_silo_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F0E4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#383E48';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        for (let t = 0; t < 12; t++) {
            const a = (t / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.32, h * 0.5 + Math.sin(a) * h * 0.32);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.strokeStyle = t >= 9 ? '#C93B4B' : '#383E48';
            ctx2d.lineWidth = 8;
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.68, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.10 });
    mountSurfaceDecal('silo_pressure_dial_decal', backJunction, dialMat, [0.18, 0.18], { face: '-z', shape: 'circle', surfaceOffset: 0.005, parent: animGroup });

    const rearCurb = makeMesh('silo_rear_curb', makeRoundedBox(0.66, 0.11, 0.14, 0.02, 1, 2.5), matWood);
    rearCurb.position.set(0, L.plinthH + 0.06, -Math.min(0.83, L.rBase + 0.08));
    animGroup.add(rearCurb);

    // 10. Grounded corner foliage tufts (strictly inside +/-0.88m)
    const tuftGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [ti, tx, tz] of [[1, 0.72, 0.72], [2, -0.72, -0.72]]) {
        const tuft = makeMesh(`silo_corner_tuft_${ti}`, tuftGeo, matGrass);
        tuft.position.set(tx, L.plinthH + 0.08, tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 11. Standard sockets & analytical physics colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(0.90, L.rBase + 0.14)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, beaconBaseY + 0.38, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('discharge_port', animGroup, [-Math.min(0.86, L.rSilo + 0.20), L.drumBaseY + 0.34, -0.24], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([drumMesh, roofMesh], { name: 'col_silo_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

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