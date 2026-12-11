// Asset: nuclear_cooling_tower | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Hyperbolic concrete shell, 16-pair V-column air intake, cold basin, front vestibule, side pump manifold & crown beacons

export const meta = {
    id: 'nuclear_cooling_tower',
    name: 'Hyperbolic Nuclear Cooling Tower',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_power', 'night_beacon'],
    sceneTags: ['landmark', 'industrial', 'nuclear', 'cooling_tower', 'power_plant', 'factory', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'concrete_hazard', options: ['concrete_hazard', 'clean_slate', 'weathered_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasPipeManifold: { type: 'boolean', group: 'structure', default: true },
        hasAviationBeacons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Standard Power Unit',
            values: { colorway: 'concrete_hazard', accentColor: '', towerHeightRatio: 1.0, hasPipeManifold: true, hasAviationBeacons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Cooling Stack',
            values: { colorway: 'clean_slate', accentColor: '', towerHeightRatio: 0.85, hasPipeManifold: false, hasAviationBeacons: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Mega Draft Tower',
            values: { colorway: 'concrete_hazard', accentColor: '', towerHeightRatio: 1.15, hasPipeManifold: true, hasAviationBeacons: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Shift Beacon',
            values: { colorway: 'weathered_industrial', accentColor: '#FF4D2E', towerHeightRatio: 1.05, hasPipeManifold: true, hasAviationBeacons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Slate Beacon Stack',
            values: { colorway: 'clean_slate', accentColor: '#FF9E2C', towerHeightRatio: 0.95, hasPipeManifold: false, hasAviationBeacons: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['reactor_containment_dome', 'high_voltage_substation', 'steam_turbine_hall', 'industrial_water_pump_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['concrete_hazard', 'clean_slate', 'weathered_industrial'], 'concrete_hazard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.15, 1.0);
    const hasPipeManifold = options.hasPipeManifold !== undefined ? Boolean(options.hasPipeManifold) : true;
    const hasAviationBeacons = options.hasAviationBeacons !== undefined ? Boolean(options.hasAviationBeacons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, hasPipeManifold, hasAviationBeacons, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        concrete_hazard: {
            concrete: '#C6C8C4',
            concreteDark: '#72787E',
            hazard: '#C94436',
            hazardAlt: '#F0EEE8',
            steel: '#9AA5B1',
            darkSteel: '#3B424B',
            water: '#2F6F7E',
            beacon: '#FF3B2F',
            flood: '#FFBE6B'
        },
        clean_slate: {
            concrete: '#D6DCE2',
            concreteDark: '#6A7480',
            hazard: '#2F6FD6',
            hazardAlt: '#F4F7FA',
            steel: '#B2BEC9',
            darkSteel: '#363E47',
            water: '#2B7A8C',
            beacon: '#00E5FF',
            flood: '#E8F6FF'
        },
        weathered_industrial: {
            concrete: '#ABA79E',
            concreteDark: '#5A5854',
            hazard: '#D48A28',
            hazardAlt: '#363A40',
            steel: '#7E868E',
            darkSteel: '#2E3339',
            water: '#295761',
            beacon: '#FF5A36',
            flood: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.concrete_hazard;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const floodHex = pal.flood;

    const L = strictLayout({
        S,
        apronH: 0.55 * S,
        rApron: 10.6 * S,
        basinH: 1.55 * S,
        rBasinOuter: 9.2 * S,
        rBasinInner: 8.5 * S,
        waterY: 1.72 * S,
        shellBotY: 4.55 * S,
        shellTopY: (4.55 + 23.2 * towerHeightRatio) * S,
        throatY: (4.55 + 17.6 * towerHeightRatio) * S,
        rShellBase: 8.35 * S,
        rShellThroat: 5.05 * S,
        rShellTop: 5.72 * S,
        shellWallT: 0.42 * S,
        vestibuleW: 3.4 * S,
        vestibuleH: 3.1 * S,
        vestibuleD: 2.3 * S,
        vestibuleZ: 9.35 * S,
        pumpW: 3.6 * S,
        pumpH: 3.4 * S,
        pumpD: 4.2 * S,
        pumpX: -10.1 * S,
        pumpZ: -1.8 * S,
        rPipe: 0.52 * S,
        rTank: 1.05 * S,
        tankH: 4.4 * S,
        radialSeg: lodSeg(32, 20),
        strutSeg: lodSeg(8, 6)
    });

    const bLowerSq = Math.pow(L.throatY - L.shellBotY, 2) / (Math.pow(L.rShellBase / L.rShellThroat, 2) - 1);
    const bUpperSq = Math.pow(L.shellTopY - L.throatY, 2) / (Math.pow(L.rShellTop / L.rShellThroat, 2) - 1);
    const evalShellR = (y) => {
        const dy = y - L.throatY;
        const bSq = dy <= 0 ? bLowerSq : bUpperSq;
        return L.rShellThroat * Math.sqrt(1 + (dy * dy) / bSq);
    };

    const matConcrete = makeMat('mat_ct_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcreteDark = makeMat('mat_ct_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matHazard = makeMat('mat_ct_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.56, metalness: 0.04
    });
    const matHazardAlt = makeMat('mat_ct_hazard_alt', 'secondary_trim', {
        color: pal.hazardAlt, roughness: 0.62, metalness: 0.03
    });
    const matSteel = makeMat('mat_ct_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matDarkSteel = makeMat('mat_ct_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWater = makeMat('mat_ct_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14
    });
    const matBeacon = makeMat('mat_ct_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matFlood = makeMat('mat_ct_flood', 'emissive_core', {
        color: floodHex, roughness: 0.14, metalness: 0.06,
        emissive: floodHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: floodHex, dayEmissiveIntensity: 0.18,
        nightEmissive: floodHex, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.concrete_hazard;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ct_concrete) matByName.mat_ct_concrete.color.set(p.concrete);
        if (matByName.mat_ct_concrete_dark) matByName.mat_ct_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_ct_hazard) matByName.mat_ct_hazard.color.set(p.hazard);
        if (matByName.mat_ct_hazard_alt) matByName.mat_ct_hazard_alt.color.set(p.hazardAlt);
        if (matByName.mat_ct_steel) matByName.mat_ct_steel.color.set(p.steel);
        if (matByName.mat_ct_dark_steel) matByName.mat_ct_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_ct_water) matByName.mat_ct_water.color.set(p.water);
        if (matByName.mat_ct_beacon) {
            matByName.mat_ct_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ct_beacon, bHex, 0.40);
            setNightEmissive(matByName.mat_ct_beacon, bHex, 1.75);
        }
        if (matByName.mat_ct_flood) {
            matByName.mat_ct_flood.color.set(p.flood);
            setDayEmissive(matByName.mat_ct_flood, p.flood, 0.18);
            setNightEmissive(matByName.mat_ct_flood, p.flood, 1.45);
        }
    });

    // 1. Concrete Foundation Apron & Cold Water Basin
    const apronGeo = makeLatheProfile([
        [0, 0],
        [L.rApron, 0],
        [L.rApron, L.apronH - 0.10 * S],
        [L.rApron - 0.14 * S, L.apronH],
        [0, L.apronH]
    ], L.radialSeg);
    const apron = markNamedPart(makeMesh('tower_apron_plinth', apronGeo, matConcreteDark));
    animGroup.add(apron);
    apronGeo.dispose();

    const basinTopY = L.apronH + L.basinH;
    const basinGeo = makeLatheProfile([
        [0, L.apronH - 0.04 * S],
        [L.rBasinOuter, L.apronH - 0.04 * S],
        [L.rBasinOuter, basinTopY - 0.12 * S],
        [L.rBasinOuter + 0.14 * S, basinTopY - 0.06 * S],
        [L.rBasinOuter + 0.14 * S, basinTopY],
        [L.rBasinInner, basinTopY],
        [L.rBasinInner, L.apronH + 0.35 * S],
        [0, L.apronH + 0.35 * S]
    ], L.radialSeg);
    const basinWall = markNamedPart(makeMesh('tower_basin_wall', basinGeo, matConcrete));
    animGroup.add(basinWall);
    basinGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, L.apronH + 0.42 * S],
        [L.rBasinInner - 0.04 * S, L.apronH + 0.42 * S],
        [L.rBasinInner - 0.04 * S, L.waterY],
        [0, L.waterY]
    ], L.radialSeg);
    const basinWater = markNamedPart(makeMesh('tower_basin_water', waterGeo, matWater, false));
    animGroup.add(basinWater);
    waterGeo.dispose();

    const fillCoreGeo = makeLatheProfile([
        [0, L.waterY - 0.12 * S],
        [6.15 * S, L.waterY - 0.12 * S],
        [6.35 * S, L.shellBotY + 0.35 * S],
        [0, L.shellBotY + 0.35 * S]
    ], lodSeg(24, 16));
    const fillCore = markNamedPart(makeMesh('tower_inner_fill_core', fillCoreGeo, matConcreteDark));
    animGroup.add(fillCore);
    fillCoreGeo.dispose();

    const buttressGeo = makeRoundedBox(0.75 * S, L.basinH - 0.12 * S, 1.15 * S, 0.08 * S, 1, 2.4);
    for (let bi = 0; bi < 8; bi++) {
        const ang = (bi * Math.PI * 2) / 8 + Math.PI / 8;
        const bx = Math.sin(ang) * (L.rBasinOuter + 0.28 * S);
        const bz = Math.cos(ang) * (L.rBasinOuter + 0.28 * S);
        const buttress = makeMesh(`tower_basin_buttress_${bi + 1}`, buttressGeo, matConcreteDark);
        buttress.position.set(bx, L.apronH + L.basinH * 0.5 - 0.06 * S, bz);
        buttress.rotation.y = ang;
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    // 2. Iconic 16-Pair V-Shaped Diagonal Air-Intake Columns
    const vPairs = 16;
    const rColBot = L.rBasinOuter - 0.34 * S;
    const rColTop = L.rShellBase - 0.16 * S;
    for (let i = 0; i < vPairs; i++) {
        const angMid = (i * Math.PI * 2) / vPairs;
        const halfSpan = Math.PI / vPairs;
        const angL = angMid - halfSpan;
        const angR = angMid + halfSpan;
        const pBot = [Math.sin(angMid) * rColBot, basinTopY - 0.06 * S, Math.cos(angMid) * rColBot];
        const pTopL = [Math.sin(angL) * rColTop, L.shellBotY + 0.08 * S, Math.cos(angL) * rColTop];
        const pTopR = [Math.sin(angR) * rColTop, L.shellBotY + 0.08 * S, Math.cos(angR) * rColTop];
        animGroup.add(makeStrutBetween(`tower_vstrut_${i + 1}a`, pBot, pTopL, [0.24 * S, 0.22 * S], matConcrete, { embed: 0.20 * S, radialSeg: L.strutSeg }));
        animGroup.add(makeStrutBetween(`tower_vstrut_${i + 1}b`, pBot, pTopR, [0.24 * S, 0.22 * S], matConcrete, { embed: 0.20 * S, radialSeg: L.strutSeg }));
    }

    // 3. Watertight Double-Walled Hyperbolic Concrete Shell
    const shellSteps = 22;
    const shellPairs = [[0, L.shellBotY]];
    for (let si = 0; si <= shellSteps; si++) {
        const t = si / shellSteps;
        const y = L.shellBotY + (L.shellTopY - L.shellBotY) * t;
        shellPairs.push([evalShellR(y), y]);
    }
    const innerDeckY = L.throatY - 2.4 * S;
    const innerSteps = 8;
    for (let ii = 0; ii <= innerSteps; ii++) {
        const t = ii / innerSteps;
        const y = L.shellTopY - (L.shellTopY - innerDeckY) * t;
        shellPairs.push([Math.max(1.2 * S, evalShellR(y) - L.shellWallT), y]);
    }
    shellPairs.push([0, innerDeckY]);
    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile(shellPairs, L.radialSeg));
    const shellMesh = markNamedPart(makeMesh('tower_hyperbolic_shell', shellGeo, matConcrete));
    animGroup.add(shellMesh);
    shellGeo.dispose();

    // 4. Structural Wind-Stiffening Rings & Aviation Hazard Stripes
    const ringDefs = [
        ['tower_lintel_ring', L.shellBotY + 0.26 * S, 0.62 * S, 0.30 * S, matConcreteDark],
        ['tower_mid_ring', L.shellBotY + (L.shellTopY - L.shellBotY) * 0.44, 0.42 * S, 0.24 * S, matConcreteDark],
        ['tower_crown_girder', L.shellTopY - 0.34 * S, 0.66 * S, 0.34 * S, matConcreteDark]
    ];
    for (const [rName, rY, rH, rOut, rMat] of ringDefs) {
        const rMid = evalShellR(rY);
        const rGeo = makeLatheProfile([
            [rMid - 0.14 * S, rY - rH * 0.5],
            [rMid + rOut, rY - rH * 0.5],
            [rMid + rOut, rY + rH * 0.5],
            [rMid - 0.14 * S, rY + rH * 0.5],
            [rMid - 0.14 * S, rY - rH * 0.5]
        ], L.radialSeg);
        animGroup.add(markNamedPart(makeMesh(rName, rGeo, rMat)));
        rGeo.dispose();
    }

    const bandY1 = L.shellTopY - 2.15 * S;
    const bandY2 = L.shellTopY - 3.95 * S;
    const bandY3 = L.shellTopY - 5.75 * S;
    for (const [bName, bY, bH, bMat] of [
        ['tower_hazard_band_top', bandY1, 1.55 * S, matHazard],
        ['tower_hazard_band_mid', bandY2, 1.55 * S, matHazardAlt],
        ['tower_hazard_band_low', bandY3, 1.55 * S, matHazard]
    ]) {
        const y0 = bY - bH * 0.5;
        const y1 = bY + bH * 0.5;
        const r0 = evalShellR(y0);
        const r1 = evalShellR(y1);
        const bGeo = makeLatheProfile([
            [r0 - 0.08 * S, y0],
            [r0 + 0.08 * S, y0],
            [r1 + 0.08 * S, y1],
            [r1 - 0.08 * S, y1],
            [r0 - 0.08 * S, y0]
        ], L.radialSeg);
        animGroup.add(markNamedPart(makeMesh(bName, bGeo, bMat)));
        bGeo.dispose();
    }

    // 5. Front Control & Inspection Vestibule (+Z Hero Facade)
    const vestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.vestibuleW, L.vestibuleH, L.vestibuleD, 0.10 * S, 2, 2.4));
    const vestibule = markNamedPart(makeMesh('tower_vestibule_body', vestGeo, matConcrete));
    vestibule.position.set(0, L.apronH + L.vestibuleH * 0.5 - 0.04 * S, L.vestibuleZ);
    animGroup.add(vestibule);
    vestGeo.dispose();

    const recessGeo = makeRecessedPanel(1.75 * S, 2.15 * S, 0.48 * S, 0.22 * S, 0.34 * S, 0.04 * S);
    const vestRecess = markNamedPart(makeMesh('tower_vestibule_recess', recessGeo, matDarkSteel));
    vestRecess.position.set(0, L.apronH + 1.12 * S, L.vestibuleZ + L.vestibuleD * 0.5 + 0.08 * S);
    animGroup.add(vestRecess);
    recessGeo.dispose();

    const doorGeo = makeRoundedBox(1.24 * S, 1.88 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const vestDoor = markNamedPart(makeMesh('tower_vestibule_door', doorGeo, matSteel));
    vestDoor.position.set(0, L.apronH + 1.02 * S, L.vestibuleZ + L.vestibuleD * 0.5 - 0.04 * S);
    animGroup.add(vestDoor);
    doorGeo.dispose();

    const canopyGeo = makeRoundedBox(L.vestibuleW + 0.42 * S, 0.26 * S, L.vestibuleD + 0.58 * S, 0.06 * S, 1, 2.4);
    const vestCanopy = markNamedPart(makeMesh('tower_vestibule_canopy', canopyGeo, matConcreteDark));
    vestCanopy.position.set(0, L.apronH + L.vestibuleH + 0.05 * S, L.vestibuleZ + 0.18 * S);
    animGroup.add(vestCanopy);
    canopyGeo.dispose();

    const matUnitPlaque = makeCanvasDecal('mat_ct_unit_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillRect(0, h - 28, w, 28);
        ctx2d.strokeStyle = '#D6DCE2';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 38, w - 28, h - 76);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT 01', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = '#E6B44C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('COOLING TOWER // SECTOR A', w * 0.5, h * 0.70, w - 64);
    }, {
        width: 512, height: 224,
        dayEmissive: floodHex, dayEmissiveIntensity: 0.10,
        nightEmissive: floodHex, nightEmissiveIntensity: 0.75
    });
    mountSurfaceDecal('tower_unit_plaque', vestibule, matUnitPlaque, [2.35 * S, 0.86 * S], {
        face: '+z', offsetUV: [0, 0.96 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 6. External Caged Maintenance Ladder (+X Curve-Hugging Access Spine)
    const ladderAng = Math.PI * 0.42;
    const ladSin = Math.sin(ladderAng);
    const ladCos = Math.cos(ladderAng);
    const tanX = ladCos;
    const tanZ = -ladSin;
    const ladderPtsL = [];
    const ladderPtsR = [];
    const railHalfW = 0.24 * S;
    const ladderSteps = 10;
    for (let li = 0; li <= ladderSteps; li++) {
        const t = li / ladderSteps;
        const y = L.shellBotY + 0.4 * S + (L.shellTopY - L.shellBotY - 1.2 * S) * t;
        const r = evalShellR(y) + 0.52 * S;
        const cx = ladSin * r;
        const cz = ladCos * r;
        ladderPtsL.push([cx + tanX * railHalfW, y, cz + tanZ * railHalfW]);
        ladderPtsR.push([cx - tanX * railHalfW, y, cz - tanZ * railHalfW]);
    }
    const railGeoL = makeTaperedTube(ladderPtsL, 0.055 * S, 18, 6);
    const railGeoR = makeTaperedTube(ladderPtsR, 0.055 * S, 18, 6);
    animGroup.add(markNamedPart(makeMesh('tower_ladder_rail_l', railGeoL, matDarkSteel)));
    animGroup.add(markNamedPart(makeMesh('tower_ladder_rail_r', railGeoR, matDarkSteel)));
    railGeoL.dispose();
    railGeoR.dispose();

    const cageGeo = new THREE.TorusGeometry(0.42 * S, 0.04 * S, 6, 12, Math.PI * 1.35);
    for (let ci = 1; ci <= 6; ci++) {
        const t = ci / 7;
        const y = L.shellBotY + 0.8 * S + (L.shellTopY - L.shellBotY - 1.8 * S) * t;
        const rShell = evalShellR(y);
        const pIn = [ladSin * (rShell - 0.12 * S), y, ladCos * (rShell - 0.12 * S)];
        const pOut = [ladSin * (rShell + 0.54 * S), y, ladCos * (rShell + 0.54 * S)];
        animGroup.add(makeStrutBetween(`tower_ladder_bracket_${ci}`, pIn, pOut, 0.06 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6 }));
        const hoop = makeMesh(`tower_ladder_cage_${ci}`, cageGeo, matSteel);
        hoop.position.set(ladSin * (rShell + 0.62 * S), y, ladCos * (rShell + 0.62 * S));
        hoop.rotation.set(Math.PI * 0.5, 0, -ladderAng + Math.PI * 0.82);
        animGroup.add(hoop);
    }
    cageGeo.dispose();

    // 7. Asymmetric Cooling Water Pump House & Intake Pipe Manifold (hasPipeManifold)
    const pumpNodes = [];
    if (hasPipeManifold) {
        const pumpPadGeo = makeRoundedBox(L.pumpW + 1.8 * S, L.apronH + 0.12 * S, L.pumpD + 3.4 * S, 0.10 * S, 1, 2.4);
        const pumpPad = markNamedPart(makeMesh('tower_pump_pad', pumpPadGeo, matConcreteDark));
        pumpPad.position.set(L.pumpX - 0.35 * S, (L.apronH + 0.12 * S) * 0.5, L.pumpZ + 0.85 * S);
        animGroup.add(pumpPad);
        pumpNodes.push(pumpPad);
        pumpPadGeo.dispose();

        const pumpHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.10 * S, 2, 2.4));
        const pumpHouse = markNamedPart(makeMesh('tower_pump_house', pumpHouseGeo, matConcrete));
        pumpHouse.position.set(L.pumpX, L.apronH + L.pumpH * 0.5 + 0.04 * S, L.pumpZ);
        animGroup.add(pumpHouse);
        pumpNodes.push(pumpHouse);
        pumpHouseGeo.dispose();

        const louverGeo = makeRecessedPanel(0.45 * S, 1.65 * S, 2.55 * S, 0.22 * S, 0.28 * S, 0.04 * S, { upAxis: '-x' });
        const pumpLouver = makeMesh('tower_pump_louver', louverGeo, matDarkSteel);
        pumpLouver.position.set(L.pumpX - L.pumpW * 0.5 - 0.05 * S, L.apronH + L.pumpH * 0.54, L.pumpZ);
        animGroup.add(pumpLouver);
        louverGeo.dispose();

        const roofUnitGeo = makeRoundedBox(1.55 * S, 0.65 * S, 2.15 * S, 0.08 * S, 1, 2.4);
        const roofUnit = makeMesh('tower_pump_hvac', roofUnitGeo, matSteel);
        roofUnit.position.set(L.pumpX, L.apronH + L.pumpH + 0.32 * S, L.pumpZ - 0.35 * S);
        animGroup.add(roofUnit);
        roofUnitGeo.dispose();

        const tankX = L.pumpX - 0.15 * S;
        const tankZ = L.pumpZ + L.pumpD * 0.5 + 1.65 * S;
        const tankGeo = makeLatheProfile([
            [0, 0],
            [L.rTank, 0],
            [L.rTank, L.tankH - 0.55 * S],
            [L.rTank * 0.82, L.tankH - 0.18 * S],
            [L.rTank * 0.35, L.tankH],
            [0, L.tankH]
        ], lodSeg(18, 12));
        const surgeTank = markNamedPart(makeMesh('tower_surge_tank', tankGeo, matSteel));
        surgeTank.position.set(tankX, L.apronH + 0.06 * S, tankZ);
        animGroup.add(surgeTank);
        pumpNodes.push(surgeTank);
        tankGeo.dispose();

        const flangeGeo = makeLatheProfile([
            [L.rPipe * 0.72, -0.14 * S],
            [L.rPipe * 1.32, -0.14 * S],
            [L.rPipe * 1.32, 0.14 * S],
            [L.rPipe * 0.72, 0.14 * S],
            [L.rPipe * 0.72, -0.14 * S]
        ], 12);
        for (const [idx, zOff] of [-0.95 * S, 0.95 * S].entries()) {
            const pZ = L.pumpZ + zOff;
            const pipePts = [
                [L.pumpX + L.pumpW * 0.35, L.apronH + 1.45 * S, pZ],
                [L.pumpX + L.pumpW * 0.5 + 0.65 * S, L.apronH + 1.45 * S, pZ],
                [-L.rBasinOuter - 0.15 * S, L.apronH + 1.95 * S, pZ * 0.85],
                [-L.rBasinInner + 0.55 * S, L.apronH + 1.95 * S, pZ * 0.75]
            ];
            const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 14, 10);
            animGroup.add(markNamedPart(makeMesh(`tower_intake_pipe_${idx + 1}`, pipeGeo, matSteel)));
            pipeGeo.dispose();

            const collar = makeMesh(`tower_pipe_flange_${idx + 1}`, flangeGeo, matDarkSteel);
            collar.position.set(L.pumpX + L.pumpW * 0.5 + 0.45 * S, L.apronH + 1.45 * S, pZ);
            collar.rotation.z = Math.PI * 0.5;
            animGroup.add(collar);
        }
        flangeGeo.dispose();

        animGroup.add(makeStrutBetween(
            'tower_tank_bridge_pipe',
            [tankX, L.apronH + 2.35 * S, tankZ],
            [L.pumpX, L.apronH + 2.35 * S, L.pumpZ + L.pumpD * 0.42],
            0.28 * S, matSteel, { embed: 0.18 * S, radialSeg: 8 }
        ));
    }

    // 8. Crown Service Catwalk, Aviation Beacons & Perimeter Floodlights (hasAviationBeacons)
    if (hasAviationBeacons) {
        const walkY = L.shellTopY - 0.92 * S;
        const rWalkIn = evalShellR(walkY) + 0.20 * S;
        const rWalkOut = rWalkIn + 0.95 * S;
        const walkGeo = makeLatheProfile([
            [rWalkIn, walkY - 0.14 * S],
            [rWalkOut, walkY - 0.14 * S],
            [rWalkOut, walkY + 0.08 * S],
            [rWalkIn, walkY + 0.08 * S],
            [rWalkIn, walkY - 0.14 * S]
        ], L.radialSeg);
        animGroup.add(markNamedPart(makeMesh('tower_crown_catwalk', walkGeo, matDarkSteel)));
        walkGeo.dispose();

        const railGeo = new THREE.TorusGeometry(rWalkOut - 0.06 * S, 0.06 * S, 6, L.radialSeg);
        const railTop = makeMesh('tower_crown_handrail', railGeo, matSteel);
        railTop.rotation.x = Math.PI * 0.5;
        railTop.position.set(0, walkY + 1.05 * S, 0);
        animGroup.add(railTop);
        railGeo.dispose();

        for (let gi = 0; gi < 8; gi++) {
            const gAng = (gi * Math.PI * 2) / 8;
            const gSin = Math.sin(gAng);
            const gCos = Math.cos(gAng);
            const pShell = [gSin * (evalShellR(walkY - 1.15 * S) - 0.08 * S), walkY - 1.15 * S, gCos * (evalShellR(walkY - 1.15 * S) - 0.08 * S)];
            const pWalk = [gSin * (rWalkOut - 0.12 * S), walkY - 0.08 * S, gCos * (rWalkOut - 0.12 * S)];
            animGroup.add(makeStrutBetween(`tower_catwalk_gusset_${gi + 1}`, pShell, pWalk, 0.08 * S, matDarkSteel, { embed: 0.10 * S, radialSeg: 6 }));
        }

        const mastGeo = makeLatheProfile([
            [0, 0],
            [0.14 * S, 0],
            [0.10 * S, 1.85 * S],
            [0, 1.85 * S]
        ], 8);
        const lensGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
        for (let mi = 0; mi < 4; mi++) {
            const mAng = (mi * Math.PI * 2) / 4 + Math.PI * 0.25;
            const rMast = L.rShellTop + 0.14 * S;
            const mx = Math.sin(mAng) * rMast;
            const mz = Math.cos(mAng) * rMast;
            const mast = markNamedPart(makeMesh(`tower_beacon_mast_${mi + 1}`, mastGeo, matDarkSteel));
            mast.position.set(mx, L.shellTopY - 0.18 * S, mz);
            animGroup.add(mast);

            const lens = makeMesh(`tower_aviation_beacon_${mi + 1}`, lensGeo, matBeacon, false);
            lens.position.set(mx, L.shellTopY + 1.82 * S, mz);
            animGroup.add(lens);
        }
        mastGeo.dispose();
        lensGeo.dispose();

        const postGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.06 * S, 1, 2.4);
        const floodLensGeo = makeRoundedBox(0.38 * S, 0.26 * S, 0.22 * S, 0.04 * S, 1, 2.4);
        for (const [idx, [fx, fz]] of [[-0.68, 0.68], [0.68, 0.68], [-0.68, -0.68], [0.68, -0.68]].entries()) {
            const post = makeMesh(`tower_floodlight_post_${idx + 1}`, postGeo, matDarkSteel);
            placeOnPlinth(post, apron, { xRatio: fx, zRatio: fz, margin: 0.45 * S, embed: 0.05 * S });
            animGroup.add(post);

            const head = makeMesh(`tower_floodlight_lens_${idx + 1}`, floodLensGeo, matFlood, false);
            head.position.set(post.position.x, post.position.y + 0.58 * S, post.position.z);
            head.rotation.y = Math.atan2(-post.position.x, -post.position.z);
            head.rotation.x = -0.52;
            animGroup.add(head);
        }
        postGeo.dispose();
        floodLensGeo.dispose();
    }

    // 9. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.apronH, L.vestibuleZ + L.vestibuleD * 0.5 + 0.55 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.shellTopY + 0.45 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_thruster']
    });
    if (hasPipeManifold) {
        addSocket('pipe_intake_1', animGroup, [L.pumpX - L.pumpW * 0.5 - 0.15 * S, L.apronH + 1.45 * S, L.pumpZ], [0, -Math.PI * 0.5, 0], {
            accepts: ['pipe_port']
        });
    }

    addAutoCollider([apron, basinWall, vestibule], { name: 'col_tower_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tower_shell',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.shellBotY + L.shellTopY) * 0.5, 0],
        halfExtents: [L.rShellBase * 0.92, (L.shellTopY - L.shellBotY) * 0.5, L.rShellBase * 0.92],
        layer: 'architecture'
    });
    if (hasPipeManifold && pumpNodes.length > 0) {
        addAutoCollider(pumpNodes, { name: 'col_pump_house', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}