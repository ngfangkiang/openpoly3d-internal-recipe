// Asset: farm_grain_silo | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi 2x2m Grid-Locked Farm Grain Silo with Rotating Roof Turbine Vent, Recessed Loading Door, Ladder Safety Cage & Grain Auger Chute.

export const meta = {
    id: 'farm_grain_silo',
    name: 'Farm Grain Silo',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_vent', 'equippable_sockets'],
    sceneTags: ['farm', 'silo', 'grain', 'agriculture', 'building', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'barn_red', options: ['barn_red', 'galvanized_steel', 'harvest_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.9, min: 3.0, max: 4.8, step: 0.3 },
        towerRadius: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.66, step: 0.04 },
        hasChuteAndCage: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'ribbed_dome', options: ['ribbed_dome', 'conical_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Classic Barn Red Silo', values: { colorway: 'barn_red', accentColor: '', towerHeight: 3.9, towerRadius: 0.62, hasChuteAndCage: true, roofStyle: 'ribbed_dome', nightMode: false } },
        compact_min: { label: 'Compact Steel Silo', values: { colorway: 'galvanized_steel', accentColor: '', towerHeight: 3.0, towerRadius: 0.54, hasChuteAndCage: false, roofStyle: 'conical_cap', nightMode: false } },
        grand_max: { label: 'Tall Harvest Tower', values: { colorway: 'barn_red', accentColor: '', towerHeight: 4.8, towerRadius: 0.66, hasChuteAndCage: true, roofStyle: 'ribbed_dome', nightMode: false } },
        night_or_state: { label: 'Lantern Lit Harvest', values: { colorway: 'harvest_ochre', accentColor: '#FF9E2C', towerHeight: 3.9, towerRadius: 0.62, hasChuteAndCage: true, roofStyle: 'conical_cap', nightMode: true } },
        alt_silhouette: { label: 'Slim Bare Steel Tower', values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', towerHeight: 4.5, towerRadius: 0.58, hasChuteAndCage: false, roofStyle: 'ribbed_dome', nightMode: false } }
    },
    relatedAssets: ['farm_red_barn', 'farm_windmill_tower', 'farm_hay_wagon', 'farm_crop_plot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal, attachCenteredSpinMesh,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['barn_red', 'galvanized_steel', 'harvest_ochre'], 'barn_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.0, 4.8, 3.9);
    const towerRadius = clamp(options.towerRadius, 0.54, 0.66, 0.62);
    const hasChuteAndCage = options.hasChuteAndCage !== undefined ? Boolean(options.hasChuteAndCage) : true;
    const roofStyle = pick(options.roofStyle, ['ribbed_dome', 'conical_cap'], 'ribbed_dome');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, towerHeight, towerRadius, hasChuteAndCage, roofStyle, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        barn_red: { body: '#B53838', trim: '#F4ECDC', roof: '#B8C4D0', wood: '#8B5A32', glow: '#FF9E2C', emblemBg: '#7E2424' },
        galvanized_steel: { body: '#AEB8C2', trim: '#4A5563', roof: '#8F9CA8', wood: '#7A5230', glow: '#FFB84D', emblemBg: '#3D4856' },
        harvest_ochre: { body: '#D4943A', trim: '#FAF2E1', roof: '#5B6E7D', wood: '#6E4726', glow: '#FF9E2C', emblemBg: '#8A561E' }
    };
    const pal = PALETTES[colorway] || PALETTES.barn_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roofHCalc = roofStyle === 'ribbed_dome' ? towerRadius * 1.02 : towerRadius * 1.16;
    const foundTopCalc = 0.44;
    const drumHCalc = Math.max(2.1, towerHeight - foundTopCalc - roofHCalc);

    const L = strictLayout({
        plinthW: 2.0, plinthD: 2.0, plinthH: 0.18,
        foundBotY: 0.14, foundTopY: foundTopCalc,
        rTower: towerRadius,
        rTop: towerRadius * 0.955,
        rFoundBot: towerRadius + 0.065,
        rFoundTop: towerRadius + 0.04,
        drumBotY: foundTopCalc - 0.04,
        drumH: drumHCalc,
        drumTopY: foundTopCalc - 0.04 + drumHCalc,
        roofH: roofHCalc,
        roofPeakY: foundTopCalc - 0.04 + drumHCalc + roofHCalc,
        rEaves: Math.min(towerRadius * 0.955 + 0.13, 0.84),
        rVent: 0.13,
        rPlaque: 0.21,
        rLantern: 0.052,
        hasChuteAndCage,
        isDome: roofStyle === 'ribbed_dome'
    });

    const evalDrumR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.drumBotY) / L.drumH));
        return L.rTower * (1 - 0.045 * u);
    };

    const matGround = makeMat('mat_silo_ground', 'stone_mineral', { color: '#7D6A54', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', { color: '#8A9098', roughness: 0.86, metalness: 0.02, microKind: 'stone' });
    const matBody = makeMat('mat_silo_body', 'primary_surface', {
        color: pal.body, roughness: colorway === 'galvanized_steel' ? 0.34 : 0.46,
        metalness: colorway === 'galvanized_steel' ? 0.46 : 0.12, hdrMetalness: colorway === 'galvanized_steel' ? 0.78 : 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_silo_trim', 'secondary_trim', { color: pal.trim, roughness: 0.54, metalness: 0.04 });
    const matRoof = makeMat('mat_silo_roof', 'metal_hardware', { color: pal.roof, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matIron = makeMat('mat_silo_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matWood = makeMat('mat_silo_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matHay = makeMat('mat_silo_hay', 'cloth_accent', { color: '#DFB654', roughness: 0.84, metalness: 0.02, microKind: 'woven_basket' });
    const matBurlap = makeMat('mat_silo_burlap', 'cloth_accent', { color: '#BFA176', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', { color: '#A8DDF5', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.55, depthWrite: false });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.barn_red;
        const g = rHex(applied.accentColor, p.glow);
        const isSteel = applied.colorway === 'galvanized_steel';
        if (matByName.mat_silo_body) {
            matByName.mat_silo_body.color.set(p.body);
            setBasePbr(matByName.mat_silo_body, { roughness: isSteel ? 0.34 : 0.46, metalness: isSteel ? 0.46 : 0.12, hdrMetalness: isSteel ? 0.78 : 0.22 });
        }
        if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
        if (matByName.mat_silo_roof) matByName.mat_silo_roof.color.set(p.roof);
        if (matByName.mat_silo_wood) matByName.mat_silo_wood.color.set(p.wood);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.22);
            setNightEmissive(matByName.mat_silo_glow, g, 1.55);
        }
    });

    // 1. 2x2m Locked Plinth & Stepped Concrete Foundation
    const plinth = markNamedPart(makeMesh('silo_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04, 2, 2.55), matGround));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const foundPairs = [
        [0, L.foundBotY], [L.rFoundBot, L.foundBotY], [L.rFoundBot, L.foundBotY + 0.14],
        [L.rFoundTop + 0.015, L.foundBotY + 0.17], [L.rFoundTop, L.foundTopY - 0.02],
        [L.rFoundTop - 0.02, L.foundTopY], [0, L.foundTopY]
    ];
    const foundMesh = markNamedPart(makeMesh('silo_foundation_ring', makeLatheProfile(foundPairs, lodSeg(24, 14)), matConcrete));
    animGroup.add(foundMesh);

    const cobblePad = makeMesh('silo_front_apron', makeRoundedBox(0.76, 0.055, 0.24, 0.018, 2, 2.5), matConcrete);
    cobblePad.position.set(0, L.plinthH + 0.018, Math.min(L.rTower + 0.12, 0.78));
    animGroup.add(cobblePad);

    // 2. Primary Corrugated Silo Drum & Tension Hoops
    const drumPairs = [[0, L.drumBotY], [L.rTower, L.drumBotY]];
    const staveRings = 10;
    for (let i = 1; i <= staveRings; i++) {
        const u = i / staveRings;
        const y = L.drumBotY + u * L.drumH;
        const rBase = evalDrumR(y);
        const ribOut = i < staveRings ? 0.008 : 0;
        drumPairs.push([rBase + ribOut, y - 0.018], [rBase, y]);
    }
    drumPairs.push([0, L.drumTopY]);
    const drumMesh = markNamedPart(makeMesh('silo_main_drum', makeLatheProfile(drumPairs, lodSeg(28, 16)), matBody));
    animGroup.add(drumMesh);

    const collarPairs = [
        [0, L.drumTopY - 0.09], [L.rTop - 0.02, L.drumTopY - 0.09],
        [L.rTop + 0.048, L.drumTopY - 0.05], [L.rTop + 0.052, L.drumTopY + 0.02],
        [L.rTop + 0.025, L.drumTopY + 0.045], [0, L.drumTopY + 0.045]
    ];
    const eavesCollar = markNamedPart(makeMesh('silo_eaves_collar', makeLatheProfile(collarPairs, lodSeg(28, 16)), matTrim));
    animGroup.add(eavesCollar);

    const hoopFracList = [0.14, 0.32, 0.50, 0.68, 0.86];
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.055, 0.055, 0.01, 1, 2.5));
    for (const [hi, frac] of hoopFracList.entries()) {
        const hy = L.drumBotY + frac * L.drumH;
        const hr = evalDrumR(hy);
        const hPairs = [
            [hr - 0.014, hy - 0.022], [hr + 0.022, hy - 0.018],
            [hr + 0.022, hy + 0.018], [hr - 0.014, hy + 0.022], [hr - 0.014, hy - 0.022]
        ];
        const hoop = makeMesh(`silo_tension_hoop_${hi + 1}`, makeLatheProfile(hPairs, lodSeg(24, 14)), matIron);
        animGroup.add(hoop);
        const lug = makeMesh(`silo_hoop_lug_${hi + 1}`, lugGeo, matIron);
        const ang = 0.68;
        lug.position.set(Math.sin(ang) * (hr + 0.018), hy, Math.cos(ang) * (hr + 0.018));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Roof Assembly (Ribbed Dome vs Conical Cap) + Rotating Roof Turbine Vent
    let roofMesh;
    if (L.isDome) {
        const domePairs = [[0, L.drumTopY + 0.01], [L.rTop + 0.032, L.drumTopY + 0.01]];
        const steps = 10;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const phi = t * Math.PI * 0.5;
            const rx = Math.cos(phi) * (L.rTop + 0.032);
            const ry = L.drumTopY + 0.02 + Math.sin(phi) * L.roofH;
            domePairs.push([Math.max(0.002, rx), ry]);
        }
        domePairs.push([0, L.roofPeakY + 0.02]);
        roofMesh = markNamedPart(makeMesh('silo_dome_roof', makeLatheProfile(domePairs, lodSeg(28, 16)), matRoof));
        animGroup.add(roofMesh);

        for (let r = 0; r < 8; r++) {
            const az = (r / 8) * Math.PI * 2;
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const phi = 0.04 + (k / 7) * (Math.PI * 0.44);
                const rad = Math.cos(phi) * (L.rTop + 0.038);
                const ry = L.drumTopY + 0.02 + Math.sin(phi) * (L.roofH + 0.008);
                ribPts.push([Math.cos(az) * rad, ry, Math.sin(az) * rad]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.016, 0.015, 0.012], { tubularSeg: 10, radialSeg: 6, profile: 'round' });
            animGroup.add(makeMesh(`silo_dome_rib_${r + 1}`, ribGeo, matIron));
        }
    } else {
        const conePairs = [
            [0, L.drumTopY - 0.02], [L.rEaves, L.drumTopY - 0.02],
            [L.rEaves + 0.012, L.drumTopY + 0.035], [L.rTop * 0.62, L.drumTopY + L.roofH * 0.48],
            [0.14, L.roofPeakY - 0.02], [0.12, L.roofPeakY + 0.02], [0, L.roofPeakY + 0.02]
        ];
        roofMesh = markNamedPart(makeMesh('silo_cone_roof', makeLatheProfile(conePairs, lodSeg(24, 14)), matRoof));
        animGroup.add(roofMesh);

        for (let b = 0; b < 6; b++) {
            const az = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const pA = [Math.cos(az) * (L.rEaves - 0.01), L.drumTopY + 0.02, Math.sin(az) * (L.rEaves - 0.01)];
            const pB = [Math.cos(az) * 0.13, L.roofPeakY - 0.01, Math.sin(az) * 0.13];
            makeStrutBetween(`silo_cone_batten_${b + 1}`, pA, pB, 0.014, matIron, { parent: animGroup, embed: 0.015 });
        }
    }

    const crownNeck = makeMesh('silo_crown_collar', makeLatheProfile([
        [0, L.roofPeakY - 0.06], [L.rVent + 0.03, L.roofPeakY - 0.06],
        [L.rVent + 0.02, L.roofPeakY + 0.07], [L.rVent - 0.01, L.roofPeakY + 0.11], [0, L.roofPeakY + 0.11]
    ], lodSeg(16, 12)), matIron);
    animGroup.add(crownNeck);

    const ventPivot = mountPivotAtLocal('vent_rotor_pivot', animGroup, [0, L.roofPeakY + 0.18, 0], {
        role: 'vent_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const ventGroup = K.makeGroup('silo_vent_turbine_grp');
    const ventDome = markNamedPart(makeMesh('silo_vent_cap', makeLatheProfile([
        [0, -0.07], [L.rVent * 0.85, -0.07], [L.rVent * 1.15, 0.0],
        [L.rVent * 0.92, 0.07], [0.02, 0.11], [0, 0.11]
    ], lodSeg(14, 10)), matRoof));
    ventGroup.add(ventDome);
    const finGeo = makeRoundedBox(0.022, 0.11, 0.075, 0.006, 1, 2.4);
    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2;
        const fin = makeMesh(`silo_vent_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(Math.cos(fa) * (L.rVent * 0.92), 0.0, Math.sin(fa) * (L.rVent * 0.92));
        fin.rotation.y = -fa + 0.35;
        ventGroup.add(fin);
    }
    finGeo.dispose();
    const ventBeacon = makeMesh('silo_vent_beacon', makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
    ventBeacon.position.set(0, 0.125, 0);
    ventGroup.add(ventBeacon);
    attachCenteredSpinMesh(ventPivot, ventGroup, 'y');

    const roofHatch = makeMesh('silo_roof_hatch', makeRoundedBox(0.24, 0.08, 0.28, 0.018, 2, 2.5), matTrim);
    roofHatch.position.set(-L.rTop * 0.56, L.drumTopY + L.roofH * 0.56, 0);
    roofHatch.rotation.z = 0.62;
    animGroup.add(roofHatch);

    // 4. Front (+Z) Loading Door, Awning, Upper Inspection Hatches, Lantern & Farm Emblem
    const doorCenterY = L.foundTopY + 0.42;
    const doorZ = evalDrumR(doorCenterY) - 0.015;
    const doorVestibule = markNamedPart(makeMesh('silo_door_vestibule', makeRecessedPanel(0.50, 0.84, 0.18, 0.065, 0.10, 0.014), matTrim));
    doorVestibule.position.set(0, doorCenterY, doorZ + 0.045);
    animGroup.add(doorVestibule);

    const doorLeaf = makeMesh('silo_door_leaf', makeRoundedBox(0.35, 0.69, 0.04, 0.008, 1, 2.5), matWood);
    doorLeaf.position.set(0, doorCenterY, doorZ + 0.055);
    animGroup.add(doorLeaf);

    const barGeo = makeRoundedBox(0.33, 0.048, 0.025, 0.006, 1, 2.5);
    for (const [bi, dy] of [-0.18, 0.18].entries()) {
        const bar = makeMesh(`silo_door_brace_${bi + 1}`, barGeo, matIron);
        bar.position.set(0, doorCenterY + dy, doorZ + 0.082);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const doorHandle = makeMesh('silo_door_latch', makeRoundedBox(0.032, 0.10, 0.04, 0.008, 1, 2.4), matIron);
    doorHandle.position.set(0.11, doorCenterY - 0.02, doorZ + 0.092);
    animGroup.add(doorHandle);

    const awningY = doorCenterY + 0.48;
    const awningZ = Math.min(doorZ + 0.14, 0.77);
    const doorAwning = markNamedPart(makeMesh('silo_door_awning', makeRoundedBox(0.68, 0.065, 0.25, 0.016, 2, 2.4), matRoof));
    doorAwning.position.set(0, awningY, awningZ);
    doorAwning.rotation.x = 0.26;
    animGroup.add(doorAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`silo_awning_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.26, awningY - 0.22, doorZ + 0.02], [sgn * 0.26, awningY - 0.03, awningZ + 0.09], 0.018, matWood, { parent: animGroup, embed: 0.02 });
    }

    // Barn lantern above awning
    const lantY = awningY + 0.16;
    const lantZ = Math.min(doorZ + 0.21, 0.85);
    makeStrutBetween('silo_lantern_arm', [0, lantY + 0.06, doorZ - 0.02], [0, lantY + 0.06, lantZ], 0.014, matIron, { parent: animGroup, embed: 0.02 });
    const lantHood = makeMesh('silo_lantern_hood', makeLatheProfile([[0, 0], [L.rLantern * 1.45, 0], [L.rLantern * 0.6, 0.055], [0, 0.065]], 12), matIron);
    lantHood.position.set(0, lantY + 0.01, lantZ);
    const lantGlass = makeMesh('silo_lantern_glass', makeLatheProfile([[0, -0.065], [L.rLantern, -0.05], [L.rLantern * 1.05, 0.01], [0, 0.01]], 12), matGlass, false);
    lantGlass.position.set(0, lantY + 0.005, lantZ);
    const lantCore = makeMesh('silo_lantern_core', makeSmoothBlob(L.rLantern * 0.52, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
    lantCore.position.set(0, lantY - 0.022, lantZ);
    animGroup.add(lantHood, lantGlass, lantCore);

    // Upper vertical inspection hatch + circular emblem plaque
    const hatchGeo = makeRecessedPanel(0.30, 0.34, 0.10, 0.045, 0.05, 0.01);
    const hatchY = L.drumBotY + L.drumH * 0.56;
    const hatchZ = evalDrumR(hatchY) + 0.01;
    const upperHatch = makeMesh('silo_upper_hatch_1', hatchGeo, matTrim);
    upperHatch.position.set(0, hatchY, hatchZ);
    animGroup.add(upperHatch);
    hatchGeo.dispose();

    const plaqueY = L.drumBotY + L.drumH * 0.80;
    const plaqueZ = evalDrumR(plaqueY) + 0.018;
    const plaqueMesh = markNamedPart(makeMesh('silo_emblem_plaque', makeLatheProfile([
        [0, -0.032], [L.rPlaque, -0.032], [L.rPlaque + 0.01, -0.005], [L.rPlaque, 0.024], [0, 0.024]
    ], lodSeg(20, 14)), matTrim));
    plaqueMesh.rotation.x = Math.PI * 0.5;
    plaqueMesh.position.set(0, plaqueY, plaqueZ);
    animGroup.add(plaqueMesh);

    const emblemMat = makeCanvasDecal('mat_silo_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = pal.emblemBg;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#F2C14E';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2); ctx2d.stroke();
        // Stylized golden wheat stalk
        ctx2d.strokeStyle = '#F8D46A';
        ctx2d.lineWidth = w * 0.025;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy + rad * 0.45); ctx2d.lineTo(cx, cy - rad * 0.46); ctx2d.stroke();
        ctx2d.fillStyle = '#F8D46A';
        for (let k = -2; k <= 2; k++) {
            const ky = cy + k * rad * 0.14 - rad * 0.06;
            for (const sgn of [-1, 1]) {
                ctx2d.save();
                ctx2d.translate(cx + sgn * rad * 0.14, ky);
                ctx2d.rotate(sgn * 0.55);
                ctx2d.beginPath(); ctx2d.ellipse(0, 0, rad * 0.06, rad * 0.12, 0, 0, Math.PI * 2); ctx2d.fill();
                ctx2d.restore();
            }
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GRAIN', cx, cy + rad * 0.72, w * 0.56);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });
    mountSurfaceDecal('silo_emblem_decal', plaqueMesh, emblemMat, [L.rPlaque * 1.78, L.rPlaque * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, parent: animGroup
    });

    // 5. Left (-X) Steel Access Ladder & Optional Safety Cage
    const ladX = -(L.rTower + 0.07);
    const ladTopY = L.drumTopY + 0.14;
    const ladBotY = L.plinthH + 0.02;
    for (const dz of [-0.10, 0.10]) {
        makeStrutBetween(`silo_ladder_rail_${dz > 0 ? 'f' : 'b'}`, [ladX, ladBotY, dz], [ladX, ladTopY, dz], 0.016, matIron, { parent: animGroup, embed: 0.02 });
    }
    const rungCount = Math.max(5, Math.floor((ladTopY - ladBotY - 0.18) / 0.36));
    for (let r = 0; r < rungCount; r++) {
        const ry = ladBotY + 0.18 + r * ((ladTopY - ladBotY - 0.30) / Math.max(1, rungCount - 1));
        makeStrutBetween(`silo_ladder_rung_${r + 1}`, [ladX, ry, -0.10], [ladX, ry, 0.10], 0.011, matIron, { parent: animGroup, embed: 0.012 });
    }
    for (const [bi, frac] of [0.15, 0.45, 0.75, 0.96].entries()) {
        const by = ladBotY + frac * (ladTopY - ladBotY - 0.12);
        const br = evalDrumR(by);
        for (const dz of [-0.10, 0.10]) {
            makeStrutBetween(`silo_lad_brkt_${bi + 1}_${dz > 0 ? 'f' : 'b'}`, [-(br - 0.02), by, dz], [ladX, by, dz], 0.012, matIron, { parent: animGroup, embed: 0.015 });
        }
    }

    if (L.hasChuteAndCage) {
        const cageOuterX = Math.max(ladX - 0.15, -0.88);
        const cageBotY = Math.min(ladBotY + 1.15, ladTopY - 1.1);
        const hoopYs = [cageBotY, cageBotY + (ladTopY - cageBotY) * 0.33, cageBotY + (ladTopY - cageBotY) * 0.66, ladTopY - 0.06];
        for (const [ci, cy] of hoopYs.entries()) {
            const cPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.5 + (k / 8) * Math.PI;
                const cx = ladX - Math.cos(a) * (ladX - cageOuterX);
                const cz = Math.sin(a) * 0.14;
                cPts.push([cx, cy, cz]);
            }
            animGroup.add(makeMesh(`silo_cage_hoop_${ci + 1}`, makeTaperedTube(cPts, 0.011, { tubularSeg: 10, radialSeg: 6 }), matIron));
        }
        makeStrutBetween('silo_cage_spine_c', [cageOuterX, cageBotY, 0], [cageOuterX, ladTopY - 0.06, 0], 0.011, matIron, { parent: animGroup, embed: 0.015 });
        for (const dz of [-0.10, 0.10]) {
            makeStrutBetween(`silo_cage_spine_${dz > 0 ? 'f' : 'b'}`, [ladX - 0.09, cageBotY, dz * 1.1], [ladX - 0.09, ladTopY - 0.06, dz * 1.1], 0.010, matIron, { parent: animGroup, embed: 0.015 });
        }

        // 6. Right (+X) Hero Asymmetric Grain Discharge Chute, Auger Pipe, Hopper & Hay Bales
        const chuteY = L.drumBotY + L.drumH * 0.42;
        const chuteDrumX = evalDrumR(chuteY);
        const hopperX = Math.min(L.rTower + 0.14, 0.78);
        const hopperZ = 0.14;

        const chuteBox = markNamedPart(makeMesh('silo_chute_housing', makeRoundedBox(0.20, 0.24, 0.22, 0.02, 2, 2.5), matIron));
        chuteBox.position.set(chuteDrumX + 0.04, chuteY, hopperZ);
        animGroup.add(chuteBox);

        const augerPts = [
            [chuteDrumX + 0.06, chuteY, hopperZ],
            [hopperX, chuteY - 0.28, hopperZ],
            [hopperX, 0.84, hopperZ]
        ];
        const augerMesh = markNamedPart(makeMesh('silo_auger_pipe', makeTaperedTube(augerPts, [0.062, 0.058, 0.054], { tubularSeg: 12, radialSeg: 10 }), matRoof));
        animGroup.add(augerMesh);

        const spoutCollar = makeMesh('silo_auger_spout', makeLatheProfile([
            [0, 0.72], [0.082, 0.72], [0.064, 0.86], [0, 0.86]
        ], 12), matIron);
        spoutCollar.position.set(hopperX, 0, hopperZ);
        animGroup.add(spoutCollar);

        makeStrutBetween('silo_auger_brace', [L.rTower - 0.02, 0.92, hopperZ], [hopperX, 0.92, hopperZ], 0.018, matIron, { parent: animGroup, embed: 0.02 });

        const hopperMesh = markNamedPart(makeMesh('silo_grain_hopper', makeRoundedBox(0.24, 0.34, 0.30, 0.022, 2, 2.5, 1.12), matWood));
        hopperMesh.position.set(hopperX, L.plinthH + 0.15, hopperZ);
        animGroup.add(hopperMesh);

        const grainPile = makeMesh('silo_hopper_grain', makeSmoothBlob(0.11, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.15 }), matHay);
        grainPile.position.set(hopperX, L.plinthH + 0.32, hopperZ);
        animGroup.add(grainPile);

        // Hay bales at front-right corner (clamped inside ±0.90m)
        const baleGeo = makeRoundedBox(0.26, 0.16, 0.18, 0.028, 2, 2.35);
        const twineGeo = makeRoundedBox(0.018, 0.172, 0.192, 0.005, 1, 2.5);
        for (const [bi, bx, by, bz, ry] of [
            [1, 0.70, L.plinthH + 0.072, 0.68, 0.14 + (rand() - 0.5) * 0.08],
            [2, 0.68, L.plinthH + 0.222, 0.66, -0.22 + (rand() - 0.5) * 0.08]
        ]) {
            const bale = makeMesh(`silo_hay_bale_${bi}`, baleGeo, matHay);
            bale.position.set(bx, by, bz);
            bale.rotation.y = ry;
            animGroup.add(bale);
            for (const tx of [-0.065, 0.065]) {
                const tw = makeMesh(`silo_hay_twine_${bi}_${tx > 0 ? 'l' : 'r'}`, twineGeo, matWood);
                tw.position.set(bx + Math.cos(ry) * tx, by, bz - Math.sin(ry) * tx);
                tw.rotation.y = ry;
                animGroup.add(tw);
            }
        }
        baleGeo.dispose();
        twineGeo.dispose();
    }

    // 7. Back (-Z) Aeration Blower Unit, Duct & Burlap Grain Sacks (back_34 detail)
    const blowZ = Math.max(-(L.rTower + 0.09), -0.78);
    const blowerBox = markNamedPart(makeMesh('silo_blower_box', makeRecessedPanel(0.36, 0.34, 0.18, 0.045, 0.06, 0.012, { face: '-z' }), matIron));
    blowerBox.position.set(0, L.foundTopY + 0.16, blowZ);
    animGroup.add(blowerBox);

    const ductPts = [
        [0, L.foundTopY + 0.30, blowZ + 0.01],
        [0, L.foundTopY + 0.68, blowZ + 0.01],
        [0, L.foundTopY + 0.84, -(L.rTower - 0.04)]
    ];
    const blowerDuct = makeMesh('silo_blower_duct', makeTaperedTube(ductPts, [0.065, 0.06, 0.06], { tubularSeg: 10, radialSeg: 10 }), matRoof);
    animGroup.add(blowerDuct);

    const sackGeo = makeSmoothBlob(0.115, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.92 });
    for (const [si, sx, sz, tilt] of [[1, -0.68, -0.66, 0.06], [2, -0.48, -0.74, -0.05]]) {
        const sack = makeMesh(`silo_grain_sack_${si}`, sackGeo, matBurlap);
        sack.position.set(sx, L.plinthH + 0.125, sz);
        sack.rotation.set(tilt, rand() * 0.8, -tilt);
        animGroup.add(sack);
    }
    sackGeo.dispose();

    // 8. Standard Sockets & Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, Math.min(L.rTower + 0.24, 0.90)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofPeakY + 0.32, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('pipe_port', animGroup, [0, L.foundTopY + 0.16, blowZ - 0.10], [0, Math.PI, 0], { accepts: ['pipe_port', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_silo_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([foundMesh, drumMesh, roofMesh], { name: 'col_silo_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}