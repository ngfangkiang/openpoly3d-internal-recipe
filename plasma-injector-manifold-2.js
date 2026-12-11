// Asset: plasma_injector_manifold | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'plasma_injector_manifold',
    name: 'Plasma Injector Manifold',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'plasma_core'],
    sceneTags: ['plasma', 'injector', 'manifold', 'sci-fi', 'space', 'machinery', 'reactor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        injectorCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasContainmentRings: { type: 'boolean', group: 'structure', default: true },
        hasPressureConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Quad-Injector',
            values: { colorway: 'orbital_white', accentColor: '', injectorCount: 4, hasContainmentRings: true, hasPressureConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Tri-Feed Core',
            values: { colorway: 'industrial_hazard', accentColor: '', injectorCount: 3, hasContainmentRings: false, hasPressureConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Penta-Manifold',
            values: { colorway: 'deep_cobalt', accentColor: '', injectorCount: 5, hasContainmentRings: true, hasPressureConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Ignition',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', injectorCount: 4, hasContainmentRings: true, hasPressureConsole: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Hazard Tri-Injector Rig',
            values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', injectorCount: 3, hasContainmentRings: true, hasPressureConsole: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cryo_coolant_pump_unit', 'fusion_capacitor_bank', 'orbital_telemetry_console', 'magnetic_conduit_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const injectorCount = clampInt(options.injectorCount, 3, 5, 4);
    const hasContainmentRings = options.hasContainmentRings !== undefined ? Boolean(options.hasContainmentRings) : true;
    const hasPressureConsole = options.hasPressureConsole !== undefined ? Boolean(options.hasPressureConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, injectorCount, hasContainmentRings, hasPressureConsole, nightMode, scale: S });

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
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', rotor: '#B8C4D0', brass: '#D4A24C', base: '#252932', conduit: '#495260', glow: '#00E5FF' },
        industrial_hazard: { housing: '#D49A3A', frame: '#333942', rotor: '#B8C4D0', brass: '#C87D32', base: '#22262E', conduit: '#3E4652', glow: '#FF9E2C' },
        deep_cobalt: { housing: '#2F5FA8', frame: '#2C333E', rotor: '#CBD6E2', brass: '#D4A24C', base: '#1E232B', conduit: '#3A4556', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        injectorCount,
        baseW: 1.56 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        deckW: 1.38 * S,
        deckH: 0.08 * S,
        deckD: 1.12 * S,
        deckTopY: 0.24 * S,
        drumH: 0.34 * S,
        rDrum: 0.44 * S,
        portY: 0.41 * S,
        portHalfSpan: 0.72 * S,
        rotorY: 0.62 * S,
        rRotor: 0.34 * S,
        chamberBotY: 0.68 * S,
        chamberTopY: 1.34 * S,
        chamberMidY: 1.01 * S,
        rGlass: 0.25 * S,
        rCore: 0.095 * S,
        rRingIn: 0.31 * S,
        rRingOut: 0.37 * S,
        rArchOuter: 0.50 * S,
        crownY: 1.44 * S,
        rCrown: 0.36 * S,
        apexY: 1.66 * S,
        consoleX: 0.58 * S,
        consoleZ: 0.34 * S,
        rGauge: 0.085 * S
    });

    const matBase = makeMat('mat_pim_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_pim_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_pim_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_pim_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_pim_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matConduit = makeMat('mat_pim_conduit', 'secondary_trim', {
        color: pal.conduit, roughness: 0.64, metalness: 0.16, microKind: 'carbon_weave'
    });
    const matGlass = makeMat('mat_pim_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPlasma = makeMat('mat_pim_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matPlasma, { pulseHz: 1.25, pulseAmpRange: [0.75, 1.18] });

    const matNameplate = makeCanvasDecal('mat_pim_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D49A3A';
        for (let i = -h; i < w + h; i += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 18, 0);
            ctx2d.lineTo(i - 6, 26); ctx2d.lineTo(i - 24, 26);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(10, 34, w - 20, h - 44);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PLASMA INJECTOR', w * 0.5, 76, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('MK-IV MANIFOLD · 4.8 TW', w * 0.5, 112, w - 32);
    }, {
        width: 256, height: 140, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matTelemetry = makeCanvasDecal('mat_pim_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3348';
        ctx2d.lineWidth = 2;
        for (let x = 32; x < w; x += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(x, 12); ctx2d.lineTo(x, h - 12); ctx2d.stroke();
        }
        for (let y = 32; y < h; y += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(12, y); ctx2d.lineTo(w - 12, y); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        for (let x = 18; x <= w - 18; x += 8) {
            const t = (x - 18) / (w - 36);
            const y = h * 0.54 + Math.sin(t * Math.PI * 4) * (h * 0.22) * Math.sin(t * Math.PI);
            if (x === 18) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('FLUX 98.4%', 20, 36, w - 40);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('PSI 1420', 20, h - 18, w - 40);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGaugeDial = makeCanvasDecal('mat_pim_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = '#141A24';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.62, cy - r * 0.44); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pim_housing) matByName.mat_pim_housing.color.set(p.housing);
        if (matByName.mat_pim_frame) matByName.mat_pim_frame.color.set(p.frame);
        if (matByName.mat_pim_rotor) matByName.mat_pim_rotor.color.set(p.rotor);
        if (matByName.mat_pim_brass) matByName.mat_pim_brass.color.set(p.brass);
        if (matByName.mat_pim_base) matByName.mat_pim_base.color.set(p.base);
        if (matByName.mat_pim_conduit) matByName.mat_pim_conduit.color.set(p.conduit);
        if (matByName.mat_pim_plasma) {
            matByName.mat_pim_plasma.color.set(g);
            setDayEmissive(matByName.mat_pim_plasma, g, 0.45);
            setNightEmissive(matByName.mat_pim_plasma, g, 1.65);
        }
        for (const dn of ['mat_pim_nameplate', 'mat_pim_telemetry', 'mat_pim_gauge_dial']) {
            if (matByName[dn]) {
                setDayEmissive(matByName[dn], g, 0.25);
                setNightEmissive(matByName[dn], g, 1.25);
            }
        }
    });

    // 1. Heavy Isolation Plinth & Stepped Deck
    const basePlinth = markNamedPart(makeMesh('pim_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.4)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const upperDeck = markNamedPart(makeMesh('pim_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.45)), matFrame));
    upperDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(upperDeck);

    const anchorPadGeo = makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.014 * S, 1, 2.5);
    const hexBoltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.baseW * 0.42);
            const pz = sz * (L.baseD * 0.40);
            const pad = makeMesh(`pim_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matFrame);
            pad.position.set(px, L.baseH + 0.015 * S, pz);
            const bolt = makeMesh(`pim_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hexBoltGeo, matBrass);
            bolt.position.set(px, L.baseH + 0.038 * S, pz);
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    hexBoltGeo.dispose();

    // 2. Lower Manifold Distribution Drum & Front Inspection Bay
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.06, 0.06 * S],
        [L.rDrum, 0.09 * S],
        [L.rDrum, L.drumH - 0.05 * S],
        [L.rDrum * 0.90, L.drumH],
        [0, L.drumH]
    ], 20));
    const manifoldDrum = markNamedPart(makeMesh('pim_manifold_drum', drumGeo, matHousing));
    manifoldDrum.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(manifoldDrum);

    const frontBay = markNamedPart(makeMesh('pim_front_bay', bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.24 * S, 0.14 * S, 0.032 * S, 0.028 * S, 0.008 * S, { face: '+z' })), matFrame));
    frontBay.position.set(0, L.deckTopY + 0.14 * S, L.rDrum * 0.92);
    animGroup.add(frontBay);

    mountSurfaceDecal('pim_front_nameplate', frontBay, matNameplate, [0.34 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Left & Right Standard Flanged Pipe Ports (port_a, port_b)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.145 * S, 0],
        [0.145 * S, 0.22 * S],
        [0.185 * S, 0.23 * S],
        [0.185 * S, 0.29 * S],
        [0.125 * S, 0.29 * S],
        [0.125 * S, 0.34 * S],
        [0, 0.34 * S]
    ], 16);
    const flangeBoltGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'a' : 'b';
        const portMesh = markNamedPart(makeMesh(`pim_pipe_port_${tag}`, portGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDrum - 0.06 * S), L.portY, 0);
        animGroup.add(portMesh);

        for (let b = 0; b < 4; b++) {
            const ang = (b + 0.5) * Math.PI * 0.5;
            const fb = makeMesh(`pim_flange_bolt_${tag}_${b + 1}`, flangeBoltGeo, matBrass);
            fb.rotation.z = -sgn * Math.PI * 0.5;
            fb.position.set(
                sgn * (L.rDrum - 0.06 * S + 0.285 * S),
                L.portY + Math.cos(ang) * 0.155 * S,
                Math.sin(ang) * 0.155 * S
            );
            animGroup.add(fb);
        }
    }
    portGeo.dispose();
    flangeBoltGeo.dispose();

    // 4. Rear Cryogenic Heat-Exchanger & Accumulator Canisters (Back-3/4 Polish)
    const rearRad = markNamedPart(makeMesh('pim_rear_radiator', bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.52 * S, 0.24 * S, 0.028 * S, 2, 2.5)), matFrame));
    rearRad.position.set(0, L.deckTopY + 0.24 * S, -0.44 * S);
    animGroup.add(rearRad);

    const finGeo = makeRoundedBox(0.58 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`pim_rear_fin_${f + 1}`, finGeo, matRotor);
        fin.position.set(0, L.deckTopY + 0.09 * S + f * 0.082 * S, -0.56 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const canisterGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.03 * S], [0.095 * S, 0.42 * S],
        [0.072 * S, 0.47 * S], [0.042 * S, 0.50 * S], [0, 0.50 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const cx = sx * 0.42 * S;
        const cz = -0.38 * S;
        const tank = markNamedPart(makeMesh(`pim_cryo_canister_${sx > 0 ? 'l' : 'r'}`, canisterGeo, matHousing));
        tank.position.set(cx, L.deckTopY - 0.015 * S, cz);
        animGroup.add(tank);

        const returnPipeGeo = makeTaperedTube([
            [cx, L.deckTopY + 0.46 * S, cz],
            [cx, L.deckTopY + 0.58 * S, cz + 0.05 * S],
            [sx * 0.30 * S, L.deckTopY + 0.54 * S, -0.22 * S],
            [sx * 0.24 * S, L.deckTopY + 0.30 * S, -0.18 * S]
        ], 0.026 * S, 12, 8);
        animGroup.add(makeMesh(`pim_cryo_pipe_${sx > 0 ? 'l' : 'r'}`, returnPipeGeo, matConduit));
    }
    canisterGeo.dispose();

    // 5. Rotary Injector Impeller (rotor_pivot, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRotor, L.rRotor * 0.80, 0.46), 0.075 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('pim_rotor_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const rotorHubGeo = makeLatheProfile([[0, -0.055 * S], [0.16 * S, -0.055 * S], [0.16 * S, 0.055 * S], [0, 0.055 * S]], 14);
    rotorPivot.add(makeMesh('pim_rotor_hub', rotorHubGeo, matFrame));
    rotorHubGeo.dispose();

    const vaneGeo = makeRoundedBox(0.032 * S, 0.055 * S, 0.14 * S, 0.008 * S, 1, 2.5);
    for (let v = 0; v < 6; v++) {
        const ang = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`pim_rotor_vane_${v + 1}`, vaneGeo, matBrass);
        vane.position.set(Math.sin(ang) * 0.21 * S, 0.02 * S, Math.cos(ang) * 0.21 * S);
        vane.rotation.y = ang + 0.35;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 6. Central Plasma Core (core_pivot) & Borosilicate Containment Chamber
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.9 }
    }));

    const coreH = (L.chamberTopY - L.chamberBotY) * 0.86;
    const coreGeo = makeLatheProfile([
        [0, -coreH * 0.5],
        [L.rCore * 0.55, -coreH * 0.46],
        [L.rCore * 1.15, -coreH * 0.22],
        [L.rCore * 0.82, 0],
        [L.rCore * 1.15, coreH * 0.22],
        [L.rCore * 0.55, coreH * 0.46],
        [0, coreH * 0.5]
    ], 16);
    corePivot.add(markNamedPart(makeMesh('pim_plasma_core', coreGeo, matPlasma, false)));
    coreGeo.dispose();

    const helixGeo = wrapRibbonOnSurface(L.rCore * 1.28, -coreH * 0.38, coreH * 0.38, {
        turns: 2.5, samples: 28, thickness: 0.014 * S, width: 0.024 * S, profile: 'strap'
    });
    corePivot.add(makeMesh('pim_core_helix', helixGeo, matBrass));

    const glassGeo = makeLatheProfile([
        [0, L.chamberBotY - 0.02 * S],
        [L.rGlass, L.chamberBotY - 0.02 * S],
        [L.rGlass, L.chamberTopY + 0.02 * S],
        [0, L.chamberTopY + 0.02 * S]
    ], 24);
    const glassMesh = markNamedPart(makeMesh('pim_containment_glass', glassGeo, matGlass, false));
    glassMesh.renderOrder = 4;
    animGroup.add(glassMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGlass + 0.055 * S, -0.045 * S], [L.rGlass + 0.068 * S, 0],
        [L.rGlass + 0.055 * S, 0.045 * S], [0, 0.045 * S]
    ], 20);
    const botCollar = makeMesh('pim_chamber_collar_bot', collarGeo, matFrame);
    botCollar.position.set(0, L.chamberBotY, 0);
    const topCollar = makeMesh('pim_chamber_collar_top', collarGeo, matFrame);
    topCollar.position.set(0, L.chamberTopY, 0);
    animGroup.add(botCollar, topCollar);
    collarGeo.dispose();

    // 7. Upper Pressure Crown & Apex Purge Vent
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCrown, 0],
        [L.rCrown * 1.04, 0.08 * S],
        [L.rCrown * 0.86, 0.16 * S],
        [L.rCrown * 0.52, 0.22 * S],
        [L.rCrown * 0.44, 0.30 * S],
        [0, 0.30 * S]
    ], 20));
    const upperCrown = markNamedPart(makeMesh('pim_upper_crown', crownGeo, matHousing));
    upperCrown.position.set(0, L.chamberTopY + 0.02 * S, 0);
    animGroup.add(upperCrown);

    const ventRingGeo = new THREE.TorusGeometry(0.14 * S, 0.022 * S, 8, 16);
    ventRingGeo.rotateX(Math.PI * 0.5);
    const ventRing = makeMesh('pim_apex_vent_ring', ventRingGeo, matBrass);
    ventRing.position.set(0, L.apexY - 0.02 * S, 0);
    animGroup.add(ventRing);
    ventRingGeo.dispose();

    // 8. Radial Plasma Injector Arches & Nozzles (Controlled by injectorCount: 3..5)
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.058 * S, 0], [0.058 * S, 0.07 * S],
        [0.042 * S, 0.12 * S], [0.028 * S, 0.17 * S], [0, 0.17 * S]
    ], 12);
    const tipGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    const phaseOffset = Math.PI * 0.25;
    for (let i = 0; i < L.injectorCount; i++) {
        const ang = phaseOffset + (i / L.injectorCount) * Math.PI * 2;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);

        const archGeo = makeTaperedTube([
            [sn * (L.rDrum * 0.88), L.deckTopY + 0.26 * S, cs * (L.rDrum * 0.88)],
            [sn * L.rArchOuter, L.chamberBotY + 0.04 * S, cs * L.rArchOuter],
            [sn * (L.rArchOuter + 0.02 * S), L.chamberMidY, cs * (L.rArchOuter + 0.02 * S)],
            [sn * (L.rArchOuter - 0.03 * S), L.chamberTopY + 0.02 * S, cs * (L.rArchOuter - 0.03 * S)],
            [sn * (L.rCrown * 0.84), L.crownY + 0.02 * S, cs * (L.rCrown * 0.84)]
        ], [0.046 * S, 0.042 * S, 0.038 * S, 0.038 * S, 0.044 * S], 16, 10);
        animGroup.add(markNamedPart(makeMesh(`pim_injector_arch_${i + 1}`, archGeo, matConduit)));

        const nozzle = makeMesh(`pim_injector_nozzle_${i + 1}`, nozzleGeo, matBrass);
        nozzle.position.set(sn * (L.rArchOuter - 0.01 * S), L.chamberMidY, cs * (L.rArchOuter - 0.01 * S));
        nozzle.lookAt(0, L.chamberMidY, 0);
        nozzle.rotateX(Math.PI * 0.5);
        animGroup.add(nozzle);

        const tip = makeMesh(`pim_injector_tip_${i + 1}`, tipGeo, matPlasma, false);
        tip.position.set(sn * (L.rArchOuter - 0.175 * S), L.chamberMidY, cs * (L.rArchOuter - 0.175 * S));
        animGroup.add(tip);
    }
    nozzleGeo.dispose();
    tipGeo.dispose();

    // 9. Optional Counter-Rotating Magnetic Containment Rings (hasContainmentRings)
    if (hasContainmentRings) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.chamberMidY - 0.14 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringInGeo = new THREE.TorusGeometry(L.rRingIn, 0.024 * S, 10, 24);
        ringInGeo.rotateX(Math.PI * 0.5);
        ringInnerPivot.add(markNamedPart(makeMesh('pim_containment_ring_in', ringInGeo, matRotor)));
        ringInGeo.dispose();

        const nodeGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.010 * S, 1, 2.5);
        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2;
            const em = makeMesh(`pim_ring_in_node_${k + 1}`, nodeGeo, matBrass);
            em.position.set(Math.sin(ang) * L.rRingIn, 0, Math.cos(ang) * L.rRingIn);
            ringInnerPivot.add(em);
        }

        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.chamberMidY + 0.14 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringOutGeo = new THREE.TorusGeometry(L.rRingOut, 0.022 * S, 10, 24);
        ringOutGeo.rotateX(Math.PI * 0.5);
        ringOuterPivot.add(markNamedPart(makeMesh('pim_containment_ring_out', ringOutGeo, matRotor)));
        ringOutGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const em = makeMesh(`pim_ring_out_node_${k + 1}`, nodeGeo, matFrame);
            em.position.set(Math.sin(ang) * L.rRingOut, 0, Math.cos(ang) * L.rRingOut);
            ringOuterPivot.add(em);
        }
        nodeGeo.dispose();
    }

    // 10. Optional Asymmetric Side Telemetry & Pressure Console (hasPressureConsole)
    let consoleHousing = null;
    if (hasPressureConsole) {
        const ped = makeStrutBetween('pim_console_pedestal', [L.consoleX, L.deckTopY - 0.02 * S, L.consoleZ], [L.consoleX, L.deckTopY + 0.56 * S, L.consoleZ + 0.04 * S], 0.052 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        markNamedPart(ped);

        consoleHousing = markNamedPart(makeMesh('pim_console_housing', bakeConvexEdgeHighlight(makeRecessedPanel(0.32 * S, 0.26 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.008 * S, { face: '+z' })), matHousing));
        consoleHousing.position.set(L.consoleX, L.deckTopY + 0.64 * S, L.consoleZ + 0.06 * S);
        animGroup.add(consoleHousing);

        mountSurfaceDecal('pim_telemetry_screen', consoleHousing, matTelemetry, [0.24 * S, 0.18 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });

        const gaugeBodyGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S],
            [L.rGauge * 0.88, 0.045 * S], [0, 0.045 * S]
        ], 18);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('pim_pressure_gauge_body', gaugeBodyGeo, matBrass));
        gaugeHousing.position.set(L.consoleX - 0.08 * S, L.deckTopY + 0.84 * S, L.consoleZ + 0.07 * S);
        animGroup.add(gaugeHousing);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('pim_pressure_gauge_dial', gaugeHousing, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const beaconDome = makeMesh('pim_console_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matPlasma, false);
        beaconDome.position.set(L.consoleX + 0.09 * S, L.deckTopY + 0.80 * S, L.consoleZ + 0.06 * S);
        animGroup.add(beaconDome);

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.consoleX + 0.19 * S, L.deckTopY + 0.64 * S, L.consoleZ + 0.06 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(0.085 * S, 0.015 * S, 8, 16);
        valveRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('pim_shutoff_valve_rim', valveRimGeo, matBrass));
        valveRimGeo.dispose();
        const spokeGeo = makeRoundedBox(0.016 * S, 0.16 * S, 0.016 * S, 0.004 * S, 1, 2.5);
        const spA = makeMesh('pim_shutoff_spoke_a', spokeGeo, matFrame);
        const spB = makeMesh('pim_shutoff_spoke_b', spokeGeo, matFrame);
        spB.rotation.x = Math.PI * 0.5;
        valvePivot.add(spA, spB);
        spokeGeo.dispose();
    }

    // 11. Standard Hardware Sockets & Colliders
    addSocket('port_a', animGroup, [-L.portHalfSpan, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portHalfSpan, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0, L.apexY, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider([basePlinth, upperDeck, manifoldDrum, rearRad], { name: 'col_pim_base_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassMesh, upperCrown], { name: 'col_pim_containment_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    if (consoleHousing) {
        addAutoCollider(consoleHousing, { name: 'col_pim_telemetry_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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