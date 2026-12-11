// Asset: rts_fusion_reactor | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi RTS fusion power plant with counter-rotating magnetic containment rings,
// glowing plasma core, modular radial cooling pylons, and asymmetric auxiliary condenser + comms mast.

export const meta = {
    id: 'rts_fusion_reactor',
    name: 'RTS Fusion Reactor',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['power_generator', 'rotary_core', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'fusion', 'reactor', 'power_plant', 'scifi', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'titan_amber', 'obsidian_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coreHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.9, step: 0.25 },
        coolingPylons: { type: 'number', group: 'structure', default: 4, min: 3, max: 6, step: 1 },
        hasAuxCondenser: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Mk-IV', values: { colorway: 'vanguard_cobalt', accentColor: '', coreHeight: 3.2, coolingPylons: 4, hasAuxCondenser: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Micro-Core', values: { colorway: 'vanguard_cobalt', accentColor: '', coreHeight: 2.6, coolingPylons: 3, hasAuxCondenser: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overdrive Citadel', values: { colorway: 'titan_amber', accentColor: '', coreHeight: 3.85, coolingPylons: 6, hasAuxCondenser: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Surge Mode', values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', coreHeight: 3.45, coolingPylons: 4, hasAuxCondenser: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hex-Fin Bare Core', values: { colorway: 'titan_amber', accentColor: '#FF9E2C', coreHeight: 3.2, coolingPylons: 6, hasAuxCondenser: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_laser_turret', 'rts_supply_depot', 'rts_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, attachCenteredSpinMesh,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'titan_amber', 'obsidian_crimson'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coreHeight = clamp(options.coreHeight, 2.6, 3.9, 3.2);
    const coolingPylons = clampInt(options.coolingPylons, 3, 6, 4);
    const hasAuxCondenser = options.hasAuxCondenser !== undefined ? Boolean(options.hasAuxCondenser) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, coreHeight, coolingPylons, hasAuxCondenser, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_cobalt: { armor: '#3569B8', trim: '#38414E', steel: '#B8C5D4', brass: '#D4A046', concrete: '#5E6672', glow: '#00E5FF' },
        titan_amber: { armor: '#C9852E', trim: '#3D3B38', steel: '#BDC4CC', brass: '#D9A84E', concrete: '#64625E', glow: '#38F2FF' },
        obsidian_crimson: { armor: '#A83242', trim: '#2E333C', steel: '#B2BDC9', brass: '#CFA04C', concrete: '#525761', glow: '#FF4E78' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const deckH = 0.22 * S;
    const deckTopY = plinthH + deckH - 0.02 * S;
    const bunkerH = 1.24 * S;
    const bunkerTopY = deckTopY + bunkerH - 0.03 * S;
    const chamberH = (coreHeight - 1.35) * S;
    const crownBaseY = bunkerTopY + chamberH;
    const crownH = 0.58 * S;
    const crownTopY = crownBaseY + crownH;

    const L = strictLayout({
        S,
        coolingPylons,
        hasAuxCondenser: hasAuxCondenser ? 1 : 0,
        rPlinth: 2.68 * S,
        plinthH,
        rDeck: 2.26 * S,
        deckH,
        deckTopY,
        rBunkerBot: 1.60 * S,
        rBunkerTop: 1.42 * S,
        bunkerH,
        bunkerTopY,
        chamberH,
        rGlass: 0.72 * S,
        rCore: 0.39 * S,
        rInnerRing: 0.94 * S,
        rOuterRing: 1.15 * S,
        coreCenterY: bunkerTopY + chamberH * 0.5,
        rPylon: 1.54 * S,
        crownBaseY,
        crownH,
        crownTopY,
        rCrown: 1.34 * S,
        vestW: 1.26 * S,
        vestH: 1.10 * S,
        vestD: 0.62 * S
    });

    const matConcrete = makeMat('mat_reactor_plinth', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matArmor = makeMat('mat_reactor_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_reactor_frame', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.74
    });
    const matSteel = makeMat('mat_reactor_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_reactor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_reactor_rubber', 'secondary_trim', {
        color: '#2A2F37', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_reactor_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_reactor_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.75,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.75,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 1.05, pulseAmpRange: [0.85, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reactor_armor) matByName.mat_reactor_armor.color.set(p.armor);
        if (matByName.mat_reactor_frame) matByName.mat_reactor_frame.color.set(p.trim);
        if (matByName.mat_reactor_plinth) matByName.mat_reactor_plinth.color.set(p.concrete);
        if (matByName.mat_reactor_brass) matByName.mat_reactor_brass.color.set(p.brass);
        if (matByName.mat_reactor_core) {
            matByName.mat_reactor_core.color.set(g);
            setDayEmissive(matByName.mat_reactor_core, g, 0.75);
            setNightEmissive(matByName.mat_reactor_core, g, 1.65);
        }
    });

    // 1. Multi-Tiered Octagonal Plinth & Armored Deck
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const plinthBase = markNamedPart(makeMesh(
        'reactor_plinth_base',
        makeBeveledExtrude(octPts(L.rPlinth), L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.14 * S }),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'reactor_plinth_deck',
        makeBeveledExtrude(octPts(L.rDeck), L.deckH, 0.035 * S, { axis: 'y', cornerRadius: 0.12 * S }),
        matFrame
    ));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthDeck);

    // Clamped corner bumper pads strictly inside plinth radius
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.24 * S, 0.035 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rB = L.rPlinth * 0.80;
        const bump = makeMesh(`plinth_bumper_${i + 1}`, bumperGeo, matRubber);
        bump.position.set(Math.cos(ang) * rB, L.plinthH + 0.06 * S, Math.sin(ang) * rB);
        bump.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(bump);
    }
    bumperGeo.dispose();

    // Front entry ramp bridging plinth edge to deck
    const rampPts = [[-0.44 * S, 0], [0.44 * S, 0], [0.36 * S, 0.20 * S], [-0.44 * S, 0.20 * S]];
    const entryRamp = makeMesh(
        'reactor_entry_ramp',
        makeBeveledExtrude(rampPts, 1.06 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S }),
        matConcrete
    );
    entryRamp.position.set(0, L.plinthH - 0.01 * S, L.rDeck + 0.08 * S);
    animGroup.add(entryRamp);

    // 2. Tapered Lower Containment Bunker & Flange Collar
    const bunkerGeo = makeLatheProfile([
        [0, 0],
        [L.rBunkerBot, 0],
        [L.rBunkerBot * 0.99, 0.16 * S],
        [L.rBunkerTop, L.bunkerH - 0.12 * S],
        [L.rBunkerTop * 0.92, L.bunkerH],
        [0, L.bunkerH]
    ], 8);
    const bunkerMesh = markNamedPart(makeMesh('reactor_lower_bunker', bunkerGeo, matArmor));
    bunkerMesh.position.set(0, L.deckTopY - 0.03 * S, 0);
    bunkerMesh.rotation.y = Math.PI / 8;
    animGroup.add(bunkerMesh);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rBunkerTop * 1.04, 0],
        [L.rBunkerTop * 1.06, 0.08 * S],
        [L.rBunkerTop * 0.96, 0.22 * S],
        [L.rGlass * 1.18, 0.24 * S],
        [0, 0.24 * S]
    ], lodSeg(16, 12));
    const lowerCollar = markNamedPart(makeMesh('reactor_lower_collar', collarGeo, matFrame));
    lowerCollar.position.set(0, L.bunkerTopY - 0.12 * S, 0);
    animGroup.add(lowerCollar);

    // 3. Front Service Vestibule (+Z) & Rear Maintenance Hatch (-Z)
    const vestZ = L.rBunkerBot * 0.88 + L.vestD * 0.34;
    const vestBody = markNamedPart(makeMesh(
        'reactor_front_vestibule',
        makeRoundedBox(L.vestW, L.vestH, L.vestD, 0.06 * S, 2, 2.4, 0.92),
        matArmor
    ));
    vestBody.position.set(0, L.deckTopY + L.vestH * 0.5 - 0.02 * S, vestZ);
    animGroup.add(vestBody);

    const vestDoor = markNamedPart(makeMesh(
        'reactor_blast_door',
        makeRecessedPanel(0.86 * S, 0.84 * S, 0.20 * S, 0.09 * S, 0.14 * S, 0.02 * S),
        matFrame
    ));
    vestDoor.position.set(0, L.deckTopY + 0.44 * S, vestZ + L.vestD * 0.5 + 0.02 * S);
    animGroup.add(vestDoor);

    const vestCanopy = makeMesh(
        'reactor_vestibule_hood',
        bakeConvexEdgeHighlight(makeRoundedBox(L.vestW * 0.96, 0.12 * S, 0.36 * S, 0.03 * S, 2, 2.5)),
        matSteel
    );
    vestCanopy.position.set(0, L.deckTopY + L.vestH - 0.04 * S, vestZ + L.vestD * 0.5 + 0.08 * S);
    vestCanopy.rotation.x = 0.20;
    animGroup.add(vestCanopy);

    // Side gauge pod on vestibule (+X face)
    const gaugeHousing = makeMesh(
        'reactor_pressure_gauge_pod',
        makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.09 * S], [0.14 * S, 0.11 * S], [0, 0.11 * S]], lodSeg(14, 10)),
        matBrass
    );
    gaugeHousing.position.set(L.vestW * 0.48, L.deckTopY + 0.72 * S, vestZ + 0.04 * S);
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    animGroup.add(gaugeHousing);

    // Rear (-Z) recessed maintenance hatch for back_34 richness
    const rearBay = markNamedPart(makeMesh(
        'reactor_rear_service_bay',
        makeRecessedPanel(0.92 * S, 0.76 * S, 0.24 * S, 0.09 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, L.deckTopY + 0.52 * S, -(L.rBunkerBot * 0.92 + 0.04 * S));
    animGroup.add(rearBay);

    // Side pipe port collars (+X / -X) aligned with port_a and port_b
    const portGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.10 * S], [0.18 * S, 0.12 * S],
        [0.18 * S, 0.26 * S], [0.22 * S, 0.28 * S], [0.22 * S, 0.34 * S], [0, 0.34 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`reactor_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, portGeo, matBrass);
        portMesh.position.set(sgn * (L.rBunkerBot * 0.88), L.deckTopY + 0.52 * S, 0);
        portMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 4. 512px Faction Hex Crest, Pressure Dial & Rear Hazard Decals
    const emblemMat = makeCanvasDecal('mat_reactor_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.trim, primaryColor: glowHex, accentColor: pal.brass });
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FUSION-04', w * 0.5, h * 0.88, w * 0.78);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.16 });
    mountSurfaceDecal('reactor_door_emblem', vestDoor, emblemMat, [0.56 * S, 0.56 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    const dialMat = makeCanvasDecal('mat_reactor_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6F4FA';
        ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GW', w * 0.5, h * 0.80, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10 });
    mountSurfaceDecal('reactor_gauge_dial', gaugeHousing, dialMat, [0.24 * S, 0.24 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const hazardMat = makeCanvasDecal('mat_reactor_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * w * 0.18, 0);
            ctx2d.lineTo(i * w * 0.18 + w * 0.09, 0);
            ctx2d.lineTo(i * w * 0.18 - w * 0.05, h * 0.28);
            ctx2d.lineTo(i * w * 0.18 - w * 0.14, h * 0.28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#D8E4F0';
        ctx2d.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH FLUX', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('reactor_rear_hazard', rearBay, hazardMat, [0.64 * S, 0.48 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 5. Central Plasma Containment Chamber & Rotary Energy Core
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass * 0.94, 0],
        [L.rGlass, 0.12 * S],
        [L.rGlass, L.chamberH - 0.04 * S],
        [L.rGlass * 0.94, L.chamberH + 0.08 * S],
        [0, L.chamberH + 0.08 * S]
    ], lodSeg(20, 14));
    const glassChamber = markNamedPart(makeMesh('reactor_glass_chamber', glassGeo, matGlass, false));
    glassChamber.position.set(0, L.bunkerTopY - 0.04 * S, 0);
    animGroup.add(glassChamber);

    // Core Pivot (Standard energy_core contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.85 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCore, { wSeg: 8, hSeg: 6, amp: 0.10, scaleY: 1.28, seed: 17 })));
    const plasmaCore = markNamedPart(makeMesh('reactor_plasma_core', coreGeo, matCore, false));
    attachCenteredSpinMesh(corePivot, plasmaCore, 'y');

    const emitterGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.18 * S, 0.16 * S], [0.06 * S, 0.28 * S], [0, 0.30 * S]
    ], lodSeg(12, 8));
    for (const sgn of [-1, 1]) {
        const em = makeMesh(`core_emitter_${sgn > 0 ? 'top' : 'bot'}`, emitterGeo, matBrass);
        em.position.set(0, sgn * (L.rCore * 1.12), 0);
        if (sgn > 0) em.rotation.x = Math.PI;
        corePivot.add(em);
    }
    emitterGeo.dispose();

    // Inner & Outer Counter-Rotating Magnetic Containment Rings
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));
    const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [0.22, 0, 0.14] });
    const innerRingPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = markNamedPart(makeMesh(
        'magnetic_ring_inner',
        makeTaperedTube(innerRingPts, 0.062 * S, 24, 8, { closed: true, profile: 'rect', aspect: 1.35 }),
        matSteel
    ));
    ringInnerOffset.add(innerRingMesh);

    const coilNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const cn = makeMesh(`inner_ring_coil_${i + 1}`, coilNodeGeo, matBrass);
        cn.position.set(Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing);
        cn.rotation.y = -a;
        ringInnerOffset.add(cn);
    }
    coilNodeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -16, spinAxis: 'y' }
    }));
    const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [-0.20, 0, -0.18] });
    const outerRingPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
    }
    const outerRingMesh = markNamedPart(makeMesh(
        'magnetic_ring_outer',
        makeTaperedTube(outerRingPts, 0.056 * S, 28, 8, { closed: true, profile: 'rect', aspect: 1.4 }),
        matBrass
    ));
    ringOuterOffset.add(outerRingMesh);

    const capNodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cap = makeMesh(`outer_ring_capacitor_${i + 1}`, capNodeGeo, matSteel);
        cap.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
        cap.rotation.y = -a;
        ringOuterOffset.add(cap);
    }
    capNodeGeo.dispose();

    // 6. Upper Containment Crown & Spinning Exhaust Turbine (rotor_pivot)
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rGlass * 1.14, 0],
        [L.rCrown, 0.14 * S],
        [L.rCrown * 0.96, L.crownH * 0.68],
        [L.rCrown * 0.78, L.crownH],
        [0, L.crownH]
    ], 8);
    const upperCrown = markNamedPart(makeMesh('reactor_upper_crown', crownGeo, matArmor));
    upperCrown.position.set(0, L.crownBaseY, 0);
    upperCrown.rotation.y = Math.PI / 8;
    animGroup.add(upperCrown);

    const crownRim = makeMesh(
        'reactor_crown_trim',
        makeLatheProfile([
            [0, 0], [L.rCrown * 0.80, 0], [L.rCrown * 0.82, 0.08 * S], [L.rCrown * 0.70, 0.12 * S], [0, 0.12 * S]
        ], lodSeg(16, 12)),
        matFrame
    );
    crownRim.position.set(0, L.crownTopY - 0.03 * S, 0);
    animGroup.add(crownRim);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownTopY + 0.04 * S, 0], {
        role: 'rotor_spin',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));

    const hubGeo = makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.28 * S, 0.14 * S], [0.16 * S, 0.28 * S], [0.06 * S, 0.36 * S], [0, 0.38 * S]
    ], lodSeg(14, 10));
    const rotorHub = markNamedPart(makeMesh('exhaust_rotor_hub', hubGeo, matSteel));
    attachCenteredSpinMesh(rotorPivot, rotorHub, 'y');

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.045 * S, 0.18 * S, 0.015 * S, 1, 2.4));
    for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`exhaust_turbine_blade_${b + 1}`, bladeGeo, matSteel);
        blade.position.set(Math.cos(a) * 0.44 * S, 0.08 * S, Math.sin(a) * 0.44 * S);
        blade.rotation.set(0.32, -a, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 7. Modular Radial Cooling Pylons (3..6, strictly outside magnetic ring sweep radius)
    const pylonH = L.crownBaseY + L.crownH * 0.74 - L.deckTopY;
    const pylonProfile = [
        [-0.22 * S, -0.04 * S],
        [0.34 * S, -0.04 * S],
        [0.42 * S, 0.38 * S],
        [0.36 * S, pylonH - 0.36 * S],
        [0.14 * S, pylonH],
        [-0.26 * S, pylonH],
        [-0.28 * S, pylonH - 0.26 * S],
        [0.02 * S, pylonH - 0.42 * S],
        [0.04 * S, 0.44 * S],
        [-0.24 * S, 0.28 * S]
    ];
    const pylonGeo = makeBeveledExtrude(pylonProfile, 0.32 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.10 * S, 0.44 * S, 0.02 * S, 1, 2.5));
    const beaconGeo = makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });

    for (let i = 0; i < L.coolingPylons; i++) {
        // Offset angles by PI/N so front (+Z) vestibule and rear (-Z) bay stay clear on 4-pylon default
        const ang = (i / L.coolingPylons) * Math.PI * 2 + Math.PI / L.coolingPylons;
        const cosA = Math.cos(ang), sinA = Math.sin(ang);

        const pylon = makeMesh(`cooling_pylon_${i + 1}`, pylonGeo, matFrame);
        pylon.position.set(cosA * L.rPylon, L.deckTopY, sinA * L.rPylon);
        pylon.rotation.y = -ang;
        animGroup.add(pylon);

        // 3 stacked radiator cooling fins per pylon
        for (let f = 0; f < 3; f++) {
            const fy = L.bunkerTopY + (0.24 + f * 0.26) * L.chamberH;
            const rFin = L.rPylon + 0.34 * S;
            const fin = makeMesh(`pylon_${i + 1}_fin_${f + 1}`, finGeo, matBrass);
            fin.position.set(cosA * rFin, fy, sinA * rFin);
            fin.rotation.y = -ang;
            animGroup.add(fin);
        }

        // Top-crown localized status beacon
        const beacon = makeMesh(`pylon_${i + 1}_beacon`, beaconGeo, matCore, false);
        beacon.position.set(cosA * (L.rPylon + 0.02 * S), L.deckTopY + pylonH + 0.05 * S, sinA * (L.rPylon + 0.02 * S));
        animGroup.add(beacon);
    }
    pylonGeo.dispose();
    finGeo.dispose();
    beaconGeo.dispose();

    // 8. Hero Asymmetric Auxiliary Condenser Tank & Comms Mast (structure knob)
    if (hasAuxCondenser) {
        // Aux Coolant Tank placed strictly inside plinth on (-X, +Z-side clear quadrant)
        const tankX = -1.78 * S;
        const tankZ = 0.88 * S;
        const tankBaseY = L.plinthH + 0.24 * S;
        const tankH = 1.18 * S;

        const tankGeo = makeLatheProfile([
            [0, 0], [0.32 * S, 0.04 * S], [0.36 * S, 0.16 * S],
            [0.36 * S, tankH - 0.16 * S], [0.30 * S, tankH - 0.04 * S], [0, tankH]
        ], lodSeg(14, 10));
        const auxTank = markNamedPart(makeMesh('aux_condenser_tank', tankGeo, matSteel));
        auxTank.position.set(tankX, tankBaseY, tankZ);
        animGroup.add(auxTank);

        const bandGeo = makeLatheProfile([
            [0, 0], [0.385 * S, 0], [0.385 * S, 0.10 * S], [0, 0.10 * S]
        ], lodSeg(14, 10));
        for (const by of [0.28 * tankH, 0.72 * tankH]) {
            const band = makeMesh(`aux_tank_band_${by > 0.5 * tankH ? 'top' : 'bot'}`, bandGeo, matArmor);
            band.position.set(tankX, tankBaseY + by, tankZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Twin support legs embedded into plinth
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `aux_tank_leg_${sgn > 0 ? 'l' : 'r'}`,
                [tankX + sgn * 0.22 * S, L.plinthH - 0.02 * S, tankZ],
                [tankX + sgn * 0.18 * S, tankBaseY + 0.16 * S, tankZ],
                0.045 * S, matFrame, { parent: animGroup, embed: 0.03 * S }
            );
        }

        // Curved coolant transfer pipe from tank top into lower bunker
        const pipePts = [
            [tankX, tankBaseY + tankH - 0.04 * S, tankZ],
            [tankX * 0.94, tankBaseY + tankH + 0.26 * S, tankZ * 0.86],
            [tankX * 0.68, L.deckTopY + L.bunkerH * 0.74, tankZ * 0.52]
        ];
        const auxPipe = makeMesh('aux_coolant_conduit', makeTaperedTube(pipePts, 0.075 * S, 12, 8), matBrass);
        animGroup.add(auxPipe);

        // Asymmetric Comms Telemetry Mast on opposite (+X, -Z) quadrant
        const mastX = 1.82 * S;
        const mastZ = -0.92 * S;
        const mastTopY = L.crownTopY + 0.52 * S;
        const mastPedestal = makeMesh(
            'aux_mast_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5)),
            matFrame
        );
        mastPedestal.position.set(mastX, L.plinthH + 0.19 * S, mastZ);
        animGroup.add(mastPedestal);

        const mastPole = markNamedPart(makeMesh(
            'aux_telemetry_mast',
            makeTaperedTube([[mastX, L.plinthH + 0.32 * S, mastZ], [mastX, mastTopY, mastZ]], [0.068 * S, 0.036 * S], 8, 8),
            matSteel
        ));
        animGroup.add(mastPole);

        const dishGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.04 * S], [0.34 * S, 0.14 * S],
            [0.32 * S, 0.17 * S], [0.14 * S, 0.08 * S], [0, 0.06 * S]
        ], lodSeg(14, 10));
        const dishMesh = makeMesh('aux_comms_dish', dishGeo, matArmor);
        dishMesh.position.set(mastX, mastTopY - 0.34 * S, mastZ);
        dishMesh.rotation.set(0.68, 0.55, 0);
        animGroup.add(dishMesh);

        const mastBeacon = makeMesh('aux_mast_beacon', makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matCore, false);
        mastBeacon.position.set(mastX, mastTopY + 0.04 * S, mastZ);
        animGroup.add(mastBeacon);
    }

    // 9. Standard Building & Rotary Machinery Sockets + Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, vestZ + L.vestD * 0.5 + 0.30 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.44 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('port_a', animGroup, [L.rBunkerBot * 0.88 + 0.34 * S, L.deckTopY + 0.52 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [-(L.rBunkerBot * 0.88 + 0.34 * S), L.deckTopY + 0.52 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider([plinthBase, plinthDeck, vestBody], {
        name: 'col_reactor_base', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([bunkerMesh, glassChamber, upperCrown], {
        name: 'col_reactor_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}