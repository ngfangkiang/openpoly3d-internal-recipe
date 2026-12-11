// Asset: tesla_induction_ring | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Multi-axis Tesla induction stator, counter-rotating gimbal rotor, plasma core & Leyden capacitor bank.

export const meta = {
    id: 'tesla_induction_ring',
    name: 'Tesla Induction Ring',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['tesla', 'induction', 'ring', 'coil', 'steampunk', 'machinery', 'electromagnetic', 'generator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wardenclyffe_copper', options: ['wardenclyffe_copper', 'industrial_iron', 'aether_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCapacitorBank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wardenclyffe 6-Coil', values: { colorway: 'wardenclyffe_copper', accentColor: '', coilCount: 6, hasCapacitorBank: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Coil Iron', values: { colorway: 'industrial_iron', accentColor: '', coilCount: 4, hasCapacitorBank: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 8-Coil Aether', values: { colorway: 'aether_brass', accentColor: '', coilCount: 8, hasCapacitorBank: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Arc Surge', values: { colorway: 'wardenclyffe_copper', accentColor: '#00E5FF', coilCount: 6, hasCapacitorBank: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Symmetric 8-Coil Ring', values: { colorway: 'industrial_iron', accentColor: '#FF9E2C', coilCount: 8, hasCapacitorBank: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tesla_arc_pylon', 'brass_capacitor_bank', 'high_voltage_switchboard', 'aether_dynamo_turbine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeLightningBoltGeo, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wardenclyffe_copper', 'industrial_iron', 'aether_brass'], 'wardenclyffe_copper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 4, 8, 6);
    const hasCapacitorBank = options.hasCapacitorBank !== undefined ? Boolean(options.hasCapacitorBank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasCapacitorBank, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wardenclyffe_copper: { iron: '#383F48', brass: '#D4A24C', copper: '#C46E3C', ceramic: '#EAE2D0', base: '#2D323A', glow: '#00E5FF' },
        industrial_iron: { iron: '#47505E', brass: '#B8C4D0', copper: '#B8734B', ceramic: '#DCE4EC', base: '#242830', glow: '#FF9E2C' },
        aether_brass: { iron: '#2C3F42', brass: '#E0B45A', copper: '#D47B46', ceramic: '#F4ECDA', base: '#252B2E', glow: '#38E8C6' }
    };
    const pal = PALETTES[colorway] || PALETTES.wardenclyffe_copper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        coilCount,
        hasCapacitorBank,
        baseW: (hasCapacitorBank ? 2.28 : 1.66) * S,
        baseOffsetX: (hasCapacitorBank ? -0.24 : 0) * S,
        baseH: 0.18 * S,
        baseD: 1.08 * S,
        pedW: 1.08 * S,
        pedH: 0.44 * S,
        pedD: 0.64 * S,
        ringCenterY: 1.34 * S,
        rOuter: 0.78 * S,
        rOuterTube: 0.068 * S,
        rRotor: 0.54 * S,
        rRotorTube: 0.044 * S,
        rGimbal: 0.34 * S,
        rGimbalTube: 0.030 * S,
        rCore: 0.092 * S,
        rGlobe: 0.148 * S,
        portY: 0.40 * S,
        portZ: 0.12 * S,
        capX: -0.96 * S,
        capZ: -0.16 * S
    });

    const matBase = makeMat('mat_tesla_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matRubber = makeMat('mat_tesla_rubber', 'secondary_trim', { color: '#22262C', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matIron = makeMat('mat_tesla_iron', 'primary_surface', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matCeramic = makeMat('mat_tesla_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.44, metalness: 0.04 });
    const matBrass = makeMat('mat_tesla_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matRotorZ = makeMat('mat_tesla_rotor_z', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z' });
    const matCopperSpinZ = makeMat('mat_tesla_copper_z', 'metal_hardware', { color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matRotorY = makeMat('mat_tesla_rotor_y', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#9BE0FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tesla_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wardenclyffe_copper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_base) matByName.mat_tesla_base.color.set(p.base);
        if (matByName.mat_tesla_iron) matByName.mat_tesla_iron.color.set(p.iron);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_brass) matByName.mat_tesla_brass.color.set(p.brass);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_rotor_z) matByName.mat_tesla_rotor_z.color.set(p.brass);
        if (matByName.mat_tesla_copper_z) matByName.mat_tesla_copper_z.color.set(p.copper);
        if (matByName.mat_tesla_rotor_y) matByName.mat_tesla_rotor_y.color.set(p.brass);
        if (matByName.mat_tesla_glow) {
            matByName.mat_tesla_glow.color.set(g);
            setDayEmissive(matByName.mat_tesla_glow, g, 0.35);
            setNightEmissive(matByName.mat_tesla_glow, g, 1.65);
        }
    });

    const baseGroup = markNamedPart(new THREE.Group());
    baseGroup.name = 'tesla_base_assembly';
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh('tesla_concrete_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5), matBase));
    baseSlab.position.set(L.baseOffsetX, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.18 * S, 0.035 * S, 0.18 * S, 0.01 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.032 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bx = L.baseOffsetX + sx * (L.baseW * 0.5 - 0.13 * S);
            const bz = sz * (L.baseD * 0.5 - 0.13 * S);
            const pad = makeMesh(`tesla_damper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(bx, L.baseH + 0.014 * S, bz);
            const bolt = makeMesh(`tesla_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(bx, L.baseH + 0.028 * S, bz);
            baseGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const pedestal = markNamedPart(makeMesh('tesla_stator_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.038 * S, 2, 2.5, 0.92)), matIron));
    pedestal.position.set(0, L.baseH + L.pedH * 0.5 - 0.015 * S, 0);
    baseGroup.add(pedestal);

    const buttressPts = [[-0.08 * S, 0], [0.16 * S, 0], [0.05 * S, 0.36 * S], [-0.08 * S, 0.36 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.10 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`tesla_pedestal_gusset_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matIron);
        gusset.position.set(sx * (L.pedW * 0.46), L.baseH - 0.01 * S, 0);
        if (sx < 0) gusset.rotation.y = Math.PI;
        baseGroup.add(gusset);
    }
    buttressGeo.dispose();

    const rearBox = markNamedPart(makeMesh('tesla_rear_busbox', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.40 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matIron));
    rearBox.position.set(0, L.baseH + 0.21 * S, -(L.pedD * 0.5 + 0.09 * S));
    baseGroup.add(rearBox);

    const rearPanelGeo = makeRecessedPanel(0.56 * S, 0.26 * S, 0.04 * S, 0.035 * S, 0.022 * S, 0.008 * S, { face: '-z' });
    const rearPanel = makeMesh('tesla_rear_vent_panel', rearPanelGeo, matRubber);
    rearPanel.position.set(0, L.baseH + 0.22 * S, -(L.pedD * 0.5 + 0.215 * S));
    baseGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const finGeo = makeRoundedBox(0.46 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`tesla_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.baseH + 0.14 * S + f * 0.055 * S, -(L.pedD * 0.5 + 0.22 * S));
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const rearInsGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.036 * S, 0.05 * S],
        [0.058 * S, 0.08 * S], [0.034 * S, 0.11 * S], [0.056 * S, 0.14 * S],
        [0.030 * S, 0.17 * S], [0, 0.17 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const ins = makeMesh(`tesla_rear_insulator_${sx > 0 ? 'l' : 'r'}`, rearInsGeo, matCeramic);
        ins.position.set(sx * 0.24 * S, L.baseH + 0.40 * S, -(L.pedD * 0.5 + 0.09 * S));
        baseGroup.add(ins);
    }
    rearInsGeo.dispose();

    const frontConsole = markNamedPart(makeMesh('tesla_front_console', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.30 * S, 0.22 * S, 0.026 * S, 2, 2.5)), matIron));
    frontConsole.position.set(0, L.baseH + 0.16 * S, L.pedD * 0.5 + 0.08 * S);
    baseGroup.add(frontConsole);

    const dialBodyGeo = makeLatheProfile([[0, -0.025 * S], [0.115 * S, -0.025 * S], [0.115 * S, 0.025 * S], [0.105 * S, 0.034 * S], [0, 0.034 * S]], lodSeg(18, 12));
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('tesla_voltage_dial_body', dialBodyGeo, matBrass));
    dialBody.position.set(-0.12 * S, L.baseH + 0.19 * S, L.pedD * 0.5 + 0.19 * S);
    baseGroup.add(dialBody);
    dialBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_tesla_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F6EFE0';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2A2F36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#B83B3B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.fillStyle = '#22262C';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
        ctx2d.strokeStyle = '#14181E';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('tesla_voltage_gauge', dialBody, matGauge, [0.18 * S, 0.18 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: baseGroup });

    const matPlate = makeCanvasDecal('mat_tesla_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A2218';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2D28B';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TESLA COIL', w * 0.5, h * 0.48, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.80, w * 0.82);
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.1, nightEmissive: glowHex, nightEmissiveIntensity: 0.55 });
    mountSurfaceDecal('tesla_front_nameplate', frontConsole, matPlate, [0.22 * S, 0.11 * S], { face: '+z', offsetUV: [0.14 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: baseGroup });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.036 * S], [0.125 * S, 0.036 * S],
        [0.125 * S, 0.14 * S], [0.095 * S, 0.14 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`tesla_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.pedW * 0.48), L.portY, L.portZ);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    const ringGroup = markNamedPart(new THREE.Group());
    ringGroup.name = 'tesla_stator_ring_assembly';
    animGroup.add(ringGroup);

    const makeCirclePts = (radius, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
        }
        return pts;
    };

    const outerPts = makeCirclePts(L.rOuter, lodSeg(32, 20));
    const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(outerPts, L.rOuterTube, lodSeg(32, 20), 8, {
        closed: true, profile: 'rect', aspect: 1.25, normalHint: [0, 0, 1]
    }));
    const outerRing = markNamedPart(makeMesh('tesla_outer_stator_ring', outerRingGeo, matIron));
    outerRing.position.set(0, L.ringCenterY, 0);
    ringGroup.add(outerRing);
    outerRingGeo.dispose();

    for (const sx of [-1, 1]) {
        const legTop = [sx * 0.44 * S, L.ringCenterY - 0.64 * S, 0];
        const legBot = [sx * 0.34 * S, L.baseH + L.pedH - 0.04 * S, 0];
        makeStrutBetween(`tesla_stanchion_${sx > 0 ? 'l' : 'r'}`, legBot, legTop, [0.072 * S, 0.058 * S], matIron, { embed: 0.03 * S, radialSeg: 8, parent: ringGroup });
        const braceBot = [sx * 0.42 * S, L.baseH + L.pedH - 0.05 * S, -0.18 * S];
        makeStrutBetween(`tesla_rear_brace_${sx > 0 ? 'l' : 'r'}`, braceBot, legTop, [0.034 * S, 0.028 * S], matBrass, { embed: 0.025 * S, radialSeg: 8, parent: ringGroup });
    }

    const rollerAngles = [-Math.PI * 0.5, Math.PI * 0.16, Math.PI * 0.84];
    const carriageGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.016 * S, 1, 2.5);
    const rollerGeo = makeLatheProfile([[0, -0.052 * S], [0.042 * S, -0.052 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 10);
    rollerGeo.rotateX(Math.PI * 0.5);
    rollerAngles.forEach((ang, idx) => {
        const cx = Math.cos(ang);
        const sy = Math.sin(ang);
        const carriage = makeMesh(`tesla_roller_carriage_${idx + 1}`, carriageGeo, matIron);
        carriage.position.set(cx * (L.rOuter - 0.11 * S), L.ringCenterY + sy * (L.rOuter - 0.11 * S), 0);
        carriage.rotation.z = ang - Math.PI * 0.5;
        const roller = makeMesh(`tesla_guide_roller_${idx + 1}`, rollerGeo, matBrass);
        roller.position.set(cx * (L.rRotor + L.rRotorTube + 0.034 * S), L.ringCenterY + sy * (L.rRotor + L.rRotorTube + 0.034 * S), 0);
        ringGroup.add(carriage, roller);
    });
    carriageGeo.dispose();
    rollerGeo.dispose();

    const coilBobbinGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S], [0.056 * S, 0.030 * S],
        [0.062 * S, 0.060 * S], [0.054 * S, 0.090 * S], [0.062 * S, 0.120 * S],
        [0.056 * S, 0.150 * S], [0.070 * S, 0.156 * S], [0.070 * S, 0.180 * S], [0, 0.180 * S]
    ], lodSeg(14, 10));
    const coilInsGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.034 * S, 0.038 * S],
        [0.050 * S, 0.056 * S], [0.030 * S, 0.074 * S], [0, 0.074 * S]
    ], lodSeg(12, 8));
    const electrodeGeo = new THREE.SphereGeometry(0.044 * S, lodSeg(12, 8), lodSeg(10, 6));
    const collarGeo = makeRoundedBox(0.145 * S, 0.075 * S, 0.165 * S, 0.016 * S, 1, 2.5);

    const arcStart = -Math.PI * 0.22;
    const arcEnd = Math.PI * 1.22;
    for (let i = 0; i < L.coilCount; i++) {
        const t = L.coilCount > 1 ? i / (L.coilCount - 1) : 0.5;
        const ang = arcStart + t * (arcEnd - arcStart);
        const pod = new THREE.Group();
        pod.name = `tesla_coil_pod_${i + 1}`;
        pod.position.set(Math.cos(ang) * L.rOuter, L.ringCenterY + Math.sin(ang) * L.rOuter, 0);
        pod.rotation.z = ang - Math.PI * 0.5;

        const collar = makeMesh(`tesla_pod_collar_${i + 1}`, collarGeo, matIron);
        const bobbin = makeMesh(`tesla_pod_coil_${i + 1}`, coilBobbinGeo, matCopper);
        bobbin.position.set(0, 0.025 * S, 0);
        const ins = makeMesh(`tesla_pod_insulator_${i + 1}`, coilInsGeo, matCeramic);
        ins.position.set(0, 0.195 * S, 0);
        const cap = makeMesh(`tesla_pod_finial_${i + 1}`, electrodeGeo, matBrass);
        cap.position.set(0, 0.285 * S, 0);

        pod.add(collar, bobbin, ins, cap);
        ringGroup.add(pod);
    }
    coilBobbinGeo.dispose();
    coilInsGeo.dispose();
    electrodeGeo.dispose();
    collarGeo.dispose();

    const crownBase = makeMesh('tesla_crown_beacon_base', makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.085 * S, 0.04 * S], [0.062 * S, 0.065 * S], [0, 0.065 * S]
    ], 12), matIron);
    crownBase.position.set(0, L.ringCenterY + L.rOuter + 0.055 * S, 0);
    const crownBeacon = makeMesh('tesla_crown_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false);
    crownBeacon.position.set(0, L.ringCenterY + L.rOuter + 0.145 * S, 0);
    ringGroup.add(crownBase, crownBeacon);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorPts = makeCirclePts(L.rRotor, lodSeg(28, 18));
    const rotorRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(rotorPts, L.rRotorTube, lodSeg(28, 18), 8, {
        closed: true, profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1]
    }));
    ringOuterPivot.add(markNamedPart(makeMesh('tesla_rotor_outer_ring', rotorRingGeo, matRotorZ)));
    rotorRingGeo.dispose();

    const shoeGeo = makeRoundedBox(0.095 * S, 0.068 * S, 0.105 * S, 0.014 * S, 1, 2.5);
    for (let i = 0; i < L.coilCount; i++) {
        const ang = (i / L.coilCount) * Math.PI * 2;
        const shoe = makeMesh(`tesla_rotor_shoe_${i + 1}`, shoeGeo, matCopperSpinZ);
        shoe.position.set(Math.cos(ang) * L.rRotor, Math.sin(ang) * L.rRotor, 0);
        shoe.rotation.z = ang;
        ringOuterPivot.add(shoe);
    }
    shoeGeo.dispose();

    for (const sy of [-1, 1]) {
        makeStrutBetween(
            `tesla_gimbal_trunnion_${sy > 0 ? 'top' : 'bot'}`,
            [0, sy * (L.rRotor - 0.02 * S), 0],
            [0, sy * (L.rGimbal + 0.01 * S), 0],
            [0.024 * S, 0.020 * S],
            matRotorZ,
            { embed: 0.018 * S, radialSeg: 8, parent: ringOuterPivot }
        );
    }

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const gimbalPts = makeCirclePts(L.rGimbal, lodSeg(24, 16));
    const gimbalGeo = bakeConvexEdgeHighlight(makeTaperedTube(gimbalPts, L.rGimbalTube, lodSeg(24, 16), 8, {
        closed: true, profile: 'round', normalHint: [0, 0, 1]
    }));
    ringInnerPivot.add(markNamedPart(makeMesh('tesla_gimbal_inner_ring', gimbalGeo, matRotorY)));
    gimbalGeo.dispose();

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `tesla_inner_needle_${sx > 0 ? 'l' : 'r'}`,
            [sx * (L.rGimbal - 0.01 * S), 0, 0],
            [sx * (L.rGlobe - 0.01 * S), 0, 0],
            [0.020 * S, 0.012 * S],
            matRotorY,
            { embed: 0.015 * S, radialSeg: 8, parent: ringInnerPivot }
        );
    }

    const glassGlobe = makeMesh('tesla_core_containment_globe', new THREE.SphereGeometry(L.rGlobe, lodSeg(18, 12), lodSeg(14, 10)), matGlass, false);
    ringInnerPivot.add(glassGlobe);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    corePivot.add(markNamedPart(makeMesh('tesla_plasma_core', coreGeo, matGlow, false)));
    coreGeo.dispose();

    const arcTargets = [[L.rGlobe * 0.92, 0.02 * S, 0], [-L.rGlobe * 0.92, -0.02 * S, 0], [0, L.rGlobe * 0.90, 0.02 * S]];
    arcTargets.forEach((pt, idx) => {
        const boltGeoArc = makeLightningBoltGeo([0, 0, 0], pt, { segments: 7, jaggedness: 0.024 * S, radius: 0.008 * S, branches: 0, seed: 101 + idx * 17 });
        const arcMesh = makeMesh(`tesla_core_arc_${idx + 1}`, boltGeoArc, matGlow, false);
        corePivot.add(arcMesh);
        boltGeoArc.dispose();
    });

    let capBankGroup = null;
    if (L.hasCapacitorBank) {
        capBankGroup = markNamedPart(new THREE.Group());
        capBankGroup.name = 'tesla_capacitor_bank';
        animGroup.add(capBankGroup);

        const capChassis = makeMesh('tesla_cap_chassis', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.16 * S, 0.44 * S, 0.022 * S, 2, 2.5)), matIron);
        capChassis.position.set(L.capX, L.baseH + 0.07 * S, L.capZ);
        capBankGroup.add(capChassis);

        const jarGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.30 * S], [0.056 * S, 0.33 * S], [0, 0.33 * S]
        ], lodSeg(14, 10));
        const foilGeo = makeLatheProfile([
            [0, 0.02 * S], [0.052 * S, 0.02 * S], [0.052 * S, 0.24 * S], [0, 0.24 * S]
        ], lodSeg(12, 8));
        const capDomeGeo = new THREE.SphereGeometry(0.042 * S, 10, 8);
        for (let j = 0; j < 3; j++) {
            const jx = L.capX + (j - 1) * 0.165 * S;
            const foil = makeMesh(`tesla_leyden_foil_${j + 1}`, foilGeo, matCopper);
            foil.position.set(jx, L.baseH + 0.14 * S, L.capZ);
            const jar = makeMesh(`tesla_leyden_jar_${j + 1}`, jarGeo, matGlass, false);
            jar.position.set(jx, L.baseH + 0.14 * S, L.capZ);
            const dome = makeMesh(`tesla_leyden_dome_${j + 1}`, capDomeGeo, matBrass);
            dome.position.set(jx, L.baseH + 0.49 * S, L.capZ);
            capBankGroup.add(foil, jar, dome);
        }
        jarGeo.dispose();
        foilGeo.dispose();
        capDomeGeo.dispose();

        makeStrutBetween(
            'tesla_cap_busbar',
            [L.capX - 0.17 * S, L.baseH + 0.49 * S, L.capZ],
            [L.capX + 0.17 * S, L.baseH + 0.49 * S, L.capZ],
            0.016 * S, matBrass, { embed: 0.015 * S, radialSeg: 8, parent: capBankGroup }
        );

        const conduitPts = [
            [L.capX + 0.16 * S, L.baseH + 0.49 * S, L.capZ],
            [L.capX + 0.30 * S, L.baseH + 0.50 * S, L.capZ],
            [-L.pedW * 0.46, L.baseH + 0.36 * S, L.capZ]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, 0.022 * S, 12, 8, { profile: 'round', capEnds: true });
        capBankGroup.add(makeMesh('tesla_hv_feeder_conduit', conduitGeo, matCopper));
        conduitGeo.dispose();

        const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', capBankGroup, [L.capX, L.baseH + 0.08 * S, L.capZ + 0.22 * S], {
            role: 'knife_switch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 40] }
        }));
        const leverArm = makeMesh('tesla_switch_blade', makeRoundedBox(0.032 * S, 0.20 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBrass);
        leverArm.position.set(0, 0.09 * S, 0.02 * S);
        const leverGrip = makeMesh('tesla_switch_handle', makeRoundedBox(0.08 * S, 0.036 * S, 0.036 * S, 0.01 * S, 1, 2.5), matRubber);
        leverGrip.position.set(0, 0.19 * S, 0.02 * S);
        leverPivot.add(leverArm, leverGrip);
    } else {
        const capPlate = makeMesh('tesla_side_cover_plate', makeRoundedBox(0.04 * S, 0.26 * S, 0.34 * S, 0.008 * S, 1, 2.5), matBrass);
        capPlate.position.set(-L.pedW * 0.49, L.baseH + 0.22 * S, -0.06 * S);
        baseGroup.add(capPlate);
    }

    addSocket('port_a', animGroup, [-(L.pedW * 0.48 + 0.14 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pedW * 0.48 + 0.14 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseGroup, { name: 'col_tesla_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringGroup, { name: 'col_tesla_ring', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (capBankGroup) {
        addAutoCollider(capBankGroup, { name: 'col_tesla_capacitor_bank', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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