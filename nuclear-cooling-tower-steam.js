// Asset: nuclear_cooling_tower_steam | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Monumental hyperboloid nuclear cooling tower (16D_world_landmark) with diagonal V-columns,
// recessed pump-house annex, exterior caged ladder, side coolant manifold, and sculpted steam plume.

export const meta = {
    id: 'nuclear_cooling_tower_steam',
    name: 'Nuclear Cooling Tower with Steam Plume',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 10.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_power', 'night_beacon'],
    sceneTags: ['nuclear', 'cooling_tower', 'steam', 'power_plant', 'factory', 'industrial', 'landmark'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_concrete', options: ['industrial_concrete', 'hazard_stripe', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        steamIntensity: { type: 'select', group: 'structure', default: 'steady', options: ['none', 'steady', 'heavy'] },
        hasPumpHouse: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Active Cooling Tower', values: { colorway: 'industrial_concrete', accentColor: '', towerHeightRatio: 1.0, steamIntensity: 'steady', hasPumpHouse: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standby Concrete Shell', values: { colorway: 'arctic_slate', accentColor: '', towerHeightRatio: 0.85, steamIntensity: 'none', hasPumpHouse: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Full Output Super-Tower', values: { colorway: 'hazard_stripe', accentColor: '', towerHeightRatio: 1.15, steamIntensity: 'heavy', hasPumpHouse: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'industrial_concrete', accentColor: '#FF5722', towerHeightRatio: 1.0, steamIntensity: 'heavy', hasPumpHouse: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hazard Band Standalone', values: { colorway: 'hazard_stripe', accentColor: '#FF9E2C', towerHeightRatio: 1.05, steamIntensity: 'steady', hasPumpHouse: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['industrial_turbine_hall', 'high_voltage_substation', 'steam_pipe_manifold', 'factory_smokestack_boiler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, rand, strictLayout,
        inferHeroMechVehicleRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, placeOnPlinth, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_concrete', 'hazard_stripe', 'arctic_slate'], 'industrial_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.15, 1.0);
    const steamIntensity = pick(options.steamIntensity, ['none', 'steady', 'heavy'], 'steady');
    const hasPumpHouse = options.hasPumpHouse !== undefined ? Boolean(options.hasPumpHouse) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, steamIntensity, hasPumpHouse, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_concrete: { concrete: '#C2C6CC', dark: '#525964', stripe: '#D95338', steel: '#9AA6B2', iron: '#3A414A', water: '#2A7B8E', steam: '#F5F7FA', beacon: '#FF3B30', flood: '#FF9E2C' },
        hazard_stripe: { concrete: '#B8BDC4', dark: '#464C56', stripe: '#E59A24', steel: '#A8B4C0', iron: '#323840', water: '#266E82', steam: '#F6F4EE', beacon: '#FF5722', flood: '#FFBE42' },
        arctic_slate: { concrete: '#D2DAE2', dark: '#4D5B6B', stripe: '#2F6FD6', steel: '#B4C2CE', iron: '#36414D', water: '#3489A6', steam: '#EEF5FB', beacon: '#00E5FF', flood: '#7CE8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_concrete;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const floodHex = resolveHex(accentColor, pal.flood);

    const L = strictLayout({
        S,
        plinthW: 19.6 * S,
        plinthD: 21.0 * S,
        plinthH: 0.95 * S,
        basinH: 1.35 * S,
        rBasinOuter: 8.65 * S,
        rBasinInner: 7.75 * S,
        waterY: 2.02 * S,
        vColBotY: 2.15 * S,
        vColTopY: 4.55 * S,
        rTowerBot: 7.55 * S,
        rTowerWaist: 4.65 * S,
        rTowerTop: 5.45 * S,
        towerBotY: 4.45 * S,
        towerH: 20.1 * S * towerHeightRatio,
        wallThick: 0.42 * S,
        annexW: 5.8 * S,
        annexH: 3.6 * S,
        annexD: 3.4 * S,
        steamIntensity,
        hasPumpHouse
    });

    const towerTopY = L.towerBotY + L.towerH;
    const evalOuterR = (t) => {
        const u = clamp(t, 0, 1, 0);
        const waistT = 0.72;
        if (u <= waistT) {
            const p = (waistT - u) / waistT;
            return L.rTowerWaist + (L.rTowerBot - L.rTowerWaist) * Math.pow(p, 1.85);
        }
        const q = (u - waistT) / (1 - waistT);
        return L.rTowerWaist + (L.rTowerTop - L.rTowerWaist) * Math.pow(q, 1.65);
    };

    const matConcrete = makeMat('mat_ct_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_ct_concrete_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_ct_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.54, metalness: 0.04
    });
    const matSteel = makeMat('mat_ct_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matIron = makeMat('mat_ct_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWater = makeMat('mat_ct_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14
    });
    const matSteam = makeMat('mat_ct_steam', 'primary_surface', {
        color: pal.steam, roughness: 0.84, metalness: 0.0,
        aoMode: 'cool', aoBottom: 0.86, aoTop: 1.06
    });
    const matBeacon = makeMat('mat_ct_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.85 : 0.40,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.40,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matFlood = makeMat('mat_ct_flood', 'emissive_core', {
        color: floodHex, roughness: 0.14, metalness: 0.08,
        emissive: floodHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: floodHex, dayEmissiveIntensity: 0.20,
        nightEmissive: floodHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_concrete;
        const bHex = rHex(applied.accentColor, p.beacon);
        const fHex = rHex(applied.accentColor, p.flood);
        if (matByName.mat_ct_concrete) matByName.mat_ct_concrete.color.set(p.concrete);
        if (matByName.mat_ct_concrete_dark) matByName.mat_ct_concrete_dark.color.set(p.dark);
        if (matByName.mat_ct_stripe) matByName.mat_ct_stripe.color.set(p.stripe);
        if (matByName.mat_ct_steel) matByName.mat_ct_steel.color.set(p.steel);
        if (matByName.mat_ct_dark_iron) matByName.mat_ct_dark_iron.color.set(p.iron);
        if (matByName.mat_ct_water) matByName.mat_ct_water.color.set(p.water);
        if (matByName.mat_ct_steam) matByName.mat_ct_steam.color.set(p.steam);
        if (matByName.mat_ct_beacon) {
            matByName.mat_ct_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_ct_beacon, bHex, 0.40);
            setNightEmissive(matByName.mat_ct_beacon, bHex, 1.85);
        }
        if (matByName.mat_ct_flood) {
            matByName.mat_ct_flood.color.set(fHex);
            setDayEmissive(matByName.mat_ct_flood, fHex, 0.20);
            setNightEmissive(matByName.mat_ct_flood, fHex, 1.55);
        }
    });

    const baseGroup = makeGroup('ct_base_assembly');
    const towerGroup = makeGroup('ct_tower_assembly');
    animGroup.add(baseGroup, towerGroup);

    // 1. Concrete Foundation Plinth & Cooling Basin
    const plinth = markNamedPart(makeMesh(
        'ct_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.4),
        matDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const apron = makeMesh(
        'ct_plinth_apron',
        makeRoundedBox(L.plinthW - 0.85 * S, 0.24 * S, L.plinthD - 0.85 * S, 0.08 * S, 1, 2.4),
        matConcrete
    );
    apron.position.set(0, L.plinthH + 0.08 * S, 0);
    baseGroup.add(apron);

    const radSeg = lodSeg(32, 20);
    const basinY0 = L.plinthH + 0.06 * S;
    const basinTopY = basinY0 + L.basinH;
    const basinProfile = [
        [0, basinY0],
        [L.rBasinOuter + 0.28 * S, basinY0],
        [L.rBasinOuter, basinY0 + 0.28 * S],
        [L.rBasinOuter, basinTopY - 0.12 * S],
        [L.rBasinOuter + 0.14 * S, basinTopY],
        [L.rBasinInner, basinTopY],
        [L.rBasinInner, basinY0 + 0.35 * S],
        [0, basinY0 + 0.35 * S]
    ];
    const basinGeo = makeLatheProfile(basinProfile, radSeg);
    const basinRim = markNamedPart(makeMesh('ct_basin_rim', basinGeo, matConcrete));
    baseGroup.add(basinRim);
    basinGeo.dispose();

    const waterGeo = makeLatheProfile([
        [0, basinY0 + 0.40 * S],
        [L.rBasinInner + 0.08 * S, basinY0 + 0.40 * S],
        [L.rBasinInner + 0.08 * S, L.waterY],
        [0, L.waterY]
    ], radSeg);
    const waterPool = markNamedPart(makeMesh('ct_basin_water', waterGeo, matWater, false));
    baseGroup.add(waterPool);
    waterGeo.dispose();

    // Plinth corner safety bollards
    const bollardGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.08 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`ct_plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStripe);
            bol.position.set(sx * (L.plinthW * 0.45), L.plinthH + 0.52 * S, sz * (L.plinthD * 0.45));
            baseGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    // 2. Iconic Diagonal V-Columns (Air-Intake Stilts)
    const vPairCount = 12;
    const rColBot = L.rBasinInner + 0.36 * S;
    const rColTop = L.rTowerBot - 0.16 * S;
    const stepAng = (Math.PI * 2) / vPairCount;
    for (let i = 0; i < vPairCount; i++) {
        const aMid = i * stepAng;
        const aLeft = aMid - stepAng * 0.44;
        const aRight = aMid + stepAng * 0.44;
        const pTop = [Math.cos(aMid) * rColTop, L.vColTopY, Math.sin(aMid) * rColTop];
        const pBotL = [Math.cos(aLeft) * rColBot, L.vColBotY, Math.sin(aLeft) * rColBot];
        const pBotR = [Math.cos(aRight) * rColBot, L.vColBotY, Math.sin(aRight) * rColBot];
        makeStrutBetween(`ct_vcol_${i + 1}_a`, pBotL, pTop, [0.24 * S, 0.21 * S], matDark, { embed: 0.22 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`ct_vcol_${i + 1}_b`, pBotR, pTop, [0.24 * S, 0.21 * S], matDark, { embed: 0.22 * S, radialSeg: 6, parent: towerGroup });
    }

    // 3. Watertight Double-Walled Hyperboloid Concrete Shell
    const shellPts = [];
    const shellSteps = 14;
    const innerBaffleY = towerTopY - 4.2 * S;
    shellPts.push([0, L.towerBotY + 0.25 * S]);
    shellPts.push([L.rTowerBot - 0.35 * S, L.towerBotY + 0.25 * S]);
    for (let i = 0; i <= shellSteps; i++) {
        const t = i / shellSteps;
        const y = L.towerBotY + L.towerH * t;
        shellPts.push([evalOuterR(t), y]);
    }
    shellPts.push([L.rTowerTop + 0.24 * S, towerTopY + 0.08 * S]);
    shellPts.push([L.rTowerTop + 0.24 * S, towerTopY + 0.38 * S]);
    shellPts.push([L.rTowerTop - L.wallThick, towerTopY + 0.38 * S]);
    for (let i = shellSteps; i >= 10; i--) {
        const t = i / shellSteps;
        const y = L.towerBotY + L.towerH * t;
        shellPts.push([Math.max(1.2 * S, evalOuterR(t) - L.wallThick), y]);
    }
    shellPts.push([Math.max(1.2 * S, evalOuterR(0.75) - L.wallThick), innerBaffleY]);
    shellPts.push([0, innerBaffleY]);

    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile(shellPts, radSeg));
    const shellMesh = markNamedPart(makeMesh('ct_hyperboloid_shell', shellGeo, matConcrete));
    towerGroup.add(shellMesh);
    shellGeo.dispose();

    // Structural Stiffening Rings & Painted Aviation Warning Band (stepped >= 0.08m proud)
    const lowerRingGeo = makeLatheProfile([
        [0, L.towerBotY - 0.10 * S],
        [L.rTowerBot + 0.18 * S, L.towerBotY - 0.10 * S],
        [L.rTowerBot + 0.22 * S, L.towerBotY + 0.52 * S],
        [L.rTowerBot - 0.55 * S, L.towerBotY + 0.52 * S],
        [0, L.towerBotY + 0.52 * S]
    ], radSeg);
    towerGroup.add(markNamedPart(makeMesh('ct_lower_lintel_ring', lowerRingGeo, matDark)));
    lowerRingGeo.dispose();

    const bandT0 = 0.80;
    const bandT1 = 0.90;
    const bandY0 = L.towerBotY + L.towerH * bandT0;
    const bandY1 = L.towerBotY + L.towerH * bandT1;
    const bandGeo = makeLatheProfile([
        [evalOuterR(bandT0) - 0.04 * S, bandY0],
        [evalOuterR(bandT0) + 0.09 * S, bandY0],
        [evalOuterR(0.85) + 0.09 * S, (bandY0 + bandY1) * 0.5],
        [evalOuterR(bandT1) + 0.09 * S, bandY1],
        [evalOuterR(bandT1) - 0.04 * S, bandY1],
        [evalOuterR(bandT0) - 0.04 * S, bandY0]
    ], radSeg);
    towerGroup.add(markNamedPart(makeMesh('ct_upper_warning_band', bandGeo, matStripe)));
    bandGeo.dispose();

    const crownLipGeo = makeLatheProfile([
        [L.rTowerTop - L.wallThick - 0.04 * S, towerTopY + 0.26 * S],
        [L.rTowerTop + 0.34 * S, towerTopY + 0.26 * S],
        [L.rTowerTop + 0.34 * S, towerTopY + 0.58 * S],
        [L.rTowerTop - L.wallThick - 0.04 * S, towerTopY + 0.58 * S],
        [L.rTowerTop - L.wallThick - 0.04 * S, towerTopY + 0.26 * S]
    ], radSeg);
    towerGroup.add(markNamedPart(makeMesh('ct_crown_lip_ring', crownLipGeo, matDark)));
    crownLipGeo.dispose();

    // 4. Aviation Obstruction Beacons on Crown Rim
    const mastGeo = makeRoundedBox(0.16 * S, 1.55 * S, 0.16 * S, 0.04 * S, 1, 2.3);
    const globeGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
    const beaconR = L.rTowerTop + 0.06 * S;
    for (const [idx, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
        const bx = Math.cos(ang) * beaconR;
        const bz = Math.sin(ang) * beaconR;
        const mast = makeMesh(`ct_aviation_mast_${idx + 1}`, mastGeo, matSteel);
        mast.position.set(bx, towerTopY + 1.15 * S, bz);
        towerGroup.add(mast);
        const globe = makeMesh(`ct_aviation_beacon_${idx + 1}`, globeGeo, matBeacon, false);
        globe.position.set(bx, towerTopY + 2.02 * S, bz);
        towerGroup.add(globe);
    }
    mastGeo.dispose();
    globeGeo.dispose();

    // 5. Asymmetric Exterior Caged Maintenance Ladder & Upper Catwalk (-X side)
    const ladderPtsL = [];
    const ladderPtsR = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const y = L.towerBotY + 0.30 * S + (L.towerH - 1.8 * S) * t;
        const r = evalOuterR(t) + 0.38 * S;
        ladderPtsL.push([-r, y, 0.28 * S]);
        ladderPtsR.push([-r, y, -0.28 * S]);
    }
    const railLGeo = makeTaperedTube(ladderPtsL, 0.055 * S, 16, 6);
    const railRGeo = makeTaperedTube(ladderPtsR, 0.055 * S, 16, 6);
    towerGroup.add(
        markNamedPart(makeMesh('ct_ladder_rail_l', railLGeo, matSteel)),
        makeMesh('ct_ladder_rail_r', railRGeo, matSteel)
    );
    railLGeo.dispose();
    railRGeo.dispose();

    const hoopGeo = makeRoundedBox(0.75 * S, 0.12 * S, 0.88 * S, 0.04 * S, 1, 2.2);
    for (let hi = 0; hi < 5; hi++) {
        const t = 0.16 + hi * 0.17;
        const y = L.towerBotY + L.towerH * t;
        const r = evalOuterR(t) + 0.42 * S;
        const hoop = makeMesh(`ct_ladder_cage_${hi + 1}`, hoopGeo, matIron);
        hoop.position.set(-r, y, 0);
        towerGroup.add(hoop);
    }
    hoopGeo.dispose();

    const catwalkT = 0.88;
    const catwalkY = L.towerBotY + L.towerH * catwalkT;
    const catwalkR = evalOuterR(catwalkT);
    const catwalkDeck = markNamedPart(makeMesh('ct_upper_catwalk', makeRoundedBox(1.55 * S, 0.18 * S, 2.8 * S, 0.04 * S, 1, 2.3), matIron));
    catwalkDeck.position.set(-(catwalkR + 0.55 * S), catwalkY, 0);
    const catwalkRail = makeMesh('ct_catwalk_handrail', makeRoundedBox(0.10 * S, 1.05 * S, 2.8 * S, 0.03 * S, 1, 2.3), matStripe);
    catwalkRail.position.set(-(catwalkR + 1.24 * S), catwalkY + 0.58 * S, 0);
    towerGroup.add(catwalkDeck, catwalkRail);

    // 6. Asymmetric Side Coolant Conduit Manifold (+X side)
    const pipeBaseY = L.plinthH + 0.85 * S;
    const pipeFlangeGeo = new THREE.CylinderGeometry(0.56 * S, 0.56 * S, 0.18 * S, 12);
    pipeFlangeGeo.rotateZ(Math.PI * 0.5);
    const saddleGeo = makeRoundedBox(0.55 * S, 0.95 * S, 1.15 * S, 0.08 * S, 1, 2.3);
    for (const [pi, pz] of [[-1.15 * S, -1.15 * S], [1.15 * S, 1.15 * S]].entries()) {
        const pts = [
            [L.rBasinOuter - 0.55 * S, pipeBaseY + 0.45 * S, pz],
            [L.rBasinOuter + 0.45 * S, pipeBaseY + 0.45 * S, pz],
            [L.rBasinOuter + 0.95 * S, pipeBaseY, pz],
            [L.plinthW * 0.5 + 0.35 * S, pipeBaseY, pz]
        ];
        const pipeGeo = makeTaperedTube(pts, 0.42 * S, 14, 10);
        baseGroup.add(markNamedPart(makeMesh(`ct_coolant_pipe_${pi + 1}`, pipeGeo, matSteel)));
        pipeGeo.dispose();

        for (const [fi, fx] of [L.rBasinOuter + 0.55 * S, L.plinthW * 0.5 + 0.25 * S].entries()) {
            const flange = makeMesh(`ct_pipe_${pi + 1}_flange_${fi + 1}`, pipeFlangeGeo, matIron);
            flange.position.set(fx, fi === 0 ? pipeBaseY + 0.36 * S : pipeBaseY, pz);
            baseGroup.add(flange);
        }
        const saddle = makeMesh(`ct_pipe_${pi + 1}_saddle`, saddleGeo, matDark);
        saddle.position.set(L.rBasinOuter + 1.05 * S, L.plinthH + 0.46 * S, pz);
        baseGroup.add(saddle);
    }
    pipeFlangeGeo.dispose();
    saddleGeo.dispose();

    const valveWheel = markNamedPart(makeMesh('ct_manifold_valve', new THREE.TorusGeometry(0.36 * S, 0.06 * S, 8, 14), matStripe));
    valveWheel.position.set(L.rBasinOuter + 1.05 * S, pipeBaseY + 0.62 * S, 1.15 * S);
    baseGroup.add(valveWheel);

    // 7. Rear Transformer & Heat-Exchanger Substation (-Z side, Back-3/4 Detail)
    const rearZ = -(L.rBasinOuter + 0.95 * S);
    const transPad = makeMesh('ct_rear_substation_pad', makeRoundedBox(4.8 * S, 0.36 * S, 2.4 * S, 0.08 * S, 1, 2.3), matDark);
    transPad.position.set(0, L.plinthH + 0.18 * S, rearZ);
    const transBody = markNamedPart(makeMesh('ct_rear_transformer', makeRoundedBox(3.4 * S, 2.15 * S, 1.75 * S, 0.12 * S, 2, 2.4), matIron));
    transBody.position.set(0, L.plinthH + 1.38 * S, rearZ);
    baseGroup.add(transPad, transBody);

    const finGeo = makeRoundedBox(0.18 * S, 1.65 * S, 0.38 * S, 0.03 * S, 1, 2.3);
    for (let fi = -2; fi <= 2; fi++) {
        const fin = makeMesh(`ct_rear_rad_fin_${fi + 3}`, finGeo, matSteel);
        fin.position.set(fi * 0.62 * S, L.plinthH + 1.38 * S, rearZ - 0.92 * S);
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const bushGeo = new THREE.CylinderGeometry(0.12 * S, 0.18 * S, 0.72 * S, 8);
    for (const bx of [-0.95 * S, 0, 0.95 * S]) {
        const bush = makeMesh(`ct_rear_bushing_${bx < 0 ? 'r' : bx > 0 ? 'l' : 'c'}`, bushGeo, matConcrete);
        bush.position.set(bx, L.plinthH + 2.75 * S, rearZ);
        baseGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Front Pump & Control Annex (+Z side, toggled by hasPumpHouse)
    let frontEntryZ = L.rBasinOuter + 0.95 * S;
    let plaqueHost = basinRim;
    let plaqueOffset = [0, 0.02 * S];

    if (hasPumpHouse) {
        const annexZ = L.rBasinOuter + 0.85 * S;
        const annexBody = markNamedPart(makeMesh(
            'ct_pump_house_body',
            makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.14 * S, 2, 2.4),
            matConcrete
        ));
        annexBody.position.set(0, L.plinthH + L.annexH * 0.5, annexZ);
        baseGroup.add(annexBody);

        const annexParapet = makeMesh(
            'ct_pump_house_parapet',
            makeRoundedBox(L.annexW + 0.24 * S, 0.34 * S, L.annexD + 0.24 * S, 0.06 * S, 1, 2.4),
            matDark
        );
        annexParapet.position.set(0, L.plinthH + L.annexH + 0.10 * S, annexZ);
        baseGroup.add(annexParapet);

        const blastDoor = markNamedPart(makeMesh(
            'ct_pump_house_vestibule',
            makeRecessedPanel(1.75 * S, 2.25 * S, 0.56 * S, 0.22 * S, 0.38 * S, 0.04 * S),
            matIron
        ));
        blastDoor.position.set(-1.25 * S, L.plinthH + 1.15 * S, annexZ + L.annexD * 0.5 + 0.04 * S);
        baseGroup.add(blastDoor);

        const ctrlWindow = makeMesh(
            'ct_control_room_window',
            makeRoundedBox(1.85 * S, 0.95 * S, 0.18 * S, 0.04 * S, 1, 2.3),
            matFlood,
            false
        );
        ctrlWindow.position.set(1.25 * S, L.plinthH + 2.05 * S, annexZ + L.annexD * 0.5 + 0.04 * S);
        baseGroup.add(ctrlWindow);

        const hvacUnit = makeMesh(
            'ct_pump_house_hvac',
            makeRoundedBox(1.65 * S, 0.85 * S, 1.35 * S, 0.08 * S, 1, 2.3),
            matSteel
        );
        hvacUnit.position.set(1.35 * S, L.plinthH + L.annexH + 0.62 * S, annexZ - 0.15 * S);
        baseGroup.add(hvacUnit);

        const floodPostGeo = makeRoundedBox(0.42 * S, 1.25 * S, 0.42 * S, 0.06 * S, 1, 2.3);
        const floodLensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const fPost = makeMesh(`ct_floodlight_post_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodPostGeo, matIron);
            placeOnPlinth(fPost, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            baseGroup.add(fPost);
            const fLens = makeMesh(`ct_floodlight_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, floodLensGeo, matFlood, false);
            fLens.position.set(fPost.position.x, fPost.position.y + 0.68 * S, fPost.position.z);
            baseGroup.add(fLens);
        }
        floodPostGeo.dispose();
        floodLensGeo.dispose();

        frontEntryZ = annexZ + L.annexD * 0.5 + 0.65 * S;
        plaqueHost = annexBody;
        plaqueOffset = [-1.25 * S, 1.05 * S];
    }

    // 512px Industrial Hazard & Sector Signage Plaque
    const matPlaque = makeCanvasDecal('mat_ct_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(28, 28, 108, h - 56);
        ctx2d.fillStyle = '#20242C';
        ctx2d.beginPath();
        ctx2d.arc(82, h * 0.5, 30, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.stripe;
        ctx2d.beginPath();
        ctx2d.arc(82, h * 0.5, 11, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 04', 156, h * 0.38, w - 186);
        ctx2d.fillStyle = floodHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('COOLING TOWER', 156, h * 0.70, w - 186);
    }, { width: 512, height: 192, dayEmissive: floodHex, dayEmissiveIntensity: 0.15, nightEmissive: floodHex, nightEmissiveIntensity: 0.95 });

    mountSurfaceDecal('ct_sector_plaque', plaqueHost, matPlaque, [2.35 * S, 0.88 * S], {
        face: '+z', offsetUV: plaqueOffset, surfaceOffset: 0.022 * S, parent: baseGroup
    });

    // 9. Stylized Sculpted Steam Plume (toggled by steamIntensity)
    if (steamIntensity !== 'none') {
        const steamGroup = makeGroup('ct_steam_plume_group');
        animGroup.add(steamGroup);

        const throatCoreGeo = makeSmoothBlob(L.rTowerTop * 0.76, {
            wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.1, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 101
        });
        const throatCore = markNamedPart(makeMesh('ct_steam_throat_core', throatCoreGeo, matSteam, false));
        throatCore.position.set(0, towerTopY - 0.55 * S, 0);
        steamGroup.add(throatCore);
        throatCoreGeo.dispose();

        const puffSpecs = [
            { x: 0.15, y: 1.05, z: -0.10, r: 3.15, sx: 1.08, sy: 0.86, sz: 1.04 },
            { x: -1.65, y: 1.45, z: 0.95, r: 2.35, sx: 1.02, sy: 0.88, sz: 0.96 },
            { x: 1.75, y: 1.70, z: -0.85, r: 2.45, sx: 1.05, sy: 0.90, sz: 1.00 },
            { x: 0.45, y: 2.85, z: -0.55, r: 2.95, sx: 1.12, sy: 0.88, sz: 1.04 },
            { x: -1.35, y: 3.25, z: -0.40, r: 2.15, sx: 0.98, sy: 0.90, sz: 0.96 },
            { x: 1.95, y: 3.65, z: -1.15, r: 2.30, sx: 1.08, sy: 0.86, sz: 1.02 },
            { x: 0.95, y: 4.75, z: -1.20, r: 2.65, sx: 1.15, sy: 0.85, sz: 1.05 },
            { x: 2.35, y: 5.45, z: -1.75, r: 2.10, sx: 1.10, sy: 0.84, sz: 0.98 },
            { x: -0.35, y: 5.50, z: -1.10, r: 1.85, sx: 1.02, sy: 0.88, sz: 0.96 }
        ];
        if (steamIntensity === 'heavy') {
            puffSpecs.push(
                { x: 1.65, y: 6.55, z: -2.15, r: 2.40, sx: 1.18, sy: 0.84, sz: 1.06 },
                { x: 3.25, y: 7.20, z: -2.75, r: 2.05, sx: 1.14, sy: 0.82, sz: 1.02 },
                { x: 0.40, y: 7.15, z: -2.05, r: 1.75, sx: 1.04, sy: 0.86, sz: 0.98 },
                { x: 2.55, y: 8.35, z: -3.20, r: 1.80, sx: 1.16, sy: 0.80, sz: 1.00 },
                { x: 4.10, y: 8.95, z: -3.85, r: 1.35, sx: 1.12, sy: 0.78, sz: 0.96, floatOk: true }
            );
        }

        for (const [idx, p] of puffSpecs.entries()) {
            const puffGeo = makeSmoothBlob(p.r * S, {
                wSeg: 12, hSeg: 9, amp: 0.14, freq: 2.2 + (idx % 3) * 0.25,
                scaleX: p.sx, scaleY: p.sy, scaleZ: p.sz, seed: 210 + idx * 17
            });
            const puff = makeMesh(`ct_steam_puff_${idx + 1}`, puffGeo, matSteam, false);
            puff.position.set(p.x * S, towerTopY + p.y * S, p.z * S);
            puff.rotation.y = (rand() - 0.5) * 0.45;
            if (p.floatOk) puff.userData.allowFloat = true;
            steamGroup.add(puff);
            puffGeo.dispose();
        }
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [hasPumpHouse ? -1.25 * S : 0, L.plinthH, frontEntryZ], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, towerTopY + 0.58 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pipe_port_1', animGroup, [L.plinthW * 0.5 + 0.40 * S, pipeBaseY, 1.15 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_ct_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_ct_tower_shell', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture' });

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