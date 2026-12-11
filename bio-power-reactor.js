// Asset: bio_power_reactor | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Blueprint: Pressurized bioluminescent algae power reactor with rotary stabilizer ring,
// top cooling impeller, dual pipe ports, optional nutrient feed tanks, and asymmetric telemetry console.

export const meta = {
    id: 'bio_power_reactor',
    name: 'Bio Power Reactor',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['reactor', 'bio_power', 'green_energy', 'generator', 'machinery', 'scifi', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'eco_emerald', options: ['eco_emerald', 'deep_algae', 'lab_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        turbineBlades: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasAuxTanks: { type: 'boolean', group: 'structure', default: true },
        hasTelemetryConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Eco Emerald Reactor', values: { colorway: 'eco_emerald', accentColor: '', turbineBlades: 6, hasAuxTanks: true, hasTelemetryConsole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Core Unit', values: { colorway: 'lab_ceramic', accentColor: '', turbineBlades: 4, hasAuxTanks: false, hasTelemetryConsole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Blade Array', values: { colorway: 'deep_algae', accentColor: '', turbineBlades: 8, hasAuxTanks: true, hasTelemetryConsole: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Overdrive Core', values: { colorway: 'eco_emerald', accentColor: '#00E5FF', turbineBlades: 6, hasAuxTanks: true, hasTelemetryConsole: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Lab Ceramic Console', values: { colorway: 'lab_ceramic', accentColor: '#FF9E2C', turbineBlades: 8, hasAuxTanks: false, hasTelemetryConsole: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['bio_coolant_pipe_junction', 'algae_nutrient_silo', 'hydro_turbine_generator', 'grid_power_capacitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['eco_emerald', 'deep_algae', 'lab_ceramic'], 'eco_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const turbineBlades = clampInt(options.turbineBlades, 4, 8, 6);
    const hasAuxTanks = options.hasAuxTanks !== undefined ? Boolean(options.hasAuxTanks) : true;
    const hasTelemetryConsole = options.hasTelemetryConsole !== undefined ? Boolean(options.hasTelemetryConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, turbineBlades, hasAuxTanks, hasTelemetryConsole, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        eco_emerald: { housing: '#2E6A54', iron: '#363E48', brass: '#D4A24C', copper: '#B87344', base: '#2A2F36', glow: '#39E58C', glass: '#A2F2D6' },
        deep_algae: { housing: '#254C4A', iron: '#2F3640', brass: '#C8A858', copper: '#9C6B3F', base: '#232830', glow: '#00E5FF', glass: '#8FD3F4' },
        lab_ceramic: { housing: '#DCE4EC', iron: '#434C59', brass: '#B8C4D0', copper: '#D4A24C', base: '#303640', glow: '#56E39F', glass: '#BCEBF7' }
    };
    const pal = PALETTES[colorway] || PALETTES.eco_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.72 * S,
        baseH: 0.18 * S,
        baseD: 1.56 * S,
        manifoldH: 0.28 * S,
        chamberH: 0.88 * S,
        rManifold: 0.58 * S,
        rGlass: 0.34 * S,
        rCore: 0.21 * S,
        rRotorInner: 0.37 * S,
        rRotorOuter: 0.44 * S,
        rRib: 0.54 * S,
        rTank: 0.14 * S,
        rImpeller: 0.22 * S,
        rDial: 0.11 * S,
        portY: 0.32 * S,
        chamberBotY: 0.44 * S,
        chamberTopY: 1.32 * S,
        rotorY: 0.88 * S,
        domeBaseY: 1.30 * S,
        domeTopY: 1.62 * S,
        turbineBlades,
        hasAuxTanks,
        hasTelemetryConsole
    });

    const matBase = makeMat('mat_bio_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04 });
    const matHousing = makeMat('mat_bio_housing', 'primary_surface', { color: pal.housing, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.68, microKind: 'panel_lines' });
    const matIron = makeMat('mat_bio_iron', 'secondary_trim', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matBrassRotor = makeMat('mat_bio_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matCopper = makeMat('mat_bio_copper', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_bio_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 4
    });
    const matCore = makeMat('mat_bio_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStrand = makeMat('mat_bio_strand', 'organic_skin', {
        color: '#2A7A4B', roughness: 0.38, metalness: 0.05, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.eco_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bio_base) matByName.mat_bio_base.color.set(p.base);
        if (matByName.mat_bio_housing) matByName.mat_bio_housing.color.set(p.housing);
        if (matByName.mat_bio_iron) matByName.mat_bio_iron.color.set(p.iron);
        if (matByName.mat_bio_rotor) matByName.mat_bio_rotor.color.set(p.brass);
        if (matByName.mat_bio_copper) matByName.mat_bio_copper.color.set(p.copper);
        if (matByName.mat_bio_glass) matByName.mat_bio_glass.color.set(p.glass);
        if (matByName.mat_bio_core) {
            matByName.mat_bio_core.color.set(g);
            setDayEmissive(matByName.mat_bio_core, g, 0.42);
            setNightEmissive(matByName.mat_bio_core, g, 1.55);
        }
        if (matByName.mat_bio_strand) {
            setDayEmissive(matByName.mat_bio_strand, g, 0.18);
            setNightEmissive(matByName.mat_bio_strand, g, 0.85);
        }
    });

    // 1. Foundation Plinth & Anchor Bolts
    const baseSlab = markNamedPart(makeMesh('bio_concrete_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.5)), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.06 * S, 0.04 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`bio_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCopper);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.014 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Lower Manifold Pedestal & Side Pipe Ports
    const manifoldGeo = makeLatheProfile([
        [0, 0], [L.rManifold * 1.05, 0], [L.rManifold * 1.05, 0.06 * S],
        [L.rManifold, 0.09 * S], [L.rManifold, L.manifoldH - 0.04 * S],
        [L.rManifold * 0.90, L.manifoldH], [L.rGlass + 0.05 * S, L.manifoldH],
        [L.rGlass + 0.05 * S, L.manifoldH + 0.04 * S], [0, L.manifoldH + 0.04 * S]
    ], 18);
    const lowerManifold = markNamedPart(makeMesh('bio_lower_manifold', manifoldGeo, matIron));
    lowerManifold.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(lowerManifold);
    manifoldGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.045 * S], [0.115 * S, 0.045 * S],
        [0.115 * S, 0.20 * S], [0.145 * S, 0.20 * S], [0.145 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`bio_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rManifold - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Energy Core Pivot (Bioluminescent Bio-Culture Column + Organic Helix)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.55 }
    }));

    const coreH = L.chamberH * 0.86;
    const coreGeo = makeLatheProfile([
        [0, -coreH * 0.5], [L.rCore * 0.82, -coreH * 0.5],
        [L.rCore * 0.96, -coreH * 0.22], [L.rCore * 1.05, 0],
        [L.rCore * 0.94, coreH * 0.24], [L.rCore * 0.80, coreH * 0.5], [0, coreH * 0.5]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('bio_core_column', coreGeo, matCore, false)));
    coreGeo.dispose();

    for (let s = 0; s < 2; s++) {
        const pts = [];
        const phase = s * Math.PI;
        for (let i = 0; i <= 14; i++) {
            const t = i / 14;
            const ang = phase + t * Math.PI * 2.5;
            const rad = L.rCore * (1.16 + 0.06 * Math.sin(t * Math.PI));
            pts.push([Math.cos(ang) * rad, (t - 0.5) * coreH * 0.88, Math.sin(ang) * rad]);
        }
        const strandGeo = makeTaperedTube(pts, [0.022 * S, 0.032 * S, 0.022 * S], 18, 8);
        corePivot.add(makeMesh(`bio_helix_strand_${s + 1}`, strandGeo, matStrand, false));
        strandGeo.dispose();
    }

    // 4. Outer Pressurized Sight-Glass Containment Cylinder
    const glassGeo = makeLatheProfile([
        [0, 0], [L.rGlass, 0], [L.rGlass * 1.03, L.chamberH * 0.25],
        [L.rGlass * 1.04, L.chamberH * 0.50], [L.rGlass * 1.03, L.chamberH * 0.75],
        [L.rGlass, L.chamberH], [0, L.chamberH]
    ], 22);
    const glassMesh = markNamedPart(makeMesh('bio_glass_chamber', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.chamberBotY - 0.02 * S, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 5. Rotating Magnetic Stabilizer / Cooling Ring (Strict Zero Eccentricity + radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringGeo = new THREE.TorusGeometry((L.rRotorInner + L.rRotorOuter) * 0.5, 0.032 * S, 10, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bio_rotor_ring', ringGeo, matBrassRotor)));
    ringGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.16 * S, 0.028 * S, 0.007 * S, 1, 2.5));
    for (let b = 0; b < L.turbineBlades; b++) {
        const ang = (b / L.turbineBlades) * Math.PI * 2;
        const blade = makeMesh(`bio_rotor_blade_${b + 1}`, bladeGeo, matBrassRotor);
        const rBlade = L.rRotorOuter - 0.015 * S;
        blade.position.set(Math.cos(ang) * rBlade, 0, Math.sin(ang) * rBlade);
        blade.rotation.set(0.24, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Three Heavy Vertical Cage Ribs (Outside Rotor 360° Sweep Cylinder)
    const ribH = L.domeBaseY - L.chamberBotY + 0.12 * S;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, ribH, 0.095 * S, 0.016 * S, 2, 2.5));
    const capBoltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i * (Math.PI * 2 / 3)) + Math.PI / 6;
        const rx = Math.cos(ang) * L.rRib;
        const rz = Math.sin(ang) * L.rRib;
        const rib = makeMesh(`bio_cage_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(rx, L.chamberBotY + ribH * 0.5 - 0.05 * S, rz);
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);

        for (const [tag, cy] of [['bot', L.chamberBotY + 0.02 * S], ['top', L.domeBaseY - 0.02 * S]]) {
            const cap = makeMesh(`bio_rib_collar_${i + 1}_${tag}`, capBoltGeo, matCopper);
            cap.position.set(rx * 1.03, cy, rz * 1.03);
            cap.rotation.y = -ang;
            animGroup.add(cap);
        }
    }
    ribGeo.dispose();
    capBoltGeo.dispose();

    // 7. Upper Pressure Dome, Top Cooling Shroud & Counter-Rotating Impeller
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rManifold * 1.02, 0], [L.rManifold * 1.02, 0.07 * S],
        [L.rManifold * 0.88, 0.14 * S], [L.rGlass * 1.06, 0.24 * S],
        [L.rGlass * 0.92, 0.29 * S], [0, 0.29 * S]
    ], 18);
    const upperDome = markNamedPart(makeMesh('bio_upper_dome', domeGeo, matHousing));
    upperDome.position.set(0, L.domeBaseY - 0.02 * S, 0);
    animGroup.add(upperDome);
    domeGeo.dispose();

    const shroudGeo = new THREE.TorusGeometry(L.rImpeller + 0.045 * S, 0.032 * S, 10, 20);
    shroudGeo.rotateX(Math.PI * 0.5);
    const topShroud = makeMesh('bio_top_shroud', shroudGeo, matIron);
    topShroud.position.set(0, L.domeTopY - 0.01 * S, 0);
    animGroup.add(topShroud);
    shroudGeo.dispose();

    const impellerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.domeTopY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impHubGeo = makeLatheProfile([[0, -0.04 * S], [0.07 * S, -0.04 * S], [0.06 * S, 0.04 * S], [0, 0.05 * S]], 12);
    impellerPivot.add(makeMesh('bio_impeller_hub', impHubGeo, matIron));
    impHubGeo.dispose();

    const impBladeGeo = makeRoundedBox(L.rImpeller * 0.86, 0.018 * S, 0.055 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const ib = makeMesh(`bio_impeller_blade_${i + 1}`, impBladeGeo, matBrassRotor);
        ib.position.set(Math.cos(ang) * L.rImpeller * 0.52, 0, Math.sin(ang) * L.rImpeller * 0.52);
        ib.rotation.set(0.32, -ang, 0);
        impellerPivot.add(ib);
    }
    impBladeGeo.dispose();

    // 8. Rear Heat-Exchanger Radiator & Return Conduits (Back-3/4 Detail)
    const radBox = markNamedPart(makeMesh('bio_rear_radiator', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.52 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matIron));
    radBox.position.set(0, L.baseH + 0.25 * S, -0.58 * S);
    animGroup.add(radBox);

    const finGeo = makeRoundedBox(0.54 * S, 0.026 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`bio_rear_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.baseH + 0.11 * S + f * 0.095 * S, -0.71 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.18 * S, L.baseH + 0.46 * S, -0.56 * S],
            [sgn * 0.22 * S, L.rotorY, -0.62 * S],
            [sgn * 0.22 * S, L.domeBaseY + 0.08 * S, -0.56 * S],
            [sgn * 0.16 * S, L.domeBaseY + 0.10 * S, -0.40 * S]
        ], 0.032 * S, 16, 8);
        animGroup.add(makeMesh(`bio_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matCopper));
        pipeGeo.dispose();
    }

    const matStencil = makeCanvasDecal('mat_bio_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BIO-01', w * 0.5, h * 0.46, w - 36);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH PRESSURE', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 128, transparent: false });
    mountSurfaceDecal('bio_rear_stencil', radBox, matStencil, [0.32 * S, 0.14 * S], { face: '-z', offsetUV: [0, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup });

    // 9. Front Pressure Dial & Top Status Beacon (Always Present)
    const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.045 * S], [L.rDial * 0.92, 0.055 * S], [0, 0.055 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHost = makeMesh('bio_front_gauge_housing', dialGeo, matIron);
    dialHost.position.set(0.24 * S, L.portY + 0.02 * S, L.rManifold - 0.02 * S);
    animGroup.add(dialHost);
    dialGeo.dispose();

    const matDial = makeCanvasDecal('mat_bio_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    const dialDiam = L.rDial * 1.72;
    mountSurfaceDecal('bio_front_gauge_face', dialHost, matDial, [dialDiam, dialDiam], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    const beaconBase = makeMesh('bio_beacon_base', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    beaconBase.position.set(0.32 * S, L.domeBaseY + 0.20 * S, 0.20 * S);
    const beaconDome = makeMesh('bio_status_beacon', new THREE.SphereGeometry(0.055 * S, 10, 8), matCore, false);
    beaconDome.position.set(0.32 * S, L.domeBaseY + 0.27 * S, 0.20 * S);
    animGroup.add(beaconBase, beaconDome);

    // 10. Structure Option A: Twin Side Bio-Nutrient Feed Tanks
    if (L.hasAuxTanks) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.04 * S], [L.rTank, 0.56 * S],
            [L.rTank * 0.82, 0.66 * S], [L.rTank * 0.40, 0.72 * S], [0, 0.72 * S]
        ], 14);
        for (const sgn of [-1, 1]) {
            const tx = sgn * 0.64 * S;
            const tz = -0.34 * S;
            const tank = markNamedPart(makeMesh(`bio_aux_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matHousing));
            tank.position.set(tx, L.baseH - 0.015 * S, tz);
            animGroup.add(tank);

            makeStrutBetween(`bio_tank_brace_${sgn > 0 ? 'l' : 'r'}`,
                [tx * 0.90, L.baseH + 0.30 * S, tz],
                [sgn * (L.rManifold * 0.72), L.baseH + 0.22 * S, -0.18 * S],
                0.028 * S, matIron, { embed: 0.03 * S, parent: animGroup });

            const feedGeo = makeTaperedTube([
                [tx, L.baseH + 0.68 * S, tz],
                [tx * 0.92, L.baseH + 0.76 * S, tz + 0.08 * S],
                [sgn * (L.rManifold * 0.82), L.baseH + 0.24 * S, tz + 0.20 * S]
            ], 0.026 * S, 14, 8);
            animGroup.add(makeMesh(`bio_tank_feed_${sgn > 0 ? 'l' : 'r'}`, feedGeo, matCopper));
            feedGeo.dispose();
        }
        tankGeo.dispose();
    }

    // 11. Structure Option B: Asymmetric Front-Left Bio-Telemetry Console
    if (L.hasTelemetryConsole) {
        const cx = -0.54 * S;
        const cz = 0.52 * S;
        const stand = markNamedPart(makeMesh('bio_console_stand', makeRoundedBox(0.22 * S, 0.56 * S, 0.18 * S, 0.022 * S, 2, 2.5), matIron));
        stand.position.set(cx, L.baseH + 0.27 * S, cz);
        animGroup.add(stand);

        const screenHead = markNamedPart(makeMesh('bio_console_head', makeRecessedPanel(0.34 * S, 0.26 * S, 0.10 * S, 0.026 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' }), matHousing));
        screenHead.position.set(cx, L.baseH + 0.60 * S, cz + 0.04 * S);
        screenHead.rotation.set(-0.36, 0.26, 0);
        animGroup.add(screenHead);

        const matScreen = makeCanvasDecal('mat_bio_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D171B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            for (let x = 18; x < w - 18; x += 12) {
                const y = h * 0.56 + Math.sin(x * 0.07) * 34;
                if (x === 18) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('OUTPUT 98.4%', 20, 48, w - 40);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('BIO-CORE OK', 20, h - 22, w - 40);
        }, { width: 256, height: 192, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
        mountSurfaceDecal('bio_console_screen', screenHead, matScreen, [0.27 * S, 0.19 * S], { face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: screenHead });

        makeStrutBetween('bio_console_cable',
            [cx + 0.06 * S, L.baseH + 0.10 * S, cz - 0.06 * S],
            [-0.28 * S, L.baseH + 0.12 * S, 0.38 * S],
            0.026 * S, matCopper, { embed: 0.03 * S, parent: animGroup });
    }

    // 12. Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.rManifold + 0.18 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rManifold + 0.18 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_bio_reactor_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerManifold, glassMesh, upperDome], { name: 'col_bio_reactor_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}