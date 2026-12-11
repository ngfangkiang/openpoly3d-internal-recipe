// Asset: steampunk_boiler | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Features: Domed riveted pressure vessel, recessed firebox, Watt flyball governor, front cog valve & side flywheel

export const meta = {
    id: 'steampunk_boiler',
    name: 'Steampunk Brass Pressure Boiler',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'furnace_core'],
    sceneTags: ['boiler', 'steampunk', 'machinery', 'brass', 'furnace', 'steam', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_brass', options: ['copper_brass', 'cast_iron_gold', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boilerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasDualStacks: { type: 'boolean', group: 'structure', default: true },
        hasFlywheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper & Brass Hero Boiler',
            values: { colorway: 'copper_brass', accentColor: '', boilerHeight: 1.0, hasDualStacks: true, hasFlywheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Stack Unit',
            values: { colorway: 'cast_iron_gold', accentColor: '', boilerHeight: 0.8, hasDualStacks: false, hasFlywheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand High-Pressure Furnace',
            values: { colorway: 'copper_brass', accentColor: '#FF7A1A', boilerHeight: 1.25, hasDualStacks: true, hasFlywheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Aether Core',
            values: { colorway: 'cast_iron_gold', accentColor: '#00E5FF', boilerHeight: 1.05, hasDualStacks: true, hasFlywheel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Single-Stack Flywheel',
            values: { colorway: 'verdigris_bronze', accentColor: '#FFB347', boilerHeight: 0.95, hasDualStacks: false, hasFlywheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['steampunk_pressure_pipe', 'steampunk_clockwork_turret', 'steampunk_airship_dock', 'steampunk_coal_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_brass', 'cast_iron_gold', 'verdigris_bronze'], 'copper_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boilerHeight = clamp(options.boilerHeight, 0.8, 1.25, 1.0);
    const hasDualStacks = options.hasDualStacks !== undefined ? Boolean(options.hasDualStacks) : true;
    const hasFlywheel = options.hasFlywheel !== undefined ? Boolean(options.hasFlywheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boilerHeight, hasDualStacks, hasFlywheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        copper_brass: {
            hull: '#B86B43', iron: '#343A42', brass: '#D8A64A', base: '#2B2F36',
            water: '#2CA6A4', ember: '#FF7B24'
        },
        cast_iron_gold: {
            hull: '#3E4652', iron: '#262B33', brass: '#E0B252', base: '#22262C',
            water: '#3688B8', ember: '#FF9E2C'
        },
        verdigris_bronze: {
            hull: '#4D8A7B', iron: '#383C3E', brass: '#C99648', base: '#2D3234',
            water: '#2B939A', ember: '#FF8C32'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_brass;
    const glowHex = resolveHex(accentColor, pal.ember);

    const baseH = 0.16 * S;
    const fireboxH = 0.56 * S;
    const drumBotY = baseH + fireboxH - 0.04 * S;
    const drumCylH = 1.04 * boilerHeight * S;
    const drumDomeH = 0.28 * S;
    const drumTopY = drumBotY + drumCylH + drumDomeH;
    const rDrum = 0.50 * S;
    const stack1H = (0.72 + 0.18 * boilerHeight) * S;
    const stack1BaseY = drumBotY + drumCylH * 0.72;

    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH,
        baseD: 1.32 * S,
        fireboxW: 1.08 * S,
        fireboxH,
        fireboxD: 1.02 * S,
        rDrum,
        drumBotY,
        drumCylH,
        drumDomeH,
        drumTopY,
        rSteamDome: 0.21 * S,
        steamDomeY: drumTopY - 0.04 * S,
        govPivotY: drumTopY + 0.34 * S,
        rGov: 0.15 * S,
        rGauge: 0.15 * S,
        gaugeY: drumBotY + drumCylH * 0.64,
        gaugeZ: rDrum + 0.09 * S,
        rGear: 0.19 * S,
        gearX: -0.32 * S,
        gearY: drumBotY + drumCylH * 0.28,
        gearZ: rDrum + 0.11 * S,
        rFlywheel: 0.34 * S,
        flywheelX: -rDrum - 0.20 * S,
        flywheelY: drumBotY + drumCylH * 0.38,
        flywheelZ: 0.12 * S,
        portX: 0.72 * S,
        portY: baseH + 0.28 * S,
        portZ: -0.22 * S,
        stack1X: -0.34 * S,
        stack1Z: -0.36 * S,
        rStack1: 0.115 * S,
        stack1BaseY,
        stack1H,
        stack1TopY: stack1BaseY + stack1H,
        stack2X: 0.36 * S,
        stack2Z: -0.34 * S,
        rStack2: 0.09 * S,
        stack2H: (0.52 + 0.14 * boilerHeight) * S
    });

    const matBase = makeMat('mat_boiler_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matHull = makeMat('mat_boiler_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_boiler_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'metal'
    });
    const matBrass = makeMat('mat_boiler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_boiler_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFlywheel = makeMat('mat_boiler_flywheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matGovernor = makeMat('mat_boiler_governor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_boiler_water', 'cloth_accent', {
        color: pal.water, roughness: 0.14, metalness: 0.10
    });
    const matEmber = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex, roughness: 0.26, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_brass;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_boiler_base) matByName.mat_boiler_base.color.set(p.base);
        if (matByName.mat_boiler_hull) matByName.mat_boiler_hull.color.set(p.hull);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_gear) matByName.mat_boiler_gear.color.set(p.brass);
        if (matByName.mat_boiler_flywheel) matByName.mat_boiler_flywheel.color.set(p.brass);
        if (matByName.mat_boiler_governor) matByName.mat_boiler_governor.color.set(p.brass);
        if (matByName.mat_boiler_water) matByName.mat_boiler_water.color.set(p.water);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.55);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.75);
        }
    });

    const segMed = lodSeg(18, 12);
    const segLow = lodSeg(12, 8);

    // 1. Heavy Plinth Base & Corner Anchor Bolts
    const basePlinth = markNamedPart(makeMesh(
        'boiler_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const anchorGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.025 * S], [0.036 * S, 0.025 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`boiler_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    // 2. Cast-Iron Firebox Hearth & Recessed Glowing Furnace
    const fireboxBody = markNamedPart(makeMesh(
        'boiler_firebox_hearth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW, L.fireboxH, L.fireboxD, 0.04 * S, 2, 2.5)),
        matIron
    ));
    fireboxBody.position.set(0, L.baseH + L.fireboxH * 0.5 - 0.01 * S, 0);
    animGroup.add(fireboxBody);

    const furnaceBay = markNamedPart(makeMesh(
        'boiler_firebox_bay',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.38 * S, 0.12 * S, 0.065 * S, 0.08 * S, 0.015 * S, { upAxis: '+z' })),
        matIron
    ));
    furnaceBay.position.set(0, L.baseH + 0.28 * S, L.fireboxD * 0.5 + 0.02 * S);
    animGroup.add(furnaceBay);

    const emberCore = markNamedPart(makeMesh(
        'boiler_ember_core',
        makeRoundedBox(0.41 * S, 0.24 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matEmber, false
    ));
    emberCore.position.set(0, L.baseH + 0.28 * S, L.fireboxD * 0.5 + 0.012 * S);
    animGroup.add(emberCore);

    const grateBarGeo = makeRoundedBox(0.022 * S, 0.25 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    for (let i = -2; i <= 2; i++) {
        const bar = makeMesh(`boiler_firebox_grate_${i + 3}`, grateBarGeo, matIron);
        bar.position.set(i * 0.075 * S, L.baseH + 0.28 * S, L.fireboxD * 0.5 + 0.052 * S);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const latchMesh = makeMesh('boiler_firebox_latch', makeRoundedBox(0.08 * S, 0.03 * S, 0.04 * S, 0.008 * S, 1, 2.5), matBrass);
    latchMesh.position.set(0.24 * S, L.baseH + 0.28 * S, L.fireboxD * 0.5 + 0.085 * S);
    animGroup.add(latchMesh);

    // Front Riveted Nameplate Decal on Plinth
    const matPlate = makeCanvasDecal('mat_boiler_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A2816';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0B252';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F6D788';
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV STEAM', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 192, roughness: 0.28, metalness: 0.45 });
    mountSurfaceDecal('boiler_nameplate_decal', basePlinth, matPlate, [0.44 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Rear Clean-out Hatch (Back-3/4 Detail)
    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_ash_hatch',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.30 * S, 0.08 * S, 0.05 * S, 0.045 * S, 0.012 * S, { upAxis: '-z' })),
        matIron
    ));
    rearHatch.position.set(0, L.baseH + 0.27 * S, -L.fireboxD * 0.5 - 0.015 * S);
    animGroup.add(rearHatch);

    const rearLatch = makeMesh('boiler_rear_hatch_wheel', new THREE.TorusGeometry(0.065 * S, 0.014 * S, 8, 12), matBrass);
    rearLatch.position.set(0, L.baseH + 0.27 * S, -L.fireboxD * 0.5 - 0.058 * S);
    animGroup.add(rearLatch);

    // 3. Primary Vertical Pressure Vessel (Watertight Domed Lathe)
    const drumPts = [
        [0, 0],
        [L.rDrum * 0.96, 0],
        [L.rDrum * 1.01, L.drumCylH * 0.14],
        [L.rDrum * 1.03, L.drumCylH * 0.52],
        [L.rDrum * 1.00, L.drumCylH * 0.94],
        [L.rDrum * 0.95, L.drumCylH + L.drumDomeH * 0.18],
        [L.rDrum * 0.78, L.drumCylH + L.drumDomeH * 0.56],
        [L.rDrum * 0.46, L.drumCylH + L.drumDomeH * 0.88],
        [0, L.drumCylH + L.drumDomeH]
    ];
    const drumMesh = markNamedPart(makeMesh(
        'boiler_pressure_vessel',
        makeLatheProfile(drumPts, segMed),
        matHull
    ));
    drumMesh.position.set(0, L.drumBotY, 0);
    animGroup.add(drumMesh);

    // 3 Riveted Cast-Iron Compression Bands + Studs
    const bandFracs = [0.10, 0.50, 0.90];
    const bandGeo = makeLatheProfile([
        [L.rDrum * 0.98, 0],
        [L.rDrum * 1.055, 0],
        [L.rDrum * 1.065, 0.018 * S],
        [L.rDrum * 1.065, 0.064 * S],
        [L.rDrum * 1.055, 0.082 * S],
        [L.rDrum * 0.98, 0.082 * S]
    ], segMed);
    const rivetGeo = new THREE.CylinderGeometry(0.015 * S, 0.018 * S, 0.022 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);

    for (let b = 0; b < bandFracs.length; b++) {
        const yBand = L.drumBotY + L.drumCylH * bandFracs[b] - 0.04 * S;
        const band = makeMesh(`boiler_compression_band_${b + 1}`, bandGeo, matIron);
        band.position.set(0, yBand, 0);
        animGroup.add(band);

        const rivetCount = 10;
        for (let r = 0; r < rivetCount; r++) {
            const ang = (r / rivetCount) * Math.PI * 2;
            const rRad = L.rDrum * 1.065;
            const rivet = makeMesh(`boiler_rivet_${b + 1}_${r + 1}`, rivetGeo, matBrass, false);
            rivet.position.set(Math.sin(ang) * rRad, yBand + 0.041 * S, Math.cos(ang) * rRad);
            rivet.rotation.y = ang;
            animGroup.add(rivet);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 4. Top Brass Steam Dome & Spinning Watt Centrifugal Governor (Y-Axis)
    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rSteamDome * 1.18, 0],
        [L.rSteamDome * 1.18, 0.045 * S],
        [L.rSteamDome, 0.055 * S],
        [L.rSteamDome, 0.22 * S],
        [L.rSteamDome * 0.82, 0.30 * S],
        [L.rSteamDome * 0.36, 0.34 * S],
        [0, 0.35 * S]
    ], segLow);
    const steamDome = markNamedPart(makeMesh('boiler_steam_dome', domeGeo, matBrass));
    steamDome.position.set(0, L.steamDomeY, 0);
    animGroup.add(steamDome);
    domeGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.govPivotY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleGeo = makeLatheProfile([
        [0, -0.06 * S], [0.028 * S, -0.06 * S], [0.028 * S, 0.26 * S],
        [0.048 * S, 0.28 * S], [0.032 * S, 0.33 * S], [0, 0.34 * S]
    ], 10);
    rotorPivot.add(markNamedPart(makeMesh('boiler_governor_spindle', spindleGeo, matGovernor)));
    spindleGeo.dispose();

    const collarMesh = makeMesh('boiler_governor_collar', makeLatheProfile([[0.026 * S, 0], [0.06 * S, 0], [0.06 * S, 0.05 * S], [0.026 * S, 0.05 * S]], 10), matIron);
    collarMesh.position.set(0, 0.05 * S, 0);
    rotorPivot.add(collarMesh);

    const ballGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ballPos = [sgn * L.rGov, 0.14 * S, 0];
        makeStrutBetween(`boiler_gov_upper_arm_${tag}`, [0, 0.28 * S, 0], ballPos, 0.012 * S, matGovernor, { embed: 0.012 * S, parent: rotorPivot });
        makeStrutBetween(`boiler_gov_lower_arm_${tag}`, [0, 0.075 * S, 0], ballPos, 0.010 * S, matIron, { embed: 0.012 * S, parent: rotorPivot });
        const flyball = makeMesh(`boiler_gov_flyball_${tag}`, ballGeo, matGovernor);
        flyball.position.set(ballPos[0], ballPos[1], ballPos[2]);
        rotorPivot.add(flyball);
    }
    ballGeo.dispose();

    // 5. Front Pressure Gauge with Circular Canvas Decal
    const gaugeHousingGeo = makeLatheProfile([
        [0, -0.09 * S], [0.06 * S, -0.09 * S], [0.06 * S, -0.02 * S],
        [L.rGauge * 1.12, -0.02 * S], [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]
    ], segLow);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('boiler_pressure_gauge_housing', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(0.14 * S, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_boiler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FBF2DC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2B241E';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#D93829';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.37, Math.PI * 1.82, Math.PI * 2.22); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * (0.78 + (t / 8) * 1.44);
            ctx2d.strokeStyle = t >= 6 ? '#D93829' : '#2B241E';
            ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * w * 0.31);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2B241E';
        ctx2d.font = 'bold 28px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + w * 0.24, w * 0.45);
        ctx2d.strokeStyle = '#1E1B18';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - w * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#C89238';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.78;
    mountSurfaceDecal('boiler_pressure_gauge_dial', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Vertical Glass Water Sight-Tube (Front-Right)
    const sightX = 0.44 * S;
    const sightZ = 0.28 * S;
    const sightBotY = L.drumBotY + L.drumCylH * 0.22;
    const sightTopY = L.drumBotY + L.drumCylH * 0.72;
    const sightMidY = (sightBotY + sightTopY) * 0.5;
    const sightH = sightTopY - sightBotY;

    const sightGlass = markNamedPart(makeMesh(
        'boiler_sight_glass_tube',
        makeLatheProfile([[0.036 * S, 0], [0.036 * S, sightH]], 10),
        matGlass, false
    ));
    sightGlass.position.set(sightX, sightBotY, sightZ);
    animGroup.add(sightGlass);

    const sightFluid = makeMesh(
        'boiler_sight_glass_fluid',
        makeLatheProfile([[0, 0], [0.025 * S, 0], [0.025 * S, sightH * 0.64], [0, sightH * 0.64]], 10),
        matWater, false
    );
    sightFluid.position.set(sightX, sightBotY + 0.01 * S, sightZ);
    animGroup.add(sightFluid);

    for (const [idx, yCap] of [sightBotY, sightTopY].entries()) {
        const cap = makeMesh(`boiler_sight_valve_${idx + 1}`, makeLatheProfile([[0, -0.025 * S], [0.052 * S, -0.025 * S], [0.052 * S, 0.025 * S], [0, 0.025 * S]], 10), matBrass);
        cap.position.set(sightX, yCap, sightZ);
        animGroup.add(cap);
        makeStrutBetween(`boiler_sight_elbow_${idx + 1}`, [sightX * 0.72, yCap, sightZ * 0.72], [sightX, yCap, sightZ], 0.024 * S, matBrass, { embed: 0.02 * S, parent: animGroup });
    }
    makeStrutBetween('boiler_sight_guard_rod', [sightX + 0.044 * S, sightBotY, sightZ + 0.02 * S], [sightX + 0.044 * S, sightTopY, sightZ + 0.02 * S], 0.008 * S, matIron, { embed: 0.015 * S, parent: animGroup });

    // 7. Front Rotary Brass Valve Cog (gear_pivot, Z-Axis)
    const valveMount = makeMesh('boiler_valve_housing', makeRoundedBox(0.16 * S, 0.16 * S, 0.18 * S, 0.024 * S, 1, 2.5), matIron);
    valveMount.position.set(L.gearX, L.gearY, L.gearZ - 0.12 * S);
    animGroup.add(valveMount);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const frontCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45), 0.055 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('boiler_front_valve_cog', frontCogGeo, matGear)));
    frontCogGeo.dispose();

    const frontWheelRim = new THREE.TorusGeometry(L.rGear * 0.68, 0.018 * S, 8, 16);
    const frontWheelMesh = makeMesh('boiler_front_valve_rim', frontWheelRim, matGear);
    frontWheelMesh.position.set(0, 0, 0.055 * S);
    gearPivot.add(frontWheelMesh);
    frontWheelRim.dispose();

    const frontSpokeGeo = makeRoundedBox(L.rGear * 1.28, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const fSp1 = makeMesh('boiler_front_valve_spoke_1', frontSpokeGeo, matIron);
    fSp1.position.set(0, 0, 0.055 * S);
    const fSp2 = makeMesh('boiler_front_valve_spoke_2', frontSpokeGeo, matIron);
    fSp2.position.set(0, 0, 0.055 * S);
    fSp2.rotation.z = Math.PI * 0.5;
    gearPivot.add(fSp1, fSp2);
    frontSpokeGeo.dispose();

    // 8. Hero Asymmetry: Primary Tall Smokestack + Optional Dual Stack & Steam Whistle
    const stack1Geo = makeLatheProfile([
        [0, 0],
        [L.rStack1 * 1.38, 0],
        [L.rStack1 * 1.38, 0.06 * S],
        [L.rStack1 * 1.12, 0.09 * S],
        [L.rStack1 * 0.96, L.stack1H * 0.84],
        [L.rStack1 * 1.28, L.stack1H * 0.91],
        [L.rStack1 * 1.28, L.stack1H * 0.96],
        [L.rStack1 * 0.86, L.stack1H],
        [0, L.stack1H]
    ], segLow);
    const stack1 = markNamedPart(makeMesh('boiler_smokestack_primary', stack1Geo, matIron));
    stack1.position.set(L.stack1X, L.stack1BaseY, L.stack1Z);
    animGroup.add(stack1);
    stack1Geo.dispose();

    const stack1Ring = makeMesh('boiler_stack1_brass_collar', makeLatheProfile([
        [L.rStack1 * 0.95, 0], [L.rStack1 * 1.14, 0], [L.rStack1 * 1.14, 0.055 * S], [L.rStack1 * 0.95, 0.055 * S]
    ], segLow), matBrass);
    stack1Ring.position.set(L.stack1X, L.stack1BaseY + L.stack1H * 0.52, L.stack1Z);
    animGroup.add(stack1Ring);

    makeStrutBetween('boiler_stack1_elbow', [L.stack1X * 0.42, L.stack1BaseY + 0.08 * S, L.stack1Z * 0.42], [L.stack1X, L.stack1BaseY + 0.14 * S, L.stack1Z], 0.095 * S, matIron, { embed: 0.04 * S, parent: animGroup });
    makeStrutBetween('boiler_stack1_brace', [-0.22 * S, L.drumTopY - 0.12 * S, -0.20 * S], [L.stack1X, L.stack1BaseY + L.stack1H * 0.54, L.stack1Z], 0.020 * S, matBrass, { embed: 0.02 * S, parent: animGroup });

    if (hasDualStacks) {
        const stack2BaseY = L.drumBotY + L.drumCylH * 0.66;
        const stack2Geo = makeLatheProfile([
            [0, 0],
            [L.rStack2 * 1.32, 0],
            [L.rStack2 * 1.32, 0.05 * S],
            [L.rStack2 * 1.06, 0.08 * S],
            [L.rStack2 * 0.94, L.stack2H * 0.86],
            [L.rStack2 * 1.24, L.stack2H * 0.94],
            [L.rStack2 * 0.85, L.stack2H],
            [0, L.stack2H]
        ], segLow);
        const stack2 = markNamedPart(makeMesh('boiler_smokestack_secondary', stack2Geo, matIron));
        stack2.position.set(L.stack2X, stack2BaseY, L.stack2Z);
        animGroup.add(stack2);
        stack2Geo.dispose();

        makeStrutBetween('boiler_stack2_elbow', [L.stack2X * 0.42, stack2BaseY + 0.07 * S, L.stack2Z * 0.42], [L.stack2X, stack2BaseY + 0.12 * S, L.stack2Z], 0.075 * S, matIron, { embed: 0.04 * S, parent: animGroup });

        const crossPipe = makeMesh(
            'boiler_stack_crossover_pipe',
            makeTaperedTube([
                [L.stack1X, L.stack1BaseY + L.stack1H * 0.36, L.stack1Z],
                [0, L.stack1BaseY + L.stack1H * 0.46, L.stack1Z - 0.06 * S],
                [L.stack2X, stack2BaseY + L.stack2H * 0.56, L.stack2Z]
            ], 0.036 * S, 10, 8),
            matBrass
        );
        animGroup.add(crossPipe);

        const whistleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.06 * S], [0.042 * S, 0.075 * S], [0.042 * S, 0.22 * S], [0.022 * S, 0.25 * S], [0, 0.26 * S]], 10);
        const whistle = markNamedPart(makeMesh('boiler_steam_whistle', whistleGeo, matBrass));
        whistle.position.set(0.26 * S, L.drumTopY - 0.09 * S, 0.12 * S);
        animGroup.add(whistle);
        whistleGeo.dispose();
    }

    // 9. Optional Side Spinning Flywheel (flywheel_pivot, X-Axis, radial_x AO)
    if (hasFlywheel) {
        const bearingBlock = markNamedPart(makeMesh(
            'boiler_flywheel_bearing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.22 * S, 0.024 * S, 1, 2.5)),
            matIron
        ));
        bearingBlock.position.set(-L.rDrum - 0.04 * S, L.flywheelY, L.flywheelZ);
        animGroup.add(bearingBlock);

        makeStrutBetween('boiler_flywheel_axle', [-L.rDrum + 0.04 * S, L.flywheelY, L.flywheelZ], [L.flywheelX, L.flywheelY, L.flywheelZ], 0.042 * S, matIron, { embed: 0.02 * S, parent: animGroup });

        const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [L.flywheelX, L.flywheelY, L.flywheelZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));

        const rimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.044 * S, 10, 22);
        rimGeo.rotateY(Math.PI * 0.5);
        flywheelPivot.add(markNamedPart(makeMesh('boiler_flywheel_rim', rimGeo, matFlywheel)));
        rimGeo.dispose();

        const hubGeo = makeLatheProfile([[0, -0.065 * S], [0.082 * S, -0.065 * S], [0.082 * S, 0.065 * S], [0, 0.065 * S]], 12);
        hubGeo.rotateZ(Math.PI * 0.5);
        flywheelPivot.add(makeMesh('boiler_flywheel_hub', hubGeo, matIron));
        hubGeo.dispose();

        const spokeGeo = makeRoundedBox(0.032 * S, L.rFlywheel * 1.90, 0.042 * S, 0.008 * S, 1, 2.5);
        for (let s = 0; s < 3; s++) {
            const sp = makeMesh(`boiler_flywheel_spoke_${s + 1}`, spokeGeo, matFlywheel);
            sp.rotation.x = (s / 3) * Math.PI;
            flywheelPivot.add(sp);
        }
        spokeGeo.dispose();
    }

    // 10. Curved Copper Manifold Pipes & Flanged Intake/Exhaust Ports (port_a / port_b)
    const rightPipe = markNamedPart(makeMesh(
        'boiler_copper_supply_pipe',
        makeTaperedTube([
            [0.14 * S, L.steamDomeY + 0.14 * S, -0.06 * S],
            [0.54 * S, L.steamDomeY + 0.04 * S, -0.14 * S],
            [0.62 * S, L.drumBotY + L.drumCylH * 0.44, -0.22 * S],
            [0.58 * S, L.portY, L.portZ]
        ], 0.048 * S, 14, 10),
        matBrass
    ));
    animGroup.add(rightPipe);

    const rearPipe = makeMesh(
        'boiler_rear_return_pipe',
        makeTaperedTube([
            [-0.14 * S, L.drumBotY + L.drumCylH * 0.52, -L.rDrum + 0.03 * S],
            [-0.36 * S, L.drumBotY + L.drumCylH * 0.44, -L.rDrum - 0.14 * S],
            [-0.56 * S, L.portY + 0.12 * S, -L.rDrum - 0.06 * S],
            [-0.58 * S, L.portY, L.portZ]
        ], 0.044 * S, 14, 10),
        matBrass
    );
    animGroup.add(rearPipe);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.16 * S],
        [0.145 * S, 0.16 * S], [0.145 * S, 0.21 * S],
        [0.088 * S, 0.21 * S], [0.088 * S, 0.17 * S], [0, 0.17 * S]
    ], segLow);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`boiler_pipe_flange_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matIron));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.fireboxW * 0.46), L.portY, L.portZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [L.stack1X, L.stack1TopY, L.stack1Z], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([basePlinth, fireboxBody], { name: 'col_boiler_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([drumMesh, steamDome], { name: 'col_boiler_vessel', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(stack1, { name: 'col_boiler_stack', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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