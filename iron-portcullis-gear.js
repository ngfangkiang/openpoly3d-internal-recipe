// Asset: iron_portcullis_gear | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Z-axis hero cogwheel + coaxial windlass drum)
// Features: Chiseled masonry plinth, twin A-frame cast-iron stanchions, radial-AO cogwheel, ratchet pawl, brass tension dial & watch lantern.

export const meta = {
    id: 'iron_portcullis_gear',
    name: 'Iron Portcullis Gear',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'winch_mechanism'],
    sceneTags: ['portcullis', 'gear', 'iron', 'winch', 'dungeon', 'medieval', 'steampunk', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'gilded_keep', 'verdigris_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        spokeCount: { type: 'number', group: 'structure', default: 4, min: 4, max: 6, step: 2 },
        hasRatchetPawl: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forged Iron Keep Drive', values: { colorway: 'forged_iron', accentColor: '', teethCount: 14, spokeCount: 4, hasRatchetPawl: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 10-Tooth Gear', values: { colorway: 'forged_iron', accentColor: '', teethCount: 10, spokeCount: 4, hasRatchetPawl: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Gilded Winch', values: { colorway: 'gilded_keep', accentColor: '', teethCount: 18, spokeCount: 6, hasRatchetPawl: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Watch Lantern', values: { colorway: 'forged_iron', accentColor: '#FF9E2C', teethCount: 14, spokeCount: 6, hasRatchetPawl: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Verdigris Open Wheel', values: { colorway: 'verdigris_bronze', accentColor: '#00E5FF', teethCount: 16, spokeCount: 4, hasRatchetPawl: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['portcullis_iron_gate', 'dungeon_winch_crank', 'stone_gatehouse_arch', 'iron_chain_pulley'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, makeFaceted,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'gilded_keep', 'verdigris_bronze'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 18, 14);
    const spokeCount = pick(String(clampInt(options.spokeCount, 4, 6, 4)), ['4', '6'], '4') === '6' ? 6 : 4;
    const hasRatchetPawl = options.hasRatchetPawl !== undefined ? Boolean(options.hasRatchetPawl) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, spokeCount, hasRatchetPawl, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        forged_iron: { frame: '#3A414A', gear: '#5A636E', brass: '#D4A24C', stone: '#68707A', wood: '#7A4F2B', glow: '#FF9E2C' },
        gilded_keep: { frame: '#313742', gear: '#B8C4D0', brass: '#E2B354', stone: '#7A828E', wood: '#6E4726', glow: '#FF9E2C' },
        verdigris_bronze: { frame: '#3D4D4A', gear: '#64857C', brass: '#C79248', stone: '#5F696B', wood: '#6A4A30', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.48 * S,
        plinthH: 0.16 * S,
        plinthD: 1.06 * S,
        capW: 1.36 * S,
        capH: 0.08 * S,
        capD: 0.94 * S,
        plinthTopY: 0.24 * S,
        frameHalfX: 0.44 * S,
        frameThick: 0.11 * S,
        axleY: 0.94 * S,
        gearZ: 0.19 * S,
        drumZ: -0.20 * S,
        rGear: 0.48 * S,
        rHub: 0.14 * S,
        rDrum: 0.19 * S,
        rAxle: 0.075 * S,
        rGauge: 0.11 * S,
        rHandwheel: 0.20 * S,
        teethCount,
        spokeCount,
        hasRatchetPawl
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matStone = makeMat('mat_port_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matFrame = makeMat('mat_port_frame', 'primary_surface', { color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matGear = makeMat('mat_port_gear', 'metal_hardware', { color: pal.gear, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z' });
    const matDrum = makeMat('mat_port_drum', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, aoAxis: 'radial_z' });
    const matBrassSpin = makeMat('mat_port_brass_spin', 'secondary_trim', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matBrassX = makeMat('mat_port_brass_x', 'secondary_trim', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x' });
    const matBrassStatic = makeMat('mat_port_brass_static', 'secondary_trim', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_port_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood' });
    const matGlass = makeMat('mat_port_glass', 'glass_clear', { color: '#DCEEFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false });
    const matGlow = makeMat('mat_port_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_port_stone) matByName.mat_port_stone.color.set(p.stone);
        if (matByName.mat_port_frame) matByName.mat_port_frame.color.set(p.frame);
        if (matByName.mat_port_gear) matByName.mat_port_gear.color.set(p.gear);
        if (matByName.mat_port_drum) matByName.mat_port_drum.color.set(p.frame);
        if (matByName.mat_port_brass_spin) matByName.mat_port_brass_spin.color.set(p.brass);
        if (matByName.mat_port_brass_x) matByName.mat_port_brass_x.color.set(p.brass);
        if (matByName.mat_port_brass_static) matByName.mat_port_brass_static.color.set(p.brass);
        if (matByName.mat_port_wood) matByName.mat_port_wood.color.set(p.wood);
        if (matByName.mat_port_lantern_core) {
            matByName.mat_port_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_port_lantern_core, g, 0.32);
            setNightEmissive(matByName.mat_port_lantern_core, g, 1.65);
        }
    });

    // 1. Stepped Chiseled Masonry Plinth + Recessed Rear Chain Chute
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, smooth, 0.96)));
    const plinthBase = markNamedPart(makeMesh('portcullis_stone_plinth', plinthBaseGeo, matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.capW, L.capH, L.capD, 0.020 * S, 2, smooth, 0.97)));
    const plinthCap = markNamedPart(makeMesh('portcullis_plinth_cap', plinthCapGeo, matStone));
    plinthCap.position.set(0, L.plinthH + L.capH * 0.5, 0);
    animGroup.add(plinthCap);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 0.14 * S, 0.015 * S, 2, smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const clampMesh = makeMesh(`portcullis_corner_clamp_${tag}`, clampGeo, matFrame);
            clampMesh.position.set(sx * (L.capW * 0.45), L.plinthH + L.capH * 0.52, sz * (L.capD * 0.44));
            const bolt = makeMesh(`portcullis_corner_bolt_${tag}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.capW * 0.45), L.plinthTopY + 0.008 * S, sz * (L.capD * 0.44));
            animGroup.add(clampMesh, bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    const chuteGeo = makeRecessedPanel(0.42 * S, 0.06 * S, 0.28 * S, 0.045 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' });
    const chainChute = markNamedPart(makeMesh('portcullis_chain_chute', chuteGeo, matFrame));
    chainChute.position.set(0, L.plinthTopY + 0.025 * S, L.drumZ);
    animGroup.add(chainChute);

    // 2. Twin Cast-Iron A-Frame Bearing Standards, Crossbeams & Pillow Blocks
    const frameOuterPts = [
        [-0.40 * S, 0], [0.36 * S, 0], [0.22 * S, L.axleY - L.plinthTopY + 0.10 * S],
        [-0.26 * S, L.axleY - L.plinthTopY + 0.10 * S]
    ];
    const frameHolePts = [
        [-0.21 * S, 0.12 * S], [0.17 * S, 0.12 * S], [0.09 * S, L.axleY - L.plinthTopY - 0.16 * S],
        [-0.13 * S, L.axleY - L.plinthTopY - 0.16 * S]
    ];
    const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuterPts, L.frameThick, 0.014 * S, {
        axis: 'x', bevelSegments: 2, holes: [frameHolePts]
    }));
    const bearingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick * 1.25, 0.14 * S, 0.28 * S, 0.025 * S, 2, smooth));
    const oilCupGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.042 * S, 0.048 * S],
        [0.042 * S, 0.072 * S], [0.020 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);
    const footShoeGeo = makeRoundedBox(0.20 * S, 0.055 * S, 0.84 * S, 0.014 * S, 2, smooth);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const stanchion = markNamedPart(makeMesh(`portcullis_stanchion_${side}`, stanchionGeo, matFrame));
        stanchion.position.set(sx * L.frameHalfX, L.plinthTopY - 0.012 * S, 0);
        const shoe = makeMesh(`portcullis_frame_shoe_${side}`, footShoeGeo, matFrame);
        shoe.position.set(sx * L.frameHalfX, L.plinthTopY + 0.022 * S, -0.02 * S);
        const cap = markNamedPart(makeMesh(`portcullis_bearing_cap_${side}`, bearingCapGeo, matFrame));
        cap.position.set(sx * L.frameHalfX, L.axleY + 0.13 * S, 0);
        const cup = makeMesh(`portcullis_oil_cup_${side}`, oilCupGeo, matBrassStatic);
        cup.position.set(sx * L.frameHalfX, L.axleY + 0.195 * S, 0);
        animGroup.add(stanchion, shoe, cap, cup);

        makeStrutBetween(
            `portcullis_side_brace_${side}`,
            [sx * (L.frameHalfX + 0.14 * S), L.plinthTopY + 0.01 * S, -0.02 * S],
            [sx * (L.frameHalfX + 0.03 * S), L.axleY - 0.12 * S, -0.02 * S],
            [0.032 * S, 0.026 * S], matFrame, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
        );
    }
    stanchionGeo.dispose();
    bearingCapGeo.dispose();
    oilCupGeo.dispose();
    footShoeGeo.dispose();

    const frontBeam = markNamedPart(makeMesh('portcullis_front_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfX * 2.04, 0.14 * S, 0.13 * S, 0.016 * S, 2, smooth)), matFrame));
    frontBeam.position.set(0, L.plinthTopY + 0.13 * S, 0.34 * S);
    const rearBeam = markNamedPart(makeMesh('portcullis_rear_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfX * 2.04, 0.14 * S, 0.13 * S, 0.016 * S, 2, smooth)), matFrame));
    rearBeam.position.set(0, L.plinthTopY + 0.13 * S, -0.36 * S);
    const upperTie = makeMesh('portcullis_rear_tie_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfX * 2.02, 0.09 * S, 0.09 * S, 0.014 * S, 2, smooth)), matFrame);
    upperTie.position.set(0, L.axleY - 0.24 * S, -0.36 * S);
    animGroup.add(frontBeam, rearBeam, upperTie);

    // Foundry Nameplate Decal on Front Crossbeam
    const matPlate = makeCanvasDecal('mat_port_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242930';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F0D594';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PORTCULLIS NO. IV', w * 0.5, h * 0.52, w - 52);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.45 });
    mountSurfaceDecal('portcullis_foundry_plate', frontBeam, matPlate, [0.46 * S, 0.105 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Flanged Side Coupling Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S], [0.098 * S, 0.036 * S], [0.098 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`portcullis_shaft_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.frameHalfX + 0.03 * S), L.axleY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Static Central Drive Axle Bridge connecting Stanchions & Rotary Assemblies
    const axleGeo = makeLatheProfile([[0, -0.44 * S], [L.rAxle, -0.44 * S], [L.rAxle, 0.44 * S], [0, 0.44 * S]], 14);
    axleGeo.rotateX(Math.PI * 0.5);
    const mainAxle = markNamedPart(makeMesh('portcullis_drive_axle', axleGeo, matGear));
    mainAxle.position.set(0, L.axleY, 0);
    animGroup.add(mainAxle);
    axleGeo.dispose();

    // 3. Hero Main Portcullis Cogwheel (gear_pivot, Z-axis continuous rotary, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.80, 0.48),
        0.115 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }
    ));
    gearPivot.add(markNamedPart(makeMesh('portcullis_hero_cogwheel', cogGeo, matGear)));
    cogGeo.dispose();

    const webRingGeo = new THREE.TorusGeometry(L.rGear * 0.68, 0.036 * S, 10, 24);
    for (const sz of [-1, 1]) {
        const ring = makeMesh(`portcullis_gear_rim_${sz > 0 ? 'f' : 'b'}`, webRingGeo, matGear);
        ring.position.set(0, 0, sz * 0.052 * S);
        gearPivot.add(ring);
    }
    webRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.105 * S], [L.rHub, -0.105 * S], [L.rHub, -0.055 * S],
        [L.rHub * 0.82, -0.055 * S], [L.rHub * 0.82, 0.055 * S],
        [L.rHub, 0.055 * S], [L.rHub, 0.105 * S], [L.rHub * 0.62, 0.135 * S], [0, 0.135 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('portcullis_gear_hub', hubGeo, matBrassSpin)));
    hubGeo.dispose();

    const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.rGear * 1.38, 0.072 * S, 0.012 * S, 2, smooth));
    const spokePairs = L.spokeCount / 2;
    for (let i = 0; i < spokePairs; i++) {
        const spoke = makeMesh(`portcullis_gear_spoke_${i + 1}`, spokeGeo, matGear);
        spoke.rotation.z = (i * Math.PI) / spokePairs;
        gearPivot.add(spoke);
    }
    spokeGeo.dispose();

    const rivetGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetCount = L.spokeCount * 2;
    for (let r = 0; r < rivetCount; r++) {
        const ang = (r / rivetCount) * Math.PI * 2;
        const rx = Math.cos(ang) * L.rGear * 0.68;
        const ry = Math.sin(ang) * L.rGear * 0.68;
        const rivF = makeMesh(`portcullis_rivet_f_${r + 1}`, rivetGeo, matBrassSpin);
        rivF.position.set(rx, ry, 0.072 * S);
        const rivB = makeMesh(`portcullis_rivet_b_${r + 1}`, rivetGeo, matBrassSpin);
        rivB.position.set(rx, ry, -0.072 * S);
        rivB.rotation.y = Math.PI;
        gearPivot.add(rivF, rivB);
    }
    rivetGeo.dispose();

    // 4. Rear Coaxial Chain Windlass Drum (rotor_pivot, Z-axis continuous rotary)
    const drumPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const drumGeo = makeLatheProfile([
        [0, -0.15 * S], [L.rDrum * 1.32, -0.15 * S], [L.rDrum * 1.32, -0.115 * S],
        [L.rDrum, -0.115 * S], [L.rDrum, 0.115 * S],
        [L.rDrum * 1.32, 0.115 * S], [L.rDrum * 1.32, 0.15 * S], [0, 0.15 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    drumPivot.add(markNamedPart(makeMesh('portcullis_windlass_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rDrum + 0.022 * S, 0.022 * S, 8, 18);
    for (let c = 0; c < 4; c++) {
        const coil = makeMesh(`portcullis_chain_coil_${c + 1}`, coilGeo, matGear);
        coil.position.set(0, 0, (-0.075 + c * 0.05) * S);
        drumPivot.add(coil);
    }
    coilGeo.dispose();

    // Hanging Portcullis Chain Links descending from Windlass into Floor Chute
    const linkGeo = new THREE.TorusGeometry(0.036 * S, 0.013 * S, 6, 12);
    for (let k = 0; k < 7; k++) {
        const link = makeMesh(`portcullis_drop_chain_${k + 1}`, linkGeo, matFrame);
        link.position.set(0, L.axleY - L.rDrum - 0.04 * S - k * 0.068 * S, L.drumZ);
        link.rotation.y = (k % 2) * (Math.PI * 0.5);
        animGroup.add(link);
    }
    linkGeo.dispose();

    // 5. Tension Gauge Dial on Right Stanchion (+Z face, circular clipCircle decal)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.92, 0.056 * S], [0, 0.056 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('portcullis_tension_gauge', gaugeBodyGeo, matBrassStatic));
    gaugeBody.position.set(-L.frameHalfX, L.axleY - 0.26 * S, 0.22 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDial = makeCanvasDecal('mat_port_tension_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 8; t++) {
            const a = -Math.PI * 0.8 + (t / 7) * Math.PI * 1.6;
            ctx2d.strokeStyle = t >= 6 ? '#FF4D4D' : '#E2C285';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#F0D594';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TONS', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('portcullis_gauge_face', gaugeBody, matDial, [L.rGauge * 1.70, L.rGauge * 1.70], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Asymmetric Hero Focal Accent: Caged Watch-Lantern on Top-Left Stanchion
    const lanternArm = makeTaperedTube([
        [L.frameHalfX, L.axleY + 0.13 * S, -0.06 * S],
        [L.frameHalfX + 0.08 * S, L.axleY + 0.30 * S, -0.06 * S],
        [L.frameHalfX + 0.16 * S, L.axleY + 0.34 * S, 0.06 * S]
    ], [0.024 * S, 0.020 * S, 0.018 * S], 10, 8);
    animGroup.add(makeMesh('portcullis_lantern_arm', lanternArm, matFrame));

    const lPosX = L.frameHalfX + 0.16 * S;
    const lPosY = L.axleY + 0.23 * S;
    const lPosZ = 0.06 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.068 * S, 0.048 * S], [0.028 * S, 0.082 * S], [0, 0.082 * S]
    ], 8);
    const lanternCap = makeMesh('portcullis_lantern_cap', lanternCapGeo, matBrassStatic);
    lanternCap.position.set(lPosX, lPosY + 0.062 * S, lPosZ);
    const lanternBase = makeMesh('portcullis_lantern_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.028 * S], [0, 0.028 * S]], 8), matBrassStatic);
    lanternBase.position.set(lPosX, lPosY - 0.088 * S, lPosZ);
    const lanternCore = markNamedPart(makeMesh('portcullis_lantern_core', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false));
    lanternCore.position.set(lPosX, lPosY, lPosZ);
    const lanternGlass = makeMesh('portcullis_lantern_glass', makeLatheProfile([[0, -0.062 * S], [0.062 * S, -0.062 * S], [0.068 * S, 0], [0.062 * S, 0.062 * S], [0, 0.062 * S]], 10), matGlass, false);
    lanternGlass.position.set(lPosX, lPosY, lPosZ);
    animGroup.add(lanternCap, lanternBase, lanternCore, lanternGlass);
    lanternCapGeo.dispose();

    // 7. Structure Knob: Ratchet Pawl Mechanism + Side Spoked Handwheel
    if (L.hasRatchetPawl) {
        const pawlBracket = makeMesh('portcullis_pawl_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.14 * S, 0.016 * S, 2, smooth)), matFrame);
        pawlBracket.position.set(-L.frameHalfX, L.axleY + 0.24 * S, L.gearZ - 0.02 * S);
        const pawlPts = [[-0.04 * S, -0.035 * S], [0.30 * S, -0.025 * S], [0.34 * S, -0.075 * S], [0.24 * S, 0.04 * S], [-0.04 * S, 0.04 * S]];
        const pawlArm = markNamedPart(makeMesh('portcullis_ratchet_pawl', bakeConvexEdgeHighlight(makeBeveledExtrude(pawlPts, 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 })), matBrassStatic));
        pawlArm.position.set(-L.frameHalfX + 0.02 * S, L.axleY + 0.29 * S, L.gearZ);
        pawlArm.rotation.z = 0.36;
        animGroup.add(pawlBracket, pawlArm);

        const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_hand_pivot', animGroup, [L.frameHalfX + 0.22 * S, L.axleY, 0], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const hwRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.024 * S, 8, 18);
        hwRimGeo.rotateY(Math.PI * 0.5);
        wheelPivot.add(markNamedPart(makeMesh('portcullis_handwheel_rim', hwRimGeo, matBrassX)));
        hwRimGeo.dispose();

        const hwSpokeGeo = makeRoundedBox(0.028 * S, L.rHandwheel * 1.92, 0.028 * S, 0.006 * S, 1, smooth);
        const hwSp1 = makeMesh('portcullis_handwheel_spoke_1', hwSpokeGeo, matFrame);
        const hwSp2 = makeMesh('portcullis_handwheel_spoke_2', hwSpokeGeo, matFrame);
        hwSp2.rotation.x = Math.PI * 0.5;
        wheelPivot.add(hwSp1, hwSp2);
        hwSpokeGeo.dispose();

        const hwHubGeo = makeLatheProfile([[0, -0.05 * S], [0.052 * S, -0.05 * S], [0.052 * S, 0.05 * S], [0, 0.05 * S]], 10);
        hwHubGeo.rotateZ(-Math.PI * 0.5);
        wheelPivot.add(makeMesh('portcullis_handwheel_hub', hwHubGeo, matWood));
        hwHubGeo.dispose();
    }

    // 8. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.frameHalfX + 0.19 * S), L.axleY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.frameHalfX + 0.19 * S, L.axleY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthBase, plinthCap], { name: 'col_portcullis_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearPivot, drumPivot, frontBeam, rearBeam], { name: 'col_portcullis_gear_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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