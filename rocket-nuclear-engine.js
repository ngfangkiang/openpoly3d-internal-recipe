// Asset: rocket_nuclear_engine | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rocket_nuclear_engine',
    name: 'Rocket Nuclear Engine',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_exhaust', 'reactor_core'],
    sceneTags: ['rocket', 'nuclear', 'engine', 'thruster', 'reactor', 'space', 'propulsion', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasReactorShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital NERVA Core',
            values: { colorway: 'orbital_white', accentColor: '', finCount: 6, hasReactorShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Thruster Pod',
            values: { colorway: 'titanium_slate', accentColor: '', finCount: 4, hasReactorShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Fin Reactor',
            values: { colorway: 'hazard_amber', accentColor: '', finCount: 8, hasReactorShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Cherenkov Ignition',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', finCount: 6, hasReactorShield: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Unshielded Deep-Space Drive',
            values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', finCount: 8, hasReactorShield: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_propellant_tank', 'orbital_docking_collar', 'fusion_cooling_radiator', 'launch_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasReactorShield = options.hasReactorShield !== undefined ? Boolean(options.hasReactorShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasReactorShield, nightMode, scale: S });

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
        orbital_white: { armor: '#E6ECF2', frame: '#3A414A', metal: '#B8C4D0', base: '#282D36', glow: '#00E5FF', trim: '#D4A24C' },
        titanium_slate: { armor: '#525C68', frame: '#2E343E', metal: '#C4CFD9', base: '#20242B', glow: '#FF9E2C', trim: '#C93B4B' },
        hazard_amber: { armor: '#D99B2B', frame: '#323842', metal: '#B8C4D0', base: '#252930', glow: '#00E5FF', trim: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        baseW: 1.56 * S,
        baseH: 0.18 * S,
        baseD: 1.56 * S,
        nozzleExitY: 0.24 * S,
        nozzleThroatY: 1.12 * S,
        rNozzleExit: 0.56 * S,
        rNozzleThroat: 0.24 * S,
        reactorBotY: 1.14 * S,
        reactorTopY: 2.04 * S,
        reactorMidY: 1.59 * S,
        rReactor: 0.44 * S,
        rRotor: 0.54 * S,
        domeTopY: 2.42 * S,
        pumpTopY: 2.52 * S,
        rPump: 0.24 * S,
        portY: 2.18 * S,
        portX: 0.58 * S,
        consoleX: 0.78 * S,
        consoleY: 1.38 * S,
        rGauge: 0.085 * S
    });

    const matBase = makeMat('mat_rne_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_rne_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.26, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rne_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matMetal = makeMat('mat_rne_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_rne_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_rne_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_rne_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matCore = makeMat('mat_rne_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_rne_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = '#1D222B';
        for (let i = -2; i < 10; i++) {
            const x0 = i * (w * 0.14);
            ctx2d.beginPath();
            ctx2d.moveTo(x0, 0);
            ctx2d.lineTo(x0 + w * 0.07, 0);
            ctx2d.lineTo(x0 + w * 0.02, h * 0.18);
            ctx2d.lineTo(x0 - w * 0.05, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x0, h * 0.82);
            ctx2d.lineTo(x0 + w * 0.07, h * 0.82);
            ctx2d.lineTo(x0 + w * 0.02, h);
            ctx2d.lineTo(x0 - w * 0.05, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        const cx = w * 0.28;
        const cy = h * 0.50;
        const rad = h * 0.22;
        ctx2d.fillStyle = '#F2B705';
        for (let k = 0; k < 3; k++) {
            const a0 = k * (Math.PI * 2 / 3) - Math.PI / 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.arc(cx, cy, rad, a0, a0 + Math.PI / 3);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D222B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2B705';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NTR-09', w * 0.48, h * 0.42, w * 0.46);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('CORE ACTIVE', w * 0.48, h * 0.62, w * 0.46);
    }, {
        width: 512, height: 256, roughness: 0.48, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_rne_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            const r0 = w * 0.31;
            const r1 = w * 0.39;
            ctx2d.strokeStyle = i >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MPa', cx, cy + h * 0.24, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rne_armor) matByName.mat_rne_armor.color.set(p.armor);
        if (matByName.mat_rne_frame) matByName.mat_rne_frame.color.set(p.frame);
        if (matByName.mat_rne_metal) matByName.mat_rne_metal.color.set(p.metal);
        if (matByName.mat_rne_trim) matByName.mat_rne_trim.color.set(p.trim);
        if (matByName.mat_rne_rotor) matByName.mat_rne_rotor.color.set(p.metal);
        if (matByName.mat_rne_base) matByName.mat_rne_base.color.set(p.base);
        if (matByName.mat_rne_core) {
            matByName.mat_rne_core.color.set(g);
            setDayEmissive(matByName.mat_rne_core, g, 0.35);
            setNightEmissive(matByName.mat_rne_core, g, 1.65);
        }
    });

    // 1. Test-Stand Plinth & Blast Deflector Base
    const basePlinth = markNamedPart(makeMesh(
        'rne_test_stand_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const blastRingGeo = makeLatheProfile([
        [0, 0],
        [0.64 * S, 0],
        [0.66 * S, 0.06 * S],
        [0.54 * S, 0.06 * S],
        [0.44 * S, 0.02 * S],
        [0, 0.02 * S]
    ], lodSeg(20, 14));
    const blastRing = markNamedPart(makeMesh('rne_blast_deflector_ring', blastRingGeo, matFrame));
    blastRing.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(blastRing);
    blastRingGeo.dispose();

    const padGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.04 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`rne_anchor_pad_${tag}`, padGeo, matFrame);
            pad.position.set(sx * 0.60 * S, L.baseH + 0.025 * S, sz * 0.60 * S);
            const bolt = makeMesh(`rne_anchor_bolt_${tag}`, boltGeo, matTrim);
            bolt.position.set(sx * 0.60 * S, L.baseH + 0.065 * S, sz * 0.60 * S);
            animGroup.add(pad, bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Watertight De Laval Regenerative Bell Nozzle + Thrust Struts
    const nozzleGeo = makeLatheProfile([
        [0, L.nozzleThroatY + 0.04 * S],
        [L.rNozzleThroat + 0.05 * S, L.nozzleThroatY + 0.04 * S],
        [L.rNozzleThroat + 0.02 * S, L.nozzleThroatY - 0.08 * S],
        [0.34 * S, 0.86 * S],
        [0.48 * S, 0.56 * S],
        [L.rNozzleExit, L.nozzleExitY + 0.04 * S],
        [L.rNozzleExit + 0.025 * S, L.nozzleExitY],
        [L.rNozzleExit - 0.055 * S, L.nozzleExitY],
        [0.42 * S, 0.56 * S],
        [0.27 * S, 0.86 * S],
        [L.rNozzleThroat - 0.045 * S, L.nozzleThroatY - 0.06 * S],
        [0, L.nozzleThroatY - 0.06 * S]
    ], lodSeg(24, 16));
    const nozzleMesh = markNamedPart(makeMesh('rne_bell_nozzle', nozzleGeo, matFrame));
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    const hoopHeights = [0.38, 0.60, 0.82];
    const hoopRadii = [0.535, 0.468, 0.362];
    for (let i = 0; i < hoopHeights.length; i++) {
        const hoopGeo = new THREE.TorusGeometry(hoopRadii[i] * S, 0.022 * S, 8, lodSeg(24, 16));
        hoopGeo.rotateX(Math.PI * 0.5);
        const hoop = makeMesh(`rne_nozzle_cooling_hoop_${i + 1}`, hoopGeo, matMetal);
        hoop.position.set(0, hoopHeights[i] * S, 0);
        animGroup.add(hoop);
        hoopGeo.dispose();
    }

    const throatPlasmaGeo = makeLatheProfile([
        [0, 0.84 * S],
        [0.19 * S, 0.86 * S],
        [0.16 * S, 1.02 * S],
        [0, 1.05 * S]
    ], lodSeg(14, 10));
    const throatPlasma = makeMesh('rne_nozzle_throat_glow', throatPlasmaGeo, matCore, false);
    animGroup.add(throatPlasma);
    throatPlasmaGeo.dispose();

    const strutAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < strutAngles.length; i++) {
        const ang = strutAngles[i];
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `rne_thrust_strut_${i + 1}`,
            [ca * 0.60 * S, L.baseH + 0.03 * S, sa * 0.60 * S],
            [ca * 0.38 * S, L.reactorBotY + 0.06 * S, sa * 0.38 * S],
            [0.042 * S, 0.036 * S],
            matMetal,
            { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // 3. Pressurized Nuclear Reactor Vessel & Containment Flanges
    const reactorGeo = makeLatheProfile([
        [0, L.reactorBotY - 0.02 * S],
        [L.rReactor + 0.06 * S, L.reactorBotY - 0.02 * S],
        [L.rReactor + 0.06 * S, L.reactorBotY + 0.08 * S],
        [L.rReactor, L.reactorBotY + 0.10 * S],
        [L.rReactor, L.reactorTopY - 0.09 * S],
        [L.rReactor + 0.06 * S, L.reactorTopY - 0.07 * S],
        [L.rReactor + 0.06 * S, L.reactorTopY + 0.03 * S],
        [0, L.reactorTopY + 0.03 * S]
    ], lodSeg(24, 16));
    const reactorVessel = markNamedPart(makeMesh('rne_reactor_vessel', reactorGeo, matArmor));
    animGroup.add(reactorVessel);
    reactorGeo.dispose();

    const flangeBoltGeo = makeRoundedBox(0.038 * S, 0.032 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    const flangeBoltCount = 8;
    for (let b = 0; b < flangeBoltCount; b++) {
        const ang = (b / flangeBoltCount) * Math.PI * 2;
        const bx = Math.cos(ang) * (L.rReactor + 0.032 * S);
        const bz = Math.sin(ang) * (L.rReactor + 0.032 * S);
        const topBolt = makeMesh(`rne_flange_bolt_top_${b + 1}`, flangeBoltGeo, matTrim);
        topBolt.position.set(bx, L.reactorTopY + 0.042 * S, bz);
        topBolt.rotation.y = -ang;
        const botBolt = makeMesh(`rne_flange_bolt_bot_${b + 1}`, flangeBoltGeo, matTrim);
        botBolt.position.set(bx, L.reactorBotY - 0.032 * S, bz);
        botBolt.rotation.y = -ang;
        animGroup.add(topBolt, botBolt);
    }
    flangeBoltGeo.dispose();

    // 4. Recessed Core Viewport Bays (+Z Front & -Z Back) + Standard `core_pivot`
    const bayFront = markNamedPart(makeMesh(
        'rne_viewport_bay_front',
        makeRecessedPanel(0.32 * S, 0.42 * S, 0.12 * S, 0.045 * S, 0.065 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    bayFront.position.set(0, L.reactorMidY, L.rReactor + 0.025 * S);
    animGroup.add(bayFront);

    const glassFront = makeMesh('rne_viewport_glass_front', makeRoundedBox(0.22 * S, 0.32 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlass, false);
    glassFront.position.set(0, L.reactorMidY, L.rReactor + 0.056 * S);
    animGroup.add(glassFront);

    const bayRear = markNamedPart(makeMesh(
        'rne_rear_heat_exchanger',
        makeRecessedPanel(0.36 * S, 0.46 * S, 0.12 * S, 0.048 * S, 0.065 * S, 0.012 * S, { upAxis: '-z' }),
        matFrame
    ));
    bayRear.position.set(0, L.reactorMidY, -(L.rReactor + 0.025 * S));
    animGroup.add(bayRear);

    const rearLouvreGeo = makeRoundedBox(0.24 * S, 0.028 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let r = 0; r < 5; r++) {
        const louvre = makeMesh(`rne_rear_louvre_${r + 1}`, rearLouvreGeo, matMetal);
        louvre.position.set(0, L.reactorMidY - 0.14 * S + r * 0.07 * S, -(L.rReactor + 0.052 * S));
        animGroup.add(louvre);
    }
    rearLouvreGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.reactorMidY, L.rReactor + 0.028 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.85 }
    }));
    const fuelRodGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.022 * S, -0.14 * S],
        [0.022 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 10);
    for (let k = -1; k <= 1; k++) {
        const rod = makeMesh(`rne_cherenkov_rod_${k + 2}`, fuelRodGeo, matCore, false);
        rod.position.set(k * 0.058 * S, 0, 0);
        corePivot.add(rod);
    }
    fuelRodGeo.dispose();

    // Front hazard nameplate below viewport
    const plateHost = makeMesh(
        'rne_hazard_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.5)),
        matFrame
    );
    plateHost.position.set(0, L.reactorBotY + 0.17 * S, L.rReactor + 0.012 * S);
    animGroup.add(plateHost);
    mountSurfaceDecal('rne_hazard_decal_mesh', plateHost, matHazardDecal, [0.32 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Rotating Centrifuge Cooling Ring (`rotor_pivot` - Y-axis with radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.reactorTopY - 0.16 * S, 0], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.032 * S, 8, lodSeg(24, 16));
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('rne_centrifuge_ring', rotorRingGeo, matRotor)));
    rotorRingGeo.dispose();

    const vaneGeo = makeRoundedBox(0.05 * S, 0.075 * S, 0.11 * S, 0.009 * S, 1, 2.5);
    for (let v = 0; v < 8; v++) {
        const ang = (v / 8) * Math.PI * 2;
        const vane = makeMesh(`rne_centrifuge_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(Math.cos(ang) * (L.rRotor - 0.04 * S), 0, Math.sin(ang) * (L.rRotor - 0.04 * S));
        vane.rotation.y = -ang + 0.25;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Radial Aerospace Radiator Fins (Driven by `finCount`: 4, 6, or 8)
    const finPts = [
        [0, -0.34 * S],
        [0.24 * S, -0.26 * S],
        [0.27 * S, 0.18 * S],
        [0.14 * S, 0.34 * S],
        [0, 0.34 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let f = 0; f < L.finCount; f++) {
        const ang = (f / L.finCount) * Math.PI * 2 + Math.PI / L.finCount;
        const fin = makeMesh(`rne_radiator_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(Math.cos(ang) * (L.rReactor - 0.025 * S), L.reactorMidY - 0.06 * S, Math.sin(ang) * (L.rReactor - 0.025 * S));
        fin.rotation.y = -ang;
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 7. Upper Gimbal Dome, Turbopump Cog (`gear_pivot`), & Propellant Ports
    const domeGeo = makeLatheProfile([
        [0, L.reactorTopY + 0.01 * S],
        [L.rReactor - 0.02 * S, L.reactorTopY + 0.01 * S],
        [L.rReactor - 0.04 * S, L.reactorTopY + 0.16 * S],
        [0.32 * S, L.domeTopY - 0.08 * S],
        [0.22 * S, L.domeTopY],
        [0, L.domeTopY]
    ], lodSeg(20, 14));
    const upperDome = markNamedPart(makeMesh('rne_upper_pressure_dome', domeGeo, matFrame));
    animGroup.add(upperDome);
    domeGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.pumpTopY, 0], {
        role: 'turbopump_impeller', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rPump, L.rPump * 0.78, 0.45), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('rne_turbopump_impeller', cogGeo, matRotor)));
    cogGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, -0.04 * S],
        [0.10 * S, -0.04 * S],
        [0.10 * S, 0.07 * S],
        [0.06 * S, 0.11 * S],
        [0, 0.11 * S]
    ], 12);
    gearPivot.add(makeMesh('rne_turbopump_cap', capGeo, matTrim));
    capGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S],
        [0.095 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`rne_propellant_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.16 * S), L.portY, 0);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    // Status Beacon on upper dome rear-left shoulder
    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [0.065 * S, 0.035 * S],
        [0.048 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 10);
    const beaconBase = makeMesh('rne_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.24 * S, L.domeTopY - 0.06 * S, -0.22 * S);
    const beaconGlobe = makeMesh('rne_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matCore, false);
    beaconGlobe.position.set(-0.24 * S, L.domeTopY + 0.01 * S, -0.22 * S);
    animGroup.add(beaconBase, beaconGlobe);
    beaconBaseGeo.dispose();

    // 8. Structure Knob: Radiation Shadow Shield, Cryo Feed Pipes & Asymmetric Telemetry Console
    if (hasReactorShield) {
        const shieldGeo = makeLatheProfile([
            [0, L.reactorTopY + 0.01 * S],
            [L.rReactor + 0.11 * S, L.reactorTopY + 0.01 * S],
            [L.rReactor + 0.13 * S, L.reactorTopY + 0.09 * S],
            [L.rReactor + 0.04 * S, L.reactorTopY + 0.16 * S],
            [0, L.reactorTopY + 0.16 * S]
        ], lodSeg(20, 14));
        const shadowShield = markNamedPart(makeMesh('rne_radiation_shadow_shield', shieldGeo, matArmor));
        animGroup.add(shadowShield);
        shieldGeo.dispose();

        // Twin curved cryogenic LH2 feed pipes on rear-left and rear-right flanks (clear of rotor sweep)
        for (const sgn of [-1, 1]) {
            const pipePts = [
                [sgn * 0.34 * S, L.portY - 0.02 * S, -0.18 * S],
                [sgn * 0.56 * S, L.reactorTopY - 0.05 * S, -0.34 * S],
                [sgn * 0.58 * S, L.reactorMidY, -0.36 * S],
                [sgn * 0.44 * S, L.reactorBotY - 0.06 * S, -0.24 * S],
                [sgn * 0.32 * S, 0.86 * S, -0.18 * S]
            ];
            const pipeGeo = makeTaperedTube(pipePts, [0.034 * S, 0.036 * S, 0.036 * S, 0.034 * S, 0.030 * S], 18, 10);
            const pipeMesh = makeMesh(`rne_cryo_feed_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matTrim);
            animGroup.add(pipeMesh);
            pipeGeo.dispose();
        }

        // Asymmetric +X Telemetry & Pressure-Gauge Console (strictly outside rotor sweep rRotor=0.54*S)
        makeStrutBetween(
            'rne_console_mount_arm',
            [L.rReactor - 0.02 * S, L.consoleY - 0.14 * S, 0.08 * S],
            [L.consoleX, L.consoleY - 0.14 * S, 0.08 * S],
            0.038 * S,
            matFrame,
            { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
        makeStrutBetween(
            'rne_console_lower_brace',
            [0.54 * S, L.baseH + 0.02 * S, 0.12 * S],
            [L.consoleX, L.consoleY - 0.16 * S, 0.08 * S],
            0.032 * S,
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const consoleBox = markNamedPart(makeMesh(
            'rne_telemetry_console',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.32 * S, 0.18 * S, 0.022 * S, 2, 2.5)),
            matFrame
        ));
        consoleBox.position.set(L.consoleX, L.consoleY, 0.08 * S);
        animGroup.add(consoleBox);

        const dialPodGeo = makeLatheProfile([
            [0, 0],
            [L.rGauge + 0.018 * S, 0],
            [L.rGauge + 0.018 * S, 0.038 * S],
            [L.rGauge, 0.045 * S],
            [0, 0.045 * S]
        ], 18);
        dialPodGeo.rotateX(Math.PI * 0.5);
        const dialPod = makeMesh('rne_pressure_dial_pod', dialPodGeo, matMetal);
        dialPod.position.set(L.consoleX, L.consoleY + 0.04 * S, 0.165 * S);
        animGroup.add(dialPod);
        dialPodGeo.dispose();

        mountSurfaceDecal('rne_pressure_gauge_face', dialPod, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const consoleLed = makeMesh('rne_console_status_led', new THREE.SphereGeometry(0.024 * S, 8, 8), matCore, false);
        consoleLed.position.set(L.consoleX + 0.06 * S, L.consoleY - 0.09 * S, 0.172 * S);
        animGroup.add(consoleLed);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.nozzleExitY, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(basePlinth, { name: 'col_rne_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nozzleMesh, { name: 'col_rne_nozzle', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([reactorVessel, upperDome], { name: 'col_rne_reactor', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });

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