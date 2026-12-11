// Asset: space_ion_propulsion_engine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'space_ion_propulsion_engine',
    name: 'Ion Propulsion Engine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['ion_engine', 'thruster', 'propulsion', 'spacecraft', 'sci_fi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_slate', 'vanguard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasXenonTanks: { type: 'boolean', group: 'structure', default: true },
        hasMagneticGimbal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Mk-IV Ion Drive',
            values: { colorway: 'orbital_white', accentColor: '', finCount: 6, hasXenonTanks: true, hasMagneticGimbal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Probe Thruster',
            values: { colorway: 'deep_space_slate', accentColor: '', finCount: 4, hasXenonTanks: false, hasMagneticGimbal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space Drive',
            values: { colorway: 'vanguard_amber', accentColor: '', finCount: 8, hasXenonTanks: true, hasMagneticGimbal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Plasma Ignition',
            values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', finCount: 6, hasXenonTanks: true, hasMagneticGimbal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Gimbal Accelerator',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', finCount: 8, hasXenonTanks: false, hasMagneticGimbal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'space_xenon_fuel_tank',
        'space_solar_array_wing',
        'space_reactor_core_module',
        'space_docking_collar_ring'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_slate', 'vanguard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasXenonTanks = options.hasXenonTanks !== undefined ? Boolean(options.hasXenonTanks) : true;
    const hasMagneticGimbal = options.hasMagneticGimbal !== undefined ? Boolean(options.hasMagneticGimbal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasXenonTanks, hasMagneticGimbal, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', rotor: '#B8C4D0', copper: '#D4A24C', base: '#252A33', glow: '#00E5FF' },
        deep_space_slate: { armor: '#525964', frame: '#2E333B', rotor: '#B8C4D0', copper: '#C98A3C', base: '#1E222A', glow: '#38BDF8' },
        vanguard_amber: { armor: '#D69E36', frame: '#363C45', rotor: '#C4CFD9', copper: '#B87333', base: '#242930', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smoothness: roleProfile.smoothness || 2.45,
        baseW: 1.46 * S,
        baseH: 0.16 * S,
        baseD: 1.62 * S,
        footH: 0.045 * S,
        axleY: 0.90 * S,
        rBarrel: 0.38 * S,
        rNozzle: 0.44 * S,
        rRotor: 0.34 * S,
        rGimbal: 0.56 * S,
        rTank: 0.155 * S,
        rGauge: 0.115 * S,
        rFlange: 0.14 * S,
        pcuZ: -0.46 * S,
        pcuW: 0.88 * S,
        pcuH: 0.74 * S,
        pcuD: 0.58 * S,
        barrelRearZ: -0.22 * S,
        barrelFrontZ: 0.38 * S,
        nozzleTipZ: 0.78 * S,
        rotorZ: 0.56 * S,
        gimbalZ: 0.58 * S,
        portY: 0.56 * S,
        portZ: -0.44 * S,
        tankX: 0.56 * S,
        tankY: 0.88 * S,
        tankZ: -0.02 * S,
        tankLen: 0.68 * S
    });

    const matBase = makeMat('mat_ion_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_ion_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.25, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ion_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matRotor = makeMat('mat_ion_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_ion_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_ion_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.38, depthWrite: false
    });
    const matCore = makeMat('mat_ion_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ion_armor) matByName.mat_ion_armor.color.set(p.armor);
        if (matByName.mat_ion_frame) matByName.mat_ion_frame.color.set(p.frame);
        if (matByName.mat_ion_rotor) matByName.mat_ion_rotor.color.set(p.rotor);
        if (matByName.mat_ion_copper) matByName.mat_ion_copper.color.set(p.copper);
        if (matByName.mat_ion_base) matByName.mat_ion_base.color.set(p.base);
        if (matByName.mat_ion_core) {
            matByName.mat_ion_core.color.set(g);
            setDayEmissive(matByName.mat_ion_core, g, 0.45);
            setNightEmissive(matByName.mat_ion_core, g, 1.65);
        }
    });

    // ---- 1. Grounded Test-Stand Plinth & Shock Feet ----
    const baseNodes = [];
    const baseDeck = markNamedPart(makeMesh(
        'ion_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smoothness)),
        matBase
    ));
    baseDeck.position.set(0, L.footH + L.baseH * 0.5, -0.06 * S);
    animGroup.add(baseDeck);
    baseNodes.push(baseDeck);

    const footGeo = makeRoundedBox(0.26 * S, L.footH + 0.02 * S, 0.28 * S, 0.014 * S, 2, 2.4);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`ion_shock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
            foot.position.set(sx * (L.baseW * 0.39), (L.footH + 0.02 * S) * 0.5, -0.06 * S + sz * (L.baseD * 0.39));
            animGroup.add(foot);
            baseNodes.push(foot);

            const bolt = makeMesh(`ion_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCopper);
            bolt.position.set(sx * (L.baseW * 0.42), L.footH + L.baseH - 0.008 * S, -0.06 * S + sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const deckTopY = L.footH + L.baseH;

    // Sculpted A-Frame Cradle Pedestals
    const cradlePts = [
        [-0.36 * S, 0],
        [0.36 * S, 0],
        [0.24 * S, 0.54 * S],
        [0.14 * S, 0.62 * S],
        [-0.14 * S, 0.62 * S],
        [-0.24 * S, 0.54 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const pedestal = markNamedPart(makeMesh(`ion_cradle_pedestal_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matFrame));
        pedestal.position.set(sx * 0.32 * S, deckTopY - 0.015 * S, 0.04 * S);
        animGroup.add(pedestal);
        baseNodes.push(pedestal);

        makeStrutBetween(
            `ion_cradle_brace_fwd_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.54 * S, deckTopY, 0.46 * S],
            [sx * 0.30 * S, L.axleY - 0.16 * S, 0.18 * S],
            [0.036 * S, 0.032 * S],
            matRotor,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `ion_cradle_brace_aft_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.54 * S, deckTopY, -0.52 * S],
            [sx * 0.30 * S, L.axleY - 0.16 * S, -0.22 * S],
            [0.036 * S, 0.032 * S],
            matRotor,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    cradleGeo.dispose();

    // ---- 2. Aft Power Conditioning Unit (PCU) & Core Engine Barrel ----
    const coreNodes = [];
    const pcuBlock = markNamedPart(makeMesh(
        'ion_pcu_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pcuW, L.pcuH, L.pcuD, 0.045 * S, 2, L.smoothness)),
        matArmor
    ));
    pcuBlock.position.set(0, L.axleY - 0.04 * S, L.pcuZ);
    animGroup.add(pcuBlock);
    coreNodes.push(pcuBlock);

    // PCU top armored cap (stepped inward to avoid coplanar Z-fighting)
    const pcuCap = makeMesh(
        'ion_pcu_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pcuW * 0.78, 0.09 * S, L.pcuD * 0.80, 0.022 * S, 2, 2.4)),
        matFrame
    );
    pcuCap.position.set(0, L.axleY - 0.04 * S + L.pcuH * 0.5 + 0.035 * S, L.pcuZ);
    animGroup.add(pcuCap);

    // Rear -Z Recessed Heat-Sink Bay & Louver Fins (Back-3/4 Polish)
    const rearBay = makeMesh(
        'ion_pcu_rear_bay',
        makeRecessedPanel(L.pcuW * 0.72, L.pcuH * 0.68, 0.07 * S, 0.045 * S, 0.04 * S, 0.01 * S, { upAxis: '-z' }),
        matFrame
    );
    rearBay.position.set(0, L.axleY - 0.04 * S, L.pcuZ - L.pcuD * 0.5 - 0.015 * S);
    animGroup.add(rearBay);

    const rearFinGeo = makeRoundedBox(L.pcuW * 0.58, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`ion_pcu_cooling_fin_${i + 1}`, rearFinGeo, matRotor);
        fin.position.set(0, L.axleY - 0.21 * S + i * 0.115 * S, L.pcuZ - L.pcuD * 0.5 - 0.035 * S);
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    // Top-down dorsal heat-exchange ribs
    const topRibGeo = makeRoundedBox(0.032 * S, 0.048 * S, 0.36 * S, 0.008 * S, 1, 2.5);
    for (let r = -2; r <= 2; r++) {
        const rib = makeMesh(`ion_dorsal_rib_${r + 3}`, topRibGeo, matRotor);
        rib.position.set(r * 0.11 * S, L.axleY + L.pcuH * 0.5 + 0.045 * S, L.pcuZ);
        animGroup.add(rib);
    }
    topRibGeo.dispose();

    // Main Cylindrical Ionization Chamber Barrel (watertight lathe rotated +Y -> +Z)
    const barrelProfile = [
        [0, -0.04 * S],
        [L.rBarrel * 0.94, -0.04 * S],
        [L.rBarrel * 1.04, 0.04 * S],
        [L.rBarrel * 1.04, 0.24 * S],
        [L.rBarrel * 0.96, 0.28 * S],
        [L.rBarrel * 0.96, 0.48 * S],
        [L.rBarrel * 1.06, 0.52 * S],
        [L.rBarrel * 1.06, 0.62 * S],
        [L.rNozzle, 0.72 * S],
        [L.rNozzle * 1.04, 0.94 * S],
        [L.rNozzle * 0.95, 1.00 * S],
        [L.rNozzle * 0.80, 0.98 * S],
        [L.rNozzle * 0.74, 0.76 * S],
        [0, 0.76 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 20);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('ion_chamber_barrel', barrelGeo, matArmor));
    barrelMesh.position.set(0, L.axleY, L.barrelRearZ);
    animGroup.add(barrelMesh);
    coreNodes.push(barrelMesh);
    barrelGeo.dispose();

    // Barrel Heavy Titanium Reinforcement Collars
    const collarGeo = new THREE.TorusGeometry(L.rBarrel * 1.05, 0.032 * S, 8, 20);
    for (const [idx, zPos] of [0.06 * S, 0.36 * S].entries()) {
        const collar = makeMesh(`ion_barrel_collar_${idx + 1}`, collarGeo, matFrame);
        collar.position.set(0, L.axleY, zPos);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    // Forward Nozzle Outer Shroud Rim (Copper Induction Lip)
    const lipGeo = new THREE.TorusGeometry(L.rNozzle * 0.99, 0.026 * S, 8, 20);
    const nozzleLip = markNamedPart(makeMesh('ion_nozzle_copper_lip', lipGeo, matCopper));
    nozzleLip.position.set(0, L.axleY, L.nozzleTipZ - 0.02 * S);
    animGroup.add(nozzleLip);
    lipGeo.dispose();

    // ---- 3. Cryogenic Pipe Flanges (port_a / port_b) ----
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [L.rFlange * 1.18, 0],
        [L.rFlange * 1.18, 0.045 * S],
        [L.rFlange * 0.86, 0.045 * S],
        [L.rFlange * 0.86, 0.18 * S],
        [L.rFlange * 1.08, 0.18 * S],
        [L.rFlange * 1.08, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`ion_cryo_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.pcuW * 0.5 - 0.02 * S), L.portY, L.portZ);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 4. Hero Asymmetry: Port Telemetry Mast + Starboard Conduit & Pressure Gauge ----
    // Port (+X) Asymmetric Telemetry Beacon Mast (strictly aft & outside rotor sweep)
    const mastBase = makeMesh(
        'ion_telemetry_mast_base',
        makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.4),
        matFrame
    );
    mastBase.position.set(L.pcuW * 0.5 - 0.10 * S, L.axleY + L.pcuH * 0.5 + 0.06 * S, L.pcuZ - 0.08 * S);
    animGroup.add(mastBase);

    const mastPoleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.032 * S, 0.26 * S], [0.056 * S, 0.28 * S], [0.056 * S, 0.32 * S], [0, 0.32 * S]
    ], 10);
    const mastPole = makeMesh('ion_telemetry_mast_pole', mastPoleGeo, matRotor);
    mastPole.position.set(L.pcuW * 0.5 - 0.10 * S, L.axleY + L.pcuH * 0.5 + 0.12 * S, L.pcuZ - 0.08 * S);
    animGroup.add(mastPole);
    mastPoleGeo.dispose();

    const beaconOrb = markNamedPart(makeMesh('ion_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matCore, false));
    beaconOrb.position.set(L.pcuW * 0.5 - 0.10 * S, L.axleY + L.pcuH * 0.5 + 0.46 * S, L.pcuZ - 0.08 * S);
    animGroup.add(beaconOrb);

    // Starboard (-X) Asymmetric Junction Box & Braided High-Voltage Conduit
    const jBox = makeMesh(
        'ion_hv_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.24 * S, 0.24 * S, 0.022 * S, 2, 2.4)),
        matFrame
    );
    jBox.position.set(-L.pcuW * 0.5 - 0.04 * S, L.axleY + 0.12 * S, L.pcuZ + 0.04 * S);
    animGroup.add(jBox);

    const conduitPts = [
        [-L.pcuW * 0.5 - 0.05 * S, L.axleY + 0.02 * S, L.pcuZ + 0.04 * S],
        [-L.pcuW * 0.5 - 0.14 * S, L.axleY - 0.12 * S, L.pcuZ + 0.12 * S],
        [-L.pcuW * 0.5 - 0.08 * S, L.axleY - 0.22 * S, L.pcuZ + 0.24 * S],
        [-0.24 * S, L.axleY - 0.26 * S, 0.04 * S]
    ];
    const conduitMesh = makeMesh('ion_hv_conduit', makeTaperedTube(conduitPts, 0.026 * S, 14, 8), matCopper);
    animGroup.add(conduitMesh);

    // Port (+X) Circular Pressure Gauge Housing + 256px Circular Decal
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.08, 0],
        [L.rGauge * 1.08, 0.075 * S],
        [L.rGauge * 0.96, 0.085 * S],
        [0, 0.085 * S]
    ], 16);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('ion_pressure_gauge_body', gaugeBodyGeo, matFrame));
    gaugeBody.position.set(L.pcuW * 0.5 - 0.01 * S, L.axleY + 0.12 * S, L.pcuZ + 0.06 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ion_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.85);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.85, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('Xe-PSI', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const gaugeFaceDiam = L.rGauge * 1.72;
    mountSurfaceDecal('ion_pressure_gauge_face', gaugeBody, matGaugeDecal, [gaugeFaceDiam, gaugeFaceDiam], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Hazard & Spec Nameplate Decal on PCU
    const matSpecDecal = makeCanvasDecal('mat_ion_spec_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillStyle = '#181E28';
        for (let x = -32; x < w + 32; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0); ctx2d.lineTo(x + 6, 28); ctx2d.lineTo(x - 16, 28);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 36, w - 16, h - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('ION DRIVE MK-IV', 28, 102, w - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('HALL THRUSTER · 48 kW', 28, 154, w - 56);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('CAUTION: HIGH FLUX PLASMA', 28, 206, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    mountSurfaceDecal('ion_pcu_nameplate', pcuBlock, matSpecDecal, [0.34 * S, 0.17 * S], {
        face: '+x', offsetUV: [-0.06 * S, -0.14 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 5. Energy Core Pivot (Ionization Plasma Chamber & Electrostatic Grid) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.barrelRearZ + 0.74 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));

    const coreDiscGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.66, 0], [L.rNozzle * 0.62, 0.04 * S], [0, 0.04 * S]
    ], 18);
    coreDiscGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('ion_plasma_core_disc', coreDiscGeo, matCore, false)));
    coreDiscGeo.dispose();

    for (const [idx, rRatio] of [0.30, 0.50, 0.68].entries()) {
        const gridGeo = new THREE.TorusGeometry(L.rNozzle * rRatio, 0.011 * S, 6, 18);
        const gridRing = makeMesh(`ion_accel_grid_ring_${idx + 1}`, gridGeo, matRotor);
        gridRing.position.set(0, 0, 0.055 * S);
        corePivot.add(gridRing);
        gridGeo.dispose();
    }

    const lensGeo = new THREE.SphereGeometry(L.rNozzle * 0.62, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.38);
    lensGeo.rotateX(Math.PI * 0.5);
    const plasmaLens = makeMesh('ion_plasma_containment_lens', lensGeo, matGlass, false);
    plasmaLens.position.set(0, 0, -0.10 * S);
    corePivot.add(plasmaLens);
    lensGeo.dispose();

    // ---- 6. Inner Rotary Ion Accelerator Impeller (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const noseGeo = makeLatheProfile([
        [0, -0.05 * S], [0.11 * S, -0.05 * S], [0.10 * S, 0.08 * S], [0.055 * S, 0.16 * S], [0, 0.18 * S]
    ], 14);
    noseGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('ion_rotor_cathode_cone', noseGeo, matRotor)));
    noseGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor * 0.88, 0.020 * S, 8, 20);
    rotorPivot.add(makeMesh('ion_rotor_shroud_ring', rotorRingGeo, matCopper));
    rotorRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.032 * S, L.rRotor * 0.68, 0.075 * S, 0.008 * S, 1, 2.4);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const vane = makeMesh(`ion_rotor_vane_${i + 1}`, vaneGeo, matRotor);
        const rMid = L.rRotor * 0.50;
        vane.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0.01 * S);
        vane.rotation.z = ang + Math.PI * 0.5;
        vane.rotation.y = 0.24;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // ---- 7. Outer Counter-Rotating Magnetic Containment Gimbal (ring_outer_pivot) ----
    if (hasMagneticGimbal) {
        const outerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.gimbalZ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const magRingGeo = new THREE.TorusGeometry(L.rGimbal, 0.036 * S, 10, 24);
        outerPivot.add(markNamedPart(makeMesh('ion_magnetic_field_ring', magRingGeo, matRotor)));
        magRingGeo.dispose();

        const coilLugGeo = makeRoundedBox(0.075 * S, 0.11 * S, 0.12 * S, 0.016 * S, 2, 2.4);
        const pipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
        for (let i = 0; i < finCount; i++) {
            const ang = (i / finCount) * Math.PI * 2;
            const lug = makeMesh(`ion_induction_coil_${i + 1}`, coilLugGeo, matCopper);
            lug.position.set(Math.cos(ang) * L.rGimbal, Math.sin(ang) * L.rGimbal, 0);
            lug.rotation.z = ang + Math.PI * 0.5;
            outerPivot.add(lug);

            const pip = makeMesh(`ion_coil_capacitor_${i + 1}`, pipGeo, matCore, false);
            pip.position.set(Math.cos(ang) * (L.rGimbal + 0.056 * S), Math.sin(ang) * (L.rGimbal + 0.056 * S), 0.03 * S);
            outerPivot.add(pip);
        }
        coilLugGeo.dispose();
        pipGeo.dispose();

        // 4 Static Outer Yoke Pylons anchoring the field envelope to the main barrel (staying clear aft of the rotating plane)
        for (let yk = 0; yk < 4; yk++) {
            const ang = (yk * Math.PI * 0.5) + Math.PI * 0.25;
            const pStart = [
                Math.cos(ang) * (L.rBarrel * 0.98),
                L.axleY + Math.sin(ang) * (L.rBarrel * 0.98),
                L.barrelFrontZ - 0.04 * S
            ];
            const pEnd = [
                Math.cos(ang) * (L.rGimbal + 0.08 * S),
                L.axleY + Math.sin(ang) * (L.rGimbal + 0.08 * S),
                L.gimbalZ - 0.11 * S
            ];
            makeStrutBetween(`ion_gimbal_yoke_${yk + 1}`, pStart, pEnd, [0.032 * S, 0.024 * S], matFrame, {
                embed: 0.02 * S, radialSeg: 8, parent: animGroup
            });
        }
    }

    // ---- 8. Side-Mounted Xenon Propellant Tanks (Optional Structure Knob) ----
    if (hasXenonTanks) {
        const halfT = L.tankLen * 0.5;
        const tankGeo = makeLatheProfile([
            [0, -halfT],
            [L.rTank * 0.65, -halfT + 0.025 * S],
            [L.rTank, -halfT + 0.09 * S],
            [L.rTank, halfT - 0.09 * S],
            [L.rTank * 0.65, halfT - 0.025 * S],
            [0, halfT]
        ], 16);
        tankGeo.rotateX(Math.PI * 0.5);

        const strapGeo = new THREE.TorusGeometry(L.rTank * 1.03, 0.015 * S, 8, 16);
        const bracketGeo = makeRoundedBox(0.18 * S, 0.09 * S, 0.34 * S, 0.016 * S, 2, 2.4);

        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const tank = markNamedPart(makeMesh(`ion_xenon_tank_${sideTag}`, tankGeo, matArmor));
            tank.position.set(sgn * L.tankX, L.tankY, L.tankZ);
            animGroup.add(tank);
            coreNodes.push(tank);

            const bracket = makeMesh(`ion_tank_bracket_${sideTag}`, bracketGeo, matFrame);
            bracket.position.set(sgn * (L.rBarrel + 0.09 * S), L.tankY, L.tankZ);
            animGroup.add(bracket);

            for (const [bIdx, zOff] of [-0.14 * S, 0.14 * S].entries()) {
                const strap = makeMesh(`ion_tank_strap_${sideTag}_${bIdx + 1}`, strapGeo, matCopper);
                strap.position.set(sgn * L.tankX, L.tankY, L.tankZ + zOff);
                animGroup.add(strap);
            }

            const feedPts = [
                [sgn * L.tankX, L.tankY, L.tankZ - halfT + 0.02 * S],
                [sgn * L.tankX, L.tankY - 0.06 * S, L.pcuZ + 0.06 * S],
                [sgn * (L.pcuW * 0.5 - 0.03 * S), L.tankY - 0.10 * S, L.pcuZ + 0.02 * S]
            ];
            const feedPipe = makeMesh(`ion_xenon_feed_pipe_${sideTag}`, makeTaperedTube(feedPts, 0.024 * S, 12, 8), matRotor);
            animGroup.add(feedPipe);
        }
        tankGeo.dispose();
        strapGeo.dispose();
        bracketGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.pcuW * 0.5 + 0.20 * S), L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pcuW * 0.5 + 0.20 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.nozzleTipZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseNodes, { name: 'col_ion_base_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(coreNodes, { name: 'col_ion_engine_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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