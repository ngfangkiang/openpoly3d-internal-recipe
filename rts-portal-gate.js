// Asset: rts_portal_gate | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center (+Z front)
// RTS Warp Portal Gate with stepped plinth, battered twin piers, rotary warp rings, and asymmetric comms/console.

export const meta = {
    id: 'rts_portal_gate',
    name: 'RTS Warp Portal Gate',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_portal', 'night_beacons', 'equippable_sockets'],
    sceneTags: ['rts', 'portal', 'gate', 'warp', 'scifi', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cobalt_vanguard', options: ['cobalt_vanguard', 'amber_dominion', 'obsidian_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gateSpan: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasSidePylons: { type: 'boolean', group: 'structure', default: true },
        hasPortalVortex: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Vanguard Gate',
            values: { colorway: 'cobalt_vanguard', accentColor: '', gateSpan: 4.8, hasSidePylons: true, hasPortalVortex: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Relay Gate',
            values: { colorway: 'cobalt_vanguard', accentColor: '', gateSpan: 4.0, hasSidePylons: false, hasPortalVortex: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Dominion Warp Gate',
            values: { colorway: 'amber_dominion', accentColor: '', gateSpan: 5.6, hasSidePylons: true, hasPortalVortex: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Void Surge Overdrive',
            values: { colorway: 'obsidian_void', accentColor: '#FF3B6B', gateSpan: 5.2, hasSidePylons: true, hasPortalVortex: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dormant Standby Arch',
            values: { colorway: 'amber_dominion', accentColor: '#FF9E2C', gateSpan: 4.4, hasSidePylons: true, hasPortalVortex: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['rts_command_nexus', 'rts_plasma_turret', 'rts_energy_pylon', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeVfxAlphaGradient, makeVolumetricShellPair,
        mountPivotAtLocal, attachCenteredSpinMesh,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cobalt_vanguard', 'amber_dominion', 'obsidian_void'], 'cobalt_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gateSpan = clamp(options.gateSpan, 4.0, 5.6, 4.8);
    const hasSidePylons = options.hasSidePylons !== undefined ? Boolean(options.hasSidePylons) : true;
    const hasPortalVortex = options.hasPortalVortex !== undefined ? Boolean(options.hasPortalVortex) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gateSpan, hasSidePylons, hasPortalVortex, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cobalt_vanguard: { armor: '#D6DEE8', faction: '#2F6FD6', trim: '#4A5463', stone: '#68717D', brass: '#D4A24C', glow: '#00E5FF' },
        amber_dominion: { armor: '#DDD5C7', faction: '#C94B38', trim: '#4F4A46', stone: '#736D66', brass: '#E0AA46', glow: '#FF9E2C' },
        obsidian_void: { armor: '#3A414D', faction: '#6D3FC7', trim: '#272C36', stone: '#49505C', brass: '#C49A52', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.cobalt_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierW = 1.18 * S;
    const pierH = 4.05 * S;
    const pierD = 1.62 * S;
    const archSpan = gateSpan * S;
    const pierCenterX = archSpan * 0.5 - pierW * 0.44;
    const innerClearHalfW = pierCenterX - pierW * 0.5;
    const plinthBaseH = 0.24 * S;
    const plinthDeckH = 0.16 * S;
    const plinthH = plinthBaseH + plinthDeckH;
    const plinthW = (hasSidePylons ? archSpan + 2.35 * S : archSpan + 1.05 * S);
    const plinthD = 3.55 * S;
    const portalCenterY = plinthH + pierH * 0.52;
    const rOuterRing = Math.min(innerClearHalfW * 0.90, pierH * 0.42);
    const rInnerRing = rOuterRing * 0.78;

    const L = strictLayout({
        S,
        archSpan,
        pierW,
        pierH,
        pierD,
        pierCenterX,
        innerClearHalfW,
        plinthBaseH,
        plinthDeckH,
        plinthH,
        plinthW,
        plinthD,
        portalCenterY,
        rOuterRing,
        rInnerRing,
        crownH: 0.92 * S,
        crownD: 1.48 * S,
        crownBaseY: plinthH + pierH - 0.12 * S,
        keystoneCoreY: plinthH + pierH - 0.34 * S,
        rPylon: 0.34 * S,
        pylonH: 2.35 * S,
        pylonX: pierCenterX + pierW * 0.5 + 0.68 * S,
        rBollard: 0.14 * S
    });

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_gate_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_gate_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.42, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.24, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_gate_steel', 'metal_hardware', {
        color: '#9BA7B5', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_gate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matRingGlow = makeMat('mat_gate_ring_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: hasPortalVortex ? (nightMode ? 1.45 : 0.38) : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: hasPortalVortex ? 0.38 : 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: hasPortalVortex ? 1.45 : 0.28,
        nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, wrap: 'repeat', colorRamp: ['#FFFFFF', glowHex, pal.faction, '#0B1020']
    });
    const matVortexCore = makeMat('mat_gate_vortex_core', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    const matVortexHalo = makeMat('mat_gate_vortex_halo', 'glass_clear', {
        color: glowHex, map: vortexTex, transparent: true, opacity: 0.38,
        depthWrite: false, side: THREE.DoubleSide, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    registerMaterialEffect(matVortexCore, { scrollUV: [0, 0.22], pulseHz: 0.75, pulseAmpRange: [0.75, 1.3] });
    registerMaterialEffect(matVortexHalo, { scrollUV: [0, -0.14], pulseHz: 0.55, pulseAmpRange: [0.6, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cobalt_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gate_armor) matByName.mat_gate_armor.color.set(p.armor);
        if (matByName.mat_gate_faction) matByName.mat_gate_faction.color.set(p.faction);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        for (const key of ['mat_gate_glow', 'mat_gate_ring_glow', 'mat_gate_vortex_core', 'mat_gate_vortex_halo']) {
            const m = matByName[key];
            if (!m) continue;
            m.color.set(g);
            const dayI = key === 'mat_gate_vortex_core' ? 0.72 : (key === 'mat_gate_vortex_halo' ? 0.45 : 0.40);
            const nightI = key === 'mat_gate_vortex_halo' ? 1.15 : 1.50;
            setDayEmissive(m, g, dayI);
            setNightEmissive(m, g, nightI);
        }
    });

    // ---- 1. Stepped Plinth, Approach Ramps & Corner Bollards ----
    const plinthBase = markNamedPart(makeMesh(
        'portal_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.08 * S, 2, 2.4),
        matStone
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const deckW = L.plinthW - 0.32 * S;
    const deckD = L.plinthD - 0.32 * S;
    const plinthDeck = markNamedPart(makeMesh(
        'portal_plinth_deck',
        makeRoundedBox(deckW, L.plinthDeckH + 0.02 * S, deckD, 0.05 * S, 2, 2.45),
        matTrim
    ));
    plinthDeck.position.set(0, L.plinthBaseH + L.plinthDeckH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthDeck);

    const thresholdPlate = makeMesh(
        'portal_threshold_plate',
        makeRoundedBox(L.innerClearHalfW * 1.92, 0.05 * S, deckD - 0.24 * S, 0.018 * S, 1, 2.5),
        matArmor
    );
    thresholdPlate.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(thresholdPlate);

    const rampW = L.innerClearHalfW * 1.65;
    const rampLen = 0.78 * S;
    const rampProfile = [
        [0, 0],
        [rampLen, 0],
        [rampLen, 0.06 * S],
        [0.08 * S, L.plinthH + 0.01 * S],
        [0, L.plinthH + 0.01 * S]
    ];
    const rampGeo = makeBeveledExtrude(rampProfile, rampW, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const rampFront = markNamedPart(makeMesh('portal_ramp_front', rampGeo, matStone));
    rampFront.position.set(0, 0, deckD * 0.5 - 0.04 * S);
    const rampRear = markNamedPart(makeMesh('portal_ramp_rear', rampGeo, matStone));
    rampRear.position.set(0, 0, -(deckD * 0.5 - 0.04 * S));
    rampRear.rotation.y = Math.PI;
    animGroup.add(rampFront, rampRear);
    rampGeo.dispose();

    const stripGeo = makeRoundedBox(0.11 * S, 0.03 * S, deckD - 0.52 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`portal_floor_conduit_${sgn > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
        strip.position.set(sgn * (L.innerClearHalfW * 0.62), L.plinthH + 0.042 * S, 0);
        animGroup.add(strip);
    }
    stripGeo.dispose();

    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard, 0], [L.rBollard, 0.08 * S],
        [L.rBollard * 0.78, 0.14 * S], [L.rBollard * 0.68, 0.42 * S],
        [L.rBollard * 0.82, 0.48 * S], [L.rBollard * 0.60, 0.56 * S], [0, 0.58 * S]
    ], 12);
    const bollardCapGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 0.52, 0], [L.rBollard * 0.44, 0.07 * S], [0, 0.09 * S]
    ], 10);
    const bolX = Math.min(L.pierCenterX + L.pierW * 0.34, deckW * 0.5 - L.rBollard - 0.12 * S);
    const bolZ = deckD * 0.5 - L.rBollard - 0.14 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bol = makeMesh(`portal_bollard_${tag}`, bollardGeo, matTrim);
            bol.position.set(sx * bolX, L.plinthH - 0.02 * S, sz * bolZ);
            const cap = makeMesh(`portal_bollard_cap_${tag}`, bollardCapGeo, matGlow, false);
            cap.position.set(sx * bolX, L.plinthH + 0.54 * S, sz * bolZ);
            animGroup.add(bol, cap);
        }
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // ---- 2. Twin Battered Gate Piers, Buttresses, Recessed Bays & Decals ----
    const pierBaseY = L.plinthH - 0.03 * S;
    const pierFootGeo = makeRoundedBox(L.pierW + 0.22 * S, 0.52 * S, L.pierD + 0.22 * S, 0.05 * S, 2, 2.45, 0.92);
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.07 * S, 2, 2.4, 0.86));
    const pierCollarGeo = makeRoundedBox(L.pierW * 0.94, 0.28 * S, L.pierD * 0.94, 0.04 * S, 2, 2.5);
    const pierFactionBandGeo = makeRoundedBox(L.pierW * 0.97, 0.44 * S, L.pierD * 0.97, 0.04 * S, 2, 2.45);

    const buttressPts = [
        [0, 0], [0.58 * S, 0], [0.52 * S, 0.35 * S], [0.22 * S, 2.15 * S], [0, 2.35 * S]
    ];
    const buttressGeo = makeBeveledExtrude(buttressPts, 0.26 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.025 * S });

    const bayW = L.pierW * 0.62;
    const bayH = 1.48 * S;
    const bayD = 0.20 * S;
    const bayY = pierBaseY + 1.92 * S;
    const bayBotFrac = (bayY - bayH * 0.5 - pierBaseY) / L.pierH;
    const pierHalfDAtBayBot = L.pierD * 0.5 * (1 - 0.14 * bayBotFrac);
    const bayCenterZ = pierHalfDAtBayBot + bayD * 0.5 - 0.03 * S;
    const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.09 * S, 0.10 * S, 0.02 * S);

    const motifMat = makeCanvasDecal('mat_gate_cyber_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.faction, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const foot = makeMesh(`portal_pier_foot_${side}`, pierFootGeo, matTrim);
        foot.position.set(px, pierBaseY + 0.26 * S, 0);
        const pier = markNamedPart(makeMesh(`portal_pier_${side}`, pierGeo, matArmor));
        pier.position.set(px, pierBaseY + L.pierH * 0.5, 0);
        pierMeshes[side] = pier;

        const fBand = makeMesh(`portal_pier_faction_${side}`, pierFactionBandGeo, matFaction);
        fBand.position.set(px, pierBaseY + 0.86 * S, 0);

        const collar = makeMesh(`portal_pier_collar_${side}`, pierCollarGeo, matBrass);
        collar.position.set(px, pierBaseY + L.pierH - 0.22 * S, 0);

        animGroup.add(foot, pier, fBand, collar);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const but = makeMesh(`portal_buttress_${side}_${zTag}`, buttressGeo, matTrim);
            but.position.set(px, pierBaseY + 0.04 * S, sz * (L.pierD * 0.44));
            if (sz < 0) but.rotation.y = Math.PI;
            animGroup.add(but);

            const bay = makeMesh(`portal_bay_${side}_${zTag}`, bayGeo, matTrim);
            bay.position.set(px, bayY, sz * bayCenterZ);
            if (sz < 0) bay.rotation.y = Math.PI;
            animGroup.add(bay);

            mountSurfaceDecal(
                `portal_bay_decal_${side}_${zTag}`,
                bay, motifMat, [bayW * 0.68, bayH * 0.72],
                { face: sz > 0 ? '+z' : '-z', insideRecess: true, recessDepth: 0.095 * S, surfaceOffset: 0.008 * S, parent: animGroup }
            );
        }

        // Inner aperture energy emitter strip facing the portal center
        const innerStrip = makeMesh(
            `portal_pier_emitter_${side}`,
            makeRoundedBox(0.10 * S, L.pierH * 0.56, 0.26 * S, 0.025 * S, 1, 2.5),
            matGlow, false
        );
        innerStrip.position.set(px - sgn * (L.pierW * 0.46), L.portalCenterY, 0);
        animGroup.add(innerStrip);
    }
    pierFootGeo.dispose();
    pierGeo.dispose();
    pierCollarGeo.dispose();
    pierFactionBandGeo.dispose();
    buttressGeo.dispose();
    bayGeo.dispose();

    // ---- 3. Overarching Crown Bridge, Capstone Crest & Rear Heat Louvers ----
    const crownHalfW = L.pierCenterX + L.pierW * 0.48;
    const crownPts = [
        [-crownHalfW, 0],
        [-L.innerClearHalfW + 0.04 * S, 0],
        [-L.innerClearHalfW * 0.65, 0.28 * S],
        [0, 0.36 * S],
        [L.innerClearHalfW * 0.65, 0.28 * S],
        [L.innerClearHalfW - 0.04 * S, 0],
        [crownHalfW, 0],
        [crownHalfW * 0.92, L.crownH],
        [L.innerClearHalfW * 0.52, L.crownH + 0.28 * S],
        [-L.innerClearHalfW * 0.52, L.crownH + 0.28 * S],
        [-crownHalfW * 0.92, L.crownH]
    ];
    const crownArch = markNamedPart(makeMesh(
        'portal_arch_crown',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.crownD, 0.05 * S, { axis: 'z', cornerRadius: 0.04 * S })),
        matArmor
    ));
    crownArch.position.set(0, L.crownBaseY, 0);
    animGroup.add(crownArch);

    const crownCapY = L.crownBaseY + L.crownH + 0.24 * S;
    const crownCap = markNamedPart(makeMesh(
        'portal_crown_cap',
        makeRoundedBox(L.innerClearHalfW * 1.48, 0.28 * S, L.crownD - 0.16 * S, 0.05 * S, 2, 2.45, 0.88),
        matFaction
    ));
    crownCap.position.set(0, crownCapY + 0.14 * S, 0);
    animGroup.add(crownCap);

    const crownCrestFin = makeMesh(
        'portal_crown_crest_fin',
        makeRoundedBox(0.32 * S, 0.42 * S, L.crownD * 0.68, 0.04 * S, 2, 2.45, 0.78),
        matBrass
    );
    crownCrestFin.position.set(0, crownCapY + 0.42 * S, 0);
    animGroup.add(crownCrestFin);

    // Front keystone emblem medallion (circular decal on circular brass bezel)
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.36 * S, 0], [0.38 * S, 0.05 * S], [0.32 * S, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const keystoneBezel = makeMesh('portal_keystone_bezel', bezelGeo, matBrass);
    keystoneBezel.rotation.x = Math.PI * 0.5;
    keystoneBezel.position.set(0, L.crownBaseY + L.crownH * 0.64, L.crownD * 0.5 + 0.02 * S);
    animGroup.add(keystoneBezel);
    bezelGeo.dispose();

    const sigilMat = makeCanvasDecal('mat_gate_keystone_sigil', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });
    mountSurfaceDecal(
        'portal_keystone_sigil',
        keystoneBezel, sigilMat, [0.56 * S, 0.56 * S],
        { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup }
    );

    // Rear crown heat-sink louvers for back_34 & top_down silhouette detail
    const ventGeo = makeRecessedPanel(0.76 * S, 0.44 * S, 0.18 * S, 0.06 * S, 0.09 * S, 0.015 * S);
    for (const sgn of [-1, 1]) {
        const vent = makeMesh(`portal_crown_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
        vent.position.set(sgn * (L.innerClearHalfW * 0.56), L.crownBaseY + L.crownH * 0.56, -(L.crownD * 0.5 + 0.04 * S));
        vent.rotation.y = Math.PI;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // ---- 4. Articulated Rotary Warp Rings & Floating Core (rotary_mechanism) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: hasPortalVortex ? 12 : 0, spinAxis: 'z' }
    }));

    const outerLoopPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
        const ang = (i / ringSegs) * Math.PI * 2;
        outerLoopPts.push([Math.cos(ang) * L.rOuterRing, Math.sin(ang) * L.rOuterRing, 0]);
    }
    const outerRingMesh = makeMesh(
        'portal_outer_ring',
        makeTaperedTube(outerLoopPts, 0.115 * S, 36, 10, { profile: 'rect', aspect: 1.35, closed: true, normalHint: [0, 0, 1] }),
        matSteel
    );
    attachCenteredSpinMesh(ringOuterPivot, outerRingMesh, 'z', { autoRecenter: false });

    const nodeGeo = makeRoundedBox(0.24 * S, 0.22 * S, 0.26 * S, 0.03 * S, 1, 2.5);
    const nodeCoreGeo = makeRoundedBox(0.10 * S, 0.10 * S, 0.30 * S, 0.018 * S, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const nx = Math.cos(ang) * L.rOuterRing;
        const ny = Math.sin(ang) * L.rOuterRing;
        const clampNode = makeMesh(`portal_outer_node_${i + 1}`, nodeGeo, matBrass);
        clampNode.position.set(nx, ny, 0);
        clampNode.rotation.z = ang;
        const emitNode = makeMesh(`portal_outer_emit_${i + 1}`, nodeCoreGeo, matRingGlow, false);
        emitNode.position.set(nx, ny, 0);
        emitNode.rotation.z = ang;
        ringOuterPivot.add(clampNode, emitNode);
    }
    nodeGeo.dispose();
    nodeCoreGeo.dispose();

    // Structural anchor struts clamping the outer aperture housing to both piers
    for (const sgn of [-1, 1]) {
        const sx = sgn * (L.innerClearHalfW + 0.04 * S);
        const rx = sgn * (L.rOuterRing + 0.09 * S);
        makeStrutBetween(
            `portal_ring_mount_${sgn > 0 ? 'l' : 'r'}`,
            [sx, L.portalCenterY, 0], [rx, L.portalCenterY, 0],
            0.09 * S, matTrim, { parent: animGroup, embed: 0.04 * S }
        );
    }

    if (hasPortalVortex) {
        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: -22, spinAxis: 'z' }
        }));

        const innerLoopPts = [];
        for (let i = 0; i < ringSegs; i++) {
            const ang = (i / ringSegs) * Math.PI * 2;
            innerLoopPts.push([Math.cos(ang) * L.rInnerRing, Math.sin(ang) * L.rInnerRing, 0]);
        }
        const innerRingMesh = makeMesh(
            'portal_inner_ring',
            makeTaperedTube(innerLoopPts, 0.062 * S, 32, 8, { profile: 'd_trim', aspect: 1.4, closed: true, normalHint: [0, 0, 1] }),
            matBrass
        );
        attachCenteredSpinMesh(ringInnerPivot, innerRingMesh, 'z', { autoRecenter: false });

        const prismGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.025 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const prism = makeMesh(`portal_inner_prism_${i + 1}`, prismGeo, matGlow, false);
            prism.position.set(Math.cos(ang) * (L.rInnerRing - 0.04 * S), Math.sin(ang) * (L.rInnerRing - 0.04 * S), 0);
            prism.rotation.z = ang - Math.PI * 0.5;
            ringInnerPivot.add(prism);
        }
        prismGeo.dispose();

        // Volumetric portal vortex energy iris (double-shell MASK core + soft BLEND halo)
        const irisGeo = makeLatheProfile([
            [0, -0.025 * S], [L.rInnerRing * 0.92, -0.008 * S],
            [L.rInnerRing * 0.94, 0.008 * S], [0, 0.025 * S]
        ], 24);
        irisGeo.rotateX(Math.PI * 0.5);
        const vortexPair = makeVolumetricShellPair('portal_vortex_iris', irisGeo, matVortexCore, matVortexHalo, {
            coreScale: 0.96, gltfSafeOpaqueCore: false
        });
        vortexPair.group.position.set(0, L.portalCenterY, 0);
        vortexPair.coreMesh.userData.allowFloat = true;
        vortexPair.haloMesh.userData.allowFloat = true;
        animGroup.add(vortexPair.group);
        irisGeo.dispose();

        // Floating keystone energy crystal core under core_pivot
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.keystoneCoreY, 0], {
            role: 'energy_core',
            kind: 'prismatic_slide',
            order: 'XYZ',
            axes: ['y'],
            limitsMeters: { y: [-0.06 * S, 0.06 * S] },
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.85 }
        }));
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.26 * S], [0.16 * S, -0.06 * S], [0.18 * S, 0.08 * S], [0, 0.28 * S]
        ], 6)));
        const crystalMesh = makeMesh('portal_keystone_crystal', crystalGeo, matGlow, false);
        crystalMesh.userData.allowFloat = true;
        corePivot.add(crystalMesh);
    }

    // ---- 5. Flanking Energy Pylons & Hero Asymmetry (Comms Mast + Field Console) ----
    if (hasSidePylons) {
        const pylonGeo = makeLatheProfile([
            [0, 0], [L.rPylon, 0], [L.rPylon, 0.24 * S],
            [L.rPylon * 0.78, 0.38 * S], [L.rPylon * 0.62, L.pylonH * 0.72],
            [L.rPylon * 0.74, L.pylonH * 0.80], [L.rPylon * 0.48, L.pylonH], [0, L.pylonH]
        ], 10);
        const coilGeo = makeLatheProfile([
            [0, 0], [L.rPylon * 0.86, 0], [L.rPylon * 0.90, 0.06 * S], [L.rPylon * 0.86, 0.12 * S], [0, 0.12 * S]
        ], 12);
        const orbGeo = makeLatheProfile([
            [0, 0], [L.rPylon * 0.56, 0.04 * S], [L.rPylon * 0.62, 0.18 * S], [L.rPylon * 0.42, 0.34 * S], [0, 0.40 * S]
        ], 12);

        const clampedPylonX = Math.min(L.pylonX, deckW * 0.5 - L.rPylon - 0.10 * S);
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const px = sgn * clampedPylonX;

            const pylon = markNamedPart(makeMesh(`portal_pylon_${side}`, pylonGeo, matTrim));
            pylon.position.set(px, L.plinthH - 0.02 * S, 0);
            animGroup.add(pylon);

            for (let c = 0; c < 3; c++) {
                const coil = makeMesh(`portal_pylon_coil_${side}_${c + 1}`, coilGeo, matBrass);
                coil.position.set(px, L.plinthH + (0.72 + c * 0.34) * S, 0);
                animGroup.add(coil);
            }

            const orb = makeMesh(`portal_pylon_orb_${side}`, orbGeo, matGlow, false);
            orb.position.set(px, L.plinthH + L.pylonH - 0.04 * S, 0);
            animGroup.add(orb);

            // Curved power conduit bridging each pylon to the main gate pier
            const cablePts = [
                [px - sgn * (L.rPylon * 0.52), L.plinthH + L.pylonH * 0.68, 0],
                [sgn * (L.pierCenterX + L.pierW * 0.5 + 0.24 * S), L.plinthH + L.pylonH * 0.54, 0.08 * S],
                [sgn * (L.pierCenterX + L.pierW * 0.38), L.plinthH + L.pylonH * 0.82, 0]
            ];
            const cable = makeMesh(
                `portal_power_conduit_${side}`,
                makeTaperedTube(cablePts, 0.075 * S, 16, 8),
                matSteel
            );
            animGroup.add(cable);
        }
        pylonGeo.dispose();
        coilGeo.dispose();
        orbGeo.dispose();

        // Hero Asymmetry #1 (Left Shoulder): Tactical Warp-Sync Comms Dish Mast
        const mastBaseX = L.pierCenterX + L.pierW * 0.14;
        const mastBaseY = L.crownBaseY + L.crownH - 0.08 * S;
        const mastH = 1.05 * S;
        makeStrutBetween(
            'portal_comms_mast',
            [mastBaseX, mastBaseY, -0.18 * S], [mastBaseX, mastBaseY + mastH, -0.18 * S],
            [0.08 * S, 0.055 * S], matSteel, { parent: animGroup, embed: 0.04 * S }
        );
        const dishGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.36 * S, 0.14 * S], [0.38 * S, 0.18 * S],
            [0.32 * S, 0.18 * S], [0.12 * S, 0.07 * S], [0, 0.06 * S]
        ], 16);
        const commsDish = markNamedPart(makeMesh('portal_comms_dish', dishGeo, matArmor));
        commsDish.position.set(mastBaseX, mastBaseY + mastH * 0.82, -0.12 * S);
        commsDish.rotation.set(0.95, 0.35, 0);
        const dishTip = makeMesh('portal_comms_beacon', makeRoundedBox(0.09 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matGlow, false);
        dishTip.position.set(mastBaseX, mastBaseY + mastH + 0.04 * S, -0.18 * S);
        animGroup.add(commsDish, dishTip);
        dishGeo.dispose();

        // Hero Asymmetry #2 (Right Front Deck): Field Diagnostics Control Console
        const conX = -(L.pierCenterX + L.pierW * 0.18);
        const conZ = Math.min(L.pierD * 0.5 + 0.52 * S, deckD * 0.5 - 0.36 * S);
        const conPedestal = markNamedPart(makeMesh(
            'portal_field_console',
            makeRoundedBox(0.56 * S, 0.96 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.86),
            matTrim
        ));
        conPedestal.position.set(conX, L.plinthH + 0.46 * S, conZ);
        conPedestal.rotation.y = 0.24;
        animGroup.add(conPedestal);

        const screenBezel = makeMesh(
            'portal_console_bezel',
            makeRecessedPanel(0.46 * S, 0.34 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.012 * S),
            matSteel
        );
        screenBezel.position.set(conX + 0.02 * S, L.plinthH + 1.02 * S, conZ + 0.04 * S);
        screenBezel.rotation.set(-0.52, 0.24, 0);
        animGroup.add(screenBezel);

        const hudMat = makeCanvasDecal('mat_gate_console_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1826';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 54px monospace';
            ctx2d.fillText('WARP SYNC', 42, 108, w - 84);
            ctx2d.fillStyle = pal.brass;
            ctx2d.fillRect(42, 146, (w - 84) * 0.78, 34);
            ctx2d.fillStyle = '#E6F2FF';
            ctx2d.font = 'bold 42px monospace';
            ctx2d.fillText(hasPortalVortex ? 'STATUS: LIVE' : 'STATUS: IDLE', 42, 248, w - 84);
        }, {
            width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.08,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal(
            'portal_console_screen',
            screenBezel, hudMat, [0.36 * S, 0.24 * S],
            { face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.006 * S, parent: animGroup }
        );

        makeStrutBetween(
            'portal_console_cable',
            [conX, L.plinthH + 0.28 * S, conZ - 0.14 * S],
            [-L.pierCenterX, L.plinthH + 0.28 * S, L.pierD * 0.44],
            0.042 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 6. Standard Sockets & Analytical Walk-Through Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, crownCapY + 0.62 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, L.portalCenterY, 0], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_status']
    });

    addAutoCollider([plinthBase, plinthDeck], { name: 'col_gate_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.l, { name: 'col_gate_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes.r, { name: 'col_gate_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownArch, crownCap], { name: 'col_gate_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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