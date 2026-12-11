// Asset: planetary_shield_generator | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'planetary_shield_generator',
    name: 'Planetary Shield Generator',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_emitter'],
    sceneTags: ['scifi', 'space', 'shield', 'generator', 'reactor', 'machinery', 'defense'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_cobalt', 'titan_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pylonCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasEmitterCrown: { type: 'boolean', group: 'structure', default: true },
        hasSideCapacitor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Defense Array',
            values: { colorway: 'orbital_white', accentColor: '', pylonCount: 4, hasEmitterCrown: true, hasSideCapacitor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Relay',
            values: { colorway: 'vanguard_cobalt', accentColor: '', pylonCount: 3, hasEmitterCrown: false, hasSideCapacitor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Citadel Emitter',
            values: { colorway: 'titan_brass', accentColor: '', pylonCount: 6, hasEmitterCrown: true, hasSideCapacitor: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Overdrive Shield Mode',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', pylonCount: 4, hasEmitterCrown: true, hasSideCapacitor: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Pentagon Aux Relay',
            values: { colorway: 'vanguard_cobalt', accentColor: '#FF9E2C', pylonCount: 5, hasEmitterCrown: false, hasSideCapacitor: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_defense_turret', 'fusion_coolant_manifold', 'starbase_comms_spire', 'heavy_cargo_crawler'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeFaceted, makeVolumetricShellPair, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_cobalt', 'titan_brass'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pylonCount = clampInt(options.pylonCount, 3, 6, 4);
    const hasEmitterCrown = options.hasEmitterCrown !== undefined ? Boolean(options.hasEmitterCrown) : true;
    const hasSideCapacitor = options.hasSideCapacitor !== undefined ? Boolean(options.hasSideCapacitor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pylonCount, hasEmitterCrown, hasSideCapacitor, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', rotor: '#B8C4D0', brass: '#D4A24C', base: '#2B313B', glow: '#00E5FF' },
        vanguard_cobalt: { armor: '#2F6FD6', frame: '#2E3440', rotor: '#C4D0DC', brass: '#E2B35A', base: '#232830', glow: '#38F2FF' },
        titan_brass: { armor: '#525964', frame: '#2B2F36', rotor: '#D4A24C', brass: '#E6BC6A', base: '#22262C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pylonCount,
        hasEmitterCrown,
        hasSideCapacitor,
        baseW: 2.10 * S,
        baseH: 0.22 * S,
        baseD: 2.10 * S,
        deckH: 0.16 * S,
        rPlinth: 1.06 * S,
        rDrum: 0.56 * S,
        drumH: 0.52 * S,
        drumTopY: (0.22 + 0.16 + 0.50) * S,
        chamberH: 0.96 * S,
        coreY: (0.22 + 0.16 + 0.50 + 0.48) * S,
        rCore: 0.23 * S,
        rGlass: 0.34 * S,
        rInnerRing: 0.44 * S,
        rOuterRing: 0.58 * S,
        rPylonRing: 0.86 * S,
        capTopY: (0.22 + 0.16 + 0.50 + 0.96 + 0.22) * S,
        crownY: (0.22 + 0.16 + 0.50 + 0.96 + 0.24) * S,
        portX: 0.72 * S,
        portY: (0.22 + 0.16 + 0.26) * S,
        rGauge: 0.105 * S,
        rTank: 0.17 * S,
        emitterTopY: hasEmitterCrown ? (0.22 + 0.16 + 0.50 + 0.96 + 0.92) * S : (0.22 + 0.16 + 0.50 + 0.96 + 0.32) * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matBase = makeMat('mat_psg_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matArmor = makeMat('mat_psg_armor', 'primary_surface', { color: pal.armor, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset });
    const matFrame = makeMat('mat_psg_frame', 'secondary_trim', { color: pal.frame, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal' });
    const matHardware = makeMat('mat_psg_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matOuterRotor = makeMat('mat_psg_outer_rotor', 'metal_hardware', { color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matInnerRotor = makeMat('mat_psg_inner_rotor', 'metal_hardware', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_psg_glass', 'glass_clear', { color: '#9BE7FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false });
    const matGlow = makeMat('mat_psg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matHalo = makeMat('mat_psg_halo', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        transparent: true, opacity: nightMode ? 0.36 : 0.20, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_psg_base) matByName.mat_psg_base.color.set(p.base);
        if (matByName.mat_psg_armor) matByName.mat_psg_armor.color.set(p.armor);
        if (matByName.mat_psg_frame) matByName.mat_psg_frame.color.set(p.frame);
        if (matByName.mat_psg_hardware) matByName.mat_psg_hardware.color.set(p.brass);
        if (matByName.mat_psg_outer_rotor) matByName.mat_psg_outer_rotor.color.set(p.rotor);
        if (matByName.mat_psg_inner_rotor) matByName.mat_psg_inner_rotor.color.set(p.brass);
        if (matByName.mat_psg_glow) {
            matByName.mat_psg_glow.color.set(g);
            setDayEmissive(matByName.mat_psg_glow, g, 0.36);
            setNightEmissive(matByName.mat_psg_glow, g, 1.60);
        }
        if (matByName.mat_psg_halo) {
            matByName.mat_psg_halo.color.set(g);
            matByName.mat_psg_halo.opacity = applied.nightMode ? 0.36 : 0.20;
            setDayEmissive(matByName.mat_psg_halo, g, 0.30);
            setNightEmissive(matByName.mat_psg_halo, g, 1.25);
        }
    });

    // 1. Primary Plinth & Stepped Condenser Deck
    const baseOctPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        baseOctPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(baseOctPts, L.baseH, 0.032 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.08 * S }));
    const plinth = markNamedPart(makeMesh('psg_oct_plinth', plinthGeo, matBase));
    plinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const deckProfile = [
        [0, 0], [0.84 * S, 0], [0.88 * S, 0.04 * S], [0.82 * S, L.deckH], [0.68 * S, L.deckH + 0.02 * S], [0, L.deckH + 0.02 * S]
    ];
    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile(deckProfile, 24));
    const deck = markNamedPart(makeMesh('psg_armor_deck', deckGeo, matArmor));
    deck.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(deck);
    deckGeo.dispose();

    // Central lower reactor drum
    const drumProfile = [
        [0, 0], [L.rDrum, 0], [L.rDrum * 1.04, 0.08 * S], [L.rDrum * 0.96, L.drumH * 0.65],
        [L.rDrum * 0.88, L.drumH], [0, L.drumH]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 24));
    const drum = markNamedPart(makeMesh('psg_reactor_drum', drumGeo, matFrame));
    drum.position.set(0, L.baseH + L.deckH - 0.02 * S, 0);
    animGroup.add(drum);
    drumGeo.dispose();

    // Front (+Z) & Rear (-Z) Recessed Telemetry / Hazard Bays
    const frontBayGeo = makeRecessedPanel(0.56 * S, 0.34 * S, 0.14 * S, 0.055 * S, 0.04 * S, 0.014 * S, { face: '+z' });
    const frontBay = markNamedPart(makeMesh('psg_front_telemetry_bay', frontBayGeo, matArmor));
    frontBay.position.set(0, L.baseH + L.deckH + 0.25 * S, L.rDrum - 0.01 * S);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const matScreenDecal = makeCanvasDecal('mat_psg_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.54, h * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.54, h * 0.17, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('SHIELD 99%', w * 0.54, h * 0.44, w * 0.40);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SECTOR 07', w * 0.54, h * 0.68, w * 0.40);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });
    mountSurfaceDecal('psg_front_screen', frontBay, matScreenDecal, [0.42 * S, 0.21 * S], { face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    const rearBayGeo = makeRecessedPanel(0.54 * S, 0.32 * S, 0.14 * S, 0.05 * S, 0.036 * S, 0.014 * S, { face: '-z' });
    const rearBay = markNamedPart(makeMesh('psg_rear_vent_bay', rearBayGeo, matArmor));
    rearBay.position.set(0, L.baseH + L.deckH + 0.25 * S, -(L.rDrum - 0.01 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_psg_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 18, 48);
            ctx2d.lineTo(i * 64 - 50, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('HIGH FLUX', 36, 138, w - 72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('KEEP CLEAR', 36, 198, w - 72);
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('psg_rear_hazard', rearBay, matHazardDecal, [0.40 * S, 0.20 * S], { face: '-z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // Pipe Flanges (-X / +X)
    const flangeGeo = makeLatheProfile([[0.09 * S, 0], [0.165 * S, 0], [0.165 * S, 0.045 * S], [0.125 * S, 0.045 * S], [0.125 * S, 0.20 * S], [0.09 * S, 0.20 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`psg_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 2. Central Containment Chamber, Spindle, Glass & Plasma Core
    const spindleProfile = [
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.14 * S], [0.09 * S, 0.22 * S],
        [0.09 * S, L.chamberH - 0.18 * S], [0.14 * S, L.chamberH - 0.10 * S],
        [0.14 * S, L.chamberH + 0.04 * S], [0, L.chamberH + 0.04 * S]
    ];
    const spindleGeo = makeLatheProfile(spindleProfile, 16);
    const spindle = markNamedPart(makeMesh('psg_central_spindle', spindleGeo, matFrame));
    spindle.position.set(0, L.drumTopY - 0.02 * S, 0);
    animGroup.add(spindle);
    spindleGeo.dispose();

    const glassProfile = [
        [0, 0], [L.rGlass, 0], [L.rGlass * 1.03, L.chamberH * 0.5], [L.rGlass, L.chamberH], [0, L.chamberH]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 24);
    const glassShell = markNamedPart(makeMesh('psg_containment_glass', glassGeo, matGlass, false));
    glassShell.position.set(0, L.drumTopY, 0);
    animGroup.add(glassShell);
    glassGeo.dispose();

    const upperCapProfile = [
        [0, 0], [0.44 * S, 0], [0.48 * S, 0.06 * S], [0.42 * S, 0.16 * S],
        [0.34 * S, 0.24 * S], [0, 0.24 * S]
    ];
    const upperCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(upperCapProfile, 24));
    const upperCap = markNamedPart(makeMesh('psg_upper_cap', upperCapGeo, matArmor));
    upperCap.position.set(0, L.drumTopY + L.chamberH - 0.02 * S, 0);
    animGroup.add(upperCap);
    upperCapGeo.dispose();

    // Energy Core Pivot (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.7 }
    }));
    const rawCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const corePair = makeVolumetricShellPair('psg_plasma_core', rawCoreGeo, matGlow, matHalo, { coreScale: 0.86, gltfSafeOpaqueCore: true });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    rawCoreGeo.dispose();

    // 3. Counter-Rotating Gyroscopic Emitter Rings (radial_y AO Iron Law)
    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const outerTorusGeo = new THREE.TorusGeometry(L.rOuterRing, 0.052 * S, 10, 32);
    outerTorusGeo.rotateX(Math.PI * 0.5);
    outerRingPivot.add(markNamedPart(makeMesh('psg_outer_gyro_ring', outerTorusGeo, matOuterRotor)));
    outerTorusGeo.dispose();

    const outerHubGeo = makeLatheProfile([[0, -0.055 * S], [0.125 * S, -0.055 * S], [0.125 * S, 0.055 * S], [0, 0.055 * S]], 16);
    outerRingPivot.add(makeMesh('psg_outer_gyro_hub', outerHubGeo, matOuterRotor));
    outerHubGeo.dispose();

    const outerFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.11 * S, 0.016 * S, 1, sm));
    const outerSpokeGeo = makeRoundedBox(0.032 * S, 0.038 * S, L.rOuterRing - 0.10 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const fin = makeMesh(`psg_outer_inductor_${i + 1}`, outerFinGeo, matOuterRotor);
        fin.position.set(Math.sin(ang) * (L.rOuterRing + 0.04 * S), 0, Math.cos(ang) * (L.rOuterRing + 0.04 * S));
        fin.rotation.y = ang;
        outerRingPivot.add(fin);
        if (i % 2 === 0) {
            const spoke = makeMesh(`psg_outer_spoke_${i / 2 + 1}`, outerSpokeGeo, matOuterRotor);
            const midR = (L.rOuterRing + 0.10 * S) * 0.5;
            spoke.position.set(Math.sin(ang) * midR, 0, Math.cos(ang) * midR);
            spoke.rotation.y = ang;
            outerRingPivot.add(spoke);
        }
    }
    outerFinGeo.dispose();
    outerSpokeGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY + 0.22 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const innerTorusGeo = new THREE.TorusGeometry(L.rInnerRing, 0.036 * S, 10, 28);
    innerTorusGeo.rotateX(Math.PI * 0.5);
    innerRingPivot.add(markNamedPart(makeMesh('psg_inner_gyro_ring', innerTorusGeo, matInnerRotor)));
    innerTorusGeo.dispose();

    const innerHubGeo = makeLatheProfile([[0, -0.04 * S], [0.115 * S, -0.04 * S], [0.115 * S, 0.04 * S], [0, 0.04 * S]], 14);
    innerRingPivot.add(makeMesh('psg_inner_gyro_hub', innerHubGeo, matInnerRotor));
    innerHubGeo.dispose();

    const nodeGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const innerSpokeGeo = makeRoundedBox(0.024 * S, 0.028 * S, L.rInnerRing - 0.09 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const node = makeMesh(`psg_inner_node_${i + 1}`, nodeGeo, matGlow, false);
        node.position.set(Math.sin(ang) * L.rInnerRing, 0, Math.cos(ang) * L.rInnerRing);
        innerRingPivot.add(node);
        const sp = makeMesh(`psg_inner_spoke_${i + 1}`, innerSpokeGeo, matInnerRotor);
        const midR = (L.rInnerRing + 0.09 * S) * 0.5;
        sp.position.set(Math.sin(ang) * midR, 0, Math.cos(ang) * midR);
        sp.rotation.y = ang;
        innerRingPivot.add(sp);
    }
    nodeGeo.dispose();
    innerSpokeGeo.dispose();

    // 4. Parametric Buttress Pylons & Stabilizer Feet (Structure Knob: pylonCount)
    const pylonPts = [
        [0, 0], [0.18 * S, 0], [0.15 * S, 0.58 * S], [0.06 * S, 1.48 * S],
        [-0.28 * S, 1.72 * S], [-0.34 * S, 1.56 * S], [-0.04 * S, 1.32 * S], [-0.04 * S, 0]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pylonPts, 0.16 * S, 0.018 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.02 * S }));
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, 0.30 * S, 0.022 * S, 2, sm));
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);

    for (let i = 0; i < L.pylonCount; i++) {
        const ang = (i / L.pylonCount) * Math.PI * 2 + Math.PI / L.pylonCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);

        const pylon = makeMesh(`psg_buttress_pylon_${i + 1}`, pylonGeo, matArmor);
        pylon.position.set(cosA * L.rPylonRing, L.baseH - 0.02 * S, sinA * L.rPylonRing);
        pylon.rotation.y = -ang;
        animGroup.add(pylon);

        const pad = makeMesh(`psg_stabilizer_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(cosA * (L.rPylonRing + 0.14 * S), L.baseH * 0.5 - 0.01 * S, sinA * (L.rPylonRing + 0.14 * S));
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const bolt = makeMesh(`psg_pad_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(cosA * (L.rPylonRing + 0.21 * S), L.baseH * 0.5 + 0.05 * S, sinA * (L.rPylonRing + 0.21 * S));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);

        makeStrutBetween(
            `psg_pylon_brace_${i + 1}`,
            [cosA * (L.rDrum * 0.86), L.drumTopY - 0.12 * S, sinA * (L.rDrum * 0.86)],
            [cosA * (L.rPylonRing - 0.02 * S), L.drumTopY + 0.16 * S, sinA * (L.rPylonRing - 0.02 * S)],
            0.036 * S, matHardware, { embed: 0.025 * S, parent: animGroup }
        );
    }
    pylonGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    // 5. Optional Rotary Emitter Crown (Structure Knob: hasEmitterCrown)
    if (L.hasEmitterCrown) {
        const crownPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const dishProfile = [
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.10 * S], [0.46 * S, 0.28 * S],
            [0.48 * S, 0.34 * S], [0.40 * S, 0.36 * S], [0.14 * S, 0.16 * S], [0, 0.14 * S]
        ];
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 24));
        crownPivot.add(markNamedPart(makeMesh('psg_emitter_dish', dishGeo, matOuterRotor)));
        dishGeo.dispose();

        const spireProfile = [[0, 0.12 * S], [0.065 * S, 0.12 * S], [0.045 * S, 0.48 * S], [0.022 * S, 0.62 * S], [0, 0.65 * S]];
        const spireGeo = makeLatheProfile(spireProfile, 12);
        crownPivot.add(makeMesh('psg_emitter_spire', spireGeo, matInnerRotor));
        spireGeo.dispose();

        const beacon = makeMesh('psg_apex_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false);
        beacon.position.set(0, 0.66 * S, 0);
        crownPivot.add(beacon);

        const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.24 * S, 0.14 * S, 0.010 * S, 1, sm));
        for (let v = 0; v < 3; v++) {
            const vang = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`psg_focus_vane_${v + 1}`, vaneGeo, matOuterRotor);
            vane.position.set(Math.sin(vang) * 0.38 * S, 0.38 * S, Math.cos(vang) * 0.38 * S);
            vane.rotation.y = vang;
            crownPivot.add(vane);
        }
        vaneGeo.dispose();
    }

    // 6. Hero Asymmetry: Auxiliary Capacitor Tank & Antenna Mast (strictly outside rotor sweep)
    if (L.hasSideCapacitor) {
        const tankX = 0.88 * S;
        const tankZ = -0.34 * S;
        const tankProfile = [
            [0, 0], [L.rTank, 0], [L.rTank, 0.56 * S], [L.rTank * 0.82, 0.64 * S],
            [L.rTank * 0.42, 0.68 * S], [0, 0.68 * S]
        ];
        const tankGeo = bakeConvexEdgeHighlight(makeLatheProfile(tankProfile, 16));
        const tank = markNamedPart(makeMesh('psg_aux_capacitor_tank', tankGeo, matArmor));
        tank.position.set(tankX, L.baseH - 0.02 * S, tankZ);
        animGroup.add(tank);
        tankGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        for (let b = 0; b < 2; b++) {
            const band = makeMesh(`psg_tank_band_${b + 1}`, bandGeo, matHardware);
            band.position.set(tankX, L.baseH + (0.16 + b * 0.28) * S, tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const cablePts = [
            [tankX - 0.08 * S, L.baseH + 0.48 * S, tankZ],
            [0.68 * S, L.baseH + 0.56 * S, -0.26 * S],
            [0.50 * S, L.baseH + 0.46 * S, -0.18 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.032 * S, 10, 8);
        animGroup.add(makeMesh('psg_aux_conduit', cableGeo, matFrame));
        cableGeo.dispose();

        const mastGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.018 * S, 0.72 * S], [0, 0.74 * S]], 10);
        const mast = markNamedPart(makeMesh('psg_comms_mast', mastGeo, matFrame));
        mast.position.set(tankX + 0.04 * S, L.baseH + 0.62 * S, tankZ - 0.04 * S);
        animGroup.add(mast);
        mastGeo.dispose();

        const mastTip = makeMesh('psg_comms_beacon', new THREE.SphereGeometry(0.038 * S, 8, 8), matGlow, false);
        mastTip.position.set(tankX + 0.04 * S, L.baseH + 1.36 * S, tankZ - 0.04 * S);
        animGroup.add(mastTip);
    }

    // Asymmetric Front-Right Circular Pressure Gauge Stand (outside rotor sweep)
    const gaugeX = -0.82 * S;
    const gaugeZ = 0.54 * S;
    const gaugePedGeo = makeRoundedBox(0.18 * S, 0.56 * S, 0.16 * S, 0.022 * S, 2, sm);
    const gaugePed = markNamedPart(makeMesh('psg_gauge_pedestal', gaugePedGeo, matFrame));
    gaugePed.position.set(gaugeX, L.baseH + 0.26 * S, gaugeZ);
    animGroup.add(gaugePed);
    gaugePedGeo.dispose();

    const dialBodyGeo = makeLatheProfile([[0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge, 0.04 * S], [0, 0.04 * S]], 18);
    dialBodyGeo.rotateX(Math.PI * 0.5);
    const dialBody = makeMesh('psg_pressure_dial_body', dialBodyGeo, matHardware);
    dialBody.position.set(gaugeX, L.baseH + 0.60 * S, gaugeZ + 0.02 * S);
    animGroup.add(dialBody);
    dialBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_psg_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
    mountSurfaceDecal('psg_pressure_dial_face', dialBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.emitterTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });

    addAutoCollider([plinth, deck, drum], { name: 'col_psg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([glassShell, upperCap], { name: 'col_psg_core', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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