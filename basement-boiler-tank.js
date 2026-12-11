// Asset: basement_boiler_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Vertical riveted basement boiler tank with firebox viewport, analog gauge, valve wheel, draft gear & flue stack.

export const meta = {
    id: 'basement_boiler_tank',
    name: 'Basement Boiler Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'boiler_heat'],
    sceneTags: ['boiler', 'tank', 'basement', 'factory', 'machinery', 'industrial', 'heating', 'pipes'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_cast_iron', options: ['vintage_cast_iron', 'copper_furnace', 'hazard_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.1 },
        bandCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFlueStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Cast-Iron Boiler',
            values: { colorway: 'vintage_cast_iron', accentColor: '', tankHeight: 1.55, bandCount: 3, hasFlueStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Tank',
            values: { colorway: 'hazard_slate', accentColor: '', tankHeight: 1.25, bandCount: 2, hasFlueStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Furnace',
            values: { colorway: 'copper_furnace', accentColor: '', tankHeight: 1.85, bandCount: 4, hasFlueStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Burner',
            values: { colorway: 'vintage_cast_iron', accentColor: '#FF6B2C', tankHeight: 1.65, bandCount: 3, hasFlueStack: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Copper Vessel',
            values: { colorway: 'copper_furnace', accentColor: '#00E5FF', tankHeight: 1.45, bandCount: 2, hasFlueStack: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['basement_pipe_manifold', 'industrial_water_pump', 'basement_fuse_box', 'cast_iron_radiator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_cast_iron', 'copper_furnace', 'hazard_slate'], 'vintage_cast_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeight = clamp(options.tankHeight, 1.25, 1.85, 1.55);
    const bandCount = clampInt(options.bandCount, 2, 4, 3);
    const hasFlueStack = options.hasFlueStack !== undefined ? Boolean(options.hasFlueStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tankHeight, bandCount, hasFlueStack, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vintage_cast_iron: { tank: '#3F4B52', iron: '#2A3038', brass: '#D4A24C', valve: '#C93B4B', concrete: '#6A7078', glow: '#FF8A2B' },
        copper_furnace: { tank: '#9E5838', iron: '#353A42', brass: '#E0B45A', valve: '#2F6FD6', concrete: '#72767E', glow: '#FF9E2C' },
        hazard_slate: { tank: '#4B5563', iron: '#262B33', brass: '#C8D0D8', valve: '#D98A2B', concrete: '#5E646C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_cast_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padW: 1.46 * S,
        padH: 0.14 * S,
        padD: 1.28 * S,
        legH: 0.24 * S,
        rTank: 0.46 * S,
        domeH: 0.22 * S,
        cylH: (tankHeight - 0.44) * S,
        tankBotY: 0.14 * S + 0.20 * S,
        tankMidY: 0.14 * S + 0.20 * S + tankHeight * 0.5 * S,
        tankTopY: 0.14 * S + 0.20 * S + tankHeight * S,
        portY: 0.14 * S + 0.20 * S + tankHeight * 0.48 * S,
        portX: 0.72 * S,
        rPipe: 0.068 * S,
        rFlange: 0.125 * S,
        rGear: 0.22 * S,
        gearX: -0.52 * S,
        gearY: 0.14 * S + 0.20 * S + tankHeight * 0.64 * S,
        gearZ: 0.22 * S,
        rValve: 0.14 * S,
        valveX: 0.44 * S,
        valveY: 0.14 * S + 0.20 * S + tankHeight * 0.48 * S,
        valveZ: 0.36 * S,
        rGauge: 0.12 * S,
        gaugeX: -0.18 * S,
        gaugeY: 0.14 * S + 0.20 * S + tankHeight * 0.72 * S,
        gaugeZ: 0.53 * S,
        fireboxY: 0.14 * S + 0.20 * S + 0.34 * S,
        rExp: 0.13 * S,
        expH: 0.58 * S,
        rFlue: 0.115 * S,
        rRivet: 0.017 * S,
        bandCount,
        hasFlueStack
    });

    const matConcrete = makeMat('mat_boiler_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.89, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matTank = makeMat('mat_boiler_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_boiler_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_boiler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_boiler_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_boiler_valve', 'metal_hardware', {
        color: pal.valve, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_boiler_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_boiler_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_cast_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_boiler_tank) matByName.mat_boiler_tank.color.set(p.tank);
        if (matByName.mat_boiler_iron) matByName.mat_boiler_iron.color.set(p.iron);
        if (matByName.mat_boiler_brass) matByName.mat_boiler_brass.color.set(p.brass);
        if (matByName.mat_boiler_gear) matByName.mat_boiler_gear.color.set(p.brass);
        if (matByName.mat_boiler_valve) matByName.mat_boiler_valve.color.set(p.valve);
        if (matByName.mat_boiler_concrete) matByName.mat_boiler_concrete.color.set(p.concrete);
        if (matByName.mat_boiler_ember) {
            matByName.mat_boiler_ember.color.set(g);
            setDayEmissive(matByName.mat_boiler_ember, g, 0.35);
            setNightEmissive(matByName.mat_boiler_ember, g, 1.65);
        }
    });

    // 1. Concrete Sump Plinth, Anchor Bolts & Floor Drain
    const padSlab = markNamedPart(makeMesh(
        'boiler_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.028 * S, 2, 2.45)),
        matConcrete
    ));
    padSlab.position.set(0, L.padH * 0.5, 0);
    animGroup.add(padSlab);

    const anchorGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`boiler_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorGeo, matBrass);
            bolt.position.set(sx * (L.padW * 0.42), L.padH + 0.012 * S, sz * (L.padD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorGeo.dispose();

    const drainFrame = makeMesh('boiler_floor_drain', makeRoundedBox(0.24 * S, 0.022 * S, 0.24 * S, 0.006 * S, 1, 2.5), matIron);
    drainFrame.position.set(0.46 * S, L.padH + 0.006 * S, 0.42 * S);
    animGroup.add(drainFrame);

    // 2. Four Heavy Cast-Iron Cradle Legs
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.legH + 0.10 * S, 0.15 * S, 0.018 * S, 2, 2.4, 0.84));
    const footGeo = makeRoundedBox(0.19 * S, 0.045 * S, 0.21 * S, 0.012 * S, 1, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const rLeg = L.rTank * 0.76;
        const lx = Math.cos(ang) * rLeg;
        const lz = Math.sin(ang) * rLeg;
        const leg = markNamedPart(makeMesh(`boiler_cradle_leg_${i + 1}`, legGeo, matIron));
        leg.position.set(lx, L.padH + L.legH * 0.56, lz);
        leg.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(leg);

        const foot = makeMesh(`boiler_cradle_foot_${i + 1}`, footGeo, matIron);
        foot.position.set(lx, L.padH + 0.018 * S, lz);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    legGeo.dispose();
    footGeo.dispose();

    // 3. Primary Domed Boiler Pressure Vessel
    const cylBotY = L.tankBotY + L.domeH;
    const cylTopY = cylBotY + L.cylH;
    const tankProfile = [
        [0, L.tankBotY],
        [L.rTank * 0.52, L.tankBotY + 0.025 * S],
        [L.rTank * 0.84, L.tankBotY + 0.095 * S],
        [L.rTank * 0.98, L.tankBotY + 0.17 * S],
        [L.rTank, cylBotY],
        [L.rTank, cylTopY],
        [L.rTank * 0.98, cylTopY + 0.05 * S],
        [L.rTank * 0.84, cylTopY + 0.125 * S],
        [L.rTank * 0.52, L.tankTopY - 0.025 * S],
        [0, L.tankTopY]
    ];
    const tankVessel = markNamedPart(makeMesh('boiler_main_vessel', makeLatheProfile(tankProfile, 28), matTank));
    animGroup.add(tankVessel);

    // 4. Riveted Reinforcing Bands (Structure Knob: bandCount 2..4)
    const bandH = 0.075 * S;
    const bandGeo = makeLatheProfile([
        [L.rTank - 0.008 * S, -bandH * 0.5],
        [L.rTank + 0.016 * S, -bandH * 0.42],
        [L.rTank + 0.018 * S, 0],
        [L.rTank + 0.016 * S, bandH * 0.42],
        [L.rTank - 0.008 * S, bandH * 0.5]
    ], 24);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 7, 6);
    for (let b = 0; b < L.bandCount; b++) {
        const frac = (b + 0.5) / L.bandCount;
        const by = cylBotY + 0.08 * S + frac * (L.cylH - 0.16 * S);
        const band = markNamedPart(makeMesh(`boiler_reinforcing_band_${b + 1}`, bandGeo, matIron));
        band.position.set(0, by, 0);
        animGroup.add(band);

        const rivetCount = 10;
        for (let r = 0; r < rivetCount; r++) {
            const ra = (r / rivetCount) * Math.PI * 2 + b * 0.31;
            const rivet = makeMesh(`boiler_rivet_${b + 1}_${r + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ra) * (L.rTank + 0.018 * S), by, Math.sin(ra) * (L.rTank + 0.018 * S));
            animGroup.add(rivet);
        }
    }
    bandGeo.dispose();
    rivetGeo.dispose();

    // 5. Lower Front Firebox Housing & Glowing Pilot Viewport
    const fireboxW = 0.42 * S;
    const fireboxH = 0.34 * S;
    const fireboxD = 0.16 * S;
    const firebox = markNamedPart(makeMesh(
        'boiler_firebox_housing',
        bakeConvexEdgeHighlight(makeRecessedPanel(fireboxW, fireboxH, fireboxD, 0.045 * S, 0.055 * S, 0.014 * S, { upAxis: '+z' })),
        matIron
    ));
    firebox.position.set(0, L.fireboxY, L.rTank - 0.025 * S);
    animGroup.add(firebox);

    const burnerCore = markNamedPart(makeMesh('boiler_burner_core', new THREE.CylinderGeometry(0.085 * S, 0.085 * S, 0.03 * S, 16), matGlow, false));
    burnerCore.rotation.x = Math.PI * 0.5;
    burnerCore.position.set(0, L.fireboxY, L.rTank + 0.018 * S);
    animGroup.add(burnerCore);

    const viewportGlass = makeMesh('boiler_viewport_glass', new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.012 * S, 16), matGlass, false);
    viewportGlass.rotation.x = Math.PI * 0.5;
    viewportGlass.position.set(0, L.fireboxY, L.rTank + 0.042 * S);
    animGroup.add(viewportGlass);

    const viewportBezelGeo = new THREE.TorusGeometry(0.095 * S, 0.018 * S, 8, 18);
    const viewportBezel = makeMesh('boiler_viewport_bezel', viewportBezelGeo, matBrass);
    viewportBezel.position.set(0, L.fireboxY, L.rTank + 0.046 * S);
    animGroup.add(viewportBezel);
    viewportBezelGeo.dispose();

    const ventBarGeo = makeRoundedBox(0.28 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 2; v++) {
        const bar = makeMesh(`boiler_firebox_grate_${v + 1}`, ventBarGeo, matIron);
        bar.position.set(0, L.fireboxY - 0.115 * S + v * 0.032 * S, L.rTank + 0.054 * S);
        animGroup.add(bar);
    }
    ventBarGeo.dispose();

    // 6. Front Analog Pressure Gauge (Circular Canvas Decal + Stem + Bezel)
    makeStrutBetween('boiler_gauge_stem', [L.gaugeX * 0.85, L.gaugeY - 0.04 * S, L.rTank * 0.82], [L.gaugeX, L.gaugeY, L.gaugeZ - 0.02 * S], [0.022 * S, 0.020 * S], matBrass, { embed: 0.02 * S, parent: animGroup });

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.045 * S],
        [L.rGauge, -0.045 * S],
        [L.rGauge * 1.04, 0],
        [L.rGauge, 0.042 * S],
        [0, 0.042 * S]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('boiler_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_boiler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F5EBD6';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2A3038';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, -Math.PI * 0.2, Math.PI * 0.25);
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = '#20242C';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.31, cy + Math.sin(a) * h * 0.31);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#20242C';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, h * 0.74, w * 0.48);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.27, cy - h * 0.16);
        ctx2d.stroke();
        ctx2d.fillStyle = '#20242C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF0D0', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('boiler_gauge_dial_decal', gaugeBody, matGaugeDial, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGlass = makeMesh('boiler_gauge_glass', new THREE.CylinderGeometry(L.rGauge * 0.88, L.rGauge * 0.88, 0.01 * S, 18), matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(L.gaugeX, L.gaugeY, L.gaugeZ + 0.052 * S);
    animGroup.add(gaugeGlass);

    // 7. Front Industrial Spec Nameplate Plate & Stencil Decal
    const plateHost = makeMesh('boiler_nameplate_backing', makeRoundedBox(0.24 * S, 0.14 * S, 0.022 * S, 0.005 * S, 1, 2.5), matIron);
    plateHost.position.set(0.16 * S, L.tankMidY + 0.14 * S, L.rTank + 0.006 * S);
    plateHost.rotation.y = 0.34;
    animGroup.add(plateHost);

    const matNameplate = makeCanvasDecal('mat_boiler_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 24, w - 48, 34);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HOT PRESSURE', w * 0.5, 49, w - 64);
        ctx2d.fillStyle = '#EAECEF';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('BOILER MK-IV', w * 0.5, 96, w - 56);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText('MAX 120 PSI', w * 0.5, 128, w - 56);
    }, { width: 256, height: 150, transparent: false });
    mountSurfaceDecal('boiler_nameplate_decal', plateHost, matNameplate, [0.21 * S, 0.12 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Left & Right Flanged Pipe Manifolds (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange, 0],
        [L.rFlange, 0.036 * S],
        [L.rPipe * 1.18, 0.036 * S],
        [L.rPipe * 1.18, 0.24 * S],
        [0, 0.24 * S]
    ], 16);
    const flangeBoltGeo = makeRoundedBox(0.022 * S, 0.048 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`boiler_pipe_flange_${tag}`, flangeGeo, matIron));
        flange.rotation.z = sgn * Math.PI * 0.5;
        flange.position.set(sgn * L.portX, L.portY, 0);
        animGroup.add(flange);

        const collar = makeMesh(`boiler_pipe_collar_${tag}`, new THREE.CylinderGeometry(L.rPipe * 1.35, L.rPipe * 1.35, 0.08 * S, 14), matBrass);
        collar.rotation.z = Math.PI * 0.5;
        collar.position.set(sgn * (L.rTank + 0.02 * S), L.portY, 0);
        animGroup.add(collar);

        for (let fb = 0; fb < 6; fb++) {
            const fa = (fb / 6) * Math.PI * 2;
            const fBolt = makeMesh(`boiler_flange_bolt_${tag}_${fb + 1}`, flangeBoltGeo, matBrass);
            fBolt.rotation.z = Math.PI * 0.5;
            fBolt.position.set(sgn * (L.portX - 0.018 * S), L.portY + Math.cos(fa) * (L.rFlange * 0.80), Math.sin(fa) * (L.rFlange * 0.80));
            animGroup.add(fBolt);
        }
    }
    flangeGeo.dispose();
    flangeBoltGeo.dispose();

    // 9. Rotary Valve Wheel Assembly (rotor_pivot — Front-Right Supply Branch)
    const valveBranchPipe = makeMesh(
        'boiler_valve_branch_pipe',
        makeTaperedTube([
            [L.rTank * 0.76, L.valveY, 0.06 * S],
            [L.valveX, L.valveY, 0.14 * S],
            [L.valveX, L.valveY, L.valveZ - 0.08 * S]
        ], [0.052 * S, 0.048 * S, 0.046 * S], 14, 12),
        matIron
    );
    animGroup.add(valveBranchPipe);

    const valveBody = markNamedPart(makeMesh('boiler_valve_body', makeRoundedBox(0.13 * S, 0.13 * S, 0.12 * S, 0.022 * S, 2, 2.4), matBrass));
    valveBody.position.set(L.valveX, L.valveY, L.valveZ - 0.075 * S);
    animGroup.add(valveBody);

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 20);
    valvePivot.add(markNamedPart(makeMesh('boiler_valve_rim', valveRimGeo, matValve)));
    valveRimGeo.dispose();

    const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const vSpoke1 = makeMesh('boiler_valve_spoke_1', valveSpokeGeo, matValve);
    const vSpoke2 = makeMesh('boiler_valve_spoke_2', valveSpokeGeo, matValve);
    vSpoke2.rotation.z = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    const valveHubGeo = makeLatheProfile([[0, -0.07 * S], [0.036 * S, -0.07 * S], [0.042 * S, 0.025 * S], [0, 0.032 * S]], 12);
    valveHubGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('boiler_valve_hub', valveHubGeo, matBrass));
    valveHubGeo.dispose();

    // 10. Rotary Draft Blower Gear Assembly (gear_pivot — Left Side Gearbox)
    const gearbox = markNamedPart(makeMesh(
        'boiler_draft_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.24 * S, 0.22 * S, 0.024 * S, 2, 2.45)),
        matIron
    ));
    gearbox.position.set(L.gearX + 0.06 * S, L.gearY, L.gearZ - 0.14 * S);
    animGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('boiler_draft_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.09 * S], [0.065 * S, -0.09 * S], [0.072 * S, 0.045 * S], [0, 0.055 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('boiler_draft_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 11. Back-3/4 Hero Details: Rear Expansion Cylinder, Sight Pipe & Inspection Hatch
    const expX = 0.28 * S;
    const expZ = -(L.rTank + L.rExp + 0.04 * S);
    const expY = L.tankMidY + 0.08 * S;
    const expProfile = [
        [0, -L.expH * 0.5],
        [L.rExp * 0.85, -L.expH * 0.44],
        [L.rExp, -L.expH * 0.34],
        [L.rExp, L.expH * 0.34],
        [L.rExp * 0.85, L.expH * 0.44],
        [0, L.expH * 0.5]
    ];
    const expTank = markNamedPart(makeMesh('boiler_expansion_tank', makeLatheProfile(expProfile, 18), matBrass));
    expTank.position.set(expX, expY, expZ);
    animGroup.add(expTank);

    for (const dy of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `boiler_exp_bracket_${dy > 0 ? 'top' : 'bot'}`,
            [expX * 0.72, expY + dy, -L.rTank * 0.82],
            [expX, expY + dy, expZ + L.rExp * 0.4],
            [0.028 * S, 0.028 * S],
            matIron,
            { embed: 0.02 * S, parent: animGroup }
        );
    }

    const rearDrainPipe = makeMesh(
        'boiler_rear_condensate_pipe',
        makeTaperedTube([
            [expX, expY - L.expH * 0.46, expZ],
            [expX, L.padH + 0.14 * S, expZ],
            [0.08 * S, L.padH + 0.14 * S, -L.rTank * 0.88]
        ], [0.032 * S, 0.032 * S, 0.032 * S], 14, 10),
        matIron
    );
    animGroup.add(rearDrainPipe);

    const rearHatch = markNamedPart(makeMesh(
        'boiler_rear_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.36 * S, 0.06 * S, 0.016 * S, 2, 2.45)),
        matIron
    ));
    rearHatch.position.set(-0.16 * S, L.tankMidY - 0.10 * S, -(L.rTank - 0.01 * S));
    rearHatch.rotation.y = -0.32;
    animGroup.add(rearHatch);

    // 12. Top Crown Collar, Safety Relief Valve, Thermal Beacon & Optional Flue Stack
    const crownCollar = markNamedPart(makeMesh(
        'boiler_top_crown_collar',
        makeLatheProfile([
            [0, 0],
            [0.20 * S, 0],
            [0.20 * S, 0.055 * S],
            [0.16 * S, 0.065 * S],
            [0.16 * S, 0.10 * S],
            [0, 0.10 * S]
        ], 18),
        matIron
    ));
    crownCollar.position.set(0, L.tankTopY - 0.03 * S, 0);
    animGroup.add(crownCollar);

    const reliefValve = markNamedPart(makeMesh(
        'boiler_safety_relief_valve',
        makeLatheProfile([
            [0, 0],
            [0.048 * S, 0],
            [0.048 * S, 0.05 * S],
            [0.032 * S, 0.06 * S],
            [0.032 * S, 0.13 * S],
            [0.055 * S, 0.145 * S],
            [0.045 * S, 0.18 * S],
            [0, 0.185 * S]
        ], 14),
        matBrass
    ));
    reliefValve.position.set(0.24 * S, L.tankTopY - 0.05 * S, 0.14 * S);
    animGroup.add(reliefValve);

    const beaconBase = makeMesh(
        'boiler_beacon_base',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matIron
    );
    beaconBase.position.set(-0.24 * S, L.tankTopY - 0.05 * S, 0.14 * S);
    const beaconBulb = markNamedPart(makeMesh('boiler_thermal_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false));
    beaconBulb.position.set(-0.24 * S, L.tankTopY + 0.015 * S, 0.14 * S);
    animGroup.add(beaconBase, beaconBulb);

    if (L.hasFlueStack) {
        const fluePipe = markNamedPart(makeMesh(
            'boiler_exhaust_flue_stack',
            makeTaperedTube([
                [0, L.tankTopY + 0.04 * S, 0],
                [0, L.tankTopY + 0.30 * S, -0.04 * S],
                [0, L.tankTopY + 0.44 * S, -0.22 * S],
                [0, L.tankTopY + 0.66 * S, -0.28 * S]
            ], [L.rFlue, L.rFlue * 0.96, L.rFlue * 0.94, L.rFlue * 0.92], 18, 16),
            matIron
        ));
        animGroup.add(fluePipe);

        const flueCap = markNamedPart(makeMesh(
            'boiler_flue_rain_cowl',
            makeLatheProfile([
                [0, 0],
                [L.rFlue * 1.48, 0],
                [L.rFlue * 1.42, 0.025 * S],
                [L.rFlue * 0.65, 0.085 * S],
                [0, 0.105 * S]
            ], 16),
            matIron
        ));
        flueCap.position.set(0, L.tankTopY + 0.72 * S, -0.28 * S);
        animGroup.add(flueCap);

        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `boiler_flue_cowl_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.rFlue * 0.78, L.tankTopY + 0.62 * S, -0.28 * S],
                [sgn * L.rFlue * 0.88, L.tankTopY + 0.74 * S, -0.28 * S],
                [0.014 * S, 0.014 * S],
                matBrass,
                { embed: 0.015 * S, parent: animGroup }
            );
        }
    } else {
        const blindCap = markNamedPart(makeMesh(
            'boiler_top_blind_cap',
            makeLatheProfile([[0, 0], [0.18 * S, 0], [0.18 * S, 0.032 * S], [0.12 * S, 0.068 * S], [0, 0.075 * S]], 16),
            matBrass
        ));
        blindCap.position.set(0, L.tankTopY + 0.06 * S, 0);
        animGroup.add(blindCap);
    }

    // 13. Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([padSlab, tankVessel, firebox], { name: 'col_boiler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([expTank, rearHatch], { name: 'col_boiler_rear_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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