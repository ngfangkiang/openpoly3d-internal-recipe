// Asset: industrial_smelter_vat | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy foundry crucible vat with molten core, X-axis tilt drive gear, optional overhead mixer & exhaust stack.
// Rig: rotary_mechanism (gear_pivot + optional rotor_pivot) | Sockets: port_a, port_b, vfx_exhaust.

export const meta = {
    id: 'industrial_smelter_vat',
    name: 'Industrial Smelter Vat',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'smelter_furnace'],
    sceneTags: ['smelter', 'vat', 'foundry', 'molten', 'furnace', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_iron', options: ['foundry_iron', 'hazard_yellow', 'copper_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vatWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasOverheadMixer: { type: 'boolean', group: 'structure', default: true },
        hasExhaustStack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Iron Smelter',
            values: { colorway: 'foundry_iron', accentColor: '', vatWidth: 1.0, hasOverheadMixer: true, hasExhaustStack: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open Crucible',
            values: { colorway: 'hazard_yellow', accentColor: '', vatWidth: 0.85, hasOverheadMixer: false, hasExhaustStack: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Copper Forge Vat',
            values: { colorway: 'copper_forge', accentColor: '', vatWidth: 1.18, hasOverheadMixer: true, hasExhaustStack: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Foundry',
            values: { colorway: 'foundry_iron', accentColor: '#FF5500', vatWidth: 1.05, hasOverheadMixer: true, hasExhaustStack: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Plasma Vat',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', vatWidth: 0.95, hasOverheadMixer: false, hasExhaustStack: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['industrial_molten_ladle_crane', 'industrial_ingot_conveyor', 'industrial_slag_cart', 'industrial_boiler_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_iron', 'hazard_yellow', 'copper_forge'], 'foundry_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vatWidth = clamp(options.vatWidth, 0.85, 1.2, 1.0);
    const hasOverheadMixer = options.hasOverheadMixer !== undefined ? Boolean(options.hasOverheadMixer) : true;
    const hasExhaustStack = options.hasExhaustStack !== undefined ? Boolean(options.hasExhaustStack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vatWidth, hasOverheadMixer, hasExhaustStack, nightMode, scale: S });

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
        foundry_iron: { body: '#3A414A', trim: '#56606E', gear: '#D4A24C', concrete: '#5A606B', slag: '#2B2F36', glow: '#FF6B1A' },
        hazard_yellow: { body: '#C89228', trim: '#383E47', gear: '#B8C4D0', concrete: '#545A63', slag: '#282C33', glow: '#FF9E2C' },
        copper_forge: { body: '#7C4A34', trim: '#423936', gear: '#D99B52', concrete: '#5B5652', slag: '#2E2A28', glow: '#FF5A1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rVatBase = 0.64 * vatWidth * S;
    const L = strictLayout({
        S,
        vatWidth,
        baseW: (1.54 + 0.60 * vatWidth) * S,
        baseH: 0.20 * S,
        baseD: (1.28 + 0.56 * vatWidth) * S,
        rVat: rVatBase,
        vatBaseY: 0.34 * S,
        vatH: 1.08 * S,
        vatTopY: 1.42 * S,
        trunnionY: 0.92 * S,
        trunnionX: rVatBase + 0.24 * S,
        rGear: 0.34 * S,
        rPipe: 0.125 * S,
        rStack: 0.15 * S,
        stackH: 1.56 * S,
        gantryTopY: 1.98 * S,
        consoleX: rVatBase + 0.34 * S,
        consoleW: 0.36 * S,
        consoleH: 0.68 * S,
        consoleD: 0.42 * S,
        rGauge: 0.105 * S
    });

    const matConcrete = makeMat('mat_smelter_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matSlag = makeMat('mat_smelter_slag', 'stone_mineral', {
        color: pal.slag, roughness: 0.84, metalness: 0.08, microKind: 'stone'
    });
    const matBody = makeMat('mat_smelter_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_smelter_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matGear = makeMat('mat_smelter_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRotor = makeMat('mat_smelter_rotor', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_smelter_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF4D2A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.26, h * 0.5 + Math.sin(ang) * h * 0.26);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.36, h * 0.5 + Math.sin(ang) * h * 0.36);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5EDF5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_smelter_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A924';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 22, 0);
            ctx2d.lineTo(i * 44 - 10, h * 0.26);
            ctx2d.lineTo(i * 44 - 32, h * 0.26);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MOLTEN', w * 0.5, h * 0.54, w * 0.86);
        ctx2d.fillStyle = '#FF6B1A';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('1450 C', w * 0.5, h * 0.80, w * 0.84);
    }, { width: 256, height: 192, transparent: false, roughness: 0.42, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smelter_body) matByName.mat_smelter_body.color.set(p.body);
        if (matByName.mat_smelter_trim) matByName.mat_smelter_trim.color.set(p.trim);
        if (matByName.mat_smelter_gear) matByName.mat_smelter_gear.color.set(p.gear);
        if (matByName.mat_smelter_rotor) matByName.mat_smelter_rotor.color.set(p.gear);
        if (matByName.mat_smelter_concrete) matByName.mat_smelter_concrete.color.set(p.concrete);
        if (matByName.mat_smelter_molten) {
            matByName.mat_smelter_molten.color.set(g);
            setDayEmissive(matByName.mat_smelter_molten, g, 0.72);
            setNightEmissive(matByName.mat_smelter_molten, g, 1.65);
        }
        if (matByName.mat_smelter_gauge) {
            setDayEmissive(matByName.mat_smelter_gauge, g, 0.24);
            setNightEmissive(matByName.mat_smelter_gauge, g, 1.15);
        }
    });

    // 1. Concrete Foundry Plinth & Front Slag-Catch Basin
    const baseSlab = markNamedPart(makeMesh(
        'smelter_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.08 * S, 0.042 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`smelter_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matGear);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const troughW = 0.54 * S;
    const troughH = 0.14 * S;
    const troughD = 0.40 * S;
    const troughGeo = makeRecessedPanel(troughW, troughH, troughD, 0.055 * S, 0.07 * S, 0.014 * S, { upAxis: '+y' });
    const slagTrough = markNamedPart(makeMesh('smelter_slag_trough', troughGeo, matTrim));
    slagTrough.position.set(0, L.baseH + troughH * 0.5 - 0.015 * S, L.rVat * 0.86 + 0.12 * S);
    animGroup.add(slagTrough);
    troughGeo.dispose();

    // 2. Hero Crucible Vat Drum & Molten Core
    const vatSeg = lodSeg(24, 16);
    const vatProfile = [
        [0, 0],
        [L.rVat * 0.72, 0],
        [L.rVat * 0.90, L.vatH * 0.14],
        [L.rVat * 1.00, L.vatH * 0.44],
        [L.rVat * 0.96, L.vatH * 0.78],
        [L.rVat * 0.92, L.vatH * 0.86],
        [L.rVat * 1.04, L.vatH * 0.92],
        [L.rVat * 1.04, L.vatH],
        [L.rVat * 0.80, L.vatH],
        [L.rVat * 0.76, L.vatH * 0.76],
        [0, L.vatH * 0.76]
    ];
    const vatGeo = bakeConvexEdgeHighlight(makeLatheProfile(vatProfile, vatSeg));
    const vatMesh = markNamedPart(makeMesh('smelter_crucible_vat', vatGeo, matBody));
    vatMesh.position.set(0, L.vatBaseY, 0);
    animGroup.add(vatMesh);
    vatGeo.dispose();

    const cradleGeo = makeLatheProfile([
        [0, 0],
        [L.rVat * 0.66, 0],
        [L.rVat * 0.72, 0.16 * S],
        [0, 0.16 * S]
    ], lodSeg(18, 12));
    const cradleBase = makeMesh('smelter_under_cradle', cradleGeo, matTrim);
    cradleBase.position.set(0, L.baseH - 0.012 * S, 0);
    animGroup.add(cradleBase);
    cradleGeo.dispose();

    const moltenGeo = makeSmoothBlob(L.rVat * 0.77, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(10, 8), amp: 0.025, freq: 3.4, scaleX: 1, scaleY: 0.10, scaleZ: 1, seed: 42
    });
    const moltenPool = markNamedPart(makeMesh('smelter_molten_pool', moltenGeo, matMolten, false));
    moltenPool.position.set(0, L.vatTopY - 0.13 * S, 0);
    animGroup.add(moltenPool);
    moltenGeo.dispose();

    const slagCoords = [
        [0.24 * L.rVat, 0.18 * L.rVat, 0.13 * S, 11],
        [-0.30 * L.rVat, -0.14 * L.rVat, 0.11 * S, 23],
        [0.06 * L.rVat, -0.34 * L.rVat, 0.095 * S, 37]
    ];
    for (let i = 0; i < slagCoords.length; i++) {
        const [sx, sz, sr, sSeed] = slagCoords[i];
        const scGeo = makeSmoothBlob(sr, { wSeg: 10, hSeg: 7, amp: 0.22, freq: 2.8, scaleX: 1.2, scaleY: 0.36, scaleZ: 0.92, seed: sSeed });
        const scMesh = makeMesh(`smelter_slag_chunk_${i + 1}`, scGeo, matSlag);
        scMesh.position.set(sx, L.vatTopY - 0.10 * S, sz);
        animGroup.add(scMesh);
        scGeo.dispose();
    }

    // Reinforcing Compression Hoops & Rivets
    const hoopHeights = [L.vatBaseY + L.vatH * 0.34, L.vatBaseY + L.vatH * 0.68];
    const hoopRadii = [L.rVat * 1.015, L.rVat * 0.995];
    const rivetGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let hIdx = 0; hIdx < hoopHeights.length; hIdx++) {
        const rHoop = hoopRadii[hIdx];
        const hoopGeo = makeLatheProfile([
            [rHoop - 0.03 * S, -0.045 * S],
            [rHoop + 0.028 * S, -0.045 * S],
            [rHoop + 0.034 * S, 0],
            [rHoop + 0.028 * S, 0.045 * S],
            [rHoop - 0.03 * S, 0.045 * S]
        ], vatSeg);
        const hoop = makeMesh(`smelter_belly_hoop_${hIdx + 1}`, hoopGeo, matTrim);
        hoop.position.set(0, hoopHeights[hIdx], 0);
        animGroup.add(hoop);
        hoopGeo.dispose();

        const rivetCount = 8;
        for (let rIdx = 0; rIdx < rivetCount; rIdx++) {
            const ang = (rIdx / rivetCount) * Math.PI * 2 + hIdx * (Math.PI / rivetCount);
            const rv = makeMesh(`smelter_hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matGear);
            rv.position.set(Math.cos(ang) * (rHoop + 0.026 * S), hoopHeights[hIdx], Math.sin(ang) * (rHoop + 0.026 * S));
            rv.rotation.y = -ang;
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Front Pouring Spout (+Z)
    const spoutBody = markNamedPart(makeMesh(
        'smelter_pouring_spout',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matTrim
    ));
    spoutBody.position.set(0, L.vatTopY - 0.09 * S, L.rVat * 0.96 + 0.08 * S);
    spoutBody.rotation.x = 0.22;
    animGroup.add(spoutBody);

    const spoutChannel = makeMesh(
        'smelter_spout_channel',
        makeRoundedBox(0.12 * S, 0.04 * S, 0.30 * S, 0.010 * S, 1, 2.4),
        matMolten,
        false
    );
    spoutChannel.position.set(0, L.vatTopY - 0.022 * S, L.rVat * 0.96 + 0.09 * S);
    spoutChannel.rotation.x = 0.22;
    animGroup.add(spoutChannel);

    // 3. Twin Side Support Pedestals & Diagonal Braces
    const pedH = L.trunnionY - L.baseH + 0.14 * S;
    const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, pedH, 0.44 * S, 0.024 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const px = sgn * (L.rVat + 0.14 * S);
        const ped = markNamedPart(makeMesh(`smelter_trunnion_pedestal_${sgn > 0 ? 'l' : 'r'}`, pedGeo, matTrim));
        ped.position.set(px, L.baseH + pedH * 0.5 - 0.02 * S, 0);
        animGroup.add(ped);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `smelter_pedestal_brace_${sgn > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [px, L.trunnionY - 0.12 * S, sz * 0.14 * S],
                [px + sgn * 0.14 * S, L.baseH, sz * 0.34 * S],
                [0.036 * S, 0.044 * S],
                matBody,
                { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    pedGeo.dispose();

    // 4. Rotary Tilt Drive Gear (-X side, X-axis spin with radial_x AO)
    const shaftGeo = makeLatheProfile([
        [0, -0.18 * S],
        [0.10 * S, -0.18 * S],
        [0.10 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const driveShaft = makeMesh('smelter_trunnion_shaft', shaftGeo, matTrim);
    driveShaft.position.set(-(L.rVat + 0.12 * S), L.trunnionY, 0);
    animGroup.add(driveShaft);
    shaftGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.trunnionX - 0.10 * S, L.trunnionY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46),
        0.10 * S,
        0.012 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('smelter_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.11 * S, -0.075 * S],
        [0.11 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('smelter_gear_hub', hubGeo, matTrim));
    hubGeo.dispose();

    const gearbox = makeMesh(
        'smelter_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.34 * S, 0.022 * S, 2, 2.5)),
        matBody
    );
    gearbox.position.set(-(L.rVat + 0.24 * S), L.baseH + 0.16 * S, 0);
    animGroup.add(gearbox);

    // 5. Right-Side (+X) Control Console, Circular Pressure Gauge & Status Beacon
    const consoleBox = markNamedPart(makeMesh(
        'smelter_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.024 * S, 2, 2.5)),
        matBody
    ));
    consoleBox.position.set(L.consoleX, L.baseH + L.consoleH * 0.5 - 0.015 * S, 0.18 * S);
    animGroup.add(consoleBox);

    mountSurfaceDecal('smelter_hazard_plate', consoleBox, matHazardDecal, [L.consoleW * 0.78, L.consoleH * 0.32], {
        face: '+z', offsetUV: [0, -L.consoleH * 0.18], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const dialGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('smelter_gauge_housing', dialGeo, matGear);
    gaugeHousing.position.set(L.consoleX, L.baseH + L.consoleH * 0.72, 0.18 * S + L.consoleD * 0.5 - 0.01 * S);
    animGroup.add(gaugeHousing);
    dialGeo.dispose();

    const dialSize = L.rGauge * 1.72;
    mountSurfaceDecal('smelter_temp_gauge', gaugeHousing, matGaugeDecal, [dialSize, dialSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'smelter_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.050 * S, 0.065 * S], [0, 0.065 * S]], 10),
        matTrim
    );
    beaconBase.position.set(L.consoleX, L.baseH + L.consoleH - 0.025 * S, 0.18 * S);
    const beaconBulb = makeMesh('smelter_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matMolten, false);
    beaconBulb.position.set(L.consoleX, L.baseH + L.consoleH + 0.055 * S, 0.18 * S);
    animGroup.add(beaconBase, beaconBulb);

    // 6. Back (-Z) Fuel Manifold, Cooling Fins, Pipe Flanges & Flex Conduit
    const manifoldW = 0.82 * S;
    const manifoldH = 0.48 * S;
    const manifoldD = 0.28 * S;
    const manifoldZ = -(L.rVat * 0.88 + manifoldD * 0.44);
    const manifold = markNamedPart(makeMesh(
        'smelter_rear_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(manifoldW, manifoldH, manifoldD, 0.024 * S, 2, 2.5)),
        matBody
    ));
    manifold.position.set(0, L.baseH + manifoldH * 0.5 + 0.06 * S, manifoldZ);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(manifoldW * 0.80, 0.028 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`smelter_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.095 * S, manifoldZ - manifoldD * 0.5 - 0.02 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 1.38, 0],
        [L.rPipe * 1.38, 0.045 * S],
        [L.rPipe, 0.045 * S],
        [L.rPipe, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    flangeGeo.rotateX(-Math.PI * 0.5);
    const portY = L.baseH + 0.30 * S;
    const portZ = manifoldZ - manifoldD * 0.5 - 0.19 * S;
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`smelter_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        portMesh.position.set(sgn * 0.28 * S, portY, manifoldZ - manifoldD * 0.5 + 0.02 * S);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [0.24 * S, L.baseH + 0.42 * S, manifoldZ + 0.04 * S],
        [0.44 * S, L.baseH + 0.54 * S, manifoldZ + 0.18 * S],
        [L.rVat * 0.72, L.baseH + 0.52 * S, -L.rVat * 0.48],
        [L.rVat * 0.78, L.baseH + 0.36 * S, -0.10 * S]
    ], 0.042 * S, 14, 8);
    animGroup.add(makeMesh('smelter_fuel_conduit', conduitGeo, matGear));
    conduitGeo.dispose();

    // 7. Optional Overhead Gantry & Rotating Agitator Mixer (rotor_pivot)
    if (hasOverheadMixer) {
        const colH = L.gantryTopY - L.trunnionY + 0.08 * S;
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, colH, 0.16 * S, 0.018 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const col = makeMesh(`smelter_gantry_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matTrim);
            col.position.set(sgn * (L.rVat + 0.14 * S), L.trunnionY + colH * 0.5 - 0.04 * S, 0);
            animGroup.add(col);
        }
        colGeo.dispose();

        const beamW = (L.rVat + 0.24 * S) * 2;
        const gantryBeam = markNamedPart(makeMesh(
            'smelter_gantry_bridge',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.16 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
            matBody
        ));
        gantryBeam.position.set(0, L.gantryTopY, 0);
        animGroup.add(gantryBeam);

        const motorGeo = makeLatheProfile([
            [0, 0],
            [0.20 * S, 0],
            [0.22 * S, 0.08 * S],
            [0.20 * S, 0.28 * S],
            [0.14 * S, 0.34 * S],
            [0, 0.34 * S]
        ], 14);
        const mixerMotor = markNamedPart(makeMesh('smelter_mixer_motor', motorGeo, matTrim));
        mixerMotor.position.set(0, L.gantryTopY + 0.06 * S, 0);
        animGroup.add(mixerMotor);
        motorGeo.dispose();

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gantryTopY - 0.06 * S, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const shaftDrop = L.gantryTopY - (L.vatTopY - 0.12 * S);
        const mixerShaftGeo = makeLatheProfile([
            [0, -shaftDrop],
            [0.055 * S, -shaftDrop],
            [0.045 * S, 0],
            [0, 0]
        ], 12);
        rotorPivot.add(markNamedPart(makeMesh('smelter_mixer_shaft', mixerShaftGeo, matRotor)));
        mixerShaftGeo.dispose();

        const bladeGeo = makeRoundedBox(L.rVat * 0.44, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        for (let b = 0; b < 3; b++) {
            const ang = (b / 3) * Math.PI * 2;
            const blade = makeMesh(`smelter_mixer_blade_${b + 1}`, bladeGeo, matRotor);
            blade.position.set(Math.cos(ang) * (L.rVat * 0.22), -shaftDrop + 0.09 * S, Math.sin(ang) * (L.rVat * 0.22));
            blade.rotation.y = -ang;
            blade.rotation.x = 0.28;
            rotorPivot.add(blade);
        }
        bladeGeo.dispose();
    }

    // 8. Optional Asymmetric Exhaust Chimney Stack (-X, -Z rear-left)
    if (hasExhaustStack) {
        const stackX = -(L.rVat * 0.78 + 0.24 * S);
        const stackZ = -(L.rVat * 0.62 + 0.16 * S);
        const stackGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.28, 0],
            [L.rStack * 1.28, 0.10 * S],
            [L.rStack, 0.14 * S],
            [L.rStack * 0.84, L.stackH * 0.90],
            [L.rStack * 1.02, L.stackH * 0.95],
            [L.rStack * 1.02, L.stackH],
            [0, L.stackH]
        ], 16);
        const exhaustStack = markNamedPart(makeMesh('smelter_exhaust_stack', stackGeo, matBody));
        exhaustStack.position.set(stackX, L.baseH - 0.015 * S, stackZ);
        animGroup.add(exhaustStack);
        stackGeo.dispose();

        const cowlGeo = makeLatheProfile([
            [0, 0],
            [L.rStack * 1.32, 0],
            [L.rStack * 0.62, 0.14 * S],
            [0, 0.16 * S]
        ], 14);
        const exhaustCowl = makeMesh('smelter_exhaust_cowl', cowlGeo, matTrim);
        exhaustCowl.position.set(stackX, L.baseH + L.stackH + 0.09 * S, stackZ);
        animGroup.add(exhaustCowl);
        cowlGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI * 2;
            const rC = L.rStack * 0.88;
            makeStrutBetween(
                `smelter_cowl_post_${s + 1}`,
                [stackX + Math.cos(ang) * rC, L.baseH + L.stackH - 0.02 * S, stackZ + Math.sin(ang) * rC],
                [stackX + Math.cos(ang) * rC, L.baseH + L.stackH + 0.11 * S, stackZ + Math.sin(ang) * rC],
                0.016 * S,
                matGear,
                { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
        }

        makeStrutBetween(
            'smelter_stack_tie_brace',
            [stackX + L.rStack * 0.6, L.vatBaseY + L.vatH * 0.68, stackZ + L.rStack * 0.5],
            [-L.rVat * 0.72, L.vatBaseY + L.vatH * 0.68, -L.rVat * 0.56],
            0.042 * S,
            matTrim,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.28 * S, portY, portZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.28 * S, portY, portZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.vatTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_smelter_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(vatMesh, { name: 'col_smelter_vat', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleBox, { name: 'col_smelter_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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