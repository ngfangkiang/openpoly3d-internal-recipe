// Asset: underwater_mining_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Deep-sea seabed coring & mineral extraction drill rig with twin rotary drives, weighted H-skid base, and pressure telemetry.

export const meta = {
    id: 'underwater_mining_drill',
    name: 'Underwater Mining Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'seabed_mining'],
    sceneTags: ['underwater', 'mining', 'drill', 'auger', 'industrial', 'machinery', 'deep_sea', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_yellow', options: ['abyssal_yellow', 'deep_navy', 'brass_bathysphere'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        augerFlutes: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasBallastTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Yellow Rig',
            values: { colorway: 'abyssal_yellow', accentColor: '', augerFlutes: 4, hasProtectiveCage: true, hasBallastTank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Flute Core Rig',
            values: { colorway: 'deep_navy', accentColor: '', augerFlutes: 3, hasProtectiveCage: false, hasBallastTank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Flute Bathysphere',
            values: { colorway: 'brass_bathysphere', accentColor: '', augerFlutes: 6, hasProtectiveCage: true, hasBallastTank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Deep-Sea Floodlight Active',
            values: { colorway: 'abyssal_yellow', accentColor: '#00E5FF', augerFlutes: 5, hasProtectiveCage: true, hasBallastTank: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Frame Navy Extractor',
            values: { colorway: 'deep_navy', accentColor: '#FF9E2C', augerFlutes: 4, hasProtectiveCage: false, hasBallastTank: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['submersible_mining_crawler', 'seabed_ore_collector_pod', 'deep_sea_hydraulic_crane', 'abyssal_pipeline_manifold'],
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

    const colorway = pick(options.colorway, ['abyssal_yellow', 'deep_navy', 'brass_bathysphere'], 'abyssal_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const augerFlutes = clampInt(options.augerFlutes, 3, 6, 4);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasBallastTank = options.hasBallastTank !== undefined ? Boolean(options.hasBallastTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, augerFlutes, hasProtectiveCage, hasBallastTank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_yellow: { hull: '#E5A924', frame: '#2E3642', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E', glow: '#00E5FF' },
        deep_navy: { hull: '#2B4C7E', frame: '#252B36', steel: '#C2CEDB', brass: '#D8A852', rubber: '#1E222A', glow: '#FF9E2C' },
        brass_bathysphere: { hull: '#A97835', frame: '#333840', steel: '#BCC6D2', brass: '#E0B55C', rubber: '#262320', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        skidX: 0.56 * S,
        skidW: 0.24 * S,
        skidH: 0.16 * S,
        skidD: 1.38 * S,
        colX: 0.52 * S,
        colH: 1.44 * S,
        colW: 0.16 * S,
        crownY: 1.62 * S,
        gearboxY: 1.24 * S,
        gearboxZ: -0.02 * S,
        gearboxW: 0.76 * S,
        gearboxH: 0.58 * S,
        gearboxD: 0.64 * S,
        drillZ: 0.04 * S,
        drillPivotY: 0.56 * S,
        rAugerTop: 0.18 * S,
        rAugerTip: 0.028 * S,
        rShroud: 0.30 * S,
        shroudY: 0.28 * S,
        gearY: 1.24 * S,
        gearZ: 0.39 * S,
        rGear: 0.19 * S,
        rGauge: 0.098 * S,
        rTank: 0.165 * S,
        tankX: -0.78 * S,
        tankY: 0.96 * S,
        tankZ: -0.16 * S,
        teethCount: 8 + augerFlutes * 2,
        smooth: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_drill_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_drill_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_drill_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_drill_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_drill_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_drill_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_hull) matByName.mat_drill_hull.color.set(p.hull);
        if (matByName.mat_drill_frame) matByName.mat_drill_frame.color.set(p.frame);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.steel);
        if (matByName.mat_drill_gear) matByName.mat_drill_gear.color.set(p.brass);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_rubber) matByName.mat_drill_rubber.color.set(p.rubber);
        if (matByName.mat_drill_glow) {
            matByName.mat_drill_glow.color.set(g);
            setDayEmissive(matByName.mat_drill_glow, g, 0.32);
            setNightEmissive(matByName.mat_drill_glow, g, 1.65);
        }
    });

    // 1. Weighted Twin-Skid H-Frame Seabed Base & Outrigger Stabilizers
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.03 * S, 2, L.smooth));
    const skidNodes = [];
    for (const sgn of [-1, 1]) {
        const skid = markNamedPart(makeMesh(`drill_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matRubber));
        skid.position.set(sgn * L.skidX, L.skidH * 0.5, 0);
        animGroup.add(skid);
        skidNodes.push(skid);
    }
    skidGeo.dispose();

    const rearBeam = markNamedPart(makeMesh('drill_rear_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2.0, 0.14 * S, 0.24 * S, 0.025 * S, 2, L.smooth)), matFrame));
    rearBeam.position.set(0, L.skidH + 0.05 * S, -0.46 * S);
    const frontBeam = makeMesh('drill_front_tiebeam', bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2.0, 0.11 * S, 0.16 * S, 0.02 * S, 2, L.smooth)), matFrame);
    frontBeam.position.set(0, L.skidH + 0.035 * S, 0.54 * S);
    animGroup.add(rearBeam, frontBeam);

    const padGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.05 * S, 0.036 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`drill_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * 0.82 * S, 0.04 * S, sz * 0.62 * S);
            animGroup.add(pad);
            makeStrutBetween(
                `drill_outrigger_strut_${tag}`,
                [sx * 0.56 * S, L.skidH + 0.14 * S, sz * 0.42 * S],
                [sx * 0.80 * S, 0.06 * S, sz * 0.60 * S],
                [0.042 * S, 0.034 * S],
                matFrame,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
            const bolt = makeMesh(`drill_skid_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * L.skidX, L.skidH + 0.016 * S, sz * 0.54 * S);
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // Central seabed coring collar ring bridged to both skids (open center bore for auger)
    const shroudRingGeo = makeLatheProfile([
        [L.rShroud * 0.84, -0.07 * S],
        [L.rShroud, -0.07 * S],
        [L.rShroud * 1.04, 0.0],
        [L.rShroud, 0.07 * S],
        [L.rShroud * 0.84, 0.07 * S],
        [L.rShroud * 0.84, -0.07 * S]
    ], 18);
    const shroudRing = markNamedPart(makeMesh('drill_coring_shroud', shroudRingGeo, matFrame));
    shroudRing.position.set(0, L.shroudY, L.drillZ);
    animGroup.add(shroudRing);
    shroudRingGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `drill_shroud_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.skidX - 0.06 * S), L.skidH + 0.06 * S, L.drillZ],
            [sx * (L.rShroud - 0.02 * S), L.shroudY, L.drillZ],
            [0.038 * S, 0.034 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 2. Twin Hydraulic Gantry Columns & Crown Bridge
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, 0.24 * S, 0.028 * S, 2, L.smooth));
    const pistonRodGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.88 * S], [0, 0.88 * S]], 10);
    for (const sx of [-1, 1]) {
        const col = markNamedPart(makeMesh(`drill_gantry_col_${sx > 0 ? 'l' : 'r'}`, colGeo, matFrame));
        col.position.set(sx * L.colX, L.skidH + L.colH * 0.5 - 0.02 * S, -0.02 * S);
        animGroup.add(col);
        const guideRod = makeMesh(`drill_guide_rod_${sx > 0 ? 'l' : 'r'}`, pistonRodGeo, matBrass);
        guideRod.position.set(sx * (L.colX - 0.11 * S), L.skidH + 0.04 * S, 0.06 * S);
        animGroup.add(guideRod);
    }
    colGeo.dispose();
    pistonRodGeo.dispose();

    const crown = markNamedPart(makeMesh('drill_gantry_crown', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.18 * S, 0.42 * S, 0.03 * S, 2, L.smooth)), matHull));
    crown.position.set(0, L.crownY, -0.02 * S);
    animGroup.add(crown);

    const lugGeo = new THREE.TorusGeometry(0.095 * S, 0.024 * S, 8, 16, Math.PI);
    const liftingLug = markNamedPart(makeMesh('drill_lifting_lug', lugGeo, matBrass));
    liftingLug.position.set(0, L.crownY + 0.08 * S, -0.02 * S);
    animGroup.add(liftingLug);
    lugGeo.dispose();

    // 3. Central Pressurized Rotary Drive Gearbox & Side Recessed Panels
    const housing = markNamedPart(makeMesh('drill_drive_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.gearboxW, L.gearboxH, L.gearboxD, 0.045 * S, 2, L.smooth)), matHull));
    housing.position.set(0, L.gearboxY, L.gearboxZ);
    animGroup.add(housing);

    for (const sx of [-1, 1]) {
        const panel = makeMesh(
            `drill_side_intake_${sx > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.05 * S, 0.30 * S, 0.36 * S, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matFrame
        );
        panel.position.set(sx * (L.gearboxW * 0.5 + 0.018 * S), L.gearboxY, L.gearboxZ);
        animGroup.add(panel);
    }

    // Rear cooling fins & rear hazard depth-rating stencil (Back-3/4 detail)
    const finGeo = makeRoundedBox(0.56 * S, 0.028 * S, 0.065 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`drill_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.gearboxY - 0.16 * S + f * 0.095 * S, L.gearboxZ - L.gearboxD * 0.5 - 0.025 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_drill_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 14, 34);
            ctx2d.lineTo(i * 44 - 36, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DEEP-CORE 4000M', w * 0.5, h * 0.62, w * 0.88);
    }, { width: 384, height: 144, transparent: false });
    mountSurfaceDecal('drill_rear_stencil', crown, matStencil, [0.58 * S, 0.13 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side pipe flanges (for port_a & port_b sockets)
    const flangeGeo = makeLatheProfile([[0.075 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S], [0.105 * S, 0.036 * S], [0.105 * S, 0.16 * S], [0.075 * S, 0.16 * S]], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`drill_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.colX + 0.07 * S), L.gearboxY - 0.10 * S, L.gearboxZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Front Deep-Sea Floodlight Assembly & Top Status Beacon
    const lampBezelGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.05 * S], [0.095 * S, 0.08 * S], [0, 0.08 * S]], 14);
    lampBezelGeo.rotateX(Math.PI * 0.5);
    const lampBezel = markNamedPart(makeMesh('drill_floodlight_bezel', lampBezelGeo, matFrame));
    lampBezel.position.set(-0.22 * S, L.crownY, 0.18 * S);
    const lampCore = makeMesh('drill_floodlight_core', new THREE.SphereGeometry(0.068 * S, 10, 8), matGlow, false);
    lampCore.position.set(-0.22 * S, L.crownY, 0.23 * S);
    const lampGlass = makeMesh('drill_floodlight_glass', new THREE.SphereGeometry(0.092 * S, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matGlass, false);
    lampGlass.rotation.x = Math.PI * 0.5;
    lampGlass.position.set(-0.22 * S, L.crownY, 0.24 * S);
    animGroup.add(lampBezel, lampCore, lampGlass);
    lampBezelGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0.075 * S, 0], [0.075 * S, 0.045 * S], [0.058 * S, 0.065 * S], [0, 0.065 * S]], 12);
    const beaconBase = makeMesh('drill_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.34 * S, L.crownY + 0.085 * S, -0.02 * S);
    const beaconDome = markNamedPart(makeMesh('drill_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.34 * S, L.crownY + 0.165 * S, -0.02 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 5. Left Telemetry Console & Circular Pressure Gauge (Hero Asymmetry #1)
    const consoleBox = markNamedPart(makeMesh('drill_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.30 * S, 0.24 * S, 0.025 * S, 2, L.smooth)), matFrame));
    consoleBox.position.set(0.68 * S, L.gearboxY + 0.12 * S, 0.04 * S);
    animGroup.add(consoleBox);

    const gaugeDialGeo = makeLatheProfile([[0, -0.03 * S], [L.rGauge, -0.03 * S], [L.rGauge, 0.03 * S], [0, 0.03 * S]], 16);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('drill_pressure_gauge_body', gaugeDialGeo, matBrass));
    gaugeBody.position.set(0.68 * S, L.gearboxY + 0.14 * S, 0.175 * S);
    animGroup.add(gaugeBody);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_drill_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('drill_pressure_gauge_face', gaugeBody, matGauge, [0.168 * S, 0.168 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Primary Spinning Vertical Auger Assembly (`rotor_pivot`, Y-axis spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillPivotY, L.drillZ], {
        role: 'drill_auger', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const shaftGeo = makeLatheProfile([
        [0, 0.22 * S], [0.115 * S, 0.22 * S], [0.115 * S, 0.44 * S], [0, 0.44 * S]
    ], 14);
    rotorPivot.add(makeMesh('drill_drive_shaft', shaftGeo, matAuger));
    shaftGeo.dispose();

    const coneGeo = makeLatheProfile([
        [0, -0.50 * S],
        [L.rAugerTip, -0.46 * S],
        [0.095 * S, -0.22 * S],
        [0.145 * S, 0.04 * S],
        [L.rAugerTop, 0.24 * S],
        [0.14 * S, 0.28 * S],
        [0, 0.28 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_cone', coneGeo, matAuger)));
    coneGeo.dispose();

    const toothGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.068 * S, 0.01 * S, 1, 2.5);
    for (let i = 0; i < augerFlutes; i++) {
        const ang0 = (i / augerFlutes) * Math.PI * 2;
        const pts = [];
        const rads = [];
        const steps = 12;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const y = (0.22 - t * 0.66) * S;
            const rCore = L.rAugerTop * (1 - t) + L.rAugerTip * t;
            const rHelix = rCore + (0.045 - 0.022 * t) * S;
            const ang = ang0 + t * Math.PI * 1.45;
            pts.push([Math.cos(ang) * rHelix, y, Math.sin(ang) * rHelix]);
            rads.push((0.032 - 0.014 * t) * S);
        }
        const fluteGeo = makeTaperedTube(pts, rads, 14, 6, { profile: 'd_trim', capEnds: true });
        rotorPivot.add(makeMesh(`drill_auger_flute_${i + 1}`, fluteGeo, matAuger));
        fluteGeo.dispose();

        const toothAng = ang0 + Math.PI * 0.72;
        const tooth = makeMesh(`drill_cutter_tooth_${i + 1}`, toothGeo, matBrass);
        tooth.position.set(Math.cos(toothAng) * 0.135 * S, -0.09 * S, Math.sin(toothAng) * 0.135 * S);
        tooth.rotation.y = -toothAng + Math.PI * 0.5;
        rotorPivot.add(tooth);
    }
    toothGeo.dispose();

    // 7. Secondary Spinning Front Spur Drive Gear (`gear_pivot`, Z-axis spin, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, L.gearZ], {
        role: 'drive_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('drill_front_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.075 * S], [0.08 * S, -0.075 * S], [0.08 * S, 0.075 * S], [0, 0.075 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_gear_hub', hubGeo, matFrame));
    hubGeo.dispose();

    // 8. Optional Structure Knob 1: Protective Diver Roll-Cage (`hasProtectiveCage`)
    if (hasProtectiveCage) {
        for (const sx of [-1, 1]) {
            const archPts = [
                [sx * 0.58 * S, L.skidH + 0.04 * S, 0.50 * S],
                [sx * 0.66 * S, 1.04 * S, 0.44 * S],
                [sx * 0.62 * S, L.crownY + 0.16 * S, 0.24 * S],
                [sx * 0.62 * S, L.crownY + 0.16 * S, -0.34 * S],
                [sx * 0.58 * S, L.skidH + 0.04 * S, -0.50 * S]
            ];
            const railGeo = makeTaperedTube(archPts, 0.028 * S, 16, 8, { capEnds: true });
            animGroup.add(markNamedPart(makeMesh(`drill_cage_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matHull)));
            railGeo.dispose();
        }
        makeStrutBetween('drill_cage_top_front', [-0.62 * S, L.crownY + 0.16 * S, 0.24 * S], [0.62 * S, L.crownY + 0.16 * S, 0.24 * S], 0.026 * S, matHull, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
        makeStrutBetween('drill_cage_top_rear', [-0.62 * S, L.crownY + 0.16 * S, -0.34 * S], [0.62 * S, L.crownY + 0.16 * S, -0.34 * S], 0.026 * S, matHull, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
    }

    // 9. Optional Structure Knob 2: Asymmetric Right-Side Pressurized Ballast Tank (`hasBallastTank`)
    if (hasBallastTank) {
        const tankGeo = makeLatheProfile([
            [0, -0.36 * S],
            [L.rTank * 0.72, -0.33 * S],
            [L.rTank, -0.24 * S],
            [L.rTank, 0.24 * S],
            [L.rTank * 0.72, 0.33 * S],
            [0, 0.36 * S]
        ], 16);
        const tank = markNamedPart(makeMesh('drill_ballast_tank', tankGeo, matHull));
        tank.position.set(L.tankX, L.tankY, L.tankZ);
        animGroup.add(tank);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.012 * S, 0.016 * S, 8, 16);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const dy of [-0.16 * S, 0.16 * S]) {
            const band = makeMesh(`drill_tank_strap_${dy > 0 ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(L.tankX, L.tankY + dy, L.tankZ);
            animGroup.add(band);
            makeStrutBetween(
                `drill_tank_bracket_${dy > 0 ? 'top' : 'bot'}`,
                [-L.colX, L.tankY + dy, L.tankZ],
                [L.tankX + L.rTank * 0.7, L.tankY + dy, L.tankZ],
                0.026 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
        bandGeo.dispose();

        const hosePts = [
            [L.tankX, L.tankY + 0.34 * S, L.tankZ],
            [L.tankX + 0.06 * S, L.tankY + 0.48 * S, L.tankZ + 0.06 * S],
            [-0.44 * S, L.gearboxY + 0.16 * S, L.gearboxZ],
            [-0.36 * S, L.gearboxY + 0.12 * S, L.gearboxZ]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.032 * S, 12, 8, { capEnds: true });
        animGroup.add(makeMesh('drill_slurry_hose', hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 10. Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [L.colX + 0.23 * S, L.gearboxY - 0.10 * S, L.gearboxZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-(L.colX + 0.23 * S), L.gearboxY - 0.10 * S, L.gearboxZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_drill_tip', rotorPivot, [0, -0.50 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(skidNodes, { name: 'col_drill_base_skids', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([housing, crown], { name: 'col_drill_gantry_upper', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_drill_auger', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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