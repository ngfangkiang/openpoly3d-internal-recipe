// Asset: geothermal_power_station | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Turbine hall, hyperboloid cooling tower, Y-axis condenser fan, Z-axis governor wheel, steam separator, optional HV transformer yard

export const meta = {
    id: 'geothermal_power_station',
    name: 'Geothermal Power Station',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'power_generation'],
    sceneTags: ['geothermal', 'power_station', 'turbine', 'cooling_tower', 'green_energy', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_teal', options: ['eco_teal', 'volcanic_slate', 'alpine_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        fanBladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasTransformerYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eco Teal Geothermal Plant', values: { colorway: 'eco_teal', accentColor: '', towerHeightRatio: 1.0, fanBladeCount: 6, hasTransformerYard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wellhead Station', values: { colorway: 'alpine_white', accentColor: '', towerHeightRatio: 0.85, fanBladeCount: 4, hasTransformerYard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High-Output Geothermal Hub', values: { colorway: 'volcanic_slate', accentColor: '', towerHeightRatio: 1.2, fanBladeCount: 8, hasTransformerYard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Grid Dispatch', values: { colorway: 'volcanic_slate', accentColor: '#00E5FF', towerHeightRatio: 1.05, fanBladeCount: 6, hasTransformerYard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Alpine Steam Facility', values: { colorway: 'alpine_white', accentColor: '#FF9E2C', towerHeightRatio: 1.1, fanBladeCount: 5, hasTransformerYard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wind_turbine_generator', 'solar_tracker_array', 'hydroelectric_intake_valve', 'grid_battery_substation'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_teal', 'volcanic_slate', 'alpine_white'], 'eco_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.2, 1.0);
    const fanBladeCount = clampInt(options.fanBladeCount, 4, 8, 6);
    const hasTransformerYard = options.hasTransformerYard !== undefined ? Boolean(options.hasTransformerYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeightRatio, fanBladeCount, hasTransformerYard, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        eco_teal: { wall: '#2E6B5E', tower: '#D4CFC4', trim: '#3A434D', pipe: '#B8C4D0', brass: '#D4A24C', base: '#4E555E', glow: '#3FB950', insulator: '#7FD4E6' },
        volcanic_slate: { wall: '#3E4652', tower: '#7E848C', trim: '#252A32', pipe: '#9AA6B4', brass: '#D8963C', base: '#343942', glow: '#FF9E2C', insulator: '#8FD3F4' },
        alpine_white: { wall: '#E4E9EE', tower: '#D0D6DC', trim: '#3B4A58', pipe: '#B0BCC8', brass: '#C89844', base: '#58606A', glow: '#00E5FF', insulator: '#8CC8E8' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 4.40 * S,
        baseH: 0.24 * S,
        baseD: 3.10 * S,
        hallW: 2.15 * S,
        hallH: 1.52 * S,
        hallD: 1.85 * S,
        hallX: -0.78 * S,
        hallZ: 0.16 * S,
        towerX: 1.12 * S,
        towerZ: -0.32 * S,
        towerH: 2.75 * S * towerHeightRatio,
        rTowerBot: 0.88 * S,
        rTowerWaist: 0.56 * S,
        rTowerTop: 0.68 * S,
        throatDepth: 0.42 * S,
        rDrum: 0.30 * S,
        drumH: 1.18 * S,
        drumX: -0.18 * S,
        drumZ: -1.02 * S,
        rGear: 0.34 * S,
        rPipe: 0.085 * S,
        xfmrX: 1.25 * S,
        xfmrZ: 0.92 * S,
        hasTransformerYard,
        fanBladeCount
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.5;
    const matBase = makeMat('mat_geo_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matWall = makeMat('mat_geo_wall', 'primary_surface', { color: pal.wall, roughness: 0.46, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines' });
    const matTower = makeMat('mat_geo_tower', 'stone_mineral', { color: pal.tower, roughness: 0.84, metalness: 0.04, microKind: 'stone' });
    const matTrim = makeMat('mat_geo_trim', 'secondary_trim', { color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82 });
    const matPipe = makeMat('mat_geo_pipe', 'metal_hardware', { color: pal.pipe, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_geo_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotor = makeMat('mat_geo_rotor', 'metal_hardware', { color: pal.pipe, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matRotorHub = makeMat('mat_geo_rotor_hub', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y' });
    const matFlywheel = makeMat('mat_geo_flywheel', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matFlywheelHub = makeMat('mat_geo_flywheel_hub', 'secondary_trim', { color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_z' });
    const matGlass = makeMat('mat_geo_glass', 'glass_clear', { color: pal.insulator, roughness: 0.12, metalness: 0.18, transparent: true, opacity: 0.72, depthWrite: false });
    const matInsulator = makeMat('mat_geo_insulator', 'glass_clear', { color: pal.insulator, roughness: 0.14, metalness: 0.12 });
    const matGlow = makeMat('mat_geo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_geo_base) matByName.mat_geo_base.color.set(p.base);
        if (matByName.mat_geo_wall) matByName.mat_geo_wall.color.set(p.wall);
        if (matByName.mat_geo_tower) matByName.mat_geo_tower.color.set(p.tower);
        if (matByName.mat_geo_trim) matByName.mat_geo_trim.color.set(p.trim);
        if (matByName.mat_geo_pipe) matByName.mat_geo_pipe.color.set(p.pipe);
        if (matByName.mat_geo_brass) matByName.mat_geo_brass.color.set(p.brass);
        if (matByName.mat_geo_rotor) matByName.mat_geo_rotor.color.set(p.pipe);
        if (matByName.mat_geo_rotor_hub) matByName.mat_geo_rotor_hub.color.set(p.trim);
        if (matByName.mat_geo_flywheel) matByName.mat_geo_flywheel.color.set(p.brass);
        if (matByName.mat_geo_flywheel_hub) matByName.mat_geo_flywheel_hub.color.set(p.trim);
        if (matByName.mat_geo_glass) matByName.mat_geo_glass.color.set(p.insulator);
        if (matByName.mat_geo_insulator) matByName.mat_geo_insulator.color.set(p.insulator);
        if (matByName.mat_geo_glow) {
            matByName.mat_geo_glow.color.set(g);
            setDayEmissive(matByName.mat_geo_glow, g, 0.32);
            setNightEmissive(matByName.mat_geo_glow, g, 1.55);
        }
    });

    // 1. Concrete Foundation Plinth & Anchor Hardware
    const basePlinth = markNamedPart(makeMesh('geo_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, smooth), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseDeck = makeMesh('geo_base_deck', makeRoundedBox(L.baseW - 0.14 * S, 0.06 * S, L.baseD - 0.14 * S, 0.02 * S, 1, 2.5), matTrim);
    baseDeck.position.set(0, L.baseH + 0.015 * S, 0);
    animGroup.add(baseDeck);

    const boltGeo = makeRoundedBox(0.08 * S, 0.045 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`geo_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH + 0.02 * S, sz * (L.baseD * 0.44));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main Turbine Hall (Primary Mass + Recessed Bays + Roof Details)
    const deckTopY = L.baseH + 0.04 * S;
    const hallMain = markNamedPart(makeMesh('geo_turbine_hall', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.07 * S, 2, smooth, 0.96)), matWall));
    hallMain.position.set(L.hallX, deckTopY + L.hallH * 0.5 - 0.02 * S, L.hallZ);
    animGroup.add(hallMain);

    const hallRoof = markNamedPart(makeMesh('geo_hall_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW + 0.12 * S, 0.14 * S, L.hallD + 0.12 * S, 0.035 * S, 2, 2.5)), matTrim));
    hallRoof.position.set(L.hallX, deckTopY + L.hallH + 0.03 * S, L.hallZ);
    animGroup.add(hallRoof);

    const hallParapet = makeMesh('geo_hall_penthouse', makeRoundedBox(L.hallW * 0.62, 0.24 * S, L.hallD * 0.56, 0.04 * S, 2, 2.5), matTrim);
    hallParapet.position.set(L.hallX - 0.12 * S, deckTopY + L.hallH + 0.19 * S, L.hallZ - 0.08 * S);
    animGroup.add(hallParapet);

    const skyFrameGeo = makeRoundedBox(0.56 * S, 0.09 * S, 0.34 * S, 0.02 * S, 1, 2.5);
    const skyGlassGeo = makeRoundedBox(0.46 * S, 0.04 * S, 0.24 * S, 0.01 * S, 1, 2.5);
    for (const [si, sz] of [[-0.22 * S], [0.22 * S]].map((v, idx) => [idx + 1, v[0]])) {
        const frame = makeMesh(`geo_skylight_frame_${si}`, skyFrameGeo, matPipe);
        frame.position.set(L.hallX - 0.12 * S, deckTopY + L.hallH + 0.33 * S, L.hallZ - 0.08 * S + sz);
        const pane = makeMesh(`geo_skylight_glass_${si}`, skyGlassGeo, matGlass, false);
        pane.position.set(L.hallX - 0.12 * S, deckTopY + L.hallH + 0.365 * S, L.hallZ - 0.08 * S + sz);
        animGroup.add(frame, pane);
    }
    skyFrameGeo.dispose();
    skyGlassGeo.dispose();

    const hallFrontZ = L.hallZ + L.hallD * 0.5;
    const hallBackZ = L.hallZ - L.hallD * 0.5;

    const entryAlcove = markNamedPart(makeMesh('geo_hall_vestibule', makeRecessedPanel(0.68 * S, 0.92 * S, 0.26 * S, 0.09 * S, 0.18 * S, 0.02 * S), matTrim));
    entryAlcove.position.set(L.hallX - 0.56 * S, deckTopY + 0.46 * S, hallFrontZ + 0.08 * S);
    animGroup.add(entryAlcove);

    const entryAwning = makeMesh('geo_entry_awning', makeRoundedBox(0.84 * S, 0.07 * S, 0.36 * S, 0.018 * S, 1, 2.5), matPipe);
    entryAwning.position.set(L.hallX - 0.56 * S, deckTopY + 0.96 * S, hallFrontZ + 0.18 * S);
    animGroup.add(entryAwning);

    const frontVent = makeMesh('geo_front_louver_bay', makeRecessedPanel(0.72 * S, 0.42 * S, 0.16 * S, 0.07 * S, 0.10 * S, 0.015 * S), matTrim);
    frontVent.position.set(L.hallX + 0.38 * S, deckTopY + 1.08 * S, hallFrontZ + 0.04 * S);
    animGroup.add(frontVent);

    const backVent = makeMesh('geo_back_louver_bay', makeRecessedPanel(1.18 * S, 0.56 * S, 0.18 * S, 0.09 * S, 0.11 * S, 0.018 * S, { upAxis: '-z' }), matTrim);
    backVent.position.set(L.hallX - 0.10 * S, deckTopY + 0.82 * S, hallBackZ - 0.05 * S);
    animGroup.add(backVent);

    const slatGeo = makeRoundedBox(0.96 * S, 0.035 * S, 0.05 * S, 0.008 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const slat = makeMesh(`geo_back_slat_${li + 1}`, slatGeo, matPipe);
        slat.position.set(L.hallX - 0.10 * S, deckTopY + 0.65 * S + li * 0.11 * S, hallBackZ - 0.08 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const stripGeo = makeRoundedBox(0.54 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const frontStrip = makeMesh('geo_status_strip_front', stripGeo, matGlow, false);
    frontStrip.position.set(L.hallX + 0.38 * S, deckTopY + 1.35 * S, hallFrontZ + 0.02 * S);
    const backStrip = makeMesh('geo_status_strip_back', stripGeo, matGlow, false);
    backStrip.position.set(L.hallX - 0.10 * S, deckTopY + 1.24 * S, hallBackZ - 0.02 * S);
    animGroup.add(frontStrip, backStrip);
    stripGeo.dispose();

    const matTelemetry = makeCanvasDecal('mat_geo_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('GEO-THERM 04', 28, 68, w - 56);
        ctx2d.fillStyle = '#DCE6F0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OUTPUT: 84.6 MW  |  242 C', 28, 118, w - 56);
        for (let b = 0; b < 8; b++) {
            const bh = 24 + ((b * 17) % 52);
            ctx2d.fillStyle = b < 6 ? glowHex : pal.brass;
            ctx2d.fillRect(32 + b * 54, h - 28 - bh, 36, bh);
        }
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('geo_telemetry_sign', hallMain, matTelemetry, [0.76 * S, 0.38 * S], { face: '+z', offsetUV: [0.38 * S, -0.18 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // 3. Exposed Steam Turbine Governor Flywheel (Z-axis gear_pivot)
    const wheelCollarGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.12 * S], [0.16 * S, 0.16 * S], [0, 0.16 * S]], 14);
    wheelCollarGeo.rotateX(Math.PI * 0.5);
    const wheelCollar = makeMesh('geo_turbine_collar', wheelCollarGeo, matTrim);
    wheelCollar.position.set(L.hallX + 0.38 * S, deckTopY + 0.56 * S, hallFrontZ - 0.02 * S);
    animGroup.add(wheelCollar);
    wheelCollarGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.hallX + 0.38 * S, deckTopY + 0.56 * S, hallFrontZ + 0.16 * S], {
        role: 'turbine_governor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.44), 0.08 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('geo_governor_wheel', cogGeo, matFlywheel)));
    cogGeo.dispose();
    const fwHubGeo = makeLatheProfile([[0, -0.065 * S], [0.11 * S, -0.065 * S], [0.11 * S, 0.065 * S], [0, 0.065 * S]], 12);
    fwHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('geo_governor_hub', fwHubGeo, matFlywheelHub));
    fwHubGeo.dispose();

    // 4. Watertight Hyperboloid Cooling Tower + Diagonal Support Struts + Y-axis Condenser Fan
    const towerProfile = [[0, 0], [L.rTowerBot, 0]];
    const towerSteps = 12;
    for (let i = 1; i <= towerSteps; i++) {
        const t = i / towerSteps;
        const y = t * L.towerH;
        const waistT = (t - 0.68) / 0.68;
        const r = L.rTowerWaist + (L.rTowerBot - L.rTowerWaist) * Math.pow(Math.max(0, -waistT), 1.65)
            + (L.rTowerTop - L.rTowerWaist) * Math.pow(Math.max(0, waistT * 2.125), 1.55);
        towerProfile.push([r, y]);
    }
    const rThroat = L.rTowerTop - 0.11 * S;
    const throatFloorY = L.towerH - L.throatDepth;
    towerProfile.push([rThroat, L.towerH], [rThroat * 0.94, throatFloorY], [0, throatFloorY]);

    const towerMesh = markNamedPart(makeMesh('geo_cooling_tower', bakeConvexEdgeHighlight(makeLatheProfile(towerProfile, 24)), matTower));
    towerMesh.position.set(L.towerX, deckTopY - 0.03 * S, L.towerZ);
    animGroup.add(towerMesh);

    for (const [bi, yFrac, rRing] of [[1, 0.34, L.rTowerWaist + 0.14 * S], [2, 0.72, L.rTowerWaist + 0.05 * S]]) {
        const bandGeo = new THREE.TorusGeometry(rRing, 0.035 * S, 8, 24);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`geo_tower_band_${bi}`, bandGeo, matTrim);
        band.position.set(L.towerX, deckTopY + L.towerH * yFrac, L.towerZ);
        animGroup.add(band);
        bandGeo.dispose();
    }

    for (let si = 0; si < 6; si++) {
        const ang = (si / 6) * Math.PI * 2;
        const angNext = ang + 0.28;
        const pBot = [L.towerX + Math.cos(ang) * (L.rTowerBot + 0.04 * S), deckTopY, L.towerZ + Math.sin(ang) * (L.rTowerBot + 0.04 * S)];
        const pTop = [L.towerX + Math.cos(angNext) * (L.rTowerBot * 0.88), deckTopY + 0.42 * S, L.towerZ + Math.sin(angNext) * (L.rTowerBot * 0.88)];
        makeStrutBetween(`geo_tower_strut_${si + 1}`, pBot, pTop, 0.042 * S, matTrim, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });
    }

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.towerX, deckTopY + L.towerH - L.throatDepth * 0.48, L.towerZ], {
        role: 'condenser_fan', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.08 * S], [0.13 * S, -0.08 * S], [0.13 * S, 0.06 * S], [0.07 * S, 0.13 * S], [0, 0.14 * S]], 12);
    rotorPivot.add(markNamedPart(makeMesh('geo_fan_hub', fanHubGeo, matRotorHub)));
    fanHubGeo.dispose();

    const rBladeLen = rThroat * 0.74;
    const bladeGeo = makeRoundedBox(rBladeLen, 0.022 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let bi = 0; bi < fanBladeCount; bi++) {
        const ang = (bi / fanBladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.y = ang;
        const blade = makeMesh(`geo_fan_blade_${bi + 1}`, bladeGeo, matRotor);
        blade.position.set(0.09 * S + rBladeLen * 0.5, 0, 0);
        blade.rotation.x = 0.28;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // Aviation Beacon on Cooling Tower Rim
    const beaconBase = makeMesh('geo_beacon_mast', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.055 * S, 0.24 * S], [0, 0.24 * S]], 10), matTrim);
    beaconBase.position.set(L.towerX + L.rTowerTop - 0.05 * S, deckTopY + L.towerH - 0.04 * S, L.towerZ);
    const beaconLamp = makeMesh('geo_beacon_lamp', new THREE.SphereGeometry(0.072 * S, 10, 8), matGlow, false);
    beaconLamp.position.set(L.towerX + L.rTowerTop - 0.05 * S, deckTopY + L.towerH + 0.24 * S, L.towerZ);
    animGroup.add(beaconBase, beaconLamp);

    // 5. Steam Separator Pressure Vessel + Circular Pressure Gauge + Geothermal Pipework
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.65, 0], [L.rDrum, 0.14 * S],
        [L.rDrum, L.drumH - 0.16 * S], [L.rDrum * 0.62, L.drumH], [0, L.drumH]
    ], 16);
    const sepDrum = markNamedPart(makeMesh('geo_steam_separator', bakeConvexEdgeHighlight(drumGeo), matPipe));
    sepDrum.position.set(L.drumX, deckTopY + 0.18 * S, L.drumZ);
    animGroup.add(sepDrum);
    drumGeo.dispose();

    for (let li = 0; li < 3; li++) {
        const a = (li / 3) * Math.PI * 2 + 0.4;
        const pA = [L.drumX + Math.cos(a) * (L.rDrum * 0.85), deckTopY, L.drumZ + Math.sin(a) * (L.rDrum * 0.85)];
        const pB = [L.drumX + Math.cos(a) * (L.rDrum * 0.68), deckTopY + 0.30 * S, L.drumZ + Math.sin(a) * (L.rDrum * 0.68)];
        makeStrutBetween(`geo_separator_leg_${li + 1}`, pA, pB, 0.038 * S, matTrim, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    }

    const gaugeCapGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.14 * S, 0.06 * S], [0, 0.06 * S]], 16);
    gaugeCapGeo.rotateX(Math.PI * 0.5);
    const gaugeCap = makeMesh('geo_pressure_gauge_cap', gaugeCapGeo, matBrass);
    gaugeCap.position.set(L.drumX, deckTopY + 0.82 * S, L.drumZ + L.rDrum - 0.01 * S);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matGauge = makeCanvasDecal('mat_geo_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E4ECF2';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('geo_pressure_gauge_dial', gaugeCap, matGauge, [0.22 * S, 0.22 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // Sculpted Geothermal Steam Pipes
    const intakePts = [
        [-L.baseW * 0.48, deckTopY + 0.46 * S, L.hallZ],
        [L.hallX - L.hallW * 0.46, deckTopY + 0.46 * S, L.hallZ]
    ];
    animGroup.add(markNamedPart(makeMesh('geo_pipe_intake', makeTaperedTube(intakePts, L.rPipe, 8, 12), matPipe)));

    const transferPts = [
        [L.drumX, deckTopY + 0.18 * S + L.drumH * 0.88, L.drumZ],
        [L.drumX, deckTopY + 1.56 * S, L.drumZ],
        [L.hallX + 0.35 * S, deckTopY + 1.56 * S, L.hallZ - 0.25 * S],
        [L.hallX + 0.35 * S, deckTopY + 1.25 * S, L.hallZ - 0.25 * S]
    ];
    animGroup.add(markNamedPart(makeMesh('geo_pipe_steam_main', makeTaperedTube(transferPts, L.rPipe * 1.05, 16, 12), matPipe)));

    const condenserPts = [
        [L.hallX + L.hallW * 0.46, deckTopY + 0.96 * S, L.hallZ - 0.35 * S],
        [L.towerX - L.rTowerBot * 0.72, deckTopY + 0.96 * S, L.towerZ]
    ];
    animGroup.add(markNamedPart(makeMesh('geo_pipe_condenser', makeTaperedTube(condenserPts, L.rPipe * 1.15, 10, 12), matBrass)));

    const returnPts = [
        [L.drumX + L.rDrum * 0.7, deckTopY + 0.46 * S, L.drumZ],
        [L.baseW * 0.48, deckTopY + 0.46 * S, L.drumZ]
    ];
    animGroup.add(markNamedPart(makeMesh('geo_pipe_reinjection', makeTaperedTube(returnPts, L.rPipe, 8, 12), matPipe)));

    const flangeGeo = makeLatheProfile([[0, 0], [L.rPipe * 1.65, 0], [L.rPipe * 1.65, 0.055 * S], [L.rPipe * 1.25, 0.055 * S], [L.rPipe * 1.25, 0.14 * S], [0, 0.14 * S]], 14);
    const portAFlange = makeMesh('geo_flange_port_a', flangeGeo, matTrim);
    portAFlange.rotation.z = Math.PI * 0.5;
    portAFlange.position.set(-L.baseW * 0.48 + 0.02 * S, deckTopY + 0.46 * S, L.hallZ);
    const portBFlange = makeMesh('geo_flange_port_b', flangeGeo, matTrim);
    portBFlange.rotation.z = -Math.PI * 0.5;
    portBFlange.position.set(L.baseW * 0.48 - 0.02 * S, deckTopY + 0.46 * S, L.drumZ);
    animGroup.add(portAFlange, portBFlange);
    flangeGeo.dispose();

    // 6. Optional Step-Up High-Voltage Transformer Yard (Structure Knob)
    let xfmrGroup = null;
    if (hasTransformerYard) {
        xfmrGroup = new THREE.Group();
        xfmrGroup.name = 'geo_transformer_yard';
        const xfmrPad = makeMesh('geo_xfmr_pad', makeRoundedBox(1.16 * S, 0.12 * S, 0.88 * S, 0.025 * S, 1, 2.5), matTrim);
        xfmrPad.position.set(L.xfmrX, deckTopY + 0.04 * S, L.xfmrZ);
        xfmrGroup.add(xfmrPad);

        const xfmrTank = markNamedPart(makeMesh('geo_xfmr_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.68 * S, 0.58 * S, 0.04 * S, 2, 2.5)), matWall));
        xfmrTank.position.set(L.xfmrX, deckTopY + 0.42 * S, L.xfmrZ);
        xfmrGroup.add(xfmrTank);

        const finGeo = makeRoundedBox(0.05 * S, 0.52 * S, 0.66 * S, 0.01 * S, 1, 2.5);
        for (let fi = 0; fi < 4; fi++) {
            const fin = makeMesh(`geo_xfmr_fin_${fi + 1}`, finGeo, matTrim);
            fin.position.set(L.xfmrX - 0.27 * S + fi * 0.18 * S, deckTopY + 0.42 * S, L.xfmrZ);
            xfmrGroup.add(fin);
        }
        finGeo.dispose();

        const bushGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.065 * S, 0.06 * S], [0.042 * S, 0.08 * S],
            [0.062 * S, 0.13 * S], [0.038 * S, 0.16 * S], [0.058 * S, 0.21 * S],
            [0.032 * S, 0.25 * S], [0.048 * S, 0.30 * S], [0, 0.31 * S]
        ], 12);
        for (let bi = 0; bi < 3; bi++) {
            const bush = makeMesh(`geo_hv_bushing_${bi + 1}`, bushGeo, matInsulator);
            bush.position.set(L.xfmrX - 0.24 * S + bi * 0.24 * S, deckTopY + 0.74 * S, L.xfmrZ);
            xfmrGroup.add(bush);
        }
        bushGeo.dispose();

        const busPts = [
            [L.hallX + L.hallW * 0.46, deckTopY + 0.52 * S, L.xfmrZ],
            [L.xfmrX - 0.40 * S, deckTopY + 0.52 * S, L.xfmrZ]
        ];
        xfmrGroup.add(makeMesh('geo_xfmr_busbar', makeTaperedTube(busPts, 0.045 * S, 6, 8), matBrass));
        animGroup.add(xfmrGroup);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.baseW * 0.48, deckTopY + 0.46 * S, L.hallZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.48, deckTopY + 0.46 * S, L.drumZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.towerX, deckTopY + L.towerH + 0.06 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, hallMain, hallRoof], { name: 'col_turbine_hall', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerMesh, { name: 'col_cooling_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (xfmrGroup) {
        addAutoCollider(xfmrGroup, { name: 'col_transformer_yard', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}