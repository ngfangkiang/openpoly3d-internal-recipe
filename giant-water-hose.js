// Asset: giant_water_hose | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Hero industrial giant pressurized water hose reel station with rotary drum, drive gear, manifold, and brass nozzle.

export const meta = {
    id: 'giant_water_hose',
    name: 'Giant Water Hose Reel',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_muzzle'],
    sceneTags: ['water_hose', 'hose_reel', 'fire_hose', 'industrial', 'factory', 'machinery', 'hydraulics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fire_crimson', options: ['fire_crimson', 'hydro_cobalt', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoseCoils: { type: 'number', group: 'proportion', default: 7, min: 5, max: 9, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        hasGuardCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fire Crimson Station',
            values: { colorway: 'fire_crimson', accentColor: '', hoseCoils: 7, hasValveWheel: true, hasGuardCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cobalt Reel',
            values: { colorway: 'hydro_cobalt', accentColor: '', hoseCoils: 5, hasValveWheel: false, hasGuardCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Amber Hydro-Rig',
            values: { colorway: 'industrial_amber', accentColor: '', hoseCoils: 9, hasValveWheel: true, hasGuardCage: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active Pressure',
            values: { colorway: 'fire_crimson', accentColor: '#00E5FF', hoseCoils: 7, hasValveWheel: true, hasGuardCage: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Cobalt Rig',
            values: { colorway: 'hydro_cobalt', accentColor: '#FF9E2C', hoseCoils: 8, hasValveWheel: false, hasGuardCage: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['high_pressure_water_pump', 'industrial_fire_hydrant', 'hydraulic_valve_manifold', 'pressurized_water_tank'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fire_crimson', 'hydro_cobalt', 'industrial_amber'], 'fire_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoseCoils = clampInt(options.hoseCoils, 5, 9, 7);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const hasGuardCage = options.hasGuardCage !== undefined ? Boolean(options.hasGuardCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hoseCoils, hasValveWheel, hasGuardCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fire_crimson: {
            frame: '#C93B4B',
            reel: '#A82E3D',
            hose: '#2F6FD6',
            hoseStripe: '#E2C285',
            brass: '#D4A24C',
            iron: '#3A414A',
            base: '#2B3038',
            glow: '#00E5FF'
        },
        hydro_cobalt: {
            frame: '#2F6FD6',
            reel: '#2252A3',
            hose: '#E8A838',
            hoseStripe: '#FFF6E5',
            brass: '#D4A24C',
            iron: '#363E49',
            base: '#252B33',
            glow: '#3FB950'
        },
        industrial_amber: {
            frame: '#D98A2B',
            reel: '#B56E1E',
            hose: '#2E3A46',
            hoseStripe: '#FF9E2C',
            brass: '#D4A24C',
            iron: '#3A414A',
            base: '#282C32',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fire_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const drumSpan = (0.72 + (hoseCoils - 5) * 0.065) * S;
    const L = strictLayout({
        S,
        hoseCoils,
        hasValveWheel,
        hasGuardCage,
        baseW: drumSpan + 0.72 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        drumSpan,
        stanchionX: drumSpan * 0.5 + 0.14 * S,
        axleY: 0.86 * S,
        axleZ: 0.05 * S,
        rDrum: 0.24 * S,
        rFlange: 0.54 * S,
        rHose: 0.056 * S,
        rTank: 0.17 * S,
        tankY: 0.44 * S,
        tankZ: -0.39 * S,
        rGear: 0.24 * S,
        rGauge: 0.115 * S,
        rPipe: 0.085 * S,
        fairleadZ: 0.50 * S,
        cradleX: 0.24 * S,
        cradleZ: 0.58 * S
    });

    const matBase = makeMat('mat_hose_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matFrame = makeMat('mat_hose_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_hose_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matReel = makeMat('mat_hose_reel', 'primary_surface', {
        color: pal.reel, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matHoseCoil = makeMat('mat_hose_coil', 'secondary_trim', {
        color: pal.hose, roughness: 0.66, metalness: 0.04, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matHoseLead = makeMat('mat_hose_lead', 'secondary_trim', {
        color: pal.hose, roughness: 0.66, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_hose_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrassSpin = makeMat('mat_hose_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matValve = makeMat('mat_hose_valve', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_hose_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_hose_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fire_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hose_base) matByName.mat_hose_base.color.set(p.base);
        if (matByName.mat_hose_frame) matByName.mat_hose_frame.color.set(p.frame);
        if (matByName.mat_hose_reel) matByName.mat_hose_reel.color.set(p.reel);
        if (matByName.mat_hose_coil) matByName.mat_hose_coil.color.set(p.hose);
        if (matByName.mat_hose_lead) matByName.mat_hose_lead.color.set(p.hose);
        if (matByName.mat_hose_valve) matByName.mat_hose_valve.color.set(p.frame);
        if (matByName.mat_hose_beacon) {
            matByName.mat_hose_beacon.color.set(g);
            setDayEmissive(matByName.mat_hose_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hose_beacon, g, 1.55);
        }
    });

    // 1. Heavy Skidded Base Plinth & Anchor Hardware
    const baseSlab = markNamedPart(makeMesh(
        'hose_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const skidGeo = makeRoundedBox(0.14 * S, 0.055 * S, L.baseD * 0.92, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const skid = makeMesh(`hose_base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
        skid.position.set(sx * (L.baseW * 0.41), L.baseH + 0.018 * S, 0);
        animGroup.add(skid);
    }
    skidGeo.dispose();

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0.024 * S, 0.022 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`hose_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.036 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // Front Hazard Stencil Decal on Base Plinth
    const matHazardDecal = makeCanvasDecal('mat_hose_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2026';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B830';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i + 20 - h * 0.35, h);
            ctx2d.lineTo(i - h * 0.35, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx2d.strokeStyle = '#F2B830';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.14, h * 0.16, w * 0.72, h * 0.68);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HYDRO-REEL 12 BAR', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('hose_hazard_plate', baseSlab, matHazardDecal, [0.56 * S, 0.105 * S], {
        face: '+z', offsetUV: [-0.22 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Twin Sculpted A-Frame Side Stanchions & Bearing Housings
    const stanchionPts = [
        [-0.30 * S, 0],
        [0.34 * S, 0],
        [0.14 * S, L.axleY - L.baseH + 0.04 * S],
        [0.05 * S, L.axleY - L.baseH + 0.12 * S],
        [-0.08 * S, L.axleY - L.baseH + 0.12 * S],
        [-0.18 * S, L.axleY - L.baseH + 0.02 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.095 * S, 0.016 * S, {
        axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
    }));
    const bearingCapGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.10 * S, 0.085 * S], [0.06 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    bearingCapGeo.rotateZ(-Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`hose_stanchion_${tag}`, stanchionGeo, matFrame));
        stanchion.position.set(sx * L.stanchionX, L.baseH - 0.015 * S, L.axleZ);
        animGroup.add(stanchion);

        const bearing = makeMesh(`hose_bearing_cap_${tag}`, bearingCapGeo, matIron);
        bearing.position.set(sx * (L.stanchionX + 0.03 * S), L.axleY, L.axleZ);
        if (sx < 0) bearing.rotation.y = Math.PI;
        animGroup.add(bearing);
    }
    stanchionGeo.dispose();
    bearingCapGeo.dispose();

    // 3. Rotating Giant Water Hose Reel Drum (X-Axis Rotary Mechanism)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
        role: 'hose_reel_drum',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Central Axle & Drum Core
    const drumCoreGeo = makeLatheProfile([
        [0, -L.drumSpan * 0.5 - 0.22 * S],
        [0.055 * S, -L.drumSpan * 0.5 - 0.22 * S],
        [0.055 * S, -L.drumSpan * 0.5],
        [L.rDrum, -L.drumSpan * 0.5],
        [L.rDrum, L.drumSpan * 0.5],
        [0.055 * S, L.drumSpan * 0.5],
        [0.055 * S, L.drumSpan * 0.5 + 0.22 * S],
        [0, L.drumSpan * 0.5 + 0.22 * S]
    ], 16);
    drumCoreGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hose_drum_core', drumCoreGeo, matReel)));
    drumCoreGeo.dispose();

    // Twin Heavy Flanged Reel Cheeks + Stiffening Ribs
    const cheekGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S],
        [L.rFlange - 0.03 * S, -0.026 * S],
        [L.rFlange, -0.012 * S],
        [L.rFlange, 0.012 * S],
        [L.rFlange - 0.03 * S, 0.026 * S],
        [L.rFlange - 0.065 * S, 0.026 * S],
        [L.rFlange - 0.075 * S, 0.015 * S],
        [0.16 * S, 0.015 * S],
        [0.14 * S, 0.032 * S],
        [0, 0.032 * S]
    ], 24));
    cheekGeo.rotateZ(-Math.PI * 0.5);

    const ribGeo = makeRoundedBox(0.024 * S, L.rFlange * 1.66, 0.052 * S, 0.008 * S, 1, 2.5);
    const rimBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 8);
    rimBoltGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`hose_reel_cheek_${tag}`, cheekGeo, matReel));
        cheek.position.set(sx * (L.drumSpan * 0.5 + 0.022 * S), 0, 0);
        if (sx < 0) cheek.rotation.y = Math.PI;
        rotorPivot.add(cheek);

        for (let r = 0; r < 3; r++) {
            const rib = makeMesh(`hose_cheek_rib_${tag}_${r + 1}`, ribGeo, matBrassSpin);
            rib.position.set(sx * (L.drumSpan * 0.5 + 0.044 * S), 0, 0);
            rib.rotation.x = (r * Math.PI) / 3;
            rotorPivot.add(rib);
        }

        for (let b = 0; b < 6; b++) {
            const ang = (b * Math.PI) / 3 + Math.PI / 6;
            const rb = makeMesh(`hose_cheek_bolt_${tag}_${b + 1}`, rimBoltGeo, matBrassSpin);
            rb.position.set(
                sx * (L.drumSpan * 0.5 + 0.046 * S),
                Math.cos(ang) * (L.rFlange * 0.80),
                Math.sin(ang) * (L.rFlange * 0.80)
            );
            rotorPivot.add(rb);
        }
    }
    cheekGeo.dispose();
    ribGeo.dispose();
    rimBoltGeo.dispose();

    // Giant Pressurized Coiled Water Hose Layers on the Drum
    const innerLayerR = L.rDrum + L.rHose * 0.88;
    const outerLayerR = innerLayerR + L.rHose * 1.72;
    const innerCoilGeo = new THREE.TorusGeometry(innerLayerR, L.rHose * 0.96, 10, 24);
    innerCoilGeo.rotateY(Math.PI * 0.5);
    const outerCoilGeo = new THREE.TorusGeometry(outerLayerR, L.rHose, 12, 26);
    outerCoilGeo.rotateY(Math.PI * 0.5);

    const usableSpan = L.drumSpan - L.rHose * 1.9;
    for (let i = 0; i < L.hoseCoils; i++) {
        const t = L.hoseCoils > 1 ? i / (L.hoseCoils - 1) - 0.5 : 0;
        const xPos = t * usableSpan;
        const outerCoil = makeMesh(`hose_coil_outer_${i + 1}`, outerCoilGeo, matHoseCoil);
        outerCoil.position.set(xPos, 0, 0);
        rotorPivot.add(outerCoil);

        if (i < L.hoseCoils - 1) {
            const innerCoil = makeMesh(`hose_coil_inner_${i + 1}`, innerCoilGeo, matHoseCoil);
            innerCoil.position.set(xPos + usableSpan / (2 * (L.hoseCoils - 1)), 0, 0);
            rotorPivot.add(innerCoil);
        }
    }
    innerCoilGeo.dispose();
    outerCoilGeo.dispose();

    // Brass Retention Band Clamps on Coiled Hose
    const clampRingGeo = new THREE.TorusGeometry(outerLayerR + L.rHose * 0.14, 0.014 * S, 8, 22);
    clampRingGeo.rotateY(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`hose_drum_clamp_${sx > 0 ? 'l' : 'r'}`, clampRingGeo, matBrassSpin);
        band.position.set(sx * (usableSpan * 0.36), 0, 0);
        rotorPivot.add(band);
    }
    clampRingGeo.dispose();

    // 4. Side Drive Spur Gear (Counter-Rotating X-Axis Gear Pivot on Left Stanchion)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.stanchionX + 0.14 * S, L.axleY - 0.30 * S, L.axleZ + 0.08 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.010 * S, {
        axis: 'x', bevelSegments: 1
    }));
    gearPivot.add(markNamedPart(makeMesh('hose_drive_gear', cogGeo, matBrassSpin)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.05 * S], [0.075 * S, -0.05 * S], [0.075 * S, 0.05 * S], [0, 0.05 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('hose_drive_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Gear Mount Shaft connecting Drive Gear into Left Stanchion
    makeStrutBetween(
        'hose_gear_axle_shaft',
        [L.stanchionX - 0.02 * S, L.axleY - 0.30 * S, L.axleZ + 0.08 * S],
        [L.stanchionX + 0.15 * S, L.axleY - 0.30 * S, L.axleZ + 0.08 * S],
        0.042 * S,
        matIron,
        { parent: animGroup }
    );

    // 5. Rear Pressurized Water Surge Manifold Tank, Pipe Ports & Control Box
    const tankHalfLen = L.stanchionX - 0.06 * S;
    const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -tankHalfLen - 0.06 * S],
        [L.rTank * 0.65, -tankHalfLen - 0.04 * S],
        [L.rTank, -tankHalfLen],
        [L.rTank, tankHalfLen],
        [L.rTank * 0.65, tankHalfLen + 0.04 * S],
        [0, tankHalfLen + 0.06 * S]
    ], 18));
    tankGeo.rotateZ(-Math.PI * 0.5);
    const manifoldTank = markNamedPart(makeMesh('hose_manifold_tank', tankGeo, matIron));
    manifoldTank.position.set(0, L.tankY, L.tankZ);
    animGroup.add(manifoldTank);
    tankGeo.dispose();

    // Tank Saddle Brackets onto Base Plinth
    const saddleGeo = makeRoundedBox(0.11 * S, L.tankY - L.baseH + 0.04 * S, 0.24 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const saddle = makeMesh(`hose_tank_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matFrame);
        saddle.position.set(sx * (tankHalfLen * 0.55), L.baseH + (L.tankY - L.baseH) * 0.5, L.tankZ);
        animGroup.add(saddle);
    }
    saddleGeo.dispose();

    // Dual Side Flanged Water Intake/Outlet Pipe Ports (port_a, port_b)
    const portGeo = makeLatheProfile([
        [0, 0], [L.rPipe * 0.92, 0], [L.rPipe * 0.92, 0.16 * S],
        [L.rPipe * 1.48, 0.16 * S], [L.rPipe * 1.48, 0.21 * S],
        [L.rPipe * 0.72, 0.21 * S], [L.rPipe * 0.72, 0.19 * S], [0, 0.19 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`hose_pipe_port_${sx > 0 ? 'l' : 'r'}`, portGeo, matBrass));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (tankHalfLen + 0.01 * S), L.tankY, L.tankZ);
        animGroup.add(port);
    }
    portGeo.dispose();

    // Feed Pipe Connecting Rear Manifold Tank into Right Reel Axle Rotary Union
    const feedCurveGeo = makeTaperedTube([
        [-tankHalfLen * 0.85, L.tankY + 0.06 * S, L.tankZ],
        [-L.stanchionX - 0.12 * S, L.tankY + 0.14 * S, L.tankZ + 0.08 * S],
        [-L.stanchionX - 0.14 * S, L.axleY, L.axleZ - 0.10 * S],
        [-L.stanchionX - 0.04 * S, L.axleY, L.axleZ]
    ], 0.046 * S, 18, 10);
    animGroup.add(markNamedPart(makeMesh('hose_rotary_union_pipe', feedCurveGeo, matBrass)));
    feedCurveGeo.dispose();

    // Rear Telemetry Spec Box + Rear Nameplate Decal (back_34 detail)
    const rearBox = markNamedPart(makeMesh(
        'hose_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.28 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    rearBox.position.set(-0.24 * S, L.tankY + 0.02 * S, L.tankZ - L.rTank - 0.04 * S);
    animGroup.add(rearBox);

    const matRearPlate = makeCanvasDecal('mat_hose_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYDRO-MAX 9000', w * 0.5, h * 0.36, w * 0.82);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('FLOW: 2400 L/MIN', w * 0.5, h * 0.64, w * 0.82);
        ctx2d.fillText('MAX PSI: 180', w * 0.5, h * 0.84, w * 0.82);
    }, { width: 256, height: 192 });
    mountSurfaceDecal('hose_rear_spec_plate', rearBox, matRearPlate, [0.30 * S, 0.21 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Optional Gate-Valve Handwheel Assembly (hasValveWheel structure knob)
    if (L.hasValveWheel) {
        const riserGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S],
            [0.050 * S, 0.06 * S], [0.050 * S, 0.24 * S],
            [0.072 * S, 0.25 * S], [0.072 * S, 0.30 * S],
            [0.032 * S, 0.31 * S], [0.032 * S, 0.42 * S], [0, 0.42 * S]
        ], 12);
        const valveRiser = makeMesh('hose_valve_riser', riserGeo, matBrass);
        valveRiser.position.set(0.18 * S, L.tankY + L.rTank - 0.03 * S, L.tankZ);
        animGroup.add(valveRiser);
        riserGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.18 * S, L.tankY + L.rTank + 0.39 * S, L.tankZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(0.175 * S, 0.024 * S, 8, 18);
        vRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(markNamedPart(makeMesh('hose_valve_wheel_rim', vRimGeo, matValve)));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(0.33 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6);
        const sp1 = makeMesh('hose_valve_spoke_1', vSpokeGeo, matBrass);
        const sp2 = makeMesh('hose_valve_spoke_2', vSpokeGeo, matBrass);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();

        const vNut = makeMesh('hose_valve_nut', new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.04 * S, 8), matBrass);
        valvePivot.add(vNut);
    }

    // 7. Circular Brass Pressure Gauge + Circular Decal (Front Left Stanchion)
    const gaugePos = [-L.stanchionX + 0.02 * S, L.baseH + 0.34 * S, L.axleZ + 0.28 * S];
    makeStrutBetween(
        'hose_gauge_stalk',
        [-L.stanchionX, L.baseH + 0.34 * S, L.axleZ + 0.10 * S],
        gaugePos,
        0.026 * S,
        matBrass,
        { parent: animGroup }
    );

    const gaugeFlatR = L.rGauge * 0.88;
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.045 * S],
        [L.rGauge * 0.92, -0.045 * S],
        [L.rGauge, -0.030 * S],
        [L.rGauge, 0.032 * S],
        [gaugeFlatR, 0.042 * S],
        [0, 0.042 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('hose_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(gaugePos[0], gaugePos[1], gaugePos[2]);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matPsiDial = makeCanvasDecal('mat_hose_psi_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#2B3038';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#1C2026';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, h * 0.76, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B3038';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    const dialSize = gaugeFlatR * 2 * 0.86;
    mountSurfaceDecal('hose_psi_gauge', gaugeBody, matPsiDial, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeGlass = makeMesh('hose_gauge_lens', new THREE.CylinderGeometry(gaugeFlatR * 0.92, gaugeFlatR * 0.92, 0.012 * S, 16), matGlass, false);
    gaugeGlass.rotation.x = Math.PI * 0.5;
    gaugeGlass.position.set(gaugePos[0], gaugePos[1], gaugePos[2] + 0.048 * S);
    animGroup.add(gaugeGlass);

    // 8. Front Roller Fairlead, Hero Pressurized Hose Lead & Giant Brass Spray Nozzle
    const fairleadX = -0.06 * S;
    const fairleadY = L.baseH + 0.24 * S;
    const flPostGeo = makeRoundedBox(0.055 * S, 0.28 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const post = makeMesh(`hose_fairlead_post_${sx > 0 ? 'l' : 'r'}`, flPostGeo, matIron);
        post.position.set(fairleadX + sx * 0.14 * S, L.baseH + 0.13 * S, L.fairleadZ);
        animGroup.add(post);
    }
    flPostGeo.dispose();

    const rollerGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.27 * S, 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sy of [-1, 1]) {
        const roller = makeMesh(`hose_fairlead_roller_${sy > 0 ? 'top' : 'bot'}`, rollerGeo, matBrass);
        roller.position.set(fairleadX, fairleadY + sy * 0.072 * S, L.fairleadZ);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    // Nozzle Holster Cradle (Front Right Asymmetry Anchor)
    const cradleBase = markNamedPart(makeMesh(
        'hose_nozzle_cradle',
        makeRoundedBox(0.18 * S, 0.24 * S, 0.22 * S, 0.02 * S, 2, 2.5),
        matIron
    ));
    cradleBase.position.set(L.cradleX, L.baseH + 0.11 * S, L.cradleZ - 0.06 * S);
    animGroup.add(cradleBase);

    const cradleU = makeMesh('hose_nozzle_cradle_collar', new THREE.TorusGeometry(0.078 * S, 0.020 * S, 8, 16, Math.PI), matBrass);
    cradleU.rotation.z = Math.PI;
    cradleU.position.set(L.cradleX, L.baseH + 0.25 * S, L.cradleZ - 0.02 * S);
    animGroup.add(cradleU);

    // S-Curved Giant Pressurized Hose Lead from Drum Underside -> Fairlead -> Nozzle Coupling
    const hoseLeadPts = [
        [fairleadX, L.axleY - outerLayerR + 0.02 * S, L.axleZ + 0.04 * S],
        [fairleadX, fairleadY + 0.02 * S, L.axleZ + 0.28 * S],
        [fairleadX, fairleadY, L.fairleadZ],
        [fairleadX + 0.14 * S, L.baseH + 0.16 * S, L.fairleadZ + 0.18 * S],
        [L.cradleX, L.baseH + 0.24 * S, L.cradleZ - 0.08 * S],
        [L.cradleX, L.baseH + 0.27 * S, L.cradleZ + 0.06 * S]
    ];
    const hoseLeadGeo = makeTaperedTube(hoseLeadPts, L.rHose * 1.04, 24, 12);
    animGroup.add(markNamedPart(makeMesh('hose_pressurized_lead', hoseLeadGeo, matHoseLead)));
    hoseLeadGeo.dispose();

    // Giant Chunky Brass Spray Nozzle Assembly
    const nozzleGroupY = L.baseH + 0.27 * S;
    const nozzleStartZ = L.cradleZ + 0.04 * S;
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.082 * S, 0],
        [0.082 * S, 0.06 * S],
        [0.095 * S, 0.075 * S],
        [0.095 * S, 0.11 * S],
        [0.072 * S, 0.13 * S],
        [0.072 * S, 0.28 * S],
        [0.096 * S, 0.30 * S],
        [0.096 * S, 0.37 * S],
        [0.064 * S, 0.42 * S],
        [0.056 * S, 0.46 * S],
        [0, 0.46 * S]
    ], 18));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const nozzleMesh = markNamedPart(makeMesh('hose_giant_nozzle', nozzleGeo, matBrass));
    nozzleMesh.position.set(L.cradleX, nozzleGroupY, nozzleStartZ);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    // Rubberized Nozzle Bumper & Bail Shutoff Handle
    const nozzleBumper = makeMesh('hose_nozzle_rubber_bumper', new THREE.TorusGeometry(0.092 * S, 0.022 * S, 8, 18), matBase);
    nozzleBumper.position.set(L.cradleX, nozzleGroupY, nozzleStartZ + 0.335 * S);
    animGroup.add(nozzleBumper);

    const nozzleRingGlow = makeMesh('hose_nozzle_pressure_ring', new THREE.TorusGeometry(0.076 * S, 0.011 * S, 8, 18), matGlow, false);
    nozzleRingGlow.position.set(L.cradleX, nozzleGroupY, nozzleStartZ + 0.145 * S);
    animGroup.add(nozzleRingGlow);

    const bailGeo = makeTaperedTube([
        [-0.085 * S, 0, 0],
        [-0.085 * S, 0.11 * S, -0.04 * S],
        [0.085 * S, 0.11 * S, -0.04 * S],
        [0.085 * S, 0, 0]
    ], 0.016 * S, 12, 8);
    const bailHandle = makeMesh('hose_nozzle_bail_handle', bailGeo, matFrame);
    bailHandle.position.set(L.cradleX, nozzleGroupY + 0.02 * S, nozzleStartZ + 0.21 * S);
    animGroup.add(bailHandle);
    bailGeo.dispose();

    // 9. Optional Overhead Protective Guard Roll-Cage (hasGuardCage structure knob)
    const cageTopY = L.axleY + L.rFlange + 0.14 * S;
    if (L.hasGuardCage) {
        const cageX = L.stanchionX + 0.06 * S;
        const cageFrontZ = L.axleZ + 0.34 * S;
        const cageRearZ = L.tankZ - 0.10 * S;
        const rTube = 0.026 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const archPts = [
                [sx * cageX, L.baseH - 0.01 * S, cageRearZ],
                [sx * cageX, cageTopY, cageRearZ + 0.06 * S],
                [sx * cageX, cageTopY, cageFrontZ - 0.06 * S],
                [sx * cageX, L.baseH - 0.01 * S, cageFrontZ]
            ];
            const archGeo = makeTaperedTube(archPts, rTube, 18, 8);
            animGroup.add(markNamedPart(makeMesh(`hose_guard_arch_${tag}`, archGeo, matIron)));
            archGeo.dispose();
        }
        makeStrutBetween('hose_guard_cross_front', [-cageX, cageTopY, cageFrontZ - 0.06 * S], [cageX, cageTopY, cageFrontZ - 0.06 * S], rTube, matIron, { parent: animGroup });
        makeStrutBetween('hose_guard_cross_rear', [-cageX, cageTopY, cageRearZ + 0.06 * S], [cageX, cageTopY, cageRearZ + 0.06 * S], rTube, matIron, { parent: animGroup });
    }

    // 10. Status Beacon Lamp (Mounted on Guard Cage or Left Stanchion Crown)
    const beaconX = L.hasGuardCage ? L.stanchionX + 0.06 * S : L.stanchionX;
    const beaconY = L.hasGuardCage ? cageTopY + 0.015 * S : L.axleY + 0.11 * S;
    const beaconZ = L.hasGuardCage ? L.axleZ + 0.28 * S : L.axleZ;

    const beaconBase = makeMesh(
        'hose_beacon_base',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matIron
    );
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    const beaconLens = makeMesh('hose_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconLens.position.set(beaconX, beaconY + 0.072 * S, beaconZ);
    animGroup.add(beaconBase, beaconLens);

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(tankHalfLen + 0.21 * S), L.tankY, L.tankZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [tankHalfLen + 0.21 * S, L.tankY, L.tankZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', animGroup, [L.cradleX, nozzleGroupY, nozzleStartZ + 0.46 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([baseSlab, manifoldTank, rotorPivot], { name: 'col_hose_reel_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cradleBase, nozzleMesh], { name: 'col_hose_nozzle', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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