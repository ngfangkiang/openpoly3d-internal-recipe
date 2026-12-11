// Asset: rocket_docking_port | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital spacecraft docking port with rotating capture collar, APAS guide petals,
// pressurized airlock hatch handwheel, and asymmetric cryo umbilical telemetry module.

export const meta = {
    id: 'rocket_docking_port',
    name: 'Orbital Rocket Docking Port',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'docking_airlock'],
    sceneTags: ['rocket', 'docking', 'space', 'airlock', 'station', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_dark', 'mars_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasUmbilicalModule: { type: 'boolean', group: 'structure', default: true },
        hasDockingHatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Station Standard',
            values: { colorway: 'orbital_white', accentColor: '', petalCount: 4, hasUmbilicalModule: true, hasDockingHatch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Petal Port',
            values: { colorway: 'titanium_dark', accentColor: '', petalCount: 3, hasUmbilicalModule: false, hasDockingHatch: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Petal Cargo Dock',
            values: { colorway: 'mars_industrial', accentColor: '', petalCount: 6, hasUmbilicalModule: true, hasDockingHatch: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Open Airlock',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', petalCount: 4, hasUmbilicalModule: true, hasDockingHatch: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stealth 5-Petal Tunnel',
            values: { colorway: 'titanium_dark', accentColor: '#FF9E2C', petalCount: 5, hasUmbilicalModule: false, hasDockingHatch: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'cryo_fuel_tank_module', 'space_station_airlock_corridor', 'lunar_rover_chassis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_dark', 'mars_industrial'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 3, 6, 4);
    const hasUmbilicalModule = options.hasUmbilicalModule !== undefined ? Boolean(options.hasUmbilicalModule) : true;
    const hasDockingHatch = options.hasDockingHatch !== undefined ? Boolean(options.hasDockingHatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasUmbilicalModule, hasDockingHatch, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#DCE4EC', trim: '#3A414A', collar: '#B8C4D0', brass: '#D4A24C', base: '#282E38', glow: '#00E5FF' },
        titanium_dark: { hull: '#525964', trim: '#2E333B', collar: '#8F9AA8', brass: '#C79446', base: '#20242C', glow: '#FF9E2C' },
        mars_industrial: { hull: '#D47644', trim: '#3A414A', collar: '#B8C4D0', brass: '#E2B45A', base: '#2B2F36', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        petalCount,
        hasUmbilicalModule,
        hasDockingHatch,
        baseW: 1.92 * S,
        baseH: 0.18 * S,
        baseD: 1.24 * S,
        housingW: 1.38 * S,
        housingH: 1.32 * S,
        housingD: 0.56 * S,
        housingZ: -0.08 * S,
        portY: 0.90 * S,
        collarZ: 0.34 * S,
        rTunnelOuter: 0.58 * S,
        rCollarOuter: 0.54 * S,
        rCollarInner: 0.41 * S,
        rBore: 0.39 * S,
        rHatch: 0.37 * S,
        rWheel: 0.145 * S
    });

    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, hdrMetalness: 0.22,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_dock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matCollar = makeMat('mat_dock_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_dock_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matBase = makeMat('mat_dock_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.06
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_trim) matByName.mat_dock_trim.color.set(p.trim);
        if (matByName.mat_dock_collar) matByName.mat_dock_collar.color.set(p.collar);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_base) matByName.mat_dock_base.color.set(p.base);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.32);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    // 1. Structural Deck Plinth & Tie-Down Hardware
    const baseSlab = markNamedPart(makeMesh(
        'dock_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const matHazardDecal = makeCanvasDecal('mat_dock_hazard_stripe', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h, 0);
            ctx2d.lineTo(x + h, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 512, height: 64, transparent: false, roughness: 0.72 });
    mountSurfaceDecal('dock_plinth_hazard', baseSlab, matHazardDecal, [L.baseW * 0.82, 0.08 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const padGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.22 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.038 * S], [0.024 * S, 0.048 * S], [0, 0.048 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`dock_shock_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.41), L.baseH + 0.012 * S, sz * (L.baseD * 0.37));
            const bolt = makeMesh(`dock_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.032 * S, sz * (L.baseD * 0.37));
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main Bulkhead Cradle & Pressure Tunnel Drum
    const housing = markNamedPart(makeMesh(
        'dock_bulkhead_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.055 * S, 2, 2.4, 0.94)),
        matHull
    ));
    housing.position.set(0, L.baseH + L.housingH * 0.5 - 0.02 * S, L.housingZ);
    animGroup.add(housing);

    const cradleSill = makeMesh(
        'dock_cradle_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.08 * S, 0.14 * S, L.housingD + 0.08 * S, 0.026 * S, 2, 2.5)),
        matTrim
    );
    cradleSill.position.set(0, L.baseH + 0.05 * S, L.housingZ);
    animGroup.add(cradleSill);

    const tunnelProfile = [
        [L.rBore, -0.44 * S],
        [L.rTunnelOuter + 0.05 * S, -0.44 * S],
        [L.rTunnelOuter + 0.05 * S, -0.36 * S],
        [L.rTunnelOuter, -0.34 * S],
        [L.rTunnelOuter, 0.24 * S],
        [L.rCollarOuter + 0.03 * S, 0.28 * S],
        [L.rCollarOuter + 0.03 * S, 0.33 * S],
        [L.rBore, 0.33 * S],
        [L.rBore, -0.44 * S]
    ];
    const tunnelGeo = bakeConvexEdgeHighlight(makeLatheProfile(tunnelProfile, 24));
    tunnelGeo.rotateX(Math.PI * 0.5);
    const tunnelDrum = markNamedPart(makeMesh('dock_tunnel_drum', tunnelGeo, matTrim));
    tunnelDrum.position.set(0, L.portY, 0);
    animGroup.add(tunnelDrum);
    tunnelGeo.dispose();

    const boreBackGeo = makeLatheProfile([[0, -0.02 * S], [L.rBore + 0.02 * S, -0.02 * S], [L.rBore + 0.02 * S, 0.03 * S], [0, 0.03 * S]], 20);
    boreBackGeo.rotateX(Math.PI * 0.5);
    const boreBack = makeMesh('dock_tunnel_bulkhead_back', boreBackGeo, matBase);
    boreBack.position.set(0, L.portY, -0.34 * S);
    animGroup.add(boreBack);
    boreBackGeo.dispose();

    const innerRingGlowGeo = new THREE.TorusGeometry(L.rBore - 0.012 * S, 0.014 * S, 8, 24);
    const innerRingGlow = makeMesh('dock_airlock_led_ring', innerRingGlowGeo, matGlow, false);
    innerRingGlow.position.set(0, L.portY, 0.24 * S);
    animGroup.add(innerRingGlow);
    innerRingGlowGeo.dispose();

    // Aft Station Interface Bolts & Ribbed Gussets (Back 3/4 Polish)
    const aftLugGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.06 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rLug = L.rTunnelOuter + 0.01 * S;
        const lug = makeMesh(`dock_aft_bolt_${i + 1}`, aftLugGeo, matBrass);
        lug.position.set(Math.cos(ang) * rLug, L.portY + Math.sin(ang) * rLug, -0.45 * S);
        lug.rotation.z = ang;
        animGroup.add(lug);
    }
    aftLugGeo.dispose();

    const matAftPlacard = makeCanvasDecal('mat_dock_aft_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222831';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('IDSS PORT-01', w * 0.5, 68, w - 36);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('PRESSURIZED AIRLOCK', w * 0.5, 112, w - 36);
    }, { width: 384, height: 144, transparent: false, roughness: 0.45 });
    mountSurfaceDecal('dock_aft_id_placard', housing, matAftPlacard, [0.46 * S, 0.17 * S], {
        face: '-z', offsetUV: [0, -0.44 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Diagonal Structural Buttress Struts
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `dock_buttress_front_${sideTag}`,
            [sx * 0.80 * S, L.baseH + 0.02 * S, 0.24 * S],
            [sx * 0.56 * S, L.portY - 0.14 * S, 0.16 * S],
            [0.044 * S, 0.036 * S], matTrim, { embed: 0.03 * S, parent: animGroup }
        );
        makeStrutBetween(
            `dock_buttress_aft_${sideTag}`,
            [sx * 0.80 * S, L.baseH + 0.02 * S, -0.40 * S],
            [sx * 0.56 * S, L.portY - 0.14 * S, -0.32 * S],
            [0.044 * S, 0.036 * S], matTrim, { embed: 0.03 * S, parent: animGroup }
        );
    }

    // Top Radiator Fin Bank & Alignment Target Hood (Top-Down & Front Polish)
    const finGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.42 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`dock_top_radiator_${f + 1}`, finGeo, matTrim);
        fin.position.set((-0.34 + f * 0.17) * S, L.baseH + L.housingH + 0.015 * S, L.housingZ - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const alignHood = markNamedPart(makeMesh(
        'dock_align_target_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.20 * S, 0.022 * S, 2, 2.4)),
        matTrim
    ));
    alignHood.position.set(0, L.baseH + L.housingH + 0.095 * S, 0.04 * S);
    animGroup.add(alignHood);

    const beaconCupGeo = makeLatheProfile([[0.042 * S, 0], [0.042 * S, 0.03 * S], [0.032 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const beaconBulbGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cup = makeMesh(`dock_beacon_cup_${tag}`, beaconCupGeo, matTrim);
        cup.position.set(sx * 0.22 * S, L.baseH + L.housingH + 0.02 * S, 0.10 * S);
        const bulb = makeMesh(`dock_align_beacon_${tag}`, beaconBulbGeo, matGlow, false);
        bulb.position.set(sx * 0.22 * S, L.baseH + L.housingH + 0.075 * S, 0.10 * S);
        animGroup.add(cup, bulb);
    }
    beaconCupGeo.dispose();
    beaconBulbGeo.dispose();

    // 3. Flanged Propellant Transfer Ports (port_a / port_b)
    const pipeFlangeGeo = makeLatheProfile([
        [0.08 * S, 0], [0.155 * S, 0], [0.155 * S, 0.042 * S],
        [0.118 * S, 0.042 * S], [0.118 * S, 0.19 * S], [0.08 * S, 0.19 * S], [0.08 * S, 0]
    ], 14);
    for (const sx of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`dock_pipe_port_${sx > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matTrim));
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * (L.housingW * 0.5 - 0.02 * S), L.portY - 0.18 * S, L.housingZ);
        animGroup.add(portMesh);
    }
    pipeFlangeGeo.dispose();

    // 4. Primary Rotating Docking Capture Collar (gear_pivot — Strictly Centered at [0,0,0], radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.portY, L.collarZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const collarProfile = [
        [L.rCollarInner, -0.05 * S],
        [L.rCollarOuter, -0.05 * S],
        [L.rCollarOuter + 0.025 * S, 0.0],
        [L.rCollarOuter + 0.025 * S, 0.075 * S],
        [L.rCollarOuter - 0.02 * S, 0.105 * S],
        [L.rCollarInner + 0.02 * S, 0.105 * S],
        [L.rCollarInner, 0.07 * S],
        [L.rCollarInner, -0.05 * S]
    ];
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 24));
    collarGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('dock_locking_collar', collarGeo, matCollar)));
    collarGeo.dispose();

    const sealGeo = new THREE.TorusGeometry((L.rCollarInner + L.rCollarOuter) * 0.5, 0.022 * S, 8, 24);
    const sealMesh = makeMesh('dock_capture_seal', sealGeo, matRubber);
    sealMesh.position.set(0, 0, 0.108 * S);
    gearPivot.add(sealMesh);
    sealGeo.dispose();

    // APAS Capture Guide Petals & Interleaved Locking Latches
    const petalPts = [
        [-0.125 * S, 0],
        [0.125 * S, 0],
        [0.082 * S, 0.20 * S],
        [-0.082 * S, 0.20 * S]
    ];
    const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.085 * S, 0.09 * S, 0.012 * S, 1, 2.5));
    const clampBoltGeo = makeLatheProfile([[0, -0.02 * S], [0.024 * S, -0.02 * S], [0.024 * S, 0.028 * S], [0, 0.034 * S]], 6);
    clampBoltGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const rMid = (L.rCollarInner + L.rCollarOuter) * 0.5;

        const petalPivot = new THREE.Group();
        petalPivot.rotation.z = ang;
        const petalMesh = makeMesh(`dock_guide_petal_${i + 1}`, petalGeo, matCollar);
        petalMesh.position.set(0, rMid - 0.02 * S, 0.095 * S);
        petalMesh.rotation.x = 0.52;
        petalPivot.add(petalMesh);

        const railMesh = makeMesh(`dock_petal_rail_${i + 1}`, makeRoundedBox(0.14 * S, 0.03 * S, 0.048 * S, 0.006 * S, 1, 2.5), matBrass);
        railMesh.position.set(0, rMid + 0.06 * S, 0.19 * S);
        railMesh.rotation.x = 0.52;
        petalPivot.add(railMesh);
        gearPivot.add(petalPivot);

        const latchAng = ang + Math.PI / petalCount;
        const latchMesh = makeMesh(`dock_clamp_latch_${i + 1}`, latchGeo, matBrass);
        latchMesh.position.set(Math.cos(latchAng) * (L.rCollarOuter - 0.01 * S), Math.sin(latchAng) * (L.rCollarOuter - 0.01 * S), 0.075 * S);
        latchMesh.rotation.z = latchAng;
        gearPivot.add(latchMesh);

        const boltMesh = makeMesh(`dock_collar_bolt_${i + 1}`, clampBoltGeo, matBrass);
        boltMesh.position.set(Math.cos(latchAng) * rMid, Math.sin(latchAng) * rMid, 0.105 * S);
        gearPivot.add(boltMesh);
    }
    petalGeo.dispose();
    latchGeo.dispose();
    clampBoltGeo.dispose();

    // 5. Optional Pressurized Airlock Hatch + Manual Locking Handwheel (rotor_pivot)
    if (hasDockingHatch) {
        const hatchProfile = [
            [0, -0.04 * S],
            [L.rHatch, -0.04 * S],
            [L.rHatch, 0.045 * S],
            [L.rHatch - 0.035 * S, 0.072 * S],
            [0, 0.078 * S]
        ];
        const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile(hatchProfile, 22));
        hatchGeo.rotateX(Math.PI * 0.5);
        const hatchDoor = markNamedPart(makeMesh('dock_airlock_hatch', hatchGeo, matHull));
        hatchDoor.position.set(0, L.portY, 0.14 * S);
        animGroup.add(hatchDoor);
        hatchGeo.dispose();

        const hatchGasketGeo = new THREE.TorusGeometry(L.rHatch - 0.012 * S, 0.02 * S, 8, 22);
        const hatchGasket = makeMesh('dock_hatch_gasket', hatchGasketGeo, matRubber);
        hatchGasket.position.set(0, L.portY, 0.19 * S);
        animGroup.add(hatchGasket);
        hatchGasketGeo.dispose();

        const portholeRimGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 18);
        const portholeRim = makeMesh('dock_porthole_rim', portholeRimGeo, matTrim);
        portholeRim.position.set(0, L.portY + 0.17 * S, 0.215 * S);
        animGroup.add(portholeRim);
        portholeRimGeo.dispose();

        const portholeGlassGeo = makeLatheProfile([[0, -0.01 * S], [0.108 * S, -0.01 * S], [0.108 * S, 0.012 * S], [0, 0.015 * S]], 16);
        portholeGlassGeo.rotateX(Math.PI * 0.5);
        const portholeGlass = makeMesh('dock_porthole_glass', portholeGlassGeo, matGlass, false);
        portholeGlass.position.set(0, L.portY + 0.17 * S, 0.212 * S);
        animGroup.add(portholeGlass);
        portholeGlassGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.portY - 0.06 * S, 0.255 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.02 * S, 8, 18);
        rotorPivot.add(markNamedPart(makeMesh('dock_hatch_wheel_rim', wheelRimGeo, matBrass)));
        wheelRimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('dock_hatch_spoke_1', spokeGeo, matCollar);
        const sp2 = makeMesh('dock_hatch_spoke_2', spokeGeo, matCollar);
        sp2.rotation.z = Math.PI * 0.5;
        rotorPivot.add(sp1, sp2);
        spokeGeo.dispose();

        const wheelHubGeo = makeLatheProfile([[0, -0.04 * S], [0.042 * S, -0.04 * S], [0.042 * S, 0.028 * S], [0, 0.032 * S]], 10);
        wheelHubGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(makeMesh('dock_hatch_wheel_hub', wheelHubGeo, matCollar));
        wheelHubGeo.dispose();
    }

    // 6. Optional Asymmetric Cryo Umbilical & Telemetry Module (+X side, clear of collar sweep)
    if (hasUmbilicalModule) {
        const umbX = 0.84 * S;
        const umbY = L.baseH + 0.42 * S;
        const umbZ = -0.10 * S;

        const umbBox = markNamedPart(makeMesh(
            'dock_umbilical_cabinet',
            bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.56 * S, 0.36 * S, 0.036 * S, 0.035 * S, 0.012 * S, { upAxis: '+z' })),
            matHull
        ));
        umbBox.position.set(umbX, umbY, umbZ);
        animGroup.add(umbBox);

        const matTelemetry = makeCanvasDecal('mat_dock_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1721';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.38, 44, 0, Math.PI * 2);
            ctx2d.moveTo(w * 0.5 - 58, h * 0.38); ctx2d.lineTo(w * 0.5 + 58, h * 0.38);
            ctx2d.moveTo(w * 0.5, h * 0.38 - 58); ctx2d.lineTo(w * 0.5, h * 0.38 + 58);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('ALIGN OK', w * 0.5, h * 0.72, w - 32);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('101.3 kPa', w * 0.5, h * 0.87, w - 32);
        }, {
            width: 256, height: 320, transparent: false, roughness: 0.22,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('dock_telemetry_screen', umbBox, matTelemetry, [0.22 * S, 0.34 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Circular Pressure Gauge Dial on Top of Umbilical Cabinet
        const gaugeCylGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.055 * S], [0.082 * S, 0.062 * S], [0, 0.062 * S]], 16);
        gaugeCylGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = makeMesh('dock_cryo_gauge_body', gaugeCylGeo, matTrim);
        gaugeBody.position.set(umbX, umbY + 0.36 * S, umbZ + 0.04 * S);
        animGroup.add(gaugeBody);
        gaugeCylGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_dock_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E28';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.78, h * 0.30);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.65);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.2, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.1 });
        mountSurfaceDecal('dock_cryo_gauge_dial', gaugeBody, matGaugeDial, [0.148 * S, 0.148 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved Cryo Flex-Hoses Connecting Umbilical Cabinet to Bulkhead
        const hose1Geo = makeTaperedTube([
            [umbX - 0.12 * S, umbY + 0.14 * S, umbZ - 0.04 * S],
            [umbX - 0.22 * S, umbY + 0.26 * S, umbZ - 0.14 * S],
            [0.54 * S, L.portY + 0.18 * S, L.housingZ - 0.06 * S]
        ], 0.028 * S, 10, 8);
        const hose2Geo = makeTaperedTube([
            [umbX - 0.12 * S, umbY - 0.10 * S, umbZ - 0.04 * S],
            [umbX - 0.24 * S, umbY - 0.16 * S, umbZ - 0.14 * S],
            [0.54 * S, L.portY - 0.28 * S, L.housingZ - 0.06 * S]
        ], 0.026 * S, 10, 8);
        animGroup.add(makeMesh('dock_cryo_hose_upper', hose1Geo, matRubber), makeMesh('dock_cryo_hose_lower', hose2Geo, matRubber));
        hose1Geo.dispose();
        hose2Geo.dispose();

        // Asymmetric Telemetry Comms Mast on +X Shoulder
        makeStrutBetween(
            'dock_comms_mast',
            [0.56 * S, L.baseH + L.housingH - 0.06 * S, L.housingZ - 0.08 * S],
            [0.64 * S, L.baseH + L.housingH + 0.34 * S, L.housingZ - 0.10 * S],
            [0.024 * S, 0.016 * S], matTrim, { embed: 0.02 * S, parent: animGroup }
        );
        const dishGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.03 * S], [0.095 * S, 0.042 * S], [0, 0.012 * S]], 14);
        dishGeo.rotateX(Math.PI * 0.42);
        const dish = makeMesh('dock_comms_dish', dishGeo, matCollar);
        dish.position.set(0.64 * S, L.baseH + L.housingH + 0.32 * S, L.housingZ - 0.08 * S);
        const mastTip = makeMesh('dock_comms_tip', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        mastTip.position.set(0.64 * S, L.baseH + L.housingH + 0.36 * S, L.housingZ - 0.03 * S);
        animGroup.add(dish, mastTip);
        dishGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.17 * S), L.portY - 0.18 * S, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.17 * S, L.portY - 0.18 * S, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.baseH + L.housingH + 0.165 * S, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(housing, { name: 'col_dock_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_dock_collar', type: 'box', parentNode: gearPivot, layer: 'mechanism' });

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