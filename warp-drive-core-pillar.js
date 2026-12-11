// Asset: warp_drive_core_pillar | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: Octagonal plinth + glass containment column + crown | Rotary: core_pivot, ring_outer_pivot, ring_inner_pivot

export const meta = {
    id: 'warp_drive_core_pillar',
    name: 'Warp Drive Core Pillar',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['warp_drive', 'reactor', 'core', 'pillar', 'scifi', 'space', 'machinery', 'starship'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'federation_titanium', options: ['federation_titanium', 'obsidian_antimatter', 'orbital_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasStabilizerFins: { type: 'boolean', group: 'structure', default: true },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Federation Titanium Core', values: { colorway: 'federation_titanium', accentColor: '', ringCount: 3, hasStabilizerFins: true, hasControlConsole: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Ring Core', values: { colorway: 'obsidian_antimatter', accentColor: '', ringCount: 2, hasStabilizerFins: false, hasControlConsole: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 4-Ring Reactor', values: { colorway: 'orbital_brass', accentColor: '', ringCount: 4, hasStabilizerFins: true, hasControlConsole: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Warp Overdrive', values: { colorway: 'federation_titanium', accentColor: '#00E5FF', ringCount: 3, hasStabilizerFins: true, hasControlConsole: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Antimatter Column', values: { colorway: 'obsidian_antimatter', accentColor: '#FF3B6B', ringCount: 4, hasStabilizerFins: false, hasControlConsole: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['starship_hyperdrive_manifold', 'orbital_plasma_conduit_pipe', 'antimatter_containment_pod', 'bridge_engineering_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['federation_titanium', 'obsidian_antimatter', 'orbital_brass'], 'federation_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringCount = clampInt(options.ringCount, 2, 4, 3);
    const hasStabilizerFins = options.hasStabilizerFins !== undefined ? Boolean(options.hasStabilizerFins) : true;
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ringCount, hasStabilizerFins, hasControlConsole, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        federation_titanium: { housing: '#525C6B', frame: '#2E343E', rotor: '#B8C4D0', brass: '#D4A24C', base: '#22262E', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_antimatter: { housing: '#343A46', frame: '#1E222B', rotor: '#7E8A9C', brass: '#C89B54', base: '#181B22', glass: '#B088F9', glow: '#FF3B6B' },
        orbital_brass: { housing: '#4A4E57', frame: '#2B2E36', rotor: '#D4A24C', brass: '#E2B866', base: '#24272D', glass: '#A2E4F5', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.federation_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        ringCount,
        hasStabilizerFins,
        hasControlConsole,
        baseH: 0.18 * S,
        deckH: 0.16 * S,
        deckTopY: 0.34 * S,
        rBase: 0.72 * S,
        rDeck: 0.62 * S,
        rGlass: 0.30 * S,
        rCollar: 0.39 * S,
        rRingOuter: 0.43 * S,
        rModGear: 0.37 * S,
        rPylon: 0.59 * S,
        chamberBotY: 0.34 * S,
        chamberTopY: 2.14 * S,
        coreMidY: 1.24 * S,
        crownTopY: 2.48 * S,
        portY: 0.25 * S
    });

    const matBase = makeMat('mat_warp_base', 'stone_mineral', { color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
    const matHousing = makeMat('mat_warp_housing', 'primary_surface', { color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_warp_frame', 'secondary_trim', { color: pal.frame, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.76 });
    const matRotor = makeMat('mat_warp_rotor', 'metal_hardware', { color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_warp_brass', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrassSpin = makeMat('mat_warp_brass_spin', 'metal_hardware', { color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y' });
    const matGlass = makeMat('mat_warp_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.26, depthWrite: false });
    const matCore = makeMat('mat_warp_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_warp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.federation_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_warp_base) matByName.mat_warp_base.color.set(p.base);
        if (matByName.mat_warp_housing) matByName.mat_warp_housing.color.set(p.housing);
        if (matByName.mat_warp_frame) matByName.mat_warp_frame.color.set(p.frame);
        if (matByName.mat_warp_rotor) matByName.mat_warp_rotor.color.set(p.rotor);
        if (matByName.mat_warp_brass) matByName.mat_warp_brass.color.set(p.brass);
        if (matByName.mat_warp_brass_spin) matByName.mat_warp_brass_spin.color.set(p.brass);
        if (matByName.mat_warp_glass) matByName.mat_warp_glass.color.set(p.glass);
        if (matByName.mat_warp_core) {
            matByName.mat_warp_core.color.set(g);
            setDayEmissive(matByName.mat_warp_core, g, 0.35);
            setNightEmissive(matByName.mat_warp_core, g, 1.55);
        }
        if (matByName.mat_warp_beacon) {
            matByName.mat_warp_beacon.color.set(g);
            setDayEmissive(matByName.mat_warp_beacon, g, 0.30);
            setNightEmissive(matByName.mat_warp_beacon, g, 1.50);
        }
    });

    const makeOctagonPts = (r) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase), L.baseH, 0.022 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('warp_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDeck), L.deckH, 0.020 * S, { axis: 'y', bevelSegments: 2 }));
    const baseDeck = markNamedPart(makeMesh('warp_armored_deck', deckGeo, matHousing));
    baseDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(baseDeck);
    deckGeo.dispose();

    const footPadGeo = makeRoundedBox(0.20 * S, 0.09 * S, 0.20 * S, 0.022 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const a = Math.PI * 0.25 + i * Math.PI * 0.5;
        const fx = Math.cos(a) * (L.rBase * 0.88);
        const fz = Math.sin(a) * (L.rBase * 0.88);
        const pad = makeMesh(`warp_anchor_pad_${i + 1}`, footPadGeo, matFrame);
        pad.position.set(fx, 0.045 * S, fz);
        pad.rotation.y = -a;
        const bolt = makeMesh(`warp_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx, 0.095 * S, fz);
        bolt.rotation.y = -a;
        animGroup.add(pad, bolt);
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const lowerCollarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.12, 0], [L.rCollar * 1.12, 0.06 * S],
        [L.rCollar, 0.11 * S], [L.rCollar * 0.92, 0.17 * S], [0, 0.17 * S]
    ], 16);
    const lowerCollar = markNamedPart(makeMesh('warp_lower_collar', lowerCollarGeo, matFrame));
    lowerCollar.position.set(0, L.deckTopY - 0.02 * S, 0);
    animGroup.add(lowerCollar);
    lowerCollarGeo.dispose();

    const upperCollarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 0.92, 0], [L.rCollar, 0.06 * S],
        [L.rCollar * 1.14, 0.11 * S], [L.rCollar * 1.14, 0.17 * S], [0, 0.17 * S]
    ], 16);
    const upperCollar = markNamedPart(makeMesh('warp_upper_collar', upperCollarGeo, matFrame));
    upperCollar.position.set(0, L.chamberTopY - 0.12 * S, 0);
    animGroup.add(upperCollar);
    upperCollarGeo.dispose();

    const glassH = L.chamberTopY - L.chamberBotY;
    const glassGeo = makeLatheProfile([
        [0, -glassH * 0.5], [L.rGlass, -glassH * 0.5], [L.rGlass, glassH * 0.5], [0, glassH * 0.5]
    ], 20);
    const glassChamber = markNamedPart(makeMesh('warp_containment_glass', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.coreMidY, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.85 }
    }));

    const crystalRaw = new THREE.OctahedronGeometry(0.155 * S, 0);
    crystalRaw.scale(1.0, 2.35, 1.0);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    const coreCrystal = markNamedPart(makeMesh('warp_dilithium_core', crystalGeo, matCore, false));
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const emitterGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.11 * S, 0.08 * S], [0.06 * S, 0.24 * S], [0, 0.26 * S]
    ], 12);
    const botEmitter = makeMesh('warp_core_emitter_bot', emitterGeo, matRotor);
    botEmitter.position.set(0, -0.78 * S, 0);
    const topEmitter = makeMesh('warp_core_emitter_top', emitterGeo, matRotor);
    topEmitter.position.set(0, 0.78 * S, 0);
    topEmitter.rotation.x = Math.PI;
    corePivot.add(botEmitter, topEmitter);
    emitterGeo.dispose();

    const helixGeo = wrapRibbonOnSurface(0.19 * S, -0.62 * S, 0.62 * S, {
        turns: 2.5, samples: 44, thickness: 0.016 * S, width: 0.028 * S, embed: 0, profile: 'ribbon'
    });
    const coreHelix = makeMesh('warp_plasma_helix', helixGeo, matCore, false);
    corePivot.add(coreHelix);
    helixGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ringSpan = 1.18 * S;
    const torusGeo = new THREE.TorusGeometry(L.rRingOuter, 0.036 * S, 10, 24);
    torusGeo.rotateX(Math.PI * 0.5);
    const shoeGeo = makeRoundedBox(0.085 * S, 0.095 * S, 0.065 * S, 0.014 * S, 1, 2.5);
    for (let r = 0; r < ringCount; r++) {
        const frac = ringCount === 1 ? 0 : (r / (ringCount - 1)) - 0.5;
        const ry = frac * ringSpan;
        const coilMesh = makeMesh(`warp_field_ring_${r + 1}`, torusGeo, matRotor);
        coilMesh.position.set(0, ry, 0);
        ringOuterPivot.add(coilMesh);
        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + r * (Math.PI * 0.25);
            const shoe = makeMesh(`warp_ring_${r + 1}_shoe_${k + 1}`, shoeGeo, matBrassSpin);
            shoe.position.set(Math.cos(ang) * (L.rRingOuter + 0.02 * S), ry, Math.sin(ang) * (L.rRingOuter + 0.02 * S));
            shoe.rotation.y = -ang;
            ringOuterPivot.add(shoe);
        }
    }
    torusGeo.dispose();
    shoeGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreMidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const modCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rModGear, L.rModGear * 0.86, 0.44), 0.068 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const modGear = markNamedPart(makeMesh('warp_harmonic_gear', modCogGeo, matBrassSpin));
    ringInnerPivot.add(modGear);
    modCogGeo.dispose();

    const collectorGeo = makeRoundedBox(0.065 * S, 0.14 * S, 0.065 * S, 0.014 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const colNode = makeMesh(`warp_inner_collector_${sgn > 0 ? 'l' : 'r'}`, collectorGeo, matRotor);
        colNode.position.set(sgn * (L.rModGear * 0.96), 0, 0);
        ringInnerPivot.add(colNode);
    }
    collectorGeo.dispose();

    const pylonAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
    const clampGeo = makeRoundedBox(0.11 * S, 0.09 * S, 0.13 * S, 0.016 * S, 1, 2.5);
    for (let p = 0; p < 3; p++) {
        const a = pylonAngles[p];
        const sx = Math.sin(a);
        const sz = Math.cos(a);
        const pts = [
            [sx * (L.rDeck * 0.88), L.deckTopY - 0.05 * S, sz * (L.rDeck * 0.88)],
            [sx * L.rPylon, 0.72 * S, sz * L.rPylon],
            [sx * (L.rPylon + 0.02 * S), L.coreMidY, sz * (L.rPylon + 0.02 * S)],
            [sx * L.rPylon, 1.78 * S, sz * L.rPylon],
            [sx * (L.rDeck * 0.84), L.chamberTopY + 0.06 * S, sz * (L.rDeck * 0.84)]
        ];
        const pylonGeo = makeTaperedTube(pts, [0.068 * S, 0.054 * S, 0.048 * S, 0.054 * S, 0.064 * S], 18, 8, { profile: 'rect', squareness: 0.72 });
        const pylon = markNamedPart(makeMesh(`warp_pylon_${p + 1}`, pylonGeo, matHousing));
        animGroup.add(pylon);
        pylonGeo.dispose();

        for (const cy of [0.68 * S, 1.80 * S]) {
            const cl = makeMesh(`warp_pylon_${p + 1}_clamp_${cy > S ? 'top' : 'bot'}`, clampGeo, matBrass);
            cl.position.set(sx * L.rPylon, cy, sz * L.rPylon);
            cl.rotation.y = a;
            animGroup.add(cl);
        }

        if (hasStabilizerFins) {
            const finPts = [
                [0.0, 0.0], [0.26 * S, 0.08 * S], [0.22 * S, 0.82 * S], [0.0, 1.06 * S]
            ];
            const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.048 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
            const fin = makeMesh(`warp_stabilizer_fin_${p + 1}`, finGeo, matFrame);
            fin.position.set(sx * (L.rPylon + 0.02 * S), 0.34 * S, sz * (L.rPylon + 0.02 * S));
            fin.rotation.y = a;
            animGroup.add(fin);
            finGeo.dispose();

            makeStrutBetween(
                `warp_fin_brace_${p + 1}`,
                [sx * (L.rBase * 0.88), L.baseH * 0.75, sz * (L.rBase * 0.88)],
                [sx * (L.rPylon + 0.14 * S), 0.84 * S, sz * (L.rPylon + 0.14 * S)],
                0.024 * S, matBrass, { embed: 0.025 * S, parent: animGroup }
            );
        }
    }
    clampGeo.dispose();

    const crownGeo = makeLatheProfile([
        [0, 0], [0.56 * S, 0], [0.60 * S, 0.06 * S], [0.58 * S, 0.16 * S],
        [0.44 * S, 0.24 * S], [0.36 * S, 0.30 * S], [0.26 * S, 0.34 * S], [0, 0.34 * S]
    ], 16);
    const crownCap = markNamedPart(makeMesh('warp_crown_cap', crownGeo, matHousing));
    crownCap.position.set(0, L.chamberTopY, 0);
    animGroup.add(crownCap);
    crownGeo.dispose();

    const crownDomeGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.06 * S], [0.12 * S, 0.10 * S], [0, 0.11 * S]
    ], 14);
    const crownDome = makeMesh('warp_crown_relief_dome', crownDomeGeo, matBrass);
    crownDome.position.set(0, L.crownTopY - 0.01 * S, 0);
    animGroup.add(crownDome);
    crownDomeGeo.dispose();

    const topFinGeo = makeRoundedBox(0.32 * S, 0.06 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const tf = makeMesh(`warp_crown_louver_${f + 1}`, topFinGeo, matFrame);
        const a = f * Math.PI * 0.5 + Math.PI * 0.25;
        tf.position.set(Math.cos(a) * 0.32 * S, L.crownTopY - 0.07 * S, Math.sin(a) * 0.32 * S);
        tf.rotation.y = -a;
        animGroup.add(tf);
    }
    topFinGeo.dispose();

    const mastBase = makeMesh('warp_beacon_mast', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.042 * S, 0.16 * S], [0.028 * S, 0.24 * S], [0, 0.24 * S]
    ], 10), matFrame);
    mastBase.position.set(0.38 * S, L.chamberTopY + 0.18 * S, -0.26 * S);
    const beaconOrb = makeMesh('warp_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matBeacon, false);
    beaconOrb.position.set(0.38 * S, L.chamberTopY + 0.44 * S, -0.26 * S);
    animGroup.add(mastBase, beaconOrb);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S], [0.125 * S, 0.04 * S],
        [0.125 * S, 0.16 * S], [0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = markNamedPart(makeMesh(`warp_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rDeck - 0.04 * S), L.portY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const rearBoxGeo = makeRecessedPanel(0.42 * S, 0.34 * S, 0.16 * S, 0.036 * S, 0.045 * S, 0.012 * S, { face: '-z' });
    const rearJunction = markNamedPart(makeMesh('warp_rear_junction_box', rearBoxGeo, matFrame));
    rearJunction.position.set(0, L.deckTopY + 0.14 * S, -L.rDeck * 0.94);
    animGroup.add(rearJunction);
    rearBoxGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hosePts = [
            [sgn * 0.12 * S, L.deckTopY + 0.28 * S, -L.rDeck * 0.94],
            [sgn * 0.16 * S, 0.88 * S, -L.rPylon - 0.06 * S],
            [sgn * 0.12 * S, 1.56 * S, -L.rPylon - 0.06 * S],
            [sgn * 0.10 * S, L.chamberTopY + 0.06 * S, -L.rDeck * 0.72]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.026 * S, 16, 8, { profile: 'round' });
        animGroup.add(makeMesh(`warp_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matBrass));
        hoseGeo.dispose();
    }

    const rearGaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.038 * S], [0.092 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    rearGaugeBezelGeo.rotateX(-Math.PI * 0.5);
    const rearGaugeBezel = makeMesh('warp_rear_gauge_bezel', rearGaugeBezelGeo, matBrass);
    rearGaugeBezel.position.set(0, L.deckTopY + 0.14 * S, -L.rDeck * 0.94 - 0.055 * S);
    animGroup.add(rearGaugeBezel);
    rearGaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_warp_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.75, Math.PI * 1.95); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('WARP PSI', w * 0.5, h * 0.76, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('warp_rear_pressure_gauge', rearGaugeBezel, matGauge, [0.165 * S, 0.165 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    let consoleGroup = null;
    if (hasControlConsole) {
        const consolePedestal = markNamedPart(makeMesh('warp_console_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.78 * S, 0.24 * S, 0.025 * S, 2, 2.5)), matHousing));
        consolePedestal.position.set(0, 0.39 * S, 0.70 * S);
        animGroup.add(consolePedestal);

        const consoleHead = markNamedPart(makeMesh('warp_console_head', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.26 * S, 0.28 * S, 0.024 * S, 2, 2.5)), matFrame));
        consoleHead.position.set(0, 0.84 * S, 0.73 * S);
        consoleHead.rotation.x = -0.52;
        animGroup.add(consoleHead);

        const matTelemetry = makeCanvasDecal('mat_warp_telemetry_ui', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D131C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('CORE: 98.4% NOMINAL', 30, 62, w - 60);
            for (let b = 0; b < 8; b++) {
                const bh = 36 + ((b * 29) % 72);
                ctx2d.fillStyle = b === 6 ? '#FF9E2C' : glowHex;
                ctx2d.fillRect(36 + b * 54, h - 32 - bh, 36, bh);
            }
        }, {
            width: 512, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35
        });
        mountSurfaceDecal('warp_console_screen', consoleHead, matTelemetry, [0.42 * S, 0.19 * S], {
            face: '+y', surfaceOffset: 0.005 * S, parent: consoleHead
        });

        const leverBase = makeMesh('warp_scram_lever_base', makeRoundedBox(0.06 * S, 0.05 * S, 0.08 * S, 0.01 * S, 1, 2.5), matBrass);
        leverBase.position.set(0.24 * S, 0.12 * S, 0.02 * S);
        const leverArm = makeMesh('warp_scram_lever_arm', makeRoundedBox(0.024 * S, 0.11 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBrass);
        leverArm.position.set(0.24 * S, 0.18 * S, 0.02 * S);
        leverArm.rotation.x = 0.25;
        consoleHead.add(leverBase, leverArm);

        makeStrutBetween('warp_console_conduit', [0, 0.22 * S, 0.56 * S], [0, 0.22 * S, 0.70 * S], 0.042 * S, matFrame, { embed: 0.03 * S, parent: animGroup });
        consoleGroup = [consolePedestal, consoleHead];
    }

    addSocket('port_a', animGroup, [-L.rDeck - 0.12 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDeck + 0.12 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('status_beacon', animGroup, [0.38 * S, L.chamberTopY + 0.50 * S, -0.26 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, baseDeck], { name: 'col_warp_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([lowerCollar, glassChamber, crownCap], { name: 'col_warp_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    if (consoleGroup) {
        addAutoCollider(consoleGroup, { name: 'col_warp_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}