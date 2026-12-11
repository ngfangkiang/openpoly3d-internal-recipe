// Asset: scrap_metal_baler | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'scrap_metal_baler',
    name: 'Scrap Metal Baler',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_press', 'pipe_ports'],
    sceneTags: ['baler', 'scrap', 'hydraulic', 'press', 'factory', 'machinery', 'recycling', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'industrial_blue', 'salvage_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chamberWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasEjectionChute: { type: 'boolean', group: 'structure', default: true },
        hasSafetyGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Baler',
            values: { colorway: 'hazard_yellow', accentColor: '', chamberWidth: 1.0, hasEjectionChute: true, hasSafetyGantry: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Yard Press',
            values: { colorway: 'industrial_blue', accentColor: '', chamberWidth: 0.85, hasEjectionChute: false, hasSafetyGantry: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Mill Crusher',
            values: { colorway: 'salvage_rust', accentColor: '', chamberWidth: 1.25, hasEjectionChute: true, hasSafetyGantry: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', chamberWidth: 1.05, hasEjectionChute: true, hasSafetyGantry: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Blue Gantry Unit',
            values: { colorway: 'industrial_blue', accentColor: '#FF9E2C', chamberWidth: 1.1, hasEjectionChute: false, hasSafetyGantry: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hydraulic_press_station', 'overhead_gantry_crane', 'scrap_conveyor_belt', 'industrial_metal_shredder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_blue', 'salvage_rust'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chamberWidth = clamp(options.chamberWidth, 0.85, 1.25, 1.0);
    const hasEjectionChute = options.hasEjectionChute !== undefined ? Boolean(options.hasEjectionChute) : true;
    const hasSafetyGantry = options.hasSafetyGantry !== undefined ? Boolean(options.hasSafetyGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, chamberWidth, hasEjectionChute, hasSafetyGantry, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_yellow: { body: '#D99B26', trim: '#2E343E', iron: '#3A414A', chrome: '#C4D0DC', gear: '#D4A24C', scrap: '#6B7480', base: '#262B33', glow: '#FF9E2C' },
        industrial_blue: { body: '#2F659E', trim: '#28303B', iron: '#3A434F', chrome: '#CAD6E2', gear: '#C8B27A', scrap: '#737B84', base: '#232830', glow: '#00E5FF' },
        salvage_rust: { body: '#A84B32', trim: '#322B29', iron: '#433D3B', chrome: '#B8C2CC', gear: '#C79646', scrap: '#6D6864', base: '#292625', glow: '#FF5E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cW = 1.05 * chamberWidth * S;
    const cH = 0.86 * S;
    const cD = 0.96 * S;
    const baseH = 0.16 * S;
    const chamberX = 0.24 * S;
    const chamberZ = 0.08 * S;
    const ramLen = 0.86 * S;
    const ramY = baseH + cH * 0.46;
    const hpuW = 0.72 * S;
    const hpuH = 0.66 * S;
    const hpuD = 0.54 * S;
    const hpuX = -0.44 * S;
    const hpuZ = -0.34 * S;

    const L = strictLayout({
        S,
        chamberWidth,
        baseW: cW + ramLen + 0.34 * S,
        baseH,
        baseD: cD + 0.54 * S,
        baseX: -0.06 * S,
        baseZ: -0.02 * S,
        cW,
        cH,
        cD,
        chamberX,
        chamberY: baseH + cH * 0.5,
        chamberZ,
        hopperTopY: baseH + cH,
        hopperRearZ: chamberZ - cD * 0.46,
        ramLen,
        ramX: chamberX - cW * 0.5 - ramLen * 0.52,
        ramY,
        rRam: 0.18 * S,
        rPiston: 0.085 * S,
        hpuW,
        hpuH,
        hpuD,
        hpuX,
        hpuY: baseH + hpuH * 0.5,
        hpuZ,
        rGear: 0.22 * S,
        rFan: 0.16 * S,
        rGauge: 0.095 * S,
        rRoller: 0.042 * S,
        rBeacon: 0.062 * S,
        chuteLen: 0.66 * S,
        gantryTopY: baseH + cH + 0.76 * S
    });

    const matBody = makeMat('mat_baler_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.64,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_baler_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.55
    });
    const matIron = makeMat('mat_baler_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matChrome = makeMat('mat_baler_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_baler_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFan = makeMat('mat_baler_fan', 'metal_hardware', {
        color: pal.chrome, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matScrap = makeMat('mat_baler_scrap', 'metal_hardware', {
        color: pal.scrap, roughness: 0.62, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matBase = makeMat('mat_baler_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHose = makeMat('mat_baler_hose', 'secondary_trim', {
        color: '#1E2228', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matStopRed = makeMat('mat_baler_estop', 'cloth_accent', {
        color: '#D62B38', roughness: 0.34, metalness: 0.08
    });
    const matBeacon = makeMat('mat_baler_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_baler_body) matByName.mat_baler_body.color.set(p.body);
        if (matByName.mat_baler_trim) matByName.mat_baler_trim.color.set(p.trim);
        if (matByName.mat_baler_iron) matByName.mat_baler_iron.color.set(p.iron);
        if (matByName.mat_baler_chrome) matByName.mat_baler_chrome.color.set(p.chrome);
        if (matByName.mat_baler_gear) matByName.mat_baler_gear.color.set(p.gear);
        if (matByName.mat_baler_scrap) matByName.mat_baler_scrap.color.set(p.scrap);
        if (matByName.mat_baler_base) matByName.mat_baler_base.color.set(p.base);
        if (matByName.mat_baler_beacon) {
            matByName.mat_baler_beacon.color.set(g);
            setDayEmissive(matByName.mat_baler_beacon, g, 0.32);
            setNightEmissive(matByName.mat_baler_beacon, g, 1.65);
        }
    });

    // ---- 1. Heavy Concrete & Steel Skid Base ----
    const baseGroup = makeGroup('baler_base_group');
    animGroup.add(baseGroup);

    const skidBase = markNamedPart(makeMesh('baler_skid_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matBase));
    skidBase.position.set(L.baseX, L.baseH * 0.5, L.baseZ);
    baseGroup.add(skidBase);

    const subFrame = makeMesh('baler_steel_subframe', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.055 * S, L.baseD - 0.14 * S, 0.014 * S, 2, 2.5)), matTrim);
    subFrame.position.set(L.baseX, L.baseH + 0.022 * S, L.baseZ);
    baseGroup.add(subFrame);

    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`baler_anchor_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(L.baseX + sx * (L.baseW * 0.44), L.baseH + 0.016 * S, L.baseZ + sz * (L.baseD * 0.43));
            baseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // ---- 2. Main Compression Chamber & Recessed Hopper Bay ----
    const chamberGroup = makeGroup('baler_chamber_group');
    animGroup.add(chamberGroup);

    const chamberBody = markNamedPart(makeMesh(
        'baler_compression_chamber',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.cW, L.cH, L.cD, 0.11 * S, 0.34 * S, 0.028 * S, { face: '+y' })),
        matBody
    ));
    chamberBody.position.set(L.chamberX, L.chamberY, L.chamberZ);
    chamberGroup.add(chamberBody);

    // Structural vertical reinforcement ribs on front (+Z) and back (-Z)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.cH * 0.86, 0.068 * S, 0.012 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        for (let i = -1; i <= 1; i++) {
            const rib = makeMesh(`baler_chamber_rib_${sz > 0 ? 'f' : 'b'}_${i + 2}`, ribGeo, matIron);
            rib.position.set(L.chamberX + i * (L.cW * 0.34), L.chamberY, L.chamberZ + sz * (L.cD * 0.5 + 0.022 * S));
            chamberGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Front lower discharge gate frame + recessed ejection bay on +X face
    const gateFrame = markNamedPart(makeMesh(
        'baler_ejection_gate',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.09 * S, L.cH * 0.56, L.cD * 0.62, 0.065 * S, 0.055 * S, 0.014 * S, { face: '+x' })),
        matTrim
    ));
    gateFrame.position.set(L.chamberX + L.cW * 0.5 + 0.028 * S, L.baseH + L.cH * 0.34, L.chamberZ);
    chamberGroup.add(gateFrame);

    // Compressed scrap metal bale sitting inside the open top hopper bay
    const baleInHopper = markNamedPart(makeMesh(
        'baler_scrap_bale_inside',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 0.62, 0.26 * S, L.cD * 0.60, 0.024 * S, 2, 2.3)),
        matScrap
    ));
    baleInHopper.position.set(L.chamberX + 0.03 * S, L.hopperTopY - 0.18 * S, L.chamberZ);
    chamberGroup.add(baleInHopper);

    // Crushed scrap plate & pipe chunks embedded on top of the hopper bale for top-down silhouette
    const scrapChunk1 = makeMesh('baler_scrap_chunk_1', makeRoundedBox(0.24 * S, 0.065 * S, 0.16 * S, 0.010 * S, 1, 2.4), matIron);
    scrapChunk1.position.set(L.chamberX - 0.12 * S, L.hopperTopY - 0.045 * S, L.chamberZ + 0.08 * S);
    scrapChunk1.rotation.set(0.14, 0.38, -0.18);
    const scrapChunk2 = makeMesh('baler_scrap_chunk_2', makeRoundedBox(0.20 * S, 0.055 * S, 0.22 * S, 0.010 * S, 1, 2.4), matChrome);
    scrapChunk2.position.set(L.chamberX + 0.15 * S, L.hopperTopY - 0.04 * S, L.chamberZ - 0.07 * S);
    scrapChunk2.rotation.set(-0.22, -0.45, 0.12);
    const scrapBandGeo = makeRoundedBox(0.032 * S, 0.275 * S, L.cD * 0.615, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const band = makeMesh(`baler_bale_strap_${sx > 0 ? 'r' : 'l'}`, scrapBandGeo, matTrim);
        band.position.set(L.chamberX + 0.03 * S + sx * (L.cW * 0.16), L.hopperTopY - 0.18 * S, L.chamberZ);
        chamberGroup.add(band);
    }
    scrapBandGeo.dispose();
    chamberGroup.add(scrapChunk1, scrapChunk2);

    // Front hazard stripe plate decal
    const matHazard = makeCanvasDecal('mat_baler_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = w * 0.14;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.22, h * 0.22, w * 0.56, h * 0.56);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('250T PRESS', w * 0.5, h * 0.52, w * 0.50);
    }, { width: 512, height: 128 });

    const frontApron = makeMesh('baler_front_apron', makeRoundedBox(L.cW * 0.62, 0.17 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTrim);
    frontApron.position.set(L.chamberX, L.baseH + 0.16 * S, L.chamberZ + L.cD * 0.5 + 0.046 * S);
    chamberGroup.add(frontApron);
    mountSurfaceDecal('baler_hazard_stencil', frontApron, matHazard, [L.cW * 0.56, 0.135 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 3. Hinged Hydraulic Compression Lid + Telescoping Actuator ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.chamberX, L.hopperTopY, L.hopperRearZ], {
        role: 'hopper_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', { rot: [-0.46, 0, 0] });

    const lidSlab = markNamedPart(makeMesh(
        'baler_compression_lid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 0.96, 0.095 * S, L.cD * 0.90, 0.022 * S, 2, 2.5)),
        matBody
    ));
    lidSlab.position.set(0, 0.048 * S, L.cD * 0.45);
    lidOffset.add(lidSlab);

    // Top structural ribs on lid (for top-down and back-3/4 visual richness)
    const lidRibGeo = makeRoundedBox(0.068 * S, 0.055 * S, L.cD * 0.80, 0.010 * S, 1, 2.5);
    for (const sx of [-0.32, 0, 0.32]) {
        const lRib = makeMesh(`baler_lid_rib_${sx < 0 ? 'l' : sx > 0 ? 'r' : 'c'}`, lidRibGeo, matIron);
        lRib.position.set(sx * L.cW, 0.108 * S, L.cD * 0.45);
        lidOffset.add(lRib);
    }
    lidRibGeo.dispose();

    // Twin hinge knuckles on the rear edge
    const hingeGeo = makeLatheProfile([[0, -0.07 * S], [0.052 * S, -0.07 * S], [0.052 * S, 0.07 * S], [0, 0.07 * S]], 10);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const knuckle = makeMesh(`baler_lid_hinge_${sx > 0 ? 'r' : 'l'}`, hingeGeo, matChrome);
        knuckle.position.set(L.chamberX + sx * (L.cW * 0.34), L.hopperTopY, L.hopperRearZ);
        animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    // Side lug on chamber + side bracket on lid bridged by a real telescoping piston
    const sideLug = makeMesh('baler_lid_cyl_lug', makeRoundedBox(0.09 * S, 0.10 * S, 0.10 * S, 0.014 * S, 1, 2.5), matIron);
    sideLug.position.set(L.chamberX + L.cW * 0.5 + 0.03 * S, L.chamberY + 0.06 * S, L.hopperRearZ + 0.24 * S);
    animGroup.add(sideLug);

    const lidArmLug = makeMesh('baler_lid_arm_lug', makeRoundedBox(0.09 * S, 0.08 * S, 0.12 * S, 0.012 * S, 1, 2.5), matIron);
    lidArmLug.position.set(L.cW * 0.5 + 0.03 * S, 0.05 * S, 0.34 * S);
    lidOffset.add(lidArmLug);

    buildTelescopingPiston(
        'lid_actuator',
        animGroup,
        [L.chamberX + L.cW * 0.5 + 0.055 * S, L.chamberY + 0.06 * S, L.hopperRearZ + 0.24 * S],
        lidOffset,
        [L.cW * 0.5 + 0.055 * S, 0.05 * S, 0.34 * S],
        [0.046 * S, 0.026 * S],
        { cylinder: matIron, rod: matChrome },
        { maxStrokeRatio: 1.9, embed: 0.018 * S }
    );

    // ---- 4. Horizontal Main Hydraulic Ram & Prismatic Plunger ----
    const ramGroup = makeGroup('baler_ram_group');
    animGroup.add(ramGroup);

    const ramBarrelGeo = makeLatheProfile([
        [0, -L.ramLen * 0.5],
        [L.rRam * 1.18, -L.ramLen * 0.5],
        [L.rRam * 1.18, -L.ramLen * 0.42],
        [L.rRam, -L.ramLen * 0.40],
        [L.rRam, L.ramLen * 0.38],
        [L.rRam * 1.22, L.ramLen * 0.40],
        [L.rRam * 1.22, L.ramLen * 0.5],
        [0, L.ramLen * 0.5]
    ], 16);
    ramBarrelGeo.rotateZ(-Math.PI * 0.5);
    const ramBarrel = markNamedPart(makeMesh('baler_main_ram_cylinder', ramBarrelGeo, matIron));
    ramBarrel.position.set(L.ramX - 0.10 * S, L.ramY, L.chamberZ);
    ramGroup.add(ramBarrel);
    ramBarrelGeo.dispose();

    // Support cradle pedestal under the heavy ram barrel
    const ramStand = makeMesh('baler_ram_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.ramY - L.baseH - L.rRam * 0.55, 0.40 * S, 0.018 * S, 2, 2.5)), matTrim);
    ramStand.position.set(L.ramX - 0.24 * S, L.baseH + (L.ramY - L.baseH - L.rRam * 0.55) * 0.5, L.chamberZ);
    ramGroup.add(ramStand);

    // 4 heavy external tie rods running along the hydraulic cylinder
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `baler_ram_tierod_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`,
                [L.ramX - 0.10 * S - L.ramLen * 0.45, L.ramY + sy * (L.rRam * 1.04), L.chamberZ + sz * (L.rRam * 1.04)],
                [L.ramX - 0.10 * S + L.ramLen * 0.45, L.ramY + sy * (L.rRam * 1.04), L.chamberZ + sz * (L.rRam * 1.04)],
                0.016 * S,
                matChrome,
                { embed: 0.02 * S, radialSeg: 8, parent: ramGroup }
            );
        }
    }

    // Prismatic sliding hydraulic ram piston rod entering the chamber
    const ramPivot = markNamedPart(mountPivotAtLocal('ram_pivot', animGroup, [L.ramX + L.ramLen * 0.34, L.ramY, L.chamberZ], {
        role: 'hydraulic_ram',
        kind: 'prismatic_slide',
        axes: ['x'],
        limitsMeters: { x: [0, 0.34 * S] },
        slideAxis: [1, 0, 0]
    }));
    const ramOffset = makeOffsetGroup(ramPivot, 'ram_offset', { rot: [0, 0, 0], pos: [0.04 * S, 0, 0] });
    const pistonGeo = makeLatheProfile([
        [0, -0.18 * S],
        [L.rPiston, -0.18 * S],
        [L.rPiston, 0.22 * S],
        [L.rPiston * 1.35, 0.22 * S],
        [L.rPiston * 1.35, 0.28 * S],
        [0, 0.28 * S]
    ], 14);
    pistonGeo.rotateZ(-Math.PI * 0.5);
    ramOffset.add(markNamedPart(makeMesh('baler_ram_plunger', pistonGeo, matChrome)));
    pistonGeo.dispose();

    // ---- 5. Rear Hydraulic Power Unit (HPU), Rotary Gear Drive & Cooling Fan ----
    const hpuBody = markNamedPart(makeMesh('baler_hydraulic_power_unit', bakeConvexEdgeHighlight(makeRoundedBox(L.hpuW, L.hpuH, L.hpuD, 0.032 * S, 2, 2.55)), matTrim));
    hpuBody.position.set(L.hpuX, L.hpuY, L.hpuZ);
    animGroup.add(hpuBody);

    // Rear radiator cooling fins on -Z back face (back-3/4 detail)
    const finGeo = makeRoundedBox(L.hpuW * 0.72, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`baler_hpu_radiator_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(L.hpuX, L.baseH + 0.14 * S + f * 0.095 * S, L.hpuZ - L.hpuD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Primary rotary pump drive gear (Z-axis, aoAxis: 'radial_z', centered at local [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.hpuX - L.hpuW * 0.22, L.hpuY + 0.04 * S, L.hpuZ - L.hpuD * 0.5 - 0.095 * S], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('baler_pump_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.065 * S], [0.075 * S, -0.065 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('baler_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Top HPU cooling fan shroud + Y-axis spinning rotor (aoAxis: 'radial_y')
    const fanShroudGeo = makeLatheProfile([
        [L.rFan * 0.92, 0],
        [L.rFan * 1.18, 0],
        [L.rFan * 1.18, 0.09 * S],
        [L.rFan * 1.02, 0.09 * S],
        [L.rFan * 1.02, 0.02 * S],
        [L.rFan * 0.92, 0.02 * S]
    ], 16);
    const fanShroud = makeMesh('baler_fan_shroud', fanShroudGeo, matIron);
    fanShroud.position.set(L.hpuX + 0.10 * S, L.baseH + L.hpuH - 0.01 * S, L.hpuZ);
    animGroup.add(fanShroud);
    fanShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.hpuX + 0.10 * S, L.baseH + L.hpuH + 0.036 * S, L.hpuZ], {
        role: 'cooling_fan',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.026 * S], [0.048 * S, -0.026 * S], [0.048 * S, 0.026 * S], [0, 0.026 * S]], 10);
    rotorPivot.add(makeMesh('baler_fan_hub', fanHubGeo, matIron));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rFan * 0.86, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5;
        const blade = makeMesh(`baler_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.position.set(Math.cos(ang) * L.rFan * 0.45, 0, Math.sin(ang) * L.rFan * 0.45);
        blade.rotation.set(0.28, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // Hydraulic hoses connecting HPU to the main ram cylinder
    const hose1Geo = makeTaperedTube([
        [L.hpuX - 0.08 * S, L.baseH + L.hpuH - 0.02 * S, L.hpuZ + 0.12 * S],
        [L.hpuX - 0.22 * S, L.baseH + L.hpuH + 0.16 * S, L.hpuZ + 0.24 * S],
        [L.ramX - 0.18 * S, L.ramY + L.rRam * 1.15, L.chamberZ - 0.08 * S],
        [L.ramX - 0.24 * S, L.ramY + L.rRam * 0.72, L.chamberZ]
    ], 0.024 * S, 14, 8);
    const hose2Geo = makeTaperedTube([
        [L.hpuX + 0.02 * S, L.baseH + L.hpuH - 0.02 * S, L.hpuZ + 0.16 * S],
        [L.hpuX - 0.08 * S, L.baseH + L.hpuH + 0.12 * S, L.chamberZ - 0.04 * S],
        [L.ramX + 0.08 * S, L.ramY + L.rRam * 1.10, L.chamberZ - 0.04 * S],
        [L.ramX + 0.04 * S, L.ramY + L.rRam * 0.72, L.chamberZ]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('baler_hydraulic_hose_a', hose1Geo, matHose), makeMesh('baler_hydraulic_hose_b', hose2Geo, matHose));
    hose1Geo.dispose();
    hose2Geo.dispose();

    // Standard flanged hydraulic pipe ports on the rear HPU (-Z)
    const flangeGeo = makeLatheProfile([[0.055 * S, 0], [0.105 * S, 0], [0.105 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.12 * S], [0.055 * S, 0.12 * S]], 12);
    flangeGeo.rotateX(-Math.PI * 0.5);
    const portA = makeMesh('baler_pipe_port_a', flangeGeo, matIron);
    portA.position.set(L.hpuX + 0.18 * S, L.baseH + 0.24 * S, L.hpuZ - L.hpuD * 0.5);
    const portB = makeMesh('baler_pipe_port_b', flangeGeo, matIron);
    portB.position.set(L.hpuX + 0.18 * S, L.baseH + 0.46 * S, L.hpuZ - L.hpuD * 0.5);
    animGroup.add(portA, portB);
    flangeGeo.dispose();

    // ---- 6. Asymmetric Front-Left Operator Control Console & Circular Pressure Gauge ----
    const consoleX = L.ramX - 0.02 * S;
    const consoleZ = L.chamberZ + L.cD * 0.5 + 0.04 * S;
    const consoleH = 0.68 * S;
    const consoleBody = markNamedPart(makeMesh('baler_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, consoleH, 0.26 * S, 0.024 * S, 2, 2.5)), matTrim));
    consoleBody.position.set(consoleX, L.baseH + consoleH * 0.5, consoleZ);
    animGroup.add(consoleBody);

    // Telemetry monitor screen decal on console front
    const matScreen = makeCanvasDecal('mat_baler_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PSI: 3420', 26, 66, w - 52);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(26, 94, w * 0.68, 28);
        ctx2d.fillStyle = '#2A3544';
        ctx2d.fillRect(26 + w * 0.68, 94, w * 0.18, 28);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('BALE #048', 26, 168, w - 52);
        ctx2d.fillText('CYCLE: AUTO', 26, 208, w - 52);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('baler_console_screen', consoleBody, matScreen, [0.26 * S, 0.22 * S], {
        face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Chunky E-Stop mushroom button + hydraulic lever on console top
    const estopBase = makeMesh('baler_estop_base', makeRoundedBox(0.08 * S, 0.03 * S, 0.08 * S, 0.008 * S, 1, 2.5), matBody);
    estopBase.position.set(consoleX - 0.08 * S, L.baseH + consoleH + 0.014 * S, consoleZ + 0.04 * S);
    const estopCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.025 * S], [0.036 * S, 0.028 * S], [0.036 * S, 0.052 * S], [0, 0.058 * S]], 12);
    const estopCap = makeMesh('baler_estop_button', estopCapGeo, matStopRed);
    estopCap.position.set(consoleX - 0.08 * S, L.baseH + consoleH + 0.026 * S, consoleZ + 0.04 * S);
    animGroup.add(estopBase, estopCap);
    estopCapGeo.dispose();

    const leverStem = makeStrutBetween(
        'baler_control_lever_stem',
        [consoleX + 0.08 * S, L.baseH + consoleH, consoleZ],
        [consoleX + 0.08 * S, L.baseH + consoleH + 0.15 * S, consoleZ + 0.05 * S],
        0.014 * S,
        matChrome,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const leverKnob = makeMesh('baler_control_lever_knob', new THREE.SphereGeometry(0.030 * S, 10, 8), matStopRed);
    leverKnob.position.set(consoleX + 0.08 * S, L.baseH + consoleH + 0.16 * S, consoleZ + 0.054 * S);
    animGroup.add(leverKnob);

    // Circular Pressure Gauge mounted beside the console on a stub pipe
    const gaugeStem = makeStrutBetween(
        'baler_gauge_stem',
        [L.chamberX - L.cW * 0.5, L.baseH + L.cH * 0.72, L.chamberZ + L.cD * 0.34],
        [L.chamberX - L.cW * 0.5 - 0.14 * S, L.baseH + L.cH * 0.78, L.chamberZ + L.cD * 0.34],
        0.018 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.032 * S],
        [L.rGauge, -0.032 * S],
        [L.rGauge * 1.06, -0.015 * S],
        [L.rGauge * 1.06, 0.032 * S],
        [L.rGauge * 0.94, 0.032 * S],
        [0, 0.032 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('baler_pressure_gauge_housing', gaugeBodyGeo, matChrome));
    gaugeBody.position.set(L.chamberX - L.cW * 0.5 - 0.14 * S, L.baseH + L.cH * 0.84, L.chamberZ + L.cD * 0.34);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_baler_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#222832';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D62B38';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.20);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('baler_gauge_face', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 7. Optional +X Roller Ejection Chute & Discharged Scrap Bale ----
    const chuteGroup = makeGroup('baler_ejection_chute_group');
    if (hasEjectionChute) {
        animGroup.add(chuteGroup);
        const chuteX = L.chamberX + L.cW * 0.5 + L.chuteLen * 0.5 + 0.02 * S;
        const chuteY = L.baseH + 0.18 * S;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteLen, 0.095 * S, 0.055 * S, 0.010 * S, 1, 2.5));
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`baler_chute_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matBody);
            rail.position.set(chuteX, chuteY, L.chamberZ + sz * (L.cD * 0.30));
            chuteGroup.add(rail);

            const leg = makeMesh(`baler_chute_leg_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.068 * S, chuteY - 0.02 * S, 0.068 * S, 0.010 * S, 1, 2.5), matIron);
            leg.position.set(chuteX + L.chuteLen * 0.38, (chuteY - 0.02 * S) * 0.5, L.chamberZ + sz * (L.cD * 0.30));
            chuteGroup.add(leg);
        }
        railGeo.dispose();

        const rollerGeo = makeLatheProfile([[0, -L.cD * 0.27], [L.rRoller, -L.cD * 0.27], [L.rRoller, L.cD * 0.27], [0, L.cD * 0.27]], 10);
        rollerGeo.rotateX(Math.PI * 0.5);
        for (let r = 0; r < 4; r++) {
            const roller = makeMesh(`baler_chute_roller_${r + 1}`, rollerGeo, matChrome);
            roller.position.set(L.chamberX + L.cW * 0.5 + 0.12 * S + r * 0.16 * S, chuteY + 0.01 * S, L.chamberZ);
            chuteGroup.add(roller);
        }
        rollerGeo.dispose();

        // Freshly ejected compressed scrap metal cube resting on the chute rollers
        const outBale = markNamedPart(makeMesh('baler_ejected_bale', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.30 * S, 0.36 * S, 0.022 * S, 2, 2.3)), matScrap));
        outBale.position.set(chuteX + 0.06 * S, chuteY + L.rRoller + 0.145 * S, L.chamberZ);
        chuteGroup.add(outBale);

        const outStrapGeo = makeRoundedBox(0.026 * S, 0.312 * S, 0.372 * S, 0.004 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            const oStrap = makeMesh(`baler_ejected_strap_${sx > 0 ? 'r' : 'l'}`, outStrapGeo, matTrim);
            oStrap.position.set(chuteX + 0.06 * S + sx * 0.095 * S, chuteY + L.rRoller + 0.145 * S, L.chamberZ);
            chuteGroup.add(oStrap);
        }
        outStrapGeo.dispose();
    }

    // ---- 8. Optional Overhead Safety Gantry & Dual Warning Strobe Beacons ----
    const gantryGroup = makeGroup('baler_safety_gantry_group');
    if (hasSafetyGantry) {
        animGroup.add(gantryGroup);
        const postX = L.chamberX - L.cW * 0.44;
        const postRightX = L.chamberX + L.cW * 0.44;
        const gantryZ = L.chamberZ + L.cD * 0.42;

        makeStrutBetween('baler_gantry_post_l', [postX, L.hopperTopY - 0.03 * S, gantryZ], [postX, L.gantryTopY, gantryZ], 0.036 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: gantryGroup });
        makeStrutBetween('baler_gantry_post_r', [postRightX, L.hopperTopY - 0.03 * S, gantryZ], [postRightX, L.gantryTopY, gantryZ], 0.036 * S, matIron, { embed: 0.02 * S, radialSeg: 10, parent: gantryGroup });

        const crossBeam = markNamedPart(makeMesh('baler_gantry_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.cW * 0.96, 0.095 * S, 0.095 * S, 0.016 * S, 2, 2.5)), matBody));
        crossBeam.position.set(L.chamberX, L.gantryTopY, gantryZ);
        gantryGroup.add(crossBeam);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.034 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 10);
        const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 12, 8);
        for (const sx of [-1, 1]) {
            const bx = L.chamberX + sx * (L.cW * 0.34);
            const bBase = makeMesh(`baler_beacon_base_${sx > 0 ? 'r' : 'l'}`, beaconBaseGeo, matTrim);
            bBase.position.set(bx, L.gantryTopY + 0.045 * S, gantryZ);
            const bDome = makeMesh(`baler_beacon_dome_${sx > 0 ? 'r' : 'l'}`, beaconDomeGeo, matBeacon, false);
            bDome.position.set(bx, L.gantryTopY + 0.108 * S, gantryZ);
            gantryGroup.add(bBase, bDome);
        }
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();
    } else {
        // Compact single warning beacon mounted on the HPU when safety gantry is disabled
        const bBase = makeMesh('baler_hpu_beacon_base', makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.034 * S], [0.048 * S, 0.050 * S], [0, 0.050 * S]], 10), matTrim);
        bBase.position.set(L.hpuX - 0.22 * S, L.baseH + L.hpuH, L.hpuZ);
        const bDome = makeMesh('baler_hpu_beacon_dome', new THREE.SphereGeometry(L.rBeacon * 0.92, 12, 8), matBeacon, false);
        bDome.position.set(L.hpuX - 0.22 * S, L.baseH + L.hpuH + 0.062 * S, L.hpuZ);
        animGroup.add(bBase, bDome);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [L.hpuX + 0.18 * S, L.baseH + 0.24 * S, L.hpuZ - L.hpuD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hpuX + 0.18 * S, L.baseH + 0.46 * S, L.hpuZ - L.hpuD * 0.5 - 0.12 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('bale_output', animGroup, [
        hasEjectionChute ? L.chamberX + L.cW * 0.5 + L.chuteLen + 0.04 * S : L.chamberX + L.cW * 0.5 + 0.08 * S,
        L.baseH + 0.34 * S,
        L.chamberZ
    ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseGroup, chamberGroup, hpuBody, consoleBody], { name: 'col_baler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([ramGroup], { name: 'col_baler_ram', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hasEjectionChute) {
        addAutoCollider([chuteGroup], { name: 'col_baler_chute', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }
    if (hasSafetyGantry) {
        addAutoCollider([gantryGroup], { name: 'col_baler_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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